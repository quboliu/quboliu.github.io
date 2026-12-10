---
author: "bootjp（上田義明）"
pubDatetime: 2026-12-10T06:13:33+00:00
timezone: "UTC"
title: "How Cloud-Native Databases Overcame Their Constraints: Scalable Architecture Design Principles Through Their Evolution"
contentType: "repost"
area: "distributed-systems"
lang: "en"
draft: false
featured: false
tags: ["repost", "bootjp", "distributed systems", "Speaker Deck"]
description: "The DB Tech Showcase 2026 revision on sharding, storage, consensus and global ordering."
sourceDigest: "9e30c03749e83995c356becd5ea69b2abe513aa9d017584743a36b834a2be425"
---

<aside class="source-note">

- bootjp（上田義明） · [クラウドネイティブDBはいかにして制約を克服したか？_ver_tbts2026](https://speakerdeck.com/hacomono/how-cloud-native-databases-overcame-their-constraints-ver-tbts2026) · 2026-11-06 · [PDF](/reposts/0295/original.pdf)
- Cloud Native Kaigi · 2026-05-14 · [Speaker Deck](https://speakerdeck.com/hacomono/how-cloud-native-databases-overcame-their-constraints) · [Video](https://kaigi.cloudnativedays.jp/sessions/2859/)

</aside>

## Slide 1

<figure><a href="/reposts/0295/original.pdf#page=1"><img src="/reposts/0295/slide-01.webp" alt="Slide 1" width="1440" height="810" loading="lazy" /></a></figure>

<p>How did cloud-native databases overcome their constraints?</p><p>Design principles for scalable systems, drawn from their architectural evolution</p><p>@bootjp</p><p>db tech showcase 2026</p>

## Slide 2

<figure><a href="/reposts/0295/original.pdf#page=2"><img src="/reposts/0295/slide-02.webp" alt="Slide 2" width="1440" height="810" loading="lazy" /></a></figure>

<p>Talk outline</p><p>1 Self-introduction and about our company 2 What is Cloud Native DB?</p><p>3 Chapter 1: Write scalability and the evolution of parallel writes</p><p>4 Chapter 2: I/O and scaling constraints: the evolution of log replay in storage</p><p>5 Chapter 3: Strong consistency: the evolution of distributed consensus and global ordering</p><p>6 Putting the three chapters together: how the designs converge in NewSQL</p><p>7 Application: Developing optimal selection criteria</p><p>8 Summary: Design guidelines for distributed systems</p>

## Slide 3

<figure><a href="/reposts/0295/original.pdf#page=3"><img src="/reposts/0295/slide-03.webp" alt="Slide 3" width="1440" height="810" loading="lazy" /></a></figure>

<p>What state should I aim for when this presentation is over?</p><p>Organizing the three issues</p><p>Selecting appropriate trade-offs</p><p>You can organize and understand the problems that cloud-native DB has solved.</p><p>See appropriate choices for your requirements (write scale/I/O/consistency)</p><p>Understanding the underlying constraints</p><p>You can read the constraints behind each DB design decision.You can take home the three guidelines for distributed system design.</p><p>① Clarification of constraints ② Separation of responsibilities ③ Selection of trade-offs</p>

## Slide 4

<figure><a href="/reposts/0295/original.pdf#page=4"><img src="/reposts/0295/slide-04.webp" alt="Slide 4" width="1440" height="810" loading="lazy" /></a></figure>

<p>Self-introduction</p><p>Career (abbreviated)</p><p>2018-2021 Supership Co., Ltd. • Development/operation of mass distribution system for smartphones • Development/operation of search‧search-linked advertisements</p><p>2021-2023 Plaid Co., Ltd.• Mass distribution system replacement / Distributed system consultation desk</p><p>Yoshiaki UEDA</p><p>@bootjp</p><p>hacomono Co., Ltd.</p><p>2023-2024 btj.systems LLC • Research/development of distributed storage using Raft</p><p>principal engineer</p><p>(distributed system)</p><p>2024-Present Hacomono Co., Ltd. Principal Engineer (Distributed Systems) / Design/Develop internal common platform</p><p>Private Work Personal development/Research In my private work, I am developing distributed KVS (elastickv) compatible with DynamoDB, S3, MemoryDB, SQS, and file systems. Currently writing a paper.</p>

## Slide 5

<figure><a href="/reposts/0295/original.pdf#page=5"><img src="/reposts/0295/slide-05.webp" alt="Slide 5" width="1440" height="810" loading="lazy" /></a></figure>

<p>Taking the wellness industry to a new dimension.</p><p>Digitize all procedures at wellness facilities</p><p>Membership management, reservations, transfers, cancellations, payments, billing management, sales management, credit management, entry/exit, EC, POS, personal authentication camera, QR leader,</p><p>public exercise facilities</p><p>sports team</p><p>exercise school</p><p>fitness club</p><p>・Comprehensive fitness club</p><p>・Outdoor playground</p><p>・Swimming school</p><p>・J League (soccer)</p><p>・Yoga/Pilates</p><p>・Indoor playground</p><p>・Dance/ballet school</p><p>・B League (Basketball)</p><p>・Personal gym</p><p>・Gymnasium</p><p>・Baseball team ・Soccer team</p><p>・Golf school</p><p>・Swimming pool</p><p>・Tennis school</p><p>・24 hour gym</p><p>etc</p><p>・School</p><p>・Culture school</p><p>・Leisure facilities</p><p>・Karate/gymnastics school</p><p>・Soccer school</p>

## Slide 6

<figure><a href="/reposts/0295/original.pdf#page=6"><img src="/reposts/0295/slide-06.webp" alt="Slide 6" width="1440" height="810" loading="lazy" /></a></figure>

<p>Implemented in 13,000 stores and facilities</p><p>Yoga/Pilates Personal Gym 24 Hour Gym Comprehensive Sports Club</p><p>sauna/esthetics</p><p>Athletic school professional sports (soccer/basketball) Public sports/school facility golf</p><p>coworking</p>

## Slide 7

<figure><a href="/reposts/0295/original.pdf#page=7"><img src="/reposts/0295/slide-07.webp" alt="Slide 7" width="1440" height="810" loading="lazy" /></a></figure>

<p>What is cloud native DB?</p><p>Speaker excerpts from CNCF Cloud Native Definition v1.1</p><p>In a modern and dynamic environment,</p><p>●① Provides the ability to scale dynamically ●② Provides a loosely coupled system with resiliency, manageability, and observability ●③ Enables impactful changes to be made with minimal effort</p><p>This is accomplished in DB</p><p>Management power‧Resilience</p><p>DB-specific consistency</p><p>Scalability</p><p>Achieving loose coupling</p><p>Distributed consensus + time order</p><p>Compute / Storage separation</p><p>Managed operation/self-healing</p><p>Dynamic scaling / Scale to Zero</p><p>Guarantees strong consistency and correct execution order in a distributed environment</p><p>Flexible configuration with stateless compute layer and shared storage</p><p>Low-load operation with automatic failover and operation automation</p><p>Achieving scalability (addition/deletion of replicas in seconds to minutes; some DBs support Scale to Zero: Aurora Serverless v2 / Neon)</p>

## Slide 8

<figure><a href="/reposts/0295/original.pdf#page=8"><img src="/reposts/0295/slide-08.webp" alt="Slide 8" width="1440" height="810" loading="lazy" /></a></figure>

<p>Constraints – the starting point for everything</p><p>Wall ① Limits of writing</p><p>Wall ② IO load/scaling</p><p>Wall ③ Difficulty in consistency</p><p>Single node upper limit and operational pain</p><p>Toward a scalable architecture</p><p>Maintaining consistency in a distributed environment</p><p>● Writes have reached a plateau with a single primary</p><p>● Architectural limitations of conventional RDB</p><p>● Node crash recovery</p><p>● Single Point of Failure (SPOF) risk</p><p>● Difficulty balancing availability and scalability</p><p>● Unavoidable “clock discrepancy”</p><p>● Operational load of manual sharding</p><p>● Recovery load in case of hardware failure</p><p>● Impact of replication lag</p><p>● Rapid scale-out is not possible</p><p>● Inconsistency due to non-determinism of event order</p><p>Three design principles to overcome constraints</p><p>① Make constraints explicit ─ Abandon implicit assumptions and “visualize” them as APIs, structures, and boundaries</p><p>Today&#x27;s core</p><p>② Separate responsibility ─ compute / storage, replication / transaction... Cut responsibility across layers</p><p>③ Choose trade-offs – intentionally decide what to protect and what to sacrifice</p><p>Asking “Why scale and what do you sacrifice?”</p>

## Slide 9

<figure><a href="/reposts/0295/original.pdf#page=9"><img src="/reposts/0295/slide-09.webp" alt="Slide 9" width="1440" height="810" loading="lazy" /></a></figure>

<p>Chapter 1: Single Primary Write Limits</p><p>bottleneck factors</p><p>DISK IO / CPU (lock contention, calculation) / Bandwidth / RAM</p><p>solution</p><p>Limits of vertical scale (CPU/RAM)</p><p>Distribute data to multiple nodes,</p><p>Parallelize writes</p><p>Three patterns depending on where the responsibility for write distribution is placed</p><p>Application‧</p><p>managed sharding</p><p>Automatic partitioning with built-in DB</p><p>Sharding</p><p>DB itself in key range unit</p><p>Use sharding middleware</p><p>Split/Relocate</p><p>Have sharding logic in your application</p>

## Slide 10

<figure><a href="/reposts/0295/original.pdf#page=10"><img src="/reposts/0295/slide-10.webp" alt="Slide 10" width="1440" height="810" loading="lazy" /></a></figure>

<p>Application Sharding – Starting Point</p><p>Primitive horizontal partitioning that manages shard keys on the application side</p><p>What I got</p><p>what was lost</p><p>●Writing scale</p><p>●Cross Shard JOIN</p><p>●Data locality</p><p>●Distributed transaction</p><p>●Separation of failure affected range</p><p>●Transparent rebalancing</p><p>Operational pain</p><p>●Adding shards‧Rebalancing is manual and heavy work</p><p>●Data placement logic leaks to the application side</p><p>●It is virtually impossible to change the shard key</p>

## Slide 11

<figure><a href="/reposts/0295/original.pdf#page=11"><img src="/reposts/0295/slide-11.webp" alt="Slide 11" width="1440" height="810" loading="lazy" /></a></figure>

<p>Managed sharding – hidden with middleware</p><p>Middleware‧Proxy layer abstracts complex sharding structures</p><p>Typical example</p><p>Evolution point</p><p>●Vitess (MySQL first stage)</p><p>●Automation of shard management</p><p>●Citus (PostgreSQL extension)</p><p>●Transparent query routing</p><p>●Aurora PostgreSQL Limitless(Router Base)</p><p>●Simplification of resharding</p><p>Important constraints</p><p>Even if it is hidden with middleware, designing for data locality is essential. Decrease in efficiency of distributed queries: Performance degradation of JOIN and aggregation processing across nodes</p>

## Slide 12

<figure><a href="/reposts/0295/original.pdf#page=12"><img src="/reposts/0295/slide-12.webp" alt="Slide 12" width="1440" height="810" loading="lazy" /></a></figure>

<p>Automatic range splitting inside the database</p><p>This is a different story about the storage configuration itself rather than sharding automation, so we will discuss it again at the end of Chapter 2.</p><p>The DB itself divides and rearranges the key range, and it appears as a single DB from the app.</p><p>Representative examples‧Technology</p><p>Advantages</p><p>●Horizontal scale by adding nodes</p><p>●Automatic rebalancing (Split, Merge)</p><p>●CockroachDB ●TiDB ●YugabyteDB</p><p>Challenge</p><p>Load concentration on specific nodes</p><p>communication overhead</p><p>Reduced efficiency of distributed queries Performance degradation of JOIN and aggregation processing across nodes.</p><p>Need for design that takes hotspots into account Write bias due to sequential key design</p><p>Increased latency Inter-node communication cost to maintain consistency (Paxos/Raft).</p><p>*Reappears in Chapter 3 “Strong Consistency”</p>

## Slide 13

<figure><a href="/reposts/0295/original.pdf#page=13"><img src="/reposts/0295/slide-13.webp" alt="Slide 13" width="1440" height="810" loading="lazy" /></a></figure>

<p>Summary of Chapter 1 and remaining issues</p><p>CHAPTER 1 OVERVIEW Chapter 1 Summary: Sharding</p><p>NEXT CHALLENGES Remaining challenges</p><p>Another dimension of bottleneck that cannot be resolved even by improving data placement</p><p>Made data locality explicit as a constraint, shifted responsibility, and chose distributed processing trade-offs.</p><p>I/O load limit within one node Upper limit of processing power on a single node</p><p>① Explicit constraints Shard key design = Explicitly incorporate “data locality” into the design</p><p>Recovery ‧ High cost of adding nodes Scaling out ‧ Heavy load associated with large-scale data movement during recovery</p><p>② Responsible mobile application → middle → DB itself (degree of concealment has improved)</p><p>The need for faster and more flexible scaling The need for an architecture that can instantly respond to rapid load fluctuations</p><p>③ Acceptance of trade-off selection distributed processing (JOIN/transaction) and rebalancing costs</p><p>Go to Chapter 2: Traditional DB I/O amplification and vicious cycle →</p>

## Slide 14

<figure><a href="/reposts/0295/original.pdf#page=14"><img src="/reposts/0295/slide-14.webp" alt="Slide 14" width="1440" height="810" loading="lazy" /></a></figure>

<p>Chapter 2: Traditional DB I/O amplification and vicious cycle</p><p>CONTEXT Challenges with single-server architectures: Too many responsibilities lead to I/O amplification and make scaling difficult</p><p>STEP 01 Too many responsibilities</p><p>STEP 02 I/O amplification generation</p><p>STEP 03 Negative chain (vicious circle)</p><p>Structure that handles everything in one machine</p><p>1 Update spans multiple physical I/Os</p><p>Scale operations add additional burden</p><p>● Log generation/page update</p><p>● Log generation</p><p>● Checkpoint creation</p><p>● Double writing of backup logs</p><p>Adding nodes requires heavy data copying. If you try to scale out when the load is high, the copy process will increase the load even more.</p><p>● Replication/Backup</p><p>● Full page write</p><p>● Recovery</p><p>● Export data page</p>

## Slide 15

<figure><a href="/reposts/0295/original.pdf#page=15"><img src="/reposts/0295/slide-15.webp" alt="Slide 15" width="1440" height="810" loading="lazy" /></a></figure>

<p>How to break the vicious cycle — “Isolation” and “Log applied storage”</p><p>The solution beyond the “single server premise” is a combination of two design changes.</p><p>① Compute/storage separation</p><p>② Log applied storage &quot;Log is the DB&quot;</p><p>●The first step to solve the single server assumption</p><p>●Separate data copy from scale operation</p><p>●Separation alone does not solve I/O amplification</p><p>●Flexible scale with stateless compute layer</p><p>●The essence is “send redo log only” + “apply log on storage side → materialize page”</p><p>●Storage layer eliminates the need for page transfers</p><p>The next three slides explain in detail &quot;Why separation is the answer&quot; based on three motivations.</p><p>① Eliminating the cost of adding nodes / ② Fine-grained scaling / ③ Asymmetric resource usage</p>

## Slide 16

<figure><a href="/reposts/0295/original.pdf#page=16"><img src="/reposts/0295/slide-16.webp" alt="Slide 16" width="1440" height="810" loading="lazy" /></a></figure>

<p>Why separate? ① ─ Elimination of additional node costs</p><p>Traditional issues</p><p>The dilemma</p><p>Conflict: We want to scale because the load is high, but scaling operations will further increase the load → Waste will occur due to securing surplus</p><p>● Node addition = physical copy of data required Replication transfer / data copy on storage ● Increased load on primary and existing storage</p><p>Solution: Eliminate cost and time through separation</p><p>●Separating and sharing storage eliminates the need to copy data when adding compute</p><p>●Start by just referencing the shared storage: Adding a node is reduced from hours to seconds</p>

## Slide 17

<figure><a href="/reposts/0295/original.pdf#page=17"><img src="/reposts/0295/slide-17.webp" alt="Slide 17" width="1440" height="810" loading="lazy" /></a></figure>

<p>Why separation ② ─ Fine scaling</p><p>Make compute stateless</p><p>Scale to Zero</p><p>●Add when needed and reduce when no longer needed ●Achieve minute-by-minute elasticity</p><p>●Aurora Serverless / Neon can create a state of &quot;0 compute nodes&quot; ●Idle cost to zero ●Instantly scale up when a request arrives</p><p>This is possible because compute and storage are separated.</p><p>A stateless compute layer allows you to freely scale out and in without resource constraints.</p>

## Slide 18

<figure><a href="/reposts/0295/original.pdf#page=18"><img src="/reposts/0295/slide-18.webp" alt="Slide 18" width="1440" height="810" loading="lazy" /></a></figure>

<p>Why separation ③ ─ Asymmetric resource consumption</p><p>Compute</p><p>Storage</p><p>Increases or decreases by minute depending on app load</p><p>Storage amount does not decrease except for deletion (IO load is different)</p><p>spike type</p><p>monotonically increasing type</p><p>If you consolidate them onto the same server, you can increase or decrease both depending on the convenience of one → It is reasonable to scale them separately.</p><p>Consequences – Separation of Responsibilities</p><p>●I/O amplification, node addition cost, and asymmetry are all separated into the storage service layer</p><p>●&quot;Compute/storage separation&quot; will become standard as a core design concept of cloud-native DB</p>

## Slide 19

<figure><a href="/reposts/0295/original.pdf#page=19"><img src="/reposts/0295/slide-19.webp" alt="Slide 19" width="1440" height="810" loading="lazy" /></a></figure>

<p>Aurora&#x27;s mindset change &quot;Log is the DB&quot;</p><p>Aurora paper problem setting</p><p>「THE LOG IS THE DATABASE」</p><p>●Compute layer: Generate/send only redo log record</p><p>●Movement of constraints: The core constraints have been moved from compute/storage to network.</p><p>●Storage layer: Rebuild page from redo log</p><p>●Expansion to parallelism: Extending ARIES&#x27; WAL 1-node premise to storage parallelization</p><p>Philosophy of pushing multiple responsibilities to storage</p><p>Rather than just &quot;separation&quot;, the following important functions are consolidated on the storage service side:</p><p>redo processing / fault-tolerant storage / self-healing / quorum</p><p>= &quot;Log is the DB&quot; is the essential design concept of cloud native DB</p>

## Slide 20

<figure><a href="/reposts/0295/original.pdf#page=20"><img src="/reposts/0295/slide-20.webp" alt="Slide 20" width="1440" height="810" loading="lazy" /></a></figure>

<p>How log-applied storage works (Aurora example)</p><p>Compute Node Storage Node</p><p>Main operating process</p><p>01. Compute</p><p>02. Quorum</p><p>03. Storage</p><p>Send redo log only</p><p>Confirm writing</p><p>Log application and materialization</p><p>Minimizes network load by sending only the change history (redo log) instead of the entire page.</p><p>In the case of Aurora, high availability is achieved using a majority decision method that completes with 4 ACKs out of 6 copies (Write 4-of-6).</p><p>It automatically applies incoming logs, materializes pages, and cleans up in the background.</p>

## Slide 21

<figure><a href="/reposts/0295/original.pdf#page=21"><img src="/reposts/0295/slide-21.webp" alt="Slide 21" width="1440" height="810" loading="lazy" /></a></figure>

<p>Effects of log-applied storage: Organizing numerical sources</p><p>Dramatic improvements in Network I/O &amp; Throughput</p><p>Throughput improved by 35x</p><p>Network I/O reduction 7.7x</p><p>Source: Aurora SIGMOD 2017 Table 1</p><p>35x under the same I/O conditions / ~5x on standard bench Source: SysBench 30 minute test (Section 5)</p><p>Supplement regarding interpretation of numerical values</p><p>The dramatic numbers shown in these papers prove how log-applied storage, which is unique to cloud native, fundamentally solves network bandwidth and storage I/O amplification (Write Amplification).</p>

## Slide 22

<figure><a href="/reposts/0295/original.pdf#page=22"><img src="/reposts/0295/slide-22.webp" alt="Slide 22" width="1440" height="810" loading="lazy" /></a></figure>

<p>Cross-industry paradigm: Aurora / Neon / AlloyDB</p><p>Aurora</p><p>Neon</p><p>AlloyDB</p><p>AWS, 2014~</p><p>Serverless</p><p>Google Cloud, 2022</p><p>The origin of log-applied storage</p><p>Log processing layer + HTAP</p><p>Pageserver + Safekeeper configuration</p><p>●6-way / 3 AZ</p><p>●Log Processing Service</p><p>●Paxos-based consensus</p><p>●Horizontal scale with Limitless</p><p>●HTAP compatible with columnar engine</p><p>●Branching / Scale to Zero</p><p>●multi-region active-active in DSQL</p><p>●Billing system per second</p><p>●Omni also supports on-premise environments</p>

## Slide 23

<figure><a href="/reposts/0295/original.pdf#page=23"><img src="/reposts/0295/slide-23.webp" alt="Slide 23" width="1440" height="810" loading="lazy" /></a></figure>

<p>There is another answer in the storage layer ─</p><p>Shared storage vs. distributed storage</p><p>The focus of Chapter 1 is &quot;Who will manage the shards?&quot; ``How to configure the storage layer&#x27;&#x27; is another matter - This is the story of shared nothing</p><p>B. Distributed storage type (shared-nothing + Raft)</p><p>A. Shared storage type (compute/storage separation) - Genealogy of this chapter</p><p>● Separate compute and storage and share storage among multiple compute</p><p>● Divide data into key ranges and store them on the local disk of each node.</p><p>● Duplicate each range using Raft and automatically rebalance using Split/Merge</p><p>● The representative is a log application type: Only redo logs are sent and the page is materialized on the storage side.</p><p>● “Automatic partitioning with built-in DB” in Chapter 1 is achieved with this configuration.</p><p>● Compute is stateless → No need to copy data to add nodes</p><p>● Example: TiKV (TiDB) / YugabyteDB / CockroachDB</p><p>● Example: Aurora / Neon / AlloyDB (Spanner&#x27;s Colossus and AuroraDSQL&#x27;s Journal are also shared storage types)</p><p>● Compensation: range movement (incremental copy) when adding nodes/inter-node communication for agreement</p><p>● Cost: network bandwidth/quorum waiting latency</p><p>In both cases, the state spans multiple nodes → consistency and ordering are the next hurdles (to Chapter 3)</p><p>The classification follows the organization in Chapter 2 of &quot;NewSQL Complete Introduction&quot; (managed sharding / DB using storage that can apply logs / distributed storage + SQL)</p>

## Slide 24

<figure><a href="/reposts/0295/original.pdf#page=24"><img src="/reposts/0295/slide-24.webp" alt="Slide 24" width="1440" height="810" loading="lazy" /></a></figure>

<p>Summary of Chapter 2 and remaining issues</p><p>Chapter 2 summary: separating compute and storage by replaying logs in the storage layer</p><p>① Clarification of constraints</p><p>② Separation of responsibilities</p><p>③ Trade-off selection</p><p>Separate compute and storage as separate layers (&quot;Log is the DB&quot;)</p><p>Network bandwidth/quorum wait latency</p><p>Clarify I/O amplification as &quot;send redo log only + materialize on storage side&quot;</p><p>Remaining challenges: The consistency barrier</p><p>Even if you separate compute, consistency/ordering across multiple nodes is still another level of challenge.</p><p>Go to Chapter 3 →</p>

## Slide 25

<figure><a href="/reposts/0295/original.pdf#page=25"><img src="/reposts/0295/slide-25.webp" alt="Slide 25" width="1440" height="810" loading="lazy" /></a></figure>

<p>Chapter 3: The challenge of strong consistency</p><p>The third and final chapter addresses the central challenge of this talk.</p><p>Step 1. The problem: preserving consistency across nodes.</p><p>Step 2. A naive 2PC design can fail. Change where the decision is recorded, and use distributed consensus (Paxos or Raft).</p><p>Step 3. Consensus alone is insufficient. We also need a time order (e.g., TrueTime).</p><p>Step 4. How different NewSQL databases address the problem.</p><p>Constraints: the physical limits of a distributed environment</p><p>Clock skew, network round-trip time (RTT), and asynchrony lead to replication lag, inconsistent data, and nondeterministic event order.</p><p>Approach: combine distributed consensus with globally consistent time.</p><p>Distributed consensus: Paxos / Multi-Paxos / Raft. Time coordination: TrueTime / HLC / TSO / ClockBound.</p><p>Expose uncertainty in the API. Each database pays a different latency cost: commit wait, OCC retries, or waiting for the TSO.</p>

## Slide 26

<figure><a href="/reposts/0295/original.pdf#page=26"><img src="/reposts/0295/slide-26.webp" alt="Slide 26" width="1440" height="810" loading="lazy" /></a></figure>

<p>Challenge: Consistency across multiple nodes</p><p>Distributing requires “agreement” and “ordering” among multiple nodes</p><p>1.Replication order</p><p>2.transaction order</p><p>Match log order between replicas</p><p>(= distributed agreement)</p><p>Real time ordering (= global time)</p><p>Strong consistency cannot be achieved unless both are understood.</p>

## Slide 27

<figure><a href="/reposts/0295/original.pdf#page=27"><img src="/reposts/0295/slide-27.webp" alt="Slide 27" width="1440" height="810" loading="lazy" /></a></figure>

<p>A simple 2PC will kill you - why we need a consensus protocol</p><p>For example: 2PC (Two-Phase Commit) ─ coordinator instructs prepare → commit</p><p>Easy implementation of 2PC has problems</p><p>! When the coordinator dies, the remaining workers cannot decide whether to commit or abort.</p><p>! The worker continues to hold the lock in an indeterminate state (= chain hang)</p><p>! When a coordinator that was thought to be dead is revived, an inconsistency occurs; one has been aborted, and the other is committed = eats differently and dies.</p><p>This is not due to the 2PC itself, but to the fragility of the design of “placing the commit decision in the memory of the coordinator.”</p><p>→ 2PC is safe if the decision is placed somewhere permanent‧linearizable (next slide)</p>

## Slide 28

<figure><a href="/reposts/0295/original.pdf#page=28"><img src="/reposts/0295/slide-28.webp" alt="Slide 28" width="1440" height="810" loading="lazy" /></a></figure>

<p>2PC is safe if done correctly ─ ScalarDB Consensus Commit</p><p>Distributed transactions across heterogeneous DBs. Rather than relying on the coordinator&#x27;s memory to make commit &quot;decisions,&quot;</p><p>Place it in a conditional write to one record (Coordinator table) on the lower DB</p><p>Easy 2PC problem</p><p>ScalarDB support</p><p>✕ Stops when coordinator dies</p><p>✓ COMMITTED state is persisted to Coordinator table. Processes are stateless, decisions remain even when they die</p><p>✕ Worker is indeterminate while holding the lock</p><p>✓ Embed WAL in each record (Distributed WAL). Lazy Recovery roll-forward / roll-back when read by subsequent transaction</p><p>✕ Different from the revived coordinator</p><p>✓ State writing is conditional (CAS). Even if there is a conflict between the main unit and Recovery, only one will succeed.</p><p>3 Read with guidelines</p><p>①</p><p>②</p><p>③</p><p>Separate decisions into linearizable stores</p><p>Clarifying the implicit assumption that “decisions are in memory”</p><p>Pay subsequent Lazy Recovery costs instead of waiting for locks</p><p>If the lower layer is linearizable, decisions will not be lost due to coordinator failure. Validated by Jepsen / TLA+</p><p>*This is an auxiliary example whose main purpose is to link different DBs, and whose layer is different from NewSQL in this presentation.</p>

## Slide 29

<figure><a href="/reposts/0295/original.pdf#page=29"><img src="/reposts/0295/slide-29.webp" alt="Slide 29" width="1440" height="810" loading="lazy" /></a></figure>

<p>Distributed agreement ─ Paxos / Raft Distributed agreement ─ Paxos / Raft</p><p>ScalarDB relied on existing DB for the ``linearizable lower layer&#x27;&#x27;. NewSQL creates its lower layer itself using Paxos/Raft</p><p>Many NewSQLs adopt Raft</p><p>Paxos series: Spanner (Multi-Paxos) / NeonRaft series: CockroachDB / TiDB (TiKV) / YugabyteDB / etcd / Consul</p><p>What Raft solves for you</p><p>Automatic failover</p><p>Automatic data synchronization</p><p>Network partition tolerance</p><p>Maintaining consistency</p><p>Automatic re-election in case of leader failure</p><p>log replication</p><p>The majority side continues, the minority side stops.</p><p>If you use the leader, committed files can always be read (no StaleRead)</p><p>This presentation will not go into depth.</p><p>For details, see the separate presentation “Raft’s mechanism to support NewSQL and distributed databases (db tech showcase 2025 LT9)”</p>

## Slide 30

<figure><a href="/reposts/0295/original.pdf#page=30"><img src="/reposts/0295/slide-30.webp" alt="Slide 30" width="1440" height="810" loading="lazy" /></a></figure>

<p>But agreement alone is not enough</p><p>Limits of distributed consensus</p><p>Distributed transaction requirements</p><p>What Paxos/Raft solves is &quot;matching the log order between replicas&quot; = replication order</p><p>Data security can be maintained, but another order is required.Another order = transaction order</p><p>transaction order = real-time order</p><p>(If T1 commits before T2, T1 comes first from everyone&#x27;s point of view)</p><p>To solve this problem, we need a consistent time system.</p><p>To guarantee consistency, not only the order of logs but also “consistent time” is essential.</p>

## Slide 31

<figure><a href="/reposts/0295/original.pdf#page=31"><img src="/reposts/0295/slide-31.webp" alt="Slide 31" width="1440" height="810" loading="lazy" /></a></figure>

<p>Core processing of distributed DB is time-dependent</p><p>Distributed MVCC‧Snapshot Isolation‧Read at TimestampThe core of distributed DB is based on “time”</p><p>distributed MVCC</p><p>Snapshot Isolation</p><p>Read at Timestamp / Time Travel</p><p>Single node: &quot;Counter&quot;</p><p>●PostgreSQL: xmin/xmax (XID) ●MySQL: DB_TRX_ID</p><p>●Read the status at a specific time ●Spanner: ReadAt(timestamp) ●CRDB: AS OF SYSTEM TIME ●TiDB: tidb_snapshot</p><p>●Fix the transaction start time (read_ts) ●Read the snapshot at that time for the entire period ●All nodes must agree on &quot;which time&quot;</p><p>Distributed DB: “Time” is required. A global timestamp is required because each node cannot issue an ID independently.</p><p>*If the clock skew is large, consistency will be broken.</p><p>*Major isolation levels for TiDB/CRDB/Yuga</p><p>●Spanner: TrueTime ●CRDB / Yuga: HLC ●TiDB: TSO</p><p>The counter was sufficient for a single node. Distributed DB requires “consistent time”.</p><p>→ Therefore, the essential issue is to handle consistent time (next slide)</p>

## Slide 32

<figure><a href="/reposts/0295/original.pdf#page=32"><img src="/reposts/0295/slide-32.webp" alt="Slide 32" width="1440" height="810" loading="lazy" /></a></figure>

<p>Difficulty in time synchronization</p><p>So, why is time synchronization difficult in a distributed DB?</p><p>physical limits</p><p>●Clocks between nodes are always misaligned</p><p>●NTP: ms class / PTP: μs class</p><p>Sharing “real time” in distributed systems is the key to maintaining system integrity</p><p>●Network communication lag (RTT)</p><p>Each NewSQL approach</p><p>Spanner</p><p>TiDB</p><p>CockroachDB / YugabyteDB</p><p>TrueTime API + Commit Wait</p><p>TSO + PD</p><p>HLC (Hybrid Logical Clock)</p><p>Use hardware (GPS/atomic clock)</p><p>Centralized timestamp numbering</p><p>Hybrid of physical and logical time</p><p>For more information, check out our blog “Challenges and solutions for consistent time handling in distributed systems”</p>

## Slide 33

<figure><a href="/reposts/0295/original.pdf#page=33"><img src="/reposts/0295/slide-33.webp" alt="Slide 33" width="1440" height="810" loading="lazy" /></a></figure>

<p>Spanner ─ TrueTime + Commit Wait</p><p>T1 commit → timestamp s allocation → wait until TT.after(s) (≈ 2ε ms)</p><p>→ T1 visualization → T2 (later) guaranteed after T1</p><p>External Consistency</p><p>By “waiting for the future”, real-time ordering on distributed systems can be</p><p>Guarantee strict timestamp ordering</p><p>Spanner uses Commit Wait to ensure consistency by waiting until the uncertainty ε is exceeded.</p>

## Slide 34

<figure><a href="/reposts/0295/original.pdf#page=34"><img src="/reposts/0295/slide-34.webp" alt="Slide 34" width="1440" height="810" loading="lazy" /></a></figure>

<p>Spanner ─ TrueTime Ideas</p><p>Techniques to reduce the uncertainty interval</p><p>Basic concept: Treat time as an &quot;interval&quot; Define time as an interval of [earliest, latest]. Explicitly expose clock uncertainty (ε) as an API.</p><p>●Uncertainty ○ε (half-width) 1 to 7 ms, average ~4 ms (2012 paper) ●p99 &lt; 1 ms (2023 Google Cloud Blog)</p><p>(Source: Google Cloud Blog &quot;Strict Serializability and External Consistency in Spanner&quot;, 2023)</p><p>Metaphor: A clock with an uncertainty interval of &quot;12:00:00 ± 3ms&quot;. If you wait until 12:00:00.006, you can definitely say that any clock in any node county in the world is &quot;past.&quot;</p><p>Commit Wait: Achieves the strongest consistency by waiting for an uncertain amount of time and &quot;waiting for the future&quot; ≈ By providing a wait time of about 2ε, real time order = timestamp order is guaranteed.</p><p>* p99 &lt; 1ms is the value of ε within the data center. Replication and RTT are added to the actual user-experienced latency.</p>

## Slide 35

<figure><a href="/reposts/0295/original.pdf#page=35"><img src="/reposts/0295/slide-35.webp" alt="Slide 35" width="1440" height="810" loading="lazy" /></a></figure>

<p>CockroachDB ─ HLC (Hybrid Logical Clock)</p><p>Consistency guarantees and anomalies</p><p>Basic mechanism of HLC</p><p>Does not provide strict serializable</p><p>Method of combining real time (system clock value) + logical counter</p><p>Formula: single-key linearizable + serializable isolation (sequential consistency in worst case)</p><p>Intuition: Physical time alone reverses cause and effect → Lamport&#x27;s logical clock is superimposed on physical time in a way that &quot;adjusts it to the one that is ahead&quot; and absorbs the discrepancy.</p><p>Allows for causal reverse anomalies (e.g., a client immediately after writing recognizes another person&#x27;s subsequent write as &quot;before its own&quot;)</p><p>No dedicated hardware: causal order can be traced even in a general-purpose NTP environment</p><p>Designed for safety (Fail-Safe)</p><p>If the average clock oﬀset value of a node exceeds 400ms (=max-oﬀset 500ms × 80%) compared to the majority of other nodes, the node will self-shutdown.</p><p>*Conscious design decision: Avoiding commit wait comes at the cost of potentially frequent retries.</p>

## Slide 36

<figure><a href="/reposts/0295/original.pdf#page=36"><img src="/reposts/0295/slide-36.webp" alt="Slide 36" width="1440" height="810" loading="lazy" /></a></figure>

<p>TiDB ─ TSO + PD</p><p>Basic mechanism and architecture</p><p>● TSO (Timestamp Oracle): Centralized timestamp numbering service</p><p>● PD (Placement Driver): Provides TSO. Redundant in Raft, available in ms class in DC</p><p>● Snapshot Isolation: The main isolation level</p><p>Advantages</p><p>Weaknesses and Challenges</p><p>● Latency: TSO acquisition itself becomes a bottleneck in a cross-DC environment.</p><p>Ordering is made into a service (centralized management), freeing you from complex time lag management like HLC.</p><p>● Single point of failure/scalability: PD availability and scalability are key to the entire system.</p>

## Slide 37

<figure><a href="/reposts/0295/original.pdf#page=37"><img src="/reposts/0295/slide-37.webp" alt="Slide 37" width="1440" height="810" loading="lazy" /></a></figure>

<p>YugabyteDB ─ HLC + ClockBound</p><p>Basic mechanism and new integration</p><p>Improved measured performance</p><p>When ClockBound is enabled (AWS APN Blog actual value):</p><p>● Basically the same as CockroachDB HLC + Raft (per-tablet)</p><p>● Transaction Latency: Up to 3× reduction</p><p>● AWS ClockBound integration in v2025.2 LTS ─ Leverage interval APIs similar to TrueTime</p><p>● Throughput: 2× improvement</p><p>● *Condition: RF=3 / geo-distributed</p><p>● PHC (PTP Hardware Clock) cooperation ─ Achieves μs-class skew</p><p>2025-2026 Trend: Toward an era where the cloud provides time uncertainty APIs</p><p>With the combination of AWS PHC (2023~) + ClockBound OSS (2021~), functions equivalent to TrueTime can be used in a general-purpose cloud.</p>

## Slide 38

<figure><a href="/reposts/0295/original.pdf#page=38"><img src="/reposts/0295/slide-38.webp" alt="Slide 38" width="1440" height="810" loading="lazy" /></a></figure>

<p>Comparison of design decisions for each DB</p><p>Guideline ② Separation of responsibilities — Where are responsibilities separated?</p><p>Spanner (Google, 2012): TrueTime + GPS/atomic clock</p><p>→ Tradeoff: commit wait (cost: ε ms wait / strict serializable)</p><p>Aurora DSQL (AWS, 2025 GA): Time Sync Service + Journal</p><p>→ Tradeoff: OCC retry (cost: retry during contention / in region-set)</p><p>CockroachDB (2015~): HLC (General Purpose NTP)</p><p>→ Tradeoff: allow retry + causal reverse (cost: pass causal reverse with serializable)</p><p>TiDB (PingCAP, 2016〜): PD/TSO</p><p>→ Tradeoff: Waiting for PD acquisition (cost: Snapshot Isolation / cross-DC latency)</p><p>YugabyteDB (2016 / ClockBound 2025): HLC + ClockBound</p><p>→ Trade-off: Cloud time API (compensation: AWS/GCP limited / selectable up to Serializable)</p><p>→ It&#x27;s not about &quot;which one is better&quot; but where to pay the cost of uncertainty</p>

## Slide 39

<figure><a href="/reposts/0295/original.pdf#page=39"><img src="/reposts/0295/slide-39.webp" alt="Slide 39" width="1440" height="810" loading="lazy" /></a></figure>

<p>Chapter 3 Summary</p><p>Summary so far: Achieving strong consistency and paying for it</p><p>① Clarification of constraints</p><p>② Separation of responsibilities</p><p>③ Trade-off selection</p><p>Incorporate time uncertainty into your API</p><p>Separate time management</p><p>● Writes with commit wait ● Retry latency with OCC ● TSO acquisition latency</p><p>Spanner/NewSQL achieves “strong consistency” with distributed consensus + time order,</p><p>The price is extra latency from commit wait or OCC retries</p><p>* Cross-shard 2PC itself is still alive and well in Spanner / CockroachDB / TiDB. However, the fragility of the coordinator is eliminated by running it on the Paxos / Raft group.</p><p>From here</p><p>1. Three things integrated into one product (= NewSQL)</p><p>2. Application to general distributed systems beyond DB</p><p>An overview of the architecture that combines the three elements of write scale, I/O isolation, and strong consistency into a single database product.</p><p>A design approach that deploys the technical ideas of time uncertainty control and distributed consensus to general microservices and widely distributed systems.</p>

## Slide 40

<figure><a href="/reposts/0295/original.pdf#page=40"><img src="/reposts/0295/slide-40.webp" alt="Slide 40" width="1440" height="810" loading="lazy" /></a></figure>

<p>Addressing all three constraints: what makes a database NewSQL?</p><p>Elemental technology of NewSQL ‧ Solving only the wall ① → Managed sharding DB (Vitess / Citus / Aurora Limitless) ‧ Solving only the wall ② → Shared storage type RDB = separation + log application type storage (Aurora / AlloyDB / Neon) ‧ Solving only the wall ③ → Distributed consensus (etcd / Consul) + Time consistency (TrueTime / ClockBound / TSO） ‧Wall ①②③ Solve all →NewSQL ★ ─ Wall ① is that the DB itself automatically partitions, and there are two main answers for wall ②: “A: shared storage type” and “B: distributed storage type”</p><p>How do five NewSQL systems address these three constraints?</p><p>A = shared storage type (compute/storage separation; replication and durability are handled by separate log/storage services): Aurora DSQLB = distributed storage type (shared-nothing; replication is handled by Raft on the same storage node): CockroachDB / TiDB / YugabyteDB * Spanner is A/B mixed</p><p>Product wall ① Write scale (sharding) Wall ② Storage layer configuration (A / B) Wall ③ Strong consistency</p><p>Spanner automatic split / mergeA/B mix: Colossus + Paxos TrueTime per tablet + Commit Wait</p><p>CockroachDB range automatic split B: shared-nothing (local) + Raft HLC</p><p>TiDB region automatic partition B: TiKV + Raft (SQL layer is separate) TSO / PD</p><p>YugabyteDB tablet Auto-split B: DocDB + Raft (SQL layer is separate) HLC + ClockBound</p><p>A: Journal + Storage separation (Storage / Adjudicator is a key range</p><p>Auto split by Aurora DSQL key range (Adjudicator /</p><p>Storage）</p><p>) Time Sync Service + OCC</p><p>Even though it is the same &quot;NewSQL&quot;, its character changes depending on how you choose the three axes → Go to the selection criteria on the next slide</p>

## Slide 41

<figure><a href="/reposts/0295/original.pdf#page=41"><img src="/reposts/0295/slide-41.webp" alt="Slide 41" width="1440" height="810" loading="lazy" /></a></figure>

<p>There is no silver bullet for database selection.</p><p>Wall ① Prioritize writing scale</p><p>Wall ② I/O load ‧ Prioritize operational load</p><p>Wall ③ Prioritize strong consistency</p><p>Large-scale partitioning with MySQL compatibility → Vitess / TiDB</p><p>Single region‧Simplified operation → Aurora / AlloyDB</p><p>Strong consistency in a single cloud → Aurora DSQL</p><p>→ Spanner</p><p>Horizontal partitioning with PostgreSQL compatibility → Citus/ Aurora Limitless</p><p>Scale to Zero‧Cost efficiency → Neon / Aurora Serverless</p><p>Multi-cloud compatible → CockroachDB / YugabyteDB / TiDB</p><p>Rules of thumb (on-site observation of presenters):</p><p>●Really need all three walls → NewSQL system is suitable ●No more than 2 required → Managed DB is sufficient</p>

## Slide 42

<figure><a href="/reposts/0295/original.pdf#page=42"><img src="/reposts/0295/slide-42.webp" alt="Slide 42" width="1440" height="810" loading="lazy" /></a></figure>

<p>3 guidelines x 5 questions</p><p>Q1: What scale?</p><p>Large amount of writes → Limitless / Vitess / NewSQL type Read-heavy → Aurora</p><p>① Clarify constraints</p><p>Q2: Where is the data placed?</p><p>Q5: Who understands complexity?</p><p>② Separate responsibilities</p><p>Leave everything to the vendor → Managed in-house operation → OSS</p><p>Single region → Aurora / Spanner all continents → Spanner 2region active → DSQL</p><p>Q4: What will you sacrifice?</p><p>Q3: Which integrity?</p><p>③ Choose a trade-off</p><p>strict serializable → Spanner SI → TiDB / Yuga / DSQL RC is sufficient → Aurora</p><p>commit wait tolerance → Spannerretry tolerance → DSQLcausal reverse tolerance → CockroachDBTSO wait tolerance → TiDB</p>

## Slide 43

<figure><a href="/reposts/0295/original.pdf#page=43"><img src="/reposts/0295/slide-43.webp" alt="Slide 43" width="1440" height="810" loading="lazy" /></a></figure>

<p>3 guidelines × distributed system</p><p>The same question applies to any distributed system, including messaging.</p><p>⚠ Main premise: Do not create a distributed system! Complex systems are difficult to operate. Carefully consider whether you really need a distributed system to solve your constraints.</p><p>Q1: What is the bottleneck? (What is the problem)</p><p>① Clarify constraints</p><p>Axis: Throughput / Latency / Capacity / Concurrency / Reliability example: DB → Write QPS‧I/O / Messaging → Delivery delay / Computation → CPU‧Memory / Storage → IOPS‧Bandwidth</p><p>Q2: Where should we draw the boundaries between states?</p><p>Q5: At what layer should complexity be absorbed?</p><p>② Separate responsibilities</p><p>Axis: stateful ↔ stateless / shared ↔ local / centralized ↔ autonomous example: DB → compute/storage separation / service → stateless + shared store / compute → immutable + shuffle</p><p>Axis: App / Library / Platform / Managed Example: DB → Application → Middleware → DB itself / Service → Application → Service Mesh → Transfer responsibility to Platform</p><p>Q4: What cost do you pay?</p><p>Q3: What consistency level?</p><p>③ Choose a trade-off</p><p>Axis: Linearizable &gt; Sequential &gt; Causal &gt; EventualExample: DB→Strict Serializable / SI / RC / Messaging →Exactly / At-least / At-most-once</p><p>Axis: Latency / Availability / Cost / Operational complexity / Duplicate processing example: DB → commit wait‧OCC retry / Messaging → Duplicate or order or delay</p><p>As long as you ask the same questions, the design framework remains the same even if the answers change.</p>

## Slide 44

<figure><a href="/reposts/0295/original.pdf#page=44"><img src="/reposts/0295/slide-44.webp" alt="Slide 44" width="1440" height="810" loading="lazy" /></a></figure>

<p>Summary - Evolution that has overcome three barriers</p><p>Constraints ↔ Separation ↔ Tradeoffs</p><p>Wall ①</p><p>Wall ②</p><p>Wall ③</p><p>I/O load‧scaling</p><p>Strong consistency in a distributed environment</p><p>Write bottleneck‧Operation load</p><p>→ Storage separation, storage intelligence</p><p>→ Distributed consensus algorithm + consistent time management</p><p>→ Sharding and automation</p><p>(Log applied storage)</p><p>(Application → Middleware → DB itself)</p><p>commit wait / OCC retry / TSO wait / cloud time API</p><p>The choice is not the “strongest” but the “optimal trade-off”</p><p>● Don&#x27;t pay for features you don&#x27;t need based on your requirements</p><p>Constraints don&#x27;t go away. (1) Clarify constraints, (2) Separate responsibilities, and (3) Intentionally choose trade-offs.</p>

## Slide 45

<figure><a href="/reposts/0295/original.pdf#page=45"><img src="/reposts/0295/slide-45.webp" alt="Slide 45" width="1440" height="810" loading="lazy" /></a></figure>

<p>hacomono</p><p>Technical details introduced in this document</p><p>hacomono Tech Blog</p><p>“Why cloud-native databases separate compute and storage?” (Details on compute/storage separation)</p><p>https://techblog.hacomono.jp/entry/2024/12/18/000000</p><p>“Challenges and solutions for consistent time handling in distributed systems - Learning from Spanner TiDB CockroachDB” (Details on time synchronization)</p><p>https://techblog.hacomono.jp/entry/2025/12/12/000000</p><p>db tech showcase 2025 LT9</p><p>“How Raft works to support NewSQL and distributed databases ─ The pros and cons of understanding and knowing the mechanism” (Raft details)</p><p>https://speakerdeck.com/hacomono/the-mechanism-behind-newsql-and-distributed-databases-raft-understanding-and-learning-the-mechanism-strengths-and-weaknesse s</p>

## Slide 46

<figure><a href="/reposts/0295/original.pdf#page=46"><img src="/reposts/0295/slide-46.webp" alt="Slide 46" width="1440" height="810" loading="lazy" /></a></figure>

<p>hacomono</p><p>Thank You &amp; QA / References</p><p>● SNS / Contact: @bootjp</p><p>Main papers (1/2)</p><p>Main papers (2/2)</p><p>ARIES (1992) ─ MOHAN</p><p>https://web.stanford.edu/class/cs345d-01/rl/aries.pdf</p><p>Paxos (Lamport)</p><p>https://lamport.azurewebsites.net/pubs/paxos-simple.pdf</p><p>Spanner (OSDI 2012)</p><p>https://research.google.com/archive/spanner-osdi2012.pdf</p><p>Amazon Aurora: On Avoiding Distributed Consensus for I/Os, Commits, and Membership Changes https://dl.acm.org/doi/abs/10.1145/3183713.3196937 Amazon Aurora: Design considerations for high throughput cloud-native relational databases https://www.amazon.science/publications/amazon-aurora-design-considerations-for-hig h-throughput-cloud-native-relational-databases Dong, H. et al &quot;Cloud-Native Databases: A Survey&quot; IEEE TKDE 36(12), 2024 - https://dl.acm.org/doi/10.1109/TKDE.2024.3397508</p><p>HLC: Logical Physical Clocks ─ Kulkarni</p><p>https://scispace.com/pdf/logical-physical-clocks-3ncmjqu0fu.pdf</p><p>What&#x27;s Really New with NewSQL?</p><p>SIGMOD Record 45(2), 2016 - https://dl.acm.org/doi/pdf/10.1145/3003665.3003674</p><p>Raft: Understandable Consensus (Ongaro 2014) https://www.usenix.org/conference/atc14/technical-sessions/presentation/ongaro ScalarDB: Universal Transaction Manager for Polystores (Yamada et al., VLDB 2023) https://www.vldb.org/pvldb/vol16/p3768-yamada.pdf</p>

## Slide 47

<figure><a href="/reposts/0295/original.pdf#page=47"><img src="/reposts/0295/slide-47.webp" alt="Slide 47" width="1440" height="810" loading="lazy" /></a></figure>

<p>Thank You &amp; QA / References hacomono</p><p>● SNS / Contact: @bootjp</p><p>Books / Others (1/2)</p><p>Books / Others (2/2)</p><p>A thorough introduction to NewSQL by Takahiro Kobayashi - From distributed DB architecture to use cases https://www.kspub.co.jp/book/detail/5419526.html</p><p>How AlloyDB for PostgreSQL works Google Cloud official blog - Intelligent storage for databases https://cloud.google.com/blog/ja/products/databases/alloydb-for-postgresql-intelligent-sc alable-storage</p><p>Aurora DSQL Vignette series Marc Brooker https://brooker.co.za/</p><p>Aurora PostgreSQL Limitless Database Amazon Aurora Official Documentation - Architecture Description https://docs.aws.amazon.com/ja_jp/AmazonRDS/latest/AuroraUserGuide/limitless-architec ture.html</p><p>Jepsen reports https://jepsen.io/</p><p>Qiita article explaining the advancedness of Amazon Aurora - No one will explain it so I will explain it https://qiita.com/kumagi/items/67f9ac0fb4e6f70c056d</p><p>Spanner under the hood</p><p>Understanding strict serializability and external consistency</p><p>https://cloud.google.com/blog/products/databases/strict-serializability-and-external-consi stency-in-spanner?hl=en</p><p>ScalarDB Consensus Commit Protocol ScalarDB official documentation - Commit protocol and Lazy Recovery explanation https://scalardb.scalar-labs.com/docs/latest/consensus-commit</p><p>Jepsen / TLA+ validation in ScalarDB scalar-jepsen repository, in scalardb repository tla+/consensus-commit https://github.com/scalar-labs/scalar-jepsen</p>

## Slide 48

<figure><a href="/reposts/0295/original.pdf#page=48"><img src="/reposts/0295/slide-48.webp" alt="Slide 48" width="1440" height="810" loading="lazy" /></a></figure>

<p>Thank You &amp; QA</p><p>● SNS / Contact: @bootjp</p><p>Thank you for listening.</p><p>If you have any questions/inquiries, please feel free to contact us on SNS!</p><p>@bootjp</p>
