---
author: "bootjp（上田義明）"
pubDatetime: 2026-12-10T06:13:39+00:00
timezone: "UTC"
title: "When Two-Phase Commit Breaks and When It Is Safe: Spanner and TiDB"
contentType: "repost"
area: "distributed-systems"
lang: "en"
draft: false
featured: false
tags: ["repost", "bootjp", "distributed systems", "databases"]
description: "The safety of two-phase commit across preparation, durable decisions and recovery."
sourceDigest: "7a1dbcaa3cdbf344281b5bb93d0afba66117ab7cc9cdc76f1593deef2b8bf865"
---

<aside class="source-note">

- bootjp（上田義明） · [壊れる2 Phase Commitと壊れない2 Phase Commit / SpannerやTiDBの2PCとの違い](https://bootjp.me/2026/12/09/broken-and-safe-2pc) · 2026-12-09

</aside>

<p>This article is the 9th day article of <a href="https://qiita.com/advent-calendar/2026/hacomono"> hacomono Advent Calendar 2026 </a>.</p>

<p>This is <a href="https://x.com/bootjp"> @bootjp </a> from hacomono&#x27;s infrastructure headquarters. <br/> At the following two events this year, we talked about how cloud-native databases have overcome limitations.</p>

<ul>

<li>

<p><a href="https://kaigi.cloudnativedays.jp/sessions/2859/">cloud native conferencing</a>

</p>

<ul>

<li>

<p>Source: <a href="https://speakerdeck.com/hacomono/how-cloud-native-databases-overcame-their-constraints"> How did cloud-native DB overcome its limitations? </a></p>

</li>

</ul>

</li>

<li>

<p><a href="https://www.db-tech-showcase.com/2026/schedule/">db tech showcase</a>(2026.11.6 (Fri) 15:30 - 15:55 / Room C) </p>

<ul>

<li>

<p>Source: <a href="https://speakerdeck.com/hacomono/how-cloud-native-databases-overcame-their-constraints-ver-tbts2026"> How did cloud-native DB overcome its limitations? _ver_tbts2026 </a></p>

</li>

</ul>

</li>

</ul>

<p>I love distributed systems, especially distributed databases and distributed storage, and have written articles like this so far.</p>

<p><a href="https://techblog.hacomono.jp/entry/2024/12/18/000000">Challenges and solutions for consistent time handling in distributed systems - Learning from Spanner TiDB CockroachDB - hacomono TECH BLOG</a></p>

<p><cite><a href="https://techblog.hacomono.jp/entry/2024/12/18/000000">techblog.hacomono.jp</a></cite></p>

<p><a href="https://techblog.hacomono.jp/entry/2025/12/12/000000">Why cloud-native databases separate compute and storage - hacomono TECH BLOG</a></p>

<p><cite><a href="https://techblog.hacomono.jp/entry/2025/12/12/000000">techblog.hacomono.jp</a></cite></p>

<p>I also write the doujinshi ``Create and understand Raft-based Redis-compatible KVS with Go&#x27;&#x27;.<br/> If you are interested, please pick it up.<br/>
</p>

<p><a href="https://techbookfest.org/product/nvCYxrw1szsgJThN9HQTyd?productVariantID=wC0ZbcNHCPwUpPyk3TmTUX">Create and understand Raft-based Redis-compatible KVS using Go language: Buttonyan system</a></p>

<p><cite><a href="https://techbookfest.org/product/nvCYxrw1szsgJThN9HQTyd?productVariantID=wC0ZbcNHCPwUpPyk3TmTUX">techbookfest.org</a></cite></p>

## Introduction



<p>Up until now, I have explained 2PC in my presentations as ``2PC will kill you&#x27;&#x27; and ``Paxos/Raft is the solution.&#x27;&#x27;<br/> However, databases such as Spanner, TiDB, CockroachDB, and ScalarDB all use 2PC or a variant thereof for transactions that span multiple shards or databases.<br/> Why is a protocol that should be dead running at the core of a database that claims to be highly consistent?</p>

<p>First, let&#x27;s consider the causes of this using an example of an implementation in which participants&#x27; results differ when a failure occurs.<br/> We&#x27;ll then look at how databases like Spanner and TiDB match their results.<br/> This article focuses on the atomic nature of transactions, that is, either all participants commit or all participants abort.<br/> It does not cover isolation levels or external consistency.</p>

## term



<p>This article uses terms with the following meanings:</p>

<table> <thead> <tr> <th> term </th> <th> meaning </th> </tr> </thead> <tbody> <tr> <td> Coordinator </td> <td> Role of determining transaction outcome (commit/abort) in 2PC </td> </tr> <tr> <td> Worker </td> <td> 2PC participants. Commit/abort according to the Coordinator's instructions. In this article, workers are also referred to as "participants" when referring to them collectively. </td> </tr> <tr> <td> XA </td> <td> A standard for coordinating multiple databases with two-phase commit. The transaction manager (TM), for example on an application server, acts as coordinator, and the databases participate as workers. </td> </tr> <tr> <td> prepare </td> <td> A phase in which the Worker prepares a state in which it can commit, makes that state permanent, and then notifies the Coordinator of completion. In this article, the state after this phase is called the "prepare state", and is also written as "prepare completed". </td> </tr> <tr> <td> decision </td> <td> The final result of a transaction. Either commit or abort </td> </tr> <tr> <td> decision record </td> <td> A record that records the decision (such as a row in the Coordinator table in ScalarDB) </td> </tr> <tr> <td> recovery side </td> <td> Processes that verify decisions or attempt to write decisions when the original Coordinator is unresponsive (such as a replacement Coordinator, a lock resolver, or a transaction that reads an indoubt record) </td> </tr> <tr> <td> break </td> <td> Discrepancies occur where one Worker commits and another Worker aborts. </td> </tr> <tr> <td> stop </td> <td> Even if there are no discrepancies in the results between participants, a worker cannot confirm the results and cannot proceed with the process. </td> </tr> <tr> <td> linearizable </td> <td><span id="fnref:1"></span><sup><a href="#fn:1">1</a></sup> Each operation appears to have been performed at some point between the call and the response. Therefore, completed writes are always reflected in subsequent reads. If conditional writes are linearizable, even if you simultaneously perform "create if not already" operations on the same decision record, only one will be successfully created.</td> </tr> <tr> <td> commit / abort </td> <td> Use as the name of a message or operation. The transaction status is written as ``committed'' or ``aborted.'' When using TiKV, XA, or similar terminology, it is written as "rollback." </td> </tr> <tr> <td> stable storage </td> <td><span id="fnref:2"></span><sup><a href="#fn:2">2</a></sup> storage that retains its contents despite process crashes and a range of expected disk errors (such as temporary read errors, write failures, and some page degradation). Unexpected failures (disks failing all at once, loss of nodes, etc.) are outside the scope of the assumption.</td> </tr> </tbody> </table>

## Why is 2PC said to be "dead"?



### Two contracts that 2PC must abide by



<p>2PC is based on the following two contracts being honored.</p>

<ol>

<li>

<span id="fnref:3"></span><p><strong>The participant’s contract</strong>:Once you are notified of the completion of prepare, you will remain in a state where you can commit or abort even if a failure occurs, and you will not make the decision yourself until you know the Coordinator&#x27;s decision.<sup><a href="#fn:3">3</a></sup>。</p>

</li>

<li>

<p><strong>Coordinator contract</strong>: The decision is confirmed only once, and after that, the same result is obtained no matter who reads it at any time (in the method of deleting the decision record, until all Workers reflect the decision).</p>

</li>

</ol>

<p>The &quot;broken 2PCs&quot; introduced below all break one of these contracts.</p>

### A case where the Coordinator, which was considered to have stopped, continued to operate.



<p>I drew a diagram of a scene in which the Coordinator is replaced, based on Mr. Kumagi&#x27;s slide ``Let me talk about distributed systems,&#x27;&#x27; which I quoted in the presentation.</p>

<figure><a href="/reposts/0289/diagram-01.svg"><img loading="lazy" src="/reposts/0289/diagram-01.svg" alt="Diagram 1" /></a><figcaption><a href="/reposts/0289/diagram-01.mmd">Mermaid</a></figcaption></figure>

<details><summary>Diagram labels</summary><ul><li>(after change)</li><li>(yuan)</li><li>pause</li><li>(GC, network partition, etc.)</li><li>due to timeout</li><li>Former Coordinator</li><li>Assuming it has stopped and being replaced 🟥</li><li>Return. As a Coordinator</li><li>continue processing</li><li>Because already committed</li><li>cannot abort</li><li>Result → Worker A is committed,</li><li>Worker B is aborted</li><li>abort (arrived late)</li><li>A case where the Coordinator, which was considered to have stopped, continued to operate.</li></ul></details>

<p>If the replaced Coordinator sends an abort in (5) in the diagram, and the original Coordinator that returned in (6) sends a commit, the results will be different.<br/> The replaced Coordinator also sends an abort to Worker A, but by the time it arrives at (7), Worker A has already committed.<br/> The &quot;decision is finalized only once&quot; contract was broken because the two Coordinators sent different decisions.</p>

### Why is it not possible to correctly determine whether the Coordinator has stopped?



<span id="fnref:4"></span><p>You may be thinking, &quot;Isn&#x27;t it enough to correctly determine whether the Coordinator has stopped?&quot; <br/> <strong> In an asynchronous system </strong> (an environment where there is no upper limit on the amount of time communication or processing takes), when there is no response from other processes, it is not possible to tell whether a process has stopped or is simply delayed <sup><a href="#fn:4">4</a></sup> . <br/> The only thing a timeout tells you is that there was no response for a certain amount of time. <br/> The paper by Fischer, Lynch, and Paterson showed that based on this property, it is not possible to create a definitive consensus algorithm that will always terminate even if only one process can stop. <br/> This paper is called <strong> FLP </strong> after the initials of the three authors.</p>

<p>What you lose depends on the type of disability. In the <br/> failure model, processes that restart and return but lose their memory contents are treated as <strong> Crash-Recovery </strong>, and processes that never return are treated as <strong> Crash-Stop </strong>.</p>

<table> <thead> <tr> <th> disability </th> <th> Specific example </th> <th> what is lost </th> <th> model of failure </th> </tr> </thead> <tbody> <tr> <td> process crash </td> <td> SIGKILL (OOM Killer, etc.), Uncaught Exception </td> <td> state in memory </td> <td> Crash-Recovery (in this article, stable storage will remain) </td> </tr> <tr> <td> loss of node </td> <td> Host failure, container recreated </td> <td> Local disk contents </td> <td> Crash-Stop if you don't return. Returning empty leaves the Crash-Recovery premise (stable storage remaining) in a broken state, which is most dangerous for 2PC. </td> </tr> <tr> <td> division or suspension </td> <td> Network partition, long GC </td> <td> Nothing is lost, but it is considered stopped </td> <td> Delays, not failures </td> </tr> </tbody> </table>

<p>2PC can recover from logs because Crash-Recovery assumes that stable storage remains.<br/> The third is not a failure, but it is considered a failure because an asynchronous system cannot distinguish between a delay and a failure.</p>

<p>The figure above shows the third case.<br/> The trouble with this case is that even though the original Coordinator retains all the state, the decisions are inconsistent.</p>

<blockquote>

<p>💡Tips: <strong> 2PC stops due to the nature of the protocol </strong></p>

<span id="fnref:5"></span><p>Skeen cites 2PC as an example of a blocking protocol (or what this article refers to as a &quot;stopping&quot; protocol), pointing out that working sites (workers) are forced to wait for a failed site to recover, while holding a lock on <sup><a href="#fn:5">5</a></sup>.</p>

<p>In other words, &quot;stopping&quot; itself is not a flaw in the implementation, but a property of the 2PC protocol.</p>

<span id="fnref:6"></span><p>Furthermore, according to the FLP paper, in an asynchronous system any commit protocol has a section where one process&#x27;s delay causes the entire process to wait indefinitely <sup><a href="#fn:6">6</a></sup>. <br/> This is a limit that applies to all commit protocols, not just 2PC.</p>

</blockquote>

## Why are the decisions of the two Coordinators so different?



<p>In the previous example, the original Coordinator communicated commit and the new Coordinator communicated abort to the worker. <br/> This is because decisions are only in each Coordinator&#x27;s memory, and either could send a commit or abort without reading the decision sent by the other. <br/> This discrepancy can be avoided if <strong> both record their decisions in the same storage with the condition &quot;Write if no decision has been made&quot; and </strong> follow the results. <br/> Linearizability is required for conditional writes because multiple processes attempt to write the same decision during Coordinator replacement and recovery.</p>

<span id="fnref:7"></span><p>Gray and Lamport&#x27;s paper also points out the difficulty of replacing the coordinator. <br/> What happens when two processes both act as current Coordinators and a Worker receives messages from both is not explained even in the classic textbook of Bernstein, Hadzilacos, and Goodman <sup><a href="#fn:7">7</a></sup> . <br/> Gray and Lamport note that preventing this situation is itself as difficult as implementing a commit protocol.</p>

<span id="fnref:8"></span><p>The same paper also explains why 2PC stops from where the decision is placed. <br/> 2PC stops (blocks) because when the Coordinator fails, it loses access to stable storage that records its decisions. <br/> The paper positions the method of agreeing only on the decision value using Paxos as replacing the stable storage of the Coordinator with the stable storage of a group of acceptors (nodes that record values ​​with Paxos), and replacing one Coordinator with multiple leader candidates. <sup><a href="#fn:8">8</a></sup></p>

### A case where commit/abort decisions are finalized with conditional writes to linearizable storage



<figure><a href="/reposts/0289/diagram-02.svg"><img loading="lazy" src="/reposts/0289/diagram-02.svg" alt="Diagram 2" /></a><figcaption><a href="/reposts/0289/diagram-02.mmd">Mermaid</a></figcaption></figure>

<details><summary>Diagram labels</summary><ul><li>place of decision</li><li>(can be linearized)</li><li>recovery side</li><li>(yuan)</li><li>Pause 🟥</li><li>return</li><li>written decision</li><li>Reread (ABORTED)</li><li>Result → Both Worker A and Worker B are aborted</li><li>without a decision</li><li>write ABORTED</li><li>Success 🟢</li><li>write COMMITTED</li><li>failure</li><li>(Already ABORTED) 🟢</li></ul></details>

<p>As before, the original Coordinator is paused after prepare.<br/> Both the side attempting to abort in (5) and the side attempting to commit in (9) write to the same record under the same condition: ``Write if no decision has been made yet.&#x27;&#x27;<br/> In this figure, writing (5) succeeds first.<br/> The original Coordinator that failed to write (9) also reads the recorded ABORTED and abides by its decision.</p>

<p>The role of timeout has also changed in this diagram.<br/> When the timeout occurs, the recovery side attempts to write an abort.<br/> Abort is confirmed when the write is successful.</p>

<blockquote>

<p>💡Tips: Relationship between <strong> 2PC and Paxos Commit </strong></p>

<span id="fnref:9"></span><p>Gray and Lamport show that classic 2PC corresponds to a case in the Paxos Commit protocol in which the number of Coordinator failures that can be tolerated is 0 (worker failures are still tolerated in this case) <sup><a href="#fn:9">9</a></sup>.</p>

<p>Paxos Commit allows Paxos to agree on a per-worker basis whether each worker is prepared or aborted.<br/> Therefore, the Coordinator has little role in the final decision.<br/> All that remains for the leader is to suggest aborted to the unresponsive worker&#x27;s agreement, leading to the entire transaction being aborted (if the worker is already prepared, then aborted will not be selected).<br/> Compared to using Paxos only to agree on decision values, the message delay between when a worker signals prepare and when agreement begins is reduced by at least one message.</p>

<p>In this article, I will explain this by saying that 2PC and distributed consensus are not contradictory, but rather the difference is whether decisions are made on one or multiple machines.</p>

</blockquote>

## 2PC implementation pattern that breaks or stops



### A pattern of inconsistent decisions



<p>This is a pattern where the decisions are inconsistent because the Coordinator&#x27;s contract is broken or the Worker moves without waiting for a decision.</p>

#### The decision is only in memory



<span id="fnref:10"></span><p>Decisions are lost if the Coordinator crashes.<br/> During recovery, the outcome depends on whether the decisions remain in the Coordinator&#x27;s log.<br/> For example, the optimization Presumed Abort assumes that a transaction has been aborted if there is no corresponding information in the Coordinator log.<sup><a href="#fn:10">10</a></sup>。<br/> If an implementation that uses this rule loses the commit decision, the results will be different between the workers who have already been notified of the commit and the workers who will be notified of the abort upon recovery.</p>

<figure><a href="/reposts/0289/diagram-03.svg"><img loading="lazy" src="/reposts/0289/diagram-03.svg" alt="Diagram 3" /></a><figcaption><a href="/reposts/0289/diagram-03.mmd">Mermaid</a></figcaption></figure>

<details><summary>Diagram labels</summary><ul><li>Decide to commit</li><li>(Only in memory) 🟥</li><li>Crashed and restarted.</li><li>The decision is lost 🟥</li><li>Result → Worker A is committed,</li><li>Worker B is aborted</li><li>Query results</li><li>(Because there is no information in the log</li><li>(estimated by Presumed Abort)</li><li>Cases where the decision is only in memory</li></ul></details>

<span id="fnref:11"></span><p>If the Coordinator crashes after sending a commit to Worker A in (5) in the diagram, an abort will be returned in (7) to Worker B, which was queried in (6).<br/> This is why R&#42;, IBM&#x27;s distributed database research system, forces the commit record to be written to disk before sending the COMMIT.<sup><a href="#fn:11">11</a></sup>。</p>

#### Upon returning success, the decision can still be lost



<p>At the time of the response, the pattern is not in a state where the decision remains beyond the expected obstacles.<br/> Even if you use conditional writing to make one decision, if the write that returned success disappears due to a failure, you can write another decision.<br/> Two typical ones are:</p>

<ul>

<li>

<p><strong> responding before fsync </strong>: If each replica responds before syncing to disk, the responded decision disappears when multiple replicas go down at the same time (e.g. rack power down).</p>

</li>

<li>

<p><strong> Responding without waiting for replication to complete </strong>: In an asynchronously replicated database, if a failover occurs before replication is complete, the responded decision disappears.</p>

</li>

</ul>

<p>Let&#x27;s diagram the latter flow.</p>

<figure><a href="/reposts/0289/diagram-04.svg"><img loading="lazy" src="/reposts/0289/diagram-04.svg" alt="Diagram 4" /></a><figcaption><a href="/reposts/0289/diagram-04.mmd">Mermaid</a></figcaption></figure>

<details><summary>Diagram labels</summary><ul><li>recovery side</li><li>place of decision</li><li>(Replica)</li><li>(Primary)</li><li>prepare has been completed</li><li>Obstacle. COMMITTED is</li><li>Not replicated to replica 🟥</li><li>with failover</li><li>Promote to new primary</li><li>Result → Worker A is committed,</li><li>Worker B is aborted</li><li>without a decision</li><li>write COMMITTED</li><li>success</li><li>(Respond without waiting for replication) 🟥</li><li>write ABORTED</li><li>Case in which a response is made without waiting for replication to complete</li></ul></details>

<p>If success is returned without waiting for replication in (2) in the diagram, the new primary after failover will not have COMMITTED, and the ABORTED write in (4) will be successful.<br/> The same thing happens if multiple replicas stop at the same time after (2) succeeds, even if they respond before fsync.</p>

<p>Cassandra&#x27;s default periodic mode may respond to writes immediately, and commit logs are synchronized together at regular intervals (10 seconds by default).<br/> The reason ScalarDB requires Cassandra&#x27;s commit log to be in batch or group sync mode is likely to avoid this problem.</p>

<p>Although not a 2PC case, a good example is <a href="https://blog.github.com/news-insights/company-news/oct21-post-incident-analysis/"> and the October 2018 GitHub failure </a>. <br/> At the time of failover, several seconds worth of writes accepted by the original primary were not replicated to the new primary. <br/> As a result, both locations had posts that were missing from the other.</p>

<blockquote>

<p>💡Tips: <strong> Using a consensus algorithm does not mean it is safe </strong></p>

<p>At this time, Orchestrator, which was in charge of failover, was using Raft for consensus.</p>

<p>Even if a failover decision is reached, writes that return success without waiting to be replicated to the promoted replica will not be carried over to the new primary.<br/> The crash report itself does not state the reason, but GitHub wrote in a post four months prior to the crash that it only uses semi-sync for replicas within the same data center, and that there is still no mechanism (STONITH) to detach the old primary when a data center becomes orphaned.<br/> This time as well, it is presumed that one or both of these are the cause.</p>

<p>A database that returns success without waiting for replication is not a linearizable and durable place for decisions.</p>

<p>Instead of looking at &quot;Are you using Raft?&quot; you need to look at &quot;Are the decisions written in a linearizable place?&quot;</p>

</blockquote>

#### reading decisions from replica



<p>Even if you write the decision correctly, when you recover and read the old state and abort based on it, you will get different results.</p>

<figure><a href="/reposts/0289/diagram-05.svg"><img loading="lazy" src="/reposts/0289/diagram-05.svg" alt="Diagram 5" /></a><figcaption><a href="/reposts/0289/diagram-05.mmd">Mermaid</a></figcaption></figure>

<details><summary>Diagram labels</summary><ul><li>read replica</li><li>(asynchronous)</li><li>place of decision</li><li>(Primary)</li><li>prepare has been completed</li><li>commit to Worker B</li><li>stop before sending</li><li>COMMITTED yet</li><li>Not duplicated 🟥</li><li>Because there is no decision</li><li>Treat as abort</li><li>Result → Worker A is committed,</li><li>Worker B is aborted</li><li>without a decision</li><li>write COMMITTED</li><li>success</li><li>read the decision</li><li>No decision</li><li>(old state) 🟥</li><li>The case of reading decisions from a replica</li></ul></details>

<p>Reading a replica that has not yet been replicated at (4) in the diagram returns the old state of no decision at (5).<br/> In an implementation that treats it as abort if there is no decision, Worker B will abort even though the primary has COMMITTED.<br/> This diagram assumes an implementation in which the recovering side acts on the results it reads.<br/> If the implementation writes ABORTED conditionally, the write will fail on the primary, so there is no discrepancy here.<br/> However, rereading from a replica after a write failure can lead to other forms of incorrect decisions, so reading decisions must also be linearizable.<br/> ScalarDB requires a single primary or synchronous multi-primary configuration when using a JDBC database, and prohibits reading from asynchronously replicated read replicas.</p>

#### Worker decides the result alone



<p>In the XA specification, when a prepared resource (worker) chooses to commit or rollback independently without waiting for the Coordinator&#x27;s decision, it is called a heuristic decision.<br/> WebLogic&#x27;s JTA glossary cites network failures and transaction timeouts as causes, and calls the state in which some resources are committed and others rolled back HeuristicMixed.<br/> This is a case where the Worker&#x27;s contract is broken, not the Coordinator&#x27;s, because the Worker decides on his own without waiting for a decision.</p>

<figure><a href="/reposts/0289/diagram-06.svg"><img loading="lazy" src="/reposts/0289/diagram-06.svg" alt="Diagram 6" /></a><figcaption><a href="/reposts/0289/diagram-06.mmd">Mermaid</a></figcaption></figure>

<details><summary>Diagram labels</summary><ul><li>Decide to commit</li><li>log</li><li>Commit does not reach Worker B due to network failure</li><li>Time out.</li><li>rollback without waiting for decision</li><li>Result → Worker A is committed,</li><li>Worker B rolled back (abort)</li><li>A case where the Worker decides the result alone</li></ul></details>

<p>As shown in the figure, even if the Coordinator&#x27;s log is correct, if Worker B rolls back after (5) without waiting for a decision, the results will be different.</p>

### Pattern of losing prepared state



<p>This is a pattern where the worker&#x27;s contract is broken.<br/> Workers may rollback without waiting for the Coordinator&#x27;s decision until the prepare phase is complete.<br/> If the state is lost after prepare, it will not be applied even if the Coordinator decides to commit.</p>

<blockquote>

<p>💡Tips: <strong> Handling of prepared state in MySQL&#x27;s XA implementation </strong></p>

<p>The history of MySQL&#x27;s XA implementation provides a good illustration of this pattern.</p>

<ul>

<li>

<span id="fnref:12"></span><p>Prior to 5.7.7, XA transactions in PREPARED state were rolled back on graceful shutdown or client disconnection<sup><a href="#fn:12">12</a></sup>。</p>

</li>

<li>

<span id="fnref:13"></span><p>Similarly, before 5.7.7, although the PREPARED state remained after an abnormal termination, the contents could not be written to the binary log and replication could not be performed correctly.<sup><a href="#fn:13">13</a></sup>。</p>

</li>

<li>

<span id="fnref:14"></span><p>Prior to 8.0.30, an unexpected stop during execution such as XA PREPARE or XA COMMIT could result in inconsistent server and binary logs<sup><a href="#fn:14">14</a></sup>。</p>

</li>

</ul>

<p>From the second example, even if the original Worker retains the prepared state, that state will not be inherited by the destination replica, and the worker&#x27;s contract may not be honored (the release notes do not mention the behavior during failover).</p>

</blockquote>

### A pattern that doesn't break but stops



<p>Although the two contracts are being followed, it is a pattern in which the decisions cannot be read.<br/> A typical configuration is one in which the decision log is located on only one local disk, and the log cannot be read while the Coordinator is stopped.<br/> If the log remains, you can reread the decisions and resume processing after the Coordinator is restored.</p>

<span id="fnref:15"></span><p>The ScalarDB paper evaluates that the open source version of Atomikos writes Coordinator logs locally on each client, making it unsuitable for production systems.<sup><a href="#fn:15">15</a></sup>。</p>

<p>However, if you lose the log itself, &quot;stopping&quot; will not suffice.<br/> For example, suppose the logs disappear when the container is recreated, and the Coordinator is restarted with an empty state.<br/> In implementations that recover with Presumed Abort, the recovery process aborts the prepared transaction as &quot;no log record&quot; (in Narayana&#x27;s recovery process implementation, if the node identifier after restart is the same as the original).<br/> If there is a Worker that has already received a commit, the results will be different.<br/> This is the same mechanism as the &quot;decision is only in memory&quot; pattern, and it breaks.</p>

<blockquote>

<p>💡Tips: <strong> Location of transaction log in container environment </strong></p>

<p>The WildFly Operator documentation states that EmptyDir is not particularly secure for processing XA transactions and requires the use of persistent volumes or JDBC stores.</p>

<p>Narayana&#x27;s documentation also warns that erasing the contents of the object store makes it impossible to resolve transactions with indeterminate outcomes.<br/> The Narayana documentation says that if there are no logs, the transaction is assumed to have been rolled back (presumed abort).<br/> In the included configuration file and WildFly&#x27;s default, prepared transactions with the local node&#x27;s identifier that are not recorded in the log will be rolled back if they remain visible for longer than a safety interval (20 seconds by default).<br/> Those with unmatched identifiers are left untouched, leaving the results indeterminate.</p>

</blockquote>

### Patterns that break during recovery processing



<p>This is a pattern in which the decision and the prepared state are correctly persisted, but the implementation of recovery breaks the contract that ``the decision is finalized only once and is the same no matter who reads it.&#x27;&#x27;<br/> TiKV and ScalarDB have examples of dealing with conflicts between recovery processing and other processing.</p>

<ul>

<li>

<p><strong> Conflict between recovery and normal commit </strong>: In TiKV pessimistic transactions, rollback records on the primary could disappear in aggregation. If a delayed lock acquisition or prewrite arrives after that, the commit could succeed even if the secondary has been rolled back, so a fix is ​​included to protect the rollback record of the primary (<a href="https://github.com/tikv/tikv/pull/5575"> tikv/tikv #5575 </a>).</p>

</li>

<li>

<span id="fnref:16"></span><p><strong>Delete decision record</strong>: In ScalarDB 3.19, cleanup (finishTransaction) includes the ability to delete decision records in the Coordinator table, and in the same release, it also includes processing to ensure that recovery and reads work correctly even after deletion.<sup><a href="#fn:16">16</a></sup>。</p>

</li>

</ul>

<blockquote>

<p>💡Tips: <strong> Recovery processing problem </strong></p>

<span id="fnref:17"></span><p>ScalarDB 3.19 (and the 3.16-3.18 patches from the same day) also fixed read issues. <br/> When a write transaction commits in parallel with lazy recovery, readers of the record could receive the old value before the commit <sup><a href="#fn:17">17</a></sup> . <br/> This is a separate issue from atomicity, but it is an example of how recovery processing can easily conflict with other processing.</p>

</blockquote>

#### Recovery processing issues experienced with elastickv



<p>Even with the Raft-based KVS, elasticv, that I am developing, a problem occurred with the 2PC recovery process. <br/> An issue that occurred in production was a write conflict error when aborts to the same transaction were repeated. <br/> During the investigation and remediation process, additional issues were identified with the handling of decisions and key cleanup. <br/> The fix is ​​<a href="https://github.com/bootjp/elastickv/pull/581"> PR #581 </a>.</p>

<p>elastickv&#x27;s 2PC is a Percolator type like TiDB described below.<br/> The key that stores transaction decisions is called the primary, and the other keys are called secondary.<br/> For the aborted transaction, a rollback record is left on the primary and the lock and intent (uncommitted write) of the target key are deleted.</p>

<p>In elastickv, a process called lock resolver finds remaining locks and cleans them up according to the state of the primary.<br/> However, if the same abort is received again by the lock resolver or retransmission, it will write the rollback record again and try to delete the deleted lock and intent again.<br/> MVCC would treat these operations as write conflicts and return an error.</p>

<p>To solve this problem, simply saying, ``If there is a rollback record, it has been aborted, so we will skip the process&#x27;&#x27; was not enough.<br/> This is because an abort targeting only the primary may complete first, followed by an abort that cleans up the locks on the secondary.<br/> If you only look at the rollback records and omit the latter, you will be left with the lock and intent of the secondary in the same shard as the primary.<br/> Therefore, we implemented an implementation that skips rewriting the rollback record and determines the cleanup of each key individually.</p>

<figure><a href="/reposts/0289/diagram-07.svg"><img loading="lazy" src="/reposts/0289/diagram-07.svg" alt="Diagram 7" /></a><figcaption><a href="/reposts/0289/diagram-07.mmd">Mermaid</a></figcaption></figure>

<details><summary>Diagram labels</summary><ul><li>Have primary and secondary on the same shard</li><li>recovery side</li><li>(lock resolver etc.)</li><li>Write rollback record and remove primary lock and intent</li><li>Since there is a rollback record, you can skip the entire process 🟥</li><li>Determine what happens after each key individually 🟢</li><li>[Suggested amendment to omit]</li><li>[Actual fix]</li><li>abort (target: primary only)</li><li>abort (target: secondary only)</li><li>Success (secondary lock and intent remain)</li><li>Success (also removes secondary lock and intent)</li><li>A case where abort is received separately for each key in elastickv</li></ul></details>

<p>After the primary-only abort is completed in (1) in the diagram, the secondary-only abort is received in (2).<br/> If you only look at the rollback record and omit it, (3) will return success, but the secondary lock and intent will remain.<br/> In the actual modification, finish cleaning up the secondary in (4).</p>

<p>Another thing we found was a lack of a guard that rejects commits that arrive late after an abort.<br/> While there was a process on the abort side to check whether the commit had been completed, there was no process on the commit side to check whether the rollback had been completed.<br/> Therefore, the implementation was such that rollback records and commit records for the same transaction could coexist.<br/> The lock resolver checks the state of the primary in the order of commit record and rollback record.<br/> If both records are present, the lock resolver will find the commit record first.<br/> As a result, there was a possibility that only the secondary would be committed even though the primary had already been aborted.<br/> In other words, it was an implementation that led to the &quot;broken&quot; state referred to in this article (not that there was a discrepancy in production).</p>

<figure><a href="/reposts/0289/diagram-08.svg"><img loading="lazy" src="/reposts/0289/diagram-08.svg" alt="Diagram 8" /></a><figcaption><a href="/reposts/0289/diagram-08.mmd">Mermaid</a></figcaption></figure>

<details><summary>Diagram labels</summary><ul><li>recovery side</li><li>(lock resolver etc.)</li><li>delay before sending commit</li><li>write rollback record</li><li>The commit side does not check whether it has been rolled back 🟥</li><li>[Before modification]</li><li>[After modification]</li><li>abort (target: primary)</li><li>commit (arrived late)</li><li>Success (rollback record and commit record can coexist)</li><li>Rejected (rollback recorded) 🟢</li><li>A case where commit arrives late after abort in elastickv</li></ul></details>

<p>Before the modification, if the commit (2) arrived late after the abort (1) in the diagram, it would not check whether the rollback had been completed, so (3) would succeed.<br/> In the modification, we added confirmation of the rollback record on the commit side and rejected it in (4).<br/> In addition, when adding up idempotent re-execution paths, we also check the commit record on the abort side for that path.<br/> This guarantees on both sides that both records do not exist for the same transaction.</p>

<p>This experience also shows that it is necessary to separately guarantee that ``a decision will not be reversed once it is finalized&#x27;&#x27; and ``that all keys will be resolved according to that decision.&#x27;&#x27;<br/> The mere existence of a decision record does not prove that the recovery process has been completed.</p>

## What you need for an unbreakable 2PC



<p>Using the examples up to this point and the examples of Async Commit and Parallel Commits described later, you can organize the conditions to ensure consistent results among participants even in the event of a failure.</p>

<p>First, it is a necessary condition for safety.</p>

<ul>

<li>

<p>Only the side that has confirmed the completion of prepare for all Workers can write COMMITTED (even on the recovery side, if it cannot confirm that all prepares have been completed, it can only write ABORTED)</p>

</li>

<li>

<p>Decisions are committed in place with linearizable conditional writes and persistence, and once committed they cannot be reversed.</p>

</li>

<li>

<p>Decision reads (including rereads after conditional writes fail) are also linearizable</p>

</li>

<li>

<p>If the decision results in a condition that spans multiple records, the condition should be fixed by leaving a state where the recovery side can no longer write unarrived writes in a manner that satisfies the condition (TiKV rejects prewrites with protected rollback records, and CockroachDB pushes timestamps on writes with a timestamp cache).</p>

</li>

<li>

<p>Make the decision permanent before sending the result to the worker.</p>

</li>

<li>

<p>Workers do not lose their prepared state and do not make decisions themselves until they know the decision.</p>

</li>

<li>

<p>Workers may reject late-arriving instructions that conflict with previously applied decisions.</p>

</li>

<li>

<p>The timeout triggers an attempt to write a decision, and the result is finalized once the linearizable conditional write is successful.</p>

</li>

<li>

<p>Keeping only in memory is limited to a state that can be safely aborted even if it is lost.</p>

</li>

<li>

<p>The above holds true under all assumed failures (crash, node loss, partition)</p>

</li>

</ul>

<p>Depending on the recovery method, the following conditions may also apply:</p>

<ul>

<li>

<p>In a method where the side that reads an indeterminate record recovers (such as lazy recovery), any transaction can read the decision and determine the result.</p>

</li>

<li>

<p>In the method of deleting a decision record, all Workers reflect the decision before deleting it, and the resending side treats the absence of a decision record as unconfirmed.</p>

</li>

</ul>

<p>Let&#x27;s consider this condition separately in terms of safety and availability.</p>

<ul>

<li>

<p><strong> Safety (unbreakable) </strong>: In an implementation that satisfies the above conditions, if the decision location has linearizable conditional writes and reads, persistence, and the worker can maintain the prepared state, all workers can apply the same decision even during recovery.</p>

</li>

<li>

<p><strong> Availability (ability to continue processing) </strong>: By replicating the decision and the prepared state and allowing another process to read and write the decision even if the original Coordinator does not respond, you can reduce the number of instances where processing stops due to a failure.</p>

</li>

</ul>

<p>Persistence here refers to the fact that the decision is not lost under the expected failures.<br/> If we expect the loss of a node, it is not enough to write decisions to one disk; they must be replicated synchronously.<br/> In other words, replication serves two purposes: it ensures that decisions are not lost even if a node is lost (safety), and that decisions can be read and written by another process even if the Coordinator dies (availability).<br/> However, synchronous replication alone is not enough, and if you cannot reliably remove the old primary during failover, you will run into the same problem as &quot;two coordinators&quot; in the storage tier (this is the agreement discussed in the ScalarDB section).</p>

<span id="fnref:18"></span><span id="fnref:19"></span><span id="fnref:20"></span><p>However, this does not guarantee that the process will proceed.<br/> This is because, as the FLP results show, asynchronous systems cannot eliminate executions that stall forever.<sup><a href="#fn:18">18</a></sup>。<br/> Paxos is also designed to separate security and availability.<br/> Safety is always maintained without relying on timing, and the only time that relies on time (or random numbers) is to select a leader to proceed with the process (the paper uses timeouts as an example).<sup><a href="#fn:19">19</a></sup>。<br/> Note that the linearizability here is guaranteed by the lower placement.<br/> You need to check separately whether the implementation (such as Raft&#x27;s Read with a leader Lease) has time assumptions.<br/> Spanner&#x27;s paper also describes the effect of running 2PC on Paxos as ``mitigates&#x27;&#x27; availability issues.<sup><a href="#fn:20">20</a></sup>。</p>

## How NewSQL makes 2PC secure



### Spanner



<span id="fnref:21"></span><p>With Spanner, the leaders of each group collaborate to perform 2PC for transactions that span multiple Paxos groups. The state of the <br/> transaction manager is stored and replicated in the underlying Paxos group <sup><a href="#fn:21">21</a></sup> .</p>

<p>Both contracts are protected by Paxos logs.</p>

<ul>

<li>

<p><strong> Worker Contract </strong>: The leader of the Worker (participating group other than the Coordinator) acquires a write lock and records prepare records through Paxos.</p>

</li>

<li>

<p><strong> Coordinator&#x27;s contract </strong>: Coordinator leader records commit records through Paxos.</p>

</li>

</ul>

<figure><a href="/reposts/0289/diagram-09.svg"><img loading="lazy" src="/reposts/0289/diagram-09.svg" alt="Diagram 9" /></a><figcaption><a href="/reposts/0289/diagram-09.mmd">Mermaid</a></figcaption></figure>

<details><summary>Diagram labels</summary><ul><li>Worker&#x27;s</li><li>Paxos Group</li><li>(Leader)</li><li>Coordinator</li><li>The prepare request (commit message) is</li><li>Client sends directly to each leader</li><li>acquire write lock</li><li>Even if the leader fails, a new leader will be generated from Paxos logs.</li><li>Reread the prepare and commit records 🟢</li><li>record prepare record</li><li>Duplicate with Paxos 🟢</li><li>preparation completed</li><li>record commit record</li><li>(Records abort when timeout occurs)</li><li>record commit</li><li>Spanner 2PC</li></ul></details>

<p>Both the prepare record in (1) and the commit record in (4) in the diagram are replicated in Paxos before proceeding to the next step.<br/> If either leader fails, its successor can reconstruct the state from the log.</p>

<span id="fnref:22"></span><p>The usage of timeout also follows the previous conditions. If <br/> times out waiting for another Worker, the Coordinator&#x27;s leader will log an abort <sup><a href="#fn:22">22</a></sup> . <br/> This record is also determined only after the Paxos log is successfully written.</p>

<span id="fnref:23"></span><span id="fnref:24"></span><span id="fnref:25"></span><p>On the other hand, Paxos does not replicate all the information a leader has. The state of the <br/> lock is in the leader&#x27;s memory, <sup><a href="#fn:23">23</a></sup> , and logged when preparing <sup><a href="#fn:24">24</a></sup> . <br/> Therefore, the Worker that lost the lock before preparing will abort, and the new leader will restore the prepared transaction&#x27;s lock. <sup><a href="#fn:25">25</a></sup></p>

<blockquote>

<p>💡Tips: <strong> Spanner lock table </strong></p>

<p>According to the paper, the lock table is held by the leader replica, and its state is mostly volatile (not replicated by Paxos).<br/> Regarding the treatment of locks, the paper states:</p>

<blockquote>

<p>Lock state is only logged during transaction prepare. If any locks have been lost before prepare (either due to deadlock avoidance, timeout, or a Paxos leader change), the participant aborts. ... In the event of a leader change, the new leader restores any lock state for prepared but uncommitted transactions before it accepts any new transactions.</p>

</blockquote>

<p><a href="https://research.google/pubs/spanner-googles-globally-distributed-database-2">Spanner: Google&#x27;s Globally-Distributed Database</a></p>

<span id="fnref:26"></span><p>MIT&#x27;s Distributed Systems lecture material also explains the same thing: Read locks are not replicated with Paxos, so if the leader fails, it will abort. <sup><a href="#fn:26">26</a></sup>.</p>

</blockquote>

<blockquote>

<p>💡Tips: <strong> Spanner leader lease and time </strong></p>

<span id="fnref:27"></span><p>Spanner relies on the leader lease periods in each Paxos group to be non-overlapping, i.e. no two leaders exist at the same time, and uses TrueTime to guarantee this.<sup><a href="#fn:27">27</a></sup>。<br/> This lease mechanism is based on the premise that there is an upper limit to the clock&#x27;s error.<br/> Although the paper does not explicitly state this, the atomicity discussed in this article is protected by recording prepare and commit records in the Paxos log, and it is thought that it does not depend on this time assumption.<br/> Paxos remains secure even when there are multiple leaders at the same time (this is not a Spanner paper, but a property of Paxos itself).<br/> However, this reasoning holds true for implementations that follow previously established decision records on Paxos logs.<br/> Leases and TrueTime are needed not for atomicity, but for timestamp monotonicity, external consistency, and efficient management of lock tables.</p>

<p>I previously wrote about the TrueTime API and the difficulties of handling time in distributed systems in this article.</p>

<p><a href="https://techblog.hacomono.jp/entry/2024/12/18/000000">Challenges and solutions for consistent time handling in distributed systems - Learning from Spanner TiDB CockroachDB - hacomono TECH BLOG</a></p>

<p><cite><a href="https://techblog.hacomono.jp/entry/2024/12/18/000000">techblog.hacomono.jp</a></cite></p>

</blockquote>

### TiDB



<span id="fnref:28"></span><p>TiDB transactions are based on Google&#x27;s Percolator. <br/> Percolator&#x27;s 2PC is carried out by the client, but the client side logs do not appear in the paper. <br/> Percolator selects one of the keys to be written as the primary key in case of client failure (the paper calls it primary lock, and primary key/secondary key are TiDB terms). <br/> Record the position of the primary key in the lock for the remaining keys (secondary keys). <br/> The paper calls the point at which the primary lock is replaced with a write record <sup><a href="#fn:28">28</a></sup> the commit point. In the pseudocode in Figure 6 of the <br/> paper, all the client in the role of Coordinator has on hand is a buffer that stores writes until commit and a start timestamp. <br/> The decision is visible from the primary key, so it is not lost even if the client goes down.</p>

<p>In TiDB, if the primary key commit is successful, the transaction is considered committed, and the remaining keys are committed asynchronously.<br/> In the normal path without Async Commit (described below), the decision is finalized by a single atomic write to the primary key on the TiKV that is replicated in Raft.</p>

<p>If the Coordinator (TiDB server) crashes midway through, another transaction reads the remaining lock and queries the state of the primary key.<br/> If it has been committed, move forward; if it has been rolled back, or the lock&#x27;s TTL has expired, it will rewind.<br/> As a general rule, if the lock is alive within the TTL, it will wait.</p>

<figure><a href="/reposts/0289/diagram-10.svg"><img loading="lazy" src="/reposts/0289/diagram-10.svg" alt="Diagram 10" /></a><figcaption><a href="/reposts/0289/diagram-10.mmd">Mermaid</a></figcaption></figure>

<details><summary>Diagram labels</summary><ul><li>another transaction</li><li>TiDB server</li><li>(Coordinator role)</li><li>(1) and (2) are sent in parallel</li><li>Commit is confirmed here</li><li>commit secondary</li><li>Crash before 🟥</li><li>prewrite (lock primary)</li><li>(lock pointing to primary)</li><li>(Replace lock with write record) 🟢</li><li>read</li><li>With lock (points to primary)</li><li>Check the status of primary key</li><li>committed</li><li>secondary lock</li><li>Commit and move forward 🟢</li><li>TiDB (Percolator) 2PC and recovery</li></ul></details>

<p>Commit is confirmed when the primary key lock is replaced with a write record in (3) in the diagram.<br/> Even if the TiDB server crashes after that, another transaction will read the lock on the secondary key in (4), check the state of the primary key in (6), and move forward in (8).</p>

<p>The decision can also be confirmed with the primary key when the lock times out.<br/> Regular locks may be rolled back by commands such as CheckTxnStatus when the TTL expires.<br/> TTL expiration is just a trigger to attempt a rollback, and the result is finalized by writing to the primary key.</p>

<blockquote>

<p>💡Tips: <strong> Async Commit changes the shape of decisions </strong></p>

<p>With Async Commit, the commit is finalized when prewrite is successful for all keys.</p>

<p>During recovery, the information recorded in each key lock is required to determine the success or failure of a commit.</p>

<p>The decision changes from &quot;value of one record&quot; to &quot;condition spanning multiple records&quot;.</p>

<p>The primary key lock must have a list of all secondary keys (the recovery side relies on it to examine all keys), and there is an upper limit to the size of the transaction that can be applied.<br/> The default values for client-go (master branch) at the time of writing (December 2026) are 256 keys and a total key size of up to 4KiB.</p>

<p>Furthermore, it is not enough for the recovering party to simply read the terms.<br/> This is because if a delayed prewrite arrives after confirming that the items are not complete, the condition will be met.<br/> Therefore, the recovery side needs to write a record (rollback record) that rejects undelivered prewrites and fix the conditions.<br/> TiKV fix mentioned earlier (<a href="https://github.com/tikv/tikv/pull/5575">#5575</a>, 2019) fixes the same kind of problem (rollback records disappear in aggregation, late lock acquisition and prewrite pass) in the pessimistic transaction primary (and then in 2024).<a href="https://github.com/tikv/tikv/pull/16621">tikv/tikv #16621</a>The rollback record written by CheckTxnStatus is also extended to the optimistic transaction&#x27;s primary).<br/> When the recovery side rejects undelivered prewrites with Async Commit (implemented in 2020-2021), it also writes a protected rollback record and fixes the conditions.</p>

<p>If all keys are in the same Region and can be written in one prewrite, a 1PC commit is also attempted at that stage.<br/> If you can&#x27;t make it to 1PC, go back to Async Commit or regular 2PC (or regular 2PC if TiKV rejects 1PC).</p>

</blockquote>

<blockquote>

<p>💡Tips: About <strong> Raft </strong></p>

<p>The mechanism of Raft used by TiKV and its strengths and weaknesses are explained in this presentation material.</p>

<iframe src="https://speakerdeck.com/player/e70f36060817435a98bf4f7a3a3a2216" title="Speaker Deck" style="width:100%;aspect-ratio:16/9;border:0" loading="lazy" allowfullscreen></iframe>

<p> <cite><a href="https://speakerdeck.com/hacomono/the-mechanism-behind-newsql-and-distributed-databases-raft-understanding-and-learning-the-mechanism-strengths-and-weaknesses">speakerdeck.com</a></cite></p>

</blockquote>

### CockroachDB



<p>CockroachDB places transaction records in the Range where the first write occurred.<br/> This record has a state of PENDING, STAGING, COMMITTED, or ABORTED (the code also includes PREPARED for XA, which was introduced in v25.1, but it is disabled by default after v26.2.0 (even with new patches in the v26.1 series)).<br/> Writes to each key are replicated in Raft as a write intent.<br/> Each intent contains a pointer to a transaction record.</p>

<blockquote>

<p>💡Tips: <strong> Why CockroachDB is treated as a 2PC variant </strong></p>

<p>Cockroach Labs itself calls the traditional method a variant of 2PC, going so far as to say that Parallel Commits &quot;has thrown away 2PC and reinvented the way we reach committed states.&quot;<br/> In this article, we will treat it as a variant of 2PC, focusing on the difference between writing the intent and confirming the decision in the transaction record.</p>

</blockquote>

<p>Like TiDB&#x27;s Async Commits, CockroachDB&#x27;s Parallel Commits also have a &quot;condition&quot; to decide on.<br/> According to the published TLA+ specifications, if a STAGING record and all key intents that meet the conditions are present, the transaction is implicitly committed.<br/> The same specification also defines a procedure for preventing the recovery side from writing undelivered intents, thus fixing the result.<br/> The implementation prevents the recoverer from advancing the timestamp cache to prevent late-arriving intents from being written with the timestamp of the STAGING record.<br/> The write itself is pushed to a newer timestamp and written, but the implicit commit condition can no longer be met.</p>

<p>Recovery in case of Coordinator loss also has the same structure as TiDB.<br/> The operation that reads the write intent checks the state of the transaction record, and any operation can resolve or delete the intent.<br/> The Coordinator continues to send heartbeats to transaction records.<br/> If the heartbeat stops, other requests that read the intent will detect it and move the record to ABORTED if it is PENDING, or proceed to recovery if it is STAGING.</p>

<figure><a href="/reposts/0289/diagram-11.svg"><img loading="lazy" src="/reposts/0289/diagram-11.svg" alt="Diagram 11" /></a><figcaption><a href="/reposts/0289/diagram-11.mmd">Mermaid</a></figcaption></figure>

<details><summary>Diagram labels</summary><ul><li>another request</li><li>intent for each key</li><li>transaction record</li><li>(1) and (2) are parallel.</li><li>STAGING records and all intents are</li><li>Implicitly committed when complete</li><li>stop</li><li>Heartbeat is interrupted 🟥</li><li>write intent</li><li>WRITE STAGING</li><li>(With list of unconfirmed posts)</li><li>read</li><li>With intent (points to record)</li><li>Check record status</li><li>(Heartbeat is lost)</li><li>Check the intent of the key in the list,</li><li>As soon as I found one item that wasn&#x27;t delivered</li><li>Prevent that writing 🟢</li><li>If everything is in place, COMMITTED,</li><li>If not, write ABORTED 🟢</li><li>CockroachDB Parallel Commits and Recovery</li></ul></details>

<p>The intent in (1) and STAGING in (2) in the diagram are written in parallel, and it is considered committed when the STAGING record and all intents are complete.<br/> If the Coordinator is stopped, another request that reads the intent in (3) checks the record in (5) and examines the keys in the list in (7).<br/> As soon as you find one undelivered intent, prevent its writing and fix the condition, then confirm it as either COMMITTED or ABORTED in (8).</p>

<p>CockroachDB uses an in-memory timestamp cache to determine whether a transaction record can be created.<br/> If it is not possible to determine whether to create a transaction record based on the information in memory, the design is to reject the creation and abort (replica_tscache.go).<br/> As the cache floor advances, transactions that have elapsed time between start and first write may be aborted even if there is no contention (cockroachdb/cockroach #174966 is a reported example of this happening with a transaction in a TTL job).</p>

## ScalarDB 2PC that does not have its own consensus algorithm



<p>All three of these decisions were based on their own Raft or Paxos.<br/> So, can 2PC be made secure unless we have our own consensus algorithm?<br/> ScalarDB provides the answer.<br/> The paper is included in VLDB 2023.</p>

### Do 2PC on the record



<span id="fnref:29"></span><p>ScalarDB considers each record in each database as a small independent database and does 2PC across multiple records.<br/> In this method, ScalarDB requires at least the following three functions from the lower-level database.<sup><a href="#fn:29">29</a></sup>。</p>

<ul>

<li>

<p>Linearizable read and conditional modification of a single record</p>

</li>

<li>

<p>Persistence of written records</p>

</li>

<li>

<p>Ability to store arbitrary data in each record in addition to application data</p>

</li>

</ul>

<p>Using Raft or Paxos is not a requirement.<br/> What you want is linearizable conditional writes and persistence.</p>

<span id="fnref:30"></span><span id="fnref:31"></span><p>However, if you want to duplicate the decision location and make it fault tolerant, you will need an agreement somewhere or some equivalent mechanism.<br/> Linearizable conditional writing (operation equivalent to compare-and-swap) has the strength to solve the agreement by itself.<sup><a href="#fn:30">30</a></sup>。<br/> Therefore, implementing it fault-tolerantly with multiple nodes would be as difficult as solving a consensus problem, and would be subject to the same constraints such as FLP.<br/> For example, the paper says that ScalarDB&#x27;s shim for Cassandra uses lightweight transactions based on Paxos for linearizable operations.<sup><a href="#fn:31">31</a></sup>。<br/> ScalarDB delegates this agreement to underlying databases.</p>

### Coordinator table



<span id="fnref:32"></span><p>ScalarDB records transaction decisions in the Coordinator table. ScalarDB is the coordinator of <br/> 2PC. The final state of the <br/> transaction is determined using this table as the single source of truth. <br/> ScalarDB writes with the condition &quot;If a record for that transaction ID does not exist, create it.&quot; <br/> This operation is linearizable and a commit is confirmed upon a successful write of COMMITTED <sup><a href="#fn:32">32</a></sup> . <br/> This is the same structure as the previous diagram of ``A case where commit/abort decisions are confirmed by conditional writing to linearizable storage&#x27;&#x27;.</p>

<p>The Coordinator table can reside in the same database as your application&#x27;s tables, or in its own database.</p>

<p>On the other hand, the contract for Workers is handled by Records itself.<br/> Each record is accompanied by metadata such as the ID of the last updated transaction, state, and before image.<br/> The information necessary for unwinding remains in the record, so that even if the process that executed the original transaction dies, another process can take over the recovery process.</p>

<blockquote>

<p>💡Tips: <strong> ScalarDB configuration </strong></p>

<p>Currently, ScalarDB operates as a library (ScalarDB Core) that is built into an application, or as a node in a ScalarDB Cluster.<br/> The ScalarDB Server that the paper uses to illustrate has been removed in 3.14 (PR #2050).</p>

</blockquote>

### Lazy Recovery



<span id="fnref:33"></span><p>Recovery occurs when the record is read. <br/> The side that reads the PREPARED state record refers to the Coordinator table. <br/> If committed, reflect the changes; if aborted, revert. If <br/> has expired, try aborting <sup><a href="#fn:33">33</a></sup> with these steps:</p>

<p>The deadline is 15 seconds (constant) in the current implementation.<br/> The side that detects the expiration attempts to write ABORTED to the Coordinator table, and if it succeeds, the abort is confirmed in principle (exceptions are discussed in &quot;Difficulties in Implementation&quot;).<br/> When a write fails, the original process may have committed late.<br/> The outcome is unknown until we can confirm the recorded decision.</p>

<blockquote>

<p>💡Tips: <strong> What will happen if the clock is off? </strong></p>

<p>If you are using time to determine expiration, you may think that if the clock goes out of sync, it will be damaged.</p>

<p>In ScalarDB (master branch) at the time of writing, the side that reads a record compares its own local time with the prepare time recorded in the record to determine expiration.<br/> If the clock is off, the judgment will certainly be off.</p>

<p>However, ABORTED can only be written when the same conditions as when writing COMMITTED are met.<br/> The side that failed to write rereads the written state and uses it.</p>

<p>In other words, the only thing that changes due to clock discrepancy is the timing at which an abort is attempted, and the results do not differ.</p>

</blockquote>

<span id="fnref:34"></span><p>As with Spanner, even if the memory state is lost, it will simply be aborted, and the results will not be different.<br/> As the paper explains, ScalarDB maintains a transaction&#x27;s read and write sets in local memory upon commit.<sup><a href="#fn:34">34</a></sup>。<br/> If the ScalarDB process dies before prepare, these will be lost and the transaction will not be completed.</p>

### What does ScalarDB availability depend on?



<span id="fnref:35"></span><p>The paper discusses availability separately from safety. <br/> According to the paper, replicating the Coordinator table using the underlying database replication and consensus functionality may reduce the number of instances in which processing stops in the event of a failure while maintaining safety, similar to Paxos Commit <sup><a href="#fn:35">35</a></sup>. <br/> Linearizable conditional writes and persistence are required to avoid conflicting decisions. <br/> Replication is responsible for ensuring that decisions are not lost even if you lose a node (safety) and that reads and writes can continue (availability).</p>

<p>On the other hand, if the premise is broken, the system will break or stop working.</p>

<ul>

<li>

<p>In configurations that do not replicate the Coordinator table, the Coordinator table becomes a single point of failure.</p>

</li>

<li>

<p>Even if you replicate the Coordinator table, if the underlying database with PREPARED records is down, recovery of those records will stop.</p>

</li>

<li>

<p>Using asynchronous replicas for reads makes reading decisions non-linearizable.</p>

</li>

</ul>

<p>When using ScalarDB, check the number of copies of the database where the Coordinator table is placed and the read destination.</p>

### Difficulty in implementation



<p>Although it is a simple principle of &quot;just do one conditional write&quot;, there are some difficulties in implementing it.<br/> The ScalarDB source code (master branch) at the time of writing describes how to deal with the following cases (the first is v3.20.0 and 3.19.2 released on the same day, and the second is a process introduced in v3.19.0).</p>

<ul>

<li>

<span id="fnref:36"></span><p>Resending a write may conflict with previous attempts of the same transaction and return the result as &quot;unknown&quot; <sup><a href="#fn:36">36</a></sup></p>

</li>

<li>

<span id="fnref:37"></span><p>Since the ABORTED conditional write succeeds even when there is no decision record, it rereads the data record even after it succeeds, and excludes the case where the COMMITTED decision record has already been deleted by cleanup (finishTransaction) (original transaction has been committed) <sup><a href="#fn:37">37</a></sup></p>

</li>

</ul>

<p>The first result is &quot;unknown&quot; because we cannot rule out the possibility that the COMMITTED decision record written by the transaction has already been deleted (and that an ABORTED decision record has been written after it).<br/> In both cases, the question is when to delete the decision record.<br/> Even if a record is deleted after all Workers have applied their decisions, retransmission and recovery operations must consider the possibility that the record has already been deleted.</p>

<span id="fnref:38"></span><p>The paper also cites limitations.<br/> Since recovery is triggered by a read, in a write-once table that only writes without reading, there is a possibility that prepared records may remain unrecovered.<sup><a href="#fn:38">38</a></sup>。</p>

## Comparison of each implementation



<table> <thead> <tr> <th> implementation </th> <th> When the commit is confirmed </th> <th> place of decision </th> <th> Handling timeouts </th> </tr> </thead> <tbody> <tr> <td> XA (external TM + multiple RDBs) </td> <td> TM logging </td> <td> TM log (local disk depending on configuration) </td> <td> Causes a heuristic decision by the Worker </td> </tr> <tr> <td> Spanner </td> <td> Coordinator group commit record </td> <td> Paxos logs </td> <td> Coordinator records abort itself </td> </tr> <tr> <td> TiDB </td> <td> commit primary key or prewrite all keys </td> <td> TiKV </td> <td> The side that detects TTL expiration rolls back the primary key </td> </tr> <tr> <td> CockroachDB </td> <td> When the STAGING record and the required intent meet the body conditions </td> <td> Transaction record and intent </td> <td> If heartbeat is interrupted, move to ABORTED if PENDING, proceed to recovery process if STAGING </td> </tr> <tr> <td> ScalarDB </td> <td> Writing COMMITTED to the Coordinator table </td> <td> Subordinate database </td> <td> The side that detects expiration conditionally writes ABORTED </td> </tr> </tbody> </table>

<p>What Spanner, TiDB, CockroachDB, and ScalarDB have in common is that timeouts alone do not determine the outcome.<br/> The party that detects the timeout follows each method&#x27;s steps to record its decision or confirm an already determined outcome.</p>

<p>In XA, timeouts can be tied to a sole decision by the Worker.<br/> Also, since the location where the decision is placed becomes the log in the TM&#x27;s hand, how it is placed determines whether it will break or stop.</p>

## How do I make sure it won't break?



<p>There are two main ways to ensure that the 2PC implementation will not break.</p>

<span id="fnref:39"></span><p>The first is a specification inspection. <br/> Gray and Lamport&#x27;s paper includes the transaction commit specification, 2PC, and Paxos Commit TLA+ specification in the appendix, and confirms through model checking that both 2PC and Paxos Commit meet the specifications (safety) <sup><a href="#fn:39">39</a></sup>. <br/> However, the authors note that the configuration of Paxos Commit tested was small, and confidence in its correctness rests primarily on Paxos&#x27; own proofs. <br/> CockroachDB also publishes the TLA+ specification for Parallel Commits. <br/> Model checking only examines configurations of a given size. <br/> To show that a statement holds true regardless of the size of the configuration, there is a way to write a proof that can be verified by a machine using a theorem proving support system such as TLAPS, Coq, or Lean. <br/> In elasticv, which I am developing, I inspect the TLA+ specifications using CI and prove some of the transaction judgments using Lean.</p>

<span id="fnref:40"></span><span id="fnref:41"></span><p>The second is fault injection.<br/> Perform operations such as forcibly terminating processes in the middle of a phase, causing disk loss, combining network partitioning with clock skew, and causing failover to ensure that the results do not differ.<br/> ScalarDB runs Jepsen&#x27;s tests that inject network partitioning, clock drift, and crashes.<sup><a href="#fn:40">40</a></sup>,The obtained history is inspected using the anomaly detector,Elle.<br/> The paper reports that multiple bugs were found during testing by Elle.<sup><a href="#fn:41">41</a></sup>。</p>

<blockquote>

<p>💡Tips: <strong> What is Jepsen&#x27;s test? </strong></p>

<p>Jepsen is a testing framework (Clojure library) for injecting faults while actually running a distributed system and checking the correctness of the results.<br/> It was developed by Kyle Kingsbury and the results of various database validations are published on jepsen.io.</p>

<p>In the test, multiple clients send operations to the database, recording the start and end of each operation as a history.<br/> During that time, a process called nemesis injects failures such as network partitions, process crashes, and clock skews.<br/> Finally, a process called a checker is used to check whether the recorded history satisfies consistency conditions such as linearizability.</p>

<span id="fnref:42"></span><p>Elle is one of those checkers, which finds isolation level violations (anomalies) in transaction history: <sup><a href="#fn:42">42</a></sup> .</p>

</blockquote>

## Summary



<p>The opening claim that “2PC will get you into trouble” covers two distinct situations.<br/> If the decision is only in the Coordinator&#x27;s memory, a crash can cause the decision to be lost and the worker&#x27;s results to be inconsistent.<br/> Even if you persist the decision to a single local disk, workers who have not received the decision cannot proceed while that disk is unreadable.<br/> Generalizing, we can organize it as follows.</p>

<ul>

<li>

<p>It breaks when the decision location does not have linearizable conditional writes and reads, persistence, when the prepared state is lost, or when the Worker decides the outcome on its own without waiting for a decision.</p>

</li>

<li>

<p>It stops when the location of the decision becomes a single point of failure, or when the worker with the prepared state is lost.</p>

</li>

</ul>

<p>Spanner, TiDB, and CockroachDB use a consensus algorithm to store decisions and prepared states in replicated storage, thereby preventing discrepancies in results between participants and reducing the number of instances in which processing stops due to failures.<br/> ScalarDB leverages the underlying database&#x27;s linearizable conditional writes and reads, and persistence to prevent inconsistent results across participants.<br/> Continuation of processing in the event of a failure also depends on the replication configuration of the underlying database.</p>

<p>In other words, the question we should ask is not &quot;2PC or distributed consensus,&quot; but<strong>“Where and under what obstacles will the decision be finalized?”</strong> It is.</p>

<p>When designing or selecting a system that uses 2PCs, check the following three points.</p>

<ul>

<li>

<p>Where are decisions written and can they be read even if up to how many nodes fail?</p>

</li>

<li>

<p>Does the prepared state remain after a crash or failover?</p>

</li>

<li>

<p>Is the timeout just a trigger for trying to write a decision, or does the timeout alone determine the outcome?</p>

</li>

</ul>

## References



<ul>

<li>

<p><a href="https://www.docswell.com/s/kumagi/ZXYYLN-let-me-talk-about-distributed-system"> Let me talk about distributed systems </a></p>

</li>

<li>

<p><a href="https://bwlampson.site/21-CrashRecovery/Abstract.html">Crash Recovery in a Distributed Data Storage System</a></p>

</li>

<li>

<p><a href="https://arxiv.org/abs/cs/0408036">Consensus on Transaction Commit</a></p>

</li>

<li>

<p><a href="https://lamport.azurewebsites.net/pubs/paxos-simple.pdf">Paxos Made Simple</a></p>

</li>

<li>

<p><a href="https://cs.brown.edu/~mph/Herlihy91/p124-herlihy.pdf">Wait-Free Synchronization</a></p>

</li>

<li>

<p><a href="https://cs.brown.edu/~mph/HerlihyW90/p463-herlihy.pdf">Linearizability: A Correctness Condition for Concurrent Objects</a></p>

</li>

<li>

<p><a href="https://www.cs.purdue.edu/homes/bb/cs542-06Spr-bb/Nonblock-Skeen-81.pdf">Nonblocking Commit Protocols</a></p>

</li>

<li>

<p><a href="https://groups.csail.mit.edu/tds/papers/Lynch/jacm85.pdf">Impossibility of Distributed Consensus with One Faulty Process</a></p>

</li>

<li>

<p><a href="https://cs-people.bu.edu/mathan/reading-groups/papers-classics/R-XactMgmt.pdf">Transaction Management in the R&#42; Distributed Database Management System</a></p>

</li>

<li>

<p><a href="https://research.google/pubs/spanner-googles-globally-distributed-database-2">Spanner: Google&#x27;s Globally-Distributed Database</a>（ACM TOCS 31(3), 2013, <a href="https://doi.org/10.1145/2491245">DOI 10.1145/2491245</a>）</p>

</li>

<li>

<p><a href="https://pdos.csail.mit.edu/6.824/notes/l-spanner.txt">6.5840 2026 Lecture 12: Spanner</a></p>

</li>

<li>

<p><a href="https://www.usenix.org/legacy/event/osdi10/tech/full_papers/Peng.pdf">Large-scale Incremental Processing Using Distributed Transactions and Notifications</a></p>

</li>

<li>

<p><a href="https://tikv.github.io/sig-transaction/design/async-commit">Async commit - TiKV sig-transaction</a></p>

</li>

<li>

<p><a href="https://pingcap.github.io/tidb-dev-guide/understand-tidb/lock-resolver.html">Lock Resolver - TiDB Development Guide</a></p>

</li>

<li>

<p><a href="https://pingcap.github.io/tidb-dev-guide/understand-tidb/transaction.html">Transaction - TiDB Development Guide</a></p>

</li>

<li>

<p><a href="https://tikv.org/deep-dive/distributed-transaction/percolator/">Percolator - TiKV Deep Dive</a></p>

</li>

<li>

<p><a href="https://github.com/tikv/sig-transaction/blob/master/design/async-commit/spec.md">Async commit spec - tikv/sig-transaction</a></p>

</li>

<li>

<p><a href="https://github.com/tikv/client-go">tikv/client-go</a></p>

</li>

<li>

<p><a href="https://github.com/tikv/tikv/pull/5575">tikv/tikv #5575 txn: protect primary locks of pessimistic transactions from being collapsed</a></p>

</li>

<li>

<p><a href="https://github.com/tikv/tikv/pull/3290">tikv/tikv #3290 Txn: collapse continuous rollbacks</a></p>

</li>

<li>

<p><a href="https://github.com/tikv/tikv/pull/16621">tikv/tikv #16621 txn: Fix the issue that CheckTxnStatus didn&#x27;t make rollback on optimistic transaction&#x27;s primary protected, which may break transaction atomicity</a></p>

</li>

<li>

<p><a href="https://www.cockroachlabs.com/docs/stable/architecture/transaction-layer">Transaction Layer - CockroachDB Docs</a></p>

</li>

<li>

<p><a href="https://github.com/cockroachdb/cockroach/blob/master/docs/tla-plus/ParallelCommits/ParallelCommits.tla">ParallelCommits.tla - cockroachdb/cockroach</a></p>

</li>

<li>

<p><a href="https://www.cockroachlabs.com/blog/parallel-commits/">Parallel Commits: An atomic commit protocol for globally distributed transactions - Cockroach Labs</a></p>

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

<p><a href="https://www.vldb.org/pvldb/vol16/p3768-yamada.pdf">ScalarDB: Universal Transaction Manager for Polystores</a></p>

</li>

<li>

<p><a href="https://scalardb.scalar-labs.com/docs/latest/consensus-commit/">Consensus Commit Protocol - ScalarDB Docs</a></p>

</li>

<li>

<p><a href="https://scalardb.scalar-labs.com/docs/latest/database-configurations/">Configure Databases for ScalarDB - ScalarDB Docs</a></p>

</li>

<li>

<p><a href="https://scalardb.scalar-labs.com/docs/latest/database-adapters/">Database Adapters - ScalarDB Docs</a></p>

</li>

<li>

<p><a href="https://github.com/scalar-labs/scalardb/releases/tag/v3.19.0">ScalarDB v3.19.0 Release</a></p>

</li>

<li>

<p><a href="https://github.com/scalar-labs/scalardb">scalar-labs/scalardb</a></p>

</li>

<li>

<p><a href="https://github.com/scalar-labs/scalardb/pull/2050">scalar-labs/scalardb #2050 Remove ScalarDB Server</a></p>

</li>

<li>

<p><a href="https://github.com/scalar-labs/scalar-jepsen">scalar-labs/scalar-jepsen</a></p>

</li>

<li>

<p><a href="https://github.com/jepsen-io/jepsen">jepsen-io/jepsen</a></p>

</li>

<li>

<p><a href="https://www.vldb.org/pvldb/vol14/p268-alvaro.pdf">Elle: Inferring Isolation Anomalies from Experimental Observations</a></p>

</li>

<li>

<p><a href="https://blog.github.com/news-insights/company-news/oct21-post-incident-analysis/">October 21 post-incident analysis - The GitHub Blog</a></p>

</li>

<li>

<p><a href="https://blog.github.com/engineering/infrastructure/mysql-high-availability-at-github/">MySQL High Availability at GitHub - The GitHub Blog</a></p>

</li>

<li>

<p><a href="https://dev.mysql.com/doc/refman/8.0/en/xa-restrictions.html">Restrictions on XA Transactions - MySQL 8.0 Reference Manual</a></p>

</li>

<li>

<p><a href="https://dev.mysql.com/doc/relnotes/mysql/5.7/en/news-5-7-7.html">Changes in MySQL 5.7.7 - MySQL 5.7 Release Notes</a></p>

</li>

<li>

<p><a href="https://cassandra.apache.org/doc/latest/cassandra/managing/configuration/cass_yaml_file.html">cassandra.yaml file configuration - Apache Cassandra Documentation</a></p>

</li>

<li>

<p><a href="https://pubs.opengroup.org/onlinepubs/009680699/toc.pdf">Distributed TP: The XA Specification - The Open Group</a></p>

</li>

<li>

<p><a href="https://docs.oracle.com/cd/E13222_01/wls/docs70/jta/glossary.html">Glossary of Terms - Programming WebLogic JTA</a></p>

</li>

<li>

<p><a href="https://docs.wildfly.org/wildfly-operator/user-guide.html">WildFly Operator User Guide</a></p>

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

<p> Maurice P. Herlihy, Jeannette M. Wing, &quot;Linearizability: A Correctness Condition for Concurrent Objects&quot;, ACM TOPLAS 12(3), 1990<a href="#fnref:1">↩</a></p>

</li>

<li id="fn:2">

<p> Butler W. Lampson, Howard E. Sturgis, &quot;Crash Recovery in a Distributed Data Storage System&quot;, 1979, §4.1、§5.1<a href="#fnref:2">↩</a></p>

</li>

<li id="fn:3">

<p>Chandrasekaran Mohan et al., &quot;Transaction Management in the R&#42; Distributed Database Management System&quot;, ACM TODS 11(4), 1986, §2.1. The Open Group, &quot;Distributed TP: The XA Specification&quot;, §7.2, and xa_prepare() <a href="#fnref:3"> ↩ </a> in §5</p>

</li>

<li id="fn:4">

<p> Michael J. Fischer, Nancy A. Lynch, Michael S. Paterson, &quot;Impossibility of Distributed Consensus with One Faulty Process&quot;, Journal of the ACM 32(2), 1985, §1、§2<a href="#fnref:4">↩</a></p>

</li>

<li id="fn:5">

<p> Dale Skeen, &quot;Nonblocking Commit Protocols&quot;, ACM SIGMOD 1981<a href="#fnref:5">↩</a></p>

</li>

<li id="fn:6">

<p> Michael J. Fischer, Nancy A. Lynch, Michael S. Paterson, &quot;Impossibility of Distributed Consensus with One Faulty Process&quot;, Journal of the ACM 32(2), 1985, §1、§2<a href="#fnref:6">↩</a></p>

</li>

<li id="fn:7">

<p>Jim Gray, Leslie Lamport, &quot;Consensus on Transaction Commit&quot;, Microsoft Research Technical Report MSR-TR-2003-96, 2004 (arXiv:cs/0408036), §3.3. Section numbers are according to this edition. The paper was later published in ACM TODS 31(1), 2006. <a href="#fnref:7"> ↩ </a></p>

</li>

<li id="fn:8">

<p>Gray, Lamport (cited above), Abstract, §4.2, §5 <a href="#fnref:8"> ↩ </a></p>

</li>

<li id="fn:9">

<p>Gray, Lamport (cited above), Abstract, §4.2, §5 <a href="#fnref:9"> ↩ </a></p>

</li>

<li id="fn:10">

<p> Chandrasekaran Mohan, Bruce Lindsay, Ron Obermarck, &quot;Transaction Management in the R&#42; Distributed Database Management System&quot;, ACM TODS 11(4), 1986, §2.2、§3<a href="#fnref:10">↩</a></p>

</li>

<li id="fn:11">

<p>Mohan, Lindsay, Obermarck (supra), footnote 4 to §2.2 (and §2.1) <a href="#fnref:11"> ↩ </a></p>

</li>

<li id="fn:12">

<p>Oracle, <a href="https://dev.mysql.com/doc/relnotes/mysql/5.7/en/news-5-7-7.html"> &quot;Changes in MySQL 5.7.7&quot; </a> , MySQL 5.7 Release Notes, Replication section of Functionality Added or Changed (WL #6860) <a href="#fnref:12"> ↩ </a></p>

</li>

<li id="fn:13">

<p>Oracle, <a href="https://dev.mysql.com/doc/relnotes/mysql/5.7/en/news-5-7-7.html"> &quot;Changes in MySQL 5.7.7&quot; </a> , MySQL 5.7 Release Notes, Replication section of Functionality Added or Changed (WL #6860) <a href="#fnref:13"> ↩ </a></p>

</li>

<li id="fn:14">

<p> Oracle, <a href="https://dev.mysql.com/doc/refman/8.0/en/xa-restrictions.html">&quot;Restrictions on XA Transactions&quot;</a>, MySQL 8.0 Reference Manual, 15.3.8.3<a href="#fnref:14">↩</a></p>

</li>

<li id="fn:15">

<p> Hiroyuki Yamada, Toshihiro Suzuki, Yuji Ito, Jun Nemoto, &quot;ScalarDB: Universal Transaction Manager for Polystores&quot;, PVLDB 16(12), 2023, §7.1、§7.2<a href="#fnref:15">↩</a></p>

</li>

<li id="fn:16">

<p>scalar-labs/scalardb <a href="https://github.com/scalar-labs/scalardb/pull/3650"> #3650 &quot;Handle coordinator state row deletion in Consensus Commit recovery and read paths&quot; </a> (released in v3.19.0) <a href="#fnref:16"> ↩ </a></p>

</li>

<li id="fn:17">

<p>scalar-labs/scalardb <a href="https://github.com/scalar-labs/scalardb/pull/3621"> #3621 &quot;Return the before-image only after the lazy-recovery rollback is written on a read&quot; </a> (released in v3.19.0, and 3.16.6, 3.17.4, and 3.18.1 released on the same day) <a href="#fnref:17"> ↩ </a></p>

</li>

<li id="fn:18">

<p> Michael J. Fischer, Nancy A. Lynch, Michael S. Paterson, &quot;Impossibility of Distributed Consensus with One Faulty Process&quot;, Journal of the ACM 32(2), 1985, §1、§2<a href="#fnref:18">↩</a></p>

</li>

<li id="fn:19">

<p> Leslie Lamport, &quot;Paxos Made Simple&quot;, ACM SIGACT News 32(4), 2001, §2.4<a href="#fnref:19">↩</a></p>

</li>

<li id="fn:20">

<p>James C. Corbett et al., &quot;Spanner: Google&#x27;s Globally-Distributed Database&quot;, ACM TOCS 31(3), 2013, §2.3. Section numbers are according to the TOCS version (the description of the lock status quoted in the main text is not in the OSDI 2012 version, but was added in the TOCS version) <a href="#fnref:20"> ↩ </a></p>

</li>

<li id="fn:21">

<p>Corbett et al. (ibid.), §2.1 <a href="#fnref:21"> ↩ </a></p>

</li>

<li id="fn:22">

<p>Corbett et al. (cited above), §4.2.1 <a href="#fnref:22"> ↩ </a></p>

</li>

<li id="fn:23">

<p>Corbett et al. (ibid.), §2.1 <a href="#fnref:23"> ↩ </a></p>

</li>

<li id="fn:24">

<p>Corbett et al. (cited above), §4.2.1 <a href="#fnref:24"> ↩ </a></p>

</li>

<li id="fn:25">

<p>Corbett et al. (cited above), §4.2.1 <a href="#fnref:25"> ↩ </a></p>

</li>

<li id="fn:26">

<p> MIT 6.5840, <a href="https://pdos.csail.mit.edu/6.824/notes/l-spanner.txt">&quot;6.5840 2026 Lecture 12: Spanner&quot;</a>（&quot;Read locks are not replicated via Paxos, so leader failure -&gt; abort.&quot;）<a href="#fnref:26">↩</a></p>

</li>

<li id="fn:27">

<p>Corbett et al. (ibid.), §4.1.1, §4.2.5 <a href="#fnref:27"> ↩ </a></p>

</li>

<li id="fn:28">

<p> Daniel Peng, Frank Dabek, &quot;Large-scale Incremental Processing Using Distributed Transactions and Notifications&quot;, OSDI 2010, §2.2<a href="#fnref:28">↩</a></p>

</li>

<li id="fn:29">

<p>Yamada et al. (cited above), §3.1 <a href="#fnref:29"> ↩ </a></p>

</li>

<li id="fn:30">

<p> Maurice Herlihy, &quot;Wait-Free Synchronization&quot;, ACM TOPLAS 13(1), 1991, Theorem 5<a href="#fnref:30">↩</a></p>

</li>

<li id="fn:31">

<p>Yamada et al. (cited above), §7.1 <a href="#fnref:31"> ↩ </a></p>

</li>

<li id="fn:32">

<p>Yamada et al. (cited above), §3.2 <a href="#fnref:32"> ↩ </a></p>

</li>

<li id="fn:33">

<p>Yamada et al. (cited above), §3.2 <a href="#fnref:33"> ↩ </a></p>

</li>

<li id="fn:34">

<p>Yamada et al. (cited above), §3.2 <a href="#fnref:34"> ↩ </a></p>

</li>

<li id="fn:35">

<p>Yamada et al. (cited above), §3.2 <a href="#fnref:35"> ↩ </a></p>

</li>

<li id="fn:36">

<p>scalar-labs/scalardb <a href="https://github.com/scalar-labs/scalardb/pull/3923"> #3923 &quot;Report an unknown transaction status when a resent Coordinator state write conflicts&quot; </a> (released in v3.20.0 and 3.19.2) <a href="#fnref:36"> ↩ </a></p>

</li>

<li id="fn:37">

<p>scalar-labs/scalardb <a href="https://github.com/scalar-labs/scalardb/pull/3650"> #3650 &quot;Handle coordinator state row deletion in Consensus Commit recovery and read paths&quot; </a> (released in v3.19.0) <a href="#fnref:37"> ↩ </a></p>

</li>

<li id="fn:38">

<p>Yamada et al. (cited above), §9 <a href="#fnref:38"> ↩ </a></p>

</li>

<li id="fn:39">

<p>Gray, Lamport (supra), §3.1 (2PC), §4.2 (Paxos Commit), Appendix A <a href="#fnref:39"> ↩ </a></p>

</li>

<li id="fn:40">

<p>README of scalar-labs/scalar-jepsen (Failure types that can be specified for <code>--nemesis</code>) <a href="#fnref:40"> ↩ </a></p>

</li>

<li id="fn:41">

<p>Yamada et al. (cited above), §4.3 <a href="#fnref:41"> ↩ </a></p>

</li>

<li id="fn:42">

<p> Kyle Kingsbury, Peter Alvaro, &quot;Elle: Inferring Isolation Anomalies from Experimental Observations&quot;, PVLDB 14(3), 2021<a href="#fnref:42">↩</a></p>

</li>

</ol>
