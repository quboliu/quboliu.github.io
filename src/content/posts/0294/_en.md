---
author: "bootjp（上田義明）"
pubDatetime: 2026-12-10T06:13:34+00:00
timezone: "UTC"
title: "Why Do Cloud-Native Databases Separate Compute and Storage?"
contentType: "repost"
area: "distributed-systems"
lang: "en"
draft: false
featured: false
tags: ["repost", "bootjp", "distributed systems", "databases"]
description: "How scaling, component lifecycles and log application shape compute–storage boundaries."
sourceDigest: "94432b1ec77cc16446d6eef7f730df530c4e6fa0dd593c774361b7a7f197328a"
---

<aside class="source-note">

- bootjp（上田義明） · [クラウドネイティブなデータベースはなぜコンピュートとストレージを分離するのか](https://techblog.hacomono.jp/entry/2025/12/12/000000) · 2025-12-12

</aside>

<a href="/reposts/0294/20251211225428.png"><img loading="lazy" src="/reposts/0294/20251211225428.png" width="1200" height="675" alt="Compute and storage disaggregation in cloud-native databases" /></a>

<blockquote>

<p>This article is the 12th day article of <a href="https://qiita.com/advent-calendar/2025/hacomono"> hacomono Advent Calendar 2025 </a>.</p>

</blockquote>

<p>I am currently designing the future hacomono architecture at the Infrastructure Headquarters. <a href="https://x.com/bootjp">@bootjp</a> My name is.<br/> This year, we were designing a common internal event bus and designing/implementing the infrastructure for microservices.<br/>
</p>

<iframe src="https://speakerdeck.com/player/820a28a937bc4662bf896af302c65c50" title="Speaker Deck" style="width:100%;aspect-ratio:16/9;border:0" loading="lazy" allowfullscreen></iframe>

<p> 
<br/><br/> I&#x27;ve written articles like this before and I love things like distributed systems, distributed databases, and distributed storage.<br/>
</p>

<p><a href="https://techblog.hacomono.jp/entry/2024/12/18/000000">Challenges and solutions for consistent time handling in distributed systems - Learning from Spanner TiDB CockroachDB - hacomono TECH BLOG</a></p>

<p>I also write a doujinshi called ``Create and understand Raft-based Redis-compatible KVS with Go&#x27;&#x27;.<br/>
</p>

<p><a href="https://techbookfest.org/product/nvCYxrw1szsgJThN9HQTyd?productVariantID=wC0ZbcNHCPwUpPyk3TmTUX">Create and understand Raft-based Redis-compatible KVS using Go language: Buttonyan system</a></p>

<p> If you are interested, please take a look.<br/>
<br/></p>

## Introduction



<p>This time, I would like to write an article about the separation of computing and storage in modern databases called &quot;cloud-native databases.&quot; What was the motivation for this configuration, what are the benefits for users, and what are the trade-offs.</p>

### Definition of terms



<p>Compute Stateless calculation layer: This is the part responsible for &quot;calculation/processing&quot; in database processing. It uses CPU and memory to parse SQL, create execution plans, manage cache, etc. Importantly, this layer is designed to be stateless. Even if this node fails, the persisted data itself will not be lost.<br/> Storage Stateful storage layer: This is the part that actually “persists” (saves) the data. This is the &quot;Source of Truth&quot; of the system. Cloud-native DB uses distributed file systems and object storage, not just disks, and functions as a &quot;stateful&quot; and highly reliable layer that is responsible for self-healing functions and data multiplexing.</p>

### What is a cloud-native database?



<p>What is a cloud-native database?<br/> Cloud Native is defined by the Cloud Native Computing Foundation as follows:</p>

<blockquote>

<p><strong>CNCF Cloud Native Definition v1.1</strong></p>

<p>Cloud-native technologies include public clouds, private clouds, hybrid clouds, etc.<strong>modern and dynamic environment</strong>In,<strong>Give your organization the power to build and run scalable applications.</strong> Typical examples of this approach include containers, service meshes, microservices, immutable infrastructure, and declarative APIs.</p>

<p>With these methods,<strong>Delivers loosely coupled systems that are resilient, manageable, and observable</strong>I will. <strong><strong>By combining these with robust automation,</strong>Engineers can make impactful changes frequently and predictably with minimal effort.</strong></p>

<p>The Cloud Native Computing Foundation hopes to foster and maintain an ecosystem of open source, vendor-neutral projects to encourage adoption of this paradigm. We democratize cutting-edge patterns and make these innovations available to everyone.</p>

<p><a href="https://github.com/cncf/toc/blob/main/DEFINITION.md#%E6%97%A5%E6%9C%AC%E8%AA%9E%E7%89%88">https://github.com/cncf/toc/blob/main/DEFINITION.md#Japanese version</a></p>

<p>*Emphasis is by the author.</p>

</blockquote>

<p>The following are the elements that I think are important when talking about cloud-native databases.</p>

<ul>

<li>

<p>modern and dynamic environment</p>

</li>

<li>

<p>Give your organization the power to build scalable applications</p>

</li>

<li>

<p>Delivers loosely coupled systems that are resilient, manageable, and observable</p>

</li>

<li>

<p>Make impactful changes frequently and predictably with minimal effort.</p>

</li>

</ul>

<p>This means providing the ability to build applications that can dynamically scale, whether in public or private clouds, and loosely coupled systems that are resilient, manageable, and observable, and that allow impactful changes to be made with minimal effort.<br/> In this article, we will refer to a database that combines these elements as a cloud-native database.<br/> More specifically, RDBMS used by so-called normal applications (Online Transaction Processing) refers to Amazon Aurora, Amazon Aurora DSQL, Cloud Spanner, TiDB (TiKV), Neon, Cloud AlloyDB, etc.<br/> In the field of analytics (Online Analytical Processing), we believe that Databricks, Snowflake, Cloud BigQuery, Amazon Athena, etc. are equivalent.<br/> In this article, we will delve into the RDBMS that applications use as data stores.</p>

### The world before cloud-native databases



<p>Conventional databases generally have a tightly coupled design in which the CPU, memory, and local disk are all housed in a single casing called a ``DB server.&#x27;&#x27;<br/> RDBMSs on on-premises physical servers and virtual machines in the early cloud era basically operated with the design that if that machine went down, that machine&#x27;s disks would also become inaccessible. Therefore, many people have prepared a secondary system using replication and have built a failover system.<br/> Later, the storage layer was consolidated into network storage (SAN, AWS EBS, etc.), and computational resources and storage space began to be physically separated. However, the mainstream architecture was still one in which one DB instance mounted one volume.<br/> As mentioned in Google&#x27;s AlloyDB introduction article, in recent years, storage has evolved from simply being used externally to becoming an &quot;intelligent storage layer that understands database logic.&quot;<br/>
</p>

<figure>

<a href="/reposts/0294/20251211183602.png"><img loading="lazy" src="/reposts/0294/20251211183602.png" width="800" height="636" alt="AlloyDB storage architecture" /></a>

<figcaption>

<p>Source: <a href="https://cloud.google.com/blog/ja/products/databases/alloydb-for-postgresql-intelligent-scalable-storage"> How AlloyDB for PostgreSQL works: Database-aware intelligent storage </a></p>

</figcaption>

</figure>

<p>As you can see from the image of AlloyDB, in recent years there has been a shift towards not only scaling storage, but also storage tiers that are optimized for databases.<br/> This is not limited to AlloyDB, but the same design philosophy can be seen in Amazon Aurora, Amazon Aurora DSQL, Cloud Spanner, TiDB (TiKV), and Neon.<br/> I will explain the details later, but this approach has been taken to adapt to a loosely coupled and scalable environment.<br/> In what follows, we will focus on the design motivation of ``why separate compute and storage?&#x27;&#x27; and organize it from the perspectives of scalability, loose coupling, lifecycle, and distributed consensus algorithms, using Aurora / Spanner / TiDB / Aurora DSQL / Neon as specific examples.<br/> Also, as another background for writing this article, I would like to touch on the concern that ``separating storage will worsen latency and throughput.&#x27;&#x27;<br/>
<br/></p>

## Issue background requiring separation



### Less load and faster when adding nodes



<p>Imagine the steps of adding a read replica in a traditional architecture. You must transfer snapshots from the primary node and apply subsequent differential logs to catch up. When the DB size is several TB, this process takes several hours and continues to consume network bandwidth and primary node I/O.<br/> Additionally, during transfer, the primary node was under load, potentially impacting the performance of production traffic.<br/> On the other hand, in a separate compute and storage architecture, new replica nodes only need to connect to the shared storage tier. No physical copy of data is required. Adding nodes can be completed in minutes or seconds, as data can be accessed instantly by referencing the storage layer metadata. The load on the primary node is also minimal, making it possible to scale out without worrying about production impact.</p>

### Granular scaling management



<p>In traditional architectures, it was possible to scale storage capacity independently by using network storage such as EBS. However, in a design where each DB instance has its own storage volume, challenges remain in the form of data copy time and load when adding a new read replica, as mentioned in the previous section.<br/> In an architecture that completely separates compute and storage, compute nodes are stateless. This means new nodes can simply connect to the shared storage layer and access data immediately without having to wait for data to be copied or synchronized. This allows you to add new read replicas in seconds to minutes for sudden spikes in read load, providing granular and fast scaling.<br/>
<br/> For example, with Amazon Aurora, all compute nodes reference the same distributed storage tier, so adding read replicas is instantaneous. Scaling agility is greatly improved because there is no need to transfer snapshots of the entire database as in the past.<br/>
<br/></p>

### Separation of different life cycles



<p>In traditional architectures, compute resources (CPU/memory) and storage were tightly coupled, making it difficult to manage the life cycles of both independently.<br/> For example, even when scaling out instances to accommodate a temporary increase in load, storage associated with each instance must also be prepared, resulting in wasted resources.<br/> One of the important definitions of cloud native is &quot;scaling in a dynamic environment.&quot; We believe this means that we can flexibly increase or decrease compute resources depending on the load.<br/> On the other hand, the required storage capacity is determined by the amount of data in the application and has no direct relationship with load fluctuations. This asymmetry is a major motivation for separating the compute and storage lifecycles.<br/> Separating compute and storage allows you to manage their lifecycles independently.</p>

<ul>

<li>

<p>Compute lifecycle: Add read replicas in minutes during peak times and reduce them as soon as the load drops. Compute nodes are stateless, so startup and shutdown costs are low, and you can optimize costs by running them only as needed.</p>

</li>

<li>

<p>Storage lifecycle: Expands in stages as data volume increases, and once reserved capacity is maintained unless deleted. The storage tier is always on and remains accessible from all compute nodes.</p>

</li>

</ul>

<p>This separation makes it possible for Amazon Aurora, for example, to temporarily add read replicas for nightly batch processing and remove them immediately after the processing is complete. With conventional architectures, this kind of flexible operation was not practical because data copying was required when adding a replica.<br/> Systems like Aurora Serverless v2 and Neon also implement the concept of &quot;zero scaling capacity&quot; or &quot;Scale to Zero,&quot; in which compute nodes are completely stopped and automatically started only when accessed. This design is possible because compute and storage are completely independent.</p>

<p><a href="https://aws.amazon.com/jp/about-aws/whats-new/2024/11/amazon-aurora-serverless-v2-scaling-zero-capacity/"> Amazon Aurora Serverless v2 supports scaling to zero capacity - AWS </a> <a href="https://docs.aws.amazon.com/ja_jp/AmazonRDS/latest/AuroraUserGuide/aurora-serverless-v2-auto-pause.html"> Aurora Serverless v2 scales to zero ACU with automatic pause and resume - Amazon Aurora </a> <a href="https://neon.com/docs/introduction/scale-to-zero"> Scale to Zero - Neon Docs </a></p>

## Review of design due to storage separation



<p>Separating compute and storage required a fundamental redesign of the architecture. Of particular importance are the handling of logs and the migration of distributed agreements.<br/> A separate compute and storage architecture significantly changes the assumptions of traditional database design. Of particular importance is to eliminate change log replication methods such as WAL (Write-Ahead Log) and Binlog at the compute layer, and instead adopt distributed consensus algorithms at the storage layer.<br/> The redesign is then done on building blocks that are designed to be loosely coupled and scale.</p>

<blockquote>

<p><em> 💡Tips: <strong> Eliminating bottlenecks with &quot;Log is the Database&quot; </strong> </em></p>

<p>Another important turning point in the review of the <em> design was a change in the way we think about ``what should be sent to the network.&#x27;&#x27; </em></p>

<p><em> In traditional replication such as PostgreSQL, in addition to transferring the WAL (change log), it is also necessary to write the entire changed page data (Full Page Write) to disk during periodic checkpoint processing, which became a bottleneck that put pressure on network bandwidth. </em></p>

<p><em> In contrast, cloud native databases such as Aurora and Neon adopt the philosophy of &quot;Log is the Database.&quot; This is an approach that only transfers &quot;log records (change differences)&quot; from the compute node to the storage layer, leaving the generation and merging of page data to the storage layer. </em></p>

<p><em> This eliminates heavy page data transfers from the network and achieves high throughput that offsets the impact of communication latency in isolated architectures. </em> <br/></p>

</blockquote>

### Move distributed consensus to the storage layer



<p>In traditional databases, the logic for data replication and distributed consensus is implemented in the compute layer (DB instance). For example, in PostgreSQL streaming replication and MySQL group replication, each DB instance is responsible for sending, receiving, and applying WAL and Binlog, ensuring data consistency across multiple nodes.<br/> However, a separate compute and storage architecture allows for more efficient data management by gradually shifting responsibility for this distributed agreement to the storage layer.<br/> Using Amazon Aurora as an example, the storage layer itself implements log enforcement and quorum-based replication, with a write being considered successful if it is acknowledged by a majority of nodes across six copies across three Availability Zones.<br/> This design frees Compute nodes (DB instances) from complex replication management and allows them to focus on their primary role, such as SQL execution and transaction management.<br/> This approach makes Compute nodes lighter and allows for faster scaling.<br/> A detailed explanation will be given later, but the following is a specific implementation example.</p>

<ul>

<li>

<p>Amazon Aurora DSQL: A distributed SQL database that spans multiple regions and achieves high availability through distributed agreements at the storage layer.</p>

</li>

<li>

<p>TiDB: Separates the SQL front end (TiDB Server) and Raft-based distributed KVS (TiKV), allowing independent scaling of compute and storage.</p>

</li>

<li>

<p>AlloyDB: A PostgreSQL-compatible database with an intelligent storage layer responsible for log application and distributed consensus, offloading compute nodes.</p>

</li>

<li>

<p>Neon: Paxos-based distributed consensus at the storage layer ensures data consistency and availability while reducing the weight of compute nodes.</p>

</li>

</ul>

<blockquote>

<p><strong> 💡Tips: Regarding Raft distributed consensus used in NewSQL and etcd </strong></p>

<p>There is a distributed consensus algorithm called Raft Consensus Algorithm that is used in part of the distributed database that provides strong consistency called NewSQL and in etcd used in Kubernetes. There are slides that explain the mechanism, merits, and strengths/disadvantages of Raft Consensus Algorithm, so please take a look.</p>

<p><a href="https://speakerdeck.com/hacomono/the-mechanism-behind-newsql-and-distributed-databases-raft-understanding-and-learning-the-mechanism-strengths-and-weaknesses"> Raft&#x27;s mechanism that supports NewSQL and distributed databases - Understanding and knowing the mechanism - its strengths and weaknesses </a> <br/></p>

</blockquote>

### Utilizing highly durable cloud storage infrastructure



<p>Many cloud-native databases utilize highly durable cloud storage infrastructure (object storage or distributed file systems) as a persistence layer.<br/> These foundations automatically replicate data across multiple Availability Zones and provide extremely high durability. In traditional databases, each DB instance stores data on local disks or EBS volumes, ensuring redundancy through replication, but this method incurs storage costs for each instance and increases management complexity.<br/> In an architecture that separates compute and storage, by storing WAL and snapshots in cloud-based storage, ensuring durability can be delegated to the infrastructure side.<br/> For example, Neon uses Amazon S3 (object storage) and AlloyDB uses Google&#x27;s Colossus (distributed file system) to implement a mechanism to continuously protect the database change log (WAL). This allows data to be quickly restored from logs in the event of a failure, making it possible to achieve both cost efficiency and reliability.<br/>
</p>

<figure>

<a href="/reposts/0294/20251211183557.png"><img loading="lazy" src="/reposts/0294/20251211183557.png" width="800" height="354" alt="Neon architecture" /></a>

<figcaption>

<p>Source: <a href="https://neon.com/docs/introduction/architecture-overview"> Neon architecture </a></p>

</figcaption>

</figure>

<p>The use of large-scale distributed storage also makes it easier to implement advanced features such as point-in-time recovery and branching (branching the database from any point in time).<br/>
<br/></p>

## how is it separated



### Amazon Aurora



<p>Amazon Aurora is a leading cloud-native database implementation that achieves separation of compute and storage. The biggest feature of Aurora is that it has a shared distributed storage layer that spans three availability zones under each DB instance (compute layer).<br/> This storage tier employs quorum-based replication, which replicates data as six copies and considers a success as confirmed by a majority of nodes.</p>

<blockquote>

<p><strong> <em> 💡Tips: Why Aurora has 6 copies </em> </strong></p>

<p><em> By the way, the reason why there are 6 copies is because the design requires confirmation from the majority of 4 nodes for writing, so it can withstand failures of up to 2 nodes. By having two copies in each of three Availability Zones, if one entire AZ is lost, four copies in the remaining two AZs can satisfy write quorum. </em></p>

<p><strong> <em> 💡Tips: &quot;Agreement&quot; and &quot;Quorum&quot; in Aurora </em> </strong></p>

<p><em> This article uses the term &quot;distributed consensus&quot; for convenience, but strictly speaking, its implementation differs depending on the database. </em></p>

<p><em> While TiKV and CockroachDB use the Raft protocol to perform full distributed consensus from leader selection to log replication, Amazon Aurora&#x27;s approach is slightly different. In Aurora, a single Writer instance determines the order of transactions, but uses the concept of &quot;Quorum&quot; to ensure the durability of writes to storage. </em></p>

<p><em> This mechanism, in which a successful write response (Ack) from 4 out of 6 copies (more than half) is regarded as persistence, is a type of consensus building in a broad sense, but it is often called ``Quorum-based replication&#x27;&#x27; to distinguish it from leaderless distributed consensus algorithms. </em></p>

</blockquote>

<figure>

<a href="/reposts/0294/20251211183556.png"><img loading="lazy" src="/reposts/0294/20251211183556.png" width="800" height="523" alt="Amazon Aurora database cluster" /></a>

<figcaption>

<p>Source: <a href="https://docs.aws.amazon.com/ja_jp/AmazonRDS/latest/AuroraUserGuide/Aurora.Overview.html"> Amazon Aurora DB cluster </a></p>

</figcaption>

</figure>

<ul>

<li>

<p><a href="https://docs.aws.amazon.com/ja_jp/AmazonRDS/latest/AuroraUserGuide/Aurora.Overview.html"> Amazon Aurora DB cluster - Amazon Aurora </a></p>

</li>

<li>

<p><a href="https://docs.aws.amazon.com/AmazonRDS/latest/AuroraUserGuide/CHAP_AuroraOverview.html">What is Amazon Aurora? - Amazon Aurora</a></p>

</li>

</ul>

### Spanner



<p>Google Spanner is a globally distributed relational database that leverages compute and storage separation as well as a unique precision time handling technology called the TrueTime API.<br/> A distinctive feature of Spanner&#x27;s architecture is that the compute node &quot;Spanserver&quot; becomes a participant in the Paxos group and is responsible for consensus building.<br/> Each Spanserver manages shards of data called &quot;tablets&quot;. Spanserver generates transaction logs (WAL) and uses the Paxos algorithm to reach consensus among multiple replicas. The agreed logs and data are then written to the persistence layer, a distributed file system called Colossus.<br/> In other words, in Spanner, the roles are divided into a ``stateful compute layer that handles distributed agreements and transaction management,&#x27;&#x27; and a ``storage layer (Colossus) that simply stores files with high durability.&#x27;&#x27; This makes it possible to separate the scale of computing resources from ensuring data persistence and durability.</p>

<blockquote>

<p>💡Tips: <strong> A side note on TrueTime API </strong></p>

<p>The essence of the TrueTime API is that it can accurately handle clock fluctuations between nodes. In a distributed system, each node&#x27;s clock may vary slightly, but the TrueTime API returns the current time as a time interval ([earliest, latest]) that is guaranteed to contain the correct time, rather than a single value. This design allows Spanner to order globally distributed transactions and guarantee external consistency. Time synchronization with GPS satellites and atomic clocks is an implementation means to keep this time interval as small as possible, and the essential value of the TrueTime API is that it explicitly models clock uncertainty and incorporates it into distributed transaction processing.</p>

<p>I touched on the TrueTime API and the challenges of handling time in distributed systems in last year&#x27;s advent calendar, so if you are interested, please read it. </p>

<p><a href="https://techblog.hacomono.jp/entry/2024/12/18/000000">Challenges and solutions for consistent time handling in distributed systems - Learning from Spanner TiDB CockroachDB - hacomono TECH BLOG</a></p>

</blockquote>

### TiDB



<p>With TiDB, the SQL front end (TiDB server) and TiKV, a distributed KVS using Raft, are separated.<br/> The TiDB server operates as a stateless compute layer that receives SQL queries from clients, optimizes them, and creates execution plans. On the other hand, TiKV uses Raft Consensus Algorithm to form a storage layer consisting of three or more replicas, which is responsible for data persistence and distributed consensus.<br/> This separation allows TiDB to scale the compute tier horizontally while independently ensuring fault tolerance for the storage tier.<br/>
</p>

<figure>

<a href="/reposts/0294/20251211183559.png"><img loading="lazy" src="/reposts/0294/20251211183559.png" width="800" height="427" alt="TiDB architecture" /></a>

<figcaption>

<p>Source: <a href="https://docs.pingcap.com/ja/tidb/stable/tidb-architecture/"> TiDB Architecture </a></p>

</figcaption>

</figure>

<ul>

<li>

<p><a href="https://docs.pingcap.com/ja/tidb/stable/tidb-architecture/">TiDB Architecture | TiDB Docs</a></p>

</li>

<li>

<p><a href="https://docs.pingcap.com/ja/tidb/stable/tidb-storage/">TiDB Storage | TiDB Docs</a></p>

</li>

</ul>

### Amazon Aurora DSQL



<p>Amazon Aurora DSQL is a distributed SQL database that became generally available in December 2024. While traditional Aurora focused on separating compute and storage within a single region, Aurora DSQL enables highly consistent transaction processing not only within a single region but across multiple regions. It is designed to handle both writes and reads in all regions.<br/> The biggest feature of Aurora DSQL is its architecture that uses a unique distributed transaction log called a journal.<br/> A journal is a distributed storage system that manages transaction logs, with journal nodes located in each region responsible for data persistence and replication. In traditional Aurora, the storage layer within a single region performs quorum-based replication, but in DSQL, the journal layer provides synchronous replication between regions.<br/> DSQL also provides strong ACID-compliant consistency while enabling automatic failover with no data loss in the event of a region failure. This is because the journal tier synchronously replicates transaction logs across multiple regions, ensuring that you can read the latest, consistent state from any region.<br/>
</p>

<figure>

<a href="/reposts/0294/20251211183558.png"><img loading="lazy" src="/reposts/0294/20251211183558.png" width="800" height="531" alt="Aurora DSQL architecture (1)" /></a>

<figcaption>

<p>Source: <a href="https://aws.amazon.com/jp/blogs/news/introducing-amazon-aurora-dsql/">https://aws.amazon.com/jp/blogs/news/introducing-amazon-aurora-dsql/</a></p>

</figcaption>

</figure>

<figure>

<a href="/reposts/0294/20251211183601.png"><img loading="lazy" src="/reposts/0294/20251211183601.png" width="800" height="535" alt="Aurora DSQL architecture (2)" /></a>

<figcaption>

<p>Source: <a href="https://aws.amazon.com/jp/blogs/news/introducing-amazon-aurora-dsql/">https://aws.amazon.com/jp/blogs/news/introducing-amazon-aurora-dsql/</a></p>

</figcaption>

</figure>

<ul>

<li>

<p><a href="https://aws.amazon.com/jp/blogs/news/introducing-amazon-aurora-dsql/"> Introducing Amazon Aurora DSQL | Amazon Web Services Blog </a></p>

</li>

<li>

<p><a href="https://brooker.co.za/blog/2024/12/06/inside-dsql-cap.html">DSQL Vignette: Wait! Isn&#x27;t That Impossible? - Marc&#x27;s Blog</a></p>

</li>

</ul>

<blockquote>

<p>💡Tips: <strong> About the claim that Aurora DSQL avoids distributed consensus </strong></p>

<p>What&#x27;s interesting is that Aurora DSQL explains in its official documentation that it &quot;avoids distributed consensus algorithms.&quot; This suggests that the journal layer design reduces the multiple rounds of communication required by traditional distributed consensus protocols (Paxos, Raft, etc.), resulting in more efficient replication.</p>

<p>The distributed consensus function itself may still be included in the internal implementation of the Journal layer, but from the perspective of the compute layer, it appears that transactions with strong consistency can be executed without being aware of a complex consensus process.</p>

</blockquote>

## Performance concerns and tradeoffs with separating compute and storage



<p>Some may be concerned that separating compute and storage will reduce performance due to I/O occurring over the network.<br/> Overhead due to network latency exists, and even when using distributed consensus algorithms (Paxos or Raft), additional rounds of communication are required to reach consensus among multiple nodes, and this also manifests itself as latency overhead in database performance.<br/> In reality, despite these latency overheads, many cloud-native databases can match or even outperform traditional monolithic architectures. (At least there are many papers that claim this.)<br/>
</p>

<figure>

<a href="/reposts/0294/20251211183600.png"><img loading="lazy" src="/reposts/0294/20251211183600.png" width="800" height="543" alt="Amazon Aurora cloud-native relational database design" /></a>

<figcaption>

<p>Source: <a href="https://pages.cs.wisc.edu/~yxy/cs764-f20/papers/aurora-sigmod-17.pdf"> Amazon Aurora: Design Considerations for High Throughput Cloud-Native Relational Databases </a></p>

</figcaption>

</figure>

<p>This is due to several technical improvements. First, the storage layer is specifically optimized, enabling highly parallel I/O processing that is not tied to a single compute node.<br/> Of course, in addition to the separation of compute and storage, various optimizations have been made, including optimization for parallel processing.<br/> Additionally, the compute layer employs an aggressive caching strategy to keep frequently accessed data in memory, reducing the frequency of network I/O itself. AlloyDB and Neon significantly improve read performance by providing an intelligent caching layer.<br/> The key is to evaluate this architecture in terms of tradeoffs. There is network overhead due to the separation of compute and storage, and communication overhead due to distributed consensus algorithms, which worsens latency.<br/> However, the benefits you receive in return are enormous.</p>

<ul>

<li>

<p>Scalability: Compute resources can be scaled independently to respond flexibly to fluctuations in demand.</p>

</li>

<li>

<p>Availability: Compute and storage can handle failures independently, increasing overall system reliability</p>

</li>

<li>

<p>Operational efficiency: Instances can be added or deleted without data copying, significantly reducing operational costs.</p>

</li>

<li>

<p>Cost-optimized: You only pay for the resources you use, making Serverless configurations even more cost-effective</p>

</li>

</ul>

<p>As a result, the overhead of compute and storage separation and distributed consensus algorithms is absorbed by overall architecture optimizations (parallelism, caching, high-speed networking).<br/> And practical benefits such as scalability, availability, operational efficiency, and cost optimization provide value that outweighs these overheads in many use cases.<br/> On the other hand, workloads with strict latency requirements should be considered. For example, in applications that require millisecond-level latency, such as advertising distribution, real-time trading systems, and high-frequency trading, network overhead may be unacceptable.<br/> In these cases, a traditional monolithic architecture or design that colocates compute and storage on the same node may be a better choice.<br/>
<br/></p>

## Summary



<p>At the beginning, I listed the following elements as important in the CNCF&#x27;s definition of cloud native: ``a modern and dynamic environment,&#x27;&#x27; ``scalable,&#x27;&#x27; ``a resilient and loosely coupled system,&#x27;&#x27; and ``make impactful changes with minimal effort.&#x27;&#x27;<br/> When trying to achieve these goals, with traditional &quot;architectures in which compute and storage are tightly coupled,&quot; physical data constraints (copy time, disk capacity, collateral damage in the event of a failure) inevitably became a bottleneck, making it difficult to achieve dynamic scaling and loose coupling.<br/> In other words, the recent separation of compute and storage in databases was a necessary architectural development to implement cloud-native characteristics into databases.</p>

<ul>

<li>

<p>To be “dynamic and scalable”: </p>

<ul>

<li>

<p>By freeing compute from the constraints of physical copies of data and making it stateless, we have realized the ability to add instances in seconds and Serverless (Scale to Zero).</p>

</li>

</ul>

</li>

<li>

<p>To be “resilient and loosely coupled”: </p>

<ul>

<li>

<p>By delegating the responsibility for distributed consensus and repair to the storage layer, we built a robust system that allows data to remain alive even when compute is down, and vice versa.</p>

</li>

</ul>

</li>

<li>

<p>To make “impactful changes with minimal effort”: </p>

<ul>

<li>

<p>Infrastructure-impacting changes such as adding read replicas and disaster recovery, which traditionally required hours of data copying and careful failover procedures, have been transformed into low-cost, predictable tasks such as simply connecting compute nodes.</p>

</li>

</ul>

</li>

</ul>

## hacomono is recruiting engineers



<p>hacomono is actively recruiting engineers who have a deep understanding of the philosophy behind architecture, as explained in this article, and who can select the optimal technology while considering trade-offs.<br/> We are looking for people who can not just ``use new technology,&#x27;&#x27; but also understand ``why a certain architecture was chosen&#x27;&#x27; and ``what problem they are trying to solve,&#x27;&#x27; and can make judgments based on the company&#x27;s business requirements and technical constraints.<br/> If you are interested in cloud-native system design and like thinking deeply about distributed systems and database architecture, why not work with us at hacomono&#x27;s Infrastructure Headquarters?<br/> Please see the recruitment information below for details. <br/><br/>
</p>

<p><a href="https://open.talentio.com/r/1/c/hacomono/embed/pages/104999">hacomono Inc. | Platform Architect</a></p>

<p><a href="https://open.talentio.com/r/1/c/hacomono/embed/pages/113518">hacomono Co., Ltd. | Service infrastructure engineer</a></p>

## References



<ul>

<li>

<p><a href="https://dl.acm.org/doi/10.1145/3035918.3056101">Amazon Aurora | Proceedings of the 2017 ACM International Conference on Management of Data</a></p>

</li>

<li>

<p><a href="https://dl.acm.org/doi/abs/10.1145/3183713.3196937">Amazon Aurora | Proceedings of the 2018 International Conference on Management of Data</a></p>

</li>

<li>

<p><a href="https://research.google/pubs/spanner-googles-globally-distributed-database-2">Spanner: Google&#x27;s Globally-Distributed Database</a></p>

</li>

<li>

<p><a href="https://neon.com/docs/introduction/architecture-overview">Neon architecture - Neon Docs</a></p>

</li>

<li>

<p><a href="https://cloud.google.com/blog/ja/products/databases/alloydb-for-postgresql-intelligent-scalable-storage"> How AlloyDB for PostgreSQL works: Database-aware intelligent storage | Google Cloud Official Blog </a></p>

</li>

<li>

<p><a href="https://docs.aws.amazon.com/AmazonRDS/latest/AuroraUserGuide/Concepts.AuroraHighAvailability.html">High availability for Amazon Aurora - Amazon Aurora</a></p>

</li>

<li>

<p><a href="https://docs.pingcap.com/ja/tidb/stable/tidb-architecture/">TiDB Architecture | TiDB Docs</a></p>

</li>

<li>

<p><a href="https://docs.pingcap.com/ja/tidb/stable/tidb-storage/">TiDB Storage | TiDB Docs</a></p>

</li>

<li>

<p><a href="https://aws.amazon.com/jp/blogs/news/amazon-aurora-dsql-is-now-generally-available/"> Amazon Aurora DSQL now generally available | Amazon Web Services Blog </a></p>

</li>

<li>

<p><a href="https://aws.amazon.com/jp/blogs/database/everything-you-dont-need-to-know-about-amazon-aurora-dsql-part-4-dsql-components/">Everything you don’t need to know about Amazon Aurora DSQL: Part 4 – DSQL components | AWS Database Blog</a></p>

</li>

<li>

<p><a href="https://qiita.com/kumagi/items/67f9ac0fb4e6f70c056d"> No one will explain the advancedness of Amazon Aurora, so I will explain it #AWS - Qiita </a></p>

</li>

<li>

<p><a href="https://docs.aws.amazon.com/ja_jp/AmazonRDS/latest/AuroraUserGuide/aurora-serverless-v2-auto-pause.html"> Aurora Serverless v2 scales to zero ACU with automatic pause and resume - Amazon Aurora </a></p>

</li>

<li>

<p><a href="https://neon.com/docs/introduction/scale-to-zero">Scale to Zero - Neon Docs</a></p>

</li>

<li>

<p><a href="https://docs.aws.amazon.com/ja_jp/AmazonRDS/latest/AuroraUserGuide/Aurora.Overview.html"> Amazon Aurora DB cluster - Amazon Aurora </a></p>

</li>

<li>

<p><a href="https://docs.aws.amazon.com/AmazonRDS/latest/AuroraUserGuide/CHAP_AuroraOverview.html">What is Amazon Aurora? - Amazon Aurora</a></p>

</li>

<li>

<p><a href="https://aws.amazon.com/jp/about-aws/whats-new/2024/11/amazon-aurora-serverless-v2-scaling-zero-capacity/"> Amazon Aurora Serverless v2 supports scaling to zero capacity - AWS </a></p>

</li>

<li>

<p><a href="https://aws.amazon.com/jp/blogs/news/introducing-amazon-aurora-dsql/"> Introducing Amazon Aurora DSQL | Amazon Web Services Blog </a></p>

</li>

</ul>
