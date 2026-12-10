---
author: "bootjp（上田義明）"
pubDatetime: 2026-12-10T06:13:38+00:00
timezone: "UTC"
title: "直接用 Redis 当队列为什么会丢数据？可见性超时的作用"
contentType: "repost"
area: "distributed-systems"
lang: "zh-CN"
draft: false
featured: false
tags: ["转载", "bootjp", "分布式系统", "数据库"]
description: "跟踪消费者取出消息后崩溃的窗口，对比列表、Redis Streams 和消息确认。"
bilingual: true
---

<aside class="source-note">

- bootjp（上田義明） · [RedisをナイーブにQueueにするとデータロストする／可視性タイムアウトの役割](https://techblog.hacomono.jp/entry/2025/06/03/110000) · 2025-06-03

</aside>

<link rel="stylesheet" href="/reposts/bootjp-editions.css" />

<fieldset class="bootjp-editions"><legend>对照语言</legend><label><input type="radio" name="bootjp-reading" checked /> 日本語＋中文</label> <label><input id="bootjp-en" type="radio" name="bootjp-reading" /> English＋中文</label></fieldset>

<a href="/reposts/0290/20250602160546.png"><img loading="lazy" src="/reposts/0290/20250602160546.png" width="1200" height="675" alt="Redis 队列与可见性超时" /></a>

<p>        <br/>
<br/></p>

## 引言

<p><span class="jp-original" lang="ja">はじめに</span><span class="parallel-en" lang="en">Introduction</span></p>

<div class="bilingual-unit"><section class="jp-original" lang="ja"><p>基盤本部で今後のhacomonoのアーキテクチャ設計をしている <a href="https://x.com/bootjp">@bootjp</a> と申します。<br/>
最近はマイクロサービス化に向けての社内共通のイベントバスの設計や基盤周りの設計/実装を行っています。<br/>
以前にはこのような記事を書き、分散システムや分散データベース、分散ストレージなどが大好きです。<br/>
</p></section><div class="parallel-en" lang="en"><p>I am currently designing the future hacomono architecture at the Infrastructure Headquarters. <a href="https://x.com/bootjp">@bootjp</a> My name is.<br/> Recently, I have been designing a common internal event bus and designing/implementing the infrastructure for microservices.<br/> I&#x27;ve written articles like this before and I love things like distributed systems, distributed databases, and distributed storage.<br/>
</p></div><div lang="zh-CN"><p>我目前正在基础设施总部设计未来的 hacomono 架构。 <a href="https://x.com/bootjp">@bootjp</a> 我的名字是。<br/> 最近，我一直在设计一个通用的内部事件总线，并设计/实现微服务的基础设施。<br/> 我以前写过这样的文章，我喜欢分布式系统、分布式数据库和分布式存储等东西。<br/>
</p></div></div>

<p><a href="https://techblog.hacomono.jp/entry/2024/12/18/000000">分散システムにおける一貫した時刻の取り扱いの課題と解決策 - Spanner TiDB CockroachDBに学ぶ - hacomono TECH BLOG</a></p>

<div class="bilingual-unit"><section class="jp-original" lang="ja"><p>
「Goで作って理解するRaftベースRedis互換KVS」という同人誌も書いています。<br/>
</p></section><div class="parallel-en" lang="en"><p> I also write a doujinshi called ``Create and understand Raft-based Redis-compatible KVS with Go&#x27;&#x27;.<br/>
</p></div><div lang="zh-CN"><p> 我还写了一篇同人志，名为《用 Go 创建并理解基于 Raft 的 Redis 兼容 KVS》。<br/>
</p></div></div>

<p><a href="https://techbookfest.org/product/nvCYxrw1szsgJThN9HQTyd?productVariantID=wC0ZbcNHCPwUpPyk3TmTUX">Go言語で作って理解する Raftベース Redis互換KVS：ぶーとにゃんしすてむず</a></p>

<div class="bilingual-unit"><section class="jp-original" lang="ja"><p>
もし興味のある方はお手にとってみてください。<br/>
<br/>
さて、今回は分散システムやマイクロサービスで頻繁に用いられるQueueについて焦点を当てた記事を書きます。<br/>
とくにマネージドサービスを用いない環境では、RedisでQueueを実装してる方は多いのではないでしょうか？<br/>
しかし、ナイーブなQueueの実装には罠があり、データロストの危険性があります。<br/>
実例とともにデータをロストしないためには何が必要なのかをこの記事で述べていきます。<br/>
冪等性に関わる事柄（exactly once, at-least once, 重複排除など）はこの記事では扱わず、データのロストのみに焦点を当てます。<br/>
<br/></p></section><div class="parallel-en" lang="en"><p> If you are interested, please take a look.<br/>
<br/> Well, this time I will write an article focusing on Queue, which is frequently used in distributed systems and microservices.<br/> Especially in environments that do not use managed services, many people may be implementing Queue with Redis.<br/> However, a naive Queue implementation has a trap and the risk of data loss.<br/> In this article, I will explain what you need to do to avoid data loss, along with practical examples.<br/> This article does not cover issues related to idempotency (exactly once, at-least once, deduplication, etc.) and focuses only on data loss.<br/>
<br/></p></div><div lang="zh-CN"><p> 如果您有兴趣，请看一下。<br/>
<br/> 嗯，这次我会写一篇文章，重点介绍分布式系统和微服务中经常使用的Queue。<br/> 特别是在不使用托管服务的环境中，许多人可能会使用 Redis 来实现队列。<br/> 然而，简单的队列实现存在陷阱和数据丢失的风险。<br/> 在本文中，我将通过实际示例解释您需要采取哪些措施来避免数据丢失。<br/> 本文不讨论与幂等性（精确一次、至少一次、重复数据删除等）相关的问题，仅关注数据丢失。<br/>
<br/></p></div></div>

## 术语

<p><span class="jp-original" lang="ja">用語</span><span class="parallel-en" lang="en">term</span></p>

<div class="bilingual-unit"><section class="jp-original" lang="ja"><p>この記事では以下の意味でこれらの用語を用います。</p></section><div class="parallel-en" lang="en"><p>This article uses these terms with the following meanings:</p></div><div lang="zh-CN"><p>本文使用的这些术语具有以下含义：</p></div></div>

<ul>

<li>

<div class="bilingual-unit"><section class="jp-original" lang="ja"><p>Queue: キューそのもの、あるいはPub/Subなどのトピック</p></section><div class="parallel-en" lang="en"><p>Queue: The queue itself or a topic such as Pub/Sub</p></div><div lang="zh-CN"><p>队列：队列本身或主题（例如 Pub/Sub）</p></div></div>

</li>

<li>

<div class="bilingual-unit"><section class="jp-original" lang="ja"><p>メッセージ: Queueに格納されるデータ</p></section><div class="parallel-en" lang="en"><p>Message: Data stored in Queue</p></div><div lang="zh-CN"><p>消息：队列中存储的数据</p></div></div>

</li>

<li>

<div class="bilingual-unit"><section class="jp-original" lang="ja"><p>Worker: Queueからメッセージを取得し所定の動作を行うアプリケーションの総称</p></section><div class="parallel-en" lang="en"><p>Worker: A general term for applications that retrieve messages from Queue and perform predetermined operations.</p></div><div lang="zh-CN"><p>Worker：从Queue中检索消息并执行预定操作的应用程序的总称。</p></div></div>

</li>

<li>

<div class="bilingual-unit"><section class="jp-original" lang="ja"><p>ナイーブなQueue: 後述しますが、メッセージ取得と同時にQueueからメッセージを削除するもの、あるいはその実装のライブラリを用いたQueue</p></section><div class="parallel-en" lang="en"><p>Naive Queue: As described later, a Queue that deletes a message from the Queue at the same time as receiving the message, or a Queue that uses a library for that implementation.</p></div><div lang="zh-CN"><p>Naive Queue：如下所述，在接收消息的同时从队列中删除消息的队列，或者使用库来实现该实现的队列。</p></div></div>

</li>

<li>

<div class="bilingual-unit"><section class="jp-original" lang="ja"><p>ロスト: Queueに追加されたメッセージがWorkerによる処理を経ず、Queueから消えてしまうこと</p></section><div class="parallel-en" lang="en"><p>Lost: A message added to the Queue disappears from the Queue without being processed by the Worker.</p></div><div lang="zh-CN"><p>丢失：添加到Queue中的消息没有被Worker处理就从Queue中消失。</p></div></div>

</li>

</ul>

## 什么情况下会丢失数据？

<p><span class="jp-original" lang="ja">どういうケースでデータがロストするのか</span><span class="parallel-en" lang="en">In what cases is data lost?</span></p>

<div class="bilingual-unit"><section class="jp-original" lang="ja"><p>ナイーブなQueueの実装はデータが失われると述べました。<br/>
実際にデータがロストするケースについて図解します。</p></section><div class="parallel-en" lang="en"><p>I mentioned that a naive Queue implementation will lose data.<br/> We will illustrate the case where data is actually lost.</p></div><div lang="zh-CN"><p>我提到过，简单的队列实现会丢失数据。<br/> 我们将说明数据实际丢失的情况。</p></div></div>

### 消费者崩溃导致数据丢失

<p><span class="jp-original" lang="ja">Workerクラッシュによるデータロストのケース</span><span class="parallel-en" lang="en">Case of data loss due to worker crash</span></p>

<figure><a href="/reposts/0290/diagram-01.svg"><img loading="lazy" src="/reposts/0290/diagram-01.svg" alt="图 1" /></a><figcaption><a href="/reposts/0290/diagram-01.mmd">Mermaid</a></figcaption></figure>

<details><summary>图中文字对照</summary><ul><li><span class="jp-original" lang="ja">Worker は「処理中」状態</span><span class="parallel-en" lang="en">Worker is in &quot;Processing&quot; state</span><br/><span lang="zh-CN">Worker 处于“处理中”状态</span></li><li><span class="jp-original" lang="ja">Redis に &quot;msg-42&quot; は残っていない</span><span class="parallel-en" lang="en">&quot;msg-42&quot; is not left in Redis</span><br/><span lang="zh-CN">Redis 中未留下“msg-42”</span></li><li><span class="jp-original" lang="ja">新 Worker 起動</span><span class="parallel-en" lang="en">Start new worker</span><br/><span lang="zh-CN">开始新参与者</span></li><li><span class="jp-original" lang="ja">結果 → &quot;msg-42&quot; は永遠に失われる</span><span class="parallel-en" lang="en">Result → &quot;msg-42&quot; is lost forever</span><br/><span lang="zh-CN">结果→“msg-42”永远丢失</span></li><li><span class="jp-original" lang="ja">メッセージをキューに積む</span><span class="parallel-en" lang="en">queue a message</span><br/><span lang="zh-CN">将消息排队</span></li><li><span class="jp-original" lang="ja">格納完了</span><span class="parallel-en" lang="en">Storage completed</span><br/><span lang="zh-CN">入库完成</span></li><li><span class="jp-original" lang="ja">BRPOP (ブロッキング)</span><span class="parallel-en" lang="en">BRPOP (blocking)</span><br/><span lang="zh-CN">BRPOP（阻塞）</span></li><li><span class="jp-original" lang="ja">&quot;msg-42&quot; を返す ※同時にリストから削除</span><span class="parallel-en" lang="en">Return &quot;msg-42&quot; *Delete from list at the same time</span><br/><span lang="zh-CN">返回“msg-42” *同时从列表中删除</span></li><li><span class="jp-original" lang="ja">クラッシュ 🟥</span><span class="parallel-en" lang="en">Crash 🟥</span><br/><span lang="zh-CN">崩溃🟥</span></li><li><span class="jp-original" lang="ja">キューは空 🟥</span><span class="parallel-en" lang="en">Queue is empty 🟥</span><br/><span lang="zh-CN">队列已空🟥</span></li><li><span class="jp-original" lang="ja">Workerクラッシュによるデータロストのケース</span><span class="parallel-en" lang="en">Case of data loss due to worker crash</span><br/><span lang="zh-CN">由于worker崩溃导致数据丢失的案例</span></li></ul></details>

<div class="bilingual-unit"><section class="jp-original" lang="ja"><p>このように(4)でQueueから取得し、すぐにQueueからデータが削除されるとその後、Queueの処理中にWorkerがクラッシュした場合に、データがロストします。<br/>
この場合、Wokerが処理をしていたメッセージは失われ、処理が行われません。</p></section><div class="parallel-en" lang="en"><p>In this way, if data is retrieved from the Queue in (4) and immediately deleted from the Queue, the data will be lost if the Worker crashes while processing the Queue.<br/> In this case, the message that the worker was processing will be lost and will not be processed.</p></div><div lang="zh-CN"><p>这样，如果在（4）中从Queue中取出数据并立即从Queue中删除，那么如果Worker在处理Queue时崩溃，数据就会丢失。<br/> 在这种情况下，worker 正在处理的消息将会丢失并且不会被处理。</p></div></div>

### 消费者会在什么时候崩溃？

<p><span class="jp-original" lang="ja">クラッシュはどんなときに発生するのか</span><span class="parallel-en" lang="en">When does a crash occur?</span></p>

<div class="bilingual-unit"><section class="jp-original" lang="ja"><p>クラッシュと聞くと、アプリケーションで適切にハンドリングし、Queueに書き戻すことで安全に扱えると思われるかもしれません。<br/>
しかし、クラッシュが発生しうるケースというのはいくつかあり、必ずしもアプリケーション側で検知し、回復できるものだけではありません。</p></section><div class="parallel-en" lang="en"><p>When you hear about crashes, you might think that they can be safely handled by properly handling them in your application and writing them back to the Queue.<br/> However, there are several cases in which crashes can occur, and they are not necessarily ones that the application can detect and recover from.</p></div><div lang="zh-CN"><p>当您听到崩溃时，您可能认为可以通过在应用程序中正确处理它们并将它们写回队列来安全地处理它们。<br/> 但是，有几种情况可能会发生崩溃，并且应用程序不一定可以检测到并从中恢复。</p></div></div>

<table> <thead> <tr> <th><span class="jp-original" lang="ja"> レイヤー     </span><span class="parallel-en" lang="en"> layer </span><br/><span lang="zh-CN">层次</span></th> <th><span class="jp-original" lang="ja"> 具体例                   </span><span class="parallel-en" lang="en"> Specific example </span><br/><span lang="zh-CN">示例</span></th> <th><span class="jp-original" lang="ja"> 発生タイミング      </span><span class="parallel-en" lang="en"> Occurrence timing </span><br/><span lang="zh-CN">发生时机</span></th> </tr> </thead> <tbody> <tr> <td><span class="jp-original" lang="ja"> アプリケーション </span><span class="parallel-en" lang="en"> Application </span><br/><span lang="zh-CN">应用</span></td> <td><span class="jp-original" lang="ja"> 未捕捉例外/セグメンテーションフォルト   </span><span class="parallel-en" lang="en"> Uncaught exception/segmentation fault </span><br/><span lang="zh-CN">未捕获异常、段错误</span></td> <td><span class="jp-original" lang="ja"> アプリケーション処理中  </span><span class="parallel-en" lang="en"> Application processing </span><br/><span lang="zh-CN">应用处理任务期间</span></td> </tr> <tr> <td><span class="jp-original" lang="ja"> プロセス     </span><span class="parallel-en" lang="en"> process </span><br/><span lang="zh-CN">进程</span></td> <td><span class="jp-original" lang="ja"> SIGKILL（OOM Killerなど） </span><span class="parallel-en" lang="en"> SIGKILL (OOM Killer, etc.) </span><br/><span lang="zh-CN">SIGKILL（例如 OOM Killer）</span></td> <td><span class="jp-original" lang="ja"> カーネルによる強制終了  </span><span class="parallel-en" lang="en"> Forced termination by kernel </span><br/><span lang="zh-CN">内核强制终止进程</span></td> </tr> <tr> <td><span class="jp-original" lang="ja"> VM/ノード   </span><span class="parallel-en" lang="en"> VM/Node </span><br/><span lang="zh-CN">虚拟机或节点</span></td> <td><span class="jp-original" lang="ja"> OSカーネルパニック/ホスト障害/リブート </span><span class="parallel-en" lang="en"> OS kernel panic/host failure/reboot </span><br/><span lang="zh-CN">内核 panic、宿主机故障、重启</span></td> <td><span class="jp-original" lang="ja"> 実行中の VM が落ちる </span><span class="parallel-en" lang="en"> Running VM crashes </span><br/><span lang="zh-CN">运行中的虚拟机退出</span></td> </tr> <tr> <td><span class="jp-original" lang="ja"> オートスケール  </span><span class="parallel-en" lang="en"> auto scale </span><br/><span lang="zh-CN">自动扩缩容</span></td> <td><span class="jp-original" lang="ja"> コンテナ/VMのスケールインでの終了    </span><span class="parallel-en" lang="en"> Termination by scaling in a container/VM </span><br/><span lang="zh-CN">缩容时终止容器或虚拟机</span></td> <td><span class="jp-original" lang="ja"> スケールイン       </span><span class="parallel-en" lang="en"> scale in </span><br/><span lang="zh-CN">缩容期间</span></td> </tr> </tbody> </table>

<div class="bilingual-unit"><section class="jp-original" lang="ja"><p>このうちSIGKILLとVM/ノードの障害がアプリケーションでの対処が難しい領域です。<br/>
これらの問題への対処はアプリケーション側レベルではなく、アーキテクチャレベルで対応していく必要があります。<br/>
<br/></p></section><div class="parallel-en" lang="en"><p>Of these, SIGKILL and VM/node failures are difficult areas to deal with in applications.<br/> These issues need to be addressed at the architectural level, not at the application level.<br/>
<br/></p></div><div lang="zh-CN"><p>其中，SIGKILL 和虚拟机/节点故障是应用程序中难以处理的领域。<br/> 这些问题需要在架构级别解决，而不是在应用程序级别。<br/>
<br/></p></div></div>

## 可见性超时与确认期限

<p><span class="jp-original" lang="ja">Visibility Timeout / Acknowledgment deadlineという機能</span><span class="parallel-en" lang="en">A feature called Visibility Timeout / Acknowledgment deadline</span></p>

<div class="bilingual-unit"><section class="jp-original" lang="ja"><p>この問題にアーキテクチャレベルで対処するための仕組みとして、Amazon SQSのVisibility TimeoutやGoogle Cloud Pub/Sub の Acknowledgment deadlineという機能があります。<br/>
</p></section><div class="parallel-en" lang="en"><p>Amazon SQS&#x27;s Visibility Timeout and Google Cloud Pub/Sub&#x27;s Acknowledgment deadline are mechanisms to address this issue at an architectural level.<br/>
</p></div><div lang="zh-CN"><p>Amazon SQS 的可见性超时和 Google Cloud Pub/Sub 的确认截止日期是在架构级别解决此问题的机制。<br/>
</p></div></div>

<p><a href="https://docs.aws.amazon.com/AWSSimpleQueueService/latest/SQSDeveloperGuide/sqs-visibility-timeout.html">Amazon SQS visibility timeout - Amazon Simple Queue Service</a></p>

<p><a href="https://cloud.google.com/pubsub/docs/subscription-properties?hl=ja">サブスクリプション プロパティ | Pub/Sub Documentation | Google Cloud</a></p>

<div class="bilingual-unit"><section class="jp-original" lang="ja"><p>
これは処理中のメッセージが規定の時間以内に応答がないと、処理に失敗したとみなし、再度キューに戻される機能です。</p></section><div class="parallel-en" lang="en"><p> This is a function where if a message being processed does not receive a response within a specified time, it is assumed that the processing has failed and the message is returned to the queue.</p></div><div lang="zh-CN"><p> 这是一个函数，如果正在处理的消息在指定时间内没有收到响应，则认为处理失败并将消息返回到队列。</p></div></div>

<blockquote>

<div class="bilingual-unit"><section class="jp-original" lang="ja"><p><em><strong>💡Tips:</strong></em> Visibility Timeout は他のワーカーからメッセージが取得できないという機能もあります。<br/>
この記事では冪等性についてはスコープ外としており、以降でもこの機能については触れません。</p></section><div class="parallel-en" lang="en"><p><em> <strong> 💡Tips: </strong> </em> Visibility Timeout also has the function of not being able to retrieve messages from other workers. <br/> Idempotency is out of scope for this article, and I will not discuss this feature further.</p></div><div lang="zh-CN"><p><strong><strong>💡Tips:</strong></strong> 可见性超时还有一个作用：在超时之前，其他消费者取不到这条消息。<br/> 幂等性超出了本文的讨论范围，我们不会进一步讨论此功能。</p></div></div>

</blockquote>

<div class="bilingual-unit"><section class="jp-original" lang="ja"><p>この機能はQueueからメッセージの取得後、所定時間を経過した場合にメッセージを再度取得可能にするという機能です。<br/>
以下にこれらの機能を用いてWorkerクラッシュ時に再取得可能なQueueの図を示します。</p></section><div class="parallel-en" lang="en"><p>This function allows messages to be retrieved again after a predetermined amount of time has passed after retrieving them from the Queue.<br/> Below is a diagram of a queue that can be reacquired when a worker crashes using these functions.</p></div><div lang="zh-CN"><p>此功能允许在从队列中检索消息后经过预定的时间后再次检索消息。<br/> 下面是当工作线程使用这些函数崩溃时可以重新获取的队列的图表。</p></div></div>

### 消费者崩溃后仍可重新取消息的队列

<p><span class="jp-original" lang="ja">Workerクラッシュ時にも再取得可能なQueue</span><span class="parallel-en" lang="en">Queue that can be retrieved even when worker crashes</span></p>

<figure><a href="/reposts/0290/diagram-02.svg"><img loading="lazy" src="/reposts/0290/diagram-02.svg" alt="图 2" /></a><figcaption><a href="/reposts/0290/diagram-02.mmd">Mermaid</a></figcaption></figure>

<details><summary>图中文字对照</summary><ul><li><span class="jp-original" lang="ja">(再取得ワーカー)</span><span class="parallel-en" lang="en">(reacquisition worker)</span><br/><span lang="zh-CN">（回收工）</span></li><li><span class="jp-original" lang="ja">(元ワーカー)</span><span class="parallel-en" lang="en">(Former worker)</span><br/><span lang="zh-CN">（前工人）</span></li><li><span class="jp-original" lang="ja">&quot;msg-42&quot; は **in-flight**</span><span class="parallel-en" lang="en">&quot;msg-42&quot; is **in-flight**</span><br/><span lang="zh-CN">“msg-42”**正在飞行**</span></li><li><span class="jp-original" lang="ja">キュー上に残りつつ不可視</span><span class="parallel-en" lang="en">remain on queue but invisible</span><br/><span lang="zh-CN">留在队列中但不可见</span></li><li><span class="jp-original" lang="ja">は実行されない</span><span class="parallel-en" lang="en">is not executed</span><br/><span lang="zh-CN">没有被执行</span></li><li><span class="jp-original" lang="ja">&quot;msg-42&quot; が再可視化</span><span class="parallel-en" lang="en">&quot;msg-42&quot; revisible</span><br/><span lang="zh-CN">“msg-42”可修改</span></li><li><span class="jp-original" lang="ja">（自動再配信準備完了）</span><span class="parallel-en" lang="en">(Automatic redelivery ready)</span><br/><span lang="zh-CN">（自动重新投递就绪）</span></li><li><span class="jp-original" lang="ja">メッセージ格納完了</span><span class="parallel-en" lang="en">Message storage completed</span><br/><span lang="zh-CN">消息存储完成</span></li><li><span class="jp-original" lang="ja">&quot;msg-42&quot; を返す</span><span class="parallel-en" lang="en">returns &quot;msg-42&quot;</span><br/><span lang="zh-CN">返回“msg-42”</span></li><li><span class="jp-original" lang="ja">(不可視状態へ)</span><span class="parallel-en" lang="en">(become invisible)</span><br/><span lang="zh-CN">（变得不可见）</span></li><li><span class="jp-original" lang="ja">クラッシュ 🟥</span><span class="parallel-en" lang="en">Crash 🟥</span><br/><span lang="zh-CN">崩溃🟥</span></li><li><span class="jp-original" lang="ja">30s タイムアウト満了 🟢</span><span class="parallel-en" lang="en">30s timeout expired 🟢</span><br/><span lang="zh-CN">30 秒超时已过 🟢</span></li><li><span class="jp-original" lang="ja">&quot;msg-42&quot; を再送</span><span class="parallel-en" lang="en">Resend &quot;msg-42&quot;</span><br/><span lang="zh-CN">重新发送“msg-42”</span></li><li><span class="jp-original" lang="ja">削除完了</span><span class="parallel-en" lang="en">Deletion complete</span><br/><span lang="zh-CN">删除完成</span></li><li><span class="jp-original" lang="ja">ロスト回避成功</span><span class="parallel-en" lang="en">Lost avoidance success</span><br/><span lang="zh-CN">回避失败成功</span></li><li><span class="jp-original" lang="ja">Workerクラッシュ時にも再取得可能なQueue</span><span class="parallel-en" lang="en">Queue that can be retrieved even when worker crashes</span><br/><span lang="zh-CN">即使worker崩溃也可以检索的队列</span></li></ul></details>

<div class="bilingual-unit"><section class="jp-original" lang="ja"><p>先ほどと同じく、(4)でメッセージを取得後、(5) でクラッシュしております。<br/>
しかし、(6) で規定時間のタイムアウトが検知され、別のWorkerにより再取得されます。<br/>
<br/></p></section><div class="parallel-en" lang="en"><p>As before, after getting the message in (4), it crashes in (5).<br/> However, a timeout of the specified time is detected in (6), and it is reacquired by another Worker.<br/>
<br/></p></div><div lang="zh-CN"><p>和之前一样，在 (4) 中获取消息后，在 (5) 中崩溃。<br/> 但在(6)中检测到指定时间超时，又被另一个Worker重新获取。<br/>
<br/></p></div></div>

## 问题出在哪里？

<p><span class="jp-original" lang="ja">なにがこの問題を引き起こすのか</span><span class="parallel-en" lang="en">what causes this problem</span></p>

<div class="bilingual-unit"><section class="jp-original" lang="ja"><p>さて、このデータロストの原因を考えてみましょう。<br/>
先ほどの 「Workerクラッシュによるデータロストのケース」 ではメッセージの取得とともにQueueからデータを削除しています。<br/>
つまり、以下の２つが組み合わさることが原因になります。</p></section><div class="parallel-en" lang="en"><p>Now, let&#x27;s consider the cause of this data loss.<br/> In the &quot;case of data loss due to Worker crash&quot; mentioned earlier, data is deleted from the Queue at the same time as the message is retrieved.<br/> In other words, the cause is a combination of the following two things.</p></div><div lang="zh-CN"><p>现在，让我们考虑一下数据丢失的原因。<br/> 前面提到的“Worker崩溃导致数据丢失的情况”，在获取消息的同时，数据也从Queue中删除。<br/> 换句话说，原因是以下两件事的结合。</p></div></div>

<ol>

<li>

<div class="bilingual-unit"><section class="jp-original" lang="ja"><p>メッセージの取得とともにデータを削除すること</p></section><div class="parallel-en" lang="en"><p>Deleting data upon message retrieval</p></div><div lang="zh-CN"><p>检索消息时删除数据</p></div></div>

</li>

<li>

<div class="bilingual-unit"><section class="jp-original" lang="ja"><p>Wokerがクラッシュすること</p></section><div class="parallel-en" lang="en"><p>Worker crashes</p></div><div lang="zh-CN"><p>工人摔倒</p></div></div>

</li>

</ol>

<div class="bilingual-unit"><section class="jp-original" lang="ja"><p>つまり、<strong>アプリケーション側からの処理完了が返ってくるまでQueueから削除しない</strong> ということで安全に処理が可能です。<br/>
<br/></p></section><div class="parallel-en" lang="en"><p>In other words, <strong> will not be deleted from the Queue until the processing completion is returned from the application side, so </strong> can be processed safely. <br/> <br/></p></div><div lang="zh-CN"><p>也就是说，直到应用程序端返回处理完成后，<strong>才会从Queue中删除，因此可以安全地处理</strong>。 <br/> <br/></p></div></div>

## 基于现有数据类型的一种实现

<p><span class="jp-original" lang="ja">既存データ型を用いた実装例</span><span class="parallel-en" lang="en">Implementation example using existing data types</span></p>

<div class="bilingual-unit"><section class="jp-original" lang="ja"><p>既存のOSSではRedisをQueueに使う際に大きく２つの手法を用いています。</p></section><div class="parallel-en" lang="en"><p>Existing OSS uses two main methods when using Redis for Queue.</p></div><div lang="zh-CN"><p>现有的OSS在使用Redis做Queue时主要采用两种方式。</p></div></div>

<ul>

<li>

<div class="bilingual-unit"><section class="jp-original" lang="ja"><p>取得されたメッセージを別のキューに退避させ、一定時間でもとに戻す</p></section><div class="parallel-en" lang="en"><p>Evacuate the retrieved messages to another queue and restore them after a certain period of time</p></div><div lang="zh-CN"><p>将检索到的消息疏散到另一个队列并在一段时间后恢复它们</p></div></div>

</li>

<li>

<div class="bilingual-unit"><section class="jp-original" lang="ja"><p>メッセージ毎に所定時間までのロックを生成し、ロック期間がきれたら取得可能なメッセージに戻す</p></section><div class="parallel-en" lang="en"><p>Generates a lock for each message for a specified period of time, and returns the message to a retrievable message when the lock period expires.</p></div><div lang="zh-CN"><p>为每条消息生成指定时间段的锁，当锁期到期时，将消息返回为可检索消息。</p></div></div>

</li>

</ul>

<div class="bilingual-unit"><section class="jp-original" lang="ja"><p>では、Redisではこれらをアトミックに実装するにはどうすればよいでしょうか？<br/>
OSSなどの事例ではLuaスクリプトを用いて実装しているケースが一般的なようです。<br/>
例えば、BullMQでは以下のLuaスクリプトでアトミックにメッセージを処理中のキューに移動させたうえで、メッセージを取得しています。<br/>
</p></section><div class="parallel-en" lang="en"><p>So how can we implement these atomically in Redis?<br/> In cases such as OSS, it seems common to implement using Lua scripts.<br/> For example, in BullMQ, the following Lua script atomically moves the message to the processing queue and then retrieves the message.<br/>
</p></div><div lang="zh-CN"><p>那么我们如何在 Redis 中原子地实现这些呢？<br/> 在诸如 OSS 之类的情况下，使用 Lua 脚本来实现似乎很常见。<br/> 例如，在 BullMQ 中，以下 Lua 脚本自动将消息移动到处理队列，然后检索消息。<br/>
</p></div></div>

<p><a href="https://github.com/taskforcesh/bullmq/blob/master/src/commands/moveToActive-11.lua">bullmq/src/commands/moveToActive-11.lua at master · taskforcesh/bullmq</a></p>

<div class="bilingual-unit"><section class="jp-original" lang="ja"><p>
<br/>
このような処理にLuaが使われる背景ですが、Multi+Execコマンドを用いたTransactionでは一部のコマンドでエラーが発生しても他のすべてのコマンドは実行されます。<br/>
そのため、処理中の値を変数に格納し、ロジックを記述できアトミックな挙動となるLuaが好まれているものと思われます。</p></section><div class="parallel-en" lang="en"><p>
<br/> The reason why Lua is used for such processing is that in a transaction using the Multi+Exec command, even if an error occurs in some commands, all other commands will be executed.<br/> For this reason, Lua seems to be preferred because it stores the value being processed in a variable, allows you to write logic, and has atomic behavior.</p></div><div lang="zh-CN"><p>
<br/> 之所以使用Lua进行这样的处理，是因为在使用Multi+Exec命令的事务中，即使某些命令出现错误，其他命令也会被执行。<br/> 因此，Lua 似乎是首选，因为它将正在处理的值存储在变量中，允许您编写逻辑，并且具有原子行为。</p></div></div>

<blockquote>

<div class="bilingual-unit"><section class="jp-original" lang="ja"><p>Errors happening <em>after</em> <a href="https://redis.io/docs/latest/commands/exec/"><strong><code>EXEC</code></strong></a> instead are not handled in a special way: all the other commands will be executed even if some command fails during the transaction.</p></section><div class="parallel-en" lang="en"><p>Errors happening <em>after</em> <a href="https://redis.io/docs/latest/commands/exec/"><strong><code>EXEC</code></strong></a> instead are not handled in a special way: all the other commands will be executed even if some command fails during the transaction.</p></div><div lang="zh-CN"><p>Errors happening <strong>after</strong> <a href="https://redis.io/docs/latest/commands/exec/"><strong><code>EXEC</code></strong></a> 相反，不以特殊方式处理：即使某些命令在事务期间失败，所有其他命令也将被执行。</p></div></div>

</blockquote>

<p><a href="https://redis.io/docs/latest/develop/interact/transactions/">Transactions</a></p>

## 使用 Redis Streams

<p><span class="jp-original" lang="ja">Redis Streamを用いる</span><span class="parallel-en" lang="en">Using Redis Stream</span></p>

<div class="bilingual-unit"><section class="jp-original" lang="ja"><p>Redis version 5で導入された、Stream にはまさにPub/Subのための機能があります。<br/>
新規で採用する際にはこちらを検討するのもよいでしょう。<br/>
</p></section><div class="parallel-en" lang="en"><p>Introduced in Redis version 5, Stream has functionality just for Pub/Sub.<br/> It may be a good idea to consider this when hiring a new employee.<br/>
</p></div><div lang="zh-CN"><p>Stream 在 Redis 版本 5 中引入，具有仅适用于 Pub/Sub 的功能。<br/> 在雇用新员工时考虑这一点可能是个好主意。<br/>
</p></div></div>

<p><a href="https://redis.io/docs/latest/develop/data-types/streams/">Redis Streams</a></p>

<div class="bilingual-unit"><section class="jp-original" lang="ja"><p>
<br/>
以下のように、Streamを使用したキューの実装例を見ていきましょう：</p></section><div class="parallel-en" lang="en"><p>
<br/> Let&#x27;s take a look at an example implementation of a queue using Stream as below:</p></div><div lang="zh-CN"><p>
<br/> 让我们看一下使用 Stream 实现队列的示例，如下所示：</p></div></div>

```bash
$ redis-cli 
# 以降はredis-cliの対話シェル
# ストリームにメッセージを追加
127.0.0.1:6379> XADD mystream * field1 value1 field2 value2
"1748336513543-0"
# コンシューマグループを作成
127.0.0.1:6379> XGROUP CREATE mystream mygroup 0 MKSTREAM
OK
# グループからメッセージを読み取る
# 末尾の >  は未配信メッセージのみの指定
# https://redis.io/docs/latest/commands/xreadgroup/#:~:text=The%20special%20%3E%20ID%2C%20which%20means%20that%20the%20consumer%20want%20to%20receive%20only%20messages%20that%20were%20never%20delivered%20to%20any%20other%20consumer.%20It%20just%20means%2C%20give%20me%20new%20messages.
127.0.0.1:6379> XREADGROUP GROUP mygroup consumer1 COUNT 1 STREAMS mystream >
1) 1) "mystream"
   2) 1) 1) "1748336513543-0"
         2) 1) "field1"
            2) "value1"
            3) "field2"
            4) "value2"
# 保留中メッセージの取得
127.0.0.1:6379> XPENDING mystream mygroup
1) (integer) 1
2) "1748336513543-0"
3) "1748336513543-0"
4) 1) 1) "consumer1"
      2) "1"
# メッセージを処理後、ACK して Pending Entry Listから削除
127.0.0.1:6379> XACK mystream mygroup 1748336513543-0
(integer) 1
# エントリが消えていることを確認
127.0.0.1:6379> XPENDING mystream mygroup
1) (integer) 0
2) (nil)
3) (nil)
4) (nil)
```

## 主流库是否会丢失数据

<p><span class="jp-original" lang="ja">主要ライブラリのデータロストの有無</span><span class="parallel-en" lang="en">Presence of data loss in major libraries</span></p>

<table> <thead> <tr> <th><span class="jp-original" lang="ja"> 言語 </span><span class="parallel-en" lang="en"> language </span><br/><span lang="zh-CN">语言</span></th> <th><span class="jp-original" lang="ja"> ライブラリ </span><span class="parallel-en" lang="en"> library </span><br/><span lang="zh-CN">库</span></th> <th><span class="jp-original" lang="ja"> クラッシュ検知手法 </span><span class="parallel-en" lang="en"> Crash detection method </span><br/><span lang="zh-CN">如何检测崩溃</span></th> <th><span class="jp-original" lang="ja"> 再配信トリガー </span><span class="parallel-en" lang="en"> Redelivery trigger </span><br/><span lang="zh-CN">重新投递的触发方式</span></th> <th><span class="jp-original" lang="ja"> クラッシュ時のメッセージ消失 </span><span class="parallel-en" lang="en"> Messages disappear when crashing </span><br/><span lang="zh-CN">消费者崩溃时是否会丢失消息</span></th> </tr> </thead> <tbody> <tr> <td><span class="jp-original" lang="ja"> Node.js </span><span class="parallel-en" lang="en"> Node.js </span><br/><span lang="zh-CN">Node.js</span></td> <td><span class="jp-original" lang="ja"> <a href="https://github.com/taskforcesh/bullmq">BullMQ</a> </span><span class="parallel-en" lang="en"> <a href="https://github.com/taskforcesh/bullmq">BullMQ</a> </span><br/><span lang="zh-CN"><a href="https://github.com/taskforcesh/bullmq">BullMQ</a></span></td> <td><span class="jp-original" lang="ja"> ジョブのロック期間 (lockDuration), ワーカーのハートビート (ロック自動更新) </span><span class="parallel-en" lang="en"> Job lock duration (lockDuration), worker heartbeat (lock auto-update) </span><br/><span lang="zh-CN">作业锁的有效期（lockDuration），由消费者通过心跳自动续锁</span></td> <td><span class="jp-original" lang="ja"> 定期実行 </span><span class="parallel-en" lang="en"> Regular execution </span><br/><span lang="zh-CN">定期检查</span></td> <td><span class="jp-original" lang="ja"> <a href="https://docs.bullmq.io/guide/workers/stalled-jobs">なし</a> </span><span class="parallel-en" lang="en"><a href="https://docs.bullmq.io/guide/workers/stalled-jobs"> None </a></span><br/><span lang="zh-CN"><a href="https://docs.bullmq.io/guide/workers/stalled-jobs">不会</a></span></td> </tr> <tr> <td><span class="jp-original" lang="ja"> Node.js </span><span class="parallel-en" lang="en"> Node.js </span><br/><span lang="zh-CN">Node.js</span></td> <td><span class="jp-original" lang="ja"> <a href="https://github.com/bee-queue/bee-queue">Bee-Queue</a> </span><span class="parallel-en" lang="en"> <a href="https://github.com/bee-queue/bee-queue">Bee-Queue</a> </span><br/><span lang="zh-CN"><a href="https://github.com/bee-queue/bee-queue">Bee-Queue</a></span></td> <td><span class="jp-original" lang="ja"> stallInterval (ワーカーからの応答監視) </span><span class="parallel-en" lang="en"> stallInterval (monitoring responses from workers) </span><br/><span lang="zh-CN">stallInterval（监测消费者响应）</span></td> <td><span class="jp-original" lang="ja"> 定期実行 </span><span class="parallel-en" lang="en"> Regular execution </span><br/><span lang="zh-CN">定期检查</span></td> <td><span class="jp-original" lang="ja"> <a href="https://github.com/bee-queue/bee-queue/blob/master/README.md#stalling-jobs">なし</a> </span><span class="parallel-en" lang="en"><a href="https://github.com/bee-queue/bee-queue/blob/master/README.md#stalling-jobs"> None </a></span><br/><span lang="zh-CN"><a href="https://github.com/bee-queue/bee-queue/blob/master/README.md#stalling-jobs">不会</a></span></td> </tr> <tr> <td><span class="jp-original" lang="ja"> Ruby </span><span class="parallel-en" lang="en"> Ruby </span><br/><span lang="zh-CN">Ruby</span></td> <td><span class="jp-original" lang="ja"> <a href="https://sidekiq.org/">Sidekiq OSS</a> </span><span class="parallel-en" lang="en"> <a href="https://sidekiq.org/">Sidekiq OSS</a> </span><br/><span lang="zh-CN"><a href="https://sidekiq.org/">Sidekiq OSS</a></span></td> <td><span class="jp-original" lang="ja"> なし </span><span class="parallel-en" lang="en"> None </span><br/><span lang="zh-CN">不会</span></td> <td><span class="jp-original" lang="ja"> なし </span><span class="parallel-en" lang="en"> None </span><br/><span lang="zh-CN">不会</span></td> <td><span class="jp-original" lang="ja"> <a href="https://github.com/sidekiq/sidekiq/wiki/Reliability">あり</a> </span><span class="parallel-en" lang="en"><a href="https://github.com/sidekiq/sidekiq/wiki/Reliability"> Yes </a></span><br/><span lang="zh-CN"><a href="https://github.com/sidekiq/sidekiq/wiki/Reliability">会</a></span></td> </tr> <tr> <td><span class="jp-original" lang="ja"> Ruby </span><span class="parallel-en" lang="en"> Ruby </span><br/><span lang="zh-CN">Ruby</span></td> <td><span class="jp-original" lang="ja"> <a href="https://sidekiq.org/">Sidekiq Pro</a> </span><span class="parallel-en" lang="en"> <a href="https://sidekiq.org/">Sidekiq Pro</a> </span><br/><span lang="zh-CN"><a href="https://sidekiq.org/">Sidekiq Pro</a></span></td> <td><span class="jp-original" lang="ja"> ワーカーのハートビート (super_fetch 時) </span><span class="parallel-en" lang="en"> Worker heartbeat (during super_fetch) </span><br/><span lang="zh-CN">消费者心跳（使用 super_fetch 时）</span></td> <td><span class="jp-original" lang="ja"> 定期実行 </span><span class="parallel-en" lang="en"> Regular execution </span><br/><span lang="zh-CN">定期检查</span></td> <td><span class="jp-original" lang="ja"> <a href="https://github.com/sidekiq/sidekiq/wiki/Reliability#using-super_fetch">なし (super_fetch利用時)</a> </span><span class="parallel-en" lang="en"><a href="https://github.com/sidekiq/sidekiq/wiki/Reliability#using-super_fetch"> None (when using super_fetch) </a></span><br/><span lang="zh-CN"><a href="https://github.com/sidekiq/sidekiq/wiki/Reliability#using-super_fetch">使用 super_fetch 时不会</a></span></td> </tr> <tr> <td><span class="jp-original" lang="ja"> Ruby </span><span class="parallel-en" lang="en"> Ruby </span><br/><span lang="zh-CN">Ruby</span></td> <td><span class="jp-original" lang="ja"> <a href="https://github.com/resque/resque">Resque</a> </span><span class="parallel-en" lang="en"> <a href="https://github.com/resque/resque">Resque</a> </span><br/><span lang="zh-CN"><a href="https://github.com/resque/resque">Resque</a></span></td> <td><span class="jp-original" lang="ja"> なし </span><span class="parallel-en" lang="en"> None </span><br/><span lang="zh-CN">不会</span></td> <td><span class="jp-original" lang="ja"> なし </span><span class="parallel-en" lang="en"> None </span><br/><span lang="zh-CN">不会</span></td> <td><span class="jp-original" lang="ja"> - <a href="https://github.com/resque/resque/issues/300">あり</a> - <a href="https://github.com/resque/resque/blob/da70131fb6d48aa6cb6f58a8a28b9014f620bfb0/lib/resque/data_store.rb#L113">（実装）</a> </span><span class="parallel-en" lang="en">- <a href="https://github.com/resque/resque/issues/300"> Yes </a> - <a href="https://github.com/resque/resque/blob/da70131fb6d48aa6cb6f58a8a28b9014f620bfb0/lib/resque/data_store.rb#L113"> (implemented) </a></span><br/><span lang="zh-CN"><a href="https://github.com/resque/resque/issues/300">会</a> · <a href="https://github.com/resque/resque/blob/da70131fb6d48aa6cb6f58a8a28b9014f620bfb0/lib/resque/data_store.rb#L113">实现</a></span></td> </tr> <tr> <td><span class="jp-original" lang="ja"> Go </span><span class="parallel-en" lang="en"> Go </span><br/><span lang="zh-CN">Go</span></td> <td><span class="jp-original" lang="ja"> <a href="https://github.com/hibiken/asynq">Asynq</a> </span><span class="parallel-en" lang="en"> <a href="https://github.com/hibiken/asynq">Asynq</a> </span><br/><span lang="zh-CN"><a href="https://github.com/hibiken/asynq">Asynq</a></span></td> <td><span class="jp-original" lang="ja"> ワーカーのハートビート, タスク期限 (Timeout, Deadline) </span><span class="parallel-en" lang="en"> Worker heartbeat, task deadline (Timeout, Deadline) </span><br/><span lang="zh-CN">消费者心跳、任务超时或截止时间（Timeout、Deadline）</span></td> <td><span class="jp-original" lang="ja"> 定期実行 </span><span class="parallel-en" lang="en"> Regular execution </span><br/><span lang="zh-CN">定期检查</span></td> <td><span class="jp-original" lang="ja"> <a href="https://github.com/hibiken/asynq?tab=readme-ov-file#features">なし</a> </span><span class="parallel-en" lang="en"><a href="https://github.com/hibiken/asynq?tab=readme-ov-file#features"> None </a></span><br/><span lang="zh-CN"><a href="https://github.com/hibiken/asynq?tab=readme-ov-file#features">不会</a></span></td> </tr> </tbody> </table>

## 小结

<p><span class="jp-original" lang="ja">まとめ</span><span class="parallel-en" lang="en">Summary</span></p>

<div class="bilingual-unit"><section class="jp-original" lang="ja"><p>RedisのQueueをナイーブに用いた実装はWorkerのクラッシュ時にデータロストの危険性があります。<br/>
特にデータロストが許容できない用途でのQueueの利用の際には、アーキテクチャレベルでWorkerクラッシュ時の再配信の仕組みを検討するようにしましょう。<br/>
また、マネージドサービスを用いない場合は、ライブラリの実装やドキュメント上のトレードオフを確認し、要件にマッチするか確認の上検討しましょう。<br/>
<br/>
このような<strong>ノード障害やSIGKILLによるクラッシュは今回のようなQueueに限らず、高い信頼性が求められるアプリケーションでは常に想定の上で設計を行いましょう</strong>。<br/>
特にマイクロサービスなどの分散システムでは様々なサービス間の通信を非同期で行い、<strong>単一のトランザクションで制御不可能な事が多いです</strong>。<br/>
アプリケーションに求められる信頼性とそれを実現するアーキテクチャ、そしてそれらのトレードオフを探りつつ、最適なバランスを求めていきましょう。<br/>
<br/></p></section><div class="parallel-en" lang="en"><p>Implementations that use Redis Queue naively are at risk of data loss when the worker crashes.<br/> Especially when using Queue for applications where data loss cannot be tolerated, consider the redistribution mechanism in the event of a worker crash at the architectural level.<br/> Also, if you do not use a managed service, check the library implementation and trade-offs in the documentation, and make sure it matches your requirements before considering it.<br/>
<br/> Like this<strong>Crashes due to node failures or SIGKILLs are not limited to queues like this one, but applications that require high reliability should always be designed with this assumption in mind.</strong>。<br/> In particular, in distributed systems such as microservices, communication between various services is performed asynchronously,<strong>Often uncontrollable in a single transaction</strong>。<br/> Let&#x27;s explore the reliability required for an application, the architecture that achieves it, and the trade-offs between them to find the optimal balance.<br/>
<br/></p></div><div lang="zh-CN"><p>当工作线程崩溃时，单纯使用 Redis 队列的实现存在数据丢失的风险。<br/> 尤其是在不能容忍数据丢失的应用中使用Queue时，要从架构层面考虑worker崩溃时的重新分配机制。<br/> 此外，如果您不使用托管服务，请检查文档中的库实现和权衡，并确保它符合您的要求，然后再考虑。<br/>
<br/> 像这样<strong>由于节点故障或 SIGKILL 导致的崩溃并不限于像这样的队列，但需要高可靠性的应用程序在设计时应始终牢记这一假设。</strong>。<br/> 特别是在微服务等分布式系统中，各个服务之间的通信是异步进行的，<strong>单笔事务往往不可控</strong>。<br/> 让我们探讨应用程序所需的可靠性、实现可靠性的架构以及它们之间的权衡以找到最佳平衡。<br/>
<br/></p></div></div>

### 加入我们

<p><span class="jp-original" lang="ja">仲間を募集しています</span><span class="parallel-en" lang="en">We are looking for friends</span></p>

<div class="bilingual-unit"><section class="jp-original" lang="ja"><p>株式会社hacomonoでは一緒に働く仲間を募集しています。<br/>
私たちは、技術の仕組みとそれが必要になる背景を深く理解し、そのトレードオフを見極めながら、ビジネスニーズに合わせた適切な実装ができるエンジニアを探しています。<br/>
hacomonoではまさにマイクロサービス化に向けて、高い可用性を備えたアーキテクチャの設計や高い信頼性を維持できる形で運用できるシステムの設計、そして実装できるエンジニアを探しています。<br/>
<br/>
</p></section><div class="parallel-en" lang="en"><p>Hacomono Co., Ltd. is looking for people to work with us.<br/> We are looking for engineers who have a deep understanding of how technology works and the context in which it is needed, and who can assess the trade-offs and implement the appropriate implementation to meet business needs.<br/> At hacomono, we are looking for engineers who can design and implement architectures with high availability, systems that can be operated in a manner that maintains high reliability, and the transition to microservices.<br/>
<br/>
</p></div><div lang="zh-CN"><p>Hacomono Co., Ltd. 正在寻找与我们合作的人才。<br/> 我们正在寻找对技术如何工作以及需要技术的背景有深入了解的工程师，他们可以评估权衡并实施适当的实施来满足业务需求。<br/> 在 hacomono，我们正在寻找能够设计和实现高可用性架构、能够以保持高可靠性的方式运行的系统以及向微服务过渡的工程师。<br/>
<br/>
</p></div></div>

<p><a href="https://open.talentio.com/r/1/c/hacomono/embed/pages/104999">株式会社hacomono | プラットフォーム_アーキテクト</a></p>

<p>
<br/>
<br/></p>

<hr/>

### 相关文章

<p><span class="jp-original" lang="ja">💁 関連記事</span><span class="parallel-en" lang="en">💁 Related articles</span></p>

<p><a href="https://techblog.hacomono.jp/entry/2024/12/18/000000">分散システムにおける一貫した時刻の取り扱いの課題と解決策 - Spanner TiDB CockroachDBに学ぶ - hacomono TECH BLOG</a></p>

<p><a href="https://techblog.hacomono.jp/entry/2025/03/25/110000">Terramateで始めるIaCオーケストレーション - hacomono TECH BLOG</a></p>

<p><a href="https://techblog.hacomono.jp/entry/2024/12/02/000000">hacomonoでのfeature flag導入/検討 - hacomono TECH BLOG</a></p>

<hr/>
