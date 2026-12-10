---
author: "bootjp（上田義明）"
pubDatetime: 2026-12-10T06:13:36+00:00
timezone: "UTC"
title: "NewSQL: Scalable Architecture with Storage Disaggregation and Distributed Consensus"
contentType: "repost"
area: "distributed-systems"
lang: "en"
draft: false
featured: false
tags: ["repost", "bootjp", "distributed systems", "Speaker Deck"]
description: "A slide-by-slide account of disaggregated storage, Raft, leases and clocks in NewSQL."
sourceDigest: "53dd38eb950779f229ee6f5d6437163cad45d72a0a0cfff19f92dc37c0f93dd4"
---

<aside class="source-note">

- bootjp（上田義明） · [NewSQL_ ストレージ分離と分散合意を用いたスケーラブルアーキテクチャ](https://speakerdeck.com/hacomono/newsql-scalable-architecture-with-storage-disaggregation-and-distributed-consensus) · 2026-03-13 · [PDF](/reposts/0292/original.pdf)
- [Database Engineering Meetup #9](https://scalar.connpass.com/event/384219/) · 2026-03-12

</aside>

## Slide 1

<figure><a href="/reposts/0292/original.pdf#page=1"><img src="/reposts/0292/slide-01.webp" alt="Slide 1" width="1440" height="810" loading="lazy" /></a></figure>

<p>NewSQL: SQL Server with Storage Separation and Distributed Consensus</p><p>scalable architecture</p><p>Database Engineering Meetup #9: NewSQL</p><p>Last Update 2022.03.16</p>

## Slide 2

<figure><a href="/reposts/0292/original.pdf#page=2"><img src="/reposts/0292/slide-02.webp" alt="Slide 2" width="1440" height="810" loading="lazy" /></a></figure>

<p>Talk outline</p><p>● About this presentation/Self-introduction</p><p>● Fundamental technology ①: Separation of compute and storage</p><p>○ Examples of storage isolation architectures</p><p>○ Storage separation background</p><p>○ Evolution to “The Log Is The Database” and log-based storage</p><p>● Fundamental technology ②: Distributed consensus algorithm (Raft)</p><p>○ Roughly understand how Raft works</p><p>○ A device that overcomes scale barriers: “Multi-Raft”</p><p>○ Techniques to reduce latency: “Leader Lease” and “HLC”</p><p>● Know the “pitfalls” in operating NewSQL</p>

## Slide 3

<figure><a href="/reposts/0292/original.pdf#page=3"><img src="/reposts/0292/slide-03.webp" alt="Slide 3" width="1440" height="810" loading="lazy" /></a></figure>

<p>About this talk</p><p>Target</p><p>● People who are interested in distributed systems, NewSQL&#x27;s internal architecture, and operations.</p><p>The desired state when this presentation is over</p><p>● Understand the background of why compute and storage are separated</p><p>● Roughly understand the mechanism of Raft used by NewSQL</p><p>○ Why is Raft necessary/What does Raft do for you?</p><p>○ Sort out what Raft is good at and what it is bad at</p><p>● Learn about the optimizations performed by NewSQL</p><p>● Know the “pitfalls” in operating NewSQL</p>

## Slide 4

<figure><a href="/reposts/0292/original.pdf#page=4"><img src="/reposts/0292/slide-04.webp" alt="Slide 4" width="1440" height="810" loading="lazy" /></a></figure>

<p>Self-introduction</p><p>Career (abbreviated)</p><p>○ 2018-2021: Supership Co., Ltd. Development/operation of mass distribution system for smartphones Search/search-linked advertising development/operation</p><p>○ 2021-2023: Consultation desk for replacement distributed systems of Plaid Mass Distribution System Co., Ltd.</p><p>SNS: @bootjp Yoshiaki UEDA</p><p>○ 2023-2024: Research/development of distributed storage using btj.systems LLC Raft</p><p>Hacomno Co., Ltd. Principal Engineer (Distributed System)</p><p>○ 2024~Present: Hacomono Co., Ltd. Principal Engineer (Distributed Systems) Design/Develop internal common platform at Infrastructure Headquarters</p>

## Slide 5

<figure><a href="/reposts/0292/original.pdf#page=5"><img src="/reposts/0292/slide-05.webp" alt="Slide 5" width="1440" height="810" loading="lazy" /></a></figure>

<p>Self-introduction</p><p>Career (abbreviated)</p><p>○ 2018-2021: Supership Co., Ltd. Development/operation of mass distribution system for smartphones Search/search-linked advertising development/operation</p><p>○ 2021-2023: Consultation desk for replacement distributed systems of Plaid Mass Distribution System Co., Ltd.</p><p>@bootjp Yoshiaki UEDA</p><p>○ 2023-2024: Research/development of distributed storage using btj.systems LLC Raft</p><p>Hacomno Co., Ltd. Principal Engineer (Distributed System)</p><p>○ 2024~Present: Hacomono Co., Ltd. Principal Engineer (Distributed Systems) Design/Develop internal common platform at Infrastructure Headquarters</p>

## Slide 6

<figure><a href="/reposts/0292/original.pdf#page=6"><img src="/reposts/0292/slide-06.webp" alt="Slide 6" width="1440" height="810" loading="lazy" /></a></figure>

<p>Self-introduction</p><p>@bootjp Yoshiaki UEDA</p><p>Hacomno Co., Ltd. Principal Engineer (Distributed System)</p>

## Slide 7

<figure><a href="/reposts/0292/original.pdf#page=7"><img src="/reposts/0292/slide-07.webp" alt="Slide 7" width="1440" height="810" loading="lazy" /></a></figure>

<p>Taking the wellness industry to a new dimension.</p><p>Digitize all procedures at wellness facilities</p><p>Membership management, reservations, transfers, cancellations, payments, billing management, sales management, credit management, entry/exit, EC, POS, personal authentication camera, QR leader,</p><p>public exercise facilities</p><p>sports team</p><p>exercise school</p><p>fitness club</p><p>・Comprehensive fitness club</p><p>・Outdoor playground</p><p>・Swimming school</p><p>・J League (soccer)</p><p>・Yoga/Pilates</p><p>・Indoor playground</p><p>・Dance/ballet school</p><p>・B League (Basketball)</p><p>・Personal gym</p><p>・Gymnasium</p><p>・Baseball team ・Soccer team</p><p>・Golf school</p><p>・Swimming pool</p><p>・Tennis school</p><p>・24 hour gym</p><p>etc</p><p>・School</p><p>・Culture school</p><p>・Leisure facilities</p><p>・Karate/gymnastics school</p><p>・Soccer school</p>

## Slide 8

<figure><a href="/reposts/0292/original.pdf#page=8"><img src="/reposts/0292/slide-08.webp" alt="Slide 8" width="1440" height="810" loading="lazy" /></a></figure>

<p>Implemented in 10,000 stores and facilities</p><p>Yoga/Pilates Personal Gym 24 Hour Gym Comprehensive Sports Club</p><p>sauna/esthetics</p><p>Athletic school professional sports (soccer/basketball) Public sports/school facility golf</p><p>coworking</p>

## Slide 9

<figure><a href="/reposts/0292/original.pdf#page=9"><img src="/reposts/0292/slide-09.webp" alt="Slide 9" width="1440" height="810" loading="lazy" /></a></figure>

<p>Fundamental technology ①: Separation of compute and storage</p><p>What is compute and storage?</p><p>●Query parsing ●Optimizer ●Filtering, joins, aggregation ●Stateless</p><p>●Persistence and storage of data ●Filtering processing ●Reproduction of data tables by applying WAL ●Scale according to load</p>

## Slide 10

<figure><a href="/reposts/0292/original.pdf#page=10"><img src="/reposts/0292/slide-10.webp" alt="Slide 10" width="1440" height="810" loading="lazy" /></a></figure>

<p>Fundamental technology ①: Separation of compute and storage</p><p>Amazon Aurora https://docs.aws.amazon.com/ja_jp/A mazonRDS/latest/AuroraUserGuide/A</p><p>urora.Overview.html</p><p>Storage isolation architecture example</p>

## Slide 11

<figure><a href="/reposts/0292/original.pdf#page=11"><img src="/reposts/0292/slide-11.webp" alt="Slide 11" width="1440" height="810" loading="lazy" /></a></figure>

<p>Fundamental technology ①: Separation of compute and storage</p><p>TiDB https://docs.pingcap.com/ja/tidb/stable</p><p>/tidb-architecture/</p><p>Storage isolation architecture example</p>

## Slide 12

<figure><a href="/reposts/0292/original.pdf#page=12"><img src="/reposts/0292/slide-12.webp" alt="Slide 12" width="1440" height="810" loading="lazy" /></a></figure>

<p>Fundamental technology ①: Separation of compute and storage</p><p>Cloud Spanner https://cloud.google.com/spanner</p><p>Storage isolation architecture example</p>

## Slide 13

<figure><a href="/reposts/0292/original.pdf#page=13"><img src="/reposts/0292/slide-13.webp" alt="Slide 13" width="1440" height="810" loading="lazy" /></a></figure>

<p>Fundamental technology ①: Separation of compute and storage</p><p>So why would you want to separate compute and storage?</p><p>● Reducing the load when adding nodes and speeding up node additions</p><p>● Fine-grained scaling management</p><p>● Separation of different life cycles</p>

## Slide 14

<figure><a href="/reposts/0292/original.pdf#page=14"><img src="/reposts/0292/slide-14.webp" alt="Slide 14" width="1440" height="810" loading="lazy" /></a></figure>

<p>Fundamental technology ①: Separation of compute and storage</p><p>Separation motivation:</p><p>Reducing the load when adding nodes and speeding up node addition (1/3)</p><p>● Traditional architecture dilemma</p><p>○ When adding and scaling up nodes, it was necessary to copy existing data ○ The ideal is to &quot;scale when the load increases&quot; ○ However, if you try to add nodes during peak periods of high load, the huge data transfer will further increase the load on the primary node and network, causing a secondary disaster.</p>

## Slide 15

<figure><a href="/reposts/0292/original.pdf#page=15"><img src="/reposts/0292/slide-15.webp" alt="Slide 15" width="1440" height="810" loading="lazy" /></a></figure>

<p>Fundamental technology ①: Separation of compute and storage</p><p>Motivation for separation: reduced load when adding nodes and faster node additions</p><p>(1/3)</p><p>● Traditional compromises and waste</p><p>○ To avoid load spikes, it was necessary to “pre-scale” well in advance of increasing traffic, resulting in wasted costs.</p>

## Slide 16

<figure><a href="/reposts/0292/original.pdf#page=16"><img src="/reposts/0292/slide-16.webp" alt="Slide 16" width="1440" height="810" loading="lazy" /></a></figure>

<p>Fundamental technology ①: Separation of compute and storage</p><p>Separation motivation:</p><p>Fine-grained scaling management (2/3)</p><p>● Make compute nodes stateless.</p><p>By adding it when you need it and not needing it.</p><p>You can reduce it if</p><p>● Aurora Serverless and Neon are Scale</p><p>Set a compute node called to Zero to 0</p><p>can be</p>

## Slide 17

<figure><a href="/reposts/0292/original.pdf#page=17"><img src="/reposts/0292/slide-17.webp" alt="Slide 17" width="1440" height="810" loading="lazy" /></a></figure>

<p>Fundamental technology ①: Separation of compute and storage</p><p>Separation motivation:</p><p>Separation of different life cycles (3/3)</p><p>● Compute layer is application load</p><p>There is a need for fluid scaling depending on</p><p>Ru</p><p>● Storage layer should be preserved, except for deletion.</p><p>Data volume never decreases</p><p>● In order to optimize this asymmetry,</p><p>separate compute and storage</p><p>I want to scale</p>

## Slide 18

<figure><a href="/reposts/0292/original.pdf#page=18"><img src="/reposts/0292/slide-18.webp" alt="Slide 18" width="1440" height="810" loading="lazy" /></a></figure>

<p>Fundamental technology ①: Separation of compute and storage</p><p>“The Log Is The Database” and the evolution to log-adaptive storage</p><p>● Common knowledge of conventional databases</p><p>○ The data page is the main body of the database</p><p>○ WAL was only used to recover the main unit in the event of a crash.</p>

## Slide 19

<figure><a href="/reposts/0292/original.pdf#page=19"><img src="/reposts/0292/slide-19.webp" alt="Slide 19" width="1440" height="810" loading="lazy" /></a></figure>

<p>Fundamental technology ①: Separation of compute and storage</p><p>Paradigm shift: “The Log Is The Database”</p><p>● Common knowledge of The Log Is The Database</p><p>○ “The log is the main body of the database”</p><p>○ Data pages are simply cached files created from logs to speed up loading.</p><p>It is nothing more than a &quot;materialized view&quot; or &quot;materialized view.&quot;</p><p>○ Amazon was the first commercial database to realize separation based on this idea.</p><p>Aurora</p>

## Slide 20

<figure><a href="/reposts/0292/original.pdf#page=20"><img src="/reposts/0292/slide-20.webp" alt="Slide 20" width="1440" height="810" loading="lazy" /></a></figure>

<p>Fundamental technology ①: Separation of compute and storage</p><p>Limitations of Traditional Architecture: Network Bandwidth Wall</p><p>● With conventional mechanisms (such as MySQL on EBS), even when updating a few bytes of data, all of the following</p><p>everything needed to be written to storage.</p><p>○ WAL writing</p><p>○ Update the entire data page</p><p>○ Write to double-write buffer</p><p>● In a compute/storage separation environment, the data page itself is</p><p>The method of flashing over a network consumes excessive network I/O bandwidth and can cause serious</p><p>It becomes a runec.</p>

## Slide 21

<figure><a href="/reposts/0292/original.pdf#page=21"><img src="/reposts/0292/slide-21.webp" alt="Slide 21" width="1440" height="810" loading="lazy" /></a></figure>

<p>Fundamental technology ①: Separation of compute and storage</p><p>Evolution to log-based storage and “computation offload”</p><p>● Dramatic reduction in I/O through log transfer only</p><p>○ Only update history “WAL” is sent from the compute node to the storage node.</p><p>send</p><p>○ A change of 10 bytes requires approximately 10 bytes of communication, reducing the amount of network transfer.</p><p>can be minimized</p><p>● Asynchronous materialization (Pushdown) on storage nodes</p><p>○ Based on the received WAL, the storage node itself uses CPU/memory to asynchronously</p><p>Rebuild (materialize) data pages.</p><p>○ Offloads data page construction processing to the storage layer to reduce load on the primary node.</p><p>unloading</p>

## Slide 22

<figure><a href="/reposts/0292/original.pdf#page=22"><img src="/reposts/0292/slide-22.webp" alt="Slide 22" width="1440" height="810" loading="lazy" /></a></figure>

<p>Fundamental technology ①: Separation of compute and storage</p><p>Operational benefits of log adaptive architecture</p><p>● Fast crash recovery</p><p>○ Traditional DB: When a Compute node dies and restarts, it generates a large amount of WAL on startup.</p><p>It took a long time to load and apply (replay) the files on your own.</p><p>○ Log-based DB: The storage node creates “always the latest data page” behind the scenes.</p><p>As a result, the Compute node resumes accepting requests as soon as it boots up.</p><p>I can.</p><p>● Elimination of I/O spikes</p><p>○ In principle, sudden load delays due to checkpoint processing do not occur.</p>

## Slide 23

<figure><a href="/reposts/0292/original.pdf#page=23"><img src="/reposts/0292/slide-23.webp" alt="Slide 23" width="1440" height="810" loading="lazy" /></a></figure>

<p>Fundamental technology ①: Separation of compute and storage</p><p>Compute and storage separation summary</p><p>● In the conventional system, the primary node was responsible for the load when adding nodes.</p><p>○ Separation allows nodes to be added without affecting the primary</p><p>● Separated to dynamically allocate necessary resources as needed.</p><p>○ Now you can allocate as many computes as you need</p><p>● By separating, it is now possible to not allocate compute at all.</p><p>● Log adaptive storage reduces IO, separates processing, and speeds up recovery.</p>

## Slide 24

<figure><a href="/reposts/0292/original.pdf#page=24"><img src="/reposts/0292/slide-24.webp" alt="Slide 24" width="1440" height="810" loading="lazy" /></a></figure>

<p>Fundamental technology ②: Raft</p><p>Distributed consensus algorithm?</p><p>● Guarantees that the values once agreed upon by the cluster will not be changed.</p><p>● Paxos and Raft are popular in NewSQL.</p><p>● What Paxos is used for</p><p>○ Spanner, Neon ● Things that use Raft</p><p>○ TiDB(TiKV), etcd, CockroachDB, YugabyteDB, Oracle Database ● Today I will explain Raft.</p><p>https://raft.github.io/</p>

## Slide 25

<figure><a href="/reposts/0292/original.pdf#page=25"><img src="/reposts/0292/slide-25.webp" alt="Slide 25" width="1440" height="810" loading="lazy" /></a></figure>

<p>Fundamental technology ②: Raft &gt; Why is Raft necessary? &gt; Is Two Phase Commit no good?</p><p>Source: Let me talk about distributed systems https://www.docswell.com/s /kumagi/ZXYYLN-let-me-talk -about-distributed-system Materials from August 2017 Materials from August 2017</p>

<p>The quoted slide calls two-phase commit a “pyramid” among distributed protocols because its origins are old and there are many variants for handling failures. In phase one the coordinator sends prepare and receives both votes. In phase two it sends commit and collects the replies.</p>

<ul><li><a href="https://www.docswell.com/s/kumagi/ZXYYLN-let-me-talk-about-distributed-system">https://www.docswell.com/s/kumagi/ZXYYLN-let-me-talk-about-distributed-system</a></li></ul>

## Slide 26

<figure><a href="/reposts/0292/original.pdf#page=26"><img src="/reposts/0292/slide-26.webp" alt="Slide 26" width="1440" height="810" loading="lazy" /></a></figure>

<p>Fundamental technology ②: Raft &gt; Why is Raft necessary? &gt; Is Two Phase Commit no good?</p><p>Source: Let me talk about distributed systems https://www.docswell.com/s /kumagi/ZXYYLN-let-me-talk -about-distributed-system Materials for August 2017</p>

<p>Both workers have replied OK to prepare, but the coordinator crashes before sending commit.</p>

<ul><li><a href="https://www.docswell.com/s/kumagi/ZXYYLN-let-me-talk-about-distributed-system">https://www.docswell.com/s/kumagi/ZXYYLN-let-me-talk-about-distributed-system</a></li></ul>

## Slide 27

<figure><a href="/reposts/0292/original.pdf#page=27"><img src="/reposts/0292/slide-27.webp" alt="Slide 27" width="1440" height="810" loading="lazy" /></a></figure>

<p>Fundamental technology ②: Raft &gt; Why is Raft necessary? &gt; Is Two Phase Commit no good?</p><p>Source: Let me talk about distributed systems https://www.docswell.com/s /kumagi/ZXYYLN-let-me-talk -about-distributed-system Materials for August 2017</p>

<p>The recovery leader checks whether any worker has committed. In the case shown, none has, so it requests abort and rollback.</p>

<ul><li><a href="https://www.docswell.com/s/kumagi/ZXYYLN-let-me-talk-about-distributed-system">https://www.docswell.com/s/kumagi/ZXYYLN-let-me-talk-about-distributed-system</a></li></ul>

## Slide 28

<figure><a href="/reposts/0292/original.pdf#page=28"><img src="/reposts/0292/slide-28.webp" alt="Slide 28" width="1440" height="810" loading="lazy" /></a></figure>

<p>Fundamental technology ②: Raft &gt; Why is Raft necessary? &gt; Is Two Phase Commit no good?</p><p>Source: Let me talk about distributed systems https://www.docswell.com/s /kumagi/ZXYYLN-let-me-talk -about-distributed-system Materials for August 2017</p>

<p>Counterexample: the original coordinator, presumed dead, sends commit while the recovery leader sends abort. One worker commits and the other aborts.</p>

<ul><li><a href="https://www.docswell.com/s/kumagi/ZXYYLN-let-me-talk-about-distributed-system">https://www.docswell.com/s/kumagi/ZXYYLN-let-me-talk-about-distributed-system</a></li></ul>

## Slide 29

<figure><a href="/reposts/0292/original.pdf#page=29"><img src="/reposts/0292/slide-29.webp" alt="Slide 29" width="1440" height="810" loading="lazy" /></a></figure>

<p>Fundamental technology ②: Raft &gt; Why is Raft necessary? &gt; Jepsen Test</p><p>Jepsen Test</p><p>● Open source testing framework</p><p>● Verify the consistency and reliability of distributed systems</p><p>● Intentionally cause failures and verify consistency and fault tolerance during failures</p><p>● Verification details</p><p>○ Network partition</p><p>■ Intentionally partition the network and check the behavior when partitioned ○ Crash</p><p>■ Intentionally crashing a node or process ■ Checking for inconsistencies during a crash or recovery from a crash ○ Clock skew</p><p>■ Intentionally shifting the time ■ Identifying systems that depend on the correct time on nodes ○ Corrupted file systems</p>

## Slide 30

<figure><a href="/reposts/0292/original.pdf#page=30"><img src="/reposts/0292/slide-30.webp" alt="Slide 30" width="1440" height="810" loading="lazy" /></a></figure>

<p>Fundamental technology ②: Raft &gt; Why is Raft necessary? &gt; Jepsen Test</p><p>Jepsen Test</p><p>● Open source testing framework</p><p>● Verify the consistency and reliability of distributed systems</p><p>● Intentionally cause failures and verify consistency and fault tolerance during failures</p><p>● Verification details</p><p>○ Network partition</p><p>I won&#x27;t go into too much detail today, but if you&#x27;re interested, check out my article on ``Challenges and Solutions for Consistent Time Handling in Distributed Systems.&#x27;&#x27;</p><p>■ Intentionally partition the network and check the behavior when partitioned ○ Crash</p><p>■ Intentionally crashing a node or process ■ Checking for inconsistencies during a crash or recovery from a crash ○ Clock skew</p><p>■ Intentionally shifting the time ■ Identifying systems that depend on the correct time on nodes ○ Corrupted file systems</p>

## Slide 31

<figure><a href="/reposts/0292/original.pdf#page=31"><img src="/reposts/0292/slide-31.webp" alt="Slide 31" width="1440" height="810" loading="lazy" /></a></figure>

<p>Fundamental technology ②: Raft &gt; Why is Raft necessary? &gt; DBs destroyed by Jepsen Test</p><p>Source: The story of a truly terrifying distributed system https://www.docswell.com/s /kumagi/K24LXG-dreadful-di distributed-systems October 2017 Documents at the time October 2017 Documents at the time</p>

<p>In this historical test, the firewall partition was removed before querying Redis. Of 2,000 writes, 1,998 returned success but only 872 records remained. The quoted slide reports about 56% loss.</p>

<ul><li><a href="https://www.docswell.com/s/kumagi/K24LXG-dreadful-distributed-systems">https://www.docswell.com/s/kumagi/K24LXG-dreadful-distributed-systems</a></li></ul>

## Slide 32

<figure><a href="/reposts/0292/original.pdf#page=32"><img src="/reposts/0292/slide-32.webp" alt="Slide 32" width="1440" height="810" loading="lazy" /></a></figure>

<p>Fundamental technology ②: Raft &gt; What does Raft do?</p><p>Raft provides the following features:</p><p>● Cluster failover</p><p>● Data synchronization</p><p>● Maintaining consistency and tolerance to fragmentation</p>

## Slide 33

<figure><a href="/reposts/0292/original.pdf#page=33"><img src="/reposts/0292/slide-33.webp" alt="Slide 33" width="1440" height="810" loading="lazy" /></a></figure>

<p>Fundamental technology ②: Raft &gt; What does Raft do?</p><p>Cluster failover</p><p>● The cluster automatically recovers even if a node crashes.</p><p>● Automatically recovers from a certain range of failures.</p>

## Slide 34

<figure><a href="/reposts/0292/original.pdf#page=34"><img src="/reposts/0292/slide-34.webp" alt="Slide 34" width="1440" height="810" loading="lazy" /></a></figure>

<p>Fundamental technology ②: Raft &gt; What does Raft do?</p><p>Data synchronization</p><p>● In Raft, it is called log replication.</p><p>○ Log?</p><p>■ Instructions to StateMachine are called logs.</p><p>■ Similar to the DB operation commands that appeared in log-applicable storage.</p><p>● Writing, updating, deleting, etc.</p>

## Slide 35

<figure><a href="/reposts/0292/original.pdf#page=35"><img src="/reposts/0292/slide-35.webp" alt="Slide 35" width="1440" height="810" loading="lazy" /></a></figure>

<p>Fundamental technology ②: Raft &gt; What does Raft do?</p><p>Maintaining consistency and resisting fragmentation</p><p>● Consistency is maintained by adopting a model that always goes through the leader.</p><p>● Even when the network is partitioned, the side with the majority of nodes will move.</p><p>○ Instructions sent to the divided minority side will result in an error.</p>

## Slide 36

<figure><a href="/reposts/0292/original.pdf#page=36"><img src="/reposts/0292/slide-36.webp" alt="Slide 36" width="1440" height="810" loading="lazy" /></a></figure>

<p>Fundamental technology ②: Raft &gt; What does Raft do?</p>

<p>The left panel shows transitions between follower, candidate and leader. The center follows set x=10 through AppendEntries, acknowledgments and commit. The right panel lists election, log replication and leader completeness.</p>

## Slide 37

<figure><a href="/reposts/0292/original.pdf#page=37"><img src="/reposts/0292/slide-37.webp" alt="Slide 37" width="1440" height="810" loading="lazy" /></a></figure>

<p>Fundamental technology ②: Raft &gt; How Raft works &gt; Terminology</p><p>Node role</p><p>● Leader</p><p>○ Node that receives requests from clients ○ Node that sends instructions to followers ● Follower</p><p>○ Node that receives instructions from the leader ○ Mainly exists for availability and redundancy ● Candidate</p><p>○ Leader candidate ○ Transition if heartbeat from leader is not received</p>

## Slide 38

<figure><a href="/reposts/0292/original.pdf#page=38"><img src="/reposts/0292/slide-38.webp" alt="Slide 38" width="1440" height="810" loading="lazy" /></a></figure>

<p>Fundamental technology ②: Raft &gt; How Raft works &gt; Terminology</p><p>● Term</p><p>○ Logical clock, monotonically increasing number, increases as candidates appear ● log index</p><p>○ A number indicating a monotonically increasing log index ○ A unique log can be indicated by term + log index ● Commit index</p><p>○ Shows how far the log index is committed</p><p>■ Commit requires saving to a majority of nodes</p>

## Slide 39

<figure><a href="/reposts/0292/original.pdf#page=39"><img src="/reposts/0292/slide-39.webp" alt="Slide 39" width="1440" height="810" loading="lazy" /></a></figure>

<p>Fundamental technology ②: Raft &gt; Raft mechanism &gt; Leader selection</p><p>● Only one leader is always elected.</p><p>○ There can never be more than 2 ○ There may be no one ■ Until the leader crashes and a new leader is elected ■ Vote split</p>

## Slide 40

<figure><a href="/reposts/0292/original.pdf#page=40"><img src="/reposts/0292/slide-40.webp" alt="Slide 40" width="1440" height="810" loading="lazy" /></a></figure>

<p>Fundamental technology ②: Raft &gt; Raft mechanism &gt; Leader selection</p><p>Selection process (animation on the next slide)</p><p>● Election timeout</p><p>○ Activates if heartbeat does not arrive within the specified time ● Candidate candidacy</p><p>○ Increase your term by one, vote for yourself, and ask other nodes to vote ● Voting</p><p>○ Other nodes vote if:</p><p>■ You have not voted in that term. ■ The candidate&#x27;s term is greater than or equal to yours. ■ The candidate&#x27;s log index is the same as or newer than yours.</p>

## Slide 41

<figure><a href="/reposts/0292/original.pdf#page=41"><img src="/reposts/0292/slide-41.webp" alt="Slide 41" width="1440" height="810" loading="lazy" /></a></figure>

<p>Fundamental technology ②: Raft &gt; Raft mechanism &gt; Leader selection</p><p>Source: Raft - The Secret Lives of Data https://thesecret livesofdata.com/r aft/</p>

<ul><li><a href="https://docs.google.com/file/d/1Eu8rRDMxl3LQy6KM6MRuJrvhobe3AF9c/preview">https://docs.google.com/file/d/1Eu8rRDMxl3LQy6KM6MRuJrvhobe3AF9c/preview</a></li><li><a href="https://thesecretlivesofdata.com/raft/">https://thesecretlivesofdata.com/raft/</a></li></ul>

## Slide 42

<figure><a href="/reposts/0292/original.pdf#page=42"><img src="/reposts/0292/slide-42.webp" alt="Slide 42" width="1440" height="810" loading="lazy" /></a></figure>

<p>Fundamental technology ②: Raft &gt; How Raft works &gt; Log replication</p><p>Source: Raft - The Secret Lives of Data https://thesecret livesofdata.com/r aft/</p>

<ul><li><a href="https://docs.google.com/file/d/1XbJWAKTabMQJqrPPWn6LNi1IYA6omfGh/preview">https://docs.google.com/file/d/1XbJWAKTabMQJqrPPWn6LNi1IYA6omfGh/preview</a></li><li><a href="https://thesecretlivesofdata.com/raft/">https://thesecretlivesofdata.com/raft/</a></li></ul>

## Slide 43

<figure><a href="/reposts/0292/original.pdf#page=43"><img src="/reposts/0292/slide-43.webp" alt="Slide 43" width="1440" height="810" loading="lazy" /></a></figure>

<p>Fundamental technology ②: Raft &gt; Raft&#x27;s strengths and weaknesses</p><p>good at</p><p>● Maintaining strong consistency (strong consistency)</p><p>● Safety against node crashes and recovery after crashes</p><p>● Normal operation in a network partitioned environment</p>

## Slide 44

<figure><a href="/reposts/0292/original.pdf#page=44"><img src="/reposts/0292/slide-44.webp" alt="Slide 44" width="1440" height="810" loading="lazy" /></a></figure>

<p>Fundamental technology ②: Raft &gt; Raft&#x27;s strengths and weaknesses</p><p>Not good at</p><p>● Processing with low latency</p><p>○ Not good at latency in milliseconds ○ Communication overhead for forming majority node consensus is large ● Scalability/throughput</p><p>○ Upper limit that the leader node can process = upper limit of throughput ● Reduced availability in case of leader failure</p><p>○ There will be a period of time when data cannot be read or written until a new leader is elected.</p>

## Slide 45

<figure><a href="/reposts/0292/original.pdf#page=45"><img src="/reposts/0292/slide-45.webp" alt="Slide 45" width="1440" height="810" loading="lazy" /></a></figure>

<p>A device that overcomes scale barriers: “Multi-Raft”</p><p>Single Raft Limits</p><p>● The amount of data that the leader can store cannot be exceeded.</p><p>● Throughput that can be processed by the leader = limit value that can be processed by the entire leader</p><p>Segmentation of data and distributed placement of leaders</p><p>● Divide data into logical partitions of fixed size.</p><p>● Configure each data range into an independent Raft group</p><p>● Adding a node rebalances the data range to achieve scale out.</p><p>● Performance will decrease if you scan a large range because the data is divided.</p>

## Slide 46

<figure><a href="/reposts/0292/original.pdf#page=46"><img src="/reposts/0292/slide-46.webp" alt="Slide 46" width="1440" height="810" loading="lazy" /></a></figure>

<p>A device that overcomes scale barriers: “Multi-Raft”</p><p>Single Raft Group Limits</p><p>● As data volume and traffic increase, communication and I/O will be concentrated on a single Leader node.</p><p>Segmentation of data and distributed placement of leaders</p><p>● Divide data into logical partitions of fixed size.</p><p>○ Region, Split… ● Each Region constitutes an independent Raft group, and each Leader has access to all storage</p><p>evenly distributed on nodes</p><p>● When adding a storage node, the region is rebalanced to achieve scale-out.</p><p>Ru.</p><p>● Performance will decrease if you scan a large range because the data is divided.</p>

## Slide 47

<figure><a href="/reposts/0292/original.pdf#page=47"><img src="/reposts/0292/slide-47.webp" alt="Slide 47" width="1440" height="810" loading="lazy" /></a></figure>

<p>Ideas to reduce latency: “Leader Lease” and “HLC”</p><p>Load optimization with Leader Lease</p><p>● In Raft, you need to check whether you are the leader every time you make a Read request.</p><p>● Grant “lease rights” to the leader node for a certain period of time, and access local data during the period.</p><p>Returns read results that are guaranteed to be consistent with only access</p>

## Slide 48

<figure><a href="/reposts/0292/original.pdf#page=48"><img src="/reposts/0292/slide-48.webp" alt="Slide 48" width="1440" height="810" loading="lazy" /></a></figure>

<p>Hacks to reduce latency: “Leader Lease” and “HLC”</p><p>Hybrid Logical Clocks (HLC)</p><p>● Monotonically increasing values are very important in managing the order of instructions.</p><p>● In TiDB PD, only this physical timestamp is agreed upon, and the logical clock is used for memory operations.</p><p>This avoids distributed consensus and reduces latency.</p>

<p>The example divides a TSO into 46 high bits of physical time and 18 low bits of logical counter. The physical part counts milliseconds since the Unix epoch; the logical part distinguishes timestamps within one millisecond.</p>

## Slide 49

<figure><a href="/reposts/0292/original.pdf#page=49"><img src="/reposts/0292/slide-49.webp" alt="Slide 49" width="1440" height="810" loading="lazy" /></a></figure>

<p>Pitfalls to be aware of when operating</p><p>Hotspots with sequential writes</p><p>● In traditional DBs, Auto is used to prevent B-Tree index fragmentation.</p><p>Increment ID was a common method</p><p>● In a distributed architecture, nodes with a specific range that have the latest ID range</p><p>Writes become concentrated, reducing overall system throughput.</p><p>Countermeasure: Optimize schema design and use dedicated functions</p><p>● Adoption of UUID</p><p>● For TiDB, set SHARD_ROW_ID_BITS</p>

## Slide 50

<figure><a href="/reposts/0292/original.pdf#page=50"><img src="/reposts/0292/slide-50.webp" alt="Slide 50" width="1440" height="810" loading="lazy" /></a></figure>

<p>Pitfalls to be aware of when operating</p><p>Increased latency</p><p>● Increased network IO latency due to storage separation</p><p>● Increased latency due to distributed agreement</p><p>● Depending on the situation, there may be an increase of several tens of ms to several hundred ms.</p><p>Measures:</p><p>● Measure the latency of the current system</p><p>● Calculate the latency when creating a cluster of the same size with NewSQL and flowing traffic.</p><p>measurement</p><p>● Check if there are any problems by adding sleep etc. in the actual application and delaying it.</p>

## Slide 51

<figure><a href="/reposts/0292/original.pdf#page=51"><img src="/reposts/0292/slide-51.webp" alt="Slide 51" width="1440" height="810" loading="lazy" /></a></figure>

<p>Summary</p><p>Scalable architecture using NewSQL storage separation and distributed consensus</p><p>● Separation of compute and storage</p><p>○ Achieve independent and flexible scaling (resource allocation) according to differences in load and life cycle ● Evolution to log-based storage</p><p>○ Minimize network I/O to achieve faster recovery, simpler architecture, and improved scalability ● Distributed consensus using Raft/Optimization of Raft</p><p>○ Strong consistency, data replication, failure recovery, partition tolerance ○ On the other hand, latency increases ● Operational considerations unique to NewSQL</p><p>○ Traditional sequential ID creates hot spots ○ Increased latency due to storage separation and distributed consensus</p>

## Slide 52

<figure><a href="/reposts/0292/original.pdf#page=52"><img src="/reposts/0292/slide-52.webp" alt="Slide 52" width="1440" height="810" loading="lazy" /></a></figure>

<p>Source</p><p>● Amazon Aurora DB cluster</p><p>○ https://docs.aws.amazon.com/ja_jp/AmazonRDS/latest/AuroraUserGuide/Aurora.Overview.html ● TiDB Architecture</p><p>○ https://docs.pingcap.com/ja/tidb/stable/tidb-architecture/ ● Spanner: Always-on, virtually unlimited scale database</p><p>○ https://cloud.google.com/spanner ● Thorough introduction to NewSQL</p><p>○ https://www.kodansha.co.jp/book/products/0000422073 ○ Log-adaptive storage ● Amazon Aurora: Design considerations for high throughput cloud-native relational databases</p><p>○ https://www.amazon.science/publications/amazon-aurora-design-considerations-for-high-throughput-cloud-nativ e-relational-databases ● Let me talk about distributed systems</p><p>○ https://www.docswell.com/s/kumagi/ZXYYLN-let-me-talk-about-distributed-system ● The Secret Lives of Data - Raft Understandable Distributed Consensus</p><p>○ https://thesecretlivesofdata.com/raft/ ● TiDB timestamp Oracle (TSO)</p><p>○ https://docs.pingcap.com/ja/tidb/stable/tso/ ● SHARD_ROW_ID_BITS | TiDB Docs</p><p>○ https://docs.pingcap.com/ja/tidb/stable/shard-row-id-bits/</p>

<ul><li><a href="https://docs.pingcap.com/ja/tidb/stable/tidb-architecture/">https://docs.pingcap.com/ja/tidb/stable/tidb-architecture/</a></li><li><a href="https://www.amazon.science/publications/amazon-aurora-design-considerations-for-high-throughput-cloud-native-relational-databases">https://www.amazon.science/publications/amazon-aurora-design-considerations-for-high-throughput-cloud-native-relational-databases</a></li></ul>

## Slide 53

<figure><a href="/reposts/0292/original.pdf#page=53"><img src="/reposts/0292/slide-53.webp" alt="Slide 53" width="1440" height="810" loading="lazy" /></a></figure>

<p>Thank you for your attention.</p>
