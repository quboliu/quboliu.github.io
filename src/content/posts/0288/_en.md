---
author: "bootjp（上田義明）"
pubDatetime: 2026-12-10T06:13:40+00:00
timezone: "UTC"
title: "Consistent Time in Distributed Systems: Spanner, TiDB, and CockroachDB"
contentType: "repost"
area: "distributed-systems"
lang: "en"
draft: false
featured: false
tags: ["repost", "bootjp", "distributed systems", "databases"]
description: "A comparison of TrueTime, timestamp oracles and hybrid logical clocks."
sourceDigest: "77f0ba0e3eeccffc635d916939df1615766e4405547a2112c3afea17e09cfed7"
---

<aside class="source-note">

- bootjp（上田義明） · [分散システムにおける一貫した時刻の取り扱いの課題と解決策 - Spanner TiDB CockroachDBに学ぶ](https://techblog.hacomono.jp/entry/2024/12/18/000000) · 2024-12-18

</aside>

<a href="/reposts/0288/20241217001119.png"><img loading="lazy" src="/reposts/0288/20241217001119.png" width="1200" height="674" alt="Clocks and consistency in distributed systems" /></a>

<blockquote>

<p>This article is the 18th article of <a href="https://qiita.com/advent-calendar/2024/hacomono"> hacomono advent calendar 2024 </a></p>

</blockquote>

<p>My name is <a href="https://x.com/bootjp"> @bootjp </a>, and I joined hacomono in September of this year, and am working at the Infrastructure Headquarters, where I am designing the future architecture of hacomono. I like distributed systems. <br/> hacomono, like many modern web services, is a distributed system. <br/> We are also considering a new architecture with the aim of higher availability and lower operating costs. <br/> As part of this effort, I will write an article about the consistent handling of time under the theme of the difficulties associated with distributed systems. <br/> <br/></p>

## Introduction



<p>Nowadays, services such as the web are rarely completed on a single server.<br/> A single application is constructed as a &quot;distributed system&quot; by combining multiple servers and containers, and different service systems.<br/> It is often an unavoidable configuration for availability, load balancing, scale-out, or organizational development efficiency.<br/> Distributed systems present some challenges compared to using a single server.<br/> Examples include crash recovery detection, observability, and data consistency.<br/> This time, with the theme of time, we will explain the difficulty of consistent time handling in distributed systems and how Spanner, TiDB, and CockroachDB overcome this challenge.<br/> Although the knowledge is not immediately useful, it is worth reading if you need to design a distributed system or are interested in how distributed databases work.<br/>
<br/></p>

## Difficulties in handling "consistent time" in distributed systems



<p>Not limited to distributed systems, it is a common technique to assign a time when an event occurs and then sort by time.<br/> For example, this type of system is often used for website access logs, SaaS audit logs, log ETL, sensor data from IoT devices, etc.<br/> Let&#x27;s consider a case where data is received from an IoT device and a time stamp is added to it.<br/> It is possible to give a consistent time on a single server.</p>

<figure><a href="/reposts/0288/diagram-01.svg"><img loading="lazy" src="/reposts/0288/diagram-01.svg" alt="Diagram 1" /></a><figcaption><a href="/reposts/0288/diagram-01.mmd">Mermaid</a></figcaption></figure>

<details><summary>Diagram labels</summary><ul><li>Event sending</li><li>IoT device 1</li><li>IoT device 2</li><li>IoT device 3</li><li>Server giving time</li><li>Simple single server configuration</li></ul></details>

<p>However, having a single <code>timestamp server</code> raises concerns about availability and load distribution. Let&#x27;s create redundancy using the <br/> load balancer (LB).</p>

<figure><a href="/reposts/0288/diagram-02.svg"><img loading="lazy" src="/reposts/0288/diagram-02.svg" alt="Diagram 2" /></a><figcaption><a href="/reposts/0288/diagram-02.mmd">Mermaid</a></figcaption></figure>

<details><summary>Diagram labels</summary><ul><li>Event sending</li><li>IoT device 1</li><li>IoT device 2</li><li>IoT device 3</li><li>Server A giving the time</li><li>Server B giving the time</li><li>Server C that gives the time</li><li>Perform redundancy using a load balancer (LB)</li></ul></details>

<p>Multiple servers are now used to process events.<br/> It has a redundant configuration and can be easily autoscaled when further load balancing is required.<br/> However, with multiple units configured, two aspects need to be considered.</p>

<ul>

<li>

<p><code>timestamp server[A-C]</code> Does it refer to the same time without any time difference? </p>

<ul>

<li>

<p>Time lag between nodes becomes a problem</p>

</li>

</ul>

</li>

<li>

<p>Assuming that the time on all nodes is correct, will the data sent from IoT devices be given the time in the correct order? </p>

<ul>

<li>

<p>Communication delays and processing delays are problems</p>

</li>

</ul>

</li>

</ul>

<p>In distributed systems, it is extremely difficult to handle time and order due to clock discrepancies between nodes and delays in communication and processing.<br/> However, databases such as Google&#x27;s Spanner, TiDB, and CockroachDB do not lose consistency even in a distributed environment, and guarantee that ``previously written values can always be read, and old data that has already been rewritten will not be read.&#x27;&#x27;<br/> Also, FIFO mode of Amazon SQS<strong>F</strong>irst <strong>I</strong>n <strong>F</strong>irst <strong>O</strong>ut is guaranteed.<br/> In this article, I would like to delve into the technology that makes this mechanism possible.</p>

<blockquote>

<p><strong> 💡Tips: For systems where event order is not important, there is no need to take this into account. </strong></p>

<p>However, with a distributed database, even in a distributed environment, it is possible to properly manage the order of events based on consistent time without reducing performance.<br/> In this article, we will use a distributed database as an example to explain how to strictly manage events using consistent time.<br/>
<br/></p>

<p><strong> 💡Tips: Wouldn&#x27;t it be better to have an ID that monotonically increases (increments)? </strong></p>

<p>It would seem that the solution could be to sort the events based on monotonically increasing values.<br/> There&#x27;s actually nothing wrong with that. However, values ​​that are strictly monotonically increasing must be centrally managed or agreed upon each time.<br/> Centralized management eliminates the benefits of a distributed database, and point-of-time agreement creates a performance bottleneck.<br/> For applications where order is very important but high performance is not required, a monotonically increasing value may be sufficient. <br/></p>

</blockquote>

## Using "physical timestamp" using Google Spanner and TrueTime API as an example



<p>There is a globally distributed database developed by Google called Spanner.<br/> This is a strongly consistent database, not an eventually consistent database.<br/> In other words, it is guaranteed that the previously written value will always be read and that old data that has already been rewritten will not be read.<br/> For example, when scaling out a database, you may use replication using MySQL or PostgreSQL.<br/> However, with this type of replication, when referencing data from a replica, there is a risk of reading &quot;old data that has already been rewritten.&quot;<br/> This is because replication is performed asynchronously and there is a delay in reflection of replication.</p>

<blockquote>

<p><strong> 💡Tips: Can it be solved by writing data synchronously? </strong></p>

<p>With synchronous replication, all writes are applied to the required replicas before being committed, which alleviates the problem of &quot;reading an old value that should have already been changed&quot;. However, this does not necessarily completely eliminate inconsistencies caused by &quot;time differences.&quot;<br/> This is because synchronous replication is a method of maintaining consistency by ``aligning the update timing between each replica&#x27;&#x27; and does not guarantee ``the consistency of the time (time stamp) itself used on each node.&#x27;&#x27;<br/> If each node has an independent local clock and each indicates a different time, there is still the possibility of misidentification due to time discrepancies when versioning methods such as MVCC determine ``at what point in time data should be read.&#x27;&#x27;</p>

</blockquote>

<p>Spanner achieves strong consistency by writing to other nodes synchronously and by using globally consistent time from TrueTime (described later) and the TrueTime API (described later) to avoid breaking the database event order.</p>

<blockquote>

<p><strong> 💡Tips: </strong> Paxos is used for distributed agreement.</p>

</blockquote>

<p>In this article, I will explain a method that uses consistent times and does not break the ordering.</p>

### Approach to time difference between nodes with Spanner



<p>When you hear the word Spanner, some people may think of an atomic clock.<br/> It is true that Spanner uses an atomic clock, and Google describes it as such.</p>

<blockquote>

<p>To make TrueTime work, special hardware (atomic clocks) had to be built into Google&#x27;s data centers. This provides much higher time precision and accuracy than other protocols (such as NTP). <a href="https://cloud.google.com/spanner/docs/whitepapers/life-of-reads-and-writes?hl=ja">https://cloud.google.com/spanner/docs/whitepapers/life-of-reads-and-writes?hl=ja</a></p>

</blockquote>

<p>When you hear about atomic clocks, you may think that they solve problems in areas that are beyond the reach of software developers.<br/> However, in reality, an atomic clock is not required for the mechanisms of Spanner and TrueTime API (described later).</p>

### TrueTime



<p>TrueTime is time data using a highly accurate time source.<br/> Spanner uses atomic clock + GPS for redundancy.</p>

### TrueTime API



<a href="/reposts/0288/20241213144058.png"><img loading="lazy" src="/reposts/0288/20241213144058.png" width="636" height="308" alt="TrueTime illustration from the Spanner paper" /></a>

<p><br/> Spanner: Google’s Globally-Distributed Database page 5 <a href="https://static.googleusercontent.com/media/research.google.com/ja//archive/spanner-osdi2012.pdf">https://static.googleusercontent.com/media/research.google.com/ja//archive/spanner-osdi2012.pdf</a></p>

<p>In a distributed system, it is difficult to provide consistent time due to time differences between nodes.<br/> TrueTime API uses a highly accurate time source to reveal time discrepancies between nodes.<br/> In other words, the node with the earliest time among the currently existing nodes and the unreliable time interval of the late node are clarified.<br/> If you know the maximum time difference between nodes, you can prevent time inconsistencies by waiting that amount before making writes observable. Spanner calls this technique Commit Wait.</p>

<blockquote>

<p><strong> 💡Tips: Databases have a technology called MVCC (Multiversion Concurrency Control). </strong> <br/> This is a mechanism to maintain multiple data versions of a transaction at the same time, ensuring that updating transactions do not block other read operations. <br/> This allows readers to see a past stable state and allows updates to proceed independently. <br/> Consider that the database returns the latest applicable data based on the transaction start time (or commit time).</p>

</blockquote>

<figure><a href="/reposts/0288/diagram-03.svg"><img loading="lazy" src="/reposts/0288/diagram-03.svg" alt="Diagram 3" /></a><figcaption><a href="/reposts/0288/diagram-03.mmd">Mermaid</a></figcaption></figure>

<details><summary>Diagram labels</summary><ul><li>Node B (1ms delay)</li><li>Node A (1ms lead)</li><li>Node A recognizes that a write occurred at 13:00:001</li><li>Request to write “val=100” to X</li><li>X can be read in versions after 13:00:001</li><li>Request to read X after 13:00:001</li><li>If X = null then response</li><li>Case without TrueTimeAPI and Commit</li></ul></details>

<figure><a href="/reposts/0288/diagram-04.svg"><img loading="lazy" src="/reposts/0288/diagram-04.svg" alt="Diagram 4" /></a><figcaption><a href="/reposts/0288/diagram-04.mmd">Mermaid</a></figcaption></figure>

<details><summary>Diagram labels</summary><ul><li>Node B (-1ms delay)</li><li>Node A (+1ms lead)</li><li>Node A obtains TS using TrueTimeAPI</li><li>Commit Wait ends At this point, write confirmation can be causally guaranteed between all replicas</li><li>NodeB completes Commit Wait</li><li>Can safely return X=100</li><li>Request to write “val=100” to X</li><li>Start Commit Wait (2ms wait)</li><li>X = 100 (reflected in confirmed state)</li><li>X can be read in versions after 13:00:002</li><li>&quot;I want to read X after 13:00:001&quot;</li><li>Cases using TrueTime and Commit Wait</li></ul></details>

<p>Another important role of TrueTimeAPI is to eliminate nodes whose time lag exceeds a certain level.<br/> Please keep this in mind as this process of eliminating nodes whose time lag exceeds a certain level is related to why an atomic clock was needed later.</p>

### Why is Spanner an atomic clock + GPS?



<p>So why does Spanner use atomic clocks and GPS?<br/> The key to thinking about this is the part I mentioned earlier, ``If you know the maximum time difference between nodes, wait for that amount until writing becomes observable.&#x27;&#x27;<br/> For example, assuming there are nodes that are off by at most 1 hour, writes will have to wait 1 hour before becoming observable.<br/> In other words, one transaction takes an hour, and databases with that kind of performance are simply not usable in today&#x27;s high-rewrite applications.<br/> Although the value of 1 hour is an exaggeration, atomic clocks and GPS are used to reduce this fluctuation.<br/> Also, as I mentioned earlier, TrueTime API has a mechanism to exclude nodes that have a time lag of more than a certain value.<br/> Spanner achieves consistency and high performance by using this high-precision clock and a mechanism that eliminates nodes with deviations above a certain level.<br/> By the way, Spanner uses an atomic clock and GPS to reduce the time fluctuation between nodes to 1 to 7 ms, and in most cases it seems that only a 4 ms wait is required.</p>

<blockquote>

<p>In our production environ-ment, ε is typically a sawtooth function of time, varying from about 1 to 7 ms over each poll interval. ε is there- fore 4 ms most of the time</p>

<p>Source: Spanner: Google’s Globally-Distributed Database page 5 <br/> <a href="https://static.googleusercontent.com/media/research.google.com/ja//archive/spanner-osdi2012.pdf">https://static.googleusercontent.com/media/research.google.com/ja//archive/spanner-osdi2012.pdf</a> <br/></p>

</blockquote>

## TiDB's Timestamp Oracle (TSO) and Percolator papers



<p>There is a database classified as NewSQL based on Spanner&#x27;s paper.<br/> Unlike Spanner, TiDB does not require an atomic clock.<br/> Spanner would have used an atomic clock for high performance.<br/> But how did TiDB achieve such high performance without using an atomic clock?<br/> The secret lies in the Timestamp Oracle provided by PlacementDriver (PD), a component of TiDB.</p>

<blockquote>

<p>💡Tips: <strong> TiDB&#x27;s Timestamp Oracle is based on the paper &quot;Large-scale Incremental Processing Using Distributed Transactions and Notifications&quot; by Google. </strong> <br/> <a href="https://research.google/pubs/large-scale-incremental-processing-using-distributed-transactions-and-notifications/">https://research.google/pubs/large-scale-incremental-processing-using-distributed-transactions-and-notifications/<br/>
</a> <a href="https://www.usenix.org/legacy/event/osdi10/tech/full_papers/Peng.pdf">https://www.usenix.org/legacy/event/osdi10/tech/full_papers/Peng.pdf</a></p>

</blockquote>

### PlacementDriver（PD）



<a href="/reposts/0288/20241213144059.png"><img loading="lazy" src="/reposts/0288/20241213144059.png" width="800" height="418" alt="TiDB time service diagram" /></a>

<p> Source: Time service delivery mechanism using open source distributed NewSQL database <a href="https://pingcap.co.jp/blog/how-an-open-source-distributed-newsql-database-delivers-time-services/">https://pingcap.co.jp/blog/how-an-open-source-distributed-newsql-database-delivers-time-services/</a></p>

<p>PlacementDriver (PD) is one component that makes up TiDB.<br/> This has etcd built into it, and performs leader selection and data replication using Raft.<br/> Here, you can understand that there is a PD that is made up of multiple servers, and one node is the leader.</p>

<blockquote>

<p>💡Tips: About Raft Consensus Algorithm <br/> I will not discuss Raft in detail here, but it is also a mechanism to ensure consistency, partition tolerance, and safety during crash recovery in distributed systems.<br/> I apologize for the inconvenience, but there is a document that also explains Raft, so if you are interested, please take a look at this document.</p>

<p><a href="https://speakerdeck.com/bootjp/what-is-raft-strengths-and-weaknesses-based-on-its-mechanism">https://speakerdeck.com/bootjp/what-is-raft-strengths-and-weaknesses-based-on-its-mechanism</a> <br/> What is Raft? What is Raft? Strengths and Weaknesses Based on Its Mechanism</p>

</blockquote>

### What is Timestamp Oracle?



<p>Timestamp Oracle is time data provided by PlacementDriver (PD).<br/> TiDB uses this time to manage the order of instructions.<br/> Timestamp Inside Oracle is a hybrid clock that combines physical timestamps and logical timestamps.<br/> For the physical timestamp section, it would be best to imagine a UNIX timestamp.<br/> A hybrid clock can be easily understood by imagining a numerical value that is incremented.</p>

<a href="/reposts/0288/20241213144100.png"><img loading="lazy" src="/reposts/0288/20241213144100.png" width="800" height="335" alt="TiDB timestamp oracle (TSO)" /></a>

<p><br/> Source: TiDB timestamp Oracle (TSO) <a href="https://docs.pingcap.com/ja/tidb/stable/tso">https://docs.pingcap.com/ja/tidb/stable/tso</a></p>

<p>The first half of the physical timestamp stores data up to +3 seconds from the PlacementDriver leader&#x27;s time in etcd, and handles the time that does not roll back on all nodes.</p>

<blockquote>

<p>After finishing the time calibration, the new PD leader will start delivering TSO services. After the current PD leader goes down, the current PD leader must store Tlast in etcd every time after delivering time services so that the next elected PD leader can successfully calibrate the time. However, if PD leaders do this every time, PD performance will be seriously compromised. Therefore, to avoid such problems, the PD leader presets the allocable time slot Tx. Its initial value is 3 seconds. <br/> <a href="https://pingcap.co.jp/blog/how-an-open-source-distributed-newsql-database-delivers-time-services/">https://pingcap.co.jp/blog/how-an-open-source-distributed-newsql-database-delivers-time-services/</a></p>

</blockquote>

<p>The logical clock part in the second half is atomically incremented by the current leader node through memory operations.<br/> This configuration allows for high performance and a monotonically increasing time that never returns.</p>

### Disadvantages of Timestamp Oracle



<p>Timestamp Oracle using PD does a very good job of eliminating the need for an atomic clock.<br/> However, if the PD leader node crashes, it will not be possible to issue the time until a new leader is elected.<br/> Translated into a database, this can be said to be ``transactions cannot be performed until a new leader is elected.&#x27;&#x27;<br/> However, it is rare for the PD leader node to crash.<br/> Additionally, the leader can be safely replaced during planned maintenance, making this an architecture that can realistically work with instances on highly reliable public clouds.<br/>
<br/></p>

## “Wait on read” strategy in CockroachDB



<p>CockroachDB, like TiDB, uses a real clock and logical timestamps.<br/> NTP is used to synchronize time between nodes, but it is said that in this case, the time fluctuation between nodes is about 100ms to 250ms.</p>

<blockquote>

<p>Synchronization hardware helps minimize the upper bound. In Spanner’s case, Google mentions an upper bound of 7ms. That’s pretty tight; by contrast, using <a href="https://en.wikipedia.org/wiki/Network_Time_Protocol">NTP</a> for clock synchronization is likely to give somewhere between 100ms and 250ms.<br/>
<a href="https://www.cockroachlabs.com/blog/living-without-atomic-clocks/">https://www.cockroachlabs.com/blog/living-without-atomic-clocks/</a></p>

</blockquote>

<p>In CockroachDB, Spanner can wait on reads as opposed to waiting on writes.<br/> The idea is the same as Spanner, and if it detects that a write has occurred at a time when there is fluctuation between nodes, it will wait for a read for a period of time corresponding to the fluctuation.</p>

### Disadvantages of waiting on read in CockroachDB



<p>The biggest drawback to CockroachDB&#x27;s read wait is that it can require up to 250ms of wait time due to the low accuracy of NTP time synchronization.<br/> This is a very long latency compared to Spanner&#x27;s 4ms and can significantly impact read performance.<br/>
<br/></p>

## Tradeoffs and summary of each approach



### TrueTime API (Spanner)



<ul>

<li>

<p>Order events by real time</p>

</li>

<li>

<p>Calculate the maximum time difference between nodes and wait for writing by that amount</p>

</li>

<li>

<p>Minimize write wait time by achieving highly accurate time synchronization using an atomic clock and GPS </p>

<ul>

<li>

<p>There is usually a write wait of about 4ms.</p>

</li>

</ul>

</li>

</ul>

### Timestamp Oracle (TiDB)



<ul>

<li>

<p>Order events using real time and monotonically increasing logical timestamps </p>

<ul>

<li>

<p>First 46-bit physical timestamp</p>

</li>

<li>

<p>Second half 18-bit logical timestamp</p>

</li>

</ul>

</li>

<li>

<p>The real time part is the maximum value written by past PD leaders, so it is not an accurate value.</p>

</li>

<li>

<p>If the PD leader node crashes, the time cannot be obtained until the next leader is elected.</p>

</li>

</ul>

### TrueTimeAPI like read wait (CockroachDB)



<ul>

<li>

<p>Sequencing events by combining real time and logical clock</p>

</li>

<li>

<p>Due to time synchronization using NTP, fluctuations of 100ms to 250ms occur between nodes.</p>

</li>

<li>

<p>When reading, if there is a write to the data to be read, a wait is required during reading.</p>

</li>

</ul>

## Summary



<p>If time is handled naively in a distributed system, consistency may be broken due to time differences between nodes. This is one of the important challenges in distributed systems.<br/> Google&#x27;s Spanner solved this problem by clarifying the unreliable time range using TrueTimeAPI and waiting for observations for that period.<br/> TiDB solves the problem of monotonically increasing time and its performance with a centralized time publication using the Timestamp Oracle and a hybrid clock.<br/> CockroachDB uses a wait-on-read strategy to achieve decentralized consistency.<br/> These examples demonstrate that with proper design and implementation, it is possible to safely handle ordered events in distributed systems.<br/>
<br/></p>

<hr/>

## We are looking for friends



<p>Hacomono Co., Ltd. is looking for people to work with us.<br/> We are looking for engineers who have a deep understanding of the technology background and mechanisms, and who can identify trade-offs and implement appropriate implementations that meet business needs.<br/>
</p>

<p><a href="https://www.hacomono.co.jp/recruit/engineer">hacomono Co., Ltd.</a></p>

<p><a href="https://www.notion.so/65f1c0a6e2574d22b2842b40a8e15358">Recruitment wishlist (product team) | Notion</a></p>
