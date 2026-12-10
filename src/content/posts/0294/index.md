---
author: "bootjp（上田義明）"
pubDatetime: 2026-12-10T06:13:34+00:00
timezone: "UTC"
title: "云原生数据库为什么分离计算与存储？"
contentType: "repost"
area: "distributed-systems"
lang: "zh-CN"
draft: false
featured: false
tags: ["转载", "bootjp", "分布式系统", "数据库"]
description: "从扩容、组件生命周期和日志应用理解 Aurora、Spanner 等系统的存算边界。"
bilingual: true
---

<aside class="source-note">

- bootjp（上田義明） · [クラウドネイティブなデータベースはなぜコンピュートとストレージを分離するのか](https://techblog.hacomono.jp/entry/2025/12/12/000000) · 2025-12-12

</aside>

<link rel="stylesheet" href="/reposts/bootjp-editions.css" />

<fieldset class="bootjp-editions"><legend>对照语言</legend><label><input type="radio" name="bootjp-reading" checked /> 日本語＋中文</label> <label><input id="bootjp-en" type="radio" name="bootjp-reading" /> English＋中文</label></fieldset>

<a href="/reposts/0294/20251211225428.png"><img loading="lazy" src="/reposts/0294/20251211225428.png" width="1200" height="675" alt="云原生数据库的存算分离" /></a>

<blockquote>

<div class="bilingual-unit"><section class="jp-original" lang="ja"><p>この記事は <a href="https://qiita.com/advent-calendar/2025/hacomono">hacomono Advent Calendar 2025</a> の12日目の記事です。</p></section><div class="parallel-en" lang="en"><p>This article is the 12th day article of <a href="https://qiita.com/advent-calendar/2025/hacomono"> hacomono Advent Calendar 2025 </a>.</p></div><div lang="zh-CN"><p>本文是 <a href="https://qiita.com/advent-calendar/2025/hacomono"> hacomono 降临节日历 2025 </a> 的第 12 天文章。</p></div></div>

</blockquote>

<div class="bilingual-unit"><section class="jp-original" lang="ja"><p>基盤本部で今後のhacomonoのアーキテクチャ設計をしている <a href="https://x.com/bootjp">@bootjp</a> と申します。<br/>
今年はマイクロサービス化に向けての社内共通のイベントバスの設計や基盤周りの設計/実装を行っていました。<br/>
</p></section><div class="parallel-en" lang="en"><p>I am currently designing the future hacomono architecture at the Infrastructure Headquarters. <a href="https://x.com/bootjp">@bootjp</a> My name is.<br/> This year, we were designing a common internal event bus and designing/implementing the infrastructure for microservices.<br/>
</p></div><div lang="zh-CN"><p>我目前正在基础设施总部设计未来的 hacomono 架构。 <a href="https://x.com/bootjp">@bootjp</a> 我的名字是。<br/> 今年，我们正在设计一个通用的内部事件总线，并设计/实现微服务的基础设施。<br/>
</p></div></div>

<iframe src="https://speakerdeck.com/player/820a28a937bc4662bf896af302c65c50" title="Speaker Deck" style="width:100%;aspect-ratio:16/9;border:0" loading="lazy" allowfullscreen></iframe>

<div class="bilingual-unit"><section class="jp-original" lang="ja"><p> 
<br/><br/>
以前にはこのような記事を書き、分散システムや分散データベース、分散ストレージなどが大好きです。<br/>
</p></section><div class="parallel-en" lang="en"><p> 
<br/><br/> I&#x27;ve written articles like this before and I love things like distributed systems, distributed databases, and distributed storage.<br/>
</p></div><div lang="zh-CN"><p> 
<br/><br/> 我以前写过这样的文章，我喜欢分布式系统、分布式数据库和分布式存储等东西。<br/>
</p></div></div>

<p><a href="https://techblog.hacomono.jp/entry/2024/12/18/000000">分散システムにおける一貫した時刻の取り扱いの課題と解決策 - Spanner TiDB CockroachDBに学ぶ - hacomono TECH BLOG</a></p>

<div class="bilingual-unit"><section class="jp-original" lang="ja"><p>「Goで作って理解するRaftベースRedis互換KVS」という同人誌も書いています。<br/>
</p></section><div class="parallel-en" lang="en"><p>I also write a doujinshi called ``Create and understand Raft-based Redis-compatible KVS with Go&#x27;&#x27;.<br/>
</p></div><div lang="zh-CN"><p>我还写了一篇同人志，名为《用 Go 创建并理解基于 Raft 的 Redis 兼容 KVS》。<br/>
</p></div></div>

<p><a href="https://techbookfest.org/product/nvCYxrw1szsgJThN9HQTyd?productVariantID=wC0ZbcNHCPwUpPyk3TmTUX">Go言語で作って理解する Raftベース Redis互換KVS：ぶーとにゃんしすてむず</a></p>

<div class="bilingual-unit"><section class="jp-original" lang="ja"><p>
もし興味のある方はお手にとってみてください。<br/>
<br/></p></section><div class="parallel-en" lang="en"><p> If you are interested, please take a look.<br/>
<br/></p></div><div lang="zh-CN"><p> 如果您有兴趣，请看一下。<br/>
<br/></p></div></div>

## 引言

<p><span class="jp-original" lang="ja">はじめに</span><span class="parallel-en" lang="en">Introduction</span></p>

<div class="bilingual-unit"><section class="jp-original" lang="ja"><p>今回は「クラウドネイティブデータベース」と言われる、昨今のデータベースにおけるコンピューティングとストレージの分離について、どのような動機でこの構成になったのか、利用者としてどのようなメリットがあるのか、そしてトレードオフは何かということについて記事を書かせていただきます。</p></section><div class="parallel-en" lang="en"><p>This time, I would like to write an article about the separation of computing and storage in modern databases called &quot;cloud-native databases.&quot; What was the motivation for this configuration, what are the benefits for users, and what are the trade-offs.</p></div><div lang="zh-CN"><p>这次，我想写一篇关于现代数据库中计算和存储分离的文章，称为“云原生数据库”。这种配置的动机是什么，对用户有什么好处，以及有哪些权衡。</p></div></div>

### 术语定义

<p><span class="jp-original" lang="ja">用語の定義</span><span class="parallel-en" lang="en">Definition of terms</span></p>

<div class="bilingual-unit"><section class="jp-original" lang="ja"><p>コンピュート (Compute) ステートレスな計算層: データベース処理における「計算・処理」を担当する部分です。CPUやメモリを使用し、SQLのパース、実行計画の作成、キャッシュ管理などを行います。重要なのは、この層は「ステートレス（状態を持たない）」として扱えるよう設計されている点です。万が一このノードが故障しても、永続化されたデータそのものは失われません。<br/>
ストレージ (Storage)ステートフルな保存層: データを実際に「永続化（保存）」する部分です。ここがシステムの「正（Source of Truth）」となります。クラウドネイティブDBにおいては、単なるディスクではなく、分散ファイルシステムやオブジェクトストレージなどが用いられ、自己修復機能やデータの多重化を担当する「ステートフル（状態を持つ）」で高信頼な層として機能します。</p></section><div class="parallel-en" lang="en"><p>Compute Stateless calculation layer: This is the part responsible for &quot;calculation/processing&quot; in database processing. It uses CPU and memory to parse SQL, create execution plans, manage cache, etc. Importantly, this layer is designed to be stateless. Even if this node fails, the persisted data itself will not be lost.<br/> Storage Stateful storage layer: This is the part that actually “persists” (saves) the data. This is the &quot;Source of Truth&quot; of the system. Cloud-native DB uses distributed file systems and object storage, not just disks, and functions as a &quot;stateful&quot; and highly reliable layer that is responsible for self-healing functions and data multiplexing.</p></div><div lang="zh-CN"><p>Compute Stateless计算层：这是数据库处理中负责“计算/处理”的部分。它使用CPU和内存来解析SQL、创建执行计划、管理缓存等。重要的是，这一层被设计为无状态的。即使这个节点出现故障，持久化的数据本身也不会丢失。<br/> 存储 有状态存储层：这是实际“持久化”（保存）数据的部分。这是系统的“真理之源”。云原生数据库使用分布式文件系统和对象存储，而不仅仅是磁盘，并且充当“有状态”且高可靠的层，负责自愈功能和数据复用。</p></div></div>

### 什么是云原生数据库？

<p><span class="jp-original" lang="ja">クラウドネイティブなデータベースとは？</span><span class="parallel-en" lang="en">What is a cloud-native database?</span></p>

<div class="bilingual-unit"><section class="jp-original" lang="ja"><p>クラウドネイティブなデータベースとはなんでしょうか？<br/>
Cloud Native Computing Foundationによってクラウドネイティブについては以下のように定義されています。</p></section><div class="parallel-en" lang="en"><p>What is a cloud-native database?<br/> Cloud Native is defined by the Cloud Native Computing Foundation as follows:</p></div><div lang="zh-CN"><p>什么是云原生数据库？<br/> 云原生计算基金会对云原生的定义如下：</p></div></div>

<blockquote>

<div class="bilingual-unit"><section class="jp-original" lang="ja"><p><strong>CNCF Cloud Native Definition v1.1</strong></p></section><div class="parallel-en" lang="en"><p><strong>CNCF Cloud Native Definition v1.1</strong></p></div><div lang="zh-CN"><p><strong>CNCF 云原生定义 v1.1</strong></p></div></div>

<div class="bilingual-unit"><section class="jp-original" lang="ja"><p>クラウドネイティブ技術は、パブリッククラウド、プライベートクラウド、ハイブリッドクラウドなどの<strong>近代的でダイナミックな環境</strong>において、<strong>スケーラブルなアプリケーションを構築および実行するための能力を組織にもたらします。</strong> このアプローチの代表例に、コンテナ、サービスメッシュ、マイクロサービス、イミュータブルインフラストラクチャ、および宣言型APIがあります。</p></section><div class="parallel-en" lang="en"><p>Cloud-native technologies include public clouds, private clouds, hybrid clouds, etc.<strong>modern and dynamic environment</strong>In,<strong>Give your organization the power to build and run scalable applications.</strong> Typical examples of this approach include containers, service meshes, microservices, immutable infrastructure, and declarative APIs.</p></div><div lang="zh-CN"><p>云原生技术包括公有云、私有云、混合云等。<strong>现代且充满活力的环境</strong>在，<strong>使您的组织能够构建和运行可扩展的应用程序。</strong> 这种方法的典型示例包括容器、服务网格、微服务、不可变基础设施和声明性 API。</p></div></div>

<div class="bilingual-unit"><section class="jp-original" lang="ja"><p>これらの手法により、<strong>回復性、管理力、および可観測性のある疎結合システムが実現</strong>します。 <strong><strong>これらを堅牢な自動化と組み合わせることで、</strong>エンジニアはインパクトのある変更を最小限の労力で頻繁かつ予測どおりに行うことができます。</strong></p></section><div class="parallel-en" lang="en"><p>With these methods,<strong>Delivers loosely coupled systems that are resilient, manageable, and observable</strong>I will. <strong><strong>By combining these with robust automation,</strong>Engineers can make impactful changes frequently and predictably with minimal effort.</strong></p></div><div lang="zh-CN"><p>通过这些方法，<strong>提供具有弹性、可管理且可观察的松散耦合系统</strong>我会的。 <strong><strong>通过将这些与强大的自动化相结合，</strong>工程师可以以最小的努力频繁且可预测地做出有影响力的更改。</strong></p></div></div>

<div class="bilingual-unit"><section class="jp-original" lang="ja"><p>Cloud Native Computing Foundationは、オープンソースでベンダー中立プロジェクトのエコシステムを育成・維持して、このパラダイムの採用を促進したいと考えてます。 私たちは最先端のパターンを民主化し、これらのイノベーションを誰もが利用できるようにします。</p></section><div class="parallel-en" lang="en"><p>The Cloud Native Computing Foundation hopes to foster and maintain an ecosystem of open source, vendor-neutral projects to encourage adoption of this paradigm. We democratize cutting-edge patterns and make these innovations available to everyone.</p></div><div lang="zh-CN"><p>云原生计算基金会希望培育和维护一个开源、供应商中立项目的生态系统，以鼓励采用这种范例。我们使尖端模式民主化，并将这些创新提供给每个人。</p></div></div>

<div class="bilingual-unit"><section class="jp-original" lang="ja"><p><a href="https://github.com/cncf/toc/blob/main/DEFINITION.md#%E6%97%A5%E6%9C%AC%E8%AA%9E%E7%89%88">https://github.com/cncf/toc/blob/main/DEFINITION.md#日本語版</a></p></section><div class="parallel-en" lang="en"><p><a href="https://github.com/cncf/toc/blob/main/DEFINITION.md#%E6%97%A5%E6%9C%AC%E8%AA%9E%E7%89%88">https://github.com/cncf/toc/blob/main/DEFINITION.md#Japanese version</a></p></div><div lang="zh-CN"><p><a href="https://github.com/cncf/toc/blob/main/DEFINITION.md#%E6%97%A5%E6%9C%AC%E8%AA%9E%E7%89%88">https://github.com/cncf/toc/blob/main/DEFINITION.md#日文版</a></p></div></div>

<div class="bilingual-unit"><section class="jp-original" lang="ja"><p>※強調は筆者によるもの</p></section><div class="parallel-en" lang="en"><p>*Emphasis is by the author.</p></div><div lang="zh-CN"><p>*强调是作者所言。</p></div></div>

</blockquote>

<div class="bilingual-unit"><section class="jp-original" lang="ja"><p>私がクラウドネイティブデータベースを語るうえで重要になると考える要素は以下です。</p></section><div class="parallel-en" lang="en"><p>The following are the elements that I think are important when talking about cloud-native databases.</p></div><div lang="zh-CN"><p>以下是我认为在谈论云原生数据库时重要的元素。</p></div></div>

<ul>

<li>

<div class="bilingual-unit"><section class="jp-original" lang="ja"><p>近代的でダイナミックな環境</p></section><div class="parallel-en" lang="en"><p>modern and dynamic environment</p></div><div lang="zh-CN"><p>现代且充满活力的环境</p></div></div>

</li>

<li>

<div class="bilingual-unit"><section class="jp-original" lang="ja"><p>スケーラブルなアプリケーションを構築するための能力を組織にもたらす</p></section><div class="parallel-en" lang="en"><p>Give your organization the power to build scalable applications</p></div><div lang="zh-CN"><p>使您的组织有能力构建可扩展的应用程序</p></div></div>

</li>

<li>

<div class="bilingual-unit"><section class="jp-original" lang="ja"><p>回復性、管理力、および可観測性のある疎結合システムが実現</p></section><div class="parallel-en" lang="en"><p>Delivers loosely coupled systems that are resilient, manageable, and observable</p></div><div lang="zh-CN"><p>提供具有弹性、可管理且可观察的松散耦合系统</p></div></div>

</li>

<li>

<div class="bilingual-unit"><section class="jp-original" lang="ja"><p>インパクトのある変更を最小限の労力で頻繁かつ予測どおりに行うことができます。</p></section><div class="parallel-en" lang="en"><p>Make impactful changes frequently and predictably with minimal effort.</p></div><div lang="zh-CN"><p>以最小的努力频繁且可预测地做出有影响力的改变。</p></div></div>

</li>

</ul>

<div class="bilingual-unit"><section class="jp-original" lang="ja"><p>つまりパブリッククラウドであるか、プライベートクラウドであるかを問わず、動的にスケールできるアプリケーションを構築するための能力をもたらすもの、そして回復性、管理力、および可観測性のある疎結合システムが実現でき、インパクトのある変更が最小限の労力で実現できるもの、と言えそうです。<br/>
この記事ではこれらの要素を兼ね備えたよりデータベースをクラウドネイティブなデータベースとします。<br/>
より具体的にはいわゆる通常のアプリケーションが利用するRDBMSとして（Online Transaction Processing）利用では Amazon Aurora、Amazon Aurora DSQL、Cloud Spanner、TiDB（TiKV）、Neon、Cloud AlloyDBなどを指します。<br/>
分析などの（Online Analytical Processing）の分野ではDatabricks、Snowflake、Cloud BigQuery、Amazon Athenaなどが相当すると考えています。<br/>
この記事ではアプリケーションがデータストアとして利用するRDBMSを掘り下げていきます。</p></section><div class="parallel-en" lang="en"><p>This means providing the ability to build applications that can dynamically scale, whether in public or private clouds, and loosely coupled systems that are resilient, manageable, and observable, and that allow impactful changes to be made with minimal effort.<br/> In this article, we will refer to a database that combines these elements as a cloud-native database.<br/> More specifically, RDBMS used by so-called normal applications (Online Transaction Processing) refers to Amazon Aurora, Amazon Aurora DSQL, Cloud Spanner, TiDB (TiKV), Neon, Cloud AlloyDB, etc.<br/> In the field of analytics (Online Analytical Processing), we believe that Databricks, Snowflake, Cloud BigQuery, Amazon Athena, etc. are equivalent.<br/> In this article, we will delve into the RDBMS that applications use as data stores.</p></div><div lang="zh-CN"><p>这意味着提供构建可动态扩展的应用程序的能力，无论是在公共云还是私有云中，以及具有弹性、可管理和可观察的松散耦合系统，并且允许以最小的努力做出有影响力的更改。<br/> 在本文中，我们将结合这些元素的数据库称为云原生数据库。<br/> 更具体地说，所谓普通应用程序（在线事务处理）使用的RDBMS是指Amazon Aurora、Amazon Aurora DSQL、Cloud Spanner、TiDB（TiKV）、Neon、Cloud AlloyDB等。<br/> 在分析（在线分析处理）领域，我们认为Databricks、Snowflake、Cloud BigQuery、Amazon Athena 等是等效的。<br/> 在本文中，我们将深入研究应用程序用作数据存储的 RDBMS。</p></div></div>

### 云原生数据库出现之前

<p><span class="jp-original" lang="ja">クラウドネイティブデータベース以前の世界</span><span class="parallel-en" lang="en">The world before cloud-native databases</span></p>

<div class="bilingual-unit"><section class="jp-original" lang="ja"><p>従来のデータベースは、「DBサーバー」という一つの筐体の中に CPU・メモリ・ローカルディスクをすべて抱え込む密結合な設計が一般的でした。<br/>
オンプレミスの物理サーバや、初期のクラウド時代の仮想マシン上の RDBMS は、基本的に「そのマシンが落ちたら、そのマシンのディスクもアクセス不能になる」という設計で動作していました。そのため、レプリケーションによるセカンダリーを用意し、フェイルオーバーの仕組みを構築していた方も多いでしょう。<br/>
その後、ストレージ層がネットワークストレージ（SANやAWS EBSなど）に集約され、計算リソースと保存領域が物理的には分かれ始めました。しかし、アーキテクチャとしては依然として「1つのDBインスタンスが1つのボリュームをマウントする」形が主流でした。<br/>
GoogleのAlloyDBの紹介記事にあるように、近年では単にストレージを外出しするだけでなく「データベースのロジックを理解したインテリジェントなストレージ層」へと進化しています。<br/>
</p></section><div class="parallel-en" lang="en"><p>Conventional databases generally have a tightly coupled design in which the CPU, memory, and local disk are all housed in a single casing called a ``DB server.&#x27;&#x27;<br/> RDBMSs on on-premises physical servers and virtual machines in the early cloud era basically operated with the design that if that machine went down, that machine&#x27;s disks would also become inaccessible. Therefore, many people have prepared a secondary system using replication and have built a failover system.<br/> Later, the storage layer was consolidated into network storage (SAN, AWS EBS, etc.), and computational resources and storage space began to be physically separated. However, the mainstream architecture was still one in which one DB instance mounted one volume.<br/> As mentioned in Google&#x27;s AlloyDB introduction article, in recent years, storage has evolved from simply being used externally to becoming an &quot;intelligent storage layer that understands database logic.&quot;<br/>
</p></div><div lang="zh-CN"><p>传统的数据库通常采用紧密耦合的设计，其中CPU、内存和本地磁盘都安装在称为“数据库服务器”的单个外壳中。<br/> 早期云时代的本地物理服务器和虚拟机上的 RDBMS 基本上是按照这样的设计运行的：如果该机器出现故障，该机器的磁盘也将变得无法访问。因此，很多人利用复制准备了辅助系统，并构建了故障转移系统。<br/> 后来存储层整合为网络存储（SAN、AWS EBS等），计算资源和存储空间开始物理分离。但主流架构仍然是一个实例挂载一个卷的架构。<br/> 正如Google的AlloyDB介绍文章中提到的，近年来，存储已经从单纯的外部使用，发展成为“理解数据库逻辑的智能存储层”。<br/>
</p></div></div>

<figure>

<a href="/reposts/0294/20251211183602.png"><img loading="lazy" src="/reposts/0294/20251211183602.png" width="800" height="636" alt="AlloyDB 存储架构" /></a>

<figcaption>

<div class="bilingual-unit"><section class="jp-original" lang="ja"><p>引用元: <a href="https://cloud.google.com/blog/ja/products/databases/alloydb-for-postgresql-intelligent-scalable-storage">AlloyDB for PostgreSQL の仕組み: データベース対応のインテリジェントなストレージ</a></p></section><div class="parallel-en" lang="en"><p>Source: <a href="https://cloud.google.com/blog/ja/products/databases/alloydb-for-postgresql-intelligent-scalable-storage"> How AlloyDB for PostgreSQL works: Database-aware intelligent storage </a></p></div><div lang="zh-CN"><p>来源：<a href="https://cloud.google.com/blog/ja/products/databases/alloydb-for-postgresql-intelligent-scalable-storage"> AlloyDB for PostgreSQL 工作原理：数据库感知智能存储 </a></p></div></div>

</figcaption>

</figure>

<div class="bilingual-unit"><section class="jp-original" lang="ja"><p>AlloyDBの画像を見てわかるように、近年ではストレージをスケールするだけではなく、データベースに最適化したストレージ層の存在があります。<br/>
これはAlloyDBに限らず、Amazon Aurora、Amazon Aurora DSQL、Cloud Spanner、TiDB（TiKV）、Neonにも同様の設計思想が伺えます。<br/>
詳細な解説は後ほど行いますが、疎結合でかつスケールする環境に適応させるためにこのような手法が取られてきました。<br/>
以降では、「なぜコンピュートとストレージを分離するのか」という設計上の動機を主題に据え、その中で Aurora / Spanner / TiDB / Aurora DSQL / Neon を具体例として挟みながら、スケーラビリティ、疎結合、ライフサイクル、分散コンセンサスアルゴリズムといった観点から整理します。<br/>
また、本記事を書くもう一つの背景として、「ストレージを分離するとレイテンシーやスループットが悪くなるのではないか？」という不安にも触れておきたいと思います。<br/>
<br/></p></section><div class="parallel-en" lang="en"><p>As you can see from the image of AlloyDB, in recent years there has been a shift towards not only scaling storage, but also storage tiers that are optimized for databases.<br/> This is not limited to AlloyDB, but the same design philosophy can be seen in Amazon Aurora, Amazon Aurora DSQL, Cloud Spanner, TiDB (TiKV), and Neon.<br/> I will explain the details later, but this approach has been taken to adapt to a loosely coupled and scalable environment.<br/> In what follows, we will focus on the design motivation of ``why separate compute and storage?&#x27;&#x27; and organize it from the perspectives of scalability, loose coupling, lifecycle, and distributed consensus algorithms, using Aurora / Spanner / TiDB / Aurora DSQL / Neon as specific examples.<br/> Also, as another background for writing this article, I would like to touch on the concern that ``separating storage will worsen latency and throughput.&#x27;&#x27;<br/>
<br/></p></div><div lang="zh-CN"><p>正如您从 AlloyDB 的图像中看到的那样，近年来，人们不仅转向扩展存储，而且转向针对数据库优化的存储层。<br/> 这不仅限于 AlloyDB，在 Amazon Aurora、Amazon Aurora DSQL、Cloud Spanner、TiDB (TiKV) 和 Neon 中也可以看到相同的设计理念。<br/> 我稍后会解释细节，但采取这种方法是为了适应松散耦合和可扩展的环境。<br/> 接下来，我们将围绕“为什么计算和存储分离”的设计动机，以 Aurora / Spanner / TiDB / Aurora DSQL / Neon 为例，从可扩展性、松散耦合、生命周期、分布式共识算法等角度进行整理。<br/> 另外，作为撰写本文的另一个背景，我想谈谈“分离存储会恶化延迟和吞吐量”的担忧。<br/>
<br/></p></div></div>

## 哪些问题促使计算与存储分离

<p><span class="jp-original" lang="ja">分離を必要とする課題背景</span><span class="parallel-en" lang="en">Issue background requiring separation</span></p>

### 更快地添加节点，同时降低负载

<p><span class="jp-original" lang="ja">ノード追加時に負荷を少なく、より高速に</span><span class="parallel-en" lang="en">Less load and faster when adding nodes</span></p>

<div class="bilingual-unit"><section class="jp-original" lang="ja"><p>従来のアーキテクチャでリードレプリカを追加するステップを想像してください。 プライマリーノードからスナップショットを転送し、その後の差分ログを適用して追いつく必要があります。DBサイズが数TBになると、このプロセスには数時間かかり、その間ネットワーク帯域とプライマリーノードのI/Oを消費し続けます。<br/>
また転送中はプライマリーノードに負荷がかかり、本番トラフィックのパフォーマンスに影響を与える可能性がありました。<br/>
一方、コンピュートとストレージを分離したアーキテクチャでは、新しいレプリカノードは共有ストレージ層に接続するだけで済みます。 データの物理コピーは不要です。ストレージ層のメタデータを参照すれば即座にデータにアクセスできるため、ノード追加は数分〜数秒で完了します。プライマリーノードへの負荷も最小限で、本番影響を気にせずスケールアウトが可能になります。</p></section><div class="parallel-en" lang="en"><p>Imagine the steps of adding a read replica in a traditional architecture. You must transfer snapshots from the primary node and apply subsequent differential logs to catch up. When the DB size is several TB, this process takes several hours and continues to consume network bandwidth and primary node I/O.<br/> Additionally, during transfer, the primary node was under load, potentially impacting the performance of production traffic.<br/> On the other hand, in a separate compute and storage architecture, new replica nodes only need to connect to the shared storage tier. No physical copy of data is required. Adding nodes can be completed in minutes or seconds, as data can be accessed instantly by referencing the storage layer metadata. The load on the primary node is also minimal, making it possible to scale out without worrying about production impact.</p></div><div lang="zh-CN"><p>想象一下在传统架构中添加只读副本的步骤。您必须从主节点传输快照并应用后续差异日志来赶上。当DB大小为几个TB时，这个过程需要几个小时，并且持续消耗网络带宽和主节点I/O。<br/> 此外，在传输过程中，主节点处于负载状态，可能会影响生产流量的性能。<br/> 另一方面，在独立的计算和存储架构中，新的副本节点只需要连接到共享存储层。不需要数据的物理副本。添加节点可以在几分钟或几秒钟内完成，因为可以通过引用存储层元数据立即访问数据。主节点上的负载也很小，因此可以横向扩展而无需担心生产影响。</p></div></div>

### 更细粒度的扩缩容

<p><span class="jp-original" lang="ja">きめ細やかなスケーリング管理</span><span class="parallel-en" lang="en">Granular scaling management</span></p>

<div class="bilingual-unit"><section class="jp-original" lang="ja"><p>従来のアーキテクチャでは、EBSなどのネットワークストレージを利用することでストレージ容量を独立してスケールすることは可能でした。しかし、各DBインスタンスが独自のストレージボリュームを持つ設計では、先程の項でふれたように新しいリードレプリカを追加する際にデータコピーの時間と負荷という形で課題が残ります。<br/>
コンピュートとストレージを完全に分離したアーキテクチャでは、コンピュートノードがステートレスになります。つまり、新しいノードは共有ストレージ層に接続するだけで即座にデータにアクセスでき、データのコピーや同期を待つ必要がありません。これにより、読み取り負荷の急増に対して数秒から数分で新しいリードレプリカを追加できるようになり、きめ細やかで高速なスケーリングが実現します。<br/>
<br/>
例えばAmazon Auroraでは、すべてのコンピュートノードが同じ分散ストレージ層を参照するため、リードレプリカの追加は瞬時に完了します。従来のようにデータベース全体のスナップショットを転送する必要がないため、スケーリングの俊敏性が大幅に向上します。<br/>
<br/></p></section><div class="parallel-en" lang="en"><p>In traditional architectures, it was possible to scale storage capacity independently by using network storage such as EBS. However, in a design where each DB instance has its own storage volume, challenges remain in the form of data copy time and load when adding a new read replica, as mentioned in the previous section.<br/> In an architecture that completely separates compute and storage, compute nodes are stateless. This means new nodes can simply connect to the shared storage layer and access data immediately without having to wait for data to be copied or synchronized. This allows you to add new read replicas in seconds to minutes for sudden spikes in read load, providing granular and fast scaling.<br/>
<br/> For example, with Amazon Aurora, all compute nodes reference the same distributed storage tier, so adding read replicas is instantaneous. Scaling agility is greatly improved because there is no need to transfer snapshots of the entire database as in the past.<br/>
<br/></p></div><div lang="zh-CN"><p>在传统架构中，可以通过使用EBS等网络存储来独立扩展存储容量。然而，在每个数据库实例都有自己的存储卷的设计中，如上一节所述，在添加新的只读副本时，数据复制时间和负载方面仍然存在挑战。<br/> 在计算和存储完全分离的架构中，计算节点是无状态的。这意味着新节点可以简单地连接到共享存储层并立即访问数据，而无需等待数据被复制或同步。这使您可以在几秒到几分钟内添加新的只读副本，以应对读取负载的突然峰值，从而提供精细且快速的扩展。<br/>
<br/> 例如，使用 Amazon Aurora，所有计算节点都引用相同的分布式存储层，因此添加只读副本是即时的。扩展敏捷性大大提高，因为不需要像过去那样传输整个数据库的快照。<br/>
<br/></p></div></div>

### 分离不同的生命周期

<p><span class="jp-original" lang="ja">異なるライフサイクルの分離</span><span class="parallel-en" lang="en">Separation of different life cycles</span></p>

<div class="bilingual-unit"><section class="jp-original" lang="ja"><p>従来のアーキテクチャでは、コンピュートリソース（CPU・メモリ）とストレージが密結合していたため、両者のライフサイクルを独立して管理することが困難でした。<br/>
例えば、一時的な負荷増加に対応するためにインスタンスをスケールアウトする場合でも、各インスタンスに紐づくストレージも一緒に用意する必要があり、リソースの無駄が生じていました。<br/>
クラウドネイティブの重要な定義の一つに「ダイナミックな環境でのスケーリング」があります。これは、負荷に応じてコンピュートリソースを柔軟に増減できることを意味すると考えています。<br/>
一方で、ストレージの必要容量はアプリケーションのデータ量によって決まり、負荷の変動とは直接的な関係がありません。この非対称性こそが、コンピュートとストレージのライフサイクルを分離する大きな動機となっています。<br/>
コンピュートとストレージを分離することで、それぞれのライフサイクルを独立して管理できるようになります。</p></section><div class="parallel-en" lang="en"><p>In traditional architectures, compute resources (CPU/memory) and storage were tightly coupled, making it difficult to manage the life cycles of both independently.<br/> For example, even when scaling out instances to accommodate a temporary increase in load, storage associated with each instance must also be prepared, resulting in wasted resources.<br/> One of the important definitions of cloud native is &quot;scaling in a dynamic environment.&quot; We believe this means that we can flexibly increase or decrease compute resources depending on the load.<br/> On the other hand, the required storage capacity is determined by the amount of data in the application and has no direct relationship with load fluctuations. This asymmetry is a major motivation for separating the compute and storage lifecycles.<br/> Separating compute and storage allows you to manage their lifecycles independently.</p></div><div lang="zh-CN"><p>在传统架构中，计算资源（CPU/内存）和存储紧密耦合，很难独立管理两者的生命周期。<br/> 例如，即使在扩展实例以适应负载的临时增加时，也必须准备与每个实例相关的存储，从而导致资源浪费。<br/> 云原生的重要定义之一是“动态环境中的扩展”。我们相信这意味着我们可以根据负载灵活地增加或减少计算资源。<br/> 另一方面，所需的存储容量由应用程序中的数据量决定，与负载波动没有直接关系。这种不对称性是分离计算和存储生命周期的主要动机。<br/> 分离计算和存储使您可以独立管理它们的生命周期。</p></div></div>

<ul>

<li>

<div class="bilingual-unit"><section class="jp-original" lang="ja"><p>コンピュートのライフサイクル: ピーク時には数分でリードレプリカを追加し、負荷が下がればすぐに削減できます。コンピュートノードはステートレスなので、起動・停止のコストが低く、必要な分だけ稼働させることでコストを最適化できます。</p></section><div class="parallel-en" lang="en"><p>Compute lifecycle: Add read replicas in minutes during peak times and reduce them as soon as the load drops. Compute nodes are stateless, so startup and shutdown costs are low, and you can optimize costs by running them only as needed.</p></div><div lang="zh-CN"><p>计算生命周期：在高峰时段在几分钟内添加只读副本，并在负载下降时立即减少它们。计算节点是无状态的，因此启动和关闭成本很低，并且您可以通过仅根据需要运行它们来优化成本。</p></div></div>

</li>

<li>

<div class="bilingual-unit"><section class="jp-original" lang="ja"><p>ストレージのライフサイクル: データ量の増加に応じて段階的に拡張し、一度確保した容量は削除されない限り維持されます。ストレージ層は常時稼働し、すべてのコンピュートノードからアクセス可能な状態を保ちます。</p></section><div class="parallel-en" lang="en"><p>Storage lifecycle: Expands in stages as data volume increases, and once reserved capacity is maintained unless deleted. The storage tier is always on and remains accessible from all compute nodes.</p></div><div lang="zh-CN"><p>存储生命周期：随着数据量的增加分阶段扩展，并且一旦保留的容量将被保留，除非被删除。存储层始终处于开启状态，并且可以从所有计算节点进行访问。</p></div></div>

</li>

</ul>

<div class="bilingual-unit"><section class="jp-original" lang="ja"><p>この分離により、例えばAmazon Auroraでは、夜間のバッチ処理のために一時的にリードレプリカを追加し、処理完了後すぐに削除するといった運用が可能になります。従来のアーキテクチャでは、レプリカ追加時にデータコピーが必要だったため、このような柔軟な運用は現実的ではありませんでした。<br/>
また、Aurora Serverless v2やNeonのようなシステムでは、コンピュートノードを完全に停止し、アクセスがあったときだけ自動的に起動する「ゼロスケーリングキャパシティ」や「Scale to Zero」という概念も実現されています。これは、コンピュートとストレージが完全に独立しているからこそ可能な設計です。</p></section><div class="parallel-en" lang="en"><p>This separation makes it possible for Amazon Aurora, for example, to temporarily add read replicas for nightly batch processing and remove them immediately after the processing is complete. With conventional architectures, this kind of flexible operation was not practical because data copying was required when adding a replica.<br/> Systems like Aurora Serverless v2 and Neon also implement the concept of &quot;zero scaling capacity&quot; or &quot;Scale to Zero,&quot; in which compute nodes are completely stopped and automatically started only when accessed. This design is possible because compute and storage are completely independent.</p></div><div lang="zh-CN"><p>例如，这种分离使得 Amazon Aurora 可以临时添加只读副本以进行夜间批处理，并在处理完成后立即删除它们。在传统架构中，这种灵活的操作并不实用，因为添加副本时需要复制数据。<br/> Aurora Serverless v2 和 Neon 等系统还实现了“零扩展容量”或“扩展至零”的概念，其中计算节点完全停止并仅在访问时自动启动。这种设计是可能的，因为计算和存储是完全独立的。</p></div></div>

<div class="bilingual-unit"><section class="jp-original" lang="ja"><p><a href="https://aws.amazon.com/jp/about-aws/whats-new/2024/11/amazon-aurora-serverless-v2-scaling-zero-capacity/">Amazon Aurora Serverless v2 がゼロキャパシティへのスケーリングをサポート - AWS</a>
<a href="https://docs.aws.amazon.com/ja_jp/AmazonRDS/latest/AuroraUserGuide/aurora-serverless-v2-auto-pause.html">Aurora Serverless v2 の自動一時停止と再開によるゼロ ACU へのスケーリング - Amazon Aurora</a>
<a href="https://neon.com/docs/introduction/scale-to-zero">Scale to Zero - Neon Docs</a></p></section><div class="parallel-en" lang="en"><p><a href="https://aws.amazon.com/jp/about-aws/whats-new/2024/11/amazon-aurora-serverless-v2-scaling-zero-capacity/"> Amazon Aurora Serverless v2 supports scaling to zero capacity - AWS </a> <a href="https://docs.aws.amazon.com/ja_jp/AmazonRDS/latest/AuroraUserGuide/aurora-serverless-v2-auto-pause.html"> Aurora Serverless v2 scales to zero ACU with automatic pause and resume - Amazon Aurora </a> <a href="https://neon.com/docs/introduction/scale-to-zero"> Scale to Zero - Neon Docs </a></p></div><div lang="zh-CN"><p><a href="https://aws.amazon.com/jp/about-aws/whats-new/2024/11/amazon-aurora-serverless-v2-scaling-zero-capacity/"> Amazon Aurora Serverless v2 支持扩展到零容量 - AWS </a> <a href="https://docs.aws.amazon.com/ja_jp/AmazonRDS/latest/AuroraUserGuide/aurora-serverless-v2-auto-pause.html"> Aurora Serverless v2 通过自动暂停和恢复扩展到零 ACU - Amazon Aurora </a> <a href="https://neon.com/docs/introduction/scale-to-zero"> 扩展到零 - Neon Docs </a></p></div></div>

## 存储分离后需要重新考虑的设计

<p><span class="jp-original" lang="ja">ストレージの分離に伴う設計の見直し</span><span class="parallel-en" lang="en">Review of design due to storage separation</span></p>

<div class="bilingual-unit"><section class="jp-original" lang="ja"><p>コンピュートとストレージを分離するためには、アーキテクチャの根本的な再設計が必要でした。特に重要なのが、ログの扱いと分散合意の移行です。<br/>
コンピュートとストレージを分離したアーキテクチャでは、従来のデータベース設計における前提が大きく変わります。特に重要なのは、WAL（Write-Ahead Log）やBinlogといった変更ログのコンピュート層でのレプリケーション方式を廃止し、代わりにストレージ層における分散合意アルゴリズムを採用することです。<br/>
そして、その上で疎結合でかつスケールするように設計されたビルディングブロック上に再設計が行われています。</p></section><div class="parallel-en" lang="en"><p>Separating compute and storage required a fundamental redesign of the architecture. Of particular importance are the handling of logs and the migration of distributed agreements.<br/> A separate compute and storage architecture significantly changes the assumptions of traditional database design. Of particular importance is to eliminate change log replication methods such as WAL (Write-Ahead Log) and Binlog at the compute layer, and instead adopt distributed consensus algorithms at the storage layer.<br/> The redesign is then done on building blocks that are designed to be loosely coupled and scale.</p></div><div lang="zh-CN"><p>分离计算和存储需要对架构进行根本性的重新设计。特别重要的是日志的处理和分布式协议的迁移。<br/> 独立的计算和存储架构显着改变了传统数据库设计的假设。尤其重要的是在计算层取消WAL（Write-Ahead Log）和Binlog等变更日志复制方法，而在存储层采用分布式共识算法。<br/> 然后，重新设计是在设计为松散耦合和扩展的构建块上完成的。</p></div></div>

<blockquote>

<div class="bilingual-unit"><section class="jp-original" lang="ja"><p><em>💡Tips: <strong>「Log is the Database」によるボトルネックの解消</strong></em></p></section><div class="parallel-en" lang="en"><p><em> 💡Tips: <strong> Eliminating bottlenecks with &quot;Log is the Database&quot; </strong> </em></p></div><div lang="zh-CN"><p><strong> 💡提示：<strong> 通过“日志就是数据库”消除瓶颈 </strong> </strong></p></div></div>

<div class="bilingual-unit"><section class="jp-original" lang="ja"><p><em>設計の見直しにおいて、もう一つの重要な転換点が「ネットワークに何を流すか」という発想の転換です。</em></p></section><div class="parallel-en" lang="en"><p>Another important turning point in the review of the <em> design was a change in the way we think about ``what should be sent to the network.&#x27;&#x27; </em></p></div><div lang="zh-CN"><p><strong> 设计审查中的另一个重要转折点是我们思考“什么应该发送到网络”的方式发生了变化。</strong></p></div></div>

<div class="bilingual-unit"><section class="jp-original" lang="ja"><p><em>従来のPostgreSQLなどのレプリケーションでは、WAL（変更ログ）の転送に加え、定期的なチェックポイント処理で「変更があったページデータ全体（Full Page Write）」もディスクへ書き出す必要があり、これがネットワーク帯域を圧迫するボトルネックとなっていました。</em></p></section><div class="parallel-en" lang="en"><p><em> In traditional replication such as PostgreSQL, in addition to transferring the WAL (change log), it is also necessary to write the entire changed page data (Full Page Write) to disk during periodic checkpoint processing, which became a bottleneck that put pressure on network bandwidth. </em></p></div><div lang="zh-CN"><p><strong> 在 PostgreSQL 等传统复制中，除了传输 WAL（change log）外，还需要在定期检查点处理时将整个更改页数据（Full Page Write）写入磁盘，这成为对网络带宽造成压力的瓶颈。 </strong></p></div></div>

<div class="bilingual-unit"><section class="jp-original" lang="ja"><p><em>これに対し、AuroraやNeonなどのクラウドネイティブデータベースでは、「Log is the Database」という思想を採用しています。これは、コンピュートノードからストレージ層へ「ログレコード（変更差分）」のみを転送し、ページデータの生成やマージ作業はストレージ層側に任せるというアプローチです。</em></p></section><div class="parallel-en" lang="en"><p><em> In contrast, cloud native databases such as Aurora and Neon adopt the philosophy of &quot;Log is the Database.&quot; This is an approach that only transfers &quot;log records (change differences)&quot; from the compute node to the storage layer, leaving the generation and merging of page data to the storage layer. </em></p></div><div lang="zh-CN"><p><strong> 相比之下，Aurora和Neon等云原生数据库采用“日志就是数据库”的理念。这是一种只将“日志记录（变化差异）”从计算节点传输到存储层的做法，而将页面数据的生成和合并留给存储层。 </strong></p></div></div>

<div class="bilingual-unit"><section class="jp-original" lang="ja"><p><em>これにより、重たいページデータの転送をネットワークから排除し、分離アーキテクチャにおける通信レイテンシーの影響を相殺するほどの高いスループットを実現しています。</em>
<br/></p></section><div class="parallel-en" lang="en"><p><em> This eliminates heavy page data transfers from the network and achieves high throughput that offsets the impact of communication latency in isolated architectures. </em> <br/></p></div><div lang="zh-CN"><p><strong> 这消除了来自网络的大量页面数据传输，并实现了高吞吐量，从而抵消了隔离架构中通信延迟的影响。 </strong> <br/></p></div></div>

</blockquote>

### 将分布式共识移到存储层

<p><span class="jp-original" lang="ja">分散合意をストレージ層に移行</span><span class="parallel-en" lang="en">Move distributed consensus to the storage layer</span></p>

<div class="bilingual-unit"><section class="jp-original" lang="ja"><p>従来のデータベースでは、データの複製や分散合意のロジックがコンピュート層（DBインスタンス）に実装されていました。例えば、PostgreSQLのストリーミングレプリケーションやMySQLのグループレプリケーションでは、各DBインスタンスがWALやBinlogの送受信と適用を担当し、複数ノード間でのデータ整合性を保証していました。<br/>
しかし、コンピュートとストレージを分離したアーキテクチャでは、この分散合意の責任を徐々にストレージ層に移行することで、より効率的なデータ管理が可能になります。<br/>
Amazon Auroraを例にとると、ストレージ層自体がログの適用とクォーラムベースのレプリケーションを実装しており、3つのアベイラビリティーゾーンにまたがる6つのコピーのうち、書き込みには過半数のノードからの確認があれば成功とみなす仕組みになっています。<br/>
この設計により、コンピュートノード(DBインスタンス)は複雑なレプリケーション管理から解放され、SQLの実行やトランザクション管理といった本来の役割に集中できるようになります。<br/>
このアプローチにより、コンピュートノードは軽量になり、より高速なスケーリングが可能になります。<br/>
詳細な解説は後述しますが、具体的な実装例として以下のような実装例があります。</p></section><div class="parallel-en" lang="en"><p>In traditional databases, the logic for data replication and distributed consensus is implemented in the compute layer (DB instance). For example, in PostgreSQL streaming replication and MySQL group replication, each DB instance is responsible for sending, receiving, and applying WAL and Binlog, ensuring data consistency across multiple nodes.<br/> However, a separate compute and storage architecture allows for more efficient data management by gradually shifting responsibility for this distributed agreement to the storage layer.<br/> Using Amazon Aurora as an example, the storage layer itself implements log enforcement and quorum-based replication, with a write being considered successful if it is acknowledged by a majority of nodes across six copies across three Availability Zones.<br/> This design frees Compute nodes (DB instances) from complex replication management and allows them to focus on their primary role, such as SQL execution and transaction management.<br/> This approach makes Compute nodes lighter and allows for faster scaling.<br/> A detailed explanation will be given later, but the following is a specific implementation example.</p></div><div lang="zh-CN"><p>在传统数据库中，数据复制和分布式共识的逻辑是在计算层（数据库实例）中实现的。例如，在PostgreSQL流式复制和MySQL组复制中，每个数据库实例负责发送、接收和应用WAL和Binlog，确保多个节点之间的数据一致性。<br/> 然而，独立的计算和存储架构可以通过逐渐将分布式协议的责任转移到存储层来实现更高效的数据管理。<br/> 以 Amazon Aurora 为例，存储层本身实现日志应用和基于仲裁的复制，如果写入被三个可用区的六个副本中的大多数节点确认，则认为写入成功。<br/> 这种设计将计算节点（数据库实例）从复杂的复制管理中解放出来，使它们能够专注于其主要角色，例如 SQL 执行和事务管理。<br/> 这种方法使计算节点更轻，并允许更快的扩展。<br/> 稍后将进行详细说明，但以下是具体的实现示例。</p></div></div>

<ul>

<li>

<div class="bilingual-unit"><section class="jp-original" lang="ja"><p>Amazon Aurora DSQL: マルチリージョンにまたがる分散SQLデータベースで、ストレージ層での分散合意により高い可用性を実現しています。</p></section><div class="parallel-en" lang="en"><p>Amazon Aurora DSQL: A distributed SQL database that spans multiple regions and achieves high availability through distributed agreements at the storage layer.</p></div><div lang="zh-CN"><p>Amazon Aurora DSQL：跨多个区域的分布式SQL数据库，通过存储层的分布式协议实现高可用性。</p></div></div>

</li>

<li>

<div class="bilingual-unit"><section class="jp-original" lang="ja"><p>TiDB: SQLフロントエンド（TiDBサーバ）とRaftベースの分散KVS（TiKV）を分離し、コンピュートとストレージの独立したスケーリングを可能にしています。</p></section><div class="parallel-en" lang="en"><p>TiDB: Separates the SQL front end (TiDB Server) and Raft-based distributed KVS (TiKV), allowing independent scaling of compute and storage.</p></div><div lang="zh-CN"><p>TiDB：将 SQL 前端（TiDB Server）和基于 Raft 的分布式 KVS（TiKV）分离，允许计算和存储独立扩展。</p></div></div>

</li>

<li>

<div class="bilingual-unit"><section class="jp-original" lang="ja"><p>AlloyDB: PostgreSQL互換のデータベースで、インテリジェントなストレージ層がログの適用と分散合意を担当し、コンピュートノードの負荷を軽減しています。</p></section><div class="parallel-en" lang="en"><p>AlloyDB: A PostgreSQL-compatible database with an intelligent storage layer responsible for log application and distributed consensus, offloading compute nodes.</p></div><div lang="zh-CN"><p>AlloyDB：兼容PostgreSQL的数据库，具有智能存储层，负责日志应用和分布式共识，减轻计算节点的负担。</p></div></div>

</li>

<li>

<div class="bilingual-unit"><section class="jp-original" lang="ja"><p>Neon: ストレージ層でのPaxosベースの分散合意によりデータの一貫性と可用性を両立しながら、コンピュートノードの軽量化を実現しています。</p></section><div class="parallel-en" lang="en"><p>Neon: Paxos-based distributed consensus at the storage layer ensures data consistency and availability while reducing the weight of compute nodes.</p></div><div lang="zh-CN"><p>Neon：存储层基于Paxos的分布式共识，保证数据的一致性和可用性，同时减轻计算节点的重量。</p></div></div>

</li>

</ul>

<blockquote>

<div class="bilingual-unit"><section class="jp-original" lang="ja"><p><strong>💡Tips: NewSQLやetcdで用いられるRaftの分散合意について</strong></p></section><div class="parallel-en" lang="en"><p><strong> 💡Tips: Regarding Raft distributed consensus used in NewSQL and etcd </strong></p></div><div lang="zh-CN"><p><strong> 💡Tips：关于NewSQL和etcd中使用的Raft分布式共识 </strong></p></div></div>

<div class="bilingual-unit"><section class="jp-original" lang="ja"><p>NewSQLと呼ばれる強い一貫性を提供する分散データベースの一部やKubernetesで用いられるetcdで使われているRaft Consensus Algorithmという分散合意アルゴリズムがあります。
Raft Consensus Algorithmの仕組みやメリットそして得手/不得手を発表したスライドがございますので、よろしければ御覧ください。</p></section><div class="parallel-en" lang="en"><p>There is a distributed consensus algorithm called Raft Consensus Algorithm that is used in part of the distributed database that provides strong consistency called NewSQL and in etcd used in Kubernetes. There are slides that explain the mechanism, merits, and strengths/disadvantages of Raft Consensus Algorithm, so please take a look.</p></div><div lang="zh-CN"><p>有一种分布式共识算法叫做Raft共识算法，它被用在提供强一致性的分布式数据库中，叫做NewSQL，也用在Kubernetes中使用的etcd中。有幻灯片解释了 Raft 共识算法的机制、优点和优缺点，请看一下。</p></div></div>

<div class="bilingual-unit"><section class="jp-original" lang="ja"><p><a href="https://speakerdeck.com/hacomono/the-mechanism-behind-newsql-and-distributed-databases-raft-understanding-and-learning-the-mechanism-strengths-and-weaknesses">NewSQLや分散データベースを支えるRaftの仕組み - 仕組みを理解して知る得意不得意</a>
<br/></p></section><div class="parallel-en" lang="en"><p><a href="https://speakerdeck.com/hacomono/the-mechanism-behind-newsql-and-distributed-databases-raft-understanding-and-learning-the-mechanism-strengths-and-weaknesses"> Raft&#x27;s mechanism that supports NewSQL and distributed databases - Understanding and knowing the mechanism - its strengths and weaknesses </a> <br/></p></div><div lang="zh-CN"><p><a href="https://speakerdeck.com/hacomono/the-mechanism-behind-newsql-and-distributed-databases-raft-understanding-and-learning-the-mechanism-strengths-and-weaknesses"> Raft支持NewSQL和分布式数据库的机制 - 理解和认识机制 - 它的优点和缺点 </a> <br/></p></div></div>

</blockquote>

### 利用高持久性的云存储基础设施

<p><span class="jp-original" lang="ja">高い耐久性を持つクラウドストレージ基盤の活用</span><span class="parallel-en" lang="en">Utilizing highly durable cloud storage infrastructure</span></p>

<div class="bilingual-unit"><section class="jp-original" lang="ja"><p>クラウドネイティブなデータベースの多くは、永続化層として高い耐久性を持つクラウドストレージ基盤（オブジェクトストレージや分散ファイルシステム）を活用しています。<br/>
これらの基盤は、データを複数のアベイラビリティーゾーンに自動的に複製し、極めて高い耐久性を提供します。従来のデータベースでは、各DBインスタンスがローカルディスクやEBSボリュームにデータを保存し、レプリケーションによって冗長性を確保していましたが、この方式では各インスタンスでストレージコストが発生し、管理の複雑さも増していました。<br/>
コンピュートとストレージを分離したアーキテクチャでは、WALやスナップショットをクラウド基盤のストレージに保存することで、耐久性の担保をインフラ側に委譲できます。<br/>
例えば、NeonではAmazon S3（オブジェクトストレージ）を、AlloyDBではGoogleのColossus（分散ファイルシステム）を利用し、データベースの変更ログ(WAL)を継続的に保護する仕組みを実装しています。これにより、障害時にはログから高速にデータを復元でき、コスト効率と信頼性の両立が可能になります。<br/>
</p></section><div class="parallel-en" lang="en"><p>Many cloud-native databases utilize highly durable cloud storage infrastructure (object storage or distributed file systems) as a persistence layer.<br/> These foundations automatically replicate data across multiple Availability Zones and provide extremely high durability. In traditional databases, each DB instance stores data on local disks or EBS volumes, ensuring redundancy through replication, but this method incurs storage costs for each instance and increases management complexity.<br/> In an architecture that separates compute and storage, by storing WAL and snapshots in cloud-based storage, ensuring durability can be delegated to the infrastructure side.<br/> For example, Neon uses Amazon S3 (object storage) and AlloyDB uses Google&#x27;s Colossus (distributed file system) to implement a mechanism to continuously protect the database change log (WAL). This allows data to be quickly restored from logs in the event of a failure, making it possible to achieve both cost efficiency and reliability.<br/>
</p></div><div lang="zh-CN"><p>许多云原生数据库利用高度耐用的云存储基础设施（对象存储或分布式文件系统）作为持久层。<br/> 这些基础自动跨多个可用区复制数据并提供极高的耐用性。传统数据库中，每个数据库实例将数据存储在本地磁盘或EBS卷上，通过复制保证冗余，但这种方法会增加每个实例的存储成本，并增加管理复杂度。<br/> 在计算和存储分离的架构中，通过将WAL和快照存储在基于云的存储中，可以将确保持久性的任务委托给基础设施侧。<br/> 例如，Neon使用Amazon S3（对象存储），AlloyDB使用Google的Colossus（分布式文件系统）来实现持续保护数据库更改日志（WAL）的机制。这使得在发生故障时可以从日志中快速恢复数据，从而实现成本效益和可靠性。<br/>
</p></div></div>

<figure>

<a href="/reposts/0294/20251211183557.png"><img loading="lazy" src="/reposts/0294/20251211183557.png" width="800" height="354" alt="Neon 架构" /></a>

<figcaption>

<div class="bilingual-unit"><section class="jp-original" lang="ja"><p>引用元: <a href="https://neon.com/docs/introduction/architecture-overview">Neon architecture</a></p></section><div class="parallel-en" lang="en"><p>Source: <a href="https://neon.com/docs/introduction/architecture-overview"> Neon architecture </a></p></div><div lang="zh-CN"><p>来源：<a href="https://neon.com/docs/introduction/architecture-overview"> Neon 架构 </a></p></div></div>

</figcaption>

</figure>

<div class="bilingual-unit"><section class="jp-original" lang="ja"><p>また、こうした大規模分散ストレージの利用により、ポイントインタイムリカバリやブランチング(データベースの任意時点からの分岐)といった高度な機能も実現しやすくなります。<br/>
<br/></p></section><div class="parallel-en" lang="en"><p>The use of large-scale distributed storage also makes it easier to implement advanced features such as point-in-time recovery and branching (branching the database from any point in time).<br/>
<br/></p></div><div lang="zh-CN"><p>大规模分布式存储的使用也使得更容易实现诸如时间点恢复和分支（从任意时间点对数据库进行分支）等高级功能。<br/>
<br/></p></div></div>

## 不同系统如何分离计算与存储

<p><span class="jp-original" lang="ja">どのように分離しているのか</span><span class="parallel-en" lang="en">how is it separated</span></p>

### Amazon Aurora

<p><span class="jp-original" lang="ja">Amazon Aurora</span><span class="parallel-en" lang="en">Amazon Aurora</span></p>

<div class="bilingual-unit"><section class="jp-original" lang="ja"><p>Amazon Auroraは、クラウドネイティブデータベースの先駆けとして、コンピュートとストレージの分離を実現した代表的な実装です。Auroraの最大の特徴は、各DBインスタンス(コンピュート層)の下に、3つのアベイラビリティーゾーンにまたがる共有分散ストレージ層を配置していることです。<br/>
このストレージ層は、データを6つのコピーとして複製し、過半数のノードからの確認があれば成功とみなすクォーラムベースのレプリケーションを採用しています。</p></section><div class="parallel-en" lang="en"><p>Amazon Aurora is a leading cloud-native database implementation that achieves separation of compute and storage. The biggest feature of Aurora is that it has a shared distributed storage layer that spans three availability zones under each DB instance (compute layer).<br/> This storage tier employs quorum-based replication, which replicates data as six copies and considers a success as confirmed by a majority of nodes.</p></div><div lang="zh-CN"><p>Amazon Aurora 是领先的云原生数据库实现，实现了计算和存储的分离。 Aurora最大的特点是它有一个共享的分布式存储层，每个数据库实例（计算层）下跨越三个可用区。<br/> 该存储层采用基于仲裁的复制，将数据复制为六个副本，并在大多数节点确认后认为成功。</p></div></div>

<blockquote>

<div class="bilingual-unit"><section class="jp-original" lang="ja"><p><strong><em>💡Tips: なぜAuroraは6コピーなのか</em></strong></p></section><div class="parallel-en" lang="en"><p><strong> <em> 💡Tips: Why Aurora has 6 copies </em> </strong></p></div><div lang="zh-CN"><p><strong> <strong> 💡提示：为什么Aurora有6份</strong> </strong></p></div></div>

<div class="bilingual-unit"><section class="jp-original" lang="ja"><p><em>ちなみになぜ6つのコピーかというと書き込みには過半数の4ノードの確認が必要という設計において、最大2つのノードの障害に耐えられるようにするためです。
3つのアベイラビリティーゾーンそれぞれに2つのコピーを配置することで、1つのAZ全体が失われても、残りの2つのAZの4つのコピーで書き込みクォーラムを満たすことができます。</em></p></section><div class="parallel-en" lang="en"><p><em> By the way, the reason why there are 6 copies is because the design requires confirmation from the majority of 4 nodes for writing, so it can withstand failures of up to 2 nodes. By having two copies in each of three Availability Zones, if one entire AZ is lost, four copies in the remaining two AZs can satisfy write quorum. </em></p></div><div lang="zh-CN"><p><strong> 顺便说一下，之所以有6个副本，是因为设计上需要4个节点的多数确认才能写入，所以最多可以承受2个节点的故障。通过在三个可用区中各拥有两个副本，如果整个可用区丢失，则剩余两个可用区中的四个副本可以满足写入仲裁。 </strong></p></div></div>

<div class="bilingual-unit"><section class="jp-original" lang="ja"><p><strong><em>💡Tips: Auroraにおける「合意」と「Quorum」</em></strong></p></section><div class="parallel-en" lang="en"><p><strong> <em> 💡Tips: &quot;Agreement&quot; and &quot;Quorum&quot; in Aurora </em> </strong></p></div><div lang="zh-CN"><p><strong> <strong> 💡提示：Aurora </strong> </strong> 中的“协议”和“法定多数”</p></div></div>

<div class="bilingual-unit"><section class="jp-original" lang="ja"><p><em>本記事では便宜上「分散合意」という言葉を使っていますが、厳密にはデータベースによってその実装は異なります。</em></p></section><div class="parallel-en" lang="en"><p><em> This article uses the term &quot;distributed consensus&quot; for convenience, but strictly speaking, its implementation differs depending on the database. </em></p></div><div lang="zh-CN"><p><strong> 本文为了方便起见使用了“分布式共识”这个术语，但严格来说，它的实现根据数据库的不同而有所不同。 </strong></p></div></div>

<div class="bilingual-unit"><section class="jp-original" lang="ja"><p><em>TiKVやCockroachDBなどがRaftプロトコルを用いて「リーダー選出からログ複製まで」フルに分散合意を行うのに対し、Amazon Auroraのアプローチは少し異なります。Auroraでは、トランザクションの順序決定（Ordering）は単一のWriterインスタンスが行いますが、ストレージへの書き込み耐久性（Durability）の担保に「Quorum（定足数）」の考え方を用いています。</em></p></section><div class="parallel-en" lang="en"><p><em> While TiKV and CockroachDB use the Raft protocol to perform full distributed consensus from leader selection to log replication, Amazon Aurora&#x27;s approach is slightly different. In Aurora, a single Writer instance determines the order of transactions, but uses the concept of &quot;Quorum&quot; to ensure the durability of writes to storage. </em></p></div><div lang="zh-CN"><p><strong> 虽然 TiKV 和 CockroachDB 使用 Raft 协议来执行从领导者选举到日志复制的完整分布式共识，但 Amazon Aurora 的方法略有不同。在 Aurora 中，单个 Writer 实例决定事务的顺序，但使用“Quorum”的概念来确保写入存储的持久性。 </strong></p></div></div>

<div class="bilingual-unit"><section class="jp-original" lang="ja"><p><em>6つのコピーのうち4つ（過半数以上）からの書き込み成功応答（Ack）をもって永続化とみなすこの仕組みは、広義には合意形成の一種ですが、リーダー不在の分散合意アルゴリズムとは区別して「Quorumベースのレプリケーション」と呼ばれることが多いです。</em></p></section><div class="parallel-en" lang="en"><p><em> This mechanism, in which a successful write response (Ack) from 4 out of 6 copies (more than half) is regarded as persistence, is a type of consensus building in a broad sense, but it is often called ``Quorum-based replication&#x27;&#x27; to distinguish it from leaderless distributed consensus algorithms. </em></p></div><div lang="zh-CN"><p><strong> 这种机制，其中 6 个副本中的 4 个（超过一半）成功写入响应（Ack）被视为持久化，是广义上的共识构建类型，但通常被称为“基于 Quorum 的复制”，以区别于无领导者的分布式共识算法。 </strong></p></div></div>

</blockquote>

<figure>

<a href="/reposts/0294/20251211183556.png"><img loading="lazy" src="/reposts/0294/20251211183556.png" width="800" height="523" alt="Amazon Aurora 数据库集群" /></a>

<figcaption>

<div class="bilingual-unit"><section class="jp-original" lang="ja"><p>引用元: <a href="https://docs.aws.amazon.com/ja_jp/AmazonRDS/latest/AuroraUserGuide/Aurora.Overview.html">Amazon Aurora DB クラスター</a></p></section><div class="parallel-en" lang="en"><p>Source: <a href="https://docs.aws.amazon.com/ja_jp/AmazonRDS/latest/AuroraUserGuide/Aurora.Overview.html"> Amazon Aurora DB cluster </a></p></div><div lang="zh-CN"><p>来源：<a href="https://docs.aws.amazon.com/ja_jp/AmazonRDS/latest/AuroraUserGuide/Aurora.Overview.html"> Amazon Aurora 数据库集群 </a></p></div></div>

</figcaption>

</figure>

<ul>

<li>

<div class="bilingual-unit"><section class="jp-original" lang="ja"><p><a href="https://docs.aws.amazon.com/ja_jp/AmazonRDS/latest/AuroraUserGuide/Aurora.Overview.html">Amazon Aurora DB クラスター - Amazon Aurora</a></p></section><div class="parallel-en" lang="en"><p><a href="https://docs.aws.amazon.com/ja_jp/AmazonRDS/latest/AuroraUserGuide/Aurora.Overview.html"> Amazon Aurora DB cluster - Amazon Aurora </a></p></div><div lang="zh-CN"><p><a href="https://docs.aws.amazon.com/ja_jp/AmazonRDS/latest/AuroraUserGuide/Aurora.Overview.html"> Amazon Aurora 数据库集群 - Amazon Aurora </a></p></div></div>

</li>

<li>

<div class="bilingual-unit"><section class="jp-original" lang="ja"><p><a href="https://docs.aws.amazon.com/AmazonRDS/latest/AuroraUserGuide/CHAP_AuroraOverview.html">What is Amazon Aurora? - Amazon Aurora</a></p></section><div class="parallel-en" lang="en"><p><a href="https://docs.aws.amazon.com/AmazonRDS/latest/AuroraUserGuide/CHAP_AuroraOverview.html">What is Amazon Aurora? - Amazon Aurora</a></p></div><div lang="zh-CN"><p><a href="https://docs.aws.amazon.com/AmazonRDS/latest/AuroraUserGuide/CHAP_AuroraOverview.html">什么是亚马逊极光？ - 亚马逊极光</a></p></div></div>

</li>

</ul>

### Spanner

<p><span class="jp-original" lang="ja">Spanner</span><span class="parallel-en" lang="en">Spanner</span></p>

<div class="bilingual-unit"><section class="jp-original" lang="ja"><p>Google Spannerは、グローバルに分散されたリレーショナルデータベースで、コンピュートとストレージの分離に加えて、TrueTime APIと呼ばれる独自の正確な時刻取り扱い技術を活用しています。<br/>
Spannerのアーキテクチャにおいて特徴的なのは、コンピュートノードである「Spanserver」がPaxosグループの参加者となり、合意形成の責任を持っている点です。<br/>
各Spanserverは「タブレット」と呼ばれるデータのシャードを管理します。Spanserverはトランザクションのログ（WAL）を生成し、Paxosアルゴリズムを用いて複数のレプリカ間でログの合意形成を行います。そして、合意されたログやデータは、永続化層である分散ファイルシステム「Colossus」へと書き込まれます。<br/>
つまり、Spannerにおいては「分散合意やトランザクション管理を行うステートフルなコンピュート層」と、「単にファイルを高い耐久性で保存するストレージ層（Colossus）」という役割分担がなされています。これにより、計算リソースのスケールと、データの永続化・耐久性の担保を分離して扱うことを可能にしています。</p></section><div class="parallel-en" lang="en"><p>Google Spanner is a globally distributed relational database that leverages compute and storage separation as well as a unique precision time handling technology called the TrueTime API.<br/> A distinctive feature of Spanner&#x27;s architecture is that the compute node &quot;Spanserver&quot; becomes a participant in the Paxos group and is responsible for consensus building.<br/> Each Spanserver manages shards of data called &quot;tablets&quot;. Spanserver generates transaction logs (WAL) and uses the Paxos algorithm to reach consensus among multiple replicas. The agreed logs and data are then written to the persistence layer, a distributed file system called Colossus.<br/> In other words, in Spanner, the roles are divided into a ``stateful compute layer that handles distributed agreements and transaction management,&#x27;&#x27; and a ``storage layer (Colossus) that simply stores files with high durability.&#x27;&#x27; This makes it possible to separate the scale of computing resources from ensuring data persistence and durability.</p></div><div lang="zh-CN"><p>Google Spanner 是一个全球分布式关系数据库，它利用计算和存储分离以及称为 TrueTime API 的独特精确时间处理技术。<br/> Spanner架构的一个显着特点是计算节点“Spanserver”成为Paxos组的参与者，并负责建立共识。<br/> 每个 Spanserver 管理称为“tablet”的数据分片。 Spanserver生成事务日志（WAL）并使用Paxos算法在多个副本之间达成共识。然后将商定的日志和数据写入持久层，即称为 Colossus 的分布式文件系统。<br/> 换句话说，在Spanner中，角色被分为“处理分布式协议和事务管理的有状态计算层”和“仅存储具有高持久性的文件的存储层（Colossus）”。这使得将计算资源的规模与确保数据持久性和持久性分开成为可能。</p></div></div>

<blockquote>

<div class="bilingual-unit"><section class="jp-original" lang="ja"><p>💡Tips: <strong>TrueTime APIに関する余談</strong></p></section><div class="parallel-en" lang="en"><p>💡Tips: <strong> A side note on TrueTime API </strong></p></div><div lang="zh-CN"><p>💡提示：<strong> TrueTime API </strong> 旁注</p></div></div>

<div class="bilingual-unit"><section class="jp-original" lang="ja"><p>TrueTime APIの本質は、ノード間のクロックのゆらぎを正確に扱える点にあります。分散システムでは各ノードのクロックに微妙なずれが生じますが、TrueTime APIは現在時刻を単一の値ではなく、確実に正しい時刻を含む時間区間（[earliest, latest]）として返します。この設計により、Spannerはグローバルに分散されたトランザクションの順序付けを可能にし、外部一貫性（External Consistency）を保証する仕組みとなっています。
GPS衛星と原子時計による時刻同期は、この時間区間の幅を可能な限り小さく保つための実装手段であり、TrueTime APIの本質的な価値は、クロックの不確実性を明示的にモデル化し、それを分散トランザクション処理に組み込んでいる点にあります。</p></section><div class="parallel-en" lang="en"><p>The essence of the TrueTime API is that it can accurately handle clock fluctuations between nodes. In a distributed system, each node&#x27;s clock may vary slightly, but the TrueTime API returns the current time as a time interval ([earliest, latest]) that is guaranteed to contain the correct time, rather than a single value. This design allows Spanner to order globally distributed transactions and guarantee external consistency. Time synchronization with GPS satellites and atomic clocks is an implementation means to keep this time interval as small as possible, and the essential value of the TrueTime API is that it explicitly models clock uncertainty and incorporates it into distributed transaction processing.</p></div><div lang="zh-CN"><p>TrueTime API的本质在于它可以准确地处理节点之间的时钟波动。在分布式系统中，每个节点的时钟可能略有不同，但 TrueTime API 将当前时间作为时间间隔（[最早，最晚]）返回，保证包含正确的时间，而不是单个值。这种设计使得Spanner能够对全局分布式事务进行排序并保证外部一致性。与 GPS 卫星和原子钟的时间同步是使这个时间间隔尽可能小的实现手段，而 TrueTime API 的本质价值在于它显式地模拟时钟不确定性并将其纳入分布式事务处理中。</p></div></div>

<div class="bilingual-unit"><section class="jp-original" lang="ja"><p>TrueTime APIや分散システムにおける時刻の取り扱いの課題は去年のアドベントカレンダーで触れておりますので興味がある方はぜひ読んでいただきたいです。
</p></section><div class="parallel-en" lang="en"><p>I touched on the TrueTime API and the challenges of handling time in distributed systems in last year&#x27;s advent calendar, so if you are interested, please read it. </p></div><div lang="zh-CN"><p>我在去年的降临日历中谈到了 TrueTime API 以及分布式系统中处理时间的挑战，所以如果您有兴趣，请阅读它。 </p></div></div>

<p><a href="https://techblog.hacomono.jp/entry/2024/12/18/000000">分散システムにおける一貫した時刻の取り扱いの課題と解決策 - Spanner TiDB CockroachDBに学ぶ - hacomono TECH BLOG</a></p>

</blockquote>

### TiDB

<p><span class="jp-original" lang="ja">TiDB</span><span class="parallel-en" lang="en">TiDB</span></p>

<div class="bilingual-unit"><section class="jp-original" lang="ja"><p>TiDB であれば、SQL フロントエンド（TiDB サーバ）と、Raft を用いた分散 KVS である TiKV が分離されています。<br/>
TiDB サーバはステートレスなコンピュート層として動作し、クライアントからのSQLクエリを受け取って最適化・実行計画を作成します。一方、TiKVはRaft Consensus Algorithmによって3つ以上のレプリカで構成されるストレージ層を形成し、データの永続化と分散合意を担当します。<br/>
この分離により、TiDBはコンピュート層を水平にスケールさせつつ、ストレージ層の耐障害性を独立して確保できる設計となっています。<br/>
</p></section><div class="parallel-en" lang="en"><p>With TiDB, the SQL front end (TiDB server) and TiKV, a distributed KVS using Raft, are separated.<br/> The TiDB server operates as a stateless compute layer that receives SQL queries from clients, optimizes them, and creates execution plans. On the other hand, TiKV uses Raft Consensus Algorithm to form a storage layer consisting of three or more replicas, which is responsible for data persistence and distributed consensus.<br/> This separation allows TiDB to scale the compute tier horizontally while independently ensuring fault tolerance for the storage tier.<br/>
</p></div><div lang="zh-CN"><p>使用 TiDB，SQL 前端（TiDB 服务器）和 TiKV（使用 Raft 的分布式 KVS）是分离的。<br/> TiDB 服务器作为无状态计算层运行，接收来自客户端的 SQL 查询、优化它们并创建执行计划。另一方面，TiKV 使用 Raft 共识算法形成由三个或更多副本组成的存储层，负责数据持久化和分布式共识。<br/> 这种分离允许 TiDB 水平扩展计算层，同时独立确保存储层的容错能力。<br/>
</p></div></div>

<figure>

<a href="/reposts/0294/20251211183559.png"><img loading="lazy" src="/reposts/0294/20251211183559.png" width="800" height="427" alt="TiDB 架构" /></a>

<figcaption>

<div class="bilingual-unit"><section class="jp-original" lang="ja"><p>引用元: <a href="https://docs.pingcap.com/ja/tidb/stable/tidb-architecture/">TiDBアーキテクチャ</a></p></section><div class="parallel-en" lang="en"><p>Source: <a href="https://docs.pingcap.com/ja/tidb/stable/tidb-architecture/"> TiDB Architecture </a></p></div><div lang="zh-CN"><p>来源：<a href="https://docs.pingcap.com/ja/tidb/stable/tidb-architecture/"> TiDB 架构 </a></p></div></div>

</figcaption>

</figure>

<ul>

<li>

<div class="bilingual-unit"><section class="jp-original" lang="ja"><p><a href="https://docs.pingcap.com/ja/tidb/stable/tidb-architecture/">TiDB Architecture | TiDB Docs</a></p></section><div class="parallel-en" lang="en"><p><a href="https://docs.pingcap.com/ja/tidb/stable/tidb-architecture/">TiDB Architecture | TiDB Docs</a></p></div><div lang="zh-CN"><p><a href="https://docs.pingcap.com/ja/tidb/stable/tidb-architecture/">TiDB 架构 | TiDB 文档</a></p></div></div>

</li>

<li>

<div class="bilingual-unit"><section class="jp-original" lang="ja"><p><a href="https://docs.pingcap.com/ja/tidb/stable/tidb-storage/">TiDB Storage | TiDB Docs</a></p></section><div class="parallel-en" lang="en"><p><a href="https://docs.pingcap.com/ja/tidb/stable/tidb-storage/">TiDB Storage | TiDB Docs</a></p></div><div lang="zh-CN"><p><a href="https://docs.pingcap.com/ja/tidb/stable/tidb-storage/">TiDB 存储 | TiDB 文档</a></p></div></div>

</li>

</ul>

### Amazon Aurora DSQL

<p><span class="jp-original" lang="ja">Amazon Aurora DSQL</span><span class="parallel-en" lang="en">Amazon Aurora DSQL</span></p>

<div class="bilingual-unit"><section class="jp-original" lang="ja"><p>Amazon Aurora DSQLは、2024年12月に一般提供が開始された分散SQLデータベースです。従来のAuroraが単一リージョン内でのコンピュートとストレージの分離に焦点を当てていたのに対し、Aurora DSQLは単一のリージョンだけではなく、複数のリージョンにまたがる強い一貫性を持つトランザクション処理を実現しています。すべてのリージョンで書き込みと読み取りの両方を処理できる設計になっています。<br/>
Aurora DSQLの最大の特徴は、journalと呼ばれる独自の分散トランザクションログを用いたアーキテクチャです。<br/>
journalは、トランザクションログを管理する分散ストレージシステムで、各リージョンに配置されたjournalノードがデータの永続化と複製を担当します。従来のAuroraでは単一リージョン内のストレージ層がクォーラムベースのレプリケーションを行っていましたが、DSQLではこのjournal層がリージョン間での同期レプリケーションを実現しています。<br/>
また、DSQLはACID準拠の強い一貫性を提供しながら、リージョン障害時のデータロスなしでの自動フェイルオーバーを実現しています。これは、journal層が複数リージョンにまたがってトランザクションログを同期的に複製し、どのリージョンからでも最新の一貫した状態を読み取れるようにしているためです。<br/>
</p></section><div class="parallel-en" lang="en"><p>Amazon Aurora DSQL is a distributed SQL database that became generally available in December 2024. While traditional Aurora focused on separating compute and storage within a single region, Aurora DSQL enables highly consistent transaction processing not only within a single region but across multiple regions. It is designed to handle both writes and reads in all regions.<br/> The biggest feature of Aurora DSQL is its architecture that uses a unique distributed transaction log called a journal.<br/> A journal is a distributed storage system that manages transaction logs, with journal nodes located in each region responsible for data persistence and replication. In traditional Aurora, the storage layer within a single region performs quorum-based replication, but in DSQL, the journal layer provides synchronous replication between regions.<br/> DSQL also provides strong ACID-compliant consistency while enabling automatic failover with no data loss in the event of a region failure. This is because the journal tier synchronously replicates transaction logs across multiple regions, ensuring that you can read the latest, consistent state from any region.<br/>
</p></div><div lang="zh-CN"><p>Amazon Aurora DSQL 是一种分布式 SQL 数据库，于 2024 年 12 月全面推出。传统的 Aurora 侧重于在单个区域内分离计算和存储，而 Aurora DSQL 不仅可以在单个区域内而且可以跨多个区域实现高度一致的事务处理。它旨在处理所有区域的写入和读取。<br/> Aurora DSQL 的最大特点是其架构使用称为日志的独特分布式事务日志。<br/> 日志是一个管理事务日志的分布式存储系统，日志节点位于各个区域，负责数据的持久化和复制。在传统的 Aurora 中，单个区域内的存储层执行基于仲裁的复制，但在 DSQL 中，日志层提供区域之间的同步复制。<br/> DSQL 还提供强大的符合 ACID 的一致性，同时支持自动故障转移，在发生区域故障时不会丢失数据。这是因为日志层跨多个区域同步复制事务日志，确保您可以从任何区域读取最新的一致状态。<br/>
</p></div></div>

<figure>

<a href="/reposts/0294/20251211183558.png"><img loading="lazy" src="/reposts/0294/20251211183558.png" width="800" height="531" alt="Aurora DSQL 架构图（一）" /></a>

<figcaption>

<div class="bilingual-unit"><section class="jp-original" lang="ja"><p>引用元: <a href="https://aws.amazon.com/jp/blogs/news/introducing-amazon-aurora-dsql/">https://aws.amazon.com/jp/blogs/news/introducing-amazon-aurora-dsql/</a></p></section><div class="parallel-en" lang="en"><p>Source: <a href="https://aws.amazon.com/jp/blogs/news/introducing-amazon-aurora-dsql/">https://aws.amazon.com/jp/blogs/news/introducing-amazon-aurora-dsql/</a></p></div><div lang="zh-CN"><p>来源：<a href="https://aws.amazon.com/jp/blogs/news/introducing-amazon-aurora-dsql/">https://aws.amazon.com/jp/blogs/news/introducing-amazon-aurora-dsql/</a></p></div></div>

</figcaption>

</figure>

<figure>

<a href="/reposts/0294/20251211183601.png"><img loading="lazy" src="/reposts/0294/20251211183601.png" width="800" height="535" alt="Aurora DSQL 架构图（二）" /></a>

<figcaption>

<div class="bilingual-unit"><section class="jp-original" lang="ja"><p>引用元: <a href="https://aws.amazon.com/jp/blogs/news/introducing-amazon-aurora-dsql/">https://aws.amazon.com/jp/blogs/news/introducing-amazon-aurora-dsql/</a></p></section><div class="parallel-en" lang="en"><p>Source: <a href="https://aws.amazon.com/jp/blogs/news/introducing-amazon-aurora-dsql/">https://aws.amazon.com/jp/blogs/news/introducing-amazon-aurora-dsql/</a></p></div><div lang="zh-CN"><p>来源：<a href="https://aws.amazon.com/jp/blogs/news/introducing-amazon-aurora-dsql/">https://aws.amazon.com/jp/blogs/news/introducing-amazon-aurora-dsql/</a></p></div></div>

</figcaption>

</figure>

<ul>

<li>

<div class="bilingual-unit"><section class="jp-original" lang="ja"><p><a href="https://aws.amazon.com/jp/blogs/news/introducing-amazon-aurora-dsql/">Amazon Aurora DSQL の紹介 | Amazon Web Services ブログ</a></p></section><div class="parallel-en" lang="en"><p><a href="https://aws.amazon.com/jp/blogs/news/introducing-amazon-aurora-dsql/"> Introducing Amazon Aurora DSQL | Amazon Web Services Blog </a></p></div><div lang="zh-CN"><p><a href="https://aws.amazon.com/jp/blogs/news/introducing-amazon-aurora-dsql/"> Amazon Aurora DSQL 简介 |亚马逊网络服务博客 </a></p></div></div>

</li>

<li>

<div class="bilingual-unit"><section class="jp-original" lang="ja"><p><a href="https://brooker.co.za/blog/2024/12/06/inside-dsql-cap.html">DSQL Vignette: Wait! Isn&#x27;t That Impossible? - Marc&#x27;s Blog</a></p></section><div class="parallel-en" lang="en"><p><a href="https://brooker.co.za/blog/2024/12/06/inside-dsql-cap.html">DSQL Vignette: Wait! Isn&#x27;t That Impossible? - Marc&#x27;s Blog</a></p></div><div lang="zh-CN"><p><a href="https://brooker.co.za/blog/2024/12/06/inside-dsql-cap.html">DSQL 小插图：等等！这不是不可能吗？ - 马克的博客</a></p></div></div>

</li>

</ul>

<blockquote>

<div class="bilingual-unit"><section class="jp-original" lang="ja"><p>💡Tips: <strong>Aurora DSQLは分散合意を回避していると主張している点について</strong></p></section><div class="parallel-en" lang="en"><p>💡Tips: <strong> About the claim that Aurora DSQL avoids distributed consensus </strong></p></div><div lang="zh-CN"><p>💡提示：<strong> 关于 Aurora DSQL 避免分布式共识的说法 </strong></p></div></div>

<div class="bilingual-unit"><section class="jp-original" lang="ja"><p>興味深いのは、Aurora DSQLが公式ドキュメントで「分散合意アルゴリズムを回避している」と説明している点です。これは、journal層の設計により、従来の分散合意プロトコル（Paxos、Raftなど）が必要とする複数ラウンドの通信を削減し、より効率的なレプリケーションを実現していることを示唆しています。</p></section><div class="parallel-en" lang="en"><p>What&#x27;s interesting is that Aurora DSQL explains in its official documentation that it &quot;avoids distributed consensus algorithms.&quot; This suggests that the journal layer design reduces the multiple rounds of communication required by traditional distributed consensus protocols (Paxos, Raft, etc.), resulting in more efficient replication.</p></div><div lang="zh-CN"><p>有趣的是，Aurora DSQL 在其官方文档中解释说，它“避免了分布式共识算法”。这表明日志层设计减少了传统分布式共识协议（Paxos、Raft 等）所需的多轮通信，从而实现更高效的复制。</p></div></div>

<div class="bilingual-unit"><section class="jp-original" lang="ja"><p>依然として分散合意の機能自体はJournal層の内部実装に含まれている可能性がありますが、コンピュート層から見ると、複雑な合意プロセスを意識することなく、強い一貫性を持つトランザクションを実行できるようになっているようです。</p></section><div class="parallel-en" lang="en"><p>The distributed consensus function itself may still be included in the internal implementation of the Journal layer, but from the perspective of the compute layer, it appears that transactions with strong consistency can be executed without being aware of a complex consensus process.</p></div><div lang="zh-CN"><p>分布式共识功能本身可能仍然包含在Journal层的内部实现中，但从计算层的角度来看，似乎可以执行强一致性的事务，而无需意识到复杂的共识过程。</p></div></div>

</blockquote>

## 存算分离带来的性能问题与取舍

<p><span class="jp-original" lang="ja">コンピュートとストレージの分離に伴うパフォーマンスへの懸念とトレードオフ</span><span class="parallel-en" lang="en">Performance concerns and tradeoffs with separating compute and storage</span></p>

<div class="bilingual-unit"><section class="jp-original" lang="ja"><p>コンピュートとストレージを分離することで、ネットワーク越しのI/Oが発生するため、パフォーマンスが低下するのではないかという懸念を持つ方もいるかもしれません。<br/>
ネットワークレイテンシによるオーバーヘッドは存在し、分散合意アルゴリズム(PaxosやRaft)を用いた場合も、複数ノード間での合意形成のために追加の通信ラウンドが必要となり、これもレイテンシーのオーバーヘッドとしてデータベースのパフォーマンスとして顕在化します。<br/>
実際には、これらのレイテンシーオーバーヘッドは存在するものの、多くのクラウドネイティブデータベースが、従来のモノリシックなアーキテクチャと同等、あるいはそれ以上のパフォーマンスを実現しています。（すくなくとも論文などでそのように主張している物が多いです）<br/>
</p></section><div class="parallel-en" lang="en"><p>Some may be concerned that separating compute and storage will reduce performance due to I/O occurring over the network.<br/> Overhead due to network latency exists, and even when using distributed consensus algorithms (Paxos or Raft), additional rounds of communication are required to reach consensus among multiple nodes, and this also manifests itself as latency overhead in database performance.<br/> In reality, despite these latency overheads, many cloud-native databases can match or even outperform traditional monolithic architectures. (At least there are many papers that claim this.)<br/>
</p></div><div lang="zh-CN"><p>有些人可能担心，由于网络上发生 I/O，分离计算和存储会降低性能。<br/> 由于网络延迟而产生的开销是存在的，即使使用分布式共识算法（Paxos或Raft），也需要额外轮次的通信才能在多个节点之间达成共识，这也表现为数据库性能的延迟开销。<br/> 事实上，尽管存在这些延迟开销，许多云原生数据库可以匹配甚至超越传统的整体架构。 （至少有很多论文声称这一点。）<br/>
</p></div></div>

<figure>

<a href="/reposts/0294/20251211183600.png"><img loading="lazy" src="/reposts/0294/20251211183600.png" width="800" height="543" alt="Amazon Aurora 云原生关系数据库设计" /></a>

<figcaption>

<div class="bilingual-unit"><section class="jp-original" lang="ja"><p>引用元: <a href="https://pages.cs.wisc.edu/~yxy/cs764-f20/papers/aurora-sigmod-17.pdf">Amazon Aurora: Design Considerations for High Throughput Cloud-Native Relational Databases</a></p></section><div class="parallel-en" lang="en"><p>Source: <a href="https://pages.cs.wisc.edu/~yxy/cs764-f20/papers/aurora-sigmod-17.pdf"> Amazon Aurora: Design Considerations for High Throughput Cloud-Native Relational Databases </a></p></div><div lang="zh-CN"><p>来源：<a href="https://pages.cs.wisc.edu/~yxy/cs764-f20/papers/aurora-sigmod-17.pdf"> Amazon Aurora：高吞吐量云原生关系数据库的设计注意事项 </a></p></div></div>

</figcaption>

</figure>

<div class="bilingual-unit"><section class="jp-original" lang="ja"><p>この理由として、いくつかの技術的な工夫が挙げられます。まず、ストレージ層が専用に最適化されることで、単一のコンピュートノードに縛られない並列度の高いI/O処理が可能になります。<br/>
もちろん、コンピュートとストレージの分離以外にも並列処理に対する最適化をはじめとしたさまざまな最適化がなされています。<br/>
また、コンピュート層では積極的なキャッシング戦略が採用されており、頻繁にアクセスされるデータはメモリ上に保持されるため、ネットワークI/Oの頻度そのものが削減されます。AlloyDBやNeonでは、インテリジェントなキャッシュ層を設けることで、読み取りパフォーマンスを大幅に向上させています。<br/>
重要なのは、このアーキテクチャをトレードオフの観点から評価することです。コンピュートとストレージの分離によるネットワークオーバーヘッド、そして分散合意アルゴリズムによる通信オーバーヘッドのレイテンシーの悪化は存在します。<br/>
しかし、それと引き換えに得られるメリットは極めて大きいものです。</p></section><div class="parallel-en" lang="en"><p>This is due to several technical improvements. First, the storage layer is specifically optimized, enabling highly parallel I/O processing that is not tied to a single compute node.<br/> Of course, in addition to the separation of compute and storage, various optimizations have been made, including optimization for parallel processing.<br/> Additionally, the compute layer employs an aggressive caching strategy to keep frequently accessed data in memory, reducing the frequency of network I/O itself. AlloyDB and Neon significantly improve read performance by providing an intelligent caching layer.<br/> The key is to evaluate this architecture in terms of tradeoffs. There is network overhead due to the separation of compute and storage, and communication overhead due to distributed consensus algorithms, which worsens latency.<br/> However, the benefits you receive in return are enormous.</p></div><div lang="zh-CN"><p>这是由于多项技术改进。首先，存储层经过专门优化，可实现不依赖于单个计算节点的高度并行 I/O 处理。<br/> 当然，除了计算和存储的分离之外，还进行了各种优化，包括并行处理的优化。<br/> 此外，计算层采用积极的缓存策略将频繁访问的数据保留在内存中，从而降低网络 I/O 本身的频率。 AlloyDB 和 Neon 通过提供智能缓存层显着提高了读取性能。<br/> 关键是要根据权衡来评估这种架构。由于计算和存储的分离而产生网络开销，以及由于分布式共识算法而产生通信开销，这会加剧延迟。<br/> 然而，您获得的回报是巨大的。</p></div></div>

<ul>

<li>

<div class="bilingual-unit"><section class="jp-original" lang="ja"><p>スケーラビリティ: コンピュートリソースを独立してスケールでき、需要の変動に柔軟に対応可能</p></section><div class="parallel-en" lang="en"><p>Scalability: Compute resources can be scaled independently to respond flexibly to fluctuations in demand.</p></div><div lang="zh-CN"><p>可扩展性：计算资源可以独立扩展，以灵活响应需求波动。</p></div></div>

</li>

<li>

<div class="bilingual-unit"><section class="jp-original" lang="ja"><p>可用性: コンピュートとストレージが独立して障害に対処でき、システム全体の信頼性が向上</p></section><div class="parallel-en" lang="en"><p>Availability: Compute and storage can handle failures independently, increasing overall system reliability</p></div><div lang="zh-CN"><p>可用性：计算和存储可以独立处理故障，提高系统整体可靠性</p></div></div>

</li>

<li>

<div class="bilingual-unit"><section class="jp-original" lang="ja"><p>運用効率: データコピー不要でインスタンスの追加・削除が可能になり、運用コストが大幅に削減</p></section><div class="parallel-en" lang="en"><p>Operational efficiency: Instances can be added or deleted without data copying, significantly reducing operational costs.</p></div><div lang="zh-CN"><p>运营效率：无需复制数据即可增删实例，大幅降低运营成本。</p></div></div>

</li>

<li>

<div class="bilingual-unit"><section class="jp-original" lang="ja"><p>コスト最適化: 使用するリソースに対してのみ課金され、Serverless構成ではさらにコスト効率が向上</p></section><div class="parallel-en" lang="en"><p>Cost-optimized: You only pay for the resources you use, making Serverless configurations even more cost-effective</p></div><div lang="zh-CN"><p>成本优化：您只需为使用的资源付费，使无服务器配置更具成本效益</p></div></div>

</li>

</ul>

<div class="bilingual-unit"><section class="jp-original" lang="ja"><p>結果として、コンピュートとストレージの分離や分散合意アルゴリズムによるオーバーヘッドは、アーキテクチャ全体の最適化（並列処理、キャッシング、高速ネットワーク）により吸収されます。<br/>
そしてスケーラビリティ、可用性、運用効率、コスト最適化といった実用上のメリットが、多くのユースケースでこれらのオーバーヘッドを上回る価値を提供します。<br/>
一方で、レイテンシー要件が厳しいワークロードは考慮が必要です。例えば、広告配信やリアルタイム取引システムや高頻度トレーディングのような、ミリ秒単位のレイテンシが求められる用途では、ネットワークオーバーヘッドが許容できない場合があります。<br/>
このようなケースでは、従来のモノリシックなアーキテクチャや、コンピュートとストレージを同一ノードに配置する設計の方が適している可能性があります。<br/>
<br/></p></section><div class="parallel-en" lang="en"><p>As a result, the overhead of compute and storage separation and distributed consensus algorithms is absorbed by overall architecture optimizations (parallelism, caching, high-speed networking).<br/> And practical benefits such as scalability, availability, operational efficiency, and cost optimization provide value that outweighs these overheads in many use cases.<br/> On the other hand, workloads with strict latency requirements should be considered. For example, in applications that require millisecond-level latency, such as advertising distribution, real-time trading systems, and high-frequency trading, network overhead may be unacceptable.<br/> In these cases, a traditional monolithic architecture or design that colocates compute and storage on the same node may be a better choice.<br/>
<br/></p></div><div lang="zh-CN"><p>因此，计算和存储分离以及分布式共识算法的开销被整体架构优化（并行性、缓存、高速网络）所吸收。<br/> 在许多用例中，可扩展性、可用性、运营效率和成本优化等实际好处所提供的价值超过了这些开销。<br/> 另一方面，应考虑具有严格延迟要求的工作负载。例如，在广告分发、实时交易系统、高频交易等需要毫秒级延迟的应用中，网络开销可能是不可接受的。<br/> 在这些情况下，将计算和存储放在同一节点上的传统整体架构或设计可能是更好的选择。<br/>
<br/></p></div></div>

## 小结

<p><span class="jp-original" lang="ja">まとめ</span><span class="parallel-en" lang="en">Summary</span></p>

<div class="bilingual-unit"><section class="jp-original" lang="ja"><p>冒頭で、CNCFによるクラウドネイティブの定義の中で私が重要である要素として「近代的でダイナミックな環境」「スケーラブル」「回復性のある疎結合システム」「インパクトのある変更を最小限の労力で」といった要素を挙げました。<br/>
これらを実現しようとした時、従来の「コンピュートとストレージが密結合したアーキテクチャ」では、物理的なデータの制約（コピー時間、ディスク容量、障害時の巻き添え）がどうしてもボトルネックとなり、動的なスケーリングや疎結合性を達成することは困難でした。<br/>
つまり、昨今のデータベースにおいてコンピュートとストレージの分離が進んでいるのは、クラウドネイティブな特性をデータベースに実装するための、必然的なアーキテクチャの発展だったと言えます。</p></section><div class="parallel-en" lang="en"><p>At the beginning, I listed the following elements as important in the CNCF&#x27;s definition of cloud native: ``a modern and dynamic environment,&#x27;&#x27; ``scalable,&#x27;&#x27; ``a resilient and loosely coupled system,&#x27;&#x27; and ``make impactful changes with minimal effort.&#x27;&#x27;<br/> When trying to achieve these goals, with traditional &quot;architectures in which compute and storage are tightly coupled,&quot; physical data constraints (copy time, disk capacity, collateral damage in the event of a failure) inevitably became a bottleneck, making it difficult to achieve dynamic scaling and loose coupling.<br/> In other words, the recent separation of compute and storage in databases was a necessary architectural development to implement cloud-native characteristics into databases.</p></div><div lang="zh-CN"><p>首先，我列出了 CNCF 云原生定义中的以下重要元素：“现代且动态的环境”、“可扩展”、“有弹性且松散耦合的系统”以及“以最小的努力做出有影响力的更改”。<br/> 在实现这些目标的过程中，传统的“计算与存储紧密耦合的架构”，物理数据的限制（复制时间、磁盘容量、故障时的附带损害）不可避免地成为瓶颈，难以实现动态扩展和松耦合。<br/> 换句话说，最近数据库中计算和存储的分离是在数据库中实现云原生特性的必要架构开发。</p></div></div>

<ul>

<li>

<div class="bilingual-unit"><section class="jp-original" lang="ja"><p>「動的でスケーラブル」であるために:

</p></section><div class="parallel-en" lang="en"><p>To be “dynamic and scalable”: </p></div><div lang="zh-CN"><p>“动态且可扩展”： </p></div></div>

<ul>

<li>

<div class="bilingual-unit"><section class="jp-original" lang="ja"><p>データの物理コピーという制約からコンピュートを解放し、ステートレスにすることで、秒単位でのインスタンス追加や Serverless (Scale to Zero) を実現しました。</p></section><div class="parallel-en" lang="en"><p>By freeing compute from the constraints of physical copies of data and making it stateless, we have realized the ability to add instances in seconds and Serverless (Scale to Zero).</p></div><div lang="zh-CN"><p>通过将计算从数据物理副本的约束中解放出来并使其无状态，我们已经实现了在几秒钟内添加实例和无服务器（扩展到零）的能力。</p></div></div>

</li>

</ul>

</li>

<li>

<div class="bilingual-unit"><section class="jp-original" lang="ja"><p>「回復性のある疎結合」であるために:

</p></section><div class="parallel-en" lang="en"><p>To be “resilient and loosely coupled”: </p></div><div lang="zh-CN"><p>“弹性且松散耦合”： </p></div></div>

<ul>

<li>

<div class="bilingual-unit"><section class="jp-original" lang="ja"><p>分散合意や修復の責任をストレージ層へ委譲し、コンピュートが落ちてもデータは生き続ける、あるいはその逆も許容できる堅牢なシステムを構築しました。</p></section><div class="parallel-en" lang="en"><p>By delegating the responsibility for distributed consensus and repair to the storage layer, we built a robust system that allows data to remain alive even when compute is down, and vice versa.</p></div><div lang="zh-CN"><p>通过将分布式共识和修复的责任委托给存储层，我们构建了一个强大的系统，即使在计算中断时数据也可以保持活动状态，反之亦然。</p></div></div>

</li>

</ul>

</li>

<li>

<div class="bilingual-unit"><section class="jp-original" lang="ja"><p>「インパクトのある変更を最小限の労力で」行うために:

</p></section><div class="parallel-en" lang="en"><p>To make “impactful changes with minimal effort”: </p></div><div lang="zh-CN"><p>为了“以最小的努力做出有影响力的改变”： </p></div></div>

<ul>

<li>

<div class="bilingual-unit"><section class="jp-original" lang="ja"><p>従来であれば「数時間のデータコピー」や「慎重なフェイルオーバー手順」を要したリードレプリカの追加や障害復旧といったインフラへの影響が大きい変更を、単なるコンピュートノードの接続操作という低コストで予測可能な作業に変えました。</p></section><div class="parallel-en" lang="en"><p>Infrastructure-impacting changes such as adding read replicas and disaster recovery, which traditionally required hours of data copying and careful failover procedures, have been transformed into low-cost, predictable tasks such as simply connecting compute nodes.</p></div><div lang="zh-CN"><p>影响基础设施的变化，例如添加只读副本和灾难恢复，传统上需要数小时的数据复制和仔细的故障转移过程，现已转变为低成本、可预测的任务，例如简单地连接计算节点。</p></div></div>

</li>

</ul>

</li>

</ul>

## hacomono 招聘工程师

<p><span class="jp-original" lang="ja">hacomonoではエンジニアを募集しています</span><span class="parallel-en" lang="en">hacomono is recruiting engineers</span></p>

<div class="bilingual-unit"><section class="jp-original" lang="ja"><p>この記事で解説したような、アーキテクチャの背景にある思想を深く理解し、トレードオフを考慮しながら最適な技術選定ができるエンジニアをhacomonoでは積極的に募集しています。<br/>
私たちは、単に「新しい技術を使う」のではなく、「なぜそのアーキテクチャが選ばれたのか」「どのような課題を解決しようとしているのか」を理解し、自社のビジネス要件や技術的制約と照らし合わせて判断できる人材を求めています。<br/>
クラウドネイティブなシステム設計に興味があり、分散システムやデータベースアーキテクチャについて深く考えることが好きな方は、ぜひhacomonoの基盤本部で一緒に働きませんか？<br/>
詳細は以下の採用情報をご覧ください。
<br/><br/>
</p></section><div class="parallel-en" lang="en"><p>hacomono is actively recruiting engineers who have a deep understanding of the philosophy behind architecture, as explained in this article, and who can select the optimal technology while considering trade-offs.<br/> We are looking for people who can not just ``use new technology,&#x27;&#x27; but also understand ``why a certain architecture was chosen&#x27;&#x27; and ``what problem they are trying to solve,&#x27;&#x27; and can make judgments based on the company&#x27;s business requirements and technical constraints.<br/> If you are interested in cloud-native system design and like thinking deeply about distributed systems and database architecture, why not work with us at hacomono&#x27;s Infrastructure Headquarters?<br/> Please see the recruitment information below for details. <br/><br/>
</p></div><div lang="zh-CN"><p>hacomono 正在积极招募对架构背后的哲学有深刻理解的工程师（如本文所述），并且他们可以在考虑权衡的同时选择最佳技术。<br/> 我们寻找的人不仅能“使用新技术”，还能理解“为什么选择某种架构”和“他们试图解决什么问题”，并能根据公司的业务需求和技术限制做出判断。<br/> 如果您对云原生系统设计感兴趣，并且喜欢深入思考分布式系统和数据库架构，为什么不与我们在 hacomono 基础设施总部合作呢？<br/> 详情请见下方招聘信息。 <br/><br/>
</p></div></div>

<p><a href="https://open.talentio.com/r/1/c/hacomono/embed/pages/104999">株式会社hacomono | プラットフォーム アーキテクト</a></p>

<p><a href="https://open.talentio.com/r/1/c/hacomono/embed/pages/113518">株式会社hacomono | サービス基盤エンジニア</a></p>

## 参考文献

<p><span class="jp-original" lang="ja">参考文献</span><span class="parallel-en" lang="en">References</span></p>

<ul>

<li>

<div class="bilingual-unit"><section class="jp-original" lang="ja"><p><a href="https://dl.acm.org/doi/10.1145/3035918.3056101">Amazon Aurora | Proceedings of the 2017 ACM International Conference on Management of Data</a></p></section><div class="parallel-en" lang="en"><p><a href="https://dl.acm.org/doi/10.1145/3035918.3056101">Amazon Aurora | Proceedings of the 2017 ACM International Conference on Management of Data</a></p></div><div lang="zh-CN"><p><a href="https://dl.acm.org/doi/10.1145/3035918.3056101">亚马逊极光 | 2017 年 ACM 国际数据管理会议论文集</a></p></div></div>

</li>

<li>

<div class="bilingual-unit"><section class="jp-original" lang="ja"><p><a href="https://dl.acm.org/doi/abs/10.1145/3183713.3196937">Amazon Aurora | Proceedings of the 2018 International Conference on Management of Data</a></p></section><div class="parallel-en" lang="en"><p><a href="https://dl.acm.org/doi/abs/10.1145/3183713.3196937">Amazon Aurora | Proceedings of the 2018 International Conference on Management of Data</a></p></div><div lang="zh-CN"><p><a href="https://dl.acm.org/doi/abs/10.1145/3183713.3196937">亚马逊极光 | 2018年国际数据管理会议论文集</a></p></div></div>

</li>

<li>

<div class="bilingual-unit"><section class="jp-original" lang="ja"><p><a href="https://research.google/pubs/spanner-googles-globally-distributed-database-2">Spanner: Google&#x27;s Globally-Distributed Database</a></p></section><div class="parallel-en" lang="en"><p><a href="https://research.google/pubs/spanner-googles-globally-distributed-database-2">Spanner: Google&#x27;s Globally-Distributed Database</a></p></div><div lang="zh-CN"><p><a href="https://research.google/pubs/spanner-googles-globally-distributed-database-2">Spanner：Google 的全球分布式数据库</a></p></div></div>

</li>

<li>

<div class="bilingual-unit"><section class="jp-original" lang="ja"><p><a href="https://neon.com/docs/introduction/architecture-overview">Neon architecture - Neon Docs</a></p></section><div class="parallel-en" lang="en"><p><a href="https://neon.com/docs/introduction/architecture-overview">Neon architecture - Neon Docs</a></p></div><div lang="zh-CN"><p><a href="https://neon.com/docs/introduction/architecture-overview">Neon架构 - Neon Docs</a></p></div></div>

</li>

<li>

<div class="bilingual-unit"><section class="jp-original" lang="ja"><p><a href="https://cloud.google.com/blog/ja/products/databases/alloydb-for-postgresql-intelligent-scalable-storage">AlloyDB for PostgreSQL の仕組み: データベース対応のインテリジェントなストレージ | Google Cloud 公式ブログ</a></p></section><div class="parallel-en" lang="en"><p><a href="https://cloud.google.com/blog/ja/products/databases/alloydb-for-postgresql-intelligent-scalable-storage"> How AlloyDB for PostgreSQL works: Database-aware intelligent storage | Google Cloud Official Blog </a></p></div><div lang="zh-CN"><p><a href="https://cloud.google.com/blog/ja/products/databases/alloydb-for-postgresql-intelligent-scalable-storage">AlloyDB for PostgreSQL 的工作原理：数据库感知智能存储 |谷歌云官方博客</a></p></div></div>

</li>

<li>

<div class="bilingual-unit"><section class="jp-original" lang="ja"><p><a href="https://docs.aws.amazon.com/AmazonRDS/latest/AuroraUserGuide/Concepts.AuroraHighAvailability.html">High availability for Amazon Aurora - Amazon Aurora</a></p></section><div class="parallel-en" lang="en"><p><a href="https://docs.aws.amazon.com/AmazonRDS/latest/AuroraUserGuide/Concepts.AuroraHighAvailability.html">High availability for Amazon Aurora - Amazon Aurora</a></p></div><div lang="zh-CN"><p><a href="https://docs.aws.amazon.com/AmazonRDS/latest/AuroraUserGuide/Concepts.AuroraHighAvailability.html">Amazon Aurora 的高可用性 - Amazon Aurora</a></p></div></div>

</li>

<li>

<div class="bilingual-unit"><section class="jp-original" lang="ja"><p><a href="https://docs.pingcap.com/ja/tidb/stable/tidb-architecture/">TiDB Architecture | TiDB Docs</a></p></section><div class="parallel-en" lang="en"><p><a href="https://docs.pingcap.com/ja/tidb/stable/tidb-architecture/">TiDB Architecture | TiDB Docs</a></p></div><div lang="zh-CN"><p><a href="https://docs.pingcap.com/ja/tidb/stable/tidb-architecture/">TiDB 架构 | TiDB 文档</a></p></div></div>

</li>

<li>

<div class="bilingual-unit"><section class="jp-original" lang="ja"><p><a href="https://docs.pingcap.com/ja/tidb/stable/tidb-storage/">TiDB Storage | TiDB Docs</a></p></section><div class="parallel-en" lang="en"><p><a href="https://docs.pingcap.com/ja/tidb/stable/tidb-storage/">TiDB Storage | TiDB Docs</a></p></div><div lang="zh-CN"><p><a href="https://docs.pingcap.com/ja/tidb/stable/tidb-storage/">TiDB 存储 | TiDB 文档</a></p></div></div>

</li>

<li>

<div class="bilingual-unit"><section class="jp-original" lang="ja"><p><a href="https://aws.amazon.com/jp/blogs/news/amazon-aurora-dsql-is-now-generally-available/">Amazon Aurora DSQL の一般提供開始 | Amazon Web Services ブログ</a></p></section><div class="parallel-en" lang="en"><p><a href="https://aws.amazon.com/jp/blogs/news/amazon-aurora-dsql-is-now-generally-available/"> Amazon Aurora DSQL now generally available | Amazon Web Services Blog </a></p></div><div lang="zh-CN"><p><a href="https://aws.amazon.com/jp/blogs/news/amazon-aurora-dsql-is-now-generally-available/"> Amazon Aurora DSQL 现已全面上市 |亚马逊网络服务博客 </a></p></div></div>

</li>

<li>

<div class="bilingual-unit"><section class="jp-original" lang="ja"><p><a href="https://aws.amazon.com/jp/blogs/database/everything-you-dont-need-to-know-about-amazon-aurora-dsql-part-4-dsql-components/">Everything you don’t need to know about Amazon Aurora DSQL: Part 4 – DSQL components | AWS Database Blog</a></p></section><div class="parallel-en" lang="en"><p><a href="https://aws.amazon.com/jp/blogs/database/everything-you-dont-need-to-know-about-amazon-aurora-dsql-part-4-dsql-components/">Everything you don’t need to know about Amazon Aurora DSQL: Part 4 – DSQL components | AWS Database Blog</a></p></div><div lang="zh-CN"><p><a href="https://aws.amazon.com/jp/blogs/database/everything-you-dont-need-to-know-about-amazon-aurora-dsql-part-4-dsql-components/">关于 Amazon Aurora DSQL 您不需要了解的一切：第 4 部分 – DSQL 组件 | AWS 数据库博客</a></p></div></div>

</li>

<li>

<div class="bilingual-unit"><section class="jp-original" lang="ja"><p><a href="https://qiita.com/kumagi/items/67f9ac0fb4e6f70c056d">Amazon Auroraの先進性を誰も解説してくれないから解説する #AWS - Qiita</a></p></section><div class="parallel-en" lang="en"><p><a href="https://qiita.com/kumagi/items/67f9ac0fb4e6f70c056d"> No one will explain the advancedness of Amazon Aurora, so I will explain it #AWS - Qiita </a></p></div><div lang="zh-CN"><p><a href="https://qiita.com/kumagi/items/67f9ac0fb4e6f70c056d"> 没有人会解释 Amazon Aurora 的先进性，所以我来解释一下 #AWS - Qiita </a></p></div></div>

</li>

<li>

<div class="bilingual-unit"><section class="jp-original" lang="ja"><p><a href="https://docs.aws.amazon.com/ja_jp/AmazonRDS/latest/AuroraUserGuide/aurora-serverless-v2-auto-pause.html">Aurora Serverless v2 の自動一時停止と再開によるゼロ ACU へのスケーリング - Amazon Aurora</a></p></section><div class="parallel-en" lang="en"><p><a href="https://docs.aws.amazon.com/ja_jp/AmazonRDS/latest/AuroraUserGuide/aurora-serverless-v2-auto-pause.html"> Aurora Serverless v2 scales to zero ACU with automatic pause and resume - Amazon Aurora </a></p></div><div lang="zh-CN"><p><a href="https://docs.aws.amazon.com/ja_jp/AmazonRDS/latest/AuroraUserGuide/aurora-serverless-v2-auto-pause.html"> Aurora Serverless v2 通过自动暂停和恢复功能扩展到零 ACU - Amazon Aurora </a></p></div></div>

</li>

<li>

<div class="bilingual-unit"><section class="jp-original" lang="ja"><p><a href="https://neon.com/docs/introduction/scale-to-zero">Scale to Zero - Neon Docs</a></p></section><div class="parallel-en" lang="en"><p><a href="https://neon.com/docs/introduction/scale-to-zero">Scale to Zero - Neon Docs</a></p></div><div lang="zh-CN"><p><a href="https://neon.com/docs/introduction/scale-to-zero">缩放到零 - Neon Docs</a></p></div></div>

</li>

<li>

<div class="bilingual-unit"><section class="jp-original" lang="ja"><p><a href="https://docs.aws.amazon.com/ja_jp/AmazonRDS/latest/AuroraUserGuide/Aurora.Overview.html">Amazon Aurora DB クラスター - Amazon Aurora</a></p></section><div class="parallel-en" lang="en"><p><a href="https://docs.aws.amazon.com/ja_jp/AmazonRDS/latest/AuroraUserGuide/Aurora.Overview.html"> Amazon Aurora DB cluster - Amazon Aurora </a></p></div><div lang="zh-CN"><p><a href="https://docs.aws.amazon.com/ja_jp/AmazonRDS/latest/AuroraUserGuide/Aurora.Overview.html"> Amazon Aurora 数据库集群 - Amazon Aurora </a></p></div></div>

</li>

<li>

<div class="bilingual-unit"><section class="jp-original" lang="ja"><p><a href="https://docs.aws.amazon.com/AmazonRDS/latest/AuroraUserGuide/CHAP_AuroraOverview.html">What is Amazon Aurora? - Amazon Aurora</a></p></section><div class="parallel-en" lang="en"><p><a href="https://docs.aws.amazon.com/AmazonRDS/latest/AuroraUserGuide/CHAP_AuroraOverview.html">What is Amazon Aurora? - Amazon Aurora</a></p></div><div lang="zh-CN"><p><a href="https://docs.aws.amazon.com/AmazonRDS/latest/AuroraUserGuide/CHAP_AuroraOverview.html">什么是亚马逊极光？ - 亚马逊极光</a></p></div></div>

</li>

<li>

<div class="bilingual-unit"><section class="jp-original" lang="ja"><p><a href="https://aws.amazon.com/jp/about-aws/whats-new/2024/11/amazon-aurora-serverless-v2-scaling-zero-capacity/">Amazon Aurora Serverless v2 がゼロキャパシティへのスケーリングをサポート - AWS</a></p></section><div class="parallel-en" lang="en"><p><a href="https://aws.amazon.com/jp/about-aws/whats-new/2024/11/amazon-aurora-serverless-v2-scaling-zero-capacity/"> Amazon Aurora Serverless v2 supports scaling to zero capacity - AWS </a></p></div><div lang="zh-CN"><p><a href="https://aws.amazon.com/jp/about-aws/whats-new/2024/11/amazon-aurora-serverless-v2-scaling-zero-capacity/"> Amazon Aurora Serverless v2 支持扩展到零容量 - AWS </a></p></div></div>

</li>

<li>

<div class="bilingual-unit"><section class="jp-original" lang="ja"><p><a href="https://aws.amazon.com/jp/blogs/news/introducing-amazon-aurora-dsql/">Amazon Aurora DSQL の紹介 | Amazon Web Services ブログ</a></p></section><div class="parallel-en" lang="en"><p><a href="https://aws.amazon.com/jp/blogs/news/introducing-amazon-aurora-dsql/"> Introducing Amazon Aurora DSQL | Amazon Web Services Blog </a></p></div><div lang="zh-CN"><p><a href="https://aws.amazon.com/jp/blogs/news/introducing-amazon-aurora-dsql/"> Amazon Aurora DSQL 简介 |亚马逊网络服务博客 </a></p></div></div>

</li>

</ul>
