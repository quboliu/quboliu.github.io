---
author: "bootjp（上田義明）"
pubDatetime: 2026-12-10T06:13:40+00:00
timezone: "UTC"
title: "分布式系统中如何处理一致的时间？从 Spanner、TiDB 和 CockroachDB 看挑战与解法"
contentType: "repost"
area: "distributed-systems"
lang: "zh-CN"
draft: false
featured: false
tags: ["转载", "bootjp", "分布式系统", "数据库"]
description: "对照 TrueTime、时间戳预言机与混合逻辑时钟，理解系统把等待放在哪里。"
bilingual: true
---

<aside class="source-note">

- bootjp（上田義明） · [分散システムにおける一貫した時刻の取り扱いの課題と解決策 - Spanner TiDB CockroachDBに学ぶ](https://techblog.hacomono.jp/entry/2024/12/18/000000) · 2024-12-18

</aside>

<link rel="stylesheet" href="/reposts/bootjp-editions.css" />

<fieldset class="bootjp-editions"><legend>对照语言</legend><label><input id="bootjp-en" type="radio" name="bootjp-reading" checked /> English＋中文</label> <label><input id="bootjp-ja" type="radio" name="bootjp-reading" /> 日本語＋中文</label></fieldset>

<a href="/reposts/0288/20241217001119.png"><img loading="lazy" src="/reposts/0288/20241217001119.png" width="1200" height="674" alt="分布式系统的时钟与一致性" /></a>

<blockquote>

<div class="bilingual-unit"><section class="jp-original" lang="ja"><p>この記事は <a href="https://qiita.com/advent-calendar/2024/hacomono">hacomono advent calendar 2024</a> の18日目の記事です</p></section><div class="parallel-en" lang="en"><p>This article is the 18th article of <a href="https://qiita.com/advent-calendar/2024/hacomono"> hacomono advent calendar 2024 </a></p></div><div lang="zh-CN"><p>本文是<a href="https://qiita.com/advent-calendar/2024/hacomono"> hacomono降临节日历2024年第18篇</a></p></div></div>

</blockquote>

<div class="bilingual-unit"><section class="jp-original" lang="ja"><p>今年9月にhacomonoにJOINし、基盤本部というところで今後のhacomonoのアーキテクチャ設計をしている <a href="https://x.com/bootjp">@bootjp </a>と申します。分散システムが好きです。<br/>
hacomonoも昨今のWebサービスの例にもれず、分散システム化しています。<br/>
そしてより高い可用性と低い運用コストを目指して新たなアーキテクチャの検討をしています。<br/>
今回はその取り組みのなかで、分散システムに関わる難しさというテーマで一貫した時刻の取り扱いの話で記事を書きます。<br/>
<br/></p></section><div class="parallel-en" lang="en"><p>My name is <a href="https://x.com/bootjp"> @bootjp </a>, and I joined hacomono in September of this year, and am working at the Infrastructure Headquarters, where I am designing the future architecture of hacomono. I like distributed systems. <br/> hacomono, like many modern web services, is a distributed system. <br/> We are also considering a new architecture with the aim of higher availability and lower operating costs. <br/> As part of this effort, I will write an article about the consistent handling of time under the theme of the difficulties associated with distributed systems. <br/> <br/></p></div><div lang="zh-CN"><p>我叫<a href="https://x.com/bootjp"> @bootjp </a>，今年9月加入hacomono，在基础设施总部工作，负责设计hacomono的未来架构。我喜欢分布式系统。 <br/> hacomono 与许多现代 Web 服务一样，是一个分布式系统。 <br/> 我们还在考虑一种新的架构，旨在提高可用性和降低运营成本。 <br/> 作为这项工作的一部分，我将写一篇关于时间一致性处理的文章，主题是与分布式系统相关的困难。 <br/> <br/></p></div></div>

## 引言

<p><span class="jp-original" lang="ja">はじめに</span><span class="parallel-en" lang="en">Introduction</span></p>

<div class="bilingual-unit"><section class="jp-original" lang="ja"><p>昨今のWebをはじめとしたサービスは一つのサーバーで完結することが少なくなりました。<br/>
一つのアプリケーションを複数のサーバーやコンテナで、そして異なるサービスのシステムを組み合わせて「分散システム」として構築されています。<br/>
それは可用性や負荷分散、スケールアウトあるいは組織の開発効率のために避けられない構成であることが多いです。<br/>
分散システムでは単一のサーバーを用いていたときと異なり、いくつかの難しさがあります。<br/>
例えば、クラッシュリカバリーの検知や可観測性、データの一貫性などがあります。<br/>
今回は時刻というテーマで分散システムにおける一貫した時刻の取り扱いの難しさと、Spanner、TiDB、CockroachDBがどのようにこの課題を克服したかを解説していきます。<br/>
今すぐに役立つような知識ではないものの、あなたがこれから分散システムを設計しなければならないときであったり、分散データベースの仕組みに興味があれば読んで損にはならないでしょう。<br/>
<br/></p></section><div class="parallel-en" lang="en"><p>Nowadays, services such as the web are rarely completed on a single server.<br/> A single application is constructed as a &quot;distributed system&quot; by combining multiple servers and containers, and different service systems.<br/> It is often an unavoidable configuration for availability, load balancing, scale-out, or organizational development efficiency.<br/> Distributed systems present some challenges compared to using a single server.<br/> Examples include crash recovery detection, observability, and data consistency.<br/> This time, with the theme of time, we will explain the difficulty of consistent time handling in distributed systems and how Spanner, TiDB, and CockroachDB overcome this challenge.<br/> Although the knowledge is not immediately useful, it is worth reading if you need to design a distributed system or are interested in how distributed databases work.<br/>
<br/></p></div><div lang="zh-CN"><p>如今，像Web这样的服务很少在单个服务器上完成。<br/> 单个应用通过组合多个服务器和容器以及不同的服务系统构建为“分布式系统”。<br/> 它通常是可用性、负载平衡、横向扩展或组织开发效率方面不可避免的配置。<br/> 与使用单个服务器相比，分布式系统提出了一些挑战。<br/> 示例包括崩溃恢复检测、可观察性和数据一致性。<br/> 这次，我们以时间为主题，讲解分布式系统中一致时间处理的困难，以及 Spanner、TiDB 和 CockroachDB 如何克服这一挑战。<br/> 尽管这些知识并不是立即有用，但如果您需要设计分布式系统或对分布式数据库的工作原理感兴趣，那么值得一读。<br/>
<br/></p></div></div>

## 在分布式系统中获得一致时间的困难

<p><span class="jp-original" lang="ja">分散システムにおける「一貫した時刻」の取り扱いの難しさ</span><span class="parallel-en" lang="en">Difficulties in handling &quot;consistent time&quot; in distributed systems</span></p>

<div class="bilingual-unit"><section class="jp-original" lang="ja"><p>分散システムに限らず、なんらかのイベント発生時に時刻を付与し、あとから時刻でソートを行うというのはよくある手法です。<br/>
例えば、WebサイトのアクセスログやSaaSの監査ログ、ログETL、IoTデバイスからのセンサーデータなどではこのような仕組みを取ることが多くあります。<br/>
IoTデバイスからデータを受け取り時刻を付与するようなケースを考えてみましょう。<br/>
単一サーバーでは一貫して時刻を付与することが可能です。</p></section><div class="parallel-en" lang="en"><p>Not limited to distributed systems, it is a common technique to assign a time when an event occurs and then sort by time.<br/> For example, this type of system is often used for website access logs, SaaS audit logs, log ETL, sensor data from IoT devices, etc.<br/> Let&#x27;s consider a case where data is received from an IoT device and a time stamp is added to it.<br/> It is possible to give a consistent time on a single server.</p></div><div lang="zh-CN"><p>不限于分布式系统，分配事件发生的时间，然后按时间排序是一种常见的技术。<br/> 例如，此类系统通常用于网站访问日志、SaaS 审核日志、日志 ETL、来自 IoT 设备的传感器数据等。<br/> 让我们考虑从 IoT 设备接收数据并向其添加时间戳的情况。<br/> 可以在单个服务器上给出一致的时间。</p></div></div>

<figure><a href="/reposts/0288/diagram-01.svg"><img loading="lazy" src="/reposts/0288/diagram-01.svg" alt="图 1" /></a><figcaption><a href="/reposts/0288/diagram-01.mmd">Mermaid</a></figcaption></figure>

<details><summary>图中文字对照</summary><ul><li><span class="jp-original" lang="ja">イベント送信</span><span class="parallel-en" lang="en">Event sending</span><br/><span lang="zh-CN">事件发送</span></li><li><span class="jp-original" lang="ja">IoTデバイス1</span><span class="parallel-en" lang="en">IoT device 1</span><br/><span lang="zh-CN">物联网设备1</span></li><li><span class="jp-original" lang="ja">IoTデバイス2</span><span class="parallel-en" lang="en">IoT device 2</span><br/><span lang="zh-CN">物联网设备2</span></li><li><span class="jp-original" lang="ja">IoTデバイス3</span><span class="parallel-en" lang="en">IoT device 3</span><br/><span lang="zh-CN">物联网设备3</span></li><li><span class="jp-original" lang="ja">時刻を付与するサーバー</span><span class="parallel-en" lang="en">Server giving time</span><br/><span lang="zh-CN">服务器给出时间</span></li><li><span class="jp-original" lang="ja">シンプルな単一サーバー構成</span><span class="parallel-en" lang="en">Simple single server configuration</span><br/><span lang="zh-CN">简单的单服务器配置</span></li></ul></details>

<div class="bilingual-unit"><section class="jp-original" lang="ja"><p>しかし、 <code>時刻を付与するサーバー</code> が単一であると可用性や負荷分散の点で懸念があります。<br/>
ロードバランサー(LB)を用いて冗長化を行いましょう。</p></section><div class="parallel-en" lang="en"><p>However, having a single <code>timestamp server</code> raises concerns about availability and load distribution. Let&#x27;s create redundancy using the <br/> load balancer (LB).</p></div><div lang="zh-CN"><p>然而，拥有单个 <code>分配时间戳的服务器</code> 会引起对可用性和负载分配的担忧。让我们使用 <br/> 负载平衡器 (LB) 创建冗余。</p></div></div>

<figure><a href="/reposts/0288/diagram-02.svg"><img loading="lazy" src="/reposts/0288/diagram-02.svg" alt="图 2" /></a><figcaption><a href="/reposts/0288/diagram-02.mmd">Mermaid</a></figcaption></figure>

<details><summary>图中文字对照</summary><ul><li><span class="jp-original" lang="ja">イベント送信</span><span class="parallel-en" lang="en">Event sending</span><br/><span lang="zh-CN">事件发送</span></li><li><span class="jp-original" lang="ja">IoTデバイス1</span><span class="parallel-en" lang="en">IoT device 1</span><br/><span lang="zh-CN">物联网设备1</span></li><li><span class="jp-original" lang="ja">IoTデバイス2</span><span class="parallel-en" lang="en">IoT device 2</span><br/><span lang="zh-CN">物联网设备2</span></li><li><span class="jp-original" lang="ja">IoTデバイス3</span><span class="parallel-en" lang="en">IoT device 3</span><br/><span lang="zh-CN">物联网设备3</span></li><li><span class="jp-original" lang="ja">時刻を付与するサーバーA</span><span class="parallel-en" lang="en">Server A giving the time</span><br/><span lang="zh-CN">服务器A给出时间</span></li><li><span class="jp-original" lang="ja">時刻を付与するサーバーB</span><span class="parallel-en" lang="en">Server B giving the time</span><br/><span lang="zh-CN">服务器 B 给出时间</span></li><li><span class="jp-original" lang="ja">時刻を付与するサーバーC</span><span class="parallel-en" lang="en">Server C that gives the time</span><br/><span lang="zh-CN">给出时间的服务器 C</span></li><li><span class="jp-original" lang="ja">ロードバランサー(LB)を用いて冗長化を行う</span><span class="parallel-en" lang="en">Perform redundancy using a load balancer (LB)</span><br/><span lang="zh-CN">使用负载平衡器 (LB) 执行冗余</span></li></ul></details>

<div class="bilingual-unit"><section class="jp-original" lang="ja"><p>イベントを処理するサーバーが複数台構成になりました。<br/>
冗長構成となり、さらなる負荷分散が必要になったときは簡単にオートスケールできそうです。<br/>
しかし、複数台構成になることで２つの観点について考慮が必要になります。</p></section><div class="parallel-en" lang="en"><p>Multiple servers are now used to process events.<br/> It has a redundant configuration and can be easily autoscaled when further load balancing is required.<br/> However, with multiple units configured, two aspects need to be considered.</p></div><div lang="zh-CN"><p>现在使用多个服务器来处理事件。<br/> 它具有冗余配置，并且在需要进一步负载平衡时可以轻松自动扩展。<br/> 然而，配置多个单元时，需要考虑两个方面。</p></div></div>

<ul>

<li>

<div class="bilingual-unit"><section class="jp-original" lang="ja"><p><code>時刻を付与するサーバー[A-C]</code> は全くの時刻のズレがなく同じ時刻を指しますか？

</p></section><div class="parallel-en" lang="en"><p><code>timestamp server[A-C]</code> Does it refer to the same time without any time difference? </p></div><div lang="zh-CN"><p><code>分配时间戳的服务器[A-C]</code> 是指没有时差的同一时间吗？ </p></div></div>

<ul>

<li>

<div class="bilingual-unit"><section class="jp-original" lang="ja"><p>ノード間の時刻のズレが問題となる</p></section><div class="parallel-en" lang="en"><p>Time lag between nodes becomes a problem</p></div><div lang="zh-CN"><p>节点之间的时间滞后成为问题</p></div></div>

</li>

</ul>

</li>

<li>

<div class="bilingual-unit"><section class="jp-original" lang="ja"><p>全ノードの時刻が正しいとして、IoTデバイスから送られたデータは正しい順番通りに時刻が付与されますか？

</p></section><div class="parallel-en" lang="en"><p>Assuming that the time on all nodes is correct, will the data sent from IoT devices be given the time in the correct order? </p></div><div lang="zh-CN"><p>假设所有节点上的时间都是正确的，那么从物联网设备发送的数据是否会按照正确的顺序给出时间？ </p></div></div>

<ul>

<li>

<div class="bilingual-unit"><section class="jp-original" lang="ja"><p>通信の遅延や処理の遅延が問題となる</p></section><div class="parallel-en" lang="en"><p>Communication delays and processing delays are problems</p></div><div lang="zh-CN"><p>通信延迟和处理延迟都是问题</p></div></div>

</li>

</ul>

</li>

</ul>

<div class="bilingual-unit"><section class="jp-original" lang="ja"><p>分散システムではノード間のクロックのズレと、通信や処理の遅延により時刻や順番を扱うことが非常に難しくなります。<br/>
ですが、GoogleのSpannerやTiDB、CockroachDBなどのデータベースは分散環境でも一貫性を失うことはなく、「先に書き込んだ値が必ず読み出せ、すでに書き換わった古いデータを読み出さない」ことを保証しています。<br/>
また、Amazon SQSのFIFOモードも<strong>F</strong>irst <strong>I</strong>n <strong>F</strong>irst <strong>O</strong>utが保証されています。<br/>
この仕組みを実現する技術を本記事で掘り下げていきたいと思います。</p></section><div class="parallel-en" lang="en"><p>In distributed systems, it is extremely difficult to handle time and order due to clock discrepancies between nodes and delays in communication and processing.<br/> However, databases such as Google&#x27;s Spanner, TiDB, and CockroachDB do not lose consistency even in a distributed environment, and guarantee that ``previously written values can always be read, and old data that has already been rewritten will not be read.&#x27;&#x27;<br/> Also, FIFO mode of Amazon SQS<strong>F</strong>irst <strong>I</strong>n <strong>F</strong>irst <strong>O</strong>ut is guaranteed.<br/> In this article, I would like to delve into the technology that makes this mechanism possible.</p></div><div lang="zh-CN"><p>在分布式系统中，由于节点之间的时钟差异以及通信和处理的延迟，处理时间和顺序极其困难。<br/> 而Google的Spanner、TiDB、CockroachDB等数据库即使在分布式环境下也不会失去一致性，并保证“以前写入的值总是可以被读取，而已经被重写的旧数据不会被读取”。<br/> 另外，Amazon SQS 的 FIFO 模式<strong>F</strong>irst <strong>I</strong>n <strong>F</strong>irst <strong>O</strong>ut 是有保证的。<br/> 在本文中，我想深入研究使这种机制成为可能的技术。</p></div></div>

<blockquote>

<div class="bilingual-unit"><section class="jp-original" lang="ja"><p><strong>💡Tips: イベント順序が重要ではないシステムの場合、ここまで考慮する必要はありません。</strong></p></section><div class="parallel-en" lang="en"><p><strong> 💡Tips: For systems where event order is not important, there is no need to take this into account. </strong></p></div><div lang="zh-CN"><p><strong> 💡提示：对于事件顺序不重要的系统，无需考虑这一点。 </strong></p></div></div>

<div class="bilingual-unit"><section class="jp-original" lang="ja"><p>しかし、分散データベースでは分散環境であってもパフォーマンスを落とさずに一貫した時刻を元にイベント順序も適切に管理することができます。<br/>
この記事では分散データベースを例に、一貫した時刻を用いて厳密にイベント管理するためにはどのような方法があるのかを解説します。<br/>
<br/></p></section><div class="parallel-en" lang="en"><p>However, with a distributed database, even in a distributed environment, it is possible to properly manage the order of events based on consistent time without reducing performance.<br/> In this article, we will use a distributed database as an example to explain how to strictly manage events using consistent time.<br/>
<br/></p></div><div lang="zh-CN"><p>然而，使用分布式数据库，即使在分布式环境中，也可以基于一致的时间正确管理事件的顺序，而不会降低性能。<br/> 在本文中，我们将以分布式数据库为例来说明如何使用一致的时间来严格管理事件。<br/>
<br/></p></div></div>

<div class="bilingual-unit"><section class="jp-original" lang="ja"><p><strong>💡Tips: 単調増加（インクリメントされていく）するIDがあればよいのでは？</strong></p></section><div class="parallel-en" lang="en"><p><strong> 💡Tips: Wouldn&#x27;t it be better to have an ID that monotonically increases (increments)? </strong></p></div><div lang="zh-CN"><p><strong> 💡Tips：有一个单调递增（增量）的ID不是更好吗？ </strong></p></div></div>

<div class="bilingual-unit"><section class="jp-original" lang="ja"><p>単調増加する値を元にイベントを並び替えを行えば解決できるように思えるでしょう。<br/>
実際にそれに誤りはありません。しかし厳密な単調増加をする値は集中管理もしくは、都度合意を行う必要があります。<br/>
集中管理では分散データベース利点が失われ、都度の合意ではパフォーマンス上のボトルネックとなります。<br/>
順序関係が非常に大事だけど、そこまでのパフォーマンスが求められない用途では単調増加する値でよいでしょう。
<br/></p></section><div class="parallel-en" lang="en"><p>It would seem that the solution could be to sort the events based on monotonically increasing values.<br/> There&#x27;s actually nothing wrong with that. However, values ​​that are strictly monotonically increasing must be centrally managed or agreed upon each time.<br/> Centralized management eliminates the benefits of a distributed database, and point-of-time agreement creates a performance bottleneck.<br/> For applications where order is very important but high performance is not required, a monotonically increasing value may be sufficient. <br/></p></div><div lang="zh-CN"><p>解决方案似乎是根据单调递增的值对事件进行排序。<br/> 其实这并没有什么问题。然而，严格单调递增的值每次都必须集中管理或达成一致。<br/> 集中管理消除了分布式数据库的优势，并且时间点协议造成了性能瓶颈。<br/> 对于顺序非常重要但不需要高性能的应用程序，单调递增的值可能就足够了。 <br/></p></div></div>

</blockquote>

## 物理时间戳：Google Spanner 与 TrueTime API

<p><span class="jp-original" lang="ja">Google SpannerとTrueTime APIを例とした「物理タイムスタンプ」の利用</span><span class="parallel-en" lang="en">Using &quot;physical timestamp&quot; using Google Spanner and TrueTime API as an example</span></p>

<div class="bilingual-unit"><section class="jp-original" lang="ja"><p>Googleが開発したSpannerと呼ばれるグローバルに分散したデータベースがあります。<br/>
これは結果整合性のデータベースではなく、強整合性なデータベースです。<br/>
つまり、「先に書き込んだ値が必ず読み出せ、すでに書き換わった古いデータを読み出さない」ことが保証されています。<br/>
例えば、データベースのスケールアウトではMySQLやPostgreSQLを用いたレプリケーションを利用することがあると思います。<br/>
しかし、このようなレプリケーションではレプリカからデータを参照する際に、「すでに書き換わってしまった古いデータ」を読み出してしまうおそれがあります。<br/>
これは非同期でレプリケーションをしており、レプリケーションの反映が遅延していることに起因します。</p></section><div class="parallel-en" lang="en"><p>There is a globally distributed database developed by Google called Spanner.<br/> This is a strongly consistent database, not an eventually consistent database.<br/> In other words, it is guaranteed that the previously written value will always be read and that old data that has already been rewritten will not be read.<br/> For example, when scaling out a database, you may use replication using MySQL or PostgreSQL.<br/> However, with this type of replication, when referencing data from a replica, there is a risk of reading &quot;old data that has already been rewritten.&quot;<br/> This is because replication is performed asynchronously and there is a delay in reflection of replication.</p></div><div lang="zh-CN"><p>Google 开发了一个全球分布式数据库，名为 Spanner。<br/> 这是一个强一致的数据库，而不是一个最终一致的数据库。<br/> 换句话说，保证之前写入的值总是被读取，并且已经被重写的旧数据不会被读取。<br/> 例如，当扩展数据库时，您可以使用 MySQL 或 PostgreSQL 进行复制。<br/> 然而，对于这种类型的复制，当引用副本中的数据时，存在读取“已被重写的旧数据”的风险。<br/> 这是因为复制是异步执行的，并且复制的反映存在延迟。</p></div></div>

<blockquote>

<div class="bilingual-unit"><section class="jp-original" lang="ja"><p><strong>💡Tips: 同期的にデータデータ書けば解決？</strong></p></section><div class="parallel-en" lang="en"><p><strong> 💡Tips: Can it be solved by writing data synchronously? </strong></p></div><div lang="zh-CN"><p><strong> 💡提示：可以通过同步写入数据的方式解决吗？ </strong></p></div></div>

<div class="bilingual-unit"><section class="jp-original" lang="ja"><p>同期的なレプリケーションによって、すべての書き込みはコミット前に必要なレプリカへ適用され、これにより&quot;すでに書き換わっているはずの値を古いまま読む&quot;といった問題は軽減されます。しかし、これは必ずしも『時刻のズレ』によって生じる不整合を完全になくすわけではありません。<br/>
なぜなら、同期的なレプリケーションはあくまで『各レプリカ間の更新タイミングを揃える』ことで整合性を維持する手法であり、『各ノードで使われる時刻（タイムスタンプ）そのものの整合性』を保証するものではないからです。<br/>
各ノードが独立してローカルクロックを持ち、それぞれが異なる時刻を示していれば、MVCCなどのバージョニング手法が『いつの時点のデータを読むべきか』を判断する際に、時刻ズレによる誤認が起きる可能性は残ります。</p></section><div class="parallel-en" lang="en"><p>With synchronous replication, all writes are applied to the required replicas before being committed, which alleviates the problem of &quot;reading an old value that should have already been changed&quot;. However, this does not necessarily completely eliminate inconsistencies caused by &quot;time differences.&quot;<br/> This is because synchronous replication is a method of maintaining consistency by ``aligning the update timing between each replica&#x27;&#x27; and does not guarantee ``the consistency of the time (time stamp) itself used on each node.&#x27;&#x27;<br/> If each node has an independent local clock and each indicates a different time, there is still the possibility of misidentification due to time discrepancies when versioning methods such as MVCC determine ``at what point in time data should be read.&#x27;&#x27;</p></div><div lang="zh-CN"><p>通过同步复制，所有写入在提交之前都会应用于所需的副本，这缓解了“读取应该已经更改的旧值”的问题。然而，这并不一定能完全消除“时间差异”造成的不一致。<br/> 这是因为同步复制是一种通过“对齐每个副本之间的更新时间”来保持一致性的方法，并且不能保证“每个节点上使用的时间（时间戳）本身的一致性”。<br/> 如果每个节点都有独立的本地时钟并且各自指示不同的时间，那么当诸如MVCC之类的版本控制方法确定“应该在什么时间点读取数据”时，仍然存在由于时间差异而导致误识别的可能性。</p></div></div>

</blockquote>

<div class="bilingual-unit"><section class="jp-original" lang="ja"><p>Spannerでは同期的に他のノードにも書き込むことと、TrueTime（後述）とTrueTime API（後述）のグローバルに一貫した時刻を用いて、データベースのイベント順序を壊さないことを実現することで、強整合性を実現しています。</p></section><div class="parallel-en" lang="en"><p>Spanner achieves strong consistency by writing to other nodes synchronously and by using globally consistent time from TrueTime (described later) and the TrueTime API (described later) to avoid breaking the database event order.</p></div><div lang="zh-CN"><p>Spanner 通过同步写入其他节点以及使用来自 TrueTime（稍后描述）和 TrueTime API（稍后描述）的全局一致时间来避免破坏数据库事件顺序来实现强一致性。</p></div></div>

<blockquote>

<div class="bilingual-unit"><section class="jp-original" lang="ja"><p><strong>💡Tips:</strong> 分散合意にはPaxosが用いられています。</p></section><div class="parallel-en" lang="en"><p><strong> 💡Tips: </strong> Paxos is used for distributed agreement.</p></div><div lang="zh-CN"><p><strong> 💡提示：</strong> Paxos 用于分布式协议。</p></div></div>

</blockquote>

<div class="bilingual-unit"><section class="jp-original" lang="ja"><p>この記事では一貫した時刻を用いて順序付けを壊さない手法について解説していこうと思います。</p></section><div class="parallel-en" lang="en"><p>In this article, I will explain a method that uses consistent times and does not break the ordering.</p></div><div lang="zh-CN"><p>在本文中，我将解释一种使用一致时间且不破坏顺序的方法。</p></div></div>

### Spanner 如何处理节点间的时钟偏差

<p><span class="jp-original" lang="ja">Spannerでのノード間の時刻のズレへのアプローチ</span><span class="parallel-en" lang="en">Approach to time difference between nodes with Spanner</span></p>

<div class="bilingual-unit"><section class="jp-original" lang="ja"><p>Spannerと聞くと原子時計が思い浮かぶ方がいらっしゃるかもしれません。<br/>
Spannerに原子時計が使われているのは事実で、Googleもそのように記載しています。</p></section><div class="parallel-en" lang="en"><p>When you hear the word Spanner, some people may think of an atomic clock.<br/> It is true that Spanner uses an atomic clock, and Google describes it as such.</p></div><div lang="zh-CN"><p>当你听到Spanner这个词时，有些人可能会想到原子钟。<br/> Spanner 确实使用了原子钟，谷歌也这样描述了它。</p></div></div>

<blockquote>

<div class="bilingual-unit"><section class="jp-original" lang="ja"><p>TrueTime を機能させるには、Google のデータセンターに特別なハードウェア（原子時計）を組み込む必要がありました。これにより、他のプロトコル（NTP など）よりも非常に高い時間精度と正確性を実現しています。<a href="https://cloud.google.com/spanner/docs/whitepapers/life-of-reads-and-writes?hl=ja">https://cloud.google.com/spanner/docs/whitepapers/life-of-reads-and-writes?hl=ja</a></p></section><div class="parallel-en" lang="en"><p>To make TrueTime work, special hardware (atomic clocks) had to be built into Google&#x27;s data centers. This provides much higher time precision and accuracy than other protocols (such as NTP). <a href="https://cloud.google.com/spanner/docs/whitepapers/life-of-reads-and-writes?hl=ja">https://cloud.google.com/spanner/docs/whitepapers/life-of-reads-and-writes?hl=ja</a></p></div><div lang="zh-CN"><p>为了使 TrueTime 发挥作用，必须在 Google 的数据中心中内置特殊硬件（原子钟）。这提供了比其他协议（例如 NTP）更高的时间精度和准确度。 <a href="https://cloud.google.com/spanner/docs/whitepapers/life-of-reads-and-writes?hl=ja">https://cloud.google.com/spanner/docs/whitepapers/life-of-reads-and-writes?hl=ja</a></p></div></div>

</blockquote>

<div class="bilingual-unit"><section class="jp-original" lang="ja"><p>原子時計と聞くとソフトウェア開発者が手が出せない領域での問題解決であるかのように見えると思います。<br/>
しかし、実際にはSpannerやTrueTime API（後述）の仕組みには原子時計は必須ではありません。</p></section><div class="parallel-en" lang="en"><p>When you hear about atomic clocks, you may think that they solve problems in areas that are beyond the reach of software developers.<br/> However, in reality, an atomic clock is not required for the mechanisms of Spanner and TrueTime API (described later).</p></div><div lang="zh-CN"><p>当您听说原子钟时，您可能会认为它们解决了软件开发人员无法解决的领域的问题。<br/> 然而，实际上，Spanner 和 TrueTime API（稍后描述）的机制并不需要原子钟。</p></div></div>

### TrueTime

<p><span class="jp-original" lang="ja">TrueTime</span><span class="parallel-en" lang="en">TrueTime</span></p>

<div class="bilingual-unit"><section class="jp-original" lang="ja"><p>TrueTimeとは高精度な時刻ソースを用いた時刻データです。<br/>
Spannerでは原子時計+GPSによる冗長化がなされています。</p></section><div class="parallel-en" lang="en"><p>TrueTime is time data using a highly accurate time source.<br/> Spanner uses atomic clock + GPS for redundancy.</p></div><div lang="zh-CN"><p>TrueTime 是使用高精度时间源的时间数据。<br/> Spanner使用原子钟+GPS进行冗余。</p></div></div>

### TrueTime API

<p><span class="jp-original" lang="ja">TrueTime API</span><span class="parallel-en" lang="en">TrueTime API</span></p>

<a href="/reposts/0288/20241213144058.png"><img loading="lazy" src="/reposts/0288/20241213144058.png" width="636" height="308" alt="Spanner 论文中的 TrueTime 示意图" /></a>

<div class="bilingual-unit"><section class="jp-original" lang="ja"><p><br/>
Spanner: Google’s Globally-Distributed Database page 5
<a href="https://static.googleusercontent.com/media/research.google.com/ja//archive/spanner-osdi2012.pdf">https://static.googleusercontent.com/media/research.google.com/ja//archive/spanner-osdi2012.pdf</a></p></section><div class="parallel-en" lang="en"><p><br/> Spanner: Google’s Globally-Distributed Database page 5 <a href="https://static.googleusercontent.com/media/research.google.com/ja//archive/spanner-osdi2012.pdf">https://static.googleusercontent.com/media/research.google.com/ja//archive/spanner-osdi2012.pdf</a></p></div><div lang="zh-CN"><p><br/> Spanner：Google 的全球分布式数据库第 5 页 <a href="https://static.googleusercontent.com/media/research.google.com/ja//archive/spanner-osdi2012.pdf">https://static.googleusercontent.com/media/research.google.com/ja//archive/spanner-osdi2012.pdf</a></p></div></div>

<div class="bilingual-unit"><section class="jp-original" lang="ja"><p>分散システムにおいて、一貫した時刻を提供することが困難であることはノード間の時刻にズレに起因します。<br/>
TrueTime APIとは高精度な時刻ソースを用いて、ノード間での時刻のズレを明らかにします。<br/>
言い換えると今存在しているノードの中で最も時刻が早いノードと、遅いノードの信頼できない時刻の区間が明らかにされています。<br/>
ノード間の時刻のズレの最大値がわかっていれば、書き込みを観測可能にするまでその分だけ待機することで時刻による不整合を防げます。Spannerではこの技術をCommit Waitと呼んでいます。</p></section><div class="parallel-en" lang="en"><p>In a distributed system, it is difficult to provide consistent time due to time differences between nodes.<br/> TrueTime API uses a highly accurate time source to reveal time discrepancies between nodes.<br/> In other words, the node with the earliest time among the currently existing nodes and the unreliable time interval of the late node are clarified.<br/> If you know the maximum time difference between nodes, you can prevent time inconsistencies by waiting that amount before making writes observable. Spanner calls this technique Commit Wait.</p></div><div lang="zh-CN"><p>在分布式系统中，由于节点之间的时间差异，很难提供一致的时间。<br/> TrueTime API 使用高度准确的时间源来揭示节点之间的时间差异。<br/> 也就是说，明确了当前存在的节点中时间最早的节点和迟到节点的不可靠时间间隔。<br/> 如果您知道节点之间的最大时间差，则可以通过在使写入可观察之前等待该时间来防止时间不一致。 Spanner 将这种技术称为“提交等待”。</p></div></div>

<blockquote>

<div class="bilingual-unit"><section class="jp-original" lang="ja"><p><strong>💡Tips: データベースにはMVCC（Multiversion Concurrency Control）という技術があります。</strong><br/>
これはトランザクションの複数のデータバージョンを同時に保持し、更新中のトランザクションが他の読み取り処理をブロックしないようにする仕組みです。<br/>
これにより、読取は過去の安定した状態を参照でき、更新は独立して進行可能になります。<br/>
ここではデータベースはトランザクション開始時刻（またはコミット時刻）を元に最新の適用可能なデータを返すと考えてください。</p></section><div class="parallel-en" lang="en"><p><strong> 💡Tips: Databases have a technology called MVCC (Multiversion Concurrency Control). </strong> <br/> This is a mechanism to maintain multiple data versions of a transaction at the same time, ensuring that updating transactions do not block other read operations. <br/> This allows readers to see a past stable state and allows updates to proceed independently. <br/> Consider that the database returns the latest applicable data based on the transaction start time (or commit time).</p></div><div lang="zh-CN"><p><strong> 💡Tips：数据库有一种技术叫MVCC（多版本并发控制）。 </strong> <br/> 这是一种同时维护事务的多个数据版本的机制，确保更新事务不会阻塞其他读操作。 <br/> 这允许读者看到过去的稳定状态并允许更新独立进行。 <br/> 考虑数据库根据事务开始时间（或提交时间）返回最新的适用数据。</p></div></div>

</blockquote>

<figure><a href="/reposts/0288/diagram-03.svg"><img loading="lazy" src="/reposts/0288/diagram-03.svg" alt="图 3" /></a><figcaption><a href="/reposts/0288/diagram-03.mmd">Mermaid</a></figcaption></figure>

<details><summary>图中文字对照</summary><ul><li><span class="jp-original" lang="ja">Node B (1ms遅延)</span><span class="parallel-en" lang="en">Node B (1ms delay)</span><br/><span lang="zh-CN">节点B（1ms延迟）</span></li><li><span class="jp-original" lang="ja">Node A (1ms先行)</span><span class="parallel-en" lang="en">Node A (1ms lead)</span><br/><span lang="zh-CN">节点A（领先1ms）</span></li><li><span class="jp-original" lang="ja">Node Aは13:00:001に書き込みが発生と認識</span><span class="parallel-en" lang="en">Node A recognizes that a write occurred at 13:00:001</span><br/><span lang="zh-CN">节点 A 识别出写入发生在 13:00:001</span></li><li><span class="jp-original" lang="ja">Xに「val=100」と書き込み要求</span><span class="parallel-en" lang="en">Request to write “val=100” to X</span><br/><span lang="zh-CN">请求将“val=100”写入X</span></li><li><span class="jp-original" lang="ja">X は 13:00:001 以降のバージョンで読めるよ</span><span class="parallel-en" lang="en">X can be read in versions after 13:00:001</span><br/><span lang="zh-CN">X 可以在 13:00:001 之后的版本中读取</span></li><li><span class="jp-original" lang="ja">13:00:001 以降のXを読み込む要求</span><span class="parallel-en" lang="en">Request to read X after 13:00:001</span><br/><span lang="zh-CN">请求在 13:00:001 之后读取 X</span></li><li><span class="jp-original" lang="ja">X = null だとレスポンス</span><span class="parallel-en" lang="en">If X = null then response</span><br/><span lang="zh-CN">如果 X = null 则响应</span></li><li><span class="jp-original" lang="ja">TrueTimeAPIとCommit がないケース</span><span class="parallel-en" lang="en">Case without TrueTimeAPI and Commit</span><br/><span lang="zh-CN">没有 TrueTimeAPI 和 Commit 的情况</span></li></ul></details>

<figure><a href="/reposts/0288/diagram-04.svg"><img loading="lazy" src="/reposts/0288/diagram-04.svg" alt="图 4" /></a><figcaption><a href="/reposts/0288/diagram-04.mmd">Mermaid</a></figcaption></figure>

<details><summary>图中文字对照</summary><ul><li><span class="jp-original" lang="ja">Node B (-1ms遅延)</span><span class="parallel-en" lang="en">Node B (-1ms delay)</span><br/><span lang="zh-CN">节点 B（-1ms 延迟）</span></li><li><span class="jp-original" lang="ja">Node A (+1ms先行)</span><span class="parallel-en" lang="en">Node A (+1ms lead)</span><br/><span lang="zh-CN">节点 A（+1ms 领先）</span></li><li><span class="jp-original" lang="ja">Node AはTrueTimeAPIでTS取得</span><span class="parallel-en" lang="en">Node A obtains TS using TrueTimeAPI</span><br/><span lang="zh-CN">节点A使用TrueTimeAPI获取TS</span></li><li><span class="jp-original" lang="ja">Commit Wait終了この時点で全レプリカ間で書き込み確定が因果的に保証可能</span><span class="parallel-en" lang="en">Commit Wait ends At this point, write confirmation can be causally guaranteed between all replicas</span><br/><span lang="zh-CN">Commit等待结束此时，所有副本之间可以因果保证写入确认</span></li><li><span class="jp-original" lang="ja">NodeBはCommit Wait完了により</span><span class="parallel-en" lang="en">NodeB completes Commit Wait</span><br/><span lang="zh-CN">NodeB完成Commit等待</span></li><li><span class="jp-original" lang="ja">安全にX=100を返せる</span><span class="parallel-en" lang="en">Can safely return X=100</span><br/><span lang="zh-CN">可以安全返回X=100</span></li><li><span class="jp-original" lang="ja">Xに「val=100」と書き込み要求</span><span class="parallel-en" lang="en">Request to write “val=100” to X</span><br/><span lang="zh-CN">请求将“val=100”写入X</span></li><li><span class="jp-original" lang="ja">Commit Wait開始 (2ms待機)</span><span class="parallel-en" lang="en">Start Commit Wait (2ms wait)</span><br/><span lang="zh-CN">开始提交等待（2ms等待）</span></li><li><span class="jp-original" lang="ja">X = 100 (確定状態で反映)</span><span class="parallel-en" lang="en">X = 100 (reflected in confirmed state)</span><br/><span lang="zh-CN">X = 100（反映在确认状态）</span></li><li><span class="jp-original" lang="ja">X は 13:00:002 以降のバージョンで読めるよ</span><span class="parallel-en" lang="en">X can be read in versions after 13:00:002</span><br/><span lang="zh-CN">X 可以在 13:00:002 之后的版本中读取</span></li><li><span class="jp-original" lang="ja">「13:00:001以降のXを読みたい」</span><span class="parallel-en" lang="en">&quot;I want to read X after 13:00:001&quot;</span><br/><span lang="zh-CN">“我想在 13:00:001 之后阅读 X”</span></li><li><span class="jp-original" lang="ja">TrueTimeとCommit Waitを用いるケース</span><span class="parallel-en" lang="en">Cases using TrueTime and Commit Wait</span><br/><span lang="zh-CN">使用 TrueTime 和 Commit Wait 的案例</span></li></ul></details>

<div class="bilingual-unit"><section class="jp-original" lang="ja"><p>また、TrueTimeAPIの重要な役割として、時刻のズレが一定以上になったノードを排除する役割も担っています。<br/>
この時刻のズレが一定以上になったノードを排除するのは後ほどのなぜ原子時計が必要だったのかとも関わってくるため、少し覚えておいてください。</p></section><div class="parallel-en" lang="en"><p>Another important role of TrueTimeAPI is to eliminate nodes whose time lag exceeds a certain level.<br/> Please keep this in mind as this process of eliminating nodes whose time lag exceeds a certain level is related to why an atomic clock was needed later.</p></div><div lang="zh-CN"><p>TrueTimeAPI的另一个重要作用是淘汰时间滞后超过一定程度的节点。<br/> 请记住这一点，因为消除时间滞后超过一定水平的节点的过程与后来需要原子钟的原因有关。</p></div></div>

### Spanner 为什么同时使用原子钟和 GPS

<p><span class="jp-original" lang="ja">Spannerはなぜ原子時計+GPSなのか</span><span class="parallel-en" lang="en">Why is Spanner an atomic clock + GPS?</span></p>

<div class="bilingual-unit"><section class="jp-original" lang="ja"><p>ではSpannerはなぜ原子時計とGPSを利用しているのでしょうか。<br/>
これを考えるのにあたってキーとなるのは、先ほどの「ノード間の時刻のズレの最大値がわかっていれば、書き込みを観測可能にするまでその分だけ待機」という部分です。<br/>
例えば、最大1時間ずれたノードがあると仮定すると、書き込みは観測可能になるまでに1時間待機する必要があります。<br/>
言い換えると1つのトランザクションに1時間かかるということになり、そのようなパフォーマンスのデータベースは現代の高頻度に書き換えが起こるアプリケーションでは到底利用できないでしょう。<br/>
1時間という値は大げさですが、このゆらぎを小さくするために原子時計とGPSが用いられています。<br/>
また、先ほどTrueTimeAPIには一定以上の時刻のズレがあるノードを排除する仕組みがあると言いました。<br/>
この高精度クロックと一定以上のズレがあるノードを排除する仕組みでSpannerは一貫性と高パフォーマンスを実現しています。<br/>
ちなみにSpannerは原子時計とGPSを用いることで、このノード間の時刻のゆらぎを1~7msにすることができ、ほとんどの場合は4msの待機で済むようです。</p></section><div class="parallel-en" lang="en"><p>So why does Spanner use atomic clocks and GPS?<br/> The key to thinking about this is the part I mentioned earlier, ``If you know the maximum time difference between nodes, wait for that amount until writing becomes observable.&#x27;&#x27;<br/> For example, assuming there are nodes that are off by at most 1 hour, writes will have to wait 1 hour before becoming observable.<br/> In other words, one transaction takes an hour, and databases with that kind of performance are simply not usable in today&#x27;s high-rewrite applications.<br/> Although the value of 1 hour is an exaggeration, atomic clocks and GPS are used to reduce this fluctuation.<br/> Also, as I mentioned earlier, TrueTime API has a mechanism to exclude nodes that have a time lag of more than a certain value.<br/> Spanner achieves consistency and high performance by using this high-precision clock and a mechanism that eliminates nodes with deviations above a certain level.<br/> By the way, Spanner uses an atomic clock and GPS to reduce the time fluctuation between nodes to 1 to 7 ms, and in most cases it seems that only a 4 ms wait is required.</p></div><div lang="zh-CN"><p>那么为什么Spanner要使用原子钟和GPS呢？<br/> 思考这个问题的关键是我之前提到的部分，“如果您知道节点之间的最大时间差，请等待该时间直到可观察到写入。”<br/> 例如，假设有节点最多关闭 1 小时，则写入操作必须等待 1 小时才能可观察。<br/> 换句话说，一个事务需要一个小时，具有这种性能的数据库在当今的高重写应用程序中根本无法使用。<br/> 虽然1小时的数值有些夸张，但原子钟和GPS被用来减少这种波动。<br/> 另外，正如我之前提到的，TrueTime API 有一种机制可以排除时间滞后超过特定值的节点。<br/> Spanner 通过使用这种高精度时钟和消除偏差超过一定水平的节点的机制来实现一致性和高性能。<br/> 顺便说一句，Spanner 使用原子钟和 GPS 将节点之间的时间波动减少到 1 到 7 ms，大多数情况下似乎只需要 4 ms 的等待。</p></div></div>

<blockquote>

<div class="bilingual-unit"><section class="jp-original" lang="ja"><p>In our production environ-ment, ε is typically a sawtooth function of time, varying from about 1 to 7 ms over each poll interval. ε is there- fore 4 ms most of the time</p></section><div class="parallel-en" lang="en"><p>In our production environ-ment, ε is typically a sawtooth function of time, varying from about 1 to 7 ms over each poll interval. ε is there- fore 4 ms most of the time</p></div><div lang="zh-CN"><p>在我们的生产环境中，ε 通常是时间的锯齿函数，在每个轮询间隔内变化约 1 到 7 毫秒。因此大多数情况下 ε 为 4 ms</p></div></div>

<div class="bilingual-unit"><section class="jp-original" lang="ja"><p>引用元: Spanner: Google’s Globally-Distributed Database page 5 <br/>
<a href="https://static.googleusercontent.com/media/research.google.com/ja//archive/spanner-osdi2012.pdf">https://static.googleusercontent.com/media/research.google.com/ja//archive/spanner-osdi2012.pdf</a>
<br/></p></section><div class="parallel-en" lang="en"><p>Source: Spanner: Google’s Globally-Distributed Database page 5 <br/> <a href="https://static.googleusercontent.com/media/research.google.com/ja//archive/spanner-osdi2012.pdf">https://static.googleusercontent.com/media/research.google.com/ja//archive/spanner-osdi2012.pdf</a> <br/></p></div><div lang="zh-CN"><p>资料来源：Spanner：Google 全球分布式数据库第 5 页 <br/> <a href="https://static.googleusercontent.com/media/research.google.com/ja//archive/spanner-osdi2012.pdf">https://static.googleusercontent.com/media/research.google.com/ja//archive/spanner-osdi2012.pdf</a> <br/></p></div></div>

</blockquote>

## TiDB 的时间戳预言机（TSO）与 Percolator 论文

<p><span class="jp-original" lang="ja">TiDBのTimestamp Oracle (TSO) とPercolator論文</span><span class="parallel-en" lang="en">TiDB&#x27;s Timestamp Oracle (TSO) and Percolator papers</span></p>

<div class="bilingual-unit"><section class="jp-original" lang="ja"><p>Spannerの論文を元にしたNewSQLという種類に分類されるデータベースがあります。<br/>
TiDBではSpannerと違い、原子時計を必須としていません。<br/>
Spannerでは高いパフォーマンスのために原子時計を用いていたはずです。<br/>
しかしTiDBはどのようにして高いパフォーマンスを原子時計を用いずに実現したのでしょうか。<br/>
その秘密はTiDBを構成するコンポーネントである PlacementDriver(PD)が提供するTimestamp Oracleにあります。</p></section><div class="parallel-en" lang="en"><p>There is a database classified as NewSQL based on Spanner&#x27;s paper.<br/> Unlike Spanner, TiDB does not require an atomic clock.<br/> Spanner would have used an atomic clock for high performance.<br/> But how did TiDB achieve such high performance without using an atomic clock?<br/> The secret lies in the Timestamp Oracle provided by PlacementDriver (PD), a component of TiDB.</p></div><div lang="zh-CN"><p>有一个数据库根据Spanner的论文分类为NewSQL。<br/> 与 Spanner 不同，TiDB 不需要原子钟。<br/> 为了获得高性能，Spanner会使用原子钟。<br/> 但是 TiDB 是如何在不使用原子钟的情况下实现如此高性能的呢？<br/> 秘密在于 TiDB 组件 PlacementDriver (PD) 提供的 Timestamp Oracle。</p></div></div>

<blockquote>

<div class="bilingual-unit"><section class="jp-original" lang="ja"><p>💡Tips:  <strong>TiDBのTimestamp OracleはGoogleによる論文「Large-scale Incremental Processing Using Distributed Transactions and Notifications 」に基づいています。</strong><br/>
<a href="https://research.google/pubs/large-scale-incremental-processing-using-distributed-transactions-and-notifications/">https://research.google/pubs/large-scale-incremental-processing-using-distributed-transactions-and-notifications/<br/>
</a><a href="https://www.usenix.org/legacy/event/osdi10/tech/full_papers/Peng.pdf">https://www.usenix.org/legacy/event/osdi10/tech/full_papers/Peng.pdf</a></p></section><div class="parallel-en" lang="en"><p>💡Tips: <strong> TiDB&#x27;s Timestamp Oracle is based on the paper &quot;Large-scale Incremental Processing Using Distributed Transactions and Notifications&quot; by Google. </strong> <br/> <a href="https://research.google/pubs/large-scale-incremental-processing-using-distributed-transactions-and-notifications/">https://research.google/pubs/large-scale-incremental-processing-using-distributed-transactions-and-notifications/<br/>
</a> <a href="https://www.usenix.org/legacy/event/osdi10/tech/full_papers/Peng.pdf">https://www.usenix.org/legacy/event/osdi10/tech/full_papers/Peng.pdf</a></p></div><div lang="zh-CN"><p>💡Tips：<strong> TiDB 的 Timestamp Oracle 是基于 Google 的论文《Large-scale IncrementalProcessingUsingDistributedTransactionsandNotifications》。 </strong> <br/> <a href="https://research.google/pubs/large-scale-incremental-processing-using-distributed-transactions-and-notifications/">https://research.google/pubs/large-scale-incremental-processing-using-distributed-transactions-and-notifications/<br/>
</a> <a href="https://www.usenix.org/legacy/event/osdi10/tech/full_papers/Peng.pdf">https://www.usenix.org/legacy/event/osdi10/tech/full_papers/Peng.pdf</a></p></div></div>

</blockquote>

### Placement Driver（PD）

<p><span class="jp-original" lang="ja">PlacementDriver（PD）</span><span class="parallel-en" lang="en">PlacementDriver（PD）</span></p>

<a href="/reposts/0288/20241213144059.png"><img loading="lazy" src="/reposts/0288/20241213144059.png" width="800" height="418" alt="TiDB 时间服务示意图" /></a>

<div class="bilingual-unit"><section class="jp-original" lang="ja"><p>
引用元: オープンソースの分散型NewSQLデータベースによるタイムサービス配信の仕組み
<a href="https://pingcap.co.jp/blog/how-an-open-source-distributed-newsql-database-delivers-time-services/">https://pingcap.co.jp/blog/how-an-open-source-distributed-newsql-database-delivers-time-services/</a></p></section><div class="parallel-en" lang="en"><p> Source: Time service delivery mechanism using open source distributed NewSQL database <a href="https://pingcap.co.jp/blog/how-an-open-source-distributed-newsql-database-delivers-time-services/">https://pingcap.co.jp/blog/how-an-open-source-distributed-newsql-database-delivers-time-services/</a></p></div><div lang="zh-CN"><p> 来源：使用开源分布式 NewSQL 数据库的时间服务交付机制 <a href="https://pingcap.co.jp/blog/how-an-open-source-distributed-newsql-database-delivers-time-services/">https://pingcap.co.jp/blog/how-an-open-source-distributed-newsql-database-delivers-time-services/</a></p></div></div>

<div class="bilingual-unit"><section class="jp-original" lang="ja"><p>PlacementDriver（PD）はTiDBを構成する一つのコンポーネントです。<br/>
これはetcdを内部に組み込んでおり、Raftによるリーダー選出やデータレプリケーションを行います。<br/>
ここでは複数のサーバーで構成されたPDというものがあり、そのうちひとつのノードがリーダーを担っているというふうに理解していただければ大丈夫です。</p></section><div class="parallel-en" lang="en"><p>PlacementDriver (PD) is one component that makes up TiDB.<br/> This has etcd built into it, and performs leader selection and data replication using Raft.<br/> Here, you can understand that there is a PD that is made up of multiple servers, and one node is the leader.</p></div><div lang="zh-CN"><p>PlacementDriver (PD) 是构成 TiDB 的组件之一。<br/> 它内置了 etcd，并使用 Raft 执行领导者选举和数据复制。<br/> 这里，你可以理解为有一个PD，是由多台服务器组成的，其中一个节点是leader。</p></div></div>

<blockquote>

<div class="bilingual-unit"><section class="jp-original" lang="ja"><p>💡Tips: Raft Consensus Algorithmについて <br/>
Raftについてはここでは詳しく触れませんが、これも分散システムにおける一貫性、分断耐性とクラッシュリカバリー時の安全性を担保するための仕組みです。<br/>
手前味噌となり恐縮ですが、Raftについても解説している資料がありますので、もし興味があればこちらの資料をご覧ください</p></section><div class="parallel-en" lang="en"><p>💡Tips: About Raft Consensus Algorithm <br/> I will not discuss Raft in detail here, but it is also a mechanism to ensure consistency, partition tolerance, and safety during crash recovery in distributed systems.<br/> I apologize for the inconvenience, but there is a document that also explains Raft, so if you are interested, please take a look at this document.</p></div><div lang="zh-CN"><p>💡Tips：关于Raft共识算法 <br/> 这里不详细讨论Raft，但它也是分布式系统中保证一致性、分区容错性以及崩溃恢复时的安全性的机制。<br/> 对于给您带来的不便，我深表歉意，但是有一个文档也解释了Raft，所以如果您有兴趣，请看一下这个文档。</p></div></div>

<div class="bilingual-unit"><section class="jp-original" lang="ja"><p><a href="https://speakerdeck.com/bootjp/what-is-raft-strengths-and-weaknesses-based-on-its-mechanism">https://speakerdeck.com/bootjp/what-is-raft-strengths-and-weaknesses-based-on-its-mechanism</a><br/>
Raftとは？ 仕組みから考える得意なこと苦手なこと/What is Raft? Strengths and Weaknesses Based on Its Mechanism</p></section><div class="parallel-en" lang="en"><p><a href="https://speakerdeck.com/bootjp/what-is-raft-strengths-and-weaknesses-based-on-its-mechanism">https://speakerdeck.com/bootjp/what-is-raft-strengths-and-weaknesses-based-on-its-mechanism</a> <br/> What is Raft? What is Raft? Strengths and Weaknesses Based on Its Mechanism</p></div><div lang="zh-CN"><p><a href="https://speakerdeck.com/bootjp/what-is-raft-strengths-and-weaknesses-based-on-its-mechanism">https://speakerdeck.com/bootjp/what-is-raft-strengths-and-weaknesses-based-on-its-mechanism</a> <br/> 什么是 Raft？什么是Raft？基于其机制的优点和缺点</p></div></div>

</blockquote>

### 什么是时间戳预言机？

<p><span class="jp-original" lang="ja">Timestamp Oracleとは？</span><span class="parallel-en" lang="en">What is Timestamp Oracle?</span></p>

<div class="bilingual-unit"><section class="jp-original" lang="ja"><p>Timestamp OracleはPlacementDriver(PD)により提供される時刻のデータです。<br/>
TiDBではこの時刻を用いることで命令の順序関係を管理しています。<br/>
Timestamp Oracleの内部は物理タイムスタンプと論理タイムスタンプをあわせたハイブリッドクロックとなっています。<br/>
物理タイムスタンプ部はUNIX タイムスタンプを想像してもらうと良いでしょう。<br/>
ハイブリッドクロックはインクリメントされていく数値を想像してもらうとわかりやすいです。</p></section><div class="parallel-en" lang="en"><p>Timestamp Oracle is time data provided by PlacementDriver (PD).<br/> TiDB uses this time to manage the order of instructions.<br/> Timestamp Inside Oracle is a hybrid clock that combines physical timestamps and logical timestamps.<br/> For the physical timestamp section, it would be best to imagine a UNIX timestamp.<br/> A hybrid clock can be easily understood by imagining a numerical value that is incremented.</p></div><div lang="zh-CN"><p>Timestamp Oracle 是 PlacementDriver (PD) 提供的时间数据。<br/> TiDB 利用这段时间来管理指令的顺序。<br/> Oracle内部的时间戳是一个混合时钟，结合了物理时间戳和逻辑时间戳。<br/> 对于物理时间戳部分，最好想象一个 UNIX 时间戳。<br/> 通过想象一个递增的数值，可以很容易地理解混合时钟。</p></div></div>

<a href="/reposts/0288/20241213144100.png"><img loading="lazy" src="/reposts/0288/20241213144100.png" width="800" height="335" alt="TiDB 时间戳预言机（TSO）" /></a>

<div class="bilingual-unit"><section class="jp-original" lang="ja"><p><br/>
引用元: TiDB のタイムスタンプ Oracle (TSO)
<a href="https://docs.pingcap.com/ja/tidb/stable/tso">https://docs.pingcap.com/ja/tidb/stable/tso</a></p></section><div class="parallel-en" lang="en"><p><br/> Source: TiDB timestamp Oracle (TSO) <a href="https://docs.pingcap.com/ja/tidb/stable/tso">https://docs.pingcap.com/ja/tidb/stable/tso</a></p></div><div lang="zh-CN"><p><br/> 来源：TiDB 时间戳 Oracle (TSO) <a href="https://docs.pingcap.com/ja/tidb/stable/tso">https://docs.pingcap.com/ja/tidb/stable/tso</a></p></div></div>

<div class="bilingual-unit"><section class="jp-original" lang="ja"><p>前半の物理タイムスタンプはPlacementDriverのリーダーの時刻から+3秒までをetcdにデータを保存し、全ノードで巻き戻ることのない時刻を扱います。</p></section><div class="parallel-en" lang="en"><p>The first half of the physical timestamp stores data up to +3 seconds from the PlacementDriver leader&#x27;s time in etcd, and handles the time that does not roll back on all nodes.</p></div><div lang="zh-CN"><p>物理时间戳的前半部分在etcd中存储从PlacementDriver领导者时间起最多+3秒的数据，并处理在所有节点上不回滚的时间。</p></div></div>

<blockquote>

<div class="bilingual-unit"><section class="jp-original" lang="ja"><p>時刻の校正を終了した後、新しいPDリーダーはTSOサービスの配信を開始します。現PDリーダーがダウンした後、次に選出されたPDリーダーが時刻の校正が正常に行えるように、現PDリーダーは時間サービスを配信した後、毎回Tlastをetcdに格納する必要があります。しかし、PDリーダーが毎回そうしていたら、PDのパフォーマンスが大きく損なわれてしまいます。そこで、そのような問題を避けるために、PDリーダーは割り当て可能な時間枠Txをあらかじめ設定しておきます。その初期値は3秒です。<br/>
<a href="https://pingcap.co.jp/blog/how-an-open-source-distributed-newsql-database-delivers-time-services/">https://pingcap.co.jp/blog/how-an-open-source-distributed-newsql-database-delivers-time-services/</a></p></section><div class="parallel-en" lang="en"><p>After finishing the time calibration, the new PD leader will start delivering TSO services. After the current PD leader goes down, the current PD leader must store Tlast in etcd every time after delivering time services so that the next elected PD leader can successfully calibrate the time. However, if PD leaders do this every time, PD performance will be seriously compromised. Therefore, to avoid such problems, the PD leader presets the allocable time slot Tx. Its initial value is 3 seconds. <br/> <a href="https://pingcap.co.jp/blog/how-an-open-source-distributed-newsql-database-delivers-time-services/">https://pingcap.co.jp/blog/how-an-open-source-distributed-newsql-database-delivers-time-services/</a></p></div><div lang="zh-CN"><p>完成时间校准后，新的PD领导者将开始提供TSO服务。当前领导者宕机后，当前PD Leader每次交付时间服务后都必须将Tlast存储在etcd中，以便下一个当选的PD Leader能够成功校准时间。然而，如果 PD 领导者每次都这样做，PD 的绩效将会受到严重影响。因此，为了避免此类问题，PD领导者预设了可分配的时隙Tx。其初始值为3秒。 <br/> <a href="https://pingcap.co.jp/blog/how-an-open-source-distributed-newsql-database-delivers-time-services/">https://pingcap.co.jp/blog/how-an-open-source-distributed-newsql-database-delivers-time-services/</a></p></div></div>

</blockquote>

<div class="bilingual-unit"><section class="jp-original" lang="ja"><p>そして、後半のロジカルクロック部は現在のリーダーノードがメモリ上の操作でアトミックにインクリメントします。<br/>
このような構成を取ることで高いパフォーマンスで決して戻ることのない単調増加する時刻を実現しています。</p></section><div class="parallel-en" lang="en"><p>The logical clock part in the second half is atomically incremented by the current leader node through memory operations.<br/> This configuration allows for high performance and a monotonically increasing time that never returns.</p></div><div lang="zh-CN"><p>后半部分的逻辑时钟部分由当前领导者节点通过内存操作原子递增。<br/> 这种配置可实现高性能和单调增加且永不返回的时间。</p></div></div>

### 时间戳预言机的局限

<p><span class="jp-original" lang="ja">Timestamp Oracleの欠点</span><span class="parallel-en" lang="en">Disadvantages of Timestamp Oracle</span></p>

<div class="bilingual-unit"><section class="jp-original" lang="ja"><p>PDを用いたTimestamp Oracleは非常にうまく原子時計を不要としています。<br/>
しかし、PDのリーダーノードがクラッシュした場合に新たなリーダーが選出されるまでの間時刻を発行することができません。<br/>
これはデータベースで言い換えると「新たなリーダーが選出されるまでの間トランザクションを行うことができない」といえます。<br/>
しかし、PDのリーダーノードがクラッシュすることは稀です。<br/>
また、計画的なメンテナンスの入れ替えであれば安全にリーダーを交代できるため、信頼性の高いパブリッククラウド上のインスタンスでは現実的に動作するアーキテクチャとなっています。<br/>
<br/></p></section><div class="parallel-en" lang="en"><p>Timestamp Oracle using PD does a very good job of eliminating the need for an atomic clock.<br/> However, if the PD leader node crashes, it will not be possible to issue the time until a new leader is elected.<br/> Translated into a database, this can be said to be ``transactions cannot be performed until a new leader is elected.&#x27;&#x27;<br/> However, it is rare for the PD leader node to crash.<br/> Additionally, the leader can be safely replaced during planned maintenance, making this an architecture that can realistically work with instances on highly reliable public clouds.<br/>
<br/></p></div><div lang="zh-CN"><p>使用 PD 的时间戳 Oracle 在消除对原子钟的需求方面做得非常好。<br/> 但是，如果PD领导者节点崩溃，则在选举新领导者之前将无法发布时间。<br/> 翻译成数据库，这可以说是“在选举出新的领导者之前，事务无法执行。”<br/> 然而，PD领导者节点崩溃的情况很少见。<br/> 此外，领导者可以在计划维护期间安全地更换，从而使该架构成为可以与高度可靠的公共云上的实例实际配合使用的架构。<br/>
<br/></p></div></div>

## CockroachDB 的读时等待策略

<p><span class="jp-original" lang="ja">CockroachDBにおける「読む際の待機」戦略</span><span class="parallel-en" lang="en">“Wait on read” strategy in CockroachDB</span></p>

<div class="bilingual-unit"><section class="jp-original" lang="ja"><p>CockroachDBもTiDBと同じくリアルクロックと論理タイムスタンプを用います。<br/>
ノード間の時刻の同期にはNTPを用いますが、この場合ノード間の時刻のゆらぎが100ms ~ 250msほどになると述べられています。</p></section><div class="parallel-en" lang="en"><p>CockroachDB, like TiDB, uses a real clock and logical timestamps.<br/> NTP is used to synchronize time between nodes, but it is said that in this case, the time fluctuation between nodes is about 100ms to 250ms.</p></div><div lang="zh-CN"><p>CockroachDB 与 TiDB 一样，使用真实时钟和逻辑时间戳。<br/> NTP用于同步节点之间的时间，但据说在这种情况下，节点之间的时间波动约为100ms到250ms。</p></div></div>

<blockquote>

<div class="bilingual-unit"><section class="jp-original" lang="ja"><p>Synchronization hardware helps minimize the upper bound. In Spanner’s case, Google mentions an upper bound of 7ms. That’s pretty tight; by contrast, using <a href="https://en.wikipedia.org/wiki/Network_Time_Protocol">NTP</a> for clock synchronization is likely to give somewhere between 100ms and 250ms.<br/>
<a href="https://www.cockroachlabs.com/blog/living-without-atomic-clocks/">https://www.cockroachlabs.com/blog/living-without-atomic-clocks/</a></p></section><div class="parallel-en" lang="en"><p>Synchronization hardware helps minimize the upper bound. In Spanner’s case, Google mentions an upper bound of 7ms. That’s pretty tight; by contrast, using <a href="https://en.wikipedia.org/wiki/Network_Time_Protocol">NTP</a> for clock synchronization is likely to give somewhere between 100ms and 250ms.<br/>
<a href="https://www.cockroachlabs.com/blog/living-without-atomic-clocks/">https://www.cockroachlabs.com/blog/living-without-atomic-clocks/</a></p></div><div lang="zh-CN"><p>同步硬件有助于最小化上限。在 Spanner 的例子中，Google 提到了 7 毫秒的上限。这相当紧；相比之下，使用 <a href="https://en.wikipedia.org/wiki/Network_Time_Protocol">NTP</a> 对于时钟同步可能会给出 100ms 到 250ms 之间的时间。<br/>
<a href="https://www.cockroachlabs.com/blog/living-without-atomic-clocks/">https://www.cockroachlabs.com/blog/living-without-atomic-clocks/</a></p></div></div>

</blockquote>

<div class="bilingual-unit"><section class="jp-original" lang="ja"><p>CockroachDBではSpannerが書き込み時に待機するのとは対称的に、読み込み時に待機する可能性があります。<br/>
考え方はSpannerと同じで、ノード間のゆらぎがある時間に書き込みが発生したことを検知したらゆらぎ分の時間読み出しを待機するという仕組みになっています。</p></section><div class="parallel-en" lang="en"><p>In CockroachDB, Spanner can wait on reads as opposed to waiting on writes.<br/> The idea is the same as Spanner, and if it detects that a write has occurred at a time when there is fluctuation between nodes, it will wait for a read for a period of time corresponding to the fluctuation.</p></div><div lang="zh-CN"><p>在 CockroachDB 中，Spanner 可以等待读取而不是等待写入。<br/> 其思想与Spanner相同，如果在节点间存在波动的时刻检测到发生了写入，则会等待与波动对应的一段时间的读取。</p></div></div>

### 读时等待的局限

<p><span class="jp-original" lang="ja">CockroachDBの読み出し時待機の欠点</span><span class="parallel-en" lang="en">Disadvantages of waiting on read in CockroachDB</span></p>

<div class="bilingual-unit"><section class="jp-original" lang="ja"><p>CockroachDBの読み出し時待機の最大の欠点は、NTPによる時刻同期の精度が低いため、最大250msもの待機が必要になる可能性があることです。<br/>
これは、Spannerの4msと比較すると非常に長い待機時間となり、読み取り性能に大きな影響を与える可能性があります。<br/>
<br/></p></section><div class="parallel-en" lang="en"><p>The biggest drawback to CockroachDB&#x27;s read wait is that it can require up to 250ms of wait time due to the low accuracy of NTP time synchronization.<br/> This is a very long latency compared to Spanner&#x27;s 4ms and can significantly impact read performance.<br/>
<br/></p></div><div lang="zh-CN"><p>CockroachDB 读取等待的最大缺点是，由于 NTP 时间同步的精度较低，可能需要长达 250ms 的等待时间。<br/> 与 Spanner 的 4 毫秒相比，这是一个非常长的延迟，并且会显着影响读取性能。<br/>
<br/></p></div></div>

## 三种方案的取舍

<p><span class="jp-original" lang="ja">各アプローチのトレードオフとまとめ</span><span class="parallel-en" lang="en">Tradeoffs and summary of each approach</span></p>

### TrueTime API（Spanner）

<p><span class="jp-original" lang="ja">TrueTime API (Spanner)</span><span class="parallel-en" lang="en">TrueTime API (Spanner)</span></p>

<ul>

<li>

<div class="bilingual-unit"><section class="jp-original" lang="ja"><p>現実の時刻でイベントの順序付けを行う</p></section><div class="parallel-en" lang="en"><p>Order events by real time</p></div><div lang="zh-CN"><p>按实时顺序排列事件</p></div></div>

</li>

<li>

<div class="bilingual-unit"><section class="jp-original" lang="ja"><p>ノード間の時刻のズレの最大値を算出し、その分の書き込みを待機する</p></section><div class="parallel-en" lang="en"><p>Calculate the maximum time difference between nodes and wait for writing by that amount</p></div><div lang="zh-CN"><p>计算节点之间的最大时间差并等待该时间的写入</p></div></div>

</li>

<li>

<div class="bilingual-unit"><section class="jp-original" lang="ja"><p>原子時計とGPSを用いて高精度な時刻同期を実現することで、書き込み待機に時間を最小化する

</p></section><div class="parallel-en" lang="en"><p>Minimize write wait time by achieving highly accurate time synchronization using an atomic clock and GPS </p></div><div lang="zh-CN"><p>使用原子钟和 GPS 实现高精度时间同步，最大限度地减少写入等待时间 </p></div></div>

<ul>

<li>

<div class="bilingual-unit"><section class="jp-original" lang="ja"><p>通常は4msほどの書き込み待機がある</p></section><div class="parallel-en" lang="en"><p>There is usually a write wait of about 4ms.</p></div><div lang="zh-CN"><p>通常有大约 4ms 的写入等待时间。</p></div></div>

</li>

</ul>

</li>

</ul>

### 时间戳预言机（TiDB）

<p><span class="jp-original" lang="ja">Timestamp Oracle (TiDB)</span><span class="parallel-en" lang="en">Timestamp Oracle (TiDB)</span></p>

<ul>

<li>

<div class="bilingual-unit"><section class="jp-original" lang="ja"><p>リアル時刻と単調増加する論理タイムスタンプを用いてイベントの順序付けを行う

</p></section><div class="parallel-en" lang="en"><p>Order events using real time and monotonically increasing logical timestamps </p></div><div lang="zh-CN"><p>使用实时且单调递增的逻辑时间戳对事件进行排序 </p></div></div>

<ul>

<li>

<div class="bilingual-unit"><section class="jp-original" lang="ja"><p>前半46ビットの物理タイムスタンプ</p></section><div class="parallel-en" lang="en"><p>First 46-bit physical timestamp</p></div><div lang="zh-CN"><p>第一个 46 位物理时间戳</p></div></div>

</li>

<li>

<div class="bilingual-unit"><section class="jp-original" lang="ja"><p>後半18ビットの論理タイムスタンプ</p></section><div class="parallel-en" lang="en"><p>Second half 18-bit logical timestamp</p></div><div lang="zh-CN"><p>后半部分 18 位逻辑时间戳</p></div></div>

</li>

</ul>

</li>

<li>

<div class="bilingual-unit"><section class="jp-original" lang="ja"><p>リアル時刻の部分は過去のPDのリーダーが書き込んだ最大値になるため、正確な値ではない</p></section><div class="parallel-en" lang="en"><p>The real time part is the maximum value written by past PD leaders, so it is not an accurate value.</p></div><div lang="zh-CN"><p>实时部分是过去PD领导者写入的最大值，因此不是准确值。</p></div></div>

</li>

<li>

<div class="bilingual-unit"><section class="jp-original" lang="ja"><p>PDのリーダーノードがクラッシュした場合、次のリーダーが選出されるまで時刻が取得できない</p></section><div class="parallel-en" lang="en"><p>If the PD leader node crashes, the time cannot be obtained until the next leader is elected.</p></div><div lang="zh-CN"><p>如果PD Leader节点宕机，则在选出下一个Leader之前无法获取时间。</p></div></div>

</li>

</ul>

### 类似 TrueTime API 的读时等待（CockroachDB）

<p><span class="jp-original" lang="ja">TrueTimeAPI like な読み込み待機(CockroachDB)</span><span class="parallel-en" lang="en">TrueTimeAPI like read wait (CockroachDB)</span></p>

<ul>

<li>

<div class="bilingual-unit"><section class="jp-original" lang="ja"><p>リアル時刻とロジカルクロックを組み合わせてイベントの順序付けを行う</p></section><div class="parallel-en" lang="en"><p>Sequencing events by combining real time and logical clock</p></div><div lang="zh-CN"><p>通过结合实时和逻辑时钟对事件进行排序</p></div></div>

</li>

<li>

<div class="bilingual-unit"><section class="jp-original" lang="ja"><p>NTPによる時刻同期を用いるため、ノード間で100ms～250msのゆらぎが発生する</p></section><div class="parallel-en" lang="en"><p>Due to time synchronization using NTP, fluctuations of 100ms to 250ms occur between nodes.</p></div><div lang="zh-CN"><p>由于使用NTP进行时间同步，节点之间会出现100ms至250ms的波动。</p></div></div>

</li>

<li>

<div class="bilingual-unit"><section class="jp-original" lang="ja"><p>読み取り時に、読み取り対象のデータへの書き込みがあった場合、読み込み時に待機が必要となる</p></section><div class="parallel-en" lang="en"><p>When reading, if there is a write to the data to be read, a wait is required during reading.</p></div><div lang="zh-CN"><p>读取时，如果要读取的数据有写入，则读取时需要等待。</p></div></div>

</li>

</ul>

## 小结

<p><span class="jp-original" lang="ja">まとめ</span><span class="parallel-en" lang="en">Summary</span></p>

<div class="bilingual-unit"><section class="jp-original" lang="ja"><p>分散システムにおいてナイーブに時刻を扱うと、ノード間の時刻のズレによって一貫性が壊れる可能性があります。これは分散システムにおける重要な課題の一つです。<br/>
この課題に対して、GoogleのSpannerはTrueTimeAPIによる信頼できない時間幅を明確にし、その分の観測を待機するという手法で解決しました。<br/>
TiDBはTimestamp Oracleによる中央集権的な時刻の発行と、ハイブリッドクロックにより単調増加する時刻とそのパフォーマンスの問題を解決しました。<br/>
CockroachDBは読み込み時の待機戦略を取り、非中央集権で一貫性を実現しました。<br/>
これらの事例から分かるように、適切な設計と実装を行うことで、分散システムでも順序付けられたイベントを安全に扱うことが可能です。<br/>
<br/></p></section><div class="parallel-en" lang="en"><p>If time is handled naively in a distributed system, consistency may be broken due to time differences between nodes. This is one of the important challenges in distributed systems.<br/> Google&#x27;s Spanner solved this problem by clarifying the unreliable time range using TrueTimeAPI and waiting for observations for that period.<br/> TiDB solves the problem of monotonically increasing time and its performance with a centralized time publication using the Timestamp Oracle and a hybrid clock.<br/> CockroachDB uses a wait-on-read strategy to achieve decentralized consistency.<br/> These examples demonstrate that with proper design and implementation, it is possible to safely handle ordered events in distributed systems.<br/>
<br/></p></div><div lang="zh-CN"><p>如果在分布式系统中简单地处理时间，则可能会由于节点之间的时间差异而破坏一致性。这是分布式系统中的重要挑战之一。<br/> Google 的 Spanner 通过使用 TrueTimeAPI 澄清不可靠的时间范围并等待该时间段的观察结果解决了这个问题。<br/> TiDB 通过使用 Timestamp Oracle 和混合时钟的集中式时间发布解决了时间单调递增的问题及其性能。<br/> CockroachDB使用读等待策略来实现去中心化的一致性。<br/> 这些示例表明，通过正确的设计和实现，可以安全地处理分布式系统中的有序事件。<br/>
<br/></p></div></div>

<hr/>

## 加入我们

<p><span class="jp-original" lang="ja">仲間を募集しています</span><span class="parallel-en" lang="en">We are looking for friends</span></p>

<div class="bilingual-unit"><section class="jp-original" lang="ja"><p>株式会社hacomonoでは一緒に働く仲間を募集しています。<br/>
私たちは、技術の背景と仕組みを深く理解し、そのトレードオフを見極めながら、ビジネスニーズに合わせた適切な実装ができるエンジニアを探しています。<br/>
</p></section><div class="parallel-en" lang="en"><p>Hacomono Co., Ltd. is looking for people to work with us.<br/> We are looking for engineers who have a deep understanding of the technology background and mechanisms, and who can identify trade-offs and implement appropriate implementations that meet business needs.<br/>
</p></div><div lang="zh-CN"><p>Hacomono Co., Ltd. 正在寻找与我们合作的人才。<br/> 我们正在寻找对技术背景和机制有深入了解的工程师，能够识别权衡并实施满足业务需求的适当实施。<br/>
</p></div></div>

<p><a href="https://www.hacomono.co.jp/recruit/engineer">株式会社hacomono</a></p>

<p><a href="https://www.notion.so/65f1c0a6e2574d22b2842b40a8e15358">採用ウィッシュリスト（プロダクトチーム） | Notion</a></p>
