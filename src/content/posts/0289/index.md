---
author: "bootjp（上田義明）"
pubDatetime: 2026-12-10T06:13:39+00:00
timezone: "UTC"
title: "会出错与不会出错的两阶段提交：与 Spanner、TiDB 的 2PC 有何不同？"
contentType: "repost"
area: "distributed-systems"
lang: "zh-CN"
draft: false
featured: false
tags: ["转载", "bootjp", "分布式系统", "数据库"]
description: "沿着准备、提交、决策记录和故障恢复检查 2PC 的安全条件。"
bilingual: true
---

<aside class="source-note">

- bootjp（上田義明） · [壊れる2 Phase Commitと壊れない2 Phase Commit / SpannerやTiDBの2PCとの違い](https://bootjp.me/2026/12/09/broken-and-safe-2pc) · 2026-12-09

</aside>

<link rel="stylesheet" href="/reposts/bootjp-editions.css" />

<fieldset class="bootjp-editions"><legend>对照语言</legend><label><input id="bootjp-en" type="radio" name="bootjp-reading" checked /> English＋中文</label> <label><input id="bootjp-ja" type="radio" name="bootjp-reading" /> 日本語＋中文</label></fieldset>

<div class="bilingual-unit"><section class="jp-original" lang="ja"><p>この記事は<a href="https://qiita.com/advent-calendar/2026/hacomono">hacomono Advent Calendar 2026</a>の9日目の記事です。</p></section><div class="parallel-en" lang="en"><p>This article is the 9th day article of <a href="https://qiita.com/advent-calendar/2026/hacomono"> hacomono Advent Calendar 2026 </a>.</p></div><div lang="zh-CN"><p>本文是 <a href="https://qiita.com/advent-calendar/2026/hacomono"> hacomono 降临节日历 2026 </a> 的第 9 天文章。</p></div></div>

<div class="bilingual-unit"><section class="jp-original" lang="ja"><p>hacomonoの基盤本部の <a href="https://x.com/bootjp">@bootjp</a> です。<br/>
今年は次の2つのイベントで、クラウドネイティブなデータベースがどのように制約を克服してきたのかをお話ししました。</p></section><div class="parallel-en" lang="en"><p>This is <a href="https://x.com/bootjp"> @bootjp </a> from hacomono&#x27;s infrastructure headquarters. <br/> At the following two events this year, we talked about how cloud-native databases have overcome limitations.</p></div><div lang="zh-CN"><p>我在 hacomono 基础设施部门工作，我是 <a href="https://x.com/bootjp"> @bootjp </a>。 <br/> 在今年的以下两个活动中，我们讨论了云原生数据库如何克服限制。</p></div></div>

<ul>

<li>

<div class="bilingual-unit"><section class="jp-original" lang="ja"><p><a href="https://kaigi.cloudnativedays.jp/sessions/2859/">クラウドネイティブ会議</a>

</p></section><div class="parallel-en" lang="en"><p><a href="https://kaigi.cloudnativedays.jp/sessions/2859/">Cloud Native Kaigi</a>

</p></div><div lang="zh-CN"><p><a href="https://kaigi.cloudnativedays.jp/sessions/2859/">云原生会议</a>

</p></div></div>

<ul>

<li>

<div class="bilingual-unit"><section class="jp-original" lang="ja"><p>資料: <a href="https://speakerdeck.com/hacomono/how-cloud-native-databases-overcame-their-constraints">クラウドネイティブDBはいかにして制約を克服したか？</a></p></section><div class="parallel-en" lang="en"><p>Source: <a href="https://speakerdeck.com/hacomono/how-cloud-native-databases-overcame-their-constraints"> How did cloud-native DB overcome its limitations? </a></p></div><div lang="zh-CN"><p>来源：<a href="https://speakerdeck.com/hacomono/how-cloud-native-databases-overcame-their-constraints"> 云原生数据库如何克服系统约束？ </a></p></div></div>

</li>

</ul>

</li>

<li>

<div class="bilingual-unit"><section class="jp-original" lang="ja"><p><a href="https://www.db-tech-showcase.com/2026/schedule/">db tech showcase</a>（2026.11.6 (金) 15:30 - 15:55 / Room C）

</p></section><div class="parallel-en" lang="en"><p><a href="https://www.db-tech-showcase.com/2026/schedule/">db tech showcase</a>(2026.11.6 (Fri) 15:30 - 15:55 / Room C) </p></div><div lang="zh-CN"><p><a href="https://www.db-tech-showcase.com/2026/schedule/">db tech showcase</a>(2026年11月6日(周五) 15:30 - 15:55 / C室) </p></div></div>

<ul>

<li>

<div class="bilingual-unit"><section class="jp-original" lang="ja"><p>資料: <a href="https://speakerdeck.com/hacomono/how-cloud-native-databases-overcame-their-constraints-ver-tbts2026">クラウドネイティブDBはいかにして制約を克服したか？_ver_tbts2026</a></p></section><div class="parallel-en" lang="en"><p>Source: <a href="https://speakerdeck.com/hacomono/how-cloud-native-databases-overcame-their-constraints-ver-tbts2026"> How did cloud-native DB overcome its limitations? _ver_tbts2026 </a></p></div><div lang="zh-CN"><p>来源：<a href="https://speakerdeck.com/hacomono/how-cloud-native-databases-overcame-their-constraints-ver-tbts2026"> 云原生数据库如何克服系统约束？ _ver_tbts2026 </a></p></div></div>

</li>

</ul>

</li>

</ul>

<div class="bilingual-unit"><section class="jp-original" lang="ja"><p>分散システム、なかでも分散データベースや分散ストレージが大好きで、これまでにこんな記事を書いてきました。</p></section><div class="parallel-en" lang="en"><p>I love distributed systems, especially distributed databases and distributed storage, and have written articles like this so far.</p></div><div lang="zh-CN"><p>我喜欢分布式系统，尤其是分布式数据库和分布式存储，到目前为止也写过这样的文章。</p></div></div>

<p><a href="https://techblog.hacomono.jp/entry/2024/12/18/000000">分散システムにおける一貫した時刻の取り扱いの課題と解決策 - Spanner TiDB CockroachDBに学ぶ - hacomono TECH BLOG</a></p>

<p><cite><a href="https://techblog.hacomono.jp/entry/2024/12/18/000000">techblog.hacomono.jp</a></cite></p>

<p><a href="https://techblog.hacomono.jp/entry/2025/12/12/000000">クラウドネイティブなデータベースはなぜコンピュートとストレージを分離するのか - hacomono TECH BLOG</a></p>

<p><cite><a href="https://techblog.hacomono.jp/entry/2025/12/12/000000">techblog.hacomono.jp</a></cite></p>

<div class="bilingual-unit"><section class="jp-original" lang="ja"><p>同人誌『Goで作って理解するRaftベースRedis互換KVS』も書いています。<br/>
興味のある方はぜひ手に取ってみてください。<br/>
</p></section><div class="parallel-en" lang="en"><p>I also write the doujinshi ``Create and understand Raft-based Redis-compatible KVS with Go&#x27;&#x27;.<br/> If you are interested, please pick it up.<br/>
</p></div><div lang="zh-CN"><p>我还写了同人志《用 Go 创建和理解基于 Raft 的 Redis 兼容 KVS》。<br/> 如果您有兴趣，请收藏。<br/>
</p></div></div>

<p><a href="https://techbookfest.org/product/nvCYxrw1szsgJThN9HQTyd?productVariantID=wC0ZbcNHCPwUpPyk3TmTUX">Go言語で作って理解する Raftベース Redis互換KVS：ぶーとにゃんしすてむず</a></p>

<p><cite><a href="https://techbookfest.org/product/nvCYxrw1szsgJThN9HQTyd?productVariantID=wC0ZbcNHCPwUpPyk3TmTUX">techbookfest.org</a></cite></p>

## 引言

<p><span class="jp-original" lang="ja">はじめに</span><span class="parallel-en" lang="en">Introduction</span></p>

<div class="bilingual-unit"><section class="jp-original" lang="ja"><p>私はこれまで、2PCについて登壇の中で「2PCでは死ぬ」「Paxos / Raftが解決」と説明してきました。<br/>
しかし、Spanner、TiDB、CockroachDB、ScalarDBといったデータベースは、いずれも複数のシャードやデータベースにまたがるトランザクションで、2PCまたはその変種を使っています。<br/>
死ぬはずのプロトコルが、強い一貫性をうたうデータベースの中核で動いているのはなぜでしょうか？</p></section><div class="parallel-en" lang="en"><p>Up until now, I have explained 2PC in my presentations as ``2PC will kill you&#x27;&#x27; and ``Paxos/Raft is the solution.&#x27;&#x27;<br/> However, databases such as Spanner, TiDB, CockroachDB, and ScalarDB all use 2PC or a variant thereof for transactions that span multiple shards or databases.<br/> Why is a protocol that should be dead running at the core of a database that claims to be highly consistent?</p></div><div lang="zh-CN"><p>到目前为止，我在演讲中将 2PC 解释为“2PC 会出错”和“Paxos/Raft 是解决方案”。<br/> 然而，Spanner、TiDB、CockroachDB 和 ScalarDB 等数据库都使用 2PC 或其变体来处理跨多个分片或数据库的事务。<br/> 为什么一个本该死的协议却运行在一个号称高度一致的数据库核心？</p></div></div>

<div class="bilingual-unit"><section class="jp-original" lang="ja"><p>まず、障害時に参加者の結果が食い違う実装を例に、その原因を考えます。<br/>
そのうえで、SpannerやTiDBなどのデータベースがどうやって結果を一致させているのかを見ていきます。<br/>
この記事で取り上げるのは、トランザクションの原子性、つまりすべての参加者がcommitするか、すべての参加者がabortするかという性質です。<br/>
分離レベルや外部整合性は対象外です。</p></section><div class="parallel-en" lang="en"><p>First, let&#x27;s consider the causes of this using an example of an implementation in which participants&#x27; results differ when a failure occurs.<br/> We&#x27;ll then look at how databases like Spanner and TiDB match their results.<br/> This article focuses on the atomic nature of transactions, that is, either all participants commit or all participants abort.<br/> It does not cover isolation levels or external consistency.</p></div><div lang="zh-CN"><p>首先，让我们使用一个实现示例来考虑造成这种情况的原因，在该示例中，当发生故障时，参与者的结果会有所不同。<br/> 然后我们将看看 Spanner 和 TiDB 等数据库如何匹配它们的结果。<br/> 本文重点讨论事务的原子性，即要么所有参与者都提交，要么所有参与者中止。<br/> 它不涵盖隔离级别或外部一致性。</p></div></div>

## 术语

<p><span class="jp-original" lang="ja">用語</span><span class="parallel-en" lang="en">term</span></p>

<div class="bilingual-unit"><section class="jp-original" lang="ja"><p>この記事では次の意味で用語を使います。</p></section><div class="parallel-en" lang="en"><p>This article uses terms with the following meanings:</p></div><div lang="zh-CN"><p>本文使用的术语具有以下含义：</p></div></div>

<table> <thead> <tr> <th><span class="jp-original" lang="ja"> 用語 </span><span class="parallel-en" lang="en"> term </span><br/><span lang="zh-CN">术语</span></th> <th><span class="jp-original" lang="ja"> 意味 </span><span class="parallel-en" lang="en"> meaning </span><br/><span lang="zh-CN">含义</span></th> </tr> </thead> <tbody> <tr> <td><span class="jp-original" lang="ja"> Coordinator </span><span class="parallel-en" lang="en"> Coordinator </span><br/><span lang="zh-CN">Coordinator</span></td> <td><span class="jp-original" lang="ja"> 2PCでトランザクションの結果（commit / abort）を決める役割 </span><span class="parallel-en" lang="en"> Role of determining transaction outcome (commit/abort) in 2PC </span><br/><span lang="zh-CN">在两阶段提交中决定事务最终提交还是中止的角色。</span></td> </tr> <tr> <td><span class="jp-original" lang="ja"> Worker </span><span class="parallel-en" lang="en"> Worker </span><br/><span lang="zh-CN">Worker</span></td> <td><span class="jp-original" lang="ja"> 2PCの参加者。Coordinatorの指示に従ってcommit / abortを行う。この記事では、Workerをまとめて指すときに「参加者」とも呼ぶ </span><span class="parallel-en" lang="en"> 2PC participants. Commit/abort according to the Coordinator's instructions. In this article, workers are also referred to as "participants" when referring to them collectively. </span><br/><span lang="zh-CN">2PC 的参与者，按照协调者的指示提交或中止。本文也用“参与者”统称这些 Worker。</span></td> </tr> <tr> <td><span class="jp-original" lang="ja"> XA </span><span class="parallel-en" lang="en"> XA </span><br/><span lang="zh-CN">XA</span></td> <td><span class="jp-original" lang="ja"> 複数のデータベースを2PCで束ねるための標準仕様。アプリケーションサーバーなどで動くトランザクションマネージャー（TM）がCoordinator、各データベースがWorkerになる </span><span class="parallel-en" lang="en"> A standard for coordinating multiple databases with two-phase commit. The transaction manager (TM), for example on an application server, acts as coordinator, and the databases participate as workers. </span><br/><span lang="zh-CN">使用 2PC 协调多个数据库的标准规范。运行在应用服务器等处的事务管理器（TM）充当协调者，各数据库充当参与者。</span></td> </tr> <tr> <td><span class="jp-original" lang="ja"> prepare </span><span class="parallel-en" lang="en"> prepare </span><br/><span lang="zh-CN">prepare</span></td> <td><span class="jp-original" lang="ja"> Workerがcommitできる状態を整え、その状態を永続化してからCoordinatorに完了を知らせるフェーズ。この記事では、このフェーズを終えた状態を「prepareした状態」と呼び、「prepare済み」とも書く </span><span class="parallel-en" lang="en"> A phase in which the Worker prepares a state in which it can commit, makes that state permanent, and then notifies the Coordinator of completion. In this article, the state after this phase is called the "prepare state", and is also written as "prepare completed". </span><br/><span lang="zh-CN">准备阶段。参与者先确保事务具备提交条件，把这个状态持久化，然后通知协调者。本文称此时的状态为“已准备”。</span></td> </tr> <tr> <td><span class="jp-original" lang="ja"> 決定 </span><span class="parallel-en" lang="en"> decision </span><br/><span lang="zh-CN">决策</span></td> <td><span class="jp-original" lang="ja"> トランザクションについて確定した結果。commitかabortのいずれか </span><span class="parallel-en" lang="en"> The final result of a transaction. Either commit or abort </span><br/><span lang="zh-CN">事务已确定的结果，取值为提交或中止。</span></td> </tr> <tr> <td><span class="jp-original" lang="ja"> 決定レコード </span><span class="parallel-en" lang="en"> decision record </span><br/><span lang="zh-CN">决策记录</span></td> <td><span class="jp-original" lang="ja"> 決定を記録したレコード（ScalarDBのCoordinatorテーブルの行など） </span><span class="parallel-en" lang="en"> A record that records the decision (such as a row in the Coordinator table in ScalarDB) </span><br/><span lang="zh-CN">保存决策的记录，例如 ScalarDB 协调者表中的一行。</span></td> </tr> <tr> <td><span class="jp-original" lang="ja"> 回復側 </span><span class="parallel-en" lang="en"> recovery side </span><br/><span lang="zh-CN">恢复方</span></td> <td><span class="jp-original" lang="ja"> 元のCoordinatorが応答しないときに、決定を確かめたり、決定の書き込みを試みたりするプロセス（交代後のCoordinator、lock resolver（残ったロックを片付ける処理）、未確定のレコードを読んだトランザクションなど） </span><span class="parallel-en" lang="en"> Processes that verify decisions or attempt to write decisions when the original Coordinator is unresponsive (such as a replacement Coordinator, a lock resolver, or a transaction that reads an indoubt record) </span><br/><span lang="zh-CN">原协调者没有响应时，核实决策或尝试写入决策的进程。例如接替它的协调者、清理遗留锁的 lock resolver，或读到未决记录的事务。</span></td> </tr> <tr> <td><span class="jp-original" lang="ja"> 壊れる </span><span class="parallel-en" lang="en"> break </span><br/><span lang="zh-CN">破坏安全性</span></td> <td><span class="jp-original" lang="ja"> あるWorkerはcommit、別のWorkerはabortという食い違いが起きること </span><span class="parallel-en" lang="en"> Discrepancies occur where one Worker commits and another Worker aborts. </span><br/><span lang="zh-CN">某个参与者提交，另一个参与者却中止，同一事务出现相互矛盾的结果。</span></td> </tr> <tr> <td><span class="jp-original" lang="ja"> 止まる </span><span class="parallel-en" lang="en"> stop </span><br/><span lang="zh-CN">阻塞</span></td> <td><span class="jp-original" lang="ja"> 参加者間で結果は食い違っていなくても、あるWorkerが結果を確かめられず、処理を進められなくなること </span><span class="parallel-en" lang="en"> Even if there are no discrepancies in the results between participants, a worker cannot confirm the results and cannot proceed with the process. </span><br/><span lang="zh-CN">参与者之间的结果没有冲突，但有参与者无法确定结果，因而无法继续处理。</span></td> </tr> <tr> <td><span class="jp-original" lang="ja"> 線形化可能 </span><span class="parallel-en" lang="en"> linearizable </span><br/><span lang="zh-CN">可线性化</span></td> <td><span id="fnref:1"></span><span class="jp-original" lang="ja"> 各操作が、呼び出しから応答までの間のある一時点で実行されたように見えること<sup><a href="#fn:1">1</a></sup>。そのため、完了した書き込みは以後の読み取りに必ず反映される。条件付き書き込みが線形化可能なら、同じ決定レコードに対して「まだなければ作成する」という操作を同時に実行しても、作成に成功するのは一方だけになる </span><span class="parallel-en" lang="en"><sup><a href="#fn:1">1</a></sup> Each operation appears to have been performed at some point between the call and the response. Therefore, completed writes are always reflected in subsequent reads. If conditional writes are linearizable, even if you simultaneously perform "create if not already" operations on the same decision record, only one will be successfully created.</span><br/><span lang="zh-CN">每项操作看起来都在调用与返回之间的某一瞬间发生。<sup><a href="#fn:1">1</a></sup> 因此，已完成的写入一定会体现在后续读取中。如果条件写入可线性化，两个进程即使同时尝试“记录不存在时创建”，也只有一方能成功创建同一条决策记录。</span></td> </tr> <tr> <td><span class="jp-original" lang="ja"> commit / abort </span><span class="parallel-en" lang="en"> commit / abort </span><br/><span lang="zh-CN">commit / abort</span></td> <td><span class="jp-original" lang="ja"> メッセージや操作の名前として使う。トランザクションの状態は「コミット済み」「abort済み」と書く。TiKVやXAなど、その系の用語でrollbackと呼ぶ場合は「ロールバック」と書く </span><span class="parallel-en" lang="en"> Use as the name of a message or operation. The transaction status is written as ``committed'' or ``aborted.'' When using TiKV, XA, or similar terminology, it is written as "rollback." </span><br/><span lang="zh-CN">用作消息或操作名。事务状态用“已提交”或“已中止”表示。在 TiKV、XA 等系统沿用 rollback 一词的地方，本文也使用 rollback。</span></td> </tr> <tr> <td><span class="jp-original" lang="ja"> 安定ストレージ </span><span class="parallel-en" lang="en"> stable storage </span><br/><span lang="zh-CN">稳定存储</span></td> <td><span id="fnref:2"></span><span class="jp-original" lang="ja"> プロセスのクラッシュや、想定した範囲のディスクのエラー（一時的な読み取りエラー、書き込みの失敗、一部のページの劣化など）が起きても、内容が保たれる記憶領域<sup><a href="#fn:2">2</a></sup>。想定を超える障害（ディスクがまとめて壊れる、ノードを失うなど）は前提の外にある </span><span class="parallel-en" lang="en"><sup><a href="#fn:2">2</a></sup> storage that retains its contents despite process crashes and a range of expected disk errors (such as temporary read errors, write failures, and some page degradation). Unexpected failures (disks failing all at once, loss of nodes, etc.) are outside the scope of the assumption.</span><br/><span lang="zh-CN">在进程崩溃或发生假定范围内的磁盘错误（临时读取错误、写失败、部分页面损坏等）时仍能保留内容的存储。<sup><a href="#fn:2">2</a></sup> 多块磁盘一同损坏或丢失节点等情况超出了这里的故障假设。</span></td> </tr> </tbody> </table>

## 为什么有人说用 2PC 会出事？

<p><span class="jp-original" lang="ja">2PCはなぜ「死ぬ」と言われるのか</span><span class="parallel-en" lang="en">Why is 2PC said to be &quot;dead&quot;?</span></p>

### 2PC 必须遵守的两条契约

<p><span class="jp-original" lang="ja">2PCが守るべき2つの契約</span><span class="parallel-en" lang="en">Two contracts that 2PC must abide by</span></p>

<div class="bilingual-unit"><section class="jp-original" lang="ja"><p>2PCは、以下の2つの契約が守られることで成り立っています。</p></section><div class="parallel-en" lang="en"><p>2PC is based on the following two contracts being honored.</p></div><div lang="zh-CN"><p>2PC 基于以下两个正在履行的契约。</p></div></div>

<ol>

<li>

<span id="fnref:3"></span><div class="bilingual-unit"><section class="jp-original" lang="ja"><p><strong>Workerの契約</strong>：prepareの完了を知らせたら、Coordinatorの決定を知るまで、障害が起きてもcommitとabortのどちらもできる状態を保ち、自分では決めない<sup><a href="#fn:3">3</a></sup>。</p></section><div class="parallel-en" lang="en"><p><strong>The participant’s contract</strong>:Once you are notified of the completion of prepare, you will remain in a state where you can commit or abort even if a failure occurs, and you will not make the decision yourself until you know the Coordinator&#x27;s decision.<sup><a href="#fn:3">3</a></sup>。</p></div><div lang="zh-CN"><p><strong>参与者（Worker）的契约</strong>：一旦通知你prepare完成，即使发生失败，你也将保持在可以提交或中止的状态，并且在你知道Coordinator的决定之前，你不会自己做出决定。<sup><a href="#fn:3">3</a></sup>。</p></div></div>

</li>

<li>

<div class="bilingual-unit"><section class="jp-original" lang="ja"><p><strong>Coordinatorの契約</strong>：決定は一度だけ確定し、その後は誰がいつ読んでも同じ結果が得られる（決定レコードを削除する方式では、すべてのWorkerが決定を反映するまで）。</p></section><div class="parallel-en" lang="en"><p><strong>Coordinator contract</strong>: The decision is confirmed only once, and after that, the same result is obtained no matter who reads it at any time (in the method of deleting the decision record, until all Workers reflect the decision).</p></div><div lang="zh-CN"><p><strong>协调者（Coordinator）的契约</strong>：该决定只被确认一次，之后无论谁在任何时候读取都得到相同的结果（以删除决定记录的方式，直到所有Worker反映该决定为止）。</p></div></div>

</li>

</ol>

<div class="bilingual-unit"><section class="jp-original" lang="ja"><p>以降で紹介する「壊れる2PC」は、すべてこのどちらかの契約を破っています。</p></section><div class="parallel-en" lang="en"><p>The &quot;broken 2PCs&quot; introduced below all break one of these contracts.</p></div><div lang="zh-CN"><p>下面介绍的“破损2PC”都破坏了其中一项契约。</p></div></div>

### 被判定为停机的协调者仍在运行

<p><span class="jp-original" lang="ja">停止したと見なしたCoordinatorが動き続けていたケース</span><span class="parallel-en" lang="en">A case where the Coordinator, which was considered to have stopped, continued to operate.</span></p>

<div class="bilingual-unit"><section class="jp-original" lang="ja"><p>登壇でも引用したkumagiさんのスライド「分散システムについて語らせてくれ」をもとに、Coordinatorが交代する場面を図にしました。</p></section><div class="parallel-en" lang="en"><p>I drew a diagram of a scene in which the Coordinator is replaced, based on Mr. Kumagi&#x27;s slide ``Let me talk about distributed systems,&#x27;&#x27; which I quoted in the presentation.</p></div><div lang="zh-CN"><p>我根据我在演示中引用的熊木先生的幻灯片“让我谈谈分布式系统”，画了一个协调者被替换的场景图。</p></div></div>

<figure><a href="/reposts/0289/diagram-01.svg"><img loading="lazy" src="/reposts/0289/diagram-01.svg" alt="图 1" /></a><figcaption><a href="/reposts/0289/diagram-01.mmd">Mermaid</a></figcaption></figure>

<details><summary>图中文字对照</summary><ul><li><span class="jp-original" lang="ja">(交代後)</span><span class="parallel-en" lang="en">(after change)</span><br/><span lang="zh-CN">（变更后）</span></li><li><span class="jp-original" lang="ja">(元)</span><span class="parallel-en" lang="en">(yuan)</span><br/><span lang="zh-CN">（元）</span></li><li><span class="jp-original" lang="ja">一時停止</span><span class="parallel-en" lang="en">pause</span><br/><span lang="zh-CN">暂停</span></li><li><span class="jp-original" lang="ja">(GCやネットワーク分断など)</span><span class="parallel-en" lang="en">(GC, network partition, etc.)</span><br/><span lang="zh-CN">（GC、网络分区等）</span></li><li><span class="jp-original" lang="ja">タイムアウトにより</span><span class="parallel-en" lang="en">due to timeout</span><br/><span lang="zh-CN">由于超时</span></li><li><span class="jp-original" lang="ja">元Coordinatorを</span><span class="parallel-en" lang="en">Former Coordinator</span><br/><span lang="zh-CN">前协调者</span></li><li><span class="jp-original" lang="ja">停止したと見なして交代 🟥</span><span class="parallel-en" lang="en">Assuming it has stopped and being replaced 🟥</span><br/><span lang="zh-CN">假设它已经停止并被替换🟥</span></li><li><span class="jp-original" lang="ja">復帰。Coordinatorとして</span><span class="parallel-en" lang="en">Return. As a Coordinator</span><br/><span lang="zh-CN">返回。作为协调者</span></li><li><span class="jp-original" lang="ja">処理を続ける</span><span class="parallel-en" lang="en">continue processing</span><br/><span lang="zh-CN">继续处理</span></li><li><span class="jp-original" lang="ja">すでにcommittedのため</span><span class="parallel-en" lang="en">Because already committed</span><br/><span lang="zh-CN">因为已经提交了</span></li><li><span class="jp-original" lang="ja">abortできない</span><span class="parallel-en" lang="en">cannot abort</span><br/><span lang="zh-CN">无法中止</span></li><li><span class="jp-original" lang="ja">結果 → Worker Aはcommitted、</span><span class="parallel-en" lang="en">Result → Worker A is committed,</span><br/><span lang="zh-CN">结果 → 参与者 A 已提交，</span></li><li><span class="jp-original" lang="ja">Worker Bはaborted</span><span class="parallel-en" lang="en">Worker B is aborted</span><br/><span lang="zh-CN">工作进程 B 已中止</span></li><li><span class="jp-original" lang="ja">abort (遅れて到着)</span><span class="parallel-en" lang="en">abort (arrived late)</span><br/><span lang="zh-CN">中止（迟到）</span></li><li><span class="jp-original" lang="ja">停止したと見なしたCoordinatorが動き続けていたケース</span><span class="parallel-en" lang="en">A case where the Coordinator, which was considered to have stopped, continued to operate.</span><br/><span lang="zh-CN">被认为已停止的协调者继续运行的情况。</span></li></ul></details>

<div class="bilingual-unit"><section class="jp-original" lang="ja"><p>図の（5）で交代後のCoordinatorがabortを送り、（6）で復帰した元のCoordinatorがcommitを送ると、結果が食い違います。<br/>
交代後のCoordinatorがWorker Aにもabortを送りますが、（7）で届いたときには、Worker Aはすでにcommitを終えています。<br/>
2つのCoordinatorが異なる決定を送ったため、「決定は一度だけ確定する」という契約が破られました。</p></section><div class="parallel-en" lang="en"><p>If the replaced Coordinator sends an abort in (5) in the diagram, and the original Coordinator that returned in (6) sends a commit, the results will be different.<br/> The replaced Coordinator also sends an abort to Worker A, but by the time it arrives at (7), Worker A has already committed.<br/> The &quot;decision is finalized only once&quot; contract was broken because the two Coordinators sent different decisions.</p></div><div lang="zh-CN"><p>如果被替换的Coordinator在图中的(5)中发送了abort，而在(6)中返回的原始Coordinator发送了commit，那么结果将会不同。<br/> 被替换的 Coordinator 也向 Worker A 发送 abort，但是当它到达 (7) 时，Worker A 已经提交了。<br/> 由于两位协调者发送了不同的决定，“决定仅最终确定一次”契约被破坏。</p></div></div>

### 为什么无法准确判定协调者已停机？

<p><span class="jp-original" lang="ja">Coordinatorの停止を正しく判定できないのはなぜか</span><span class="parallel-en" lang="en">Why is it not possible to correctly determine whether the Coordinator has stopped?</span></p>

<span id="fnref:4"></span><div class="bilingual-unit"><section class="jp-original" lang="ja"><p>「Coordinatorが停止したかどうかを正しく判定すればよいのでは」と思われるかもしれません。<br/>
<strong>非同期システム</strong>（通信や処理にかかる時間に上限がない環境）では、他のプロセスから応答がないとき、そのプロセスが停止したのか、単に遅れているのかを区別できません<sup><a href="#fn:4">4</a></sup>。<br/>
タイムアウトで分かるのは、一定時間応答がなかったという事実だけです。<br/>
Fischer、Lynch、Patersonの論文は、この性質を前提に、1つのプロセスが停止しうるだけで、必ず終了する決定的な合意アルゴリズムは作れないことを示しました。<br/>
この論文は3人の頭文字から<strong>FLP</strong>と呼ばれます。</p></section><div class="parallel-en" lang="en"><p>You may be thinking, &quot;Isn&#x27;t it enough to correctly determine whether the Coordinator has stopped?&quot; <br/> <strong> In an asynchronous system </strong> (an environment where there is no upper limit on the amount of time communication or processing takes), when there is no response from other processes, it is not possible to tell whether a process has stopped or is simply delayed <sup><a href="#fn:4">4</a></sup> . <br/> The only thing a timeout tells you is that there was no response for a certain amount of time. <br/> The paper by Fischer, Lynch, and Paterson showed that based on this property, it is not possible to create a definitive consensus algorithm that will always terminate even if only one process can stop. <br/> This paper is called <strong> FLP </strong> after the initials of the three authors.</p></div><div lang="zh-CN"><p>你可能会想，“正确判断Coordinator是否已经停止还不够吗？” <br/> <strong> 在异步系统 </strong>（通信或处理时间没有上限的环境）中，当没有其他进程的响应时，无法判断进程是否已停止或只是延迟 <sup><a href="#fn:4">4</a></sup> 。 <br/> 超时唯一告诉您的是在一定时间内没有响应。 <br/> Fischer、Lynch 和 Paterson 的论文表明，基于这一性质，不可能创建一种最终的共识算法，即使只有一个进程可以停止，该算法也将始终终止。 <br/> 这篇论文以三位作者名字的首字母命名为<strong> FLP </strong>。</p></div></div>

<div class="bilingual-unit"><section class="jp-original" lang="ja"><p>障害の種類によって、失われるものも異なります。<br/>
故障のモデルでは、再起動して戻ってくるがメモリの内容を失うプロセスを<strong>Crash-Recovery</strong>、二度と戻らないプロセスを<strong>Crash-Stop</strong>として扱います。</p></section><div class="parallel-en" lang="en"><p>What you lose depends on the type of disability. In the <br/> failure model, processes that restart and return but lose their memory contents are treated as <strong> Crash-Recovery </strong>, and processes that never return are treated as <strong> Crash-Stop </strong>.</p></div><div lang="zh-CN"><p>您失去的东西取决于故障的类型。在 <br/> 故障模型中，重新启动并返回但丢失内存内容的进程被视为 <strong> 崩溃恢复 </strong>，而永不返回的进程被视为 <strong> 崩溃停止 </strong>。</p></div></div>

<table> <thead> <tr> <th><span class="jp-original" lang="ja"> 障害 </span><span class="parallel-en" lang="en"> disability </span><br/><span lang="zh-CN">故障</span></th> <th><span class="jp-original" lang="ja"> 具体例 </span><span class="parallel-en" lang="en"> Specific example </span><br/><span lang="zh-CN">示例</span></th> <th><span class="jp-original" lang="ja"> 失われるもの </span><span class="parallel-en" lang="en"> what is lost </span><br/><span lang="zh-CN">会丢失什么</span></th> <th><span class="jp-original" lang="ja"> 故障のモデル </span><span class="parallel-en" lang="en"> model of failure </span><br/><span lang="zh-CN">故障模型</span></th> </tr> </thead> <tbody> <tr> <td><span class="jp-original" lang="ja"> プロセスのクラッシュ </span><span class="parallel-en" lang="en"> process crash </span><br/><span lang="zh-CN">进程崩溃</span></td> <td><span class="jp-original" lang="ja"> SIGKILL（OOM Killerなど）、未捕捉例外 </span><span class="parallel-en" lang="en"> SIGKILL (OOM Killer, etc.), Uncaught Exception </span><br/><span lang="zh-CN">SIGKILL（例如 OOM Killer）、未捕获异常</span></td> <td><span class="jp-original" lang="ja"> メモリ上の状態 </span><span class="parallel-en" lang="en"> state in memory </span><br/><span lang="zh-CN">内存状态</span></td> <td><span class="jp-original" lang="ja"> Crash-Recovery（この記事では、安定ストレージは残るとする） </span><span class="parallel-en" lang="en"> Crash-Recovery (in this article, stable storage will remain) </span><br/><span lang="zh-CN">崩溃恢复（假设稳定存储得以保留）</span></td> </tr> <tr> <td><span class="jp-original" lang="ja"> ノードの喪失 </span><span class="parallel-en" lang="en"> loss of node </span><br/><span lang="zh-CN">节点丢失</span></td> <td><span class="jp-original" lang="ja"> ホスト障害、コンテナの再作成 </span><span class="parallel-en" lang="en"> Host failure, container recreated </span><br/><span lang="zh-CN">宿主机故障、重新创建容器</span></td> <td><span class="jp-original" lang="ja"> ローカルディスクの内容 </span><span class="parallel-en" lang="en"> Local disk contents </span><br/><span lang="zh-CN">本地磁盘的内容</span></td> <td><span class="jp-original" lang="ja"> 戻らなければCrash-Stop。空の状態で戻ると、Crash-Recoveryの前提（安定ストレージが残る）が破れた状態になり、2PCにとって最も危険 </span><span class="parallel-en" lang="en"> Crash-Stop if you don't return. Returning empty leaves the Crash-Recovery premise (stable storage remaining) in a broken state, which is most dangerous for 2PC. </span><br/><span lang="zh-CN">节点永不恢复即为 crash-stop；若以空状态返回，就破坏了 crash-recovery 对稳定存储仍在的假设。这对 2PC 尤其危险。</span></td> </tr> <tr> <td><span class="jp-original" lang="ja"> 分断や一時停止 </span><span class="parallel-en" lang="en"> division or suspension </span><br/><span lang="zh-CN">网络分区或暂停</span></td> <td><span class="jp-original" lang="ja"> ネットワーク分断、長いGC </span><span class="parallel-en" lang="en"> Network partition, long GC </span><br/><span lang="zh-CN">网络分区、长时间 GC</span></td> <td><span class="jp-original" lang="ja"> 何も失われないが、停止したと見なされる </span><span class="parallel-en" lang="en"> Nothing is lost, but it is considered stopped </span><br/><span lang="zh-CN">没有丢数据，但进程可能被判定为已停止</span></td> <td><span class="jp-original" lang="ja"> 故障ではなく遅延 </span><span class="parallel-en" lang="en"> Delays, not failures </span><br/><span lang="zh-CN">表现为延迟</span></td> </tr> </tbody> </table>

<div class="bilingual-unit"><section class="jp-original" lang="ja"><p>2PCがログから回復できるのは、Crash-Recoveryで安定ストレージが残ることを前提にしているからです。<br/>
3つ目は故障ではありませんが、非同期システムでは遅延と故障を区別できないため、故障と見なされてしまいます。</p></section><div class="parallel-en" lang="en"><p>2PC can recover from logs because Crash-Recovery assumes that stable storage remains.<br/> The third is not a failure, but it is considered a failure because an asynchronous system cannot distinguish between a delay and a failure.</p></div><div lang="zh-CN"><p>2PC 可以从日志中恢复，因为崩溃恢复假定仍然存在稳定的存储。<br/> 第三种不是失败，但被认为是失败，因为异步系统无法区分延迟和失败。</p></div></div>

<div class="bilingual-unit"><section class="jp-original" lang="ja"><p>先ほどの図は3つ目のケースです。<br/>
このケースの厄介な点は、元のCoordinatorが状態をすべて保持していても、決定が食い違うことです。</p></section><div class="parallel-en" lang="en"><p>The figure above shows the third case.<br/> The trouble with this case is that even though the original Coordinator retains all the state, the decisions are inconsistent.</p></div><div lang="zh-CN"><p>上图是第三种情况。<br/> 这种情况的问题在于，即使原始协调者保留了所有状态，但决策却不一致。</p></div></div>

<blockquote>

<div class="bilingual-unit"><section class="jp-original" lang="ja"><p>💡Tips: <strong>2PCが止まるのはプロトコルの性質</strong></p></section><div class="parallel-en" lang="en"><p>💡Tips: <strong> 2PC stops due to the nature of the protocol </strong></p></div><div lang="zh-CN"><p>💡提示：<strong> 2PC 由于 </strong> 协议的性质而停止</p></div></div>

<span id="fnref:5"></span><div class="bilingual-unit"><section class="jp-original" lang="ja"><p>Skeenは2PCをブロッキングプロトコル（この記事でいう「止まる」プロトコル）の例として挙げており、稼働中のサイト（Worker）が故障したサイトの回復を待たされ、その間ロックを保持し続けることを指摘しています<sup><a href="#fn:5">5</a></sup>。</p></section><div class="parallel-en" lang="en"><p>Skeen cites 2PC as an example of a blocking protocol (or what this article refers to as a &quot;stopping&quot; protocol), pointing out that working sites (workers) are forced to wait for a failed site to recover, while holding a lock on <sup><a href="#fn:5">5</a></sup>.</p></div><div lang="zh-CN"><p>Skeen 引用 2PC 作为阻塞协议（或本文所说的“停止”协议）的示例，指出工作站点（参与者）被迫等待故障站点恢复，同时锁定 <sup><a href="#fn:5">5</a></sup>。</p></div></div>

<div class="bilingual-unit"><section class="jp-original" lang="ja"><p>つまり「止まる」こと自体は実装の不備ではなく、2PCというプロトコルの性質です。</p></section><div class="parallel-en" lang="en"><p>In other words, &quot;stopping&quot; itself is not a flaw in the implementation, but a property of the 2PC protocol.</p></div><div lang="zh-CN"><p>换句话说，“停止”本身并不是实现上的缺陷，而是 2PC 协议的一个属性。</p></div></div>

<span id="fnref:6"></span><div class="bilingual-unit"><section class="jp-original" lang="ja"><p>さらにFLPの論文によれば、非同期システムではどのコミットプロトコルにも、1つのプロセスの遅延で全体が無期限に待たされる区間があります<sup><a href="#fn:6">6</a></sup>。<br/>
こちらは2PCに限らず、すべてのコミットプロトコルに当てはまる限界です。</p></section><div class="parallel-en" lang="en"><p>Furthermore, according to the FLP paper, in an asynchronous system any commit protocol has a section where one process&#x27;s delay causes the entire process to wait indefinitely <sup><a href="#fn:6">6</a></sup>. <br/> This is a limit that applies to all commit protocols, not just 2PC.</p></div><div lang="zh-CN"><p>此外，根据 FLP 论文，在异步系统中，任何提交协议都有一个部分，其中一个进程的延迟会导致整个进程无限期等待 <sup><a href="#fn:6">6</a></sup>。 <br/> 这是适用于所有提交协议的限制，而不仅仅是 2PC。</p></div></div>

</blockquote>

## 两个协调者的决策为何会冲突？

<p><span class="jp-original" lang="ja">なぜ2つのCoordinatorの決定が食い違うのか</span><span class="parallel-en" lang="en">Why are the decisions of the two Coordinators so different?</span></p>

<div class="bilingual-unit"><section class="jp-original" lang="ja"><p>先ほどの例では、元のCoordinatorがcommitを、交代後のCoordinatorがabortをWorkerに伝えました。<br/>
決定がそれぞれのCoordinatorのメモリにしかなく、どちらも、もう一方が送った決定を読まずにcommitやabortを送れたためです。<br/>
この食い違いは、<strong>両者が同じストレージに「決定がまだなければ書く」という条件で決定を記録し、その結果に従う</strong>ことで防げます。<br/>
条件付き書き込みに線形化可能性が必要になるのは、Coordinatorの交代や回復で、複数のプロセスが同じ決定を書こうとするからです。</p></section><div class="parallel-en" lang="en"><p>In the previous example, the original Coordinator communicated commit and the new Coordinator communicated abort to the worker. <br/> This is because decisions are only in each Coordinator&#x27;s memory, and either could send a commit or abort without reading the decision sent by the other. <br/> This discrepancy can be avoided if <strong> both record their decisions in the same storage with the condition &quot;Write if no decision has been made&quot; and </strong> follow the results. <br/> Linearizability is required for conditional writes because multiple processes attempt to write the same decision during Coordinator replacement and recovery.</p></div><div lang="zh-CN"><p>在前面的示例中，原始 Coordinator 向工作线程传达提交信息，而新 Coordinator 向工作线程传达中止信息。 <br/> 这是因为决策仅在每个协调者的内存中，并且任何一个协调者都可以发送提交或中止，而无需读取另一个协调者发送的决策。 <br/> 如果 <strong> 都将其决策记录在同一存储器中，条件是“如果尚未做出决策则写入”，并且 </strong> 遵循结果，则可以避免这种差异。 <br/> 条件写入需要线性化，因为在协调者替换和恢复期间多个进程尝试写入相同的决策。</p></div></div>

<span id="fnref:7"></span><div class="bilingual-unit"><section class="jp-original" lang="ja"><p>GrayとLamportの論文も、Coordinatorを交代させる方式の難しさを指摘しています。<br/>
2つのプロセスがともに現在のCoordinatorとして動作し、Workerがその両方からメッセージを受け取った場合の扱いは、Bernstein、Hadzilacos、Goodmanの古典的な教科書でも説明されていません<sup><a href="#fn:7">7</a></sup>。<br/>
GrayとLamportは、この状況を防ぐこと自体がコミットプロトコルの実装と同じくらい難しいと述べています。</p></section><div class="parallel-en" lang="en"><p>Gray and Lamport&#x27;s paper also points out the difficulty of replacing the coordinator. <br/> What happens when two processes both act as current Coordinators and a Worker receives messages from both is not explained even in the classic textbook of Bernstein, Hadzilacos, and Goodman <sup><a href="#fn:7">7</a></sup> . <br/> Gray and Lamport note that preventing this situation is itself as difficult as implementing a commit protocol.</p></div><div lang="zh-CN"><p>Gray和Lamport的论文还指出了更换协调者的难度。 <br/> 即使在 Bernstein、Hadzilacos 和 Goodman <sup><a href="#fn:7">7</a></sup> 的经典教科书中也没有解释当两个进程同时充当当前协调者并且 Worker 接收来自两个进程的消息时会发生什么。 <br/> Gray 和 Lamport 指出，防止这种情况本身与实施提交协议一样困难。</p></div></div>

<span id="fnref:8"></span><div class="bilingual-unit"><section class="jp-original" lang="ja"><p>同じ論文は、2PCが止まる理由も決定の置き場所から説明しています。<br/>
2PCが止まる（ブロックする）のは、Coordinatorが故障すると、決定を記録した安定ストレージにアクセスできなくなるからです。<br/>
論文は、決定値だけにPaxosで合意する方式を、Coordinatorの安定ストレージをacceptor（Paxosで値を記録するノード）群の安定ストレージに、1つのCoordinatorを複数のリーダー候補に置き換えたものと位置づけています<sup><a href="#fn:8">8</a></sup>。</p></section><div class="parallel-en" lang="en"><p>The same paper also explains why 2PC stops from where the decision is placed. <br/> 2PC stops (blocks) because when the Coordinator fails, it loses access to stable storage that records its decisions. <br/> The paper positions the method of agreeing only on the decision value using Paxos as replacing the stable storage of the Coordinator with the stable storage of a group of acceptors (nodes that record values ​​with Paxos), and replacing one Coordinator with multiple leader candidates. <sup><a href="#fn:8">8</a></sup></p></div><div lang="zh-CN"><p>同一篇论文还解释了为什么 2PC 从做出决策的地方停止。 <br/> 2PC 停止（阻塞），因为当协调者发生故障时，它会失去对记录其决策的稳定存储的访问权限。 <br/> 论文将使用Paxos仅就决策值达成一致的方法定位为用一组acceptors（用Paxos记录值的节点）的稳定存储来替代Coordinator的稳定存储，并用多个leader候选来替代一个Coordinator。 <sup><a href="#fn:8">8</a></sup></p></div></div>

### 用可线性化存储的条件写入确定提交或中止

<p><span class="jp-original" lang="ja">commit / abortの決定を、線形化可能なストレージへの条件付き書き込みで確定させるケース</span><span class="parallel-en" lang="en">A case where commit/abort decisions are finalized with conditional writes to linearizable storage</span></p>

<figure><a href="/reposts/0289/diagram-02.svg"><img loading="lazy" src="/reposts/0289/diagram-02.svg" alt="图 2" /></a><figcaption><a href="/reposts/0289/diagram-02.mmd">Mermaid</a></figcaption></figure>

<details><summary>图中文字对照</summary><ul><li><span class="jp-original" lang="ja">決定の置き場所</span><span class="parallel-en" lang="en">place of decision</span><br/><span lang="zh-CN">决策地点</span></li><li><span class="jp-original" lang="ja">(線形化可能)</span><span class="parallel-en" lang="en">(can be linearized)</span><br/><span lang="zh-CN">（可以线性化）</span></li><li><span class="jp-original" lang="ja">回復側</span><span class="parallel-en" lang="en">recovery side</span><br/><span lang="zh-CN">恢复侧</span></li><li><span class="jp-original" lang="ja">(元)</span><span class="parallel-en" lang="en">(yuan)</span><br/><span lang="zh-CN">（元）</span></li><li><span class="jp-original" lang="ja">一時停止 🟥</span><span class="parallel-en" lang="en">Pause 🟥</span><br/><span lang="zh-CN">暂停🟥</span></li><li><span class="jp-original" lang="ja">復帰</span><span class="parallel-en" lang="en">return</span><br/><span lang="zh-CN">返回</span></li><li><span class="jp-original" lang="ja">書かれている決定</span><span class="parallel-en" lang="en">written decision</span><br/><span lang="zh-CN">书面决定</span></li><li><span class="jp-original" lang="ja">（ABORTED）を読み直す</span><span class="parallel-en" lang="en">Reread (ABORTED)</span><br/><span lang="zh-CN">重读（已中止）</span></li><li><span class="jp-original" lang="ja">結果 → Worker A、Worker Bともにaborted</span><span class="parallel-en" lang="en">Result → Both Worker A and Worker B are aborted</span><br/><span lang="zh-CN">结果 → Worker A 和 Worker B 都被中止</span></li><li><span class="jp-original" lang="ja">決定がなければ</span><span class="parallel-en" lang="en">without a decision</span><br/><span lang="zh-CN">没有决定</span></li><li><span class="jp-original" lang="ja">ABORTEDを書く</span><span class="parallel-en" lang="en">write ABORTED</span><br/><span lang="zh-CN">写中止</span></li><li><span class="jp-original" lang="ja">成功 🟢</span><span class="parallel-en" lang="en">Success 🟢</span><br/><span lang="zh-CN">成功🟢</span></li><li><span class="jp-original" lang="ja">COMMITTEDを書く</span><span class="parallel-en" lang="en">write COMMITTED</span><br/><span lang="zh-CN">写入已提交</span></li><li><span class="jp-original" lang="ja">失敗</span><span class="parallel-en" lang="en">failure</span><br/><span lang="zh-CN">失败</span></li><li><span class="jp-original" lang="ja">(すでにABORTEDがある) 🟢</span><span class="parallel-en" lang="en">(Already ABORTED) 🟢</span><br/><span lang="zh-CN">（已经中止）🟢</span></li></ul></details>

<div class="bilingual-unit"><section class="jp-original" lang="ja"><p>先ほどと同じく、prepareのあとに元のCoordinatorが一時停止しています。<br/>
（5）でabortを試みる側も、（9）でcommitを試みる側も、「決定がまだなければ書く」という同じ条件で、同じレコードに書き込みます。<br/>
この図では（5）の書き込みが先に成功します。<br/>
（9）の書き込みに失敗した元のCoordinatorも、記録済みのABORTEDを読み、その決定に従います。</p></section><div class="parallel-en" lang="en"><p>As before, the original Coordinator is paused after prepare.<br/> Both the side attempting to abort in (5) and the side attempting to commit in (9) write to the same record under the same condition: ``Write if no decision has been made yet.&#x27;&#x27;<br/> In this figure, writing (5) succeeds first.<br/> The original Coordinator that failed to write (9) also reads the recorded ABORTED and abides by its decision.</p></div><div lang="zh-CN"><p>和以前一样，原始协调者在准备后暂停。<br/> 尝试在 (5) 中中止的一方和尝试在 (9) 中提交的一方都在相同条件下写入同一条记录：“如果尚未做出决定，则写入。”<br/> 在该图中，写入(5)首先成功。<br/> 未能写入 (9) 的原始协调者也会读取记录的 ABORTED 并遵守其决定。</p></div></div>

<div class="bilingual-unit"><section class="jp-original" lang="ja"><p>この図ではタイムアウトの役割も変わっています。<br/>
タイムアウトをきっかけに、回復側がabortの書き込みを試みます。<br/>
abortが確定するのは、その書き込みが成功した時点です。</p></section><div class="parallel-en" lang="en"><p>The role of timeout has also changed in this diagram.<br/> When the timeout occurs, the recovery side attempts to write an abort.<br/> Abort is confirmed when the write is successful.</p></div><div lang="zh-CN"><p>在此图中，超时的作用也发生了变化。<br/> 当超时发生时，恢复端尝试写入中止。<br/> 写入成功后确认中止。</p></div></div>

<blockquote>

<div class="bilingual-unit"><section class="jp-original" lang="ja"><p>💡Tips: <strong>2PCとPaxos Commitの関係</strong></p></section><div class="parallel-en" lang="en"><p>💡Tips: Relationship between <strong> 2PC and Paxos Commit </strong></p></div><div lang="zh-CN"><p>💡提示：<strong> 2PC 与 Paxos Commit </strong> 的关系</p></div></div>

<span id="fnref:9"></span><div class="bilingual-unit"><section class="jp-original" lang="ja"><p>GrayとLamportは、古典的な2PCが、Paxos Commitというプロトコルの「耐えられるCoordinator側の故障数が0」の場合にあたることを示しています（Workerの故障にはこの場合でも耐えられます）<sup><a href="#fn:9">9</a></sup>。</p></section><div class="parallel-en" lang="en"><p>Gray and Lamport show that classic 2PC corresponds to a case in the Paxos Commit protocol in which the number of Coordinator failures that can be tolerated is 0 (worker failures are still tolerated in this case) <sup><a href="#fn:9">9</a></sup>.</p></div><div lang="zh-CN"><p>Gray和Lamport表明，经典2PC对应于Paxos Commit协议中的一种情况，其中可以容忍的Coordinator故障数量为0（这种情况下仍然可以容忍worker故障）<sup><a href="#fn:9">9</a></sup>。</p></div></div>

<div class="bilingual-unit"><section class="jp-original" lang="ja"><p>Paxos Commitでは、各Workerがpreparedとabortedのどちらになったかについて、WorkerごとにPaxosで合意します。<br/>
そのため、最終的な決定においてCoordinatorが担う役割はほとんどありません。<br/>
リーダーに残るのは、応答しないWorkerの合意にabortedを提案して、トランザクション全体をabortに導く役割だけです（そのWorkerのpreparedがすでに選ばれていれば、abortedは選ばれません）。<br/>
決定値の合意だけにPaxosを使う方式と比べると、Workerがprepareを知らせてから合意を始めるぶんのメッセージの遅延が、少なくとも1回分減ります。</p></section><div class="parallel-en" lang="en"><p>Paxos Commit allows Paxos to agree on a per-worker basis whether each worker is prepared or aborted.<br/> Therefore, the Coordinator has little role in the final decision.<br/> All that remains for the leader is to suggest aborted to the unresponsive worker&#x27;s agreement, leading to the entire transaction being aborted (if the worker is already prepared, then aborted will not be selected).<br/> Compared to using Paxos only to agree on decision values, the message delay between when a worker signals prepare and when agreement begins is reduced by at least one message.</p></div><div lang="zh-CN"><p>Paxos Commit 允许 Paxos 在每个参与者的基础上就每个参与者是否准备好或中止达成一致。<br/> 因此，协调者在最终决定中的作用不大。<br/> 剩下的事情就是领导者向没有反应的参与者协议建议中止，导致整个事务被中止（如果参与者已经准备好，则不会选择中止）。<br/> 与仅使用 Paxos 就决策值达成一致相比，参与者发出准备信号和开始达成一致之间的消息延迟至少减少了一条消息。</p></div></div>

<div class="bilingual-unit"><section class="jp-original" lang="ja"><p>この記事ではこれを、2PCと分散合意は対立するものではなく、決定の置き場所が1台か複数台かの違いである、と整理します。</p></section><div class="parallel-en" lang="en"><p>In this article, I will explain this by saying that 2PC and distributed consensus are not contradictory, but rather the difference is whether decisions are made on one or multiple machines.</p></div><div lang="zh-CN"><p>在本文中，我将解释这一点，2PC 和分布式共识并不矛盾，区别在于决策是在一台机器上还是在多台机器上做出。</p></div></div>

</blockquote>

## 哪些 2PC 实现会出错或阻塞

<p><span class="jp-original" lang="ja">壊れたり止まったりする2PCの実装パターン</span><span class="parallel-en" lang="en">2PC implementation pattern that breaks or stops</span></p>

### 决策发生冲突

<p><span class="jp-original" lang="ja">決定が食い違うパターン</span><span class="parallel-en" lang="en">A pattern of inconsistent decisions</span></p>

<div class="bilingual-unit"><section class="jp-original" lang="ja"><p>Coordinatorの契約が破られるか、Workerが決定を待たずに動くことで、決定が食い違うパターンです。</p></section><div class="parallel-en" lang="en"><p>This is a pattern where the decisions are inconsistent because the Coordinator&#x27;s contract is broken or the Worker moves without waiting for a decision.</p></div><div lang="zh-CN"><p>这是一种决策不一致的模式，因为 Coordinator 的契约被破坏或者 Worker 没有等待决策就移动了。</p></div></div>

#### 决策只保存在内存中

<p><span class="jp-original" lang="ja">決定がメモリにしかない</span><span class="parallel-en" lang="en">The decision is only in memory</span></p>

<span id="fnref:10"></span><div class="bilingual-unit"><section class="jp-original" lang="ja"><p>Coordinatorがクラッシュすると決定が失われます。<br/>
回復時には、Coordinatorのログに決定が残っているかどうかで結果が変わります。<br/>
たとえばPresumed Abortという最適化では、Coordinatorのログに該当する情報がなければ、そのトランザクションはabortされたものと推定します<sup><a href="#fn:10">10</a></sup>。<br/>
この規則を使う実装でcommitの決定を失うと、すでにcommitの通知を受けたWorkerと、回復時にabortの通知を受けるWorkerとで結果が分かれます。</p></section><div class="parallel-en" lang="en"><p>Decisions are lost if the Coordinator crashes.<br/> During recovery, the outcome depends on whether the decisions remain in the Coordinator&#x27;s log.<br/> For example, the optimization Presumed Abort assumes that a transaction has been aborted if there is no corresponding information in the Coordinator log.<sup><a href="#fn:10">10</a></sup>。<br/> If an implementation that uses this rule loses the commit decision, the results will be different between the workers who have already been notified of the commit and the workers who will be notified of the abort upon recovery.</p></div><div lang="zh-CN"><p>如果协调者崩溃，决策就会丢失。<br/> 在恢复期间，结果取决于决策是否保留在协调者日志中。<br/> 例如，优化“Presumed Abort”假设如果 Coordinator 日志中没有相应信息，则事务已被中止。<sup><a href="#fn:10">10</a></sup>。<br/> 如果使用此规则的实现丢失了提交决策，则已收到提交通知的参与者和恢复后将收到中止通知的参与者之间的结果将有所不同。</p></div></div>

<figure><a href="/reposts/0289/diagram-03.svg"><img loading="lazy" src="/reposts/0289/diagram-03.svg" alt="图 3" /></a><figcaption><a href="/reposts/0289/diagram-03.mmd">Mermaid</a></figcaption></figure>

<details><summary>图中文字对照</summary><ul><li><span class="jp-original" lang="ja">commitを決定</span><span class="parallel-en" lang="en">Decide to commit</span><br/><span lang="zh-CN">决定提交</span></li><li><span class="jp-original" lang="ja">(メモリ上のみ) 🟥</span><span class="parallel-en" lang="en">(Only in memory) 🟥</span><br/><span lang="zh-CN">（仅存于内存）🟥</span></li><li><span class="jp-original" lang="ja">クラッシュして再起動。</span><span class="parallel-en" lang="en">Crashed and restarted.</span><br/><span lang="zh-CN">崩溃并重新启动。</span></li><li><span class="jp-original" lang="ja">決定は失われている 🟥</span><span class="parallel-en" lang="en">The decision is lost 🟥</span><br/><span lang="zh-CN">决策记录已丢失🟥</span></li><li><span class="jp-original" lang="ja">結果 → Worker Aはcommitted、</span><span class="parallel-en" lang="en">Result → Worker A is committed,</span><br/><span lang="zh-CN">结果 → 参与者 A 已提交，</span></li><li><span class="jp-original" lang="ja">Worker Bはaborted</span><span class="parallel-en" lang="en">Worker B is aborted</span><br/><span lang="zh-CN">工作进程 B 已中止</span></li><li><span class="jp-original" lang="ja">結果の問い合わせ</span><span class="parallel-en" lang="en">Query results</span><br/><span lang="zh-CN">查询结果</span></li><li><span class="jp-original" lang="ja">(ログに情報がないため</span><span class="parallel-en" lang="en">(Because there is no information in the log</span><br/><span lang="zh-CN">（因为日志中没有信息</span></li><li><span class="jp-original" lang="ja">Presumed Abortで推定)</span><span class="parallel-en" lang="en">(estimated by Presumed Abort)</span><br/><span lang="zh-CN">（由推定中止估计）</span></li><li><span class="jp-original" lang="ja">決定がメモリにしかないケース</span><span class="parallel-en" lang="en">Cases where the decision is only in memory</span><br/><span lang="zh-CN">决定仅存在于内存中的情况</span></li></ul></details>

<span id="fnref:11"></span><div class="bilingual-unit"><section class="jp-original" lang="ja"><p>図の（5）でWorker Aにcommitを送ったあとにCoordinatorがクラッシュすると、（6）で問い合わせたWorker Bには、（7）でabortが返ります。<br/>
IBMの分散データベースの研究システムであるR&#42;が、commitレコードを強制的にディスクへ書き込んでからCOMMITを送っているのは、このためです<sup><a href="#fn:11">11</a></sup>。</p></section><div class="parallel-en" lang="en"><p>If the Coordinator crashes after sending a commit to Worker A in (5) in the diagram, an abort will be returned in (7) to Worker B, which was queried in (6).<br/> This is why R&#42;, IBM&#x27;s distributed database research system, forces the commit record to be written to disk before sending the COMMIT.<sup><a href="#fn:11">11</a></sup>。</p></div><div lang="zh-CN"><p>如果协调者在图中的 (5) 中向 Worker A 发送提交后崩溃，则将在 (7) 中向 Worker B 返回中止，该中止在 (6) 中查询。<br/> 这就是为什么 IBM 的分布式数据库研究系统 R&#42; 在发送 COMMIT 之前强制将提交记录写入磁盘。<sup><a href="#fn:11">11</a></sup>。</p></div></div>

#### 返回成功时决策仍可能丢失

<p><span class="jp-original" lang="ja">成功を返した時点で、決定がまだ失われうる</span><span class="parallel-en" lang="en">Upon returning success, the decision can still be lost</span></p>

<div class="bilingual-unit"><section class="jp-original" lang="ja"><p>応答の時点で、決定が想定する障害を越えて残る状態になっていないパターンです。<br/>
条件付き書き込みで決定を1つにしていても、成功を返した書き込みが障害で消えれば、別の決定を書けてしまいます。<br/>
典型的なのは、次の2つです。</p></section><div class="parallel-en" lang="en"><p>At the time of the response, the pattern is not in a state where the decision remains beyond the expected obstacles.<br/> Even if you use conditional writing to make one decision, if the write that returned success disappears due to a failure, you can write another decision.<br/> Two typical ones are:</p></div><div lang="zh-CN"><p>在响应时，模式并未处于决策仍超出预期障碍的状态。<br/> 即使你使用条件写入来做出一个决定，如果返回成功的写入因失败而消失，你可以写入另一个决定。<br/> 两个典型的是：</p></div></div>

<ul>

<li>

<div class="bilingual-unit"><section class="jp-original" lang="ja"><p><strong>fsyncの前に応答している</strong>：各レプリカがディスクへの同期の前に応答していると、複数のレプリカが同時に止まったとき（ラックの電源断など）に、応答済みの決定が消えます。</p></section><div class="parallel-en" lang="en"><p><strong> responding before fsync </strong>: If each replica responds before syncing to disk, the responded decision disappears when multiple replicas go down at the same time (e.g. rack power down).</p></div><div lang="zh-CN"><p><strong> 在 fsync </strong> 之前响应：如果每个副本在同步到磁盘之前响应，则当多个副本同时关闭（例如机架断电）时，响应的决定消失。</p></div></div>

</li>

<li>

<div class="bilingual-unit"><section class="jp-original" lang="ja"><p><strong>複製の完了を待たずに応答している</strong>：非同期レプリケーションのデータベースでは、複製が完了する前にフェイルオーバーが起きると、応答済みの決定が消えます。</p></section><div class="parallel-en" lang="en"><p><strong> Responding without waiting for replication to complete </strong>: In an asynchronously replicated database, if a failover occurs before replication is complete, the responded decision disappears.</p></div><div lang="zh-CN"><p><strong> 不等待复制完成即可响应 </strong>：在异步复制的数据库中，如果在复制完成之前发生故障转移，则响应的决策消失。</p></div></div>

</li>

</ul>

<div class="bilingual-unit"><section class="jp-original" lang="ja"><p>後者の流れを図にします。</p></section><div class="parallel-en" lang="en"><p>Let&#x27;s diagram the latter flow.</p></div><div lang="zh-CN"><p>让我们用图解说明后一个流程。</p></div></div>

<figure><a href="/reposts/0289/diagram-04.svg"><img loading="lazy" src="/reposts/0289/diagram-04.svg" alt="图 4" /></a><figcaption><a href="/reposts/0289/diagram-04.mmd">Mermaid</a></figcaption></figure>

<details><summary>图中文字对照</summary><ul><li><span class="jp-original" lang="ja">回復側</span><span class="parallel-en" lang="en">recovery side</span><br/><span lang="zh-CN">恢复侧</span></li><li><span class="jp-original" lang="ja">決定の置き場所</span><span class="parallel-en" lang="en">place of decision</span><br/><span lang="zh-CN">决策地点</span></li><li><span class="jp-original" lang="ja">(レプリカ)</span><span class="parallel-en" lang="en">(Replica)</span><br/><span lang="zh-CN">（复制品）</span></li><li><span class="jp-original" lang="ja">(プライマリ)</span><span class="parallel-en" lang="en">(Primary)</span><br/><span lang="zh-CN">(小学)</span></li><li><span class="jp-original" lang="ja">prepareは完了済み</span><span class="parallel-en" lang="en">prepare has been completed</span><br/><span lang="zh-CN">准备已完成</span></li><li><span class="jp-original" lang="ja">障害。COMMITTEDは</span><span class="parallel-en" lang="en">Obstacle. COMMITTED is</span><br/><span lang="zh-CN">障碍。承诺是</span></li><li><span class="jp-original" lang="ja">レプリカに未複製 🟥</span><span class="parallel-en" lang="en">Not replicated to replica 🟥</span><br/><span lang="zh-CN">不复制到副本🟥</span></li><li><span class="jp-original" lang="ja">フェイルオーバーで</span><span class="parallel-en" lang="en">with failover</span><br/><span lang="zh-CN">具有故障转移功能</span></li><li><span class="jp-original" lang="ja">新しいプライマリに昇格</span><span class="parallel-en" lang="en">Promote to new primary</span><br/><span lang="zh-CN">升入新小学</span></li><li><span class="jp-original" lang="ja">結果 → Worker Aはcommitted、</span><span class="parallel-en" lang="en">Result → Worker A is committed,</span><br/><span lang="zh-CN">结果 → 参与者 A 已提交，</span></li><li><span class="jp-original" lang="ja">Worker Bはaborted</span><span class="parallel-en" lang="en">Worker B is aborted</span><br/><span lang="zh-CN">工作进程 B 已中止</span></li><li><span class="jp-original" lang="ja">決定がなければ</span><span class="parallel-en" lang="en">without a decision</span><br/><span lang="zh-CN">没有决定</span></li><li><span class="jp-original" lang="ja">COMMITTEDを書く</span><span class="parallel-en" lang="en">write COMMITTED</span><br/><span lang="zh-CN">写入已提交</span></li><li><span class="jp-original" lang="ja">成功</span><span class="parallel-en" lang="en">success</span><br/><span lang="zh-CN">成功</span></li><li><span class="jp-original" lang="ja">(複製を待たずに応答) 🟥</span><span class="parallel-en" lang="en">(Respond without waiting for replication) 🟥</span><br/><span lang="zh-CN">（无需等待复制即可回复）🟥</span></li><li><span class="jp-original" lang="ja">ABORTEDを書く</span><span class="parallel-en" lang="en">write ABORTED</span><br/><span lang="zh-CN">写中止</span></li><li><span class="jp-original" lang="ja">複製の完了を待たずに応答しているケース</span><span class="parallel-en" lang="en">Case in which a response is made without waiting for replication to complete</span><br/><span lang="zh-CN">不等待复制完成就做出响应的情况</span></li></ul></details>

<div class="bilingual-unit"><section class="jp-original" lang="ja"><p>図の（2）で複製を待たずに成功が返ると、フェイルオーバー後の新しいプライマリにはCOMMITTEDがなく、（4）のABORTEDの書き込みが成功してしまいます。<br/>
fsyncの前に応答している場合も、（2）の成功のあとに複数のレプリカが同時に止まれば、同じことが起きます。</p></section><div class="parallel-en" lang="en"><p>If success is returned without waiting for replication in (2) in the diagram, the new primary after failover will not have COMMITTED, and the ABORTED write in (4) will be successful.<br/> The same thing happens if multiple replicas stop at the same time after (2) succeeds, even if they respond before fsync.</p></div><div lang="zh-CN"><p>如果图中(2)中没有等待复制而返回成功，则故障转移后的新主将不会COMMITTED，并且(4)中的ABORTED写入将成功。<br/> 如果多个副本在 (2) 成功后同时停止，即使它们在 fsync 之前响应，也会发生同样的情况。</p></div></div>

<div class="bilingual-unit"><section class="jp-original" lang="ja"><p>Cassandraの既定のperiodicモードでは、書き込みにすぐ応答することがあり、コミットログは一定間隔（既定では10秒）でまとめて同期されます。<br/>
ScalarDBがCassandraのコミットログをbatchまたはgroup syncモードにするよう求めているのは、この問題を避けるためだと考えられます。</p></section><div class="parallel-en" lang="en"><p>Cassandra&#x27;s default periodic mode may respond to writes immediately, and commit logs are synchronized together at regular intervals (10 seconds by default).<br/> The reason ScalarDB requires Cassandra&#x27;s commit log to be in batch or group sync mode is likely to avoid this problem.</p></div><div lang="zh-CN"><p>Cassandra默认的周期模式可能会立即响应写入，并且提交日志会定期（默认10秒）同步在一起。<br/> ScalarDB 要求 Cassandra 的提交日志处于批处理或组同步模式的原因很可能可以避免此问题。</p></div></div>

<div class="bilingual-unit"><section class="jp-original" lang="ja"><p>2PCの事例ではありませんが、<a href="https://blog.github.com/news-insights/company-news/oct21-post-incident-analysis/">2018年10月のGitHubの障害</a>がよい例です。<br/>
フェイルオーバーの時点で、元のプライマリが受け付けた数秒分の書き込みが、新しいプライマリ側に複製されていませんでした。<br/>
その結果、どちらの拠点にも、もう一方にはない書き込みが残りました。</p></section><div class="parallel-en" lang="en"><p>Although not a 2PC case, a good example is <a href="https://blog.github.com/news-insights/company-news/oct21-post-incident-analysis/"> and the October 2018 GitHub failure </a>. <br/> At the time of failover, several seconds worth of writes accepted by the original primary were not replicated to the new primary. <br/> As a result, both locations had posts that were missing from the other.</p></div><div lang="zh-CN"><p>虽然不是 2PC 案例，但 <a href="https://blog.github.com/news-insights/company-news/oct21-post-incident-analysis/"> 和 2018 年 10 月 GitHub 故障 </a> 就是一个很好的例子。 <br/> 故障转移时，原始主数据库接受的几秒钟的写入未复制到新的主数据库。 <br/> 因此，两个地点都有对方缺失的帖子。</p></div></div>

<blockquote>

<div class="bilingual-unit"><section class="jp-original" lang="ja"><p>💡Tips: <strong>合意アルゴリズムを使っていれば安全というわけではない</strong></p></section><div class="parallel-en" lang="en"><p>💡Tips: <strong> Using a consensus algorithm does not mean it is safe </strong></p></div><div lang="zh-CN"><p>💡提示：<strong> 使用共识算法并不意味着安全 </strong></p></div></div>

<div class="bilingual-unit"><section class="jp-original" lang="ja"><p>このときフェイルオーバーを担当していたOrchestratorは、合意にRaftを使っていました。</p></section><div class="parallel-en" lang="en"><p>At this time, Orchestrator, which was in charge of failover, was using Raft for consensus.</p></div><div lang="zh-CN"><p>此时，负责故障转移的Orchestrator正在使用Raft进行共识。</p></div></div>

<div class="bilingual-unit"><section class="jp-original" lang="ja"><p>フェイルオーバーの判断で合意できても、昇格先のレプリカへの複製を待たずに成功を返した書き込みは、新しいプライマリに引き継がれません。<br/>
障害報告そのものは理由を述べていませんが、GitHubは障害の4か月前の記事で、semi-syncを同じデータセンター内のレプリカにだけ使っていること、データセンターが孤立したときに古いプライマリを切り離す仕組み（STONITH）がまだないことを書いています。<br/>
今回も、このどちらか、または両方によるものと推定されます。</p></section><div class="parallel-en" lang="en"><p>Even if a failover decision is reached, writes that return success without waiting to be replicated to the promoted replica will not be carried over to the new primary.<br/> The crash report itself does not state the reason, but GitHub wrote in a post four months prior to the crash that it only uses semi-sync for replicas within the same data center, and that there is still no mechanism (STONITH) to detach the old primary when a data center becomes orphaned.<br/> This time as well, it is presumed that one or both of these are the cause.</p></div><div lang="zh-CN"><p>即使达成故障转移决策，在不等待复制到升级副本的情况下返回成功的写入也不会转移到新的主副本。<br/> 崩溃报告本身没有说明原因，但 GitHub 在崩溃前四个月的一篇文章中写道，它仅对同一数据中心内的副本使用半同步，并且当数据中心成为孤立数据中心时，仍然没有分离旧主数据库的机制（STONITH）。<br/> 这次也推测是其中一个或两个原因造成的。</p></div></div>

<div class="bilingual-unit"><section class="jp-original" lang="ja"><p>複製を待たずに成功を返すデータベースは、決定の置き場所として線形化可能かつ永続とは言えません。</p></section><div class="parallel-en" lang="en"><p>A database that returns success without waiting for replication is not a linearizable and durable place for decisions.</p></div><div lang="zh-CN"><p>不等待复制就返回成功的数据库不是一个可线性化且持久的决策场所。</p></div></div>

<div class="bilingual-unit"><section class="jp-original" lang="ja"><p>「Raftを使っているか」ではなく「決定が線形化可能な場所に書かれているか」を見る必要があります。</p></section><div class="parallel-en" lang="en"><p>Instead of looking at &quot;Are you using Raft?&quot; you need to look at &quot;Are the decisions written in a linearizable place?&quot;</p></div><div lang="zh-CN"><p>而不是看“你在使用 Raft 吗？”你需要看看“决策是否写在可线性化的地方？”</p></div></div>

</blockquote>

#### 从副本读取决策

<p><span class="jp-original" lang="ja">レプリカから決定を読んでいる</span><span class="parallel-en" lang="en">reading decisions from replica</span></p>

<div class="bilingual-unit"><section class="jp-original" lang="ja"><p>決定を正しく書き込んでも、回復時に古い状態を読み、それをもとにabortすると、結果が食い違います。</p></section><div class="parallel-en" lang="en"><p>Even if you write the decision correctly, when you recover and read the old state and abort based on it, you will get different results.</p></div><div lang="zh-CN"><p>即使你正确地编写了决策，当你恢复并读取旧状态并基于它中止时，你也会得到不同的结果。</p></div></div>

<figure><a href="/reposts/0289/diagram-05.svg"><img loading="lazy" src="/reposts/0289/diagram-05.svg" alt="图 5" /></a><figcaption><a href="/reposts/0289/diagram-05.mmd">Mermaid</a></figcaption></figure>

<details><summary>图中文字对照</summary><ul><li><span class="jp-original" lang="ja">リードレプリカ</span><span class="parallel-en" lang="en">read replica</span><br/><span lang="zh-CN">读取副本</span></li><li><span class="jp-original" lang="ja">(非同期)</span><span class="parallel-en" lang="en">(asynchronous)</span><br/><span lang="zh-CN">（异步）</span></li><li><span class="jp-original" lang="ja">決定の置き場所</span><span class="parallel-en" lang="en">place of decision</span><br/><span lang="zh-CN">决策地点</span></li><li><span class="jp-original" lang="ja">(プライマリ)</span><span class="parallel-en" lang="en">(Primary)</span><br/><span lang="zh-CN">(小学)</span></li><li><span class="jp-original" lang="ja">prepareは完了済み</span><span class="parallel-en" lang="en">prepare has been completed</span><br/><span lang="zh-CN">准备已完成</span></li><li><span class="jp-original" lang="ja">Worker Bにcommitを</span><span class="parallel-en" lang="en">commit to Worker B</span><br/><span lang="zh-CN">提交给参与者B</span></li><li><span class="jp-original" lang="ja">送る前に停止</span><span class="parallel-en" lang="en">stop before sending</span><br/><span lang="zh-CN">发送前停止</span></li><li><span class="jp-original" lang="ja">COMMITTEDはまだ</span><span class="parallel-en" lang="en">COMMITTED yet</span><br/><span lang="zh-CN">尚未承诺</span></li><li><span class="jp-original" lang="ja">複製されていない 🟥</span><span class="parallel-en" lang="en">Not duplicated 🟥</span><br/><span lang="zh-CN">不重复🟥</span></li><li><span class="jp-original" lang="ja">決定がないため</span><span class="parallel-en" lang="en">Because there is no decision</span><br/><span lang="zh-CN">因为没有决定</span></li><li><span class="jp-original" lang="ja">abortとして扱う</span><span class="parallel-en" lang="en">Treat as abort</span><br/><span lang="zh-CN">视为中止</span></li><li><span class="jp-original" lang="ja">結果 → Worker Aはcommitted、</span><span class="parallel-en" lang="en">Result → Worker A is committed,</span><br/><span lang="zh-CN">结果 → 参与者 A 已提交，</span></li><li><span class="jp-original" lang="ja">Worker Bはaborted</span><span class="parallel-en" lang="en">Worker B is aborted</span><br/><span lang="zh-CN">工作进程 B 已中止</span></li><li><span class="jp-original" lang="ja">決定がなければ</span><span class="parallel-en" lang="en">without a decision</span><br/><span lang="zh-CN">没有决定</span></li><li><span class="jp-original" lang="ja">COMMITTEDを書く</span><span class="parallel-en" lang="en">write COMMITTED</span><br/><span lang="zh-CN">写入已提交</span></li><li><span class="jp-original" lang="ja">成功</span><span class="parallel-en" lang="en">success</span><br/><span lang="zh-CN">成功</span></li><li><span class="jp-original" lang="ja">決定を読む</span><span class="parallel-en" lang="en">read the decision</span><br/><span lang="zh-CN">宣读决定</span></li><li><span class="jp-original" lang="ja">決定なし</span><span class="parallel-en" lang="en">No decision</span><br/><span lang="zh-CN">没有决定</span></li><li><span class="jp-original" lang="ja">(古い状態) 🟥</span><span class="parallel-en" lang="en">(old state) 🟥</span><br/><span lang="zh-CN">（旧状态）🟥</span></li><li><span class="jp-original" lang="ja">レプリカから決定を読んでいるケース</span><span class="parallel-en" lang="en">The case of reading decisions from a replica</span><br/><span lang="zh-CN">从副本读取决策的情况</span></li></ul></details>

<div class="bilingual-unit"><section class="jp-original" lang="ja"><p>図の（4）でまだ複製されていないレプリカを読むと、（5）で決定がないという古い状態が返ります。<br/>
決定がなければabortとして扱う実装では、プライマリにはCOMMITTEDがあるのに、Worker Bはabortしてしまいます。<br/>
この図は、回復側が読んだ結果でそのまま行動する実装を想定しています。<br/>
ABORTEDを条件付きで書く実装なら、その書き込みはプライマリで失敗するので、ここで食い違うことはありません。<br/>
ただし、書き込みに失敗したあとの読み直しまでレプリカから行うと、別の形で誤った判断をしうるため、決定の読み取りも線形化可能である必要があります。<br/>
ScalarDBはJDBCデータベースを使う場合に単一プライマリか同期マルチプライマリの構成を求めており、非同期に複製されたリードレプリカからの読み取りを禁じています。</p></section><div class="parallel-en" lang="en"><p>Reading a replica that has not yet been replicated at (4) in the diagram returns the old state of no decision at (5).<br/> In an implementation that treats it as abort if there is no decision, Worker B will abort even though the primary has COMMITTED.<br/> This diagram assumes an implementation in which the recovering side acts on the results it reads.<br/> If the implementation writes ABORTED conditionally, the write will fail on the primary, so there is no discrepancy here.<br/> However, rereading from a replica after a write failure can lead to other forms of incorrect decisions, so reading decisions must also be linearizable.<br/> ScalarDB requires a single primary or synchronous multi-primary configuration when using a JDBC database, and prohibits reading from asynchronously replicated read replicas.</p></div><div lang="zh-CN"><p>读取图中 (4) 处尚未复制的副本会返回 (5) 处未做出决定的旧状态。<br/> 在如果没有决定则将其视为中止的实现中，即使主节点已提交，Worker B 也会中止。<br/> 该图假设一种实现，其中恢复方对其读取的结果进行操作。<br/> 如果实现有条件地写入 ABORTED，则写入将在主数据库上失败，因此这里不存在差异。<br/> 然而，在写入失败后从副本重新读取可能会导致其他形式的错误决策，因此读取决策也必须是可线性化的。<br/> ScalarDB 在使用 JDBC 数据库时需要单主或同步多主配置，并禁止从异步复制的只读副本中读取。</p></div></div>

#### 参与者自行决定结果

<p><span class="jp-original" lang="ja">Workerが単独で結果を決める</span><span class="parallel-en" lang="en">Worker decides the result alone</span></p>

<div class="bilingual-unit"><section class="jp-original" lang="ja"><p>XA仕様では、prepare済みのリソース（Worker）がCoordinatorの決定を待たずに、単独でcommitまたはrollbackを選ぶことをheuristic decisionと呼びます。<br/>
WebLogicのJTA用語集は、その原因としてネットワーク障害やトランザクションタイムアウトを挙げ、一部のリソースがcommitし、他がrollbackした状態をHeuristicMixedと呼んでいます。<br/>
これは、Workerが決定を待たずに自分で決めるので、Coordinatorではなく、Workerの契約が破られるケースです。</p></section><div class="parallel-en" lang="en"><p>In the XA specification, when a prepared resource (worker) chooses to commit or rollback independently without waiting for the Coordinator&#x27;s decision, it is called a heuristic decision.<br/> WebLogic&#x27;s JTA glossary cites network failures and transaction timeouts as causes, and calls the state in which some resources are committed and others rolled back HeuristicMixed.<br/> This is a case where the Worker&#x27;s contract is broken, not the Coordinator&#x27;s, because the Worker decides on his own without waiting for a decision.</p></div><div lang="zh-CN"><p>在XA规范中，当一个准备好的资源（worker）不等待Coordinator的决定而独立选择提交或回滚时，称为启发式决策。<br/> WebLogic 的 JTA 术语表将网络故障和事务超时视为原因，并将某些资源已提交而其他资源回滚的状态称为 HeuristicMixed。<br/> 这是 Worker 契约被破坏的情况，而不是 Coordinator 的契约被破坏的情况，因为 Worker 自己决定而不等待决定。</p></div></div>

<figure><a href="/reposts/0289/diagram-06.svg"><img loading="lazy" src="/reposts/0289/diagram-06.svg" alt="图 6" /></a><figcaption><a href="/reposts/0289/diagram-06.mmd">Mermaid</a></figcaption></figure>

<details><summary>图中文字对照</summary><ul><li><span class="jp-original" lang="ja">commitを決定して</span><span class="parallel-en" lang="en">Decide to commit</span><br/><span lang="zh-CN">决定提交</span></li><li><span class="jp-original" lang="ja">ログに記録</span><span class="parallel-en" lang="en">log</span><br/><span lang="zh-CN">日志</span></li><li><span class="jp-original" lang="ja">ネットワーク障害でWorker Bにcommitが届かない</span><span class="parallel-en" lang="en">Commit does not reach Worker B due to network failure</span><br/><span lang="zh-CN">由于网络故障，提交未到达 Worker B</span></li><li><span class="jp-original" lang="ja">タイムアウト。</span><span class="parallel-en" lang="en">Time out.</span><br/><span lang="zh-CN">超时。</span></li><li><span class="jp-original" lang="ja">決定を待たずにrollback</span><span class="parallel-en" lang="en">rollback without waiting for decision</span><br/><span lang="zh-CN">回滚而不等待决定</span></li><li><span class="jp-original" lang="ja">結果 → Worker Aはcommitted、</span><span class="parallel-en" lang="en">Result → Worker A is committed,</span><br/><span lang="zh-CN">结果 → 参与者 A 已提交，</span></li><li><span class="jp-original" lang="ja">Worker Bはrolled back (abort)</span><span class="parallel-en" lang="en">Worker B rolled back (abort)</span><br/><span lang="zh-CN">Worker B 回滚（中止）</span></li><li><span class="jp-original" lang="ja">Workerが単独で結果を決めるケース</span><span class="parallel-en" lang="en">A case where the Worker decides the result alone</span><br/><span lang="zh-CN">Worker单独决定结果的情况</span></li></ul></details>

<div class="bilingual-unit"><section class="jp-original" lang="ja"><p>図のように、Coordinatorのログが正しくても、（5）のあとにWorker Bが決定を待たずにrollbackすると、結果は食い違います。</p></section><div class="parallel-en" lang="en"><p>As shown in the figure, even if the Coordinator&#x27;s log is correct, if Worker B rolls back after (5) without waiting for a decision, the results will be different.</p></div><div lang="zh-CN"><p>如图所示，即使Coordinator的日志是正确的，如果Worker B在(5)之后不等待决定就回滚，结果也会不同。</p></div></div>

### 丢失已准备状态

<p><span class="jp-original" lang="ja">prepareした状態を失うパターン</span><span class="parallel-en" lang="en">Pattern of losing prepared state</span></p>

<div class="bilingual-unit"><section class="jp-original" lang="ja"><p>Workerの契約が破られるパターンです。<br/>
WorkerがCoordinatorの決定を待たずにロールバックしてよいのは、prepareフェーズが完了するまでです。<br/>
prepareのあとにその状態を失ってしまうと、Coordinatorがcommitを決めても適用できません。</p></section><div class="parallel-en" lang="en"><p>This is a pattern where the worker&#x27;s contract is broken.<br/> Workers may rollback without waiting for the Coordinator&#x27;s decision until the prepare phase is complete.<br/> If the state is lost after prepare, it will not be applied even if the Coordinator decides to commit.</p></div><div lang="zh-CN"><p>这是参与者契约被破坏的一种模式。<br/> Workers 可以在准备阶段完成之前进行回滚，而无需等待 Coordinator 的决定。<br/> 如果在prepare后状态丢失，即使Coordinator决定commit也不会被应用。</p></div></div>

<blockquote>

<div class="bilingual-unit"><section class="jp-original" lang="ja"><p>💡Tips: <strong>MySQLのXA実装にみるprepareした状態の扱い</strong></p></section><div class="parallel-en" lang="en"><p>💡Tips: <strong> Handling of prepared state in MySQL&#x27;s XA implementation </strong></p></div><div lang="zh-CN"><p>💡提示：<strong> MySQL 的 XA 实现中准备状态的处理 </strong></p></div></div>

<div class="bilingual-unit"><section class="jp-original" lang="ja"><p>MySQLのXA実装の歴史が、このパターンのよい実例になります。</p></section><div class="parallel-en" lang="en"><p>The history of MySQL&#x27;s XA implementation provides a good illustration of this pattern.</p></div><div lang="zh-CN"><p>MySQL XA 实现的历史很好地说明了这种模式。</p></div></div>

<ul>

<li>

<span id="fnref:12"></span><div class="bilingual-unit"><section class="jp-original" lang="ja"><p>5.7.7より前は、PREPARED状態のXAトランザクションが、正常なシャットダウンやクライアントの切断でロールバックされていました<sup><a href="#fn:12">12</a></sup>。</p></section><div class="parallel-en" lang="en"><p>Prior to 5.7.7, XA transactions in PREPARED state were rolled back on graceful shutdown or client disconnection<sup><a href="#fn:12">12</a></sup>。</p></div><div lang="zh-CN"><p>在 5.7.7 之前，处于 PREPARED 状态的 XA 事务会在正常关闭或客户端断开连接时回滚<sup><a href="#fn:12">12</a></sup>。</p></div></div>

</li>

<li>

<span id="fnref:13"></span><div class="bilingual-unit"><section class="jp-original" lang="ja"><p>同じく5.7.7より前は、異常終了のあともPREPARED状態は残るものの、その内容をバイナリログに書けず、正しくレプリケーションできませんでした<sup><a href="#fn:13">13</a></sup>。</p></section><div class="parallel-en" lang="en"><p>Similarly, before 5.7.7, although the PREPARED state remained after an abnormal termination, the contents could not be written to the binary log and replication could not be performed correctly.<sup><a href="#fn:13">13</a></sup>。</p></div><div lang="zh-CN"><p>同样，在5.7.7之前，虽然异常终止后仍然保持PREPARED状态，但内容无法写入二进制日志，并且无法正确执行复制。<sup><a href="#fn:13">13</a></sup>。</p></div></div>

</li>

<li>

<span id="fnref:14"></span><div class="bilingual-unit"><section class="jp-original" lang="ja"><p>8.0.30より前は、XA PREPAREやXA COMMITなどの実行中に予期せず停止すると、サーバーとバイナリログが不整合になる可能性がありました<sup><a href="#fn:14">14</a></sup>。</p></section><div class="parallel-en" lang="en"><p>Prior to 8.0.30, an unexpected stop during execution such as XA PREPARE or XA COMMIT could result in inconsistent server and binary logs<sup><a href="#fn:14">14</a></sup>。</p></div><div lang="zh-CN"><p>在 8.0.30 之前，执行期间的意外停止（例如 XA PREPARE 或 XA COMMIT）可能会导致服务器和二进制日志不一致<sup><a href="#fn:14">14</a></sup>。</p></div></div>

</li>

</ul>

<div class="bilingual-unit"><section class="jp-original" lang="ja"><p>2つ目の例からは、元のWorkerがprepareした状態を保持していても、切り替え先のレプリカにその状態が引き継がれず、Workerの契約を守れなくなる可能性があると考えられます（リリースノートは、フェイルオーバー時の挙動には触れていません）。</p></section><div class="parallel-en" lang="en"><p>From the second example, even if the original Worker retains the prepared state, that state will not be inherited by the destination replica, and the worker&#x27;s contract may not be honored (the release notes do not mention the behavior during failover).</p></div><div lang="zh-CN"><p>从第二个示例来看，即使原始 Worker 保留了准备好的状态，该状态也不会被目标副本继承，并且 Worker 的契约可能不会得到遵守（发行说明没有提及故障转移期间的行为）。</p></div></div>

</blockquote>

### 安全但会阻塞的实现

<p><span class="jp-original" lang="ja">壊れないが止まるパターン</span><span class="parallel-en" lang="en">A pattern that doesn&#x27;t break but stops</span></p>

<div class="bilingual-unit"><section class="jp-original" lang="ja"><p>2つの契約は守られているものの、決定を読めなくなるパターンです。<br/>
代表的なのは、決定のログが1台のローカルディスクにしかなく、Coordinatorが停止している間はそのログを読めない構成です。<br/>
ログが残っていれば、Coordinatorが復旧したあとに決定を読み直して処理を再開できます。</p></section><div class="parallel-en" lang="en"><p>Although the two contracts are being followed, it is a pattern in which the decisions cannot be read.<br/> A typical configuration is one in which the decision log is located on only one local disk, and the log cannot be read while the Coordinator is stopped.<br/> If the log remains, you can reread the decisions and resume processing after the Coordinator is restored.</p></div><div lang="zh-CN"><p>尽管两份契约都在遵循，但这是一种无法读取决定的模式。<br/> 一种典型的配置是决策日志仅位于一个本地磁盘上，并且在协调者停止时无法读取该日志。<br/> 如果日志仍然存在，您可以在协调者恢复后重新读取决策并恢复处理。</p></div></div>

<span id="fnref:15"></span><div class="bilingual-unit"><section class="jp-original" lang="ja"><p>ScalarDBの論文では、Atomikosのオープンソース版がCoordinatorのログを各クライアントのローカルに書く点について、本番システムには適切でないと評価しています<sup><a href="#fn:15">15</a></sup>。</p></section><div class="parallel-en" lang="en"><p>The ScalarDB paper evaluates that the open source version of Atomikos writes Coordinator logs locally on each client, making it unsuitable for production systems.<sup><a href="#fn:15">15</a></sup>。</p></div><div lang="zh-CN"><p>ScalarDB论文评估，开源版本的Atomikos在每个客户端本地写入Coordinator日志，使其不适合生产系统。<sup><a href="#fn:15">15</a></sup>。</p></div></div>

<div class="bilingual-unit"><section class="jp-original" lang="ja"><p>ただし、ログそのものを失った場合は「止まる」では済みません。<br/>
たとえばコンテナの再作成でログが消え、Coordinatorが空の状態で再起動したとします。<br/>
Presumed Abortで回復する実装では、回復処理がprepare済みのトランザクションを「ログに記録がない」としてabortします（Narayanaの回復処理の実装では、再起動後のノード識別子が元と同じ場合）。<br/>
すでにcommitを受け取ったWorkerがいれば、結果が食い違います。<br/>
これは「決定がメモリにしかない」パターンと同じ仕組みで、壊れるケースです。</p></section><div class="parallel-en" lang="en"><p>However, if you lose the log itself, &quot;stopping&quot; will not suffice.<br/> For example, suppose the logs disappear when the container is recreated, and the Coordinator is restarted with an empty state.<br/> In implementations that recover with Presumed Abort, the recovery process aborts the prepared transaction as &quot;no log record&quot; (in Narayana&#x27;s recovery process implementation, if the node identifier after restart is the same as the original).<br/> If there is a Worker that has already received a commit, the results will be different.<br/> This is the same mechanism as the &quot;decision is only in memory&quot; pattern, and it breaks.</p></div><div lang="zh-CN"><p>但是，如果您丢失了日志本身，“停止”是不够的。<br/> 例如，假设重新创建容器时日志消失，并且协调者以空状态重新启动。<br/> 在使用假定中止进行恢复的实现中，恢复过程将准备好的事务作为“无日志记录”中止（在Narayana的恢复过程实现中，如果重新启动后的节点标识符与原始节点标识符相同）。<br/> 如果有一个Worker已经收到了commit，结果就会不同。<br/> 这与“决策仅存在于内存中”模式的机制相同，但它会被打破。</p></div></div>

<blockquote>

<div class="bilingual-unit"><section class="jp-original" lang="ja"><p>💡Tips: <strong>コンテナ環境でのトランザクションログの置き場所</strong></p></section><div class="parallel-en" lang="en"><p>💡Tips: <strong> Location of transaction log in container environment </strong></p></div><div lang="zh-CN"><p>💡提示：<strong> 事务日志在容器环境中的位置 </strong></p></div></div>

<div class="bilingual-unit"><section class="jp-original" lang="ja"><p>WildFly Operatorのドキュメントは、EmptyDirはXAトランザクションの処理には特に安全でないとして、永続ボリュームかJDBCストアの利用を求めています。</p></section><div class="parallel-en" lang="en"><p>The WildFly Operator documentation states that EmptyDir is not particularly secure for processing XA transactions and requires the use of persistent volumes or JDBC stores.</p></div><div lang="zh-CN"><p>WildFly Operator 文档指出，EmptyDir 对于处理 XA 事务并不是特别安全，并且需要使用持久卷或 JDBC 存储。</p></div></div>

<div class="bilingual-unit"><section class="jp-original" lang="ja"><p>Narayanaのドキュメントも、オブジェクトストアの内容を消すと、結果が不確定なトランザクションを解決できなくなると警告しています。<br/>
Narayanaのドキュメントは、ログがなければトランザクションはrollbackされたとみなす（presumed abort）と書いています。<br/>
同梱の設定ファイルやWildFlyの既定では、自ノードの識別子を持つprepare済みのトランザクションのうち、ログに記録がないものを、安全のための間隔（既定では20秒）を越えて見え続けた場合にロールバックします。<br/>
識別子が一致しないものには手を付けず、結果が不確定なまま残ります。</p></section><div class="parallel-en" lang="en"><p>Narayana&#x27;s documentation also warns that erasing the contents of the object store makes it impossible to resolve transactions with indeterminate outcomes.<br/> The Narayana documentation says that if there are no logs, the transaction is assumed to have been rolled back (presumed abort).<br/> In the included configuration file and WildFly&#x27;s default, prepared transactions with the local node&#x27;s identifier that are not recorded in the log will be rolled back if they remain visible for longer than a safety interval (20 seconds by default).<br/> Those with unmatched identifiers are left untouched, leaving the results indeterminate.</p></div><div lang="zh-CN"><p>Narayana 的文档还警告说，删除对象存储的内容将导致无法解决结果不确定的事务。<br/> Narayana 文档称，如果没有日志，则假定事务已回滚（假定中止）。<br/> 在包含的配置文件和 WildFly 的默认设置中，未记录在日志中的具有本地节点标识符的准备好的事务，如果它们保持可见的时间超过安全间隔（默认为 20 秒），则将回滚。<br/> 那些具有不匹配标识符的内容将保持不变，从而导致结果不确定。</p></div></div>

</blockquote>

### 恢复过程破坏安全性

<p><span class="jp-original" lang="ja">回復処理で壊れるパターン</span><span class="parallel-en" lang="en">Patterns that break during recovery processing</span></p>

<div class="bilingual-unit"><section class="jp-original" lang="ja"><p>決定もprepareした状態も正しく永続化されているのに、回復の実装が「決定は一度だけ確定し、誰が読んでも同じ」という契約を破ってしまうパターンです。<br/>
TiKVとScalarDBには、回復処理とほかの処理との競合に対処した例があります。</p></section><div class="parallel-en" lang="en"><p>This is a pattern in which the decision and the prepared state are correctly persisted, but the implementation of recovery breaks the contract that ``the decision is finalized only once and is the same no matter who reads it.&#x27;&#x27;<br/> TiKV and ScalarDB have examples of dealing with conflicts between recovery processing and other processing.</p></div><div lang="zh-CN"><p>这是一种模式，其中决策和准备状态被正确持久化，但是恢复的实现打破了“决策仅最终确定一次，并且无论谁读取它都是相同的”的契约。<br/> TiKV 和 ScalarDB 都有处理恢复处理和其他处理之间冲突的例子。</p></div></div>

<ul>

<li>

<div class="bilingual-unit"><section class="jp-original" lang="ja"><p><strong>回復と通常のコミットの競合</strong>：TiKVの悲観的トランザクションでは、primaryのロールバック記録が集約で消えることがありました。そのあとに遅れたロック取得やprewriteが届くと、secondaryがロールバック済みでもコミットが成功しえたため、primaryのロールバック記録を保護する修正が入っています（<a href="https://github.com/tikv/tikv/pull/5575">tikv/tikv #5575</a>）。</p></section><div class="parallel-en" lang="en"><p><strong> Conflict between recovery and normal commit </strong>: In TiKV pessimistic transactions, rollback records on the primary could disappear in aggregation. If a delayed lock acquisition or prewrite arrives after that, the commit could succeed even if the secondary has been rolled back, so a fix is ​​included to protect the rollback record of the primary (<a href="https://github.com/tikv/tikv/pull/5575"> tikv/tikv #5575 </a>).</p></div><div lang="zh-CN"><p><strong> 恢复和正常提交之间的冲突 </strong>：在 TiKV 悲观事务中，主节点上的回滚记录可能会在聚合中消失。如果在此之后延迟的锁获取或预写到达，即使辅助数据库已回滚，提交也可能成功，因此包含一个修复程序来保护主数据库的回滚记录（<a href="https://github.com/tikv/tikv/pull/5575"> tikv/tikv #5575 </a>）。</p></div></div>

</li>

<li>

<span id="fnref:16"></span><div class="bilingual-unit"><section class="jp-original" lang="ja"><p><strong>決定レコードの削除</strong>：ScalarDB 3.19では、クリーンアップ（finishTransaction）でCoordinatorテーブルの決定レコードを削除する機能が入り、同じリリースで、削除されたあとも回復と読み取りが正しく動くようにする処理も入っています<sup><a href="#fn:16">16</a></sup>。</p></section><div class="parallel-en" lang="en"><p><strong>Delete decision record</strong>: In ScalarDB 3.19, cleanup (finishTransaction) includes the ability to delete decision records in the Coordinator table, and in the same release, it also includes processing to ensure that recovery and reads work correctly even after deletion.<sup><a href="#fn:16">16</a></sup>。</p></div><div lang="zh-CN"><p><strong>删除决策记录</strong>：在ScalarDB 3.19中，清理（finishTransaction）包括删除Coordinator表中的决策记录的功能，在同一版本中，它还包括处理以确保即使删除后恢复和读取也能正常工作。<sup><a href="#fn:16">16</a></sup>。</p></div></div>

</li>

</ul>

<blockquote>

<div class="bilingual-unit"><section class="jp-original" lang="ja"><p>💡Tips: <strong>回復処理の問題</strong></p></section><div class="parallel-en" lang="en"><p>💡Tips: <strong> Recovery processing problem </strong></p></div><div lang="zh-CN"><p>💡提示：<strong>恢复处理问题</strong></p></div></div>

<span id="fnref:17"></span><div class="bilingual-unit"><section class="jp-original" lang="ja"><p>ScalarDB 3.19（と同日の3.16〜3.18系のパッチ）では、読み取りに関する問題も修正されました。<br/>
lazy recoveryと並行して書き込みトランザクションがコミットすると、そのレコードを読んだ側にコミット前の古い値が返ることがありました<sup><a href="#fn:17">17</a></sup>。<br/>
これは原子性とは別の問題ですが、回復処理がほかの処理と競合しやすいことを示す例です。</p></section><div class="parallel-en" lang="en"><p>ScalarDB 3.19 (and the 3.16-3.18 patches from the same day) also fixed read issues. <br/> When a write transaction commits in parallel with lazy recovery, readers of the record could receive the old value before the commit <sup><a href="#fn:17">17</a></sup> . <br/> This is a separate issue from atomicity, but it is an example of how recovery processing can easily conflict with other processing.</p></div><div lang="zh-CN"><p>ScalarDB 3.19（以及同一天的 3.16-3.18 补丁）也修复了读取问题。 <br/> 当写事务与延迟恢复并行提交时，记录的读取器可以在提交 <sup><a href="#fn:17">17</a></sup> 之前收到旧值。 <br/> 这是与原子性不同的一个问题，但它是恢复处理如何容易与其他处理发生冲突的示例。</p></div></div>

</blockquote>

#### elastickv 遇到的恢复问题

<p><span class="jp-original" lang="ja">elastickvで経験した回復処理の問題</span><span class="parallel-en" lang="en">Recovery processing issues experienced with elastickv</span></p>

<div class="bilingual-unit"><section class="jp-original" lang="ja"><p>私が開発しているRaftベースのKVS、elastickvでも、2PCの回復処理で問題が起きました。<br/>
本番で発生したのは、同じトランザクションへのabortが繰り返されると、書き込み競合のエラーになる問題です。<br/>
調査と修正の過程では、決定の扱いとキーの後始末について、別の問題も見つかりました。<br/>
修正は <a href="https://github.com/bootjp/elastickv/pull/581">PR #581</a> です。</p></section><div class="parallel-en" lang="en"><p>Even with the Raft-based KVS, elasticv, that I am developing, a problem occurred with the 2PC recovery process. <br/> An issue that occurred in production was a write conflict error when aborts to the same transaction were repeated. <br/> During the investigation and remediation process, additional issues were identified with the handling of decisions and key cleanup. <br/> The fix is ​​<a href="https://github.com/bootjp/elastickv/pull/581"> PR #581 </a>.</p></div><div lang="zh-CN"><p>即使使用我正在开发的基于Raft的KVS，elasticv，2PC恢复过程也出现了问题。 <br/> 生产中出现的问题是重复中止同一事务时出现写入冲突错误。 <br/> 在调查和修复过程中，在决策处理和密钥清理方面发现了其他问题。 <br/> 修复是 <a href="https://github.com/bootjp/elastickv/pull/581"> PR #581 </a>。</p></div></div>

<div class="bilingual-unit"><section class="jp-original" lang="ja"><p>elastickvの2PCは後述のTiDBと同じくPercolator型です。<br/>
トランザクションの決定の置き場所になるキーをprimary、それ以外のキーをsecondaryと呼びます。<br/>
abortしたトランザクションについては、primaryにロールバック記録を残し、対象キーのロックとintent（未確定の書き込み）を削除します。</p></section><div class="parallel-en" lang="en"><p>elastickv&#x27;s 2PC is a Percolator type like TiDB described below.<br/> The key that stores transaction decisions is called the primary, and the other keys are called secondary.<br/> For the aborted transaction, a rollback record is left on the primary and the lock and intent (uncommitted write) of the target key are deleted.</p></div><div lang="zh-CN"><p>elastickv 的 2PC 是 Percolator 类型，类似于下面描述的 TiDB。<br/> 存储事务决策的键称为主键，其他键称为辅助键。<br/> 对于中止的事务，会在主数据库上留下回滚记录，并删除目标键的锁和意图（未提交的写入）。</p></div></div>

<div class="bilingual-unit"><section class="jp-original" lang="ja"><p>elastickvでは、lock resolverと呼ぶ処理が、残っているロックを見つけて、primaryの状態に合わせて片付けます。<br/>
ところが、lock resolverや再送によって同じabortが再び届くと、ロールバック記録をもう一度書き、削除済みのロックとintentを再び削除しようとします。<br/>
MVCCはこれらの操作を書き込み競合（write conflict）と判定し、エラーを返していました。</p></section><div class="parallel-en" lang="en"><p>In elastickv, a process called lock resolver finds remaining locks and cleans them up according to the state of the primary.<br/> However, if the same abort is received again by the lock resolver or retransmission, it will write the rollback record again and try to delete the deleted lock and intent again.<br/> MVCC would treat these operations as write conflicts and return an error.</p></div><div lang="zh-CN"><p>在elastickv中，一个称为锁解析器的进程会查找剩余的锁并根据主节点的状态清理它们。<br/> 然而，如果锁解析器再次收到相同的中止或重传，它将再次写入回滚记录，并再次尝试删除已删除的锁和意图。<br/> MVCC 会将这些操作视为写入冲突并返回错误。</p></div></div>

<div class="bilingual-unit"><section class="jp-original" lang="ja"><p>この問題に対して、「ロールバック記録があればabort済みなので、処理を省略する」と直すだけでは不十分でした。<br/>
primaryだけを対象にしたabortが先に完了し、そのあとにsecondaryのロックを片付けるabortが届く場合があるためです。<br/>
ロールバック記録だけを見て後者を省略すると、primaryと同じシャードにあるsecondaryのロックとintentが残ってしまいます。<br/>
そこで、ロールバック記録の再書き込みは省略しつつ、各キーの後始末は個別に判定する実装にしました。</p></section><div class="parallel-en" lang="en"><p>To solve this problem, simply saying, ``If there is a rollback record, it has been aborted, so we will skip the process&#x27;&#x27; was not enough.<br/> This is because an abort targeting only the primary may complete first, followed by an abort that cleans up the locks on the secondary.<br/> If you only look at the rollback records and omit the latter, you will be left with the lock and intent of the secondary in the same shard as the primary.<br/> Therefore, we implemented an implementation that skips rewriting the rollback record and determines the cleanup of each key individually.</p></div><div lang="zh-CN"><p>为了解决这个问题，仅仅说“如果有回滚记录，那么它已经被中止，所以我们将跳过该过程”是不够的。<br/> 这是因为仅针对主数据库的中止可能会首先完成，然后是清除辅助数据库上的锁的中止。<br/> 如果您只查看回滚记录并忽略后者，那么您将在与主分片相同的分片中留下辅助分片的锁和意图。<br/> 因此，我们实现了一种跳过重写回滚记录并单独确定每个键的清理的实现。</p></div></div>

<figure><a href="/reposts/0289/diagram-07.svg"><img loading="lazy" src="/reposts/0289/diagram-07.svg" alt="图 7" /></a><figcaption><a href="/reposts/0289/diagram-07.mmd">Mermaid</a></figcaption></figure>

<details><summary>图中文字对照</summary><ul><li><span class="jp-original" lang="ja">primaryとsecondaryを同じシャードに持つ</span><span class="parallel-en" lang="en">Have primary and secondary on the same shard</span><br/><span lang="zh-CN">在同一个分片上拥有主要和次要</span></li><li><span class="jp-original" lang="ja">回復側</span><span class="parallel-en" lang="en">recovery side</span><br/><span lang="zh-CN">恢复侧</span></li><li><span class="jp-original" lang="ja">(lock resolverなど)</span><span class="parallel-en" lang="en">(lock resolver etc.)</span><br/><span lang="zh-CN">（锁定解析器等）</span></li><li><span class="jp-original" lang="ja">ロールバック記録を書き、primaryのロックとintentを削除</span><span class="parallel-en" lang="en">Write rollback record and remove primary lock and intent</span><br/><span lang="zh-CN">写入回滚记录并删除主锁和意图</span></li><li><span class="jp-original" lang="ja">ロールバック記録があるので、処理全体を省略 🟥</span><span class="parallel-en" lang="en">Since there is a rollback record, you can skip the entire process 🟥</span><br/><span lang="zh-CN">由于有回滚记录，所以可以跳过整个过程🟥</span></li><li><span class="jp-original" lang="ja">各キーの後始末を個別に判定 🟢</span><span class="parallel-en" lang="en">Determine what happens after each key individually 🟢</span><br/><span lang="zh-CN">分别确定每个按键后会发生什么 🟢</span></li><li><span class="jp-original" lang="ja">[省略するだけの修正案]</span><span class="parallel-en" lang="en">[Suggested amendment to omit]</span><br/><span lang="zh-CN">[建议修改省略]</span></li><li><span class="jp-original" lang="ja">[実際の修正]</span><span class="parallel-en" lang="en">[Actual fix]</span><br/><span lang="zh-CN">[实际修复]</span></li><li><span class="jp-original" lang="ja">abort (対象: primaryのみ)</span><span class="parallel-en" lang="en">abort (target: primary only)</span><br/><span lang="zh-CN">中止（目标：仅主要）</span></li><li><span class="jp-original" lang="ja">abort (対象: secondaryのみ)</span><span class="parallel-en" lang="en">abort (target: secondary only)</span><br/><span lang="zh-CN">中止（目标：仅次要）</span></li><li><span class="jp-original" lang="ja">成功 (secondaryのロックとintentが残る)</span><span class="parallel-en" lang="en">Success (secondary lock and intent remain)</span><br/><span lang="zh-CN">成功（二级锁和意图仍然存在）</span></li><li><span class="jp-original" lang="ja">成功 (secondaryのロックとintentも削除)</span><span class="parallel-en" lang="en">Success (also removes secondary lock and intent)</span><br/><span lang="zh-CN">成功（还删除了辅助锁和意图）</span></li><li><span class="jp-original" lang="ja">elastickvでabortがキーごとに分かれて届いたケース</span><span class="parallel-en" lang="en">A case where abort is received separately for each key in elastickv</span><br/><span lang="zh-CN">elastickv中每个key单独接收abort的情况</span></li></ul></details>

<div class="bilingual-unit"><section class="jp-original" lang="ja"><p>図の（1）でprimaryだけのabortが済んだあとに、（2）でsecondaryだけのabortが届きます。<br/>
ロールバック記録だけを見て省略すると、（3）で成功は返るものの、secondaryのロックとintentが残ります。<br/>
実際の修正では、（4）でsecondaryの後始末まで終えます。</p></section><div class="parallel-en" lang="en"><p>After the primary-only abort is completed in (1) in the diagram, the secondary-only abort is received in (2).<br/> If you only look at the rollback record and omit it, (3) will return success, but the secondary lock and intent will remain.<br/> In the actual modification, finish cleaning up the secondary in (4).</p></div><div lang="zh-CN"><p>在图中的(1)中完成仅主要中止之后，在(2)中接收到仅次要中止。<br/> 如果只看回滚记录而忽略它，(3)将返回成功，但辅助锁和意图将保留。<br/> 实际修改时，完成(4)中的二次清理。</p></div></div>

<div class="bilingual-unit"><section class="jp-original" lang="ja"><p>もう1つ見つかったのは、abortのあとに遅れて届くcommitを拒否するガードの不足です。<br/>
abort側にはcommit済みかを確認する処理があった一方で、commit側にはロールバック済みかを確認する処理がありませんでした。<br/>
そのため、同じトランザクションのロールバック記録とcommit記録が共存しうる実装になっていました。<br/>
lock resolverはprimaryの状態をcommit記録、ロールバック記録の順に確認します。<br/>
両方の記録があると、lock resolverは先にcommit記録を見つけます。<br/>
その結果、primaryはabort済みなのに、secondaryだけがcommitされる可能性がありました。<br/>
つまり、この記事でいう「壊れる」状態につながる実装でした（本番で食い違いが起きたわけではありません）。</p></section><div class="parallel-en" lang="en"><p>Another thing we found was a lack of a guard that rejects commits that arrive late after an abort.<br/> While there was a process on the abort side to check whether the commit had been completed, there was no process on the commit side to check whether the rollback had been completed.<br/> Therefore, the implementation was such that rollback records and commit records for the same transaction could coexist.<br/> The lock resolver checks the state of the primary in the order of commit record and rollback record.<br/> If both records are present, the lock resolver will find the commit record first.<br/> As a result, there was a possibility that only the secondary would be committed even though the primary had already been aborted.<br/> In other words, it was an implementation that led to the &quot;broken&quot; state referred to in this article (not that there was a discrepancy in production).</p></div><div lang="zh-CN"><p>我们发现的另一件事是缺乏一个警卫来拒绝中止后较晚到达的提交。<br/> 虽然 abort 端有一个进程来检查提交是否已完成，但 commit 端没有进程来检查回滚是否已完成。<br/> 因此，实现是同一事务的回滚记录和提交记录可以共存。<br/> 锁解析器按照提交记录和回滚记录的顺序检查主节点的状态。<br/> 如果两条记录都存在，锁解析器将首先找到提交记录。<br/> 因此，即使主数据库已经中止，也有可能只有辅助数据库会被提交。<br/> 换句话说，正是一个实现导致了本文中提到的“破碎”状态（并不是说生产上存在差异）。</p></div></div>

<figure><a href="/reposts/0289/diagram-08.svg"><img loading="lazy" src="/reposts/0289/diagram-08.svg" alt="图 8" /></a><figcaption><a href="/reposts/0289/diagram-08.mmd">Mermaid</a></figcaption></figure>

<details><summary>图中文字对照</summary><ul><li><span class="jp-original" lang="ja">回復側</span><span class="parallel-en" lang="en">recovery side</span><br/><span lang="zh-CN">恢复侧</span></li><li><span class="jp-original" lang="ja">(lock resolverなど)</span><span class="parallel-en" lang="en">(lock resolver etc.)</span><br/><span lang="zh-CN">（锁定解析器等）</span></li><li><span class="jp-original" lang="ja">commitを送る前に遅延</span><span class="parallel-en" lang="en">delay before sending commit</span><br/><span lang="zh-CN">发送提交之前延迟</span></li><li><span class="jp-original" lang="ja">ロールバック記録を書く</span><span class="parallel-en" lang="en">write rollback record</span><br/><span lang="zh-CN">写入回滚记录</span></li><li><span class="jp-original" lang="ja">commit側はロールバック済みかを確認しない 🟥</span><span class="parallel-en" lang="en">The commit side does not check whether it has been rolled back 🟥</span><br/><span lang="zh-CN">commit端不检查是否已回滚🟥</span></li><li><span class="jp-original" lang="ja">[修正前]</span><span class="parallel-en" lang="en">[Before modification]</span><br/><span lang="zh-CN">【修改前】</span></li><li><span class="jp-original" lang="ja">[修正後]</span><span class="parallel-en" lang="en">[After modification]</span><br/><span lang="zh-CN">【修改后】</span></li><li><span class="jp-original" lang="ja">abort (対象: primary)</span><span class="parallel-en" lang="en">abort (target: primary)</span><br/><span lang="zh-CN">中止（目标：主要）</span></li><li><span class="jp-original" lang="ja">commit (遅れて到着)</span><span class="parallel-en" lang="en">commit (arrived late)</span><br/><span lang="zh-CN">提交（迟到）</span></li><li><span class="jp-original" lang="ja">成功 (ロールバック記録とcommit記録が共存しうる)</span><span class="parallel-en" lang="en">Success (rollback record and commit record can coexist)</span><br/><span lang="zh-CN">成功（回滚记录和提交记录可以共存）</span></li><li><span class="jp-original" lang="ja">拒否 (ロールバック記録がある) 🟢</span><span class="parallel-en" lang="en">Rejected (rollback recorded) 🟢</span><br/><span lang="zh-CN">被拒绝（已记录回滚）🟢</span></li><li><span class="jp-original" lang="ja">elastickvでabortのあとにcommitが遅れて届いたケース</span><span class="parallel-en" lang="en">A case where commit arrives late after abort in elastickv</span><br/><span lang="zh-CN">elastickv中abort后commit晚到的情况</span></li></ul></details>

<div class="bilingual-unit"><section class="jp-original" lang="ja"><p>図の（1）のabortのあとに（2）のcommitが遅れて届くと、修正前はロールバック済みかを確認しないため、（3）で成功していました。<br/>
修正ではcommit側にロールバック記録の確認を追加し、（4）で拒否するようにしました。<br/>
あわせて、冪等な再実行の経路を足すにあたり、その経路でもabort側のcommit記録の確認を行うようにしています。<br/>
これで、同じトランザクションに両方の記録が存在しないことを、両側で保証しています。</p></section><div class="parallel-en" lang="en"><p>Before the modification, if the commit (2) arrived late after the abort (1) in the diagram, it would not check whether the rollback had been completed, so (3) would succeed.<br/> In the modification, we added confirmation of the rollback record on the commit side and rejected it in (4).<br/> In addition, when adding up idempotent re-execution paths, we also check the commit record on the abort side for that path.<br/> This guarantees on both sides that both records do not exist for the same transaction.</p></div><div lang="zh-CN"><p>修改之前，如果图中commit(2)晚于abort(1)之后到达，则不会检查回滚是否完成，因此(3)会成功。<br/> 修改中我们在commit端添加了回滚记录的确认，并在(4)中拒绝。<br/> 另外，在累加幂等重执行路径时，我们还会检查该路径的 abort 端的提交记录。<br/> 这可以保证双方在同一笔事务中不存在两条记录。</p></div></div>

<div class="bilingual-unit"><section class="jp-original" lang="ja"><p>この経験からも、「決定を一度確定したら覆さないこと」と「その決定に従ってすべてのキーを解決すること」は、別々に保証する必要があると分かります。<br/>
決定レコードが存在するだけでは、回復処理がすべて完了した証明にはなりません。</p></section><div class="parallel-en" lang="en"><p>This experience also shows that it is necessary to separately guarantee that ``a decision will not be reversed once it is finalized&#x27;&#x27; and ``that all keys will be resolved according to that decision.&#x27;&#x27;<br/> The mere existence of a decision record does not prove that the recovery process has been completed.</p></div><div lang="zh-CN"><p>这一经验还表明，有必要分别保证“决定一旦确定就不会被撤销”和“所有密钥都将根据该决定得到解决”。<br/> 仅仅存在决策记录并不能证明恢复过程已经完成。</p></div></div>

## 安全的 2PC 需要哪些条件

<p><span class="jp-original" lang="ja">壊れない2PCに必要なこと</span><span class="parallel-en" lang="en">What you need for an unbreakable 2PC</span></p>

<div class="bilingual-unit"><section class="jp-original" lang="ja"><p>ここまでの例と、後述するAsync CommitやParallel Commitsの例から、障害時にも参加者間で結果を一致させるための条件を整理できます。</p></section><div class="parallel-en" lang="en"><p>Using the examples up to this point and the examples of Async Commit and Parallel Commits described later, you can organize the conditions to ensure consistent results among participants even in the event of a failure.</p></div><div lang="zh-CN"><p>使用到目前为止的示例以及稍后描述的异步提交和并行提交的示例，您可以组织条件以确保参与者之间的结果一致，即使在发生故障时也是如此。</p></div></div>

<div class="bilingual-unit"><section class="jp-original" lang="ja"><p>まず、安全性のために必要な条件です。</p></section><div class="parallel-en" lang="en"><p>First, it is a necessary condition for safety.</p></div><div lang="zh-CN"><p>首先，它是安全的必要条件。</p></div></div>

<ul>

<li>

<div class="bilingual-unit"><section class="jp-original" lang="ja"><p>COMMITTEDを書けるのは、すべてのWorkerのprepareの完了を確かめた側だけであること（回復側でも、すべてのprepareを確かめられなければABORTEDしか書けない）</p></section><div class="parallel-en" lang="en"><p>Only the side that has confirmed the completion of prepare for all Workers can write COMMITTED (even on the recovery side, if it cannot confirm that all prepares have been completed, it can only write ABORTED)</p></div><div lang="zh-CN"><p>只有已经确认所有Worker的prepare完成的一方才可以写COMMITTED（即使在recovery侧，如果无法确认所有的prepare都已经完成，也只能写ABORTED）</p></div></div>

</li>

<li>

<div class="bilingual-unit"><section class="jp-original" lang="ja"><p>決定は線形化可能な条件付き書き込みと永続性を備えた場所で確定し、一度確定したら覆らないこと</p></section><div class="parallel-en" lang="en"><p>Decisions are committed in place with linearizable conditional writes and persistence, and once committed they cannot be reversed.</p></div><div lang="zh-CN"><p>决策通过可线性化的条件写入和持久性就地提交，并且一旦提交就无法逆转。</p></div></div>

</li>

<li>

<div class="bilingual-unit"><section class="jp-original" lang="ja"><p>決定の読み取り（条件付き書き込みに失敗したあとの読み直しを含む）も線形化可能であること</p></section><div class="parallel-en" lang="en"><p>Decision reads (including rereads after conditional writes fail) are also linearizable</p></div><div lang="zh-CN"><p>决策读取（包括条件写入失败后的重读）也是可线性化的</p></div></div>

</li>

<li>

<div class="bilingual-unit"><section class="jp-original" lang="ja"><p>決定が複数のレコードにまたがる条件になる場合は、未着の書き込みが条件を満たす形では書けなくなる状態を回復側が残して、条件を固定すること（TiKVは保護されたロールバック記録でprewriteを拒否し、CockroachDBはタイムスタンプキャッシュで書き込みのタイムスタンプを押し上げる）</p></section><div class="parallel-en" lang="en"><p>If the decision results in a condition that spans multiple records, the condition should be fixed by leaving a state where the recovery side can no longer write unarrived writes in a manner that satisfies the condition (TiKV rejects prewrites with protected rollback records, and CockroachDB pushes timestamps on writes with a timestamp cache).</p></div><div lang="zh-CN"><p>如果决策导致跨越多个记录的条件，则应通过保留恢复端无法再以满足条件的方式写入未到达的写入的状态来修复该条件（TiKV 拒绝使用受保护的回滚记录的预写入，并且 CockroachDB 使用时间戳缓存推送写入上的时间戳）。</p></div></div>

</li>

<li>

<div class="bilingual-unit"><section class="jp-original" lang="ja"><p>Workerに結果を送るのは、決定を永続化してからにすること</p></section><div class="parallel-en" lang="en"><p>Make the decision permanent before sending the result to the worker.</p></div><div lang="zh-CN"><p>在将结果发送给参与者之前，将决定永久化。</p></div></div>

</li>

<li>

<div class="bilingual-unit"><section class="jp-original" lang="ja"><p>Workerはprepareした状態を失わず、決定を知るまで自分では決めないこと</p></section><div class="parallel-en" lang="en"><p>Workers do not lose their prepared state and do not make decisions themselves until they know the decision.</p></div><div lang="zh-CN"><p>参与者不会失去准备状态，在知道决定之前不会自己做出决定。</p></div></div>

</li>

<li>

<div class="bilingual-unit"><section class="jp-original" lang="ja"><p>Workerは、適用済みの決定と矛盾する、遅れて届いた指示を拒否すること</p></section><div class="parallel-en" lang="en"><p>Workers may reject late-arriving instructions that conflict with previously applied decisions.</p></div><div lang="zh-CN"><p>参与者可能会拒绝与先前应用的决定相冲突的迟到指令。</p></div></div>

</li>

<li>

<div class="bilingual-unit"><section class="jp-original" lang="ja"><p>タイムアウトは決定の書き込みを試みるきっかけとし、線形化可能な条件付き書き込みが成功した時点で結果を確定すること</p></section><div class="parallel-en" lang="en"><p>The timeout triggers an attempt to write a decision, and the result is finalized once the linearizable conditional write is successful.</p></div><div lang="zh-CN"><p>超时会触发写入决策的尝试，一旦线性化条件写入成功，结果就会最终确定。</p></div></div>

</li>

<li>

<div class="bilingual-unit"><section class="jp-original" lang="ja"><p>メモリだけに保持するのは、失われても安全にabortできる状態に限ること</p></section><div class="parallel-en" lang="en"><p>Keeping only in memory is limited to a state that can be safely aborted even if it is lost.</p></div><div lang="zh-CN"><p>仅保留在内存中仅限于即使丢失也可以安全中止的状态。</p></div></div>

</li>

<li>

<div class="bilingual-unit"><section class="jp-original" lang="ja"><p>以上が、想定する障害（クラッシュ、ノードの喪失、分断）のすべてで成り立つこと</p></section><div class="parallel-en" lang="en"><p>The above holds true under all assumed failures (crash, node loss, partition)</p></div><div lang="zh-CN"><p>上述内容在所有假设的故障（崩溃、节点丢失、分区）下均成立</p></div></div>

</li>

</ul>

<div class="bilingual-unit"><section class="jp-original" lang="ja"><p>回復の方式によっては、次の条件も加わります。</p></section><div class="parallel-en" lang="en"><p>Depending on the recovery method, the following conditions may also apply:</p></div><div lang="zh-CN"><p>根据恢复方法的不同，以下条件也可能适用：</p></div></div>

<ul>

<li>

<div class="bilingual-unit"><section class="jp-original" lang="ja"><p>未確定のレコードを読んだ側が回復する方式（lazy recoveryなど）では、そのどのトランザクションも決定を読んで結果を確定できること</p></section><div class="parallel-en" lang="en"><p>In a method where the side that reads an indeterminate record recovers (such as lazy recovery), any transaction can read the decision and determine the result.</p></div><div lang="zh-CN"><p>在读取不确定记录的一方恢复的方法中（例如延迟恢复），任何事务都可以读取决策并确定结果。</p></div></div>

</li>

<li>

<div class="bilingual-unit"><section class="jp-original" lang="ja"><p>決定レコードを削除する方式では、すべてのWorkerがその決定を反映してから削除し、再送する側は決定レコードがないことを未確定として扱うこと</p></section><div class="parallel-en" lang="en"><p>In the method of deleting a decision record, all Workers reflect the decision before deleting it, and the resending side treats the absence of a decision record as unconfirmed.</p></div><div lang="zh-CN"><p>在删除决策记录的方法中，所有Worker在删除决策之前都会反映该决策，重发方将没有决策记录视为未确认。</p></div></div>

</li>

</ul>

<div class="bilingual-unit"><section class="jp-original" lang="ja"><p>この条件を安全性と可用性に分けて考えてみます。</p></section><div class="parallel-en" lang="en"><p>Let&#x27;s consider this condition separately in terms of safety and availability.</p></div><div lang="zh-CN"><p>让我们从安全性和可用性方面分别考虑这种情况。</p></div></div>

<ul>

<li>

<div class="bilingual-unit"><section class="jp-original" lang="ja"><p><strong>安全性（壊れないこと）</strong>：上の条件を満たす実装では、決定の置き場所が線形化可能な条件付き書き込みと読み取り、永続性を備え、Workerがprepareした状態を保持できれば、回復時にもすべてのWorkerが同じ決定を適用できる。</p></section><div class="parallel-en" lang="en"><p><strong> Safety (unbreakable) </strong>: In an implementation that satisfies the above conditions, if the decision location has linearizable conditional writes and reads, persistence, and the worker can maintain the prepared state, all workers can apply the same decision even during recovery.</p></div><div lang="zh-CN"><p><strong> 安全（牢不可破） </strong>：在满足上述条件的实现中，如果决策位置具有可线性化的条件写入和读取、持久性，并且工作线程可以保持准备状态，则所有工作线程即使在恢复期间也可以应用相同的决策。</p></div></div>

</li>

<li>

<div class="bilingual-unit"><section class="jp-original" lang="ja"><p><strong>可用性（処理を続けられること）</strong>：決定とprepareした状態を複製し、元のCoordinatorが応答しなくても別のプロセスが決定を読み書きできるようにすると、障害で処理が止まる場面を減らせる。</p></section><div class="parallel-en" lang="en"><p><strong> Availability (ability to continue processing) </strong>: By replicating the decision and the prepared state and allowing another process to read and write the decision even if the original Coordinator does not respond, you can reduce the number of instances where processing stops due to a failure.</p></div><div lang="zh-CN"><p><strong> 可用性（继续处理的能力） </strong>：通过复制决策和准备状态并允许另一个进程读取和写入决策（即使原始协调者没有响应），您可以减少由于故障而导致处理停止的实例数量。</p></div></div>

</li>

</ul>

<div class="bilingual-unit"><section class="jp-original" lang="ja"><p>ここでの永続性は、想定する障害のもとで決定が失われないことを指します。<br/>
ノードの喪失を想定するなら、決定を1台のディスクに書くだけでは足りず、同期的に複製する必要があります。<br/>
つまり複製には、ノードを失っても決定を失わないこと（安全性）と、Coordinatorが止まっても別のプロセスが決定を読み書きできること（可用性）の、2つの役割があります。<br/>
ただし同期複製だけでは足りず、フェイルオーバーのときに古いプライマリを確実に切り離せないと、ストレージの層で「2つのCoordinator」と同じ問題が起きます（ScalarDBの節で述べる合意の話です）。</p></section><div class="parallel-en" lang="en"><p>Persistence here refers to the fact that the decision is not lost under the expected failures.<br/> If we expect the loss of a node, it is not enough to write decisions to one disk; they must be replicated synchronously.<br/> In other words, replication serves two purposes: it ensures that decisions are not lost even if a node is lost (safety), and that decisions can be read and written by another process even if the Coordinator dies (availability).<br/> However, synchronous replication alone is not enough, and if you cannot reliably remove the old primary during failover, you will run into the same problem as &quot;two coordinators&quot; in the storage tier (this is the agreement discussed in the ScalarDB section).</p></div><div lang="zh-CN"><p>这里的持久性是指在预期的失败情况下决策不会丢失。<br/> 如果我们预计会丢失一个节点，那么将决策写入一个磁盘是不够的；它们必须同步复制。<br/> 换句话说，复制有两个目的：确保即使节点丢失，决策也不会丢失（安全性）；即使协调者死亡，决策也可以被另一个进程读取和写入（可用性）。<br/> 然而，仅同步复制是不够的，如果在故障转移期间无法可靠地删除旧的主数据库，那么您将遇到与存储层中的“两个协调者”相同的问题（这是 ScalarDB 部分中讨论的协议）。</p></div></div>

<span id="fnref:18"></span><span id="fnref:19"></span><span id="fnref:20"></span><div class="bilingual-unit"><section class="jp-original" lang="ja"><p>それでも、処理が必ず進むとは限りません。<br/>
FLPの結果が示すように、非同期システムでは、処理がいつまでも進まない実行を排除できないためです<sup><a href="#fn:18">18</a></sup>。<br/>
Paxosも安全性と可用性を分けて設計されています。<br/>
安全性はタイミングに頼らずに常に守り、時間（または乱数）に頼るのは処理を進めるためのリーダー選出だけです（論文はタイムアウトを例に挙げています）<sup><a href="#fn:19">19</a></sup>。<br/>
なお、ここでいう線形化可能性は、下位の置き場所が保証するものです。<br/>
その実装（Raftのリーダーのリースによる読み取りなど）が時刻の前提を持つかどうかは、別に確かめる必要があります。<br/>
Spannerの論文でも、Paxosの上で2PCを動かす効果を、可用性の問題を「緩和する」（mitigates）と表現しています<sup><a href="#fn:20">20</a></sup>。</p></section><div class="parallel-en" lang="en"><p>However, this does not guarantee that the process will proceed.<br/> This is because, as the FLP results show, asynchronous systems cannot eliminate executions that stall forever.<sup><a href="#fn:18">18</a></sup>。<br/> Paxos is also designed to separate security and availability.<br/> Safety is always maintained without relying on timing, and the only time that relies on time (or random numbers) is to select a leader to proceed with the process (the paper uses timeouts as an example).<sup><a href="#fn:19">19</a></sup>。<br/> Note that the linearizability here is guaranteed by the lower placement.<br/> You need to check separately whether the implementation (such as Raft&#x27;s Read with a leader Lease) has time assumptions.<br/> Spanner&#x27;s paper also describes the effect of running 2PC on Paxos as ``mitigates&#x27;&#x27; availability issues.<sup><a href="#fn:20">20</a></sup>。</p></div><div lang="zh-CN"><p>但是，这并不能保证该过程一定会继续进行。<br/> 这是因为，正如 FLP 结果所示，异步系统无法消除永远停滞的执行。<sup><a href="#fn:18">18</a></sup>。<br/> Paxos 的设计也将安全性和可用性分开。<br/> 安全始终是不依赖时间来维持的，唯一依赖时间（或随机数）的时间是选择一个领导者来继续该过程（本文以超时为例）。<sup><a href="#fn:19">19</a></sup>。<br/> 请注意，此处的线性度是由较低的位置保证的。<br/> 您需要单独检查实现（例如 Raft 的 Read with a Reader Lease）是否有时间假设。<br/> Spanner 的论文还描述了在 Paxos 上运行 2PC 的效果“缓解”了可用性问题。<sup><a href="#fn:20">20</a></sup>。</p></div></div>

## NewSQL 怎样保证 2PC 安全

<p><span class="jp-original" lang="ja">NewSQLはどのように2PCを安全にしているのか</span><span class="parallel-en" lang="en">How NewSQL makes 2PC secure</span></p>

### Spanner

<p><span class="jp-original" lang="ja">Spanner</span><span class="parallel-en" lang="en">Spanner</span></p>

<span id="fnref:21"></span><div class="bilingual-unit"><section class="jp-original" lang="ja"><p>Spannerでは、複数のPaxosグループにまたがるトランザクションについて、各グループのリーダーが協調して2PCを行います。<br/>
トランザクションマネージャーの状態は下層のPaxosグループに保存され、複製されます<sup><a href="#fn:21">21</a></sup>。</p></section><div class="parallel-en" lang="en"><p>With Spanner, the leaders of each group collaborate to perform 2PC for transactions that span multiple Paxos groups. The state of the <br/> transaction manager is stored and replicated in the underlying Paxos group <sup><a href="#fn:21">21</a></sup> .</p></div><div lang="zh-CN"><p>通过 Spanner，每个组的领导者可以协作对跨多个 Paxos 组的事务执行 2PC。 <br/> 事务管理器的状态存储并复制在底层 Paxos 组 <sup><a href="#fn:21">21</a></sup> 中。</p></div></div>

<div class="bilingual-unit"><section class="jp-original" lang="ja"><p>2つの契約はどちらもPaxosのログで守られています。</p></section><div class="parallel-en" lang="en"><p>Both contracts are protected by Paxos logs.</p></div><div lang="zh-CN"><p>两个契约均受 Paxos 日志保护。</p></div></div>

<ul>

<li>

<div class="bilingual-unit"><section class="jp-original" lang="ja"><p><strong>Workerの契約</strong>：Worker（Coordinator以外の参加グループ）のリーダーは、書き込みロックを取得し、prepareレコードをPaxosを通じて記録します。</p></section><div class="parallel-en" lang="en"><p><strong> Worker Contract </strong>: The leader of the Worker (participating group other than the Coordinator) acquires a write lock and records prepare records through Paxos.</p></div><div lang="zh-CN"><p><strong> Worker契约</strong>：Worker的Leader（Coordinator以外的参与组）获取写锁并通过Paxos记录准备记录。</p></div></div>

</li>

<li>

<div class="bilingual-unit"><section class="jp-original" lang="ja"><p><strong>Coordinatorの契約</strong>：Coordinatorのリーダーは、commitレコードをPaxosを通じて記録します。</p></section><div class="parallel-en" lang="en"><p><strong> Coordinator&#x27;s contract </strong>: Coordinator leader records commit records through Paxos.</p></div><div lang="zh-CN"><p><strong>协调者的契约</strong>：协调者leader通过Paxos记录commit记录。</p></div></div>

</li>

</ul>

<figure><a href="/reposts/0289/diagram-09.svg"><img loading="lazy" src="/reposts/0289/diagram-09.svg" alt="图 9" /></a><figcaption><a href="/reposts/0289/diagram-09.mmd">Mermaid</a></figcaption></figure>

<details><summary>图中文字对照</summary><ul><li><span class="jp-original" lang="ja">Workerの</span><span class="parallel-en" lang="en">Worker&#x27;s</span><br/><span lang="zh-CN">参与者的</span></li><li><span class="jp-original" lang="ja">Paxosグループ</span><span class="parallel-en" lang="en">Paxos Group</span><br/><span lang="zh-CN">帕克索斯集团</span></li><li><span class="jp-original" lang="ja">(リーダー)</span><span class="parallel-en" lang="en">(Leader)</span><br/><span lang="zh-CN">（领导者）</span></li><li><span class="jp-original" lang="ja">Coordinatorの</span><span class="parallel-en" lang="en">Coordinator</span><br/><span lang="zh-CN">协调者</span></li><li><span class="jp-original" lang="ja">prepare要求 (commitメッセージ) は</span><span class="parallel-en" lang="en">The prepare request (commit message) is</span><br/><span lang="zh-CN">准备请求（提交消息）是</span></li><li><span class="jp-original" lang="ja">クライアントが各リーダーに直接送る</span><span class="parallel-en" lang="en">Client sends directly to each leader</span><br/><span lang="zh-CN">客户端直接发送给每个领导者</span></li><li><span class="jp-original" lang="ja">書き込みロックを取得</span><span class="parallel-en" lang="en">acquire write lock</span><br/><span lang="zh-CN">获取写锁</span></li><li><span class="jp-original" lang="ja">リーダーが故障しても、新しいリーダーがPaxosのログから</span><span class="parallel-en" lang="en">Even if the leader fails, a new leader will be generated from Paxos logs.</span><br/><span lang="zh-CN">即使领导者失败，也会从 Paxos 日志中生成新的领导者。</span></li><li><span class="jp-original" lang="ja">prepareとcommitの記録を読み直す 🟢</span><span class="parallel-en" lang="en">Reread the prepare and commit records 🟢</span><br/><span lang="zh-CN">重读准备和提交记录🟢</span></li><li><span class="jp-original" lang="ja">prepareレコードを記録</span><span class="parallel-en" lang="en">record prepare record</span><br/><span lang="zh-CN">记录准备记录</span></li><li><span class="jp-original" lang="ja">Paxosで複製 🟢</span><span class="parallel-en" lang="en">Duplicate with Paxos 🟢</span><br/><span lang="zh-CN">使用 Paxos 复制 🟢</span></li><li><span class="jp-original" lang="ja">prepare完了</span><span class="parallel-en" lang="en">preparation completed</span><br/><span lang="zh-CN">准备工作完成</span></li><li><span class="jp-original" lang="ja">commitレコードを記録</span><span class="parallel-en" lang="en">record commit record</span><br/><span lang="zh-CN">记录提交记录</span></li><li><span class="jp-original" lang="ja">(タイムアウト時はabortを記録)</span><span class="parallel-en" lang="en">(Records abort when timeout occurs)</span><br/><span lang="zh-CN">（超时则记录中止）</span></li><li><span class="jp-original" lang="ja">commitを記録</span><span class="parallel-en" lang="en">record commit</span><br/><span lang="zh-CN">记录提交</span></li><li><span class="jp-original" lang="ja">Spannerの2PC</span><span class="parallel-en" lang="en">Spanner 2PC</span><br/><span lang="zh-CN">Spanner2件套</span></li></ul></details>

<div class="bilingual-unit"><section class="jp-original" lang="ja"><p>図の（1）のprepareレコードも、（4）のcommitレコードも、Paxosで複製されてから次に進みます。<br/>
そのため、どちらのリーダーが故障しても、新しいリーダーはログから状態を読み直せます。</p></section><div class="parallel-en" lang="en"><p>Both the prepare record in (1) and the commit record in (4) in the diagram are replicated in Paxos before proceeding to the next step.<br/> If either leader fails, its successor can reconstruct the state from the log.</p></div><div lang="zh-CN"><p>图中(1)中的prepare记录和(4)中的commit记录都在Paxos中复制，然后再进行下一步。<br/> 因此，无论哪一方的领导者发生故障，新领导者都可以从日志中重新读取状态。</p></div></div>

<span id="fnref:22"></span><div class="bilingual-unit"><section class="jp-original" lang="ja"><p>タイムアウトの使い方も先ほどの条件に沿っています。<br/>
他のWorkerを待ってタイムアウトした場合、Coordinatorのリーダーはabortを記録します<sup><a href="#fn:22">22</a></sup>。<br/>
この記録も、Paxosのログへの書き込みが成功して初めて決定になります。</p></section><div class="parallel-en" lang="en"><p>The usage of timeout also follows the previous conditions. If <br/> times out waiting for another Worker, the Coordinator&#x27;s leader will log an abort <sup><a href="#fn:22">22</a></sup> . <br/> This record is also determined only after the Paxos log is successfully written.</p></div><div lang="zh-CN"><p>超时的使用也遵循前面的条件。如果 <br/> 等待另一个 Worker 超时，协调者的领导者将记录中止 <sup><a href="#fn:22">22</a></sup> 。 <br/> 这条记录也是在Paxos日志写入成功后才确定的。</p></div></div>

<span id="fnref:23"></span><span id="fnref:24"></span><span id="fnref:25"></span><div class="bilingual-unit"><section class="jp-original" lang="ja"><p>一方、リーダーが持つ情報のすべてをPaxosで複製するわけではありません。<br/>
ロックの状態はリーダーのメモリにあり<sup><a href="#fn:23">23</a></sup>、ログに記録されるのはprepareのときです<sup><a href="#fn:24">24</a></sup>。<br/>
そのため、prepare前にロックを失ったWorkerはabortし、prepare済みのトランザクションのロックは、新しいリーダーが復元します<sup><a href="#fn:25">25</a></sup>。</p></section><div class="parallel-en" lang="en"><p>On the other hand, Paxos does not replicate all the information a leader has. The state of the <br/> lock is in the leader&#x27;s memory, <sup><a href="#fn:23">23</a></sup> , and logged when preparing <sup><a href="#fn:24">24</a></sup> . <br/> Therefore, the Worker that lost the lock before preparing will abort, and the new leader will restore the prepared transaction&#x27;s lock. <sup><a href="#fn:25">25</a></sup></p></div><div lang="zh-CN"><p>另一方面，Paxos 不会复制领导者拥有的所有信息。 <br/> 锁的状态位于领导者内存 <sup><a href="#fn:23">23</a></sup> 中，并在准备 <sup><a href="#fn:24">24</a></sup> 时记录。 <br/> 因此，在准备之前丢失锁的 Worker 将中止，新的领导者将恢复准备好的事务的锁。 <sup><a href="#fn:25">25</a></sup></p></div></div>

<blockquote>

<div class="bilingual-unit"><section class="jp-original" lang="ja"><p>💡Tips: <strong>Spannerのロックテーブル</strong></p></section><div class="parallel-en" lang="en"><p>💡Tips: <strong> Spanner lock table </strong></p></div><div lang="zh-CN"><p>💡温馨提示：<strong>Spanner锁表</strong></p></div></div>

<div class="bilingual-unit"><section class="jp-original" lang="ja"><p>論文によると、ロックテーブルはリーダーであるレプリカが保持しており、その状態はほとんどが揮発的（Paxosで複製されない）です。<br/>
ロックの扱いについて、論文は次のように述べています。</p></section><div class="parallel-en" lang="en"><p>According to the paper, the lock table is held by the leader replica, and its state is mostly volatile (not replicated by Paxos).<br/> Regarding the treatment of locks, the paper states:</p></div><div lang="zh-CN"><p>根据论文，锁表由领导者副本持有，其状态大部分是易失性的（不被 Paxos 复制）。<br/> 关于锁的处理，论文中指出：</p></div></div>

<blockquote>

<div class="bilingual-unit"><section class="jp-original" lang="ja"><p>Lock state is only logged during transaction prepare. If any locks have been lost before prepare (either due to deadlock avoidance, timeout, or a Paxos leader change), the participant aborts. ... In the event of a leader change, the new leader restores any lock state for prepared but uncommitted transactions before it accepts any new transactions.</p></section><div class="parallel-en" lang="en"><p>Lock state is only logged during transaction prepare. If any locks have been lost before prepare (either due to deadlock avoidance, timeout, or a Paxos leader change), the participant aborts. ... In the event of a leader change, the new leader restores any lock state for prepared but uncommitted transactions before it accepts any new transactions.</p></div><div lang="zh-CN"><p>仅在事务准备期间记录锁定状态。如果在准备之前丢失任何锁（由于避免死锁、超时或 Paxos 领导者变更），参与者将中止。 ...如果领导者发生变化，新领导者会在接受任何新事务之前恢复已准备但未提交的事务的所有锁定状态。</p></div></div>

</blockquote>

<div class="bilingual-unit"><section class="jp-original" lang="ja"><p><a href="https://research.google/pubs/spanner-googles-globally-distributed-database-2">Spanner: Google&#x27;s Globally-Distributed Database</a></p></section><div class="parallel-en" lang="en"><p><a href="https://research.google/pubs/spanner-googles-globally-distributed-database-2">Spanner: Google&#x27;s Globally-Distributed Database</a></p></div><div lang="zh-CN"><p><a href="https://research.google/pubs/spanner-googles-globally-distributed-database-2">Spanner：Google 的全球分布式数据库</a></p></div></div>

<span id="fnref:26"></span><div class="bilingual-unit"><section class="jp-original" lang="ja"><p>MITの分散システムの講義資料も、読み取りロックはPaxosで複製されないため、リーダーが故障すればabortになる、と同じ説明をしています<sup><a href="#fn:26">26</a></sup>。</p></section><div class="parallel-en" lang="en"><p>MIT&#x27;s Distributed Systems lecture material also explains the same thing: Read locks are not replicated with Paxos, so if the leader fails, it will abort. <sup><a href="#fn:26">26</a></sup>.</p></div><div lang="zh-CN"><p>MIT 的分布式系统讲座材料也解释了同样的事情：读锁不会用 Paxos 进行复制，因此如果领导者失败，它将中止。 <sup><a href="#fn:26">26</a></sup>。</p></div></div>

</blockquote>

<blockquote>

<div class="bilingual-unit"><section class="jp-original" lang="ja"><p>💡Tips: <strong>Spannerのリーダーのリースと時刻</strong></p></section><div class="parallel-en" lang="en"><p>💡Tips: <strong> Spanner leader lease and time </strong></p></div><div lang="zh-CN"><p>💡温馨提示：<strong> Spanner领导者租约及时间</strong></p></div></div>

<span id="fnref:27"></span><div class="bilingual-unit"><section class="jp-original" lang="ja"><p>Spannerは、各Paxosグループでリーダーのリース期間が互いに重ならないこと、つまりリーダーが同時に2つ存在しないことに依存しており、その保証にTrueTimeを用いています<sup><a href="#fn:27">27</a></sup>。<br/>
このリースの仕組みは、時計の誤差に上限があるという前提の上に成り立っています。<br/>
なお、論文は明示していませんが、この記事で扱う原子性は、prepareとcommitのレコードをPaxosのログに記録することで守られていて、この時刻の前提には依存しないと考えられます。<br/>
Paxosの安全性は、リーダーが同時に複数いても保たれるからです（これはSpanner論文ではなく、Paxos自体の性質です）。<br/>
ただし、この推論が成り立つのは、Paxosのログ上で先に確定した決定レコードに従う実装の場合です。<br/>
リースとTrueTimeが必要になるのは、原子性ではなく、タイムスタンプの単調性や外部整合性、そしてロックテーブルを効率よく管理することのためです。</p></section><div class="parallel-en" lang="en"><p>Spanner relies on the leader lease periods in each Paxos group to be non-overlapping, i.e. no two leaders exist at the same time, and uses TrueTime to guarantee this.<sup><a href="#fn:27">27</a></sup>。<br/> This lease mechanism is based on the premise that there is an upper limit to the clock&#x27;s error.<br/> Although the paper does not explicitly state this, the atomicity discussed in this article is protected by recording prepare and commit records in the Paxos log, and it is thought that it does not depend on this time assumption.<br/> Paxos remains secure even when there are multiple leaders at the same time (this is not a Spanner paper, but a property of Paxos itself).<br/> However, this reasoning holds true for implementations that follow previously established decision records on Paxos logs.<br/> Leases and TrueTime are needed not for atomicity, but for timestamp monotonicity, external consistency, and efficient management of lock tables.</p></div><div lang="zh-CN"><p>Spanner 依赖于每个 Paxos 组中的领导者租期不重叠，即没有两个领导者同时存在，并使用 TrueTime 来保证这一点。<sup><a href="#fn:27">27</a></sup>。<br/> 这种租用机制的前提是时钟误差有上限。<br/> 虽然论文没有明确说明这一点，但本文讨论的原子性是通过在 Paxos 日志中记录准备和提交记录来保护的，并且认为它不依赖于这个时间假设。<br/> 即使同时有多个领导者，Paxos 仍然安全（这不是 Spanner 论文，而是 Paxos 本身的属性）。<br/> 然而，这种推理对于遵循先前在 Paxos 日志上建立的决策记录的实现来说是正确的。<br/> 租约和 TrueTime 并不是为了原子性，而是为了时间戳单调性、外部一致性和锁表的高效管理。</p></div></div>

<div class="bilingual-unit"><section class="jp-original" lang="ja"><p>TrueTime APIと、分散システムで時刻を扱う難しさについては、以前こちらの記事に書きました。</p></section><div class="parallel-en" lang="en"><p>I previously wrote about the TrueTime API and the difficulties of handling time in distributed systems in this article.</p></div><div lang="zh-CN"><p>我之前在这篇文章中写过有关 TrueTime API 以及分布式系统中处理时间的困难的文章。</p></div></div>

<p><a href="https://techblog.hacomono.jp/entry/2024/12/18/000000">分散システムにおける一貫した時刻の取り扱いの課題と解決策 - Spanner TiDB CockroachDBに学ぶ - hacomono TECH BLOG</a></p>

<p><cite><a href="https://techblog.hacomono.jp/entry/2024/12/18/000000">techblog.hacomono.jp</a></cite></p>

</blockquote>

### TiDB

<p><span class="jp-original" lang="ja">TiDB</span><span class="parallel-en" lang="en">TiDB</span></p>

<span id="fnref:28"></span><div class="bilingual-unit"><section class="jp-original" lang="ja"><p>TiDBのトランザクションはGoogleのPercolatorをベースにしています。<br/>
Percolatorの2PCはクライアントが進めますが、論文にはクライアント側のログは登場しません。<br/>
Percolatorはクライアントの故障に備えて、書き込み対象のキーのうち1つをprimary keyに選びます（論文はprimary lockと呼び、primary key / secondary keyはTiDBの用語です）。<br/>
残りのキー（secondary key）のロックには、primary keyの位置を記録します。<br/>
論文は、primaryのロックをwriteレコードに置き換えた時点をcommit pointと呼んでいます<sup><a href="#fn:28">28</a></sup>。<br/>
論文のFigure 6の擬似コードでは、Coordinator役のクライアントが手元に持つのは、commitまでの書き込みを蓄えるバッファと開始タイムスタンプだけです。<br/>
決定はprimary keyから確認できるため、クライアントが停止しても失われません。</p></section><div class="parallel-en" lang="en"><p>TiDB transactions are based on Google&#x27;s Percolator. <br/> Percolator&#x27;s 2PC is carried out by the client, but the client side logs do not appear in the paper. <br/> Percolator selects one of the keys to be written as the primary key in case of client failure (the paper calls it primary lock, and primary key/secondary key are TiDB terms). <br/> Record the position of the primary key in the lock for the remaining keys (secondary keys). <br/> The paper calls the point at which the primary lock is replaced with a write record <sup><a href="#fn:28">28</a></sup> the commit point. In the pseudocode in Figure 6 of the <br/> paper, all the client in the role of Coordinator has on hand is a buffer that stores writes until commit and a start timestamp. <br/> The decision is visible from the primary key, so it is not lost even if the client goes down.</p></div><div lang="zh-CN"><p>TiDB 事务基于 Google 的 Percolator。 <br/> Percolator的2PC是由客户端进行的，但是客户端日志没有出现在论文中。 <br/> Percolator 选择其中一个要写入的键作为主键，以防客户端出现故障（论文称之为主锁，主键/辅助键是 TiDB 术语）。 <br/> 记录主钥匙在锁中的位置，以供其余钥匙（辅助钥匙）使用。 <br/> 论文将主锁被写入记录 <sup><a href="#fn:28">28</a></sup> 替换的点称为提交点。在 <br/> 论文的图 6 中的伪代码中，充当协调者角色的客户端手头上的所有内容都是一个缓冲区，用于存储提交之前的写入内容和开始时间戳。 <br/> 该决策从主键可见，因此即使客户端宕机也不会丢失。</p></div></div>

<div class="bilingual-unit"><section class="jp-original" lang="ja"><p>TiDBでは、primary keyのcommitが成功すればトランザクションはコミット済みとみなされ、残りのキーは非同期にcommitされます。<br/>
Async Commitを使わない通常の経路（後述）では、Raftで複製されるTiKV上のprimary keyへの1回の原子的な書き込みによって、決定が確定します。</p></section><div class="parallel-en" lang="en"><p>In TiDB, if the primary key commit is successful, the transaction is considered committed, and the remaining keys are committed asynchronously.<br/> In the normal path without Async Commit (described below), the decision is finalized by a single atomic write to the primary key on the TiKV that is replicated in Raft.</p></div><div lang="zh-CN"><p>在 TiDB 中，如果主键提交成功，则认为事务已提交，其余键异步提交。<br/> 在没有异步提交的正常路径中（如下所述），决策是通过对在 Raft 中复制的 TiKV 上的主键进行单个原子写入来完成的。</p></div></div>

<div class="bilingual-unit"><section class="jp-original" lang="ja"><p>Coordinator（TiDBサーバー）が途中でクラッシュした場合は、残されたロックを読んだ別のトランザクションがprimary keyの状態を問い合わせます。<br/>
コミット済みであれば前に進め、ロールバック済みか、ロックのTTLが切れていれば巻き戻します。<br/>
TTL内で生きているロックなら、原則として待ちます。</p></section><div class="parallel-en" lang="en"><p>If the Coordinator (TiDB server) crashes midway through, another transaction reads the remaining lock and queries the state of the primary key.<br/> If it has been committed, move forward; if it has been rolled back, or the lock&#x27;s TTL has expired, it will rewind.<br/> As a general rule, if the lock is alive within the TTL, it will wait.</p></div><div lang="zh-CN"><p>如果协调者（TiDB 服务器）中途崩溃，另一个事务会读取剩余的锁并查询主键的状态。<br/> 如果已经提交，就继续；如果已回滚，或者锁的 TTL 已过期，则会回滚。<br/> 作为一般规则，如果锁在 TTL 内处于活动状态，它将等待。</p></div></div>

<figure><a href="/reposts/0289/diagram-10.svg"><img loading="lazy" src="/reposts/0289/diagram-10.svg" alt="图 10" /></a><figcaption><a href="/reposts/0289/diagram-10.mmd">Mermaid</a></figcaption></figure>

<details><summary>图中文字对照</summary><ul><li><span class="jp-original" lang="ja">別のトランザクション</span><span class="parallel-en" lang="en">another transaction</span><br/><span lang="zh-CN">另一笔事务</span></li><li><span class="jp-original" lang="ja">TiDBサーバー</span><span class="parallel-en" lang="en">TiDB server</span><br/><span lang="zh-CN">TiDB 服务器</span></li><li><span class="jp-original" lang="ja">(Coordinator役)</span><span class="parallel-en" lang="en">(Coordinator role)</span><br/><span lang="zh-CN">（协调者角色）</span></li><li><span class="jp-original" lang="ja">(1)と(2)は並行に送られる</span><span class="parallel-en" lang="en">(1) and (2) are sent in parallel</span><br/><span lang="zh-CN">(1)和(2)并行发送</span></li><li><span class="jp-original" lang="ja">ここでコミットが確定</span><span class="parallel-en" lang="en">Commit is confirmed here</span><br/><span lang="zh-CN">此处确认提交</span></li><li><span class="jp-original" lang="ja">secondaryをcommitする</span><span class="parallel-en" lang="en">commit secondary</span><br/><span lang="zh-CN">提交次要</span></li><li><span class="jp-original" lang="ja">前にクラッシュ 🟥</span><span class="parallel-en" lang="en">Crash before 🟥</span><br/><span lang="zh-CN">之前崩溃过🟥</span></li><li><span class="jp-original" lang="ja">prewrite (primaryのロック)</span><span class="parallel-en" lang="en">prewrite (lock primary)</span><br/><span lang="zh-CN">预写（锁定主）</span></li><li><span class="jp-original" lang="ja">(primaryを指すロック)</span><span class="parallel-en" lang="en">(lock pointing to primary)</span><br/><span lang="zh-CN">（锁指向主）</span></li><li><span class="jp-original" lang="ja">(ロックをwriteレコードに置き換える) 🟢</span><span class="parallel-en" lang="en">(Replace lock with write record) 🟢</span><br/><span lang="zh-CN">（用写记录代替锁）🟢</span></li><li><span class="jp-original" lang="ja">読み取り</span><span class="parallel-en" lang="en">read</span><br/><span lang="zh-CN">读</span></li><li><span class="jp-original" lang="ja">ロックあり (primaryを指す)</span><span class="parallel-en" lang="en">With lock (points to primary)</span><br/><span lang="zh-CN">带锁（指向主）</span></li><li><span class="jp-original" lang="ja">primary keyの状態を確認</span><span class="parallel-en" lang="en">Check the status of primary key</span><br/><span lang="zh-CN">检查主键状态</span></li><li><span class="jp-original" lang="ja">コミット済み</span><span class="parallel-en" lang="en">committed</span><br/><span lang="zh-CN">致力于</span></li><li><span class="jp-original" lang="ja">secondaryのロックを</span><span class="parallel-en" lang="en">secondary lock</span><br/><span lang="zh-CN">二级锁</span></li><li><span class="jp-original" lang="ja">commitして前に進める 🟢</span><span class="parallel-en" lang="en">Commit and move forward 🟢</span><br/><span lang="zh-CN">提交并继续前进🟢</span></li><li><span class="jp-original" lang="ja">TiDB（Percolator）の2PCと回復</span><span class="parallel-en" lang="en">TiDB (Percolator) 2PC and recovery</span><br/><span lang="zh-CN">TiDB (Percolator) 2PC 和恢复</span></li></ul></details>

<div class="bilingual-unit"><section class="jp-original" lang="ja"><p>図の（3）でprimary keyのロックをwriteレコードに置き換えた時点で、コミットが確定します。<br/>
そのあとにTiDBサーバーがクラッシュしても、（4）でsecondary keyのロックを読んだ別のトランザクションが、（6）でprimary keyの状態を確認し、（8）で前に進めます。</p></section><div class="parallel-en" lang="en"><p>Commit is confirmed when the primary key lock is replaced with a write record in (3) in the diagram.<br/> Even if the TiDB server crashes after that, another transaction will read the lock on the secondary key in (4), check the state of the primary key in (6), and move forward in (8).</p></div><div lang="zh-CN"><p>当主键锁被图中(3)中的写入记录替换时，确认提交。<br/> 即使 TiDB 服务器在此之后崩溃，另一个事务也会在 (4) 中读取辅助键上的锁，在 (6) 中检查主键的状态，并在 (8) 中继续前进。</p></div></div>

<div class="bilingual-unit"><section class="jp-original" lang="ja"><p>ロックがタイムアウトしたときも、決定はprimary keyで確認できます。<br/>
通常のロックは、TTLが切れると、CheckTxnStatusなどのコマンドによってロールバックされることがあります。<br/>
TTL切れはロールバックを試みるきっかけにすぎず、結果はprimary keyへの書き込みで確定します。</p></section><div class="parallel-en" lang="en"><p>The decision can also be confirmed with the primary key when the lock times out.<br/> Regular locks may be rolled back by commands such as CheckTxnStatus when the TTL expires.<br/> TTL expiration is just a trigger to attempt a rollback, and the result is finalized by writing to the primary key.</p></div><div lang="zh-CN"><p>当锁超时时，也可以使用主键来确认该决定。<br/> 当 TTL 过期时，常规锁可以通过 CheckTxnStatus 等命令回滚。<br/> TTL过期只是尝试回滚的触发器，结果通过写入主键来最终确定。</p></div></div>

<blockquote>

<div class="bilingual-unit"><section class="jp-original" lang="ja"><p>💡Tips: <strong>Async Commitでは決定の形が変わる</strong></p></section><div class="parallel-en" lang="en"><p>💡Tips: <strong> Async Commit changes the shape of decisions </strong></p></div><div lang="zh-CN"><p>💡提示：<strong> 异步提交改变了 </strong> 决策的形状</p></div></div>

<div class="bilingual-unit"><section class="jp-original" lang="ja"><p>Async Commitでは、すべてのキーでprewriteが成功した時点で、コミットが確定します。</p></section><div class="parallel-en" lang="en"><p>With Async Commit, the commit is finalized when prewrite is successful for all keys.</p></div><div lang="zh-CN"><p>使用异步提交，当所有键的预写成功时，提交就会完成。</p></div></div>

<div class="bilingual-unit"><section class="jp-original" lang="ja"><p>回復時にコミットの成否を判断するには、各キーのロックに記録された情報が必要です。</p></section><div class="parallel-en" lang="en"><p>During recovery, the information recorded in each key lock is required to determine the success or failure of a commit.</p></div><div lang="zh-CN"><p>在恢复期间，需要每个键锁中记录的信息来确定提交的成功或失败。</p></div></div>

<div class="bilingual-unit"><section class="jp-original" lang="ja"><p>決定が「1つのレコードの値」から「複数のレコードにまたがる条件」に変わるわけです。</p></section><div class="parallel-en" lang="en"><p>The decision changes from &quot;value of one record&quot; to &quot;condition spanning multiple records&quot;.</p></div><div lang="zh-CN"><p>决策从“一条记录的值”更改为“跨越多个记录的条件”。</p></div></div>

<div class="bilingual-unit"><section class="jp-original" lang="ja"><p>primary keyのロックにすべてのsecondary keyの一覧を持たせる必要があり（回復側はそれを頼りにすべてのキーを調べます）、適用できるトランザクションの大きさには上限があります。<br/>
執筆時点（2026年12月）のclient-go（masterブランチ）の既定値では、キー数が256、キーの合計サイズが4KiBまでです。</p></section><div class="parallel-en" lang="en"><p>The primary key lock must have a list of all secondary keys (the recovery side relies on it to examine all keys), and there is an upper limit to the size of the transaction that can be applied.<br/> The default values for client-go (master branch) at the time of writing (December 2026) are 256 keys and a total key size of up to 4KiB.</p></div><div lang="zh-CN"><p>主键锁必须有所有辅助键的列表（恢复端依靠它来检查所有键），并且可以应用的事务大小有上限。<br/> 截至撰写本文时（2026 年 12 月），client-go（主分支）的默认值为 256 个密钥，总密钥大小最多为 4KiB。</p></div></div>

<div class="bilingual-unit"><section class="jp-original" lang="ja"><p>さらに、回復側は条件を読むだけでは足りません。<br/>
「揃っていない」と確認したあとに遅れたprewriteが届くと、条件が成立してしまうからです。<br/>
そのため回復側は、未着のprewriteを拒否する記録（ロールバック記録）を書いて、条件を固定する必要があります。<br/>
先ほど挙げたTiKVの修正（<a href="https://github.com/tikv/tikv/pull/5575">#5575</a>、2019年）は、悲観的トランザクションのprimaryで同じ種類の問題（ロールバック記録が集約で消え、遅れたロック取得やprewriteが通る）を直したものです（その後、2024年の<a href="https://github.com/tikv/tikv/pull/16621">tikv/tikv #16621</a>で、CheckTxnStatusが書くロールバック記録について、楽観的トランザクションのprimaryにも広げられています）。<br/>
Async Commit（2020〜2021年に実装）で回復側が未着のprewriteを拒否するときも、同じように保護されたロールバック記録を書いて条件を固定しています。</p></section><div class="parallel-en" lang="en"><p>Furthermore, it is not enough for the recovering party to simply read the terms.<br/> This is because if a delayed prewrite arrives after confirming that the items are not complete, the condition will be met.<br/> Therefore, the recovery side needs to write a record (rollback record) that rejects undelivered prewrites and fix the conditions.<br/> TiKV fix mentioned earlier (<a href="https://github.com/tikv/tikv/pull/5575">#5575</a>, 2019) fixes the same kind of problem (rollback records disappear in aggregation, late lock acquisition and prewrite pass) in the pessimistic transaction primary (and then in 2024).<a href="https://github.com/tikv/tikv/pull/16621">tikv/tikv #16621</a>The rollback record written by CheckTxnStatus is also extended to the optimistic transaction&#x27;s primary).<br/> When the recovery side rejects undelivered prewrites with Async Commit (implemented in 2020-2021), it also writes a protected rollback record and fixes the conditions.</p></div><div lang="zh-CN"><p>此外，恢复方仅仅阅读这些条款是不够的。<br/> 这是因为如果在确认项目不完整之后延迟预写到达，则条件将得到满足。<br/> 因此，恢复端需要写入拒绝未交付预写的记录（回滚记录）并修复条件。<br/> 前面提到的 TiKV 修复（<a href="https://github.com/tikv/tikv/pull/5575">#5575</a>，2019）修复了悲观事务主数据库（然后在 2024 年）中的相同类型的问题（回滚记录在聚合、后期锁定获取和预写传递中消失）。<a href="https://github.com/tikv/tikv/pull/16621">tikv/tikv #16621</a>CheckTxnStatus写入的回滚记录也扩展到乐观事务的主）。<br/> 当恢复端通过异步提交（2020-2021年实现）拒绝未交付的预写时，它还会写入受保护的回滚记录并修复条件。</p></div></div>

<div class="bilingual-unit"><section class="jp-original" lang="ja"><p>すべてのキーが同じRegionにあり、1回のprewriteで書き込める場合には、その段階でコミットする1PCも試みられます。<br/>
1PCにできなかった場合は、Async Commitまたは通常の2PCに戻ります（TiKVが1PCを拒否した場合は通常の2PC）。</p></section><div class="parallel-en" lang="en"><p>If all keys are in the same Region and can be written in one prewrite, a 1PC commit is also attempted at that stage.<br/> If you can&#x27;t make it to 1PC, go back to Async Commit or regular 2PC (or regular 2PC if TiKV rejects 1PC).</p></div><div lang="zh-CN"><p>如果所有密钥都位于同一区域并且可以在一次预写入中写入，则还会在该阶段尝试 1PC 提交。<br/> 如果无法达到 1PC，请返回异步提交或常规 2PC（如果 TiKV 拒绝 1PC，则返回常规 2PC）。</p></div></div>

</blockquote>

<blockquote>

<div class="bilingual-unit"><section class="jp-original" lang="ja"><p>💡Tips: <strong>Raftについて</strong></p></section><div class="parallel-en" lang="en"><p>💡Tips: About <strong> Raft </strong></p></div><div lang="zh-CN"><p>💡温馨提示：关于<strong>Raft</strong></p></div></div>

<div class="bilingual-unit"><section class="jp-original" lang="ja"><p>TiKVが使うRaftの仕組みと、その得意・不得意については、こちらの登壇資料で解説しています。</p></section><div class="parallel-en" lang="en"><p>The mechanism of Raft used by TiKV and its strengths and weaknesses are explained in this presentation material.</p></div><div lang="zh-CN"><p>本演示材料解释了 TiKV 使用的 Raft 机制及其优点和缺点。</p></div></div>

<iframe src="https://speakerdeck.com/player/e70f36060817435a98bf4f7a3a3a2216" title="Speaker Deck" style="width:100%;aspect-ratio:16/9;border:0" loading="lazy" allowfullscreen></iframe>

<p> <cite><a href="https://speakerdeck.com/hacomono/the-mechanism-behind-newsql-and-distributed-databases-raft-understanding-and-learning-the-mechanism-strengths-and-weaknesses">speakerdeck.com</a></cite></p>

</blockquote>

### CockroachDB

<p><span class="jp-original" lang="ja">CockroachDB</span><span class="parallel-en" lang="en">CockroachDB</span></p>

<div class="bilingual-unit"><section class="jp-original" lang="ja"><p>CockroachDBは、最初の書き込みが行われたRangeにトランザクションレコードを置きます。<br/>
このレコードはPENDING、STAGING、COMMITTED、ABORTEDのいずれかの状態を持ちます（コードには、v25.1で入ったXA用のPREPAREDもありますが、v26.2.0以降（v26.1系の新しいパッチでも）は既定では使えないようになっています）。<br/>
各キーへの書き込みはwrite intentとしてRaftで複製されます。<br/>
各intentには、トランザクションレコードへのポインタが含まれます。</p></section><div class="parallel-en" lang="en"><p>CockroachDB places transaction records in the Range where the first write occurred.<br/> This record has a state of PENDING, STAGING, COMMITTED, or ABORTED (the code also includes PREPARED for XA, which was introduced in v25.1, but it is disabled by default after v26.2.0 (even with new patches in the v26.1 series)).<br/> Writes to each key are replicated in Raft as a write intent.<br/> Each intent contains a pointer to a transaction record.</p></div><div lang="zh-CN"><p>CockroachDB 将事务记录放置在第一次写入发生的 Range 中。<br/> 该记录的状态为 PENDING、STAGING、COMMITTED 或 ABORTED（代码中还包括 PREPARED for XA，该功能在 v25.1 中引入，但在 v26.2.0 后默认禁用（即使在 v26.1 系列中添加了新补丁））。<br/> 对每个键的写入都会作为写入意图复制到 Raft 中。<br/> 每个意图都包含一个指向事务记录的指针。</p></div></div>

<blockquote>

<div class="bilingual-unit"><section class="jp-original" lang="ja"><p>💡Tips: <strong>CockroachDBを2PCの変種として扱う理由</strong></p></section><div class="parallel-en" lang="en"><p>💡Tips: <strong> Why CockroachDB is treated as a 2PC variant </strong></p></div><div lang="zh-CN"><p>💡提示：<strong> 为什么 CockroachDB 被视为 2PC 变体 </strong></p></div></div>

<div class="bilingual-unit"><section class="jp-original" lang="ja"><p>Cockroach Labs自身は、従来の方式を2PCの変種と呼び、Parallel Commitsについては「2PCを捨てて、コミット済みの状態に至る方法を作り直した」とまで書いています。<br/>
この記事では、intentの書き込みとトランザクションレコードでの決定の確定を分けている点に着目して、2PCの変種として扱います。</p></section><div class="parallel-en" lang="en"><p>Cockroach Labs itself calls the traditional method a variant of 2PC, going so far as to say that Parallel Commits &quot;has thrown away 2PC and reinvented the way we reach committed states.&quot;<br/> In this article, we will treat it as a variant of 2PC, focusing on the difference between writing the intent and confirming the decision in the transaction record.</p></div><div lang="zh-CN"><p>Cockroach Labs 本身将传统方法称为 2PC 的变体，甚至说并行提交“抛弃了 2PC 并重新发明了我们达到提交状态的方式”。<br/> 在本文中，我们将其视为2PC的变体，重点讨论在事务记录中写入意图和确认决策之间的区别。</p></div></div>

</blockquote>

<div class="bilingual-unit"><section class="jp-original" lang="ja"><p>CockroachDBのParallel Commitsも、TiDBのAsync Commitと同じく決定が「条件」になっています。<br/>
公開されているTLA+仕様では、STAGINGのレコードと、条件を満たすすべてのキーのintentが揃えば、トランザクションは暗黙的にコミット済みとなります。<br/>
同じ仕様には、回復側が未着のintentの書き込みを妨げて、結果を固定する手順も定義されています。<br/>
実装では、回復側がタイムスタンプキャッシュを進めて、遅れて届いたintentがSTAGINGのレコードのタイムスタンプで書かれることを妨げます。<br/>
書き込み自体はより新しいタイムスタンプに押し上げられて書かれますが、暗黙的なコミットの条件はもう満たせません。</p></section><div class="parallel-en" lang="en"><p>Like TiDB&#x27;s Async Commits, CockroachDB&#x27;s Parallel Commits also have a &quot;condition&quot; to decide on.<br/> According to the published TLA+ specifications, if a STAGING record and all key intents that meet the conditions are present, the transaction is implicitly committed.<br/> The same specification also defines a procedure for preventing the recovery side from writing undelivered intents, thus fixing the result.<br/> The implementation prevents the recoverer from advancing the timestamp cache to prevent late-arriving intents from being written with the timestamp of the STAGING record.<br/> The write itself is pushed to a newer timestamp and written, but the implicit commit condition can no longer be met.</p></div><div lang="zh-CN"><p>与 TiDB 的异步提交一样，CockroachDB 的并行提交也有一个“条件”来决定。<br/> 根据已发布的 TLA+ 规范，如果存在 STAGING 记录和满足条件的所有关键意图，则隐式提交事务。<br/> 同一规范还定义了一个过程，用于防止恢复方写入未传递的意图，从而修复结果。<br/> 该实现防止恢复器提前时间戳缓存，以防止使用 STAGING 记录的时间戳写入迟到的意图。<br/> 写入本身被推送到较新的时间戳并写入，但不再满足隐式提交条件。</p></div></div>

<div class="bilingual-unit"><section class="jp-original" lang="ja"><p>Coordinatorが失われた場合の回復も、TiDBと同じ構造です。<br/>
write intentを読んだ操作はトランザクションレコードの状態を確認し、どの操作でもintentを解決または削除できます。<br/>
Coordinatorはトランザクションレコードにハートビートを送り続けます。<br/>
ハートビートが止まった場合は、intentを読んだ他のリクエストがそれを検知し、レコードがPENDINGならABORTEDに移し、STAGINGなら回復の手順に進みます。</p></section><div class="parallel-en" lang="en"><p>Recovery in case of Coordinator loss also has the same structure as TiDB.<br/> The operation that reads the write intent checks the state of the transaction record, and any operation can resolve or delete the intent.<br/> The Coordinator continues to send heartbeats to transaction records.<br/> If the heartbeat stops, other requests that read the intent will detect it and move the record to ABORTED if it is PENDING, or proceed to recovery if it is STAGING.</p></div><div lang="zh-CN"><p>Coordinator 丢失时的恢复也具有与 TiDB 相同的结构。<br/> 读取写意图的操作会检查事务记录的状态，任何操作都可以解析或删除该意图。<br/> 协调者继续向事务记录发送心跳。<br/> 如果心跳停止，其他读取意图的请求将检测到它，并在记录处于 PENDING 状态时将其移至 ABORTED，如果记录处于 STAGING 状态则继续进行恢复。</p></div></div>

<figure><a href="/reposts/0289/diagram-11.svg"><img loading="lazy" src="/reposts/0289/diagram-11.svg" alt="图 11" /></a><figcaption><a href="/reposts/0289/diagram-11.mmd">Mermaid</a></figcaption></figure>

<details><summary>图中文字对照</summary><ul><li><span class="jp-original" lang="ja">別のリクエスト</span><span class="parallel-en" lang="en">another request</span><br/><span lang="zh-CN">另一个请求</span></li><li><span class="jp-original" lang="ja">各キーのintent</span><span class="parallel-en" lang="en">intent for each key</span><br/><span lang="zh-CN">每个键的意图</span></li><li><span class="jp-original" lang="ja">トランザクションレコード</span><span class="parallel-en" lang="en">transaction record</span><br/><span lang="zh-CN">事务记录</span></li><li><span class="jp-original" lang="ja">(1)と(2)は並行。</span><span class="parallel-en" lang="en">(1) and (2) are parallel.</span><br/><span lang="zh-CN">(1)和(2)平行。</span></li><li><span class="jp-original" lang="ja">STAGINGレコードとすべてのintentが</span><span class="parallel-en" lang="en">STAGING records and all intents are</span><br/><span lang="zh-CN">暂存记录和所有意图</span></li><li><span class="jp-original" lang="ja">揃った時点で暗黙的にコミット済み</span><span class="parallel-en" lang="en">Implicitly committed when complete</span><br/><span lang="zh-CN">完成后隐式提交</span></li><li><span class="jp-original" lang="ja">停止して</span><span class="parallel-en" lang="en">stop</span><br/><span lang="zh-CN">停止</span></li><li><span class="jp-original" lang="ja">ハートビートが途絶える 🟥</span><span class="parallel-en" lang="en">Heartbeat is interrupted 🟥</span><br/><span lang="zh-CN">心跳中断🟥</span></li><li><span class="jp-original" lang="ja">intentを書く</span><span class="parallel-en" lang="en">write intent</span><br/><span lang="zh-CN">写意图</span></li><li><span class="jp-original" lang="ja">STAGINGを書く</span><span class="parallel-en" lang="en">WRITE STAGING</span><br/><span lang="zh-CN">编写分期</span></li><li><span class="jp-original" lang="ja">(未確認の書き込みの一覧つき)</span><span class="parallel-en" lang="en">(With list of unconfirmed posts)</span><br/><span lang="zh-CN">（附有未经证实的帖子列表）</span></li><li><span class="jp-original" lang="ja">読み取り</span><span class="parallel-en" lang="en">read</span><br/><span lang="zh-CN">读</span></li><li><span class="jp-original" lang="ja">intentあり (レコードを指す)</span><span class="parallel-en" lang="en">With intent (points to record)</span><br/><span lang="zh-CN">有意图（要记录的点）</span></li><li><span class="jp-original" lang="ja">レコードの状態を確認</span><span class="parallel-en" lang="en">Check record status</span><br/><span lang="zh-CN">检查记录状态</span></li><li><span class="jp-original" lang="ja">(ハートビートが途絶えている)</span><span class="parallel-en" lang="en">(Heartbeat is lost)</span><br/><span lang="zh-CN">（心跳消失）</span></li><li><span class="jp-original" lang="ja">一覧のキーのintentを確認し、</span><span class="parallel-en" lang="en">Check the intent of the key in the list,</span><br/><span lang="zh-CN">检查列表中键的意图，</span></li><li><span class="jp-original" lang="ja">未着のものを1つ見つけた時点で</span><span class="parallel-en" lang="en">As soon as I found one item that wasn&#x27;t delivered</span><br/><span lang="zh-CN">一旦我发现一件物品未送达</span></li><li><span class="jp-original" lang="ja">その書き込みを妨げる 🟢</span><span class="parallel-en" lang="en">Prevent that writing 🟢</span><br/><span lang="zh-CN">防止这样写🟢</span></li><li><span class="jp-original" lang="ja">すべて揃っていればCOMMITTED、</span><span class="parallel-en" lang="en">If everything is in place, COMMITTED,</span><br/><span lang="zh-CN">如果一切都已就位，承诺，</span></li><li><span class="jp-original" lang="ja">揃っていなければABORTEDを書く 🟢</span><span class="parallel-en" lang="en">If not, write ABORTED 🟢</span><br/><span lang="zh-CN">如果没有，请写 ABOTED 🟢</span></li><li><span class="jp-original" lang="ja">CockroachDBのParallel Commitsと回復</span><span class="parallel-en" lang="en">CockroachDB Parallel Commits and Recovery</span><br/><span lang="zh-CN">CockroachDB 并行提交和恢复</span></li></ul></details>

<div class="bilingual-unit"><section class="jp-original" lang="ja"><p>図の（1）のintentと（2）のSTAGINGは並行して書かれ、STAGINGレコードとすべてのintentが揃った時点でコミット済みとみなされます。<br/>
Coordinatorが停止した場合は、（3）でintentを読んだ別のリクエストが（5）でレコードを確認し、（7）で一覧のキーを調べます。<br/>
未着のintentを1つ見つけた時点でその書き込みを妨げて条件を固定してから、（8）でCOMMITTEDかABORTEDのどちらかに確定させます。</p></section><div class="parallel-en" lang="en"><p>The intent in (1) and STAGING in (2) in the diagram are written in parallel, and it is considered committed when the STAGING record and all intents are complete.<br/> If the Coordinator is stopped, another request that reads the intent in (3) checks the record in (5) and examines the keys in the list in (7).<br/> As soon as you find one undelivered intent, prevent its writing and fix the condition, then confirm it as either COMMITTED or ABORTED in (8).</p></div><div lang="zh-CN"><p>图中(1)中的intent和(2)中的STAGING是并行写入的，当STAGING记录和所有intent都完成时才认为已提交。<br/> 如果协调者停止，另一个读取 (3) 中意图的请求会检查 (5) 中的记录并检查 (7) 中列表中的键。<br/> 一旦发现一个未传递的意图，就阻止其写入并修复条件，然后在 (8) 中将其确认为 COMMITTED 或 ABORTED。</p></div></div>

<div class="bilingual-unit"><section class="jp-original" lang="ja"><p>CockroachDBはメモリ上のタイムスタンプキャッシュを使って、トランザクションレコードを作成してよいかを判定します。<br/>
トランザクションレコードを作ってよいかをメモリ上の情報で判定できないときは、作成を拒否してabortさせる設計です（replica_tscache.go）。<br/>
キャッシュの下限値が進むと、競合がなくても、開始から最初の書き込みまでに時間が経ったトランザクションがabortされることがあります（cockroachdb/cockroach #174966は、TTLジョブのトランザクションがそうなった報告例です）。</p></section><div class="parallel-en" lang="en"><p>CockroachDB uses an in-memory timestamp cache to determine whether a transaction record can be created.<br/> If it is not possible to determine whether to create a transaction record based on the information in memory, the design is to reject the creation and abort (replica_tscache.go).<br/> As the cache floor advances, transactions that have elapsed time between start and first write may be aborted even if there is no contention (cockroachdb/cockroach #174966 is a reported example of this happening with a transaction in a TTL job).</p></div><div lang="zh-CN"><p>CockroachDB使用内存中的时间戳缓存来确定是否可以创建事务记录。<br/> 如果无法根据内存中的信息判断是否创建事务记录，设计是拒绝创建并中止（replica_tscache.go）。<br/> 随着缓存层的推进，即使没有争用，在启动和首次写入之间已过去时间的事务也可能会被中止（cockroachdb/cockroach #174966 是 TTL 作业中的事务发生这种情况的报告示例）。</p></div></div>

## 没有自带共识算法的 ScalarDB 如何做 2PC

<p><span class="jp-original" lang="ja">合意アルゴリズムを自前で持たないScalarDBの2PC</span><span class="parallel-en" lang="en">ScalarDB 2PC that does not have its own consensus algorithm</span></p>

<div class="bilingual-unit"><section class="jp-original" lang="ja"><p>ここまでの3つはいずれも自前のRaftやPaxosの上に決定を置いていました。<br/>
では、合意アルゴリズムを自前で持たなければ2PCは安全にできないのでしょうか？<br/>
その答えを示しているのがScalarDBです。<br/>
VLDB 2023に論文が収録されています。</p></section><div class="parallel-en" lang="en"><p>All three of these decisions were based on their own Raft or Paxos.<br/> So, can 2PC be made secure unless we have our own consensus algorithm?<br/> ScalarDB provides the answer.<br/> The paper is included in VLDB 2023.</p></div><div lang="zh-CN"><p>所有这三个决定都是基于他们自己的 Raft 或 Paxos。<br/> 那么，除非我们有自己的共识算法，否则 2PC 能否保证安全呢？<br/> ScalarDB 提供了答案。<br/> 该论文被 VLDB 2023 收录。</p></div></div>

### 在记录上执行 2PC

<p><span class="jp-original" lang="ja">レコードの上で2PCを行う</span><span class="parallel-en" lang="en">Do 2PC on the record</span></p>

<span id="fnref:29"></span><div class="bilingual-unit"><section class="jp-original" lang="ja"><p>ScalarDBは各データベースの各レコードを小さな独立したデータベースとみなし、複数のレコードにまたがって2PCを行います。<br/>
この方式でScalarDBが下位のデータベースに求める機能は、少なくとも次の3つです<sup><a href="#fn:29">29</a></sup>。</p></section><div class="parallel-en" lang="en"><p>ScalarDB considers each record in each database as a small independent database and does 2PC across multiple records.<br/> In this method, ScalarDB requires at least the following three functions from the lower-level database.<sup><a href="#fn:29">29</a></sup>。</p></div><div lang="zh-CN"><p>ScalarDB将每个数据库中的每条记录视为一个小型独立数据库，并对多条记录进行2PC。<br/> 在这种方法中，ScalarDB至少需要下层数据库提供以下三个函数。<sup><a href="#fn:29">29</a></sup>。</p></div></div>

<ul>

<li>

<div class="bilingual-unit"><section class="jp-original" lang="ja"><p>単一のレコードに対する、線形化可能な読み取りと条件付きの変更</p></section><div class="parallel-en" lang="en"><p>Linearizable read and conditional modification of a single record</p></div><div lang="zh-CN"><p>单个记录的线性化读取和条件修改</p></div></div>

</li>

<li>

<div class="bilingual-unit"><section class="jp-original" lang="ja"><p>書き込んだレコードの永続性</p></section><div class="parallel-en" lang="en"><p>Persistence of written records</p></div><div lang="zh-CN"><p>书面记录的持久性</p></div></div>

</li>

<li>

<div class="bilingual-unit"><section class="jp-original" lang="ja"><p>アプリケーションのデータに加えて、任意のデータを各レコードに保存できること</p></section><div class="parallel-en" lang="en"><p>Ability to store arbitrary data in each record in addition to application data</p></div><div lang="zh-CN"><p>除了应用程序数据之外，还能够在每个记录中存储任意数据</p></div></div>

</li>

</ul>

<div class="bilingual-unit"><section class="jp-original" lang="ja"><p>RaftやPaxosを使っていることは要件に入っていません。<br/>
求められているのは、線形化可能な条件付き書き込みと永続性です。</p></section><div class="parallel-en" lang="en"><p>Using Raft or Paxos is not a requirement.<br/> What you want is linearizable conditional writes and persistence.</p></div><div lang="zh-CN"><p>不要求使用 Raft 或 Paxos。<br/> 您想要的是可线性化的条件写入和持久性。</p></div></div>

<span id="fnref:30"></span><span id="fnref:31"></span><div class="bilingual-unit"><section class="jp-original" lang="ja"><p>ただし、決定の置き場所を複製して耐故障にするなら、どこかで合意か、それに相当する仕組みが必要になります。<br/>
線形化可能な条件付き書き込み（compare-and-swapに相当する操作）は、それだけで合意を解ける強さを持ちます<sup><a href="#fn:30">30</a></sup>。<br/>
したがって、それを複数のノードで耐故障に実装することは、合意問題を解くのと同じ難しさになり、FLPなどの制約を同じように受けると考えられます。<br/>
例えば、ScalarDBのCassandra向けのshimは、線形化可能な操作のためにPaxosに基づくlightweight transactionを使うと、論文に書かれています<sup><a href="#fn:31">31</a></sup>。<br/>
ScalarDBはこの合意を下位のデータベースに委ねています。</p></section><div class="parallel-en" lang="en"><p>However, if you want to duplicate the decision location and make it fault tolerant, you will need an agreement somewhere or some equivalent mechanism.<br/> Linearizable conditional writing (operation equivalent to compare-and-swap) has the strength to solve the agreement by itself.<sup><a href="#fn:30">30</a></sup>。<br/> Therefore, implementing it fault-tolerantly with multiple nodes would be as difficult as solving a consensus problem, and would be subject to the same constraints such as FLP.<br/> For example, the paper says that ScalarDB&#x27;s shim for Cassandra uses lightweight transactions based on Paxos for linearizable operations.<sup><a href="#fn:31">31</a></sup>。<br/> ScalarDB delegates this agreement to underlying databases.</p></div><div lang="zh-CN"><p>但是，如果您想复制决策位置并使其具有容错能力，则需要在某处达成一致或某种等效机制。<br/> 可线性化的条件写入（相当于比较和交换的操作）具有自行解决一致性的能力。<sup><a href="#fn:30">30</a></sup>。<br/> 因此，用多个节点实现容错将与解决共识问题一样困难，并且会受到 FLP 等相同的约束。<br/> 例如，论文称 ScalarDB 的 Cassandra shim 使用基于 Paxos 的轻量级事务来进行线性化操作。<sup><a href="#fn:31">31</a></sup>。<br/> ScalarDB 将这一协议委托给底层数据库。</p></div></div>

### 协调者表

<p><span class="jp-original" lang="ja">Coordinatorテーブル</span><span class="parallel-en" lang="en">Coordinator table</span></p>

<span id="fnref:32"></span><div class="bilingual-unit"><section class="jp-original" lang="ja"><p>ScalarDBはトランザクションの決定をCoordinatorテーブルに記録します。<br/>
2PCのCoordinatorとして処理を進めるのは、ScalarDBです。<br/>
トランザクションの最終的な状態は、このテーブルを唯一の情報源（single source of truth）として決まります。<br/>
ScalarDBは「そのトランザクションIDのレコードがなければ作成する」という条件で書き込みます。<br/>
この操作は線形化可能で、COMMITTEDの書き込みが成功した時点でコミットが確定します<sup><a href="#fn:32">32</a></sup>。<br/>
先ほどの「commit / abortの決定を、線形化可能なストレージへの条件付き書き込みで確定させるケース」の図と同じ構造です。</p></section><div class="parallel-en" lang="en"><p>ScalarDB records transaction decisions in the Coordinator table. ScalarDB is the coordinator of <br/> 2PC. The final state of the <br/> transaction is determined using this table as the single source of truth. <br/> ScalarDB writes with the condition &quot;If a record for that transaction ID does not exist, create it.&quot; <br/> This operation is linearizable and a commit is confirmed upon a successful write of COMMITTED <sup><a href="#fn:32">32</a></sup> . <br/> This is the same structure as the previous diagram of ``A case where commit/abort decisions are confirmed by conditional writing to linearizable storage&#x27;&#x27;.</p></div><div lang="zh-CN"><p>ScalarDB 在 Coordinator 表中记录事务决策。 ScalarDB 是 <br/> 2PC 的协调者。 <br/> 事务的最终状态是使用该表作为单一事实来源来确定的。 <br/> ScalarDB 写入条件为“如果该事务 ID 的记录不存在，则创建它”。 <br/> 此操作是线性化的，并且在成功写入 COMMITTED <sup><a href="#fn:32">32</a></sup> 后确认提交。 <br/> 这与前面的“通过有条件写入线性化存储来确认提交/中止决策的情况”的图具有相同的结构。</p></div></div>

<div class="bilingual-unit"><section class="jp-original" lang="ja"><p>Coordinatorテーブルはアプリケーションのテーブルと同じデータベースにも、専用のデータベースにも置けます。</p></section><div class="parallel-en" lang="en"><p>The Coordinator table can reside in the same database as your application&#x27;s tables, or in its own database.</p></div><div lang="zh-CN"><p>协调者表可以与应用程序的表驻留在同一数据库中，也可以驻留在其自己的数据库中。</p></div></div>

<div class="bilingual-unit"><section class="jp-original" lang="ja"><p>一方、Workerの契約はレコード自身が担います。<br/>
各レコードには、最後に更新したトランザクションのID、状態、変更前のイメージなどのメタデータが付加されます。<br/>
巻き戻しに必要な情報がレコードに残るため、元のトランザクションを実行したプロセスが停止しても、別のプロセスが回復処理を引き継げます。</p></section><div class="parallel-en" lang="en"><p>On the other hand, the contract for Workers is handled by Records itself.<br/> Each record is accompanied by metadata such as the ID of the last updated transaction, state, and before image.<br/> The information necessary for unwinding remains in the record, so that even if the process that executed the original transaction dies, another process can take over the recovery process.</p></div><div lang="zh-CN"><p>另一方面，参与者的契约由 Records 自己处理。<br/> 每条记录都附有元数据，例如上次更新的事务 ID、状态和之前的映像。<br/> 展开所需的信息保留在记录中，因此即使执行原始事务的进程死亡，另一个进程也可以接管恢复过程。</p></div></div>

<blockquote>

<div class="bilingual-unit"><section class="jp-original" lang="ja"><p>💡Tips: <strong>ScalarDBの構成</strong></p></section><div class="parallel-en" lang="en"><p>💡Tips: <strong> ScalarDB configuration </strong></p></div><div lang="zh-CN"><p>💡提示：<strong> ScalarDB 配置 </strong></p></div></div>

<div class="bilingual-unit"><section class="jp-original" lang="ja"><p>現在のScalarDBは、アプリケーションに組み込むライブラリ（ScalarDB Core）か、ScalarDB Clusterのノードとして動きます。<br/>
論文が説明に使っているScalarDB Serverは、3.14で削除されています（PR #2050）。</p></section><div class="parallel-en" lang="en"><p>Currently, ScalarDB operates as a library (ScalarDB Core) that is built into an application, or as a node in a ScalarDB Cluster.<br/> The ScalarDB Server that the paper uses to illustrate has been removed in 3.14 (PR #2050).</p></div><div lang="zh-CN"><p>目前，ScalarDB 作为内置于应用程序中的库（ScalarDB Core）运行，或者作为 ScalarDB 集群中的节点运行。<br/> 本文用来说明的 ScalarDB 服务器已在 3.14 中删除（PR #2050）。</p></div></div>

</blockquote>

### 惰性恢复

<p><span class="jp-original" lang="ja">Lazy Recovery</span><span class="parallel-en" lang="en">Lazy Recovery</span></p>

<span id="fnref:33"></span><div class="bilingual-unit"><section class="jp-original" lang="ja"><p>回復は、レコードが読まれたときに行われます。<br/>
PREPARED状態のレコードを読んだ側は、Coordinatorテーブルを参照します。<br/>
コミット済みなら変更を反映し、abort済みなら巻き戻します。<br/>
期限切れの場合は、次の手順でabortを試みます<sup><a href="#fn:33">33</a></sup>。</p></section><div class="parallel-en" lang="en"><p>Recovery occurs when the record is read. <br/> The side that reads the PREPARED state record refers to the Coordinator table. <br/> If committed, reflect the changes; if aborted, revert. If <br/> has expired, try aborting <sup><a href="#fn:33">33</a></sup> with these steps:</p></div><div lang="zh-CN"><p>读取记录时发生恢复。 <br/> 读取PREPARED状态记录的一方引用Coordinator表。 <br/> 如果已提交，则反映更改；如果中止，则恢复。如果 <br/> 已过期，请尝试通过以下步骤中止 <sup><a href="#fn:33">33</a></sup>：</p></div></div>

<div class="bilingual-unit"><section class="jp-original" lang="ja"><p>期限は、現在の実装では15秒（定数）です。<br/>
期限切れを検出した側はCoordinatorテーブルへABORTEDの書き込みを試み、成功すれば原則としてabortが確定します（例外は「実装の難しさ」で述べます）。<br/>
書き込みが失敗したときには、元のプロセスが遅れてコミットした可能性もあります。<br/>
記録された決定を確認できるまで、結果は不明です。</p></section><div class="parallel-en" lang="en"><p>The deadline is 15 seconds (constant) in the current implementation.<br/> The side that detects the expiration attempts to write ABORTED to the Coordinator table, and if it succeeds, the abort is confirmed in principle (exceptions are discussed in &quot;Difficulties in Implementation&quot;).<br/> When a write fails, the original process may have committed late.<br/> The outcome is unknown until we can confirm the recorded decision.</p></div><div lang="zh-CN"><p>当前实施中的截止时间为 15 秒（恒定）。<br/> 检测到过期的一方尝试将ABORTED写入Coordinator表，如果成功则原则上确认中止（例外情况在“实现难点”中讨论）。<br/> 当写入失败时，原始进程可能已延迟提交。<br/> 在我们确认记录的决定之前，结果未知。</p></div></div>

<blockquote>

<div class="bilingual-unit"><section class="jp-original" lang="ja"><p>💡Tips: <strong>時計がずれていたらどうなるのか</strong></p></section><div class="parallel-en" lang="en"><p>💡Tips: <strong> What will happen if the clock is off? </strong></p></div><div lang="zh-CN"><p>💡提示：<strong> 如果时钟关闭会发生什么？ </strong></p></div></div>

<div class="bilingual-unit"><section class="jp-original" lang="ja"><p>期限切れの判定に時刻を使っているなら、時計がずれたら壊れるのでは、と思われるかもしれません。</p></section><div class="parallel-en" lang="en"><p>If you are using time to determine expiration, you may think that if the clock goes out of sync, it will be damaged.</p></div><div lang="zh-CN"><p>如果您使用时间来确定过期时间，您可能会认为如果时钟不同步，它就会损坏。</p></div></div>

<div class="bilingual-unit"><section class="jp-original" lang="ja"><p>執筆時点のScalarDB（masterブランチ）では、レコードを読んだ側が、自身のローカル時刻とレコードに記録されたprepare時刻を比較して期限切れを判定します。<br/>
時計がずれていれば、たしかに判定もずれます。</p></section><div class="parallel-en" lang="en"><p>In ScalarDB (master branch) at the time of writing, the side that reads a record compares its own local time with the prepare time recorded in the record to determine expiration.<br/> If the clock is off, the judgment will certainly be off.</p></div><div lang="zh-CN"><p>在写入时的 ScalarDB（主分支）中，读取记录的一侧将自己的本地时间与记录中记录的准备时间进行比较，以确定过期时间。<br/> 如果时钟关闭了，那么判断就肯定会关闭。</p></div></div>

<div class="bilingual-unit"><section class="jp-original" lang="ja"><p>ただし、ABORTEDを書けるのは、COMMITTEDを書き込む場合と同じ条件を満たしたときだけです。<br/>
書き込みに失敗した側は、書かれている状態を読み直してそれを使います。</p></section><div class="parallel-en" lang="en"><p>However, ABORTED can only be written when the same conditions as when writing COMMITTED are met.<br/> The side that failed to write rereads the written state and uses it.</p></div><div lang="zh-CN"><p>但是，只有在满足与写入 COMMITTED 相同的条件时才能写入 ABORTED。<br/> 写入失败的一方重新读取已写入的状态并使用它。</p></div></div>

<div class="bilingual-unit"><section class="jp-original" lang="ja"><p>つまり、時計のずれで変わるのは「abortを試みるタイミング」だけで、結果が食い違うことはありません。</p></section><div class="parallel-en" lang="en"><p>In other words, the only thing that changes due to clock discrepancy is the timing at which an abort is attempted, and the results do not differ.</p></div><div lang="zh-CN"><p>换句话说，由于时钟差异而改变的唯一事情是尝试中止的时间，并且结果没有不同。</p></div></div>

</blockquote>

<span id="fnref:34"></span><div class="bilingual-unit"><section class="jp-original" lang="ja"><p>メモリ上の状態についても、Spannerなどと同じく、失われてもabortになるだけで、結果は食い違いません。<br/>
論文の説明では、ScalarDBは、コミット時にトランザクションの読み取りセットと書き込みセットをローカルメモリに保持します<sup><a href="#fn:34">34</a></sup>。<br/>
prepareの前にScalarDBのプロセスが落ちればこれらは失われ、トランザクションは成立しません。</p></section><div class="parallel-en" lang="en"><p>As with Spanner, even if the memory state is lost, it will simply be aborted, and the results will not be different.<br/> As the paper explains, ScalarDB maintains a transaction&#x27;s read and write sets in local memory upon commit.<sup><a href="#fn:34">34</a></sup>。<br/> If the ScalarDB process dies before prepare, these will be lost and the transaction will not be completed.</p></div><div lang="zh-CN"><p>与Spanner一样，即使内存状态丢失，它也会简单地中止，结果不会有什么不同。<br/> 正如本文所解释的，ScalarDB 在提交时在本地内存中维护事务的读取和写入集。<sup><a href="#fn:34">34</a></sup>。<br/> 如果ScalarDB进程在prepare之前就死掉了，这些都会丢失，事务也不会完成。</p></div></div>

### ScalarDB 的可用性取决于什么？

<p><span class="jp-original" lang="ja">ScalarDBの可用性は何に依存するのか</span><span class="parallel-en" lang="en">What does ScalarDB availability depend on?</span></p>

<span id="fnref:35"></span><div class="bilingual-unit"><section class="jp-original" lang="ja"><p>可用性について、論文は安全性と分けて説明しています。<br/>
論文によれば、下位のデータベースの複製と合意の機能を使ってCoordinatorテーブルを複製すると、Paxos Commitと同様に、安全性を保ったまま障害時に処理が止まる場面を減らせる可能性があります<sup><a href="#fn:35">35</a></sup>。<br/>
決定が食い違わないためには、線形化可能な条件付き書き込みと永続性が必要です。<br/>
複製には、ノードを失っても決定を失わないようにし（安全性）、読み書きを続けられるようにする（可用性）役割があります。</p></section><div class="parallel-en" lang="en"><p>The paper discusses availability separately from safety. <br/> According to the paper, replicating the Coordinator table using the underlying database replication and consensus functionality may reduce the number of instances in which processing stops in the event of a failure while maintaining safety, similar to Paxos Commit <sup><a href="#fn:35">35</a></sup>. <br/> Linearizable conditional writes and persistence are required to avoid conflicting decisions. <br/> Replication is responsible for ensuring that decisions are not lost even if you lose a node (safety) and that reads and writes can continue (availability).</p></div><div lang="zh-CN"><p>本文将可用性与安全性分开讨论。 <br/> 根据该论文，使用底层数据库复制和共识功能复制 Coordinator 表可以减少在发生故障时处理停止的实例数量，同时保持安全性，类似于 Paxos Commit <sup><a href="#fn:35">35</a></sup>。 <br/> 需要线性化条件写入和持久性以避免决策冲突。 <br/> 复制负责确保即使丢失节点也不会丢失决策（安全性）并且读写可以继续（可用性）。</p></div></div>

<div class="bilingual-unit"><section class="jp-original" lang="ja"><p>裏を返せば、前提が崩れる構成では壊れたり止まったりします。</p></section><div class="parallel-en" lang="en"><p>On the other hand, if the premise is broken, the system will break or stop working.</p></div><div lang="zh-CN"><p>另一方面，如果前提被破坏，系统就会崩溃或停止工作。</p></div></div>

<ul>

<li>

<div class="bilingual-unit"><section class="jp-original" lang="ja"><p>Coordinatorテーブルを複製していない構成では、Coordinatorテーブルが単一障害点になります。</p></section><div class="parallel-en" lang="en"><p>In configurations that do not replicate the Coordinator table, the Coordinator table becomes a single point of failure.</p></div><div lang="zh-CN"><p>在不复制协调者表的配置中，协调者表将成为单点故障。</p></div></div>

</li>

<li>

<div class="bilingual-unit"><section class="jp-original" lang="ja"><p>Coordinatorテーブルを複製しても、PREPAREDのレコードを持つ下位のデータベースが落ちていれば、そのレコードの回復は止まります。</p></section><div class="parallel-en" lang="en"><p>Even if you replicate the Coordinator table, if the underlying database with PREPARED records is down, recovery of those records will stop.</p></div><div lang="zh-CN"><p>即使您复制协调者表，如果包含 PREPARED 记录的基础数据库已关闭，这些记录的恢复也将停止。</p></div></div>

</li>

<li>

<div class="bilingual-unit"><section class="jp-original" lang="ja"><p>非同期のレプリカを読み取りに使うと、決定の読み取りが線形化可能でなくなります。</p></section><div class="parallel-en" lang="en"><p>Using asynchronous replicas for reads makes reading decisions non-linearizable.</p></div><div lang="zh-CN"><p>使用异步副本进行读取会使读取决策非线性化。</p></div></div>

</li>

</ul>

<div class="bilingual-unit"><section class="jp-original" lang="ja"><p>ScalarDBを使う際には、Coordinatorテーブルを置くデータベースの複製数と読み取り先を確認しましょう。</p></section><div class="parallel-en" lang="en"><p>When using ScalarDB, check the number of copies of the database where the Coordinator table is placed and the read destination.</p></div><div lang="zh-CN"><p>使用ScalarDB时，请检查Coordinator表所在数据库的副本数以及读取目的地。</p></div></div>

### 实现的难点

<p><span class="jp-original" lang="ja">実装の難しさ</span><span class="parallel-en" lang="en">Difficulty in implementation</span></p>

<div class="bilingual-unit"><section class="jp-original" lang="ja"><p>「条件付き書き込みを1回行うだけ」という単純な原理ですが、実装には難しい点があります。<br/>
執筆時点のScalarDBのソースコード（masterブランチ）には、以下のようなケースへの対処が記述されています（1つ目はv3.20.0と、同じ日に公開された3.19.2で、2つ目はv3.19.0で入った処理です）。</p></section><div class="parallel-en" lang="en"><p>Although it is a simple principle of &quot;just do one conditional write&quot;, there are some difficulties in implementing it.<br/> The ScalarDB source code (master branch) at the time of writing describes how to deal with the following cases (the first is v3.20.0 and 3.19.2 released on the same day, and the second is a process introduced in v3.19.0).</p></div><div lang="zh-CN"><p>虽然是“只做一次条件写入”的简单原则，但实现起来却存在一些困难。<br/> 撰写本文时的ScalarDB源代码（master分支）描述了如何处理以下情况（第一个是v3.20.0和3.19.2同一天发布的，第二个是v3.19.0中引入的流程）。</p></div></div>

<ul>

<li>

<span id="fnref:36"></span><div class="bilingual-unit"><section class="jp-original" lang="ja"><p>書き込みを再送すると、同じトランザクションの以前の試行と競合し、結果を「不明」として返すことがある<sup><a href="#fn:36">36</a></sup></p></section><div class="parallel-en" lang="en"><p>Resending a write may conflict with previous attempts of the same transaction and return the result as &quot;unknown&quot; <sup><a href="#fn:36">36</a></sup></p></div><div lang="zh-CN"><p>重新发送写入可能与同一事务的先前尝试发生冲突，并将结果返回为“未知”<sup><a href="#fn:36">36</a></sup></p></div></div>

</li>

<li>

<span id="fnref:37"></span><div class="bilingual-unit"><section class="jp-original" lang="ja"><p>ABORTEDの条件付き書き込みは決定レコードがない場合にも成功するため、成功したあとにもデータのレコードを読み直し、COMMITTEDの決定レコードがクリーンアップ（finishTransaction）ですでに削除されていた場合（元のトランザクションがコミット済みだった場合）を除外する<sup><a href="#fn:37">37</a></sup></p></section><div class="parallel-en" lang="en"><p>Since the ABORTED conditional write succeeds even when there is no decision record, it rereads the data record even after it succeeds, and excludes the case where the COMMITTED decision record has already been deleted by cleanup (finishTransaction) (original transaction has been committed) <sup><a href="#fn:37">37</a></sup></p></div><div lang="zh-CN"><p>由于ABORTED条件写入即使在没有决策记录的情况下也会成功，因此即使成功后也会重新读取数据记录，并且排除COMMITTED决策记录已经被cleanup（finishTransaction）删除的情况（原始事务已提交） <sup><a href="#fn:37">37</a></sup></p></div></div>

</li>

</ul>

<div class="bilingual-unit"><section class="jp-original" lang="ja"><p>1つ目で結果を「不明」とするのは、そのトランザクションが書いたCOMMITTEDの決定レコードがすでに削除されている（さらにそのあとにABORTEDの決定レコードが書かれた）可能性を排除できないためです。<br/>
どちらの場合も、決定レコードをいつ削除するかが問題になります。<br/>
すべてのWorkerが決定を反映したあとにレコードを削除しても、再送や回復の処理では、そのレコードがすでに削除された可能性を考慮する必要があります。</p></section><div class="parallel-en" lang="en"><p>The first result is &quot;unknown&quot; because we cannot rule out the possibility that the COMMITTED decision record written by the transaction has already been deleted (and that an ABORTED decision record has been written after it).<br/> In both cases, the question is when to delete the decision record.<br/> Even if a record is deleted after all Workers have applied their decisions, retransmission and recovery operations must consider the possibility that the record has already been deleted.</p></div><div lang="zh-CN"><p>第一个结果是“未知”，因为我们不能排除事务写入的 COMMITTED 决策记录已经被删除的可能性（并且在其之后写入了 ABORTED 决策记录）。<br/> 在这两种情况下，问题都是何时删除决策记录。<br/> 即使在所有 Worker 应用其决定后删除了一条记录，重传和恢复操作也必须考虑该记录已被删除的可能性。</p></div></div>

<span id="fnref:38"></span><div class="bilingual-unit"><section class="jp-original" lang="ja"><p>また、論文は限界も挙げています。<br/>
回復が読み取りをきっかけに行われるため、読まずに書くだけの追記型のテーブルでは、prepare済みのレコードが回復されないまま残る可能性があります<sup><a href="#fn:38">38</a></sup>。</p></section><div class="parallel-en" lang="en"><p>The paper also cites limitations.<br/> Since recovery is triggered by a read, in a write-once table that only writes without reading, there is a possibility that prepared records may remain unrecovered.<sup><a href="#fn:38">38</a></sup>。</p></div><div lang="zh-CN"><p>该论文还指出了其局限性。<br/> 由于恢复是由读触发的，因此在只写而不读的一次写入表中，准备好的记录可能无法恢复。<sup><a href="#fn:38">38</a></sup>。</p></div></div>

## 几种实现的比较

<p><span class="jp-original" lang="ja">各実装の比較</span><span class="parallel-en" lang="en">Comparison of each implementation</span></p>

<table> <thead> <tr> <th><span class="jp-original" lang="ja"> 実装 </span><span class="parallel-en" lang="en"> implementation </span><br/><span lang="zh-CN">实现</span></th> <th><span class="jp-original" lang="ja"> コミットが確定する時点 </span><span class="parallel-en" lang="en"> When the commit is confirmed </span><br/><span lang="zh-CN">提交决定何时确定</span></th> <th><span class="jp-original" lang="ja"> 決定の置き場所 </span><span class="parallel-en" lang="en"> place of decision </span><br/><span lang="zh-CN">决策存放位置</span></th> <th><span class="jp-original" lang="ja"> タイムアウトの扱い </span><span class="parallel-en" lang="en"> Handling timeouts </span><br/><span lang="zh-CN">如何处理超时</span></th> </tr> </thead> <tbody> <tr> <td><span class="jp-original" lang="ja"> XA（外部のTM＋複数のRDB） </span><span class="parallel-en" lang="en"> XA (external TM + multiple RDBs) </span><br/><span lang="zh-CN">XA（外部 TM 和多个关系数据库）</span></td> <td><span class="jp-original" lang="ja"> TMのログへの記録 </span><span class="parallel-en" lang="en"> TM logging </span><br/><span lang="zh-CN">TM 记录日志时</span></td> <td><span class="jp-original" lang="ja"> TMのログ（構成によってはローカルディスク） </span><span class="parallel-en" lang="en"> TM log (local disk depending on configuration) </span><br/><span lang="zh-CN">TM 日志，视配置可能位于本地磁盘</span></td> <td><span class="jp-original" lang="ja"> Workerによる単独の決定（heuristic decision）の原因になる </span><span class="parallel-en" lang="en"> Causes a heuristic decision by the Worker </span><br/><span lang="zh-CN">可能触发参与者自行作出启发式决定（heuristic decision）</span></td> </tr> <tr> <td><span class="jp-original" lang="ja"> Spanner </span><span class="parallel-en" lang="en"> Spanner </span><br/><span lang="zh-CN">Spanner</span></td> <td><span class="jp-original" lang="ja"> Coordinatorグループのcommitレコード </span><span class="parallel-en" lang="en"> Coordinator group commit record </span><br/><span lang="zh-CN">协调者组写下 commit 记录时</span></td> <td><span class="jp-original" lang="ja"> Paxosのログ </span><span class="parallel-en" lang="en"> Paxos logs </span><br/><span lang="zh-CN">Paxos 日志</span></td> <td><span class="jp-original" lang="ja"> Coordinator自身がabortを記録する </span><span class="parallel-en" lang="en"> Coordinator records abort itself </span><br/><span lang="zh-CN">协调者自行记录 abort</span></td> </tr> <tr> <td><span class="jp-original" lang="ja"> TiDB </span><span class="parallel-en" lang="en"> TiDB </span><br/><span lang="zh-CN">TiDB</span></td> <td><span class="jp-original" lang="ja"> primary keyのcommit、またはすべてのキーのprewrite </span><span class="parallel-en" lang="en"> commit primary key or prewrite all keys </span><br/><span lang="zh-CN">提交主键，或所有键完成 prewrite</span></td> <td><span class="jp-original" lang="ja"> TiKV </span><span class="parallel-en" lang="en"> TiKV </span><br/><span lang="zh-CN">TiKV</span></td> <td><span class="jp-original" lang="ja"> TTL切れを検出した側がprimary keyをロールバックする </span><span class="parallel-en" lang="en"> The side that detects TTL expiration rolls back the primary key </span><br/><span lang="zh-CN">检测到 TTL 过期的一方回滚主键</span></td> </tr> <tr> <td><span class="jp-original" lang="ja"> CockroachDB </span><span class="parallel-en" lang="en"> CockroachDB </span><br/><span lang="zh-CN">CockroachDB</span></td> <td><span class="jp-original" lang="ja"> STAGINGレコードと必要なintentが本文の条件を満たした時点 </span><span class="parallel-en" lang="en"> When the STAGING record and the required intent meet the body conditions </span><br/><span lang="zh-CN">STAGING 记录和所需 intent 满足正文所述条件时</span></td> <td><span class="jp-original" lang="ja"> トランザクションレコードとintent </span><span class="parallel-en" lang="en"> Transaction record and intent </span><br/><span lang="zh-CN">事务记录和 intent</span></td> <td><span class="jp-original" lang="ja"> ハートビートが途絶えたら、PENDINGならABORTEDに移し、STAGINGなら回復処理に進む </span><span class="parallel-en" lang="en"> If heartbeat is interrupted, move to ABORTED if PENDING, proceed to recovery process if STAGING </span><br/><span lang="zh-CN">心跳中断时，PENDING 可转入 ABORTED；STAGING 则进入恢复流程</span></td> </tr> <tr> <td><span class="jp-original" lang="ja"> ScalarDB </span><span class="parallel-en" lang="en"> ScalarDB </span><br/><span lang="zh-CN">ScalarDB</span></td> <td><span class="jp-original" lang="ja"> CoordinatorテーブルへのCOMMITTEDの書き込み </span><span class="parallel-en" lang="en"> Writing COMMITTED to the Coordinator table </span><br/><span lang="zh-CN">向协调者表写入 COMMITTED 时</span></td> <td><span class="jp-original" lang="ja"> 下位のデータベース </span><span class="parallel-en" lang="en"> Subordinate database </span><br/><span lang="zh-CN">底层数据库</span></td> <td><span class="jp-original" lang="ja"> 期限切れを検出した側がABORTEDを条件付きで書く </span><span class="parallel-en" lang="en"> The side that detects expiration conditionally writes ABORTED </span><br/><span lang="zh-CN">检测到期限已过的一方通过条件写入记录 ABORTED</span></td> </tr> </tbody> </table>

<div class="bilingual-unit"><section class="jp-original" lang="ja"><p>Spanner、TiDB、CockroachDB、ScalarDBに共通するのは、タイムアウトだけでは結果が決まらないことです。<br/>
タイムアウトを検出した側は、各方式の手順に従って決定を記録するか、すでに決まった結果を確かめます。</p></section><div class="parallel-en" lang="en"><p>What Spanner, TiDB, CockroachDB, and ScalarDB have in common is that timeouts alone do not determine the outcome.<br/> The party that detects the timeout follows each method&#x27;s steps to record its decision or confirm an already determined outcome.</p></div><div lang="zh-CN"><p>Spanner、TiDB、CockroachDB 和 ScalarDB 的共同点是超时本身并不能决定结果。<br/> 检测到超时的一方遵循每种方法的步骤来记录其决定或确认已确定的结果。</p></div></div>

<div class="bilingual-unit"><section class="jp-original" lang="ja"><p>XAでは、タイムアウトがWorkerによる単独の決定に結びつくことがあります。<br/>
また、決定の置き場所がTMの手元のログになるため、その置き方によって壊れるか止まるかが決まります。</p></section><div class="parallel-en" lang="en"><p>In XA, timeouts can be tied to a sole decision by the Worker.<br/> Also, since the location where the decision is placed becomes the log in the TM&#x27;s hand, how it is placed determines whether it will break or stop.</p></div><div lang="zh-CN"><p>在 XA 中，超时可以与 Worker 的唯一决定相关联。<br/> 另外，由于放置决策的位置成为TM手中的圆木，因此它的放置方式决定了它是否会破裂或停止。</p></div></div>

## 如何检验实现的安全性

<p><span class="jp-original" lang="ja">壊れないことをどう確かめるのか</span><span class="parallel-en" lang="en">How do I make sure it won&#x27;t break?</span></p>

<div class="bilingual-unit"><section class="jp-original" lang="ja"><p>2PCの実装が壊れないことを確かめる方法は、大きく2つあります。</p></section><div class="parallel-en" lang="en"><p>There are two main ways to ensure that the 2PC implementation will not break.</p></div><div lang="zh-CN"><p>有两种主要方法可以确保 2PC 实现不会中断。</p></div></div>

<span id="fnref:39"></span><div class="bilingual-unit"><section class="jp-original" lang="ja"><p>1つ目は仕様の検査です。<br/>
GrayとLamportの論文は、トランザクションコミットの仕様、2PC、Paxos CommitのTLA+仕様を付録に収めており、2PCとPaxos Commitの両方が仕様（安全性）を満たすことをモデル検査で確認しています<sup><a href="#fn:39">39</a></sup>。<br/>
ただしPaxos Commitについては、検査した構成は小さく、正しさの確信は主にPaxos自体の証明に拠る、と著者らは断っています。<br/>
CockroachDBもParallel CommitsのTLA+仕様を公開しています。<br/>
モデル検査が調べるのは、決めた大きさの構成に限られます。<br/>
構成の大きさに関係なく成り立つことを示すには、TLAPS、Coq、Leanといった定理証明支援系で、機械で検証できる証明を書く方法があります。<br/>
私が開発しているelastickvでも、TLA+の仕様をCIで検査し、トランザクションの判定の一部をLeanで証明しています。</p></section><div class="parallel-en" lang="en"><p>The first is a specification inspection. <br/> Gray and Lamport&#x27;s paper includes the transaction commit specification, 2PC, and Paxos Commit TLA+ specification in the appendix, and confirms through model checking that both 2PC and Paxos Commit meet the specifications (safety) <sup><a href="#fn:39">39</a></sup>. <br/> However, the authors note that the configuration of Paxos Commit tested was small, and confidence in its correctness rests primarily on Paxos&#x27; own proofs. <br/> CockroachDB also publishes the TLA+ specification for Parallel Commits. <br/> Model checking only examines configurations of a given size. <br/> To show that a statement holds true regardless of the size of the configuration, there is a way to write a proof that can be verified by a machine using a theorem proving support system such as TLAPS, Coq, or Lean. <br/> In elasticv, which I am developing, I inspect the TLA+ specifications using CI and prove some of the transaction judgments using Lean.</p></div><div lang="zh-CN"><p>首先是规格检查。 <br/> Gray和Lamport的论文在附录中包含了事务提交规范、2PC和Paxos Commit TLA+规范，并通过模型检查确认2PC和Paxos Commit都满足规范（安全性）<sup><a href="#fn:39">39</a></sup>。 <br/> 然而，作者指出，测试的 Paxos Commit 配置很小，对其正确性的信心主要取决于 Paxos 自己的证明。 <br/> CockroachDB 还发布了并行提交的 TLA+ 规范。 <br/> 模型检查仅检查给定尺寸的配置。 <br/> 为了证明无论配置大小如何，陈述都成立，有一种方法可以编写一个证明，可以由使用定理证明支持系统（例如 TLAPS、Coq 或 Lean）的机器进行验证。 <br/> 在我正在开发的elasticv中，我使用CI检查TLA+规范，并使用Lean证明一些事务判断。</p></div></div>

<span id="fnref:40"></span><span id="fnref:41"></span><div class="bilingual-unit"><section class="jp-original" lang="ja"><p>2つ目は故障注入です。<br/>
フェーズの途中でプロセスを強制終了する、ディスクを失わせる、ネットワーク分断と時計のずれを組み合わせる、フェイルオーバーを起こす、といった操作を行い、結果が食い違わないことを確認します。<br/>
ScalarDBは、ネットワーク分断、時計のずれ、クラッシュを注入するJepsenのテストを実行し<sup><a href="#fn:40">40</a></sup>、得られた履歴を異常検出器Elleで検査しています。<br/>
論文では、Elleによる検証の過程で複数のバグが見つかったと報告されています<sup><a href="#fn:41">41</a></sup>。</p></section><div class="parallel-en" lang="en"><p>The second is fault injection.<br/> Perform operations such as forcibly terminating processes in the middle of a phase, causing disk loss, combining network partitioning with clock skew, and causing failover to ensure that the results do not differ.<br/> ScalarDB runs Jepsen&#x27;s tests that inject network partitioning, clock drift, and crashes.<sup><a href="#fn:40">40</a></sup>,The obtained history is inspected using the anomaly detector,Elle.<br/> The paper reports that multiple bugs were found during testing by Elle.<sup><a href="#fn:41">41</a></sup>。</p></div><div lang="zh-CN"><p>二是故障注入。<br/> 执行诸如在阶段中间强制终止进程、导致磁盘丢失、将网络分区与时钟偏差相结合以及导致故障转移等操作，以确保结果不会有差异。<br/> ScalarDB 运行 Jepsen 的测试，注入网络分区、时钟漂移和崩溃。<sup><a href="#fn:40">40</a></sup>，使用异常检测器 Elle 检查所获得的历史记录。<br/> 该论文报道称，《Elle》在测试过程中发现了多个错误。<sup><a href="#fn:41">41</a></sup>。</p></div></div>

<blockquote>

<div class="bilingual-unit"><section class="jp-original" lang="ja"><p>💡Tips: <strong>Jepsenのテストとは</strong></p></section><div class="parallel-en" lang="en"><p>💡Tips: <strong> What is Jepsen&#x27;s test? </strong></p></div><div lang="zh-CN"><p>💡提示：<strong> Jepsen 的测试是什么？ </strong></p></div></div>

<div class="bilingual-unit"><section class="jp-original" lang="ja"><p>Jepsenは、分散システムを実際に動かしながら故障を注入し、結果の正しさを検査するためのテストフレームワークです（Clojureのライブラリ）。<br/>
Kyle Kingsburyが開発し、さまざまなデータベースの検証結果をjepsen.ioで公開しています。</p></section><div class="parallel-en" lang="en"><p>Jepsen is a testing framework (Clojure library) for injecting faults while actually running a distributed system and checking the correctness of the results.<br/> It was developed by Kyle Kingsbury and the results of various database validations are published on jepsen.io.</p></div><div lang="zh-CN"><p>Jepsen 是一个测试框架（Clojure 库），用于在实际运行分布式系统时注入故障并检查结果的正确性。<br/> 它由 Kyle Kingsbury 开发，各种数据库验证的结果发布在 jepsen.io 上。</p></div></div>

<div class="bilingual-unit"><section class="jp-original" lang="ja"><p>テストでは、複数のクライアントがデータベースに操作を送り、各操作の開始と終了を履歴として記録します。<br/>
その間、nemesisと呼ばれる処理が、ネットワーク分断、プロセスのクラッシュ、時計のずれといった故障を注入します。<br/>
最後に、記録した履歴が線形化可能性などの一貫性の条件を満たすかを、checkerと呼ばれる処理で検査します。</p></section><div class="parallel-en" lang="en"><p>In the test, multiple clients send operations to the database, recording the start and end of each operation as a history.<br/> During that time, a process called nemesis injects failures such as network partitions, process crashes, and clock skews.<br/> Finally, a process called a checker is used to check whether the recorded history satisfies consistency conditions such as linearizability.</p></div><div lang="zh-CN"><p>在测试中，多个客户端向数据库发送操作，记录每个操作的开始和结束作为历史记录。<br/> 在此期间，一个名为 Nemesis 的进程会注入故障，例如网络分区、进程崩溃和时钟偏差。<br/> 最后，使用一个称为检查器的过程来检查记录的历史是否满足线性化等一致性条件。</p></div></div>

<span id="fnref:42"></span><div class="bilingual-unit"><section class="jp-original" lang="ja"><p>Elleはそのcheckerの1つで、トランザクションの履歴から分離レベルの違反（異常）を見つけます<sup><a href="#fn:42">42</a></sup>。</p></section><div class="parallel-en" lang="en"><p>Elle is one of those checkers, which finds isolation level violations (anomalies) in transaction history: <sup><a href="#fn:42">42</a></sup> .</p></div><div lang="zh-CN"><p>Elle 是这些检查器之一，它在事务历史记录中查找隔离级别违规（异常）： <sup><a href="#fn:42">42</a></sup> 。</p></div></div>

</blockquote>

## 小结

<p><span class="jp-original" lang="ja">まとめ</span><span class="parallel-en" lang="en">Summary</span></p>

<div class="bilingual-unit"><section class="jp-original" lang="ja"><p>冒頭の「2PCでは死ぬ」には、異なる2つの状況が含まれます。<br/>
決定がCoordinatorのメモリにしかなければ、クラッシュで決定が失われ、Workerの結果が食い違うおそれがあります。<br/>
決定を1台のローカルディスクに永続化していても、そのディスクを読めない間、決定を受け取っていないWorkerは処理を進められません。<br/>
一般化すると、次のように整理できます。</p></section><div class="parallel-en" lang="en"><p>The opening claim that “2PC will get you into trouble” covers two distinct situations.<br/> If the decision is only in the Coordinator&#x27;s memory, a crash can cause the decision to be lost and the worker&#x27;s results to be inconsistent.<br/> Even if you persist the decision to a single local disk, workers who have not received the decision cannot proceed while that disk is unreadable.<br/> Generalizing, we can organize it as follows.</p></div><div lang="zh-CN"><p>开头所说的“用 2PC 会出事”，包含两种不同的情形。<br/> 如果决策仅存在于 Coordinator 的内存中，则崩溃可能会导致决策丢失并且 Worker 的结果不一致。<br/> 即使您将决策保留到单个本地磁盘，未收到决策的参与者也无法在该磁盘不可读时继续操作。<br/> 概括地说，我们可以将其组织如下。</p></div></div>

<ul>

<li>

<div class="bilingual-unit"><section class="jp-original" lang="ja"><p>壊れるのは、決定の置き場所が線形化可能な条件付き書き込みと読み取り、永続性を備えていないとき、prepareした状態が失われるとき、またはWorkerが決定を待たずに単独で結果を決めるとき</p></section><div class="parallel-en" lang="en"><p>It breaks when the decision location does not have linearizable conditional writes and reads, persistence, when the prepared state is lost, or when the Worker decides the outcome on its own without waiting for a decision.</p></div><div lang="zh-CN"><p>当决策位置没有可线性化的条件写入和读取、持久性、准备状态丢失或 Worker 自行决定结果而不等待决策时，它就会中断。</p></div></div>

</li>

<li>

<div class="bilingual-unit"><section class="jp-original" lang="ja"><p>止まるのは、決定の置き場所が単一障害点になっているとき、またはprepareした状態を持つWorkerが失われたとき</p></section><div class="parallel-en" lang="en"><p>It stops when the location of the decision becomes a single point of failure, or when the worker with the prepared state is lost.</p></div><div lang="zh-CN"><p>当决策位置成为单点故障时，或者处于准备状态的工作线程丢失时，它就会停止。</p></div></div>

</li>

</ul>

<div class="bilingual-unit"><section class="jp-original" lang="ja"><p>Spanner、TiDB、CockroachDBは、決定とprepareした状態を合意アルゴリズムで複製されたストレージに置くことで、参加者間で結果が食い違うのを防ぎ、障害で処理が止まる場面を減らしています。<br/>
ScalarDBは、下位のデータベースが備える線形化可能な条件付き書き込みと読み取り、永続性を利用して、参加者間で結果が食い違うのを防いでいます。<br/>
障害時に処理を続けられるかは、下位のデータベースの複製構成にも左右されます。</p></section><div class="parallel-en" lang="en"><p>Spanner, TiDB, and CockroachDB use a consensus algorithm to store decisions and prepared states in replicated storage, thereby preventing discrepancies in results between participants and reducing the number of instances in which processing stops due to failures.<br/> ScalarDB leverages the underlying database&#x27;s linearizable conditional writes and reads, and persistence to prevent inconsistent results across participants.<br/> Continuation of processing in the event of a failure also depends on the replication configuration of the underlying database.</p></div><div lang="zh-CN"><p>Spanner、TiDB 和 CockroachDB 使用共识算法将决策和准备状态存储在复制存储中，从而防止参与者之间的结果出现差异，并减少因故障而导致处理停止的实例数量。<br/> ScalarDB 利用底层数据库的线性化条件写入和读取以及持久性来防止参与者之间出现不一致的结果。<br/> 发生故障时是否继续处理还取决于底层数据库的复制配置。</p></div></div>

<div class="bilingual-unit"><section class="jp-original" lang="ja"><p>つまり、問うべきは「2PCか分散合意か」ではなく、<strong>「決定がどこで、どの障害のもとで確定するのか」</strong> です。</p></section><div class="parallel-en" lang="en"><p>In other words, the question we should ask is not &quot;2PC or distributed consensus,&quot; but<strong>“Where and under what obstacles will the decision be finalized?”</strong> It is.</p></div><div lang="zh-CN"><p>换句话说，我们应该问的问题不是“2PC或分布式共识”，而是<strong>“该决定将在哪里、在什么障碍下最终确定？”</strong> 是的。</p></div></div>

<div class="bilingual-unit"><section class="jp-original" lang="ja"><p>2PCを使うシステムを設計したり選定したりするときは、次の3点を確認しましょう。</p></section><div class="parallel-en" lang="en"><p>When designing or selecting a system that uses 2PCs, check the following three points.</p></div><div lang="zh-CN"><p>当设计或选择使用 2PC 的系统时，请检查以下三点。</p></div></div>

<ul>

<li>

<div class="bilingual-unit"><section class="jp-original" lang="ja"><p>決定はどこに書かれ、最大何台のノードが故障しても読み出せるのか</p></section><div class="parallel-en" lang="en"><p>Where are decisions written and can they be read even if up to how many nodes fail?</p></div><div lang="zh-CN"><p>决策写在哪里？即使最多有多少个节点发生故障，也可以读取决策吗？</p></div></div>

</li>

<li>

<div class="bilingual-unit"><section class="jp-original" lang="ja"><p>prepareした状態はクラッシュやフェイルオーバーのあとも残るのか</p></section><div class="parallel-en" lang="en"><p>Does the prepared state remain after a crash or failover?</p></div><div lang="zh-CN"><p>崩溃或故障转移后是否仍保持准备状态？</p></div></div>

</li>

<li>

<div class="bilingual-unit"><section class="jp-original" lang="ja"><p>タイムアウトは決定の書き込みを試みるきっかけにとどまっているのか、それともタイムアウトだけで結果が決まってしまうのか</p></section><div class="parallel-en" lang="en"><p>Is the timeout just a trigger for trying to write a decision, or does the timeout alone determine the outcome?</p></div><div lang="zh-CN"><p>超时只是尝试编写决策的触发因素，还是超时本身就决定了结果？</p></div></div>

</li>

</ul>

## 参考文献

<p><span class="jp-original" lang="ja">参考文献</span><span class="parallel-en" lang="en">References</span></p>

<ul>

<li>

<div class="bilingual-unit"><section class="jp-original" lang="ja"><p><a href="https://www.docswell.com/s/kumagi/ZXYYLN-let-me-talk-about-distributed-system">分散システムについて語らせてくれ</a></p></section><div class="parallel-en" lang="en"><p><a href="https://www.docswell.com/s/kumagi/ZXYYLN-let-me-talk-about-distributed-system"> Let me talk about distributed systems </a></p></div><div lang="zh-CN"><p><a href="https://www.docswell.com/s/kumagi/ZXYYLN-let-me-talk-about-distributed-system"> 先说分布式系统 </a></p></div></div>

</li>

<li>

<div class="bilingual-unit"><section class="jp-original" lang="ja"><p><a href="https://bwlampson.site/21-CrashRecovery/Abstract.html">Crash Recovery in a Distributed Data Storage System</a></p></section><div class="parallel-en" lang="en"><p><a href="https://bwlampson.site/21-CrashRecovery/Abstract.html">Crash Recovery in a Distributed Data Storage System</a></p></div><div lang="zh-CN"><p><a href="https://bwlampson.site/21-CrashRecovery/Abstract.html">分布式数据存储系统中的崩溃恢复</a></p></div></div>

</li>

<li>

<div class="bilingual-unit"><section class="jp-original" lang="ja"><p><a href="https://arxiv.org/abs/cs/0408036">Consensus on Transaction Commit</a></p></section><div class="parallel-en" lang="en"><p><a href="https://arxiv.org/abs/cs/0408036">Consensus on Transaction Commit</a></p></div><div lang="zh-CN"><p><a href="https://arxiv.org/abs/cs/0408036">事务提交共识</a></p></div></div>

</li>

<li>

<p><a href="https://lamport.azurewebsites.net/pubs/paxos-simple.pdf">Paxos Made Simple</a></p>

</li>

<li>

<p><a href="https://cs.brown.edu/~mph/Herlihy91/p124-herlihy.pdf">Wait-Free Synchronization</a></p>

</li>

<li>

<div class="bilingual-unit"><section class="jp-original" lang="ja"><p><a href="https://cs.brown.edu/~mph/HerlihyW90/p463-herlihy.pdf">Linearizability: A Correctness Condition for Concurrent Objects</a></p></section><div class="parallel-en" lang="en"><p><a href="https://cs.brown.edu/~mph/HerlihyW90/p463-herlihy.pdf">Linearizability: A Correctness Condition for Concurrent Objects</a></p></div><div lang="zh-CN"><p><a href="https://cs.brown.edu/~mph/HerlihyW90/p463-herlihy.pdf">线性化：并发对象的正确性条件</a></p></div></div>

</li>

<li>

<p><a href="https://www.cs.purdue.edu/homes/bb/cs542-06Spr-bb/Nonblock-Skeen-81.pdf">Nonblocking Commit Protocols</a></p>

</li>

<li>

<div class="bilingual-unit"><section class="jp-original" lang="ja"><p><a href="https://groups.csail.mit.edu/tds/papers/Lynch/jacm85.pdf">Impossibility of Distributed Consensus with One Faulty Process</a></p></section><div class="parallel-en" lang="en"><p><a href="https://groups.csail.mit.edu/tds/papers/Lynch/jacm85.pdf">Impossibility of Distributed Consensus with One Faulty Process</a></p></div><div lang="zh-CN"><p><a href="https://groups.csail.mit.edu/tds/papers/Lynch/jacm85.pdf">一个错误的流程不可能达成分布式共识</a></p></div></div>

</li>

<li>

<div class="bilingual-unit"><section class="jp-original" lang="ja"><p><a href="https://cs-people.bu.edu/mathan/reading-groups/papers-classics/R-XactMgmt.pdf">Transaction Management in the R&#42; Distributed Database Management System</a></p></section><div class="parallel-en" lang="en"><p><a href="https://cs-people.bu.edu/mathan/reading-groups/papers-classics/R-XactMgmt.pdf">Transaction Management in the R&#42; Distributed Database Management System</a></p></div><div lang="zh-CN"><p><a href="https://cs-people.bu.edu/mathan/reading-groups/papers-classics/R-XactMgmt.pdf">R&#42; 分布式数据库管理系统中的事务管理</a></p></div></div>

</li>

<li>

<div class="bilingual-unit"><section class="jp-original" lang="ja"><p><a href="https://research.google/pubs/spanner-googles-globally-distributed-database-2">Spanner: Google&#x27;s Globally-Distributed Database</a>（ACM TOCS 31(3), 2013, <a href="https://doi.org/10.1145/2491245">DOI 10.1145/2491245</a>）</p></section><div class="parallel-en" lang="en"><p><a href="https://research.google/pubs/spanner-googles-globally-distributed-database-2">Spanner: Google&#x27;s Globally-Distributed Database</a>（ACM TOCS 31(3), 2013, <a href="https://doi.org/10.1145/2491245">DOI 10.1145/2491245</a>）</p></div><div lang="zh-CN"><p><a href="https://research.google/pubs/spanner-googles-globally-distributed-database-2">Spanner：Google 的全球分布式数据库</a>（ACM TOCS 31(3), 2013, <a href="https://doi.org/10.1145/2491245">DOI 10.1145/2491245</a>）</p></div></div>

</li>

<li>

<p><a href="https://pdos.csail.mit.edu/6.824/notes/l-spanner.txt">6.5840 2026 Lecture 12: Spanner</a></p>

</li>

<li>

<div class="bilingual-unit"><section class="jp-original" lang="ja"><p><a href="https://www.usenix.org/legacy/event/osdi10/tech/full_papers/Peng.pdf">Large-scale Incremental Processing Using Distributed Transactions and Notifications</a></p></section><div class="parallel-en" lang="en"><p><a href="https://www.usenix.org/legacy/event/osdi10/tech/full_papers/Peng.pdf">Large-scale Incremental Processing Using Distributed Transactions and Notifications</a></p></div><div lang="zh-CN"><p><a href="https://www.usenix.org/legacy/event/osdi10/tech/full_papers/Peng.pdf">使用分布式事务和通知进行大规模增量处理</a></p></div></div>

</li>

<li>

<div class="bilingual-unit"><section class="jp-original" lang="ja"><p><a href="https://tikv.github.io/sig-transaction/design/async-commit">Async commit - TiKV sig-transaction</a></p></section><div class="parallel-en" lang="en"><p><a href="https://tikv.github.io/sig-transaction/design/async-commit">Async commit - TiKV sig-transaction</a></p></div><div lang="zh-CN"><p><a href="https://tikv.github.io/sig-transaction/design/async-commit">异步提交 - TiKV sig-transaction</a></p></div></div>

</li>

<li>

<div class="bilingual-unit"><section class="jp-original" lang="ja"><p><a href="https://pingcap.github.io/tidb-dev-guide/understand-tidb/lock-resolver.html">Lock Resolver - TiDB Development Guide</a></p></section><div class="parallel-en" lang="en"><p><a href="https://pingcap.github.io/tidb-dev-guide/understand-tidb/lock-resolver.html">Lock Resolver - TiDB Development Guide</a></p></div><div lang="zh-CN"><p><a href="https://pingcap.github.io/tidb-dev-guide/understand-tidb/lock-resolver.html">锁解析器 - TiDB 开发指南</a></p></div></div>

</li>

<li>

<div class="bilingual-unit"><section class="jp-original" lang="ja"><p><a href="https://pingcap.github.io/tidb-dev-guide/understand-tidb/transaction.html">Transaction - TiDB Development Guide</a></p></section><div class="parallel-en" lang="en"><p><a href="https://pingcap.github.io/tidb-dev-guide/understand-tidb/transaction.html">Transaction - TiDB Development Guide</a></p></div><div lang="zh-CN"><p><a href="https://pingcap.github.io/tidb-dev-guide/understand-tidb/transaction.html">事务 - TiDB 开发指南</a></p></div></div>

</li>

<li>

<div class="bilingual-unit"><section class="jp-original" lang="ja"><p><a href="https://tikv.org/deep-dive/distributed-transaction/percolator/">Percolator - TiKV Deep Dive</a></p></section><div class="parallel-en" lang="en"><p><a href="https://tikv.org/deep-dive/distributed-transaction/percolator/">Percolator - TiKV Deep Dive</a></p></div><div lang="zh-CN"><p><a href="https://tikv.org/deep-dive/distributed-transaction/percolator/">Percolator - TiKV 深度探究</a></p></div></div>

</li>

<li>

<div class="bilingual-unit"><section class="jp-original" lang="ja"><p><a href="https://github.com/tikv/sig-transaction/blob/master/design/async-commit/spec.md">Async commit spec - tikv/sig-transaction</a></p></section><div class="parallel-en" lang="en"><p><a href="https://github.com/tikv/sig-transaction/blob/master/design/async-commit/spec.md">Async commit spec - tikv/sig-transaction</a></p></div><div lang="zh-CN"><p><a href="https://github.com/tikv/sig-transaction/blob/master/design/async-commit/spec.md">异步提交规范 - tikv/sig-transaction</a></p></div></div>

</li>

<li>

<p><a href="https://github.com/tikv/client-go">tikv/client-go</a></p>

</li>

<li>

<div class="bilingual-unit"><section class="jp-original" lang="ja"><p><a href="https://github.com/tikv/tikv/pull/5575">tikv/tikv #5575 txn: protect primary locks of pessimistic transactions from being collapsed</a></p></section><div class="parallel-en" lang="en"><p><a href="https://github.com/tikv/tikv/pull/5575">tikv/tikv #5575 txn: protect primary locks of pessimistic transactions from being collapsed</a></p></div><div lang="zh-CN"><p><a href="https://github.com/tikv/tikv/pull/5575">tikv/tikv #5575 txn：保护悲观事务的主锁不被崩溃</a></p></div></div>

</li>

<li>

<div class="bilingual-unit"><section class="jp-original" lang="ja"><p><a href="https://github.com/tikv/tikv/pull/3290">tikv/tikv #3290 Txn: collapse continuous rollbacks</a></p></section><div class="parallel-en" lang="en"><p><a href="https://github.com/tikv/tikv/pull/3290">tikv/tikv #3290 Txn: collapse continuous rollbacks</a></p></div><div lang="zh-CN"><p><a href="https://github.com/tikv/tikv/pull/3290">tikv/tikv #3290 Txn：崩溃连续回滚</a></p></div></div>

</li>

<li>

<div class="bilingual-unit"><section class="jp-original" lang="ja"><p><a href="https://github.com/tikv/tikv/pull/16621">tikv/tikv #16621 txn: Fix the issue that CheckTxnStatus didn&#x27;t make rollback on optimistic transaction&#x27;s primary protected, which may break transaction atomicity</a></p></section><div class="parallel-en" lang="en"><p><a href="https://github.com/tikv/tikv/pull/16621">tikv/tikv #16621 txn: Fix the issue that CheckTxnStatus didn&#x27;t make rollback on optimistic transaction&#x27;s primary protected, which may break transaction atomicity</a></p></div><div lang="zh-CN"><p><a href="https://github.com/tikv/tikv/pull/16621">tikv/tikv #16621 txn：修复 CheckTxnStatus 未对乐观事务的主 protected 进行回滚，可能会破坏事务原子性的问题</a></p></div></div>

</li>

<li>

<div class="bilingual-unit"><section class="jp-original" lang="ja"><p><a href="https://www.cockroachlabs.com/docs/stable/architecture/transaction-layer">Transaction Layer - CockroachDB Docs</a></p></section><div class="parallel-en" lang="en"><p><a href="https://www.cockroachlabs.com/docs/stable/architecture/transaction-layer">Transaction Layer - CockroachDB Docs</a></p></div><div lang="zh-CN"><p><a href="https://www.cockroachlabs.com/docs/stable/architecture/transaction-layer">事务层 - CockroachDB 文档</a></p></div></div>

</li>

<li>

<p><a href="https://github.com/cockroachdb/cockroach/blob/master/docs/tla-plus/ParallelCommits/ParallelCommits.tla">ParallelCommits.tla - cockroachdb/cockroach</a></p>

</li>

<li>

<div class="bilingual-unit"><section class="jp-original" lang="ja"><p><a href="https://www.cockroachlabs.com/blog/parallel-commits/">Parallel Commits: An atomic commit protocol for globally distributed transactions - Cockroach Labs</a></p></section><div class="parallel-en" lang="en"><p><a href="https://www.cockroachlabs.com/blog/parallel-commits/">Parallel Commits: An atomic commit protocol for globally distributed transactions - Cockroach Labs</a></p></div><div lang="zh-CN"><p><a href="https://www.cockroachlabs.com/blog/parallel-commits/">并行提交：全球分布式事务的原子提交协议 - Cockroach Labs</a></p></div></div>

</li>

<li>

<p><a href="https://github.com/cockroachdb/cockroach/issues/174966">cockroachdb/cockroach #174966</a></p>

</li>

<li>

<p><a href="https://github.com/cockroachdb/cockroach/blob/master/pkg/kv/kvserver/replica_tscache.go">replica_tscache.go - cockroachdb/cockroach</a></p>

</li>

<li>

<p><a href="https://github.com/cockroachdb/cockroach/blob/master/pkg/kv/kvserver/tscache/cache.go">tscache/cache.go - cockroachdb/cockroach</a></p>

</li>

<li>

<div class="bilingual-unit"><section class="jp-original" lang="ja"><p><a href="https://www.vldb.org/pvldb/vol16/p3768-yamada.pdf">ScalarDB: Universal Transaction Manager for Polystores</a></p></section><div class="parallel-en" lang="en"><p><a href="https://www.vldb.org/pvldb/vol16/p3768-yamada.pdf">ScalarDB: Universal Transaction Manager for Polystores</a></p></div><div lang="zh-CN"><p><a href="https://www.vldb.org/pvldb/vol16/p3768-yamada.pdf">ScalarDB：Polystores 的通用事务管理器</a></p></div></div>

</li>

<li>

<div class="bilingual-unit"><section class="jp-original" lang="ja"><p><a href="https://scalardb.scalar-labs.com/docs/latest/consensus-commit/">Consensus Commit Protocol - ScalarDB Docs</a></p></section><div class="parallel-en" lang="en"><p><a href="https://scalardb.scalar-labs.com/docs/latest/consensus-commit/">Consensus Commit Protocol - ScalarDB Docs</a></p></div><div lang="zh-CN"><p><a href="https://scalardb.scalar-labs.com/docs/latest/consensus-commit/">共识提交协议 - ScalarDB 文档</a></p></div></div>

</li>

<li>

<div class="bilingual-unit"><section class="jp-original" lang="ja"><p><a href="https://scalardb.scalar-labs.com/docs/latest/database-configurations/">Configure Databases for ScalarDB - ScalarDB Docs</a></p></section><div class="parallel-en" lang="en"><p><a href="https://scalardb.scalar-labs.com/docs/latest/database-configurations/">Configure Databases for ScalarDB - ScalarDB Docs</a></p></div><div lang="zh-CN"><p><a href="https://scalardb.scalar-labs.com/docs/latest/database-configurations/">为 ScalarDB 配置数据库 - ScalarDB 文档</a></p></div></div>

</li>

<li>

<div class="bilingual-unit"><section class="jp-original" lang="ja"><p><a href="https://scalardb.scalar-labs.com/docs/latest/database-adapters/">Database Adapters - ScalarDB Docs</a></p></section><div class="parallel-en" lang="en"><p><a href="https://scalardb.scalar-labs.com/docs/latest/database-adapters/">Database Adapters - ScalarDB Docs</a></p></div><div lang="zh-CN"><p><a href="https://scalardb.scalar-labs.com/docs/latest/database-adapters/">数据库适配器 - ScalarDB 文档</a></p></div></div>

</li>

<li>

<p><a href="https://github.com/scalar-labs/scalardb/releases/tag/v3.19.0">ScalarDB v3.19.0 Release</a></p>

</li>

<li>

<p><a href="https://github.com/scalar-labs/scalardb">scalar-labs/scalardb</a></p>

</li>

<li>

<div class="bilingual-unit"><section class="jp-original" lang="ja"><p><a href="https://github.com/scalar-labs/scalardb/pull/2050">scalar-labs/scalardb #2050 Remove ScalarDB Server</a></p></section><div class="parallel-en" lang="en"><p><a href="https://github.com/scalar-labs/scalardb/pull/2050">scalar-labs/scalardb #2050 Remove ScalarDB Server</a></p></div><div lang="zh-CN"><p><a href="https://github.com/scalar-labs/scalardb/pull/2050">scalar-labs/scalardb #2050 删除 ScalarDB 服务器</a></p></div></div>

</li>

<li>

<div class="bilingual-unit"><section class="jp-original" lang="ja"><p><a href="https://github.com/scalar-labs/scalar-jepsen">scalar-labs/scalar-jepsen</a></p></section><div class="parallel-en" lang="en"><p><a href="https://github.com/scalar-labs/scalar-jepsen">scalar-labs/scalar-jepsen</a></p></div><div lang="zh-CN"><p><a href="https://github.com/scalar-labs/scalar-jepsen">标量实验室/标量杰普森</a></p></div></div>

</li>

<li>

<p><a href="https://github.com/jepsen-io/jepsen">jepsen-io/jepsen</a></p>

</li>

<li>

<div class="bilingual-unit"><section class="jp-original" lang="ja"><p><a href="https://www.vldb.org/pvldb/vol14/p268-alvaro.pdf">Elle: Inferring Isolation Anomalies from Experimental Observations</a></p></section><div class="parallel-en" lang="en"><p><a href="https://www.vldb.org/pvldb/vol14/p268-alvaro.pdf">Elle: Inferring Isolation Anomalies from Experimental Observations</a></p></div><div lang="zh-CN"><p><a href="https://www.vldb.org/pvldb/vol14/p268-alvaro.pdf">Elle：从实验观察中推断隔离异常</a></p></div></div>

</li>

<li>

<div class="bilingual-unit"><section class="jp-original" lang="ja"><p><a href="https://blog.github.com/news-insights/company-news/oct21-post-incident-analysis/">October 21 post-incident analysis - The GitHub Blog</a></p></section><div class="parallel-en" lang="en"><p><a href="https://blog.github.com/news-insights/company-news/oct21-post-incident-analysis/">October 21 post-incident analysis - The GitHub Blog</a></p></div><div lang="zh-CN"><p><a href="https://blog.github.com/news-insights/company-news/oct21-post-incident-analysis/">10 月 21 日事件后分析 - GitHub 博客</a></p></div></div>

</li>

<li>

<div class="bilingual-unit"><section class="jp-original" lang="ja"><p><a href="https://blog.github.com/engineering/infrastructure/mysql-high-availability-at-github/">MySQL High Availability at GitHub - The GitHub Blog</a></p></section><div class="parallel-en" lang="en"><p><a href="https://blog.github.com/engineering/infrastructure/mysql-high-availability-at-github/">MySQL High Availability at GitHub - The GitHub Blog</a></p></div><div lang="zh-CN"><p><a href="https://blog.github.com/engineering/infrastructure/mysql-high-availability-at-github/">GitHub 上的 MySQL 高可用性 - GitHub 博客</a></p></div></div>

</li>

<li>

<div class="bilingual-unit"><section class="jp-original" lang="ja"><p><a href="https://dev.mysql.com/doc/refman/8.0/en/xa-restrictions.html">Restrictions on XA Transactions - MySQL 8.0 Reference Manual</a></p></section><div class="parallel-en" lang="en"><p><a href="https://dev.mysql.com/doc/refman/8.0/en/xa-restrictions.html">Restrictions on XA Transactions - MySQL 8.0 Reference Manual</a></p></div><div lang="zh-CN"><p><a href="https://dev.mysql.com/doc/refman/8.0/en/xa-restrictions.html">XA 事务的限制 - MySQL 8.0 参考手册</a></p></div></div>

</li>

<li>

<div class="bilingual-unit"><section class="jp-original" lang="ja"><p><a href="https://dev.mysql.com/doc/relnotes/mysql/5.7/en/news-5-7-7.html">Changes in MySQL 5.7.7 - MySQL 5.7 Release Notes</a></p></section><div class="parallel-en" lang="en"><p><a href="https://dev.mysql.com/doc/relnotes/mysql/5.7/en/news-5-7-7.html">Changes in MySQL 5.7.7 - MySQL 5.7 Release Notes</a></p></div><div lang="zh-CN"><p><a href="https://dev.mysql.com/doc/relnotes/mysql/5.7/en/news-5-7-7.html">MySQL 5.7.7 中的更改 - MySQL 5.7 发行说明</a></p></div></div>

</li>

<li>

<div class="bilingual-unit"><section class="jp-original" lang="ja"><p><a href="https://cassandra.apache.org/doc/latest/cassandra/managing/configuration/cass_yaml_file.html">cassandra.yaml file configuration - Apache Cassandra Documentation</a></p></section><div class="parallel-en" lang="en"><p><a href="https://cassandra.apache.org/doc/latest/cassandra/managing/configuration/cass_yaml_file.html">cassandra.yaml file configuration - Apache Cassandra Documentation</a></p></div><div lang="zh-CN"><p><a href="https://cassandra.apache.org/doc/latest/cassandra/managing/configuration/cass_yaml_file.html">cassandra.yaml 文件配置 - Apache Cassandra 文档</a></p></div></div>

</li>

<li>

<div class="bilingual-unit"><section class="jp-original" lang="ja"><p><a href="https://pubs.opengroup.org/onlinepubs/009680699/toc.pdf">Distributed TP: The XA Specification - The Open Group</a></p></section><div class="parallel-en" lang="en"><p><a href="https://pubs.opengroup.org/onlinepubs/009680699/toc.pdf">Distributed TP: The XA Specification - The Open Group</a></p></div><div lang="zh-CN"><p><a href="https://pubs.opengroup.org/onlinepubs/009680699/toc.pdf">分布式 TP：XA 规范 - The Open Group</a></p></div></div>

</li>

<li>

<div class="bilingual-unit"><section class="jp-original" lang="ja"><p><a href="https://docs.oracle.com/cd/E13222_01/wls/docs70/jta/glossary.html">Glossary of Terms - Programming WebLogic JTA</a></p></section><div class="parallel-en" lang="en"><p><a href="https://docs.oracle.com/cd/E13222_01/wls/docs70/jta/glossary.html">Glossary of Terms - Programming WebLogic JTA</a></p></div><div lang="zh-CN"><p><a href="https://docs.oracle.com/cd/E13222_01/wls/docs70/jta/glossary.html">术语表 - WebLogic JTA 编程</a></p></div></div>

</li>

<li>

<div class="bilingual-unit"><section class="jp-original" lang="ja"><p><a href="https://docs.wildfly.org/wildfly-operator/user-guide.html">WildFly Operator User Guide</a></p></section><div class="parallel-en" lang="en"><p><a href="https://docs.wildfly.org/wildfly-operator/user-guide.html">WildFly Operator User Guide</a></p></div><div lang="zh-CN"><p><a href="https://docs.wildfly.org/wildfly-operator/user-guide.html">WildFly 操作员用户指南</a></p></div></div>

</li>

<li>

<p><a href="https://www.narayana.io/docs/project/index.html">Narayana Project Documentation</a></p>

</li>

<li>

<p><a href="https://github.com/jbosstm/narayana/blob/main/ArjunaJTA/jta/classes/com/arjuna/ats/internal/jta/recovery/arjunacore/XARecoveryModule.java">XARecoveryModule.java - jbosstm/narayana</a></p>

</li>

<li>

<p><a href="https://github.com/jbosstm/narayana/blob/main/ArjunaJTA/jta/classes/com/arjuna/ats/jta/common/JTAEnvironmentBean.java">JTAEnvironmentBean.java - jbosstm/narayana</a></p>

</li>

</ul>

<hr/>

<ol>

<li id="fn:1">

<div class="bilingual-unit"><section class="jp-original" lang="ja"><p>
Maurice P. Herlihy, Jeannette M. Wing, &quot;Linearizability: A Correctness Condition for Concurrent Objects&quot;, ACM TOPLAS 12(3), 1990<a href="#fnref:1">↩</a></p></section><div class="parallel-en" lang="en"><p> Maurice P. Herlihy, Jeannette M. Wing, &quot;Linearizability: A Correctness Condition for Concurrent Objects&quot;, ACM TOPLAS 12(3), 1990<a href="#fnref:1">↩</a></p></div><div lang="zh-CN"><p> Maurice P. Herlihy、Jeannette M. Wing，“线性化：并发对象的正确性条件”，ACM TOPLAS 12(3)，1990<a href="#fnref:1">↩</a></p></div></div>

</li>

<li id="fn:2">

<div class="bilingual-unit"><section class="jp-original" lang="ja"><p>
Butler W. Lampson, Howard E. Sturgis, &quot;Crash Recovery in a Distributed Data Storage System&quot;, 1979, §4.1、§5.1<a href="#fnref:2">↩</a></p></section><div class="parallel-en" lang="en"><p> Butler W. Lampson, Howard E. Sturgis, &quot;Crash Recovery in a Distributed Data Storage System&quot;, 1979, §4.1、§5.1<a href="#fnref:2">↩</a></p></div><div lang="zh-CN"><p> Butler W. Lampson、Howard E. Sturgis，“分布式数据存储系统中的崩溃恢复”，1979 年，§4.1、§5.1<a href="#fnref:2">↩</a></p></div></div>

</li>

<li id="fn:3">

<div class="bilingual-unit"><section class="jp-original" lang="ja"><p>
Chandrasekaran Mohan ほか, &quot;Transaction Management in the R&#42; Distributed Database Management System&quot;, ACM TODS 11(4), 1986, §2.1。The Open Group, &quot;Distributed TP: The XA Specification&quot;, §7.2、および§5のxa_prepare()<a href="#fnref:3">↩</a></p></section><div class="parallel-en" lang="en"><p>Chandrasekaran Mohan et al., &quot;Transaction Management in the R&#42; Distributed Database Management System&quot;, ACM TODS 11(4), 1986, §2.1. The Open Group, &quot;Distributed TP: The XA Specification&quot;, §7.2, and xa_prepare() <a href="#fnref:3"> ↩ </a> in §5</p></div><div lang="zh-CN"><p>Chandrasekaran Mohan 等人，“R&#42; 分布式数据库管理系统中的事务管理”，ACM TODS 11(4)，1986，§2.1。 The Open Group，“分布式 TP：XA 规范”，第 7.2 节，以及第 5 节中的 xa_prepare() <a href="#fnref:3"> ↩ </a></p></div></div>

</li>

<li id="fn:4">

<div class="bilingual-unit"><section class="jp-original" lang="ja"><p>
Michael J. Fischer, Nancy A. Lynch, Michael S. Paterson, &quot;Impossibility of Distributed Consensus with One Faulty Process&quot;, Journal of the ACM 32(2), 1985, §1、§2<a href="#fnref:4">↩</a></p></section><div class="parallel-en" lang="en"><p> Michael J. Fischer, Nancy A. Lynch, Michael S. Paterson, &quot;Impossibility of Distributed Consensus with One Faulty Process&quot;, Journal of the ACM 32(2), 1985, §1、§2<a href="#fnref:4">↩</a></p></div><div lang="zh-CN"><p> Michael J. Fischer、Nancy A. Lynch、Michael S. Paterson，“通过一个错误流程不可能达成分布式共识”，ACM 杂志 32(2)，1985 年，§1、§2<a href="#fnref:4">↩</a></p></div></div>

</li>

<li id="fn:5">

<div class="bilingual-unit"><section class="jp-original" lang="ja"><p>
Dale Skeen, &quot;Nonblocking Commit Protocols&quot;, ACM SIGMOD 1981<a href="#fnref:5">↩</a></p></section><div class="parallel-en" lang="en"><p> Dale Skeen, &quot;Nonblocking Commit Protocols&quot;, ACM SIGMOD 1981<a href="#fnref:5">↩</a></p></div><div lang="zh-CN"><p> Dale Skeen，“非阻塞提交协议”，ACM SIGMOD 1981<a href="#fnref:5">↩</a></p></div></div>

</li>

<li id="fn:6">

<div class="bilingual-unit"><section class="jp-original" lang="ja"><p>
Michael J. Fischer, Nancy A. Lynch, Michael S. Paterson, &quot;Impossibility of Distributed Consensus with One Faulty Process&quot;, Journal of the ACM 32(2), 1985, §1、§2<a href="#fnref:6">↩</a></p></section><div class="parallel-en" lang="en"><p> Michael J. Fischer, Nancy A. Lynch, Michael S. Paterson, &quot;Impossibility of Distributed Consensus with One Faulty Process&quot;, Journal of the ACM 32(2), 1985, §1、§2<a href="#fnref:6">↩</a></p></div><div lang="zh-CN"><p> Michael J. Fischer、Nancy A. Lynch、Michael S. Paterson，“通过一个错误流程不可能达成分布式共识”，ACM 杂志 32(2)，1985 年，§1、§2<a href="#fnref:6">↩</a></p></div></div>

</li>

<li id="fn:7">

<div class="bilingual-unit"><section class="jp-original" lang="ja"><p>
Jim Gray, Leslie Lamport, &quot;Consensus on Transaction Commit&quot;, Microsoft Research Technical Report MSR-TR-2003-96, 2004（arXiv:cs/0408036）, §3.3。節番号はこの版によります。同論文はのちに ACM TODS 31(1), 2006 に掲載されています<a href="#fnref:7">↩</a></p></section><div class="parallel-en" lang="en"><p>Jim Gray, Leslie Lamport, &quot;Consensus on Transaction Commit&quot;, Microsoft Research Technical Report MSR-TR-2003-96, 2004 (arXiv:cs/0408036), §3.3. Section numbers are according to this edition. The paper was later published in ACM TODS 31(1), 2006. <a href="#fnref:7"> ↩ </a></p></div><div lang="zh-CN"><p>Jim Gray、Leslie Lamport，“事务提交共识”，Microsoft 研究技术报告 MSR-TR-2003-96，2004 年 (arXiv:cs/0408036)，§3.3。章节编号根据此版本。该论文随后发表于 ACM TODS 31(1), 2006。 <a href="#fnref:7"> ↩ </a></p></div></div>

</li>

<li id="fn:8">

<div class="bilingual-unit"><section class="jp-original" lang="ja"><p>
Gray, Lamport（前掲）, 要旨、§4.2、§5<a href="#fnref:8">↩</a></p></section><div class="parallel-en" lang="en"><p>Gray, Lamport (cited above), Abstract, §4.2, §5 <a href="#fnref:8"> ↩ </a></p></div><div lang="zh-CN"><p>格雷，兰波特（上文引用），摘要，§4.2，§5 <a href="#fnref:8"> ↩ </a></p></div></div>

</li>

<li id="fn:9">

<div class="bilingual-unit"><section class="jp-original" lang="ja"><p>
Gray, Lamport（前掲）, 要旨、§4.2、§5<a href="#fnref:9">↩</a></p></section><div class="parallel-en" lang="en"><p>Gray, Lamport (cited above), Abstract, §4.2, §5 <a href="#fnref:9"> ↩ </a></p></div><div lang="zh-CN"><p>格雷，兰波特（上文引用），摘要，§4.2，§5 <a href="#fnref:9"> ↩ </a></p></div></div>

</li>

<li id="fn:10">

<div class="bilingual-unit"><section class="jp-original" lang="ja"><p>
Chandrasekaran Mohan, Bruce Lindsay, Ron Obermarck, &quot;Transaction Management in the R&#42; Distributed Database Management System&quot;, ACM TODS 11(4), 1986, §2.2、§3<a href="#fnref:10">↩</a></p></section><div class="parallel-en" lang="en"><p> Chandrasekaran Mohan, Bruce Lindsay, Ron Obermarck, &quot;Transaction Management in the R&#42; Distributed Database Management System&quot;, ACM TODS 11(4), 1986, §2.2、§3<a href="#fnref:10">↩</a></p></div><div lang="zh-CN"><p> Chandrasekaran Mohan、Bruce Lindsay、Ron Obermarck，“R&#42; 分布式数据库管理系统中的事务管理”，ACM TODS 11(4)，1986，§2.2、§3<a href="#fnref:10">↩</a></p></div></div>

</li>

<li id="fn:11">

<div class="bilingual-unit"><section class="jp-original" lang="ja"><p>
Mohan, Lindsay, Obermarck（前掲）, §2.2 の脚注4（および§2.1）<a href="#fnref:11">↩</a></p></section><div class="parallel-en" lang="en"><p>Mohan, Lindsay, Obermarck (supra), footnote 4 to §2.2 (and §2.1) <a href="#fnref:11"> ↩ </a></p></div><div lang="zh-CN"><p>Mohan、Lindsay、Obermarck（同上），脚注 4 至 §2.2（和 §2.1） <a href="#fnref:11"> ↩ </a></p></div></div>

</li>

<li id="fn:12">

<div class="bilingual-unit"><section class="jp-original" lang="ja"><p>
Oracle, <a href="https://dev.mysql.com/doc/relnotes/mysql/5.7/en/news-5-7-7.html">&quot;Changes in MySQL 5.7.7&quot;</a>, MySQL 5.7 Release Notes, Functionality Added or Changed の Replication の項（WL #6860）<a href="#fnref:12">↩</a></p></section><div class="parallel-en" lang="en"><p>Oracle, <a href="https://dev.mysql.com/doc/relnotes/mysql/5.7/en/news-5-7-7.html"> &quot;Changes in MySQL 5.7.7&quot; </a> , MySQL 5.7 Release Notes, Replication section of Functionality Added or Changed (WL #6860) <a href="#fnref:12"> ↩ </a></p></div><div lang="zh-CN"><p>Oracle，<a href="https://dev.mysql.com/doc/relnotes/mysql/5.7/en/news-5-7-7.html">“MySQL 5.7.7 中的更改”</a>，MySQL 5.7 发行说明，添加或更改的功能的复制部分 (WL #6860) <a href="#fnref:12"> ↩ </a></p></div></div>

</li>

<li id="fn:13">

<div class="bilingual-unit"><section class="jp-original" lang="ja"><p>
Oracle, <a href="https://dev.mysql.com/doc/relnotes/mysql/5.7/en/news-5-7-7.html">&quot;Changes in MySQL 5.7.7&quot;</a>, MySQL 5.7 Release Notes, Functionality Added or Changed の Replication の項（WL #6860）<a href="#fnref:13">↩</a></p></section><div class="parallel-en" lang="en"><p>Oracle, <a href="https://dev.mysql.com/doc/relnotes/mysql/5.7/en/news-5-7-7.html"> &quot;Changes in MySQL 5.7.7&quot; </a> , MySQL 5.7 Release Notes, Replication section of Functionality Added or Changed (WL #6860) <a href="#fnref:13"> ↩ </a></p></div><div lang="zh-CN"><p>Oracle，<a href="https://dev.mysql.com/doc/relnotes/mysql/5.7/en/news-5-7-7.html">“MySQL 5.7.7 中的更改”</a>，MySQL 5.7 发行说明，添加或更改的功能的复制部分 (WL #6860) <a href="#fnref:13"> ↩ </a></p></div></div>

</li>

<li id="fn:14">

<div class="bilingual-unit"><section class="jp-original" lang="ja"><p>
Oracle, <a href="https://dev.mysql.com/doc/refman/8.0/en/xa-restrictions.html">&quot;Restrictions on XA Transactions&quot;</a>, MySQL 8.0 Reference Manual, 15.3.8.3<a href="#fnref:14">↩</a></p></section><div class="parallel-en" lang="en"><p> Oracle, <a href="https://dev.mysql.com/doc/refman/8.0/en/xa-restrictions.html">&quot;Restrictions on XA Transactions&quot;</a>, MySQL 8.0 Reference Manual, 15.3.8.3<a href="#fnref:14">↩</a></p></div><div lang="zh-CN"><p> Oracle, <a href="https://dev.mysql.com/doc/refman/8.0/en/xa-restrictions.html">“XA事务限制”</a>, MySQL 8.0 Reference Manual, 15.3.8.3<a href="#fnref:14">↩</a></p></div></div>

</li>

<li id="fn:15">

<div class="bilingual-unit"><section class="jp-original" lang="ja"><p>
Hiroyuki Yamada, Toshihiro Suzuki, Yuji Ito, Jun Nemoto, &quot;ScalarDB: Universal Transaction Manager for Polystores&quot;, PVLDB 16(12), 2023, §7.1、§7.2<a href="#fnref:15">↩</a></p></section><div class="parallel-en" lang="en"><p> Hiroyuki Yamada, Toshihiro Suzuki, Yuji Ito, Jun Nemoto, &quot;ScalarDB: Universal Transaction Manager for Polystores&quot;, PVLDB 16(12), 2023, §7.1、§7.2<a href="#fnref:15">↩</a></p></div><div lang="zh-CN"><p> Hiroyuki Yamada、Toshihiro Suzuki、Yuji Ito、Jun Nemoto，“ScalarDB：Polystores 的通用事务管理器”，PVLDB 16(12), 2023，§7.1、§7.2<a href="#fnref:15">↩</a></p></div></div>

</li>

<li id="fn:16">

<div class="bilingual-unit"><section class="jp-original" lang="ja"><p>
scalar-labs/scalardb <a href="https://github.com/scalar-labs/scalardb/pull/3650">#3650 &quot;Handle coordinator state row deletion in Consensus Commit recovery and read paths&quot;</a>（v3.19.0で公開）<a href="#fnref:16">↩</a></p></section><div class="parallel-en" lang="en"><p>scalar-labs/scalardb <a href="https://github.com/scalar-labs/scalardb/pull/3650"> #3650 &quot;Handle coordinator state row deletion in Consensus Commit recovery and read paths&quot; </a> (released in v3.19.0) <a href="#fnref:16"> ↩ </a></p></div><div lang="zh-CN"><p>scalar-labs/scalardb <a href="https://github.com/scalar-labs/scalardb/pull/3650"> #3650“在共识提交恢复和读取路径中处理协调器状态行删除”</a>（在 v3.19.0 中发布）<a href="#fnref:16"> ↩ </a></p></div></div>

</li>

<li id="fn:17">

<div class="bilingual-unit"><section class="jp-original" lang="ja"><p>
scalar-labs/scalardb <a href="https://github.com/scalar-labs/scalardb/pull/3621">#3621 &quot;Return the before-image only after the lazy-recovery rollback is written on a read&quot;</a>（v3.19.0、および同日公開の3.16.6、3.17.4、3.18.1で公開）<a href="#fnref:17">↩</a></p></section><div class="parallel-en" lang="en"><p>scalar-labs/scalardb <a href="https://github.com/scalar-labs/scalardb/pull/3621"> #3621 &quot;Return the before-image only after the lazy-recovery rollback is written on a read&quot; </a> (released in v3.19.0, and 3.16.6, 3.17.4, and 3.18.1 released on the same day) <a href="#fnref:17"> ↩ </a></p></div><div lang="zh-CN"><p>scalar-labs/scalardb <a href="https://github.com/scalar-labs/scalardb/pull/3621"> #3621 “仅在读取时写入惰性恢复回滚后才返回前映像” </a>（在 v3.19.0 中发布，并于同一天发布 3.16.6、3.17.4 和 3.18.1） <a href="#fnref:17"> ↩ </a></p></div></div>

</li>

<li id="fn:18">

<div class="bilingual-unit"><section class="jp-original" lang="ja"><p>
Michael J. Fischer, Nancy A. Lynch, Michael S. Paterson, &quot;Impossibility of Distributed Consensus with One Faulty Process&quot;, Journal of the ACM 32(2), 1985, §1、§2<a href="#fnref:18">↩</a></p></section><div class="parallel-en" lang="en"><p> Michael J. Fischer, Nancy A. Lynch, Michael S. Paterson, &quot;Impossibility of Distributed Consensus with One Faulty Process&quot;, Journal of the ACM 32(2), 1985, §1、§2<a href="#fnref:18">↩</a></p></div><div lang="zh-CN"><p> Michael J. Fischer、Nancy A. Lynch、Michael S. Paterson，“通过一个错误流程不可能达成分布式共识”，ACM 杂志 32(2)，1985 年，§1、§2<a href="#fnref:18">↩</a></p></div></div>

</li>

<li id="fn:19">

<div class="bilingual-unit"><section class="jp-original" lang="ja"><p>
Leslie Lamport, &quot;Paxos Made Simple&quot;, ACM SIGACT News 32(4), 2001, §2.4<a href="#fnref:19">↩</a></p></section><div class="parallel-en" lang="en"><p> Leslie Lamport, &quot;Paxos Made Simple&quot;, ACM SIGACT News 32(4), 2001, §2.4<a href="#fnref:19">↩</a></p></div><div lang="zh-CN"><p> Leslie Lamport，“Paxos 变得简单”，ACM SIGACT 新闻 32(4)，2001，§2.4<a href="#fnref:19">↩</a></p></div></div>

</li>

<li id="fn:20">

<div class="bilingual-unit"><section class="jp-original" lang="ja"><p>
James C. Corbett ほか, &quot;Spanner: Google&#x27;s Globally-Distributed Database&quot;, ACM TOCS 31(3), 2013, §2.3。節番号は TOCS 版によります（本文で引用したロック状態の記述は OSDI 2012 版にはなく、TOCS 版で加筆されたものです）<a href="#fnref:20">↩</a></p></section><div class="parallel-en" lang="en"><p>James C. Corbett et al., &quot;Spanner: Google&#x27;s Globally-Distributed Database&quot;, ACM TOCS 31(3), 2013, §2.3. Section numbers are according to the TOCS version (the description of the lock status quoted in the main text is not in the OSDI 2012 version, but was added in the TOCS version) <a href="#fnref:20"> ↩ </a></p></div><div lang="zh-CN"><p>James C. Corbett 等人，“Spanner：Google 的全球分布式数据库”，ACM TOCS 31(3)，2013，§2.3。章节编号根据 TOCS 版本（正文引用的锁定状态描述在 OSDI 2012 版本中没有，但在 TOCS 版本中添加） <a href="#fnref:20"> ↩ </a></p></div></div>

</li>

<li id="fn:21">

<div class="bilingual-unit"><section class="jp-original" lang="ja"><p>
Corbett ほか（前掲）, §2.1<a href="#fnref:21">↩</a></p></section><div class="parallel-en" lang="en"><p>Corbett et al. (ibid.), §2.1 <a href="#fnref:21"> ↩ </a></p></div><div lang="zh-CN"><p>科贝特等人。 （同上），§2.1 <a href="#fnref:21"> ↩ </a></p></div></div>

</li>

<li id="fn:22">

<div class="bilingual-unit"><section class="jp-original" lang="ja"><p>
Corbett ほか（前掲）, §4.2.1<a href="#fnref:22">↩</a></p></section><div class="parallel-en" lang="en"><p>Corbett et al. (cited above), §4.2.1 <a href="#fnref:22"> ↩ </a></p></div><div lang="zh-CN"><p>科贝特等人。 （如上所述），§4.2.1 <a href="#fnref:22"> ↩ </a></p></div></div>

</li>

<li id="fn:23">

<div class="bilingual-unit"><section class="jp-original" lang="ja"><p>
Corbett ほか（前掲）, §2.1<a href="#fnref:23">↩</a></p></section><div class="parallel-en" lang="en"><p>Corbett et al. (ibid.), §2.1 <a href="#fnref:23"> ↩ </a></p></div><div lang="zh-CN"><p>科贝特等人。 （同上），§2.1 <a href="#fnref:23"> ↩ </a></p></div></div>

</li>

<li id="fn:24">

<div class="bilingual-unit"><section class="jp-original" lang="ja"><p>
Corbett ほか（前掲）, §4.2.1<a href="#fnref:24">↩</a></p></section><div class="parallel-en" lang="en"><p>Corbett et al. (cited above), §4.2.1 <a href="#fnref:24"> ↩ </a></p></div><div lang="zh-CN"><p>科贝特等人。 （如上所述），§4.2.1 <a href="#fnref:24"> ↩ </a></p></div></div>

</li>

<li id="fn:25">

<div class="bilingual-unit"><section class="jp-original" lang="ja"><p>
Corbett ほか（前掲）, §4.2.1<a href="#fnref:25">↩</a></p></section><div class="parallel-en" lang="en"><p>Corbett et al. (cited above), §4.2.1 <a href="#fnref:25"> ↩ </a></p></div><div lang="zh-CN"><p>科贝特等人。 （如上所述），§4.2.1 <a href="#fnref:25"> ↩ </a></p></div></div>

</li>

<li id="fn:26">

<div class="bilingual-unit"><section class="jp-original" lang="ja"><p>
MIT 6.5840, <a href="https://pdos.csail.mit.edu/6.824/notes/l-spanner.txt">&quot;6.5840 2026 Lecture 12: Spanner&quot;</a>（&quot;Read locks are not replicated via Paxos, so leader failure -&gt; abort.&quot;）<a href="#fnref:26">↩</a></p></section><div class="parallel-en" lang="en"><p> MIT 6.5840, <a href="https://pdos.csail.mit.edu/6.824/notes/l-spanner.txt">&quot;6.5840 2026 Lecture 12: Spanner&quot;</a>（&quot;Read locks are not replicated via Paxos, so leader failure -&gt; abort.&quot;）<a href="#fnref:26">↩</a></p></div><div lang="zh-CN"><p> MIT 6.5840, <a href="https://pdos.csail.mit.edu/6.824/notes/l-spanner.txt">&quot;6.5840 2026 Lecture 12: Spanner&quot;</a>（“读锁不是通过 Paxos 复制的，因此领导者失败 -&gt; 中止。”）<a href="#fnref:26">↩</a></p></div></div>

</li>

<li id="fn:27">

<div class="bilingual-unit"><section class="jp-original" lang="ja"><p>
Corbett ほか（前掲）, §4.1.1、§4.2.5<a href="#fnref:27">↩</a></p></section><div class="parallel-en" lang="en"><p>Corbett et al. (ibid.), §4.1.1, §4.2.5 <a href="#fnref:27"> ↩ </a></p></div><div lang="zh-CN"><p>科贝特等人。 （同上），§4.1.1，§4.2.5 <a href="#fnref:27"> ↩ </a></p></div></div>

</li>

<li id="fn:28">

<div class="bilingual-unit"><section class="jp-original" lang="ja"><p>
Daniel Peng, Frank Dabek, &quot;Large-scale Incremental Processing Using Distributed Transactions and Notifications&quot;, OSDI 2010, §2.2<a href="#fnref:28">↩</a></p></section><div class="parallel-en" lang="en"><p> Daniel Peng, Frank Dabek, &quot;Large-scale Incremental Processing Using Distributed Transactions and Notifications&quot;, OSDI 2010, §2.2<a href="#fnref:28">↩</a></p></div><div lang="zh-CN"><p> Daniel Peng、Frank Dabek，“使用分布式事务和通知的大规模增量处理”，OSDI 2010，§2.2<a href="#fnref:28">↩</a></p></div></div>

</li>

<li id="fn:29">

<div class="bilingual-unit"><section class="jp-original" lang="ja"><p>
Yamada ほか（前掲）, §3.1<a href="#fnref:29">↩</a></p></section><div class="parallel-en" lang="en"><p>Yamada et al. (cited above), §3.1 <a href="#fnref:29"> ↩ </a></p></div><div lang="zh-CN"><p>山田等人。 （如上所述），§3.1 <a href="#fnref:29"> ↩ </a></p></div></div>

</li>

<li id="fn:30">

<div class="bilingual-unit"><section class="jp-original" lang="ja"><p>
Maurice Herlihy, &quot;Wait-Free Synchronization&quot;, ACM TOPLAS 13(1), 1991, Theorem 5<a href="#fnref:30">↩</a></p></section><div class="parallel-en" lang="en"><p> Maurice Herlihy, &quot;Wait-Free Synchronization&quot;, ACM TOPLAS 13(1), 1991, Theorem 5<a href="#fnref:30">↩</a></p></div><div lang="zh-CN"><p> Maurice Herlihy，“无等待同步”，ACM TOPLAS 13(1)，1991，定理 5<a href="#fnref:30">↩</a></p></div></div>

</li>

<li id="fn:31">

<div class="bilingual-unit"><section class="jp-original" lang="ja"><p>
Yamada ほか（前掲）, §7.1<a href="#fnref:31">↩</a></p></section><div class="parallel-en" lang="en"><p>Yamada et al. (cited above), §7.1 <a href="#fnref:31"> ↩ </a></p></div><div lang="zh-CN"><p>山田等人。 （如上所述），§7.1 <a href="#fnref:31"> ↩ </a></p></div></div>

</li>

<li id="fn:32">

<div class="bilingual-unit"><section class="jp-original" lang="ja"><p>
Yamada ほか（前掲）, §3.2<a href="#fnref:32">↩</a></p></section><div class="parallel-en" lang="en"><p>Yamada et al. (cited above), §3.2 <a href="#fnref:32"> ↩ </a></p></div><div lang="zh-CN"><p>山田等人。 （如上所述），§3.2 <a href="#fnref:32"> ↩ </a></p></div></div>

</li>

<li id="fn:33">

<div class="bilingual-unit"><section class="jp-original" lang="ja"><p>
Yamada ほか（前掲）, §3.2<a href="#fnref:33">↩</a></p></section><div class="parallel-en" lang="en"><p>Yamada et al. (cited above), §3.2 <a href="#fnref:33"> ↩ </a></p></div><div lang="zh-CN"><p>山田等人。 （如上所述），§3.2 <a href="#fnref:33"> ↩ </a></p></div></div>

</li>

<li id="fn:34">

<div class="bilingual-unit"><section class="jp-original" lang="ja"><p>
Yamada ほか（前掲）, §3.2<a href="#fnref:34">↩</a></p></section><div class="parallel-en" lang="en"><p>Yamada et al. (cited above), §3.2 <a href="#fnref:34"> ↩ </a></p></div><div lang="zh-CN"><p>山田等人。 （如上所述），§3.2 <a href="#fnref:34"> ↩ </a></p></div></div>

</li>

<li id="fn:35">

<div class="bilingual-unit"><section class="jp-original" lang="ja"><p>
Yamada ほか（前掲）, §3.2<a href="#fnref:35">↩</a></p></section><div class="parallel-en" lang="en"><p>Yamada et al. (cited above), §3.2 <a href="#fnref:35"> ↩ </a></p></div><div lang="zh-CN"><p>山田等人。 （如上所述），§3.2 <a href="#fnref:35"> ↩ </a></p></div></div>

</li>

<li id="fn:36">

<div class="bilingual-unit"><section class="jp-original" lang="ja"><p>
scalar-labs/scalardb <a href="https://github.com/scalar-labs/scalardb/pull/3923">#3923 &quot;Report an unknown transaction status when a resent Coordinator state write conflicts&quot;</a>（v3.20.0と3.19.2で公開）<a href="#fnref:36">↩</a></p></section><div class="parallel-en" lang="en"><p>scalar-labs/scalardb <a href="https://github.com/scalar-labs/scalardb/pull/3923"> #3923 &quot;Report an unknown transaction status when a resent Coordinator state write conflicts&quot; </a> (released in v3.20.0 and 3.19.2) <a href="#fnref:36"> ↩ </a></p></div><div lang="zh-CN"><p>scalar-labs/scalardb <a href="https://github.com/scalar-labs/scalardb/pull/3923"> #3923 “当重新发送的协调者状态写入冲突时报告未知事务状态” </a>（在 v3.20.0 和 3.19.2 中发布） <a href="#fnref:36"> ↩ </a></p></div></div>

</li>

<li id="fn:37">

<div class="bilingual-unit"><section class="jp-original" lang="ja"><p>
scalar-labs/scalardb <a href="https://github.com/scalar-labs/scalardb/pull/3650">#3650 &quot;Handle coordinator state row deletion in Consensus Commit recovery and read paths&quot;</a>（v3.19.0で公開）<a href="#fnref:37">↩</a></p></section><div class="parallel-en" lang="en"><p>scalar-labs/scalardb <a href="https://github.com/scalar-labs/scalardb/pull/3650"> #3650 &quot;Handle coordinator state row deletion in Consensus Commit recovery and read paths&quot; </a> (released in v3.19.0) <a href="#fnref:37"> ↩ </a></p></div><div lang="zh-CN"><p>scalar-labs/scalardb <a href="https://github.com/scalar-labs/scalardb/pull/3650"> #3650“在共识提交恢复和读取路径中处理协调器状态行删除”</a>（在 v3.19.0 中发布）<a href="#fnref:37"> ↩ </a></p></div></div>

</li>

<li id="fn:38">

<div class="bilingual-unit"><section class="jp-original" lang="ja"><p>
Yamada ほか（前掲）, §9<a href="#fnref:38">↩</a></p></section><div class="parallel-en" lang="en"><p>Yamada et al. (cited above), §9 <a href="#fnref:38"> ↩ </a></p></div><div lang="zh-CN"><p>山田等人。 （如上所述），§9 <a href="#fnref:38"> ↩ </a></p></div></div>

</li>

<li id="fn:39">

<div class="bilingual-unit"><section class="jp-original" lang="ja"><p>
Gray, Lamport（前掲）, §3.1（2PC）、§4.2（Paxos Commit）、付録A<a href="#fnref:39">↩</a></p></section><div class="parallel-en" lang="en"><p>Gray, Lamport (supra), §3.1 (2PC), §4.2 (Paxos Commit), Appendix A <a href="#fnref:39"> ↩ </a></p></div><div lang="zh-CN"><p>Gray，Lamport（上文），§3.1 (2PC)，§4.2（Paxos Commit），附录 A <a href="#fnref:39"> ↩ </a></p></div></div>

</li>

<li id="fn:40">

<div class="bilingual-unit"><section class="jp-original" lang="ja"><p>
scalar-labs/scalar-jepsen の README（<code>--nemesis</code> に指定できる故障の種類）<a href="#fnref:40">↩</a></p></section><div class="parallel-en" lang="en"><p>README of scalar-labs/scalar-jepsen (Failure types that can be specified for <code>--nemesis</code>) <a href="#fnref:40"> ↩ </a></p></div><div lang="zh-CN"><p>scalar-labs/scalar-jepsen 的自述文件（可为 <code>--nemesis</code> 指定的故障类型） <a href="#fnref:40"> ↩ </a></p></div></div>

</li>

<li id="fn:41">

<div class="bilingual-unit"><section class="jp-original" lang="ja"><p>
Yamada ほか（前掲）, §4.3<a href="#fnref:41">↩</a></p></section><div class="parallel-en" lang="en"><p>Yamada et al. (cited above), §4.3 <a href="#fnref:41"> ↩ </a></p></div><div lang="zh-CN"><p>山田等人。 （如上所述），§4.3 <a href="#fnref:41"> ↩ </a></p></div></div>

</li>

<li id="fn:42">

<div class="bilingual-unit"><section class="jp-original" lang="ja"><p>
Kyle Kingsbury, Peter Alvaro, &quot;Elle: Inferring Isolation Anomalies from Experimental Observations&quot;, PVLDB 14(3), 2021<a href="#fnref:42">↩</a></p></section><div class="parallel-en" lang="en"><p> Kyle Kingsbury, Peter Alvaro, &quot;Elle: Inferring Isolation Anomalies from Experimental Observations&quot;, PVLDB 14(3), 2021<a href="#fnref:42">↩</a></p></div><div lang="zh-CN"><p> 凯尔·金斯伯里、彼得·阿尔瓦罗，“Elle：从实验观察中推断隔离异常”，PVLDB 14(3)，2021<a href="#fnref:42">↩</a></p></div></div>

</li>

</ol>
