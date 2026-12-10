---
author: "bootjp（上田義明）"
pubDatetime: 2026-12-10T06:13:35+00:00
timezone: "UTC"
title: "Why Did Spanner Need Atomic Clocks, and Why Can Similar Systems Do Without Them?"
contentType: "repost"
area: "distributed-systems"
lang: "en"
draft: false
featured: false
tags: ["repost", "bootjp", "distributed systems", "Speaker Deck"]
description: "External consistency and commit wait in Spanner, with comparisons to CockroachDB and TiDB."
sourceDigest: "a373e2c621dbeb09d9d4596875f0c4d3ce3917f2bce15d9ab3f06f77d63d64e4"
---

<aside class="source-note">

- bootjp（上田義明） · [Spannerはなぜ原子時計が必要だったのか？／あるいはSpanner Cloneはなぜ不要にできたのか? / Why did Spanner need an atomic clock? Or Why could Spanner Clone not be needed?](https://speakerdeck.com/bootjp/why-did-spanner-need-an-atomic-clock-or-why-could-spanner-clone-not-be-needed) · 2024-06-07 · [PDF](/reposts/0293/original.pdf)

</aside>

## Slide 1

<figure><a href="/reposts/0293/original.pdf#page=1"><img src="/reposts/0293/slide-01.webp" alt="Slide 1" width="1440" height="810" loading="lazy" /></a></figure>

<p>Why did Cloud Spanner need an atomic clock?</p><p>Why can Spanner-like systems dispense with atomic clocks?</p><p>3rd Distributed Systems Meeting on VRChat@bootjp / Boot</p>

## Slide 2

<figure><a href="/reposts/0293/original.pdf#page=2"><img src="/reposts/0293/slide-02.webp" alt="Slide 2" width="1440" height="810" loading="lazy" /></a></figure>

<p>Table of contents</p><p>● Notes ● Self-introduction ● What is Spanner? ● External Consistency? ● What is TrueTime and TrueTimeAPI? ● What does Spanner do with its high-precision clock? ● What is Spanner-like system? ● In the case of CockroachDB ● In the case of TiDB (TiKV) ● Why Spanner-like system made the atomic clock unnecessary ● Summary</p>

## Slide 3

<figure><a href="/reposts/0293/original.pdf#page=3"><img src="/reposts/0293/slide-03.webp" alt="Slide 3" width="1440" height="810" loading="lazy" /></a></figure>

<p>Precautions</p><p>Although every effort has been made to ensure the publication is accurate, there may be errors.</p><p>If you find an error,</p><p>● For those at the VRChat venue</p><p>○ Stop the progress and ask questions ○ Please make points during the question and answer period ● Those viewing the broadcast, archives, and materials</p><p>○ Mention or DM to @bootjp ○ Report on the distributed system gathering Discord</p><p>Thank you for your cooperation in better meeting management.</p>

<ul><li><a href="https://twitter.com/bootjp.me">https://twitter.com/bootjp.me</a></li><li><a href="https://discord.com/invite/xSuxsNxcde">https://discord.com/invite/xSuxsNxcde</a></li></ul>

## Slide 4

<figure><a href="/reposts/0293/original.pdf#page=4"><img src="/reposts/0293/slide-04.webp" alt="Slide 4" width="1440" height="810" loading="lazy" /></a></figure>

<p>Self-introduction</p><p>HN: Buto</p><p>Occupation: Representative of a small business and adult student (on leave of absence)</p><p>One of the organizers of the Distributed Systems Conference.</p><p>I like Raft, KVS, and TiKV.</p><p>I&#x27;m creating a Raft-based distributed storage at work.</p><p>@bootjp @v_bootjp</p><p>Some of the products mentioned in this announcement have nothing to do with the company name.</p><p>We will be distributing ``Raft-based Redis-compatible KVS created and understood using Go&#x27;&#x27; in Technical Book 16.</p>

## Slide 5

<figure><a href="/reposts/0293/original.pdf#page=5"><img src="/reposts/0293/slide-05.webp" alt="Slide 5" width="1440" height="810" loading="lazy" /></a></figure>

<p>At first, this was the only account I had</p><p>Self-introduction</p><p>I heard you were tweeting a lot about VRChat.</p><p>At first, this was the only account I had, but when I was posting a lot of VRChat-related tweets, a researcher who was following me followed me.</p><p>HN: Buto</p><p>I was born out of sadness that a researcher who had been following me unfollowed me.</p><p>Occupation: Representative of a small business and adult student (on leave of absence)</p><p>The account on the right was created out of sadness that I was removed.</p><p>is the right account</p><p>One of the organizers of the Distributed Systems Conference.</p><p>I like Raft, KVS, and TiKV.</p><p>I&#x27;m creating a Raft-based distributed storage at work.</p><p>@bootjp @v_bootjp</p><p>Some of the products mentioned in this announcement have nothing to do with the company name.</p><p>That&#x27;s how it was born</p><p>That&#x27;s me</p><p>Check it out if you like!</p><p>We will be distributing ``Raft-based Redis-compatible KVS created and understood using Go&#x27;&#x27; in Technical Book 16.</p>

## Slide 6

<figure><a href="/reposts/0293/original.pdf#page=6"><img src="/reposts/0293/slide-06.webp" alt="Slide 6" width="1440" height="810" loading="lazy" /></a></figure>

<p>What is Spanner?</p><p>● Large-scale distributed database system developed by Google</p><p>○ Published in an OSDI paper in 2012 ○ Used as a backend for Google&#x27;s global services ● Achieves both high scalability and strong consistency</p><p>○ Horizontal scaling with sharding ○ External consistency guarantees ● High availability and fault tolerance</p><p>○ Replication management using Paxos algorithm ● TrueTimeAPI and atomic clock</p><p>○ Highly accurate timestamp generation</p>

## Slide 7

<figure><a href="/reposts/0293/original.pdf#page=7"><img src="/reposts/0293/slide-07.webp" alt="Slide 7" width="1440" height="810" loading="lazy" /></a></figure>

<p>What is Spanner?</p><p>● Large-scale distributed database system developed by Google</p><p>○ Published in an OSDI paper in 2012 ○ Used as a backend for Google&#x27;s global services ● Achieves both scalability and strong consistency</p><p>○ Horizontal scaling with sharding ○ External consistency guarantees ● High availability and fault tolerance</p><p>○ Replication management using Paxos algorithm ● TrueTimeAPI and atomic clock</p><p>○ Highly accurate timestamp generation ● Consistency with Paxos</p><p>https://cloud.google.com/spanner?hl=ja</p>

## Slide 8

<figure><a href="/reposts/0293/original.pdf#page=8"><img src="/reposts/0293/slide-08.webp" alt="Slide 8" width="1440" height="810" loading="lazy" /></a></figure>

<p>What is Spanner?</p><p>● Large-scale distributed database system developed by Google</p><p>○ Published in an OSDI paper in 2012 ○ Used as a backend for Google&#x27;s global services ● Achieves both scalability and strong consistency</p><p>○ Horizontal scaling with sharding ○ External consistency guarantees ● High availability and fault tolerance</p><p>○ Replication management using Paxos algorithm ● TrueTimeAPI and atomic clock</p><p>○ Highly accurate timestamp generation ● Consistency with Paxos</p><p>https://cloud.google.com/spanner?hl=ja</p>

## Slide 9

<figure><a href="/reposts/0293/original.pdf#page=9"><img src="/reposts/0293/slide-09.webp" alt="Slide 9" width="1440" height="810" loading="lazy" /></a></figure>

<p>What is Spanner?</p><p>● Large-scale distributed database system developed by Google</p><p>○ Published in an OSDI paper in 2012 ○ Used as a backend for Google&#x27;s global services ● Achieves both scalability and strong consistency</p><p>○ Horizontal scaling with sharding ○ External consistency guarantees ● High availability and fault tolerance</p><p>○ Replication management using Paxos algorithm ● TrueTimeAPI and atomic clock</p><p>○ Highly accurate timestamp generation ● Consistency with Paxos</p>

## Slide 10

<figure><a href="/reposts/0293/original.pdf#page=10"><img src="/reposts/0293/slide-10.webp" alt="Slide 10" width="1440" height="810" loading="lazy" /></a></figure>

<p>External Consistency?</p><p>● One of the consistency models ● Guarantees that all clients can observe the results of transactions in the same order ● “Transactions that start after a transaction ends always get a larger timestamp Source Spanner #poem -&quot; Qiita&quot; ● Among reliable timestamps</p><p>○ “Transactions that start after a certain transaction ends will always have a larger timestamp” ○ “You can read the operation results of a transaction whose timestamp is smaller than yours” ○ “You cannot observe a transaction whose timestamp is larger than yours” ●</p>

<ul><li><a href="https://qiita.com/kumagi/items/7dbb0e2a76484f6c522b">https://qiita.com/kumagi/items/7dbb0e2a76484f6c522b</a></li></ul>

## Slide 11

<figure><a href="/reposts/0293/original.pdf#page=11"><img src="/reposts/0293/slide-11.webp" alt="Slide 11" width="1440" height="810" loading="lazy" /></a></figure>

<p>External Consistency? Source: https://jepsen.io/consistency</p><p>● One of the consistency models ● Guarantees that all clients can observe the results of transactions in the same order ● “Transactions that start after a transaction ends always get a larger timestamp Source Spanner #poem -&quot; Qiita&quot; ● Among reliable timestamps</p><p>○ “Transactions that start after a certain transaction ends will always have a larger timestamp” ○ “You can read the operation results of a transaction whose timestamp is smaller than yours” ○ “You cannot observe a transaction whose timestamp is larger than yours” ●</p>

<ul><li><a href="https://qiita.com/kumagi/items/7dbb0e2a76484f6c522b">https://qiita.com/kumagi/items/7dbb0e2a76484f6c522b</a></li></ul>

## Slide 12

<figure><a href="/reposts/0293/original.pdf#page=12"><img src="/reposts/0293/slide-12.webp" alt="Slide 12" width="1440" height="810" loading="lazy" /></a></figure>

<p>External Consistency?</p><p>● Time is very difficult in distributed systems ● A certain time t1 does not necessarily refer to the same time on node A and node B.</p><p>○ This is due to the fact that the computer clock is not accurate.</p><p>■ The time is drifting... ■ A crashed node is coming back... ■ About half of it is broken and it&#x27;s working half-heartedly... ○ In the case of NTP, it deviates by about 100 to 250 ms (described later) ○ Then, why not just agree on the time?</p><p>■ No throughput ■ TimeStamp Oracle for TiDB etc. (described later)</p>

## Slide 13

<figure><a href="/reposts/0293/original.pdf#page=13"><img src="/reposts/0293/slide-13.webp" alt="Slide 13" width="1440" height="810" loading="lazy" /></a></figure>

<p>What is Spanner?</p><p>● Large-scale distributed database system developed by Google</p><p>○ Published in an OSDI paper in 2012 ○ Used as a backend for Google&#x27;s global services ● Achieves both scalability and strong consistency</p><p>○ Horizontal scaling with sharding ○ Synchronous replication across multiple data centers ○ External consistency guarantees ● High availability and fault tolerance</p><p>○ Replication management with Paxos algorithm ○ Automatic failover and data recovery ● TrueTimeAPI and atomic clock</p><p>○ Highly accurate timestamp generation</p>

## Slide 14

<figure><a href="/reposts/0293/original.pdf#page=14"><img src="/reposts/0293/slide-14.webp" alt="Slide 14" width="1440" height="810" loading="lazy" /></a></figure>

<p>What is TrueTime and TrueTimeAPI?</p><p>● TrueTime</p><p>○ Sources are atomic clock and GPS</p><p>■ The reason why two systems are used is for failure prevention. ○ There is a two-atomic clock in each data center. ○ There is a master machine and a slave daemon in each node. ● What TrueTimeAPI provides</p><p>○ Exclude nodes with time offsets that exceed the specified value ○ Know the minimum and maximum time offsets between nodes</p><p>■ Normally 10ms ○ You can find out the offset of the node that is the most delayed at the time of a transaction. ○ Knowing the maximum offset means that you only have to observe that transaction that much later!</p><p>This is &quot;Commit Wait&quot;</p><p>It is said that</p>

<ul><li><a href="https://static.googleusercontent.com/media/research.google.com/ja//archive/spanner-osdi2012.pdf#page=2.66">https://static.googleusercontent.com/media/research.google.com/ja//archive/spanner-osdi2012.pdf#page=2.66</a></li></ul>

## Slide 15

<figure><a href="/reposts/0293/original.pdf#page=15"><img src="/reposts/0293/slide-15.webp" alt="Slide 15" width="1440" height="810" loading="lazy" /></a></figure>

<p>What is TrueTime and TrueTimeAPI?</p>

<p>The diagram shows the client writing X=100, the local clocks of three nodes, and the commit wait before acknowledgment. Two horizontal lines indicate real time against which the local clock readings can be compared.</p>

## Slide 16

<figure><a href="/reposts/0293/original.pdf#page=16"><img src="/reposts/0293/slide-16.webp" alt="Slide 16" width="1440" height="810" loading="lazy" /></a></figure>

<p>What does Spanner do with its high-precision clock?</p><p>● Even when using an atomic clock, time lag occurs ● So why are we using a high-precision clock? ● For example, try setting the maximum offset between nodes to 1 hour.</p><p>○ Transaction values cannot be read until 1 hour later</p><p>■ This makes it unusable as a modern database ● High-precision clock is for performance</p><p>○ Latency of each transaction ○ Throughput of parallel transactions ● In theory, a high-precision clock is not essential</p><p>○ Know the maximum offset between nodes and wait for that amount. ○ Eliminate nodes with time differences that exceed the specified value.</p>

## Slide 17

<figure><a href="/reposts/0293/original.pdf#page=17"><img src="/reposts/0293/slide-17.webp" alt="Slide 17" width="1440" height="810" loading="lazy" /></a></figure>

<p>What is a Spanner-like system?</p><p>● In theory, a high-precision clock is not essential.</p><p>○ Know the maximum offset between nodes and wait for that amount. ○ Eliminate nodes with time differences that exceed the specified value.</p><p>That&#x27;s where Spanner-like system comes in.</p>

## Slide 18

<figure><a href="/reposts/0293/original.pdf#page=18"><img src="/reposts/0293/slide-18.webp" alt="Slide 18" width="1440" height="810" loading="lazy" /></a></figure>

<p>What is a Spanner-like system?</p><p>● A database where the source code implemented based on the Spanner paper has been made public.</p><p>○ CockroachDB ○ TiDB(TiKV) ○ YugaByteDB ● Adoption of time synchronization method that does not use an atomic clock</p><p>○ Time synchronization using NTP ○ Operation with realistic clock accuracy ● Devising algorithms that take clock errors into account</p><p>○ Transaction timestamp management ○ The latest research suggests that even NTP can achieve an error of about 1 ms.</p>

<ul><li><a href="https://www.usenix.org/system/files/conference/nsdi18/nsdi18-geng.pdf">https://www.usenix.org/system/files/conference/nsdi18/nsdi18-geng.pdf</a></li></ul>

## Slide 19

<figure><a href="/reposts/0293/original.pdf#page=19"><img src="/reposts/0293/slide-19.webp" alt="Slide 19" width="1440" height="810" loading="lazy" /></a></figure>

<p>What is a Spanner-like system?</p><p>Some open source software licenses</p><p>Some things are not!</p><p>● A database where the source code implemented based on the Spanner paper has been made public.</p><p>○ CockroachDB ○ TiDB(TiKV) ○ YugaByteDB ● Adoption of time synchronization method that does not use an atomic clock</p><p>○ Time synchronization using NTP ○ Operation with realistic clock accuracy ● Devising algorithms that take clock errors into account</p><p>○ Transaction timestamp management ○ The latest research suggests that even NTP can achieve an error of about 1 ms.</p><p>I&#x27;ll read it next time</p>

<ul><li><a href="https://www.usenix.org/system/files/conference/nsdi18/nsdi18-geng.pdf">https://www.usenix.org/system/files/conference/nsdi18/nsdi18-geng.pdf</a></li></ul>

## Slide 20

<figure><a href="/reposts/0293/original.pdf#page=20"><img src="/reposts/0293/slide-20.webp" alt="Slide 20" width="1440" height="810" loading="lazy" /></a></figure>

<p>For CockroachDB</p><p>● Uses NTP unlike Spanner</p><p>○ (More precisely, a mixture of NTP and logical clock) ○ This causes time fluctuations between nodes of about 100 to 250 ms. ● Unlike Spanner, there may be a wait during READ.</p><p>○ When there is conflicting data during a transaction spanning multiple nodes ○ commit timestamp + maximum clock offset</p><p>■ (bootjp note: I still don&#x27;t know how it detects conflicts...) ○ “If a transaction detects a timestamp value lower than the interim commit timestamp, it monitors that value while reading and overwrites the higher timestamp value while writing” Source:</p><p>■ (Are you looking at the pre-committed Timestamp before the transaction starts?) ■ https://www.cockroachlabs.com/blog/living-without-atomic-clocks/ ○ In other words, it takes 250ms in the worst case</p>

<ul><li><a href="https://www.cockroachlabs.com/glossary/distributed-db/hybrid-logical-clock-hlc-timestamps/">https://www.cockroachlabs.com/glossary/distributed-db/hybrid-logical-clock-hlc-timestamps/</a></li><li><a href="https://www.cockroachlabs.com/blog/living-without-atomic-clocks/">https://www.cockroachlabs.com/blog/living-without-atomic-clocks/</a></li></ul>

## Slide 21

<figure><a href="/reposts/0293/original.pdf#page=21"><img src="/reposts/0293/slide-21.webp" alt="Slide 21" width="1440" height="810" loading="lazy" /></a></figure>

<p>For TiDB (TiKV)</p><p>● Optimized Parcolator, which is a further optimization of the Percolator paper ● There is a component called Placement Driver (PD) ● External consistency using Timestamp Oracle</p><p>○ Agreed value by etcd (Raft) in PD</p><p>■ Consistent timestamp that only allows increment (described later)</p><p>● =&gt; There is no rewinding ○ At the time of a transaction, the PD is contacted and a Timestamp is issued. ○ Events are ordered based on this time.</p>

<ul><li><a href="https://tikv.org/deep-dive/distributed-transaction/optimized-percolator/">https://tikv.org/deep-dive/distributed-transaction/optimized-percolator/</a></li></ul>

## Slide 22

<figure><a href="/reposts/0293/original.pdf#page=22"><img src="/reposts/0293/slide-22.webp" alt="Slide 22" width="1440" height="810" loading="lazy" /></a></figure>

<p>For TiDB</p><p>● TiDB</p><p>○ Timestamp Oracle, which further optimized the Percolator paper</p><p>■ Agreed value by etcd (Raft)</p><p>https://docs.pingcap.com/tidb/stable/tso</p>

<ul><li><a href="https://docs.pingcap.com/tidb/stable/tso">https://docs.pingcap.com/tidb/stable/tso</a></li></ul>

## Slide 23

<figure><a href="/reposts/0293/original.pdf#page=23"><img src="/reposts/0293/slide-23.webp" alt="Slide 23" width="1440" height="810" loading="lazy" /></a></figure>

<p>Why Spanner-like system could eliminate the need for an atomic clock</p><p>● Atomic clocks are not essential to TrueTime in the Spanner paper.</p><p>a. Knowing the offset of the node with the longest time delay b. Waiting for (a) with Commit Wait c. Eliminating nodes whose time has been delayed by more than a specified value</p>

## Slide 24

<figure><a href="/reposts/0293/original.pdf#page=24"><img src="/reposts/0293/slide-24.webp" alt="Slide 24" width="1440" height="810" loading="lazy" /></a></figure>

<p>Why Spanner-like system could eliminate the need for an atomic clock</p><p>● Atomic clocks are not essential to TrueTime in the Spanner paper.</p><p>a. Knowing the offset of the node with the longest time delay b. Waiting for (a) with Commit Wait c. Eliminating nodes whose time has been delayed by more than a specified value</p><p>If there is a node that is too far off,</p><p>If there is a node that is too far off,</p><p>This will cause a performance problem as it will wait for that amount of time.</p><p>This will cause a performance problem as it will wait for that amount of time.</p><p>I&#x27;ll click</p><p>By matching the offset of the slowest node, consistency can be maintained without having to agree on the time each time.</p><p>Click here to find the offset of the node with the smallest timestamp and the node with the largest timestamp. Even if you write somewhere in this section, it will be an uncertain time.</p>

## Slide 25

<figure><a href="/reposts/0293/original.pdf#page=25"><img src="/reposts/0293/slide-25.webp" alt="Slide 25" width="1440" height="810" loading="lazy" /></a></figure>

<p>Summary</p><p>● Spanner cannot read the transaction for the offset of the slowest node ● CockroachDB may wait for the offset if it detects a conflict when reading ● TiDB uses Timestamp Oracle, which is an optimization of the Percolator paper.</p>

## Slide 26

<figure><a href="/reposts/0293/original.pdf#page=26"><img src="/reposts/0293/slide-26.webp" alt="Slide 26" width="1440" height="810" loading="lazy" /></a></figure>

<p>Source</p><p>● Spanner: Google’s Globally-Distributed Database</p><p>○ https://static.googleusercontent.com/media/research.google.com/ja//archive/spanner-osdi2012.pdf ● Spanner #Poem - Qiita</p><p>○ https://qiita.com/kumagi/items/7dbb0e2a76484f6c522b ● Living without atomic clocks: Where CockroachDB and Spanner diverge</p><p>○ https://www.cockroachlabs.com/blog/living-without-atomic-clocks/ ● TiKV | Optimized Percolator</p><p>○ https://tikv.org/deep-dive/distributed-transaction/optimized-percolator / ● TimeStamp Oracle (TSO) in TiDB</p><p>○ https://docs.pingcap.com/tidb/stable/tso ● Hybrid Logical Clock (HLC) Timestamp</p><p>○ https://www.cockroachlabs.com/glossary/distributed-db/hybrid-logical-cl ock-hlc-timestamps/</p>

<ul><li><a href="https://static.googleusercontent.com/media/research.google.com/ja//archive/spanner-osdi2012.pdf">https://static.googleusercontent.com/media/research.google.com/ja//archive/spanner-osdi2012.pdf</a></li><li><a href="https://qiita.com/kumagi/items/7dbb0e2a76484f6c522b">https://qiita.com/kumagi/items/7dbb0e2a76484f6c522b</a></li><li><a href="https://www.cockroachlabs.com/blog/living-without-atomic-clocks/">https://www.cockroachlabs.com/blog/living-without-atomic-clocks/</a></li><li><a href="https://tikv.org/deep-dive/distributed-transaction/optimized-percolator/">https://tikv.org/deep-dive/distributed-transaction/optimized-percolator/</a></li><li><a href="https://docs.pingcap.com/tidb/stable/tso">https://docs.pingcap.com/tidb/stable/tso</a></li><li><a href="https://www.cockroachlabs.com/glossary/distributed-db/hybrid-logical-clock-hlc-timestamps/">https://www.cockroachlabs.com/glossary/distributed-db/hybrid-logical-clock-hlc-timestamps/</a></li></ul>

## Slide 27

<figure><a href="/reposts/0293/original.pdf#page=27"><img src="/reposts/0293/slide-27.webp" alt="Slide 27" width="1440" height="810" loading="lazy" /></a></figure>

<p>Q&amp;A</p>
