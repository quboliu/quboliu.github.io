---
title: "深入理解分布式系统"
oneLiner: "Follow a log entry through a leadership change to distinguish replica agreement, client-visible consistency, and distributed transaction guarantees."
prerequisites: "Familiarity with database transactions, networking, basic data structures, and diagrams of log entries grouped by term."
readingApproach: "Read the terminology in Chapter 3, redraw Figures 4-37 and 4-38 one cell at a time, then examine transaction boundaries in Chapter 5’s Percolator example."
sourceDigest: "cb079f43f04a236d121c33986147b176ee4c5ac3b217b005a50e173a544adfe2"
---

## Book Abstract

Three of five servers hold the same log entry. Can the leader report success to the client? Chapter 4 presents a deceptive case. The current term is 4, but the entry at index 3 dates from term 2. Despite the majority, a server carrying entries from term 3 could still win the next election and overwrite that entry.

Tang Weizhi separates three questions. How do replicas choose a common value? What order of reads and writes can clients observe? Which intermediate results can concurrent transactions see? Starting with assumptions about links, nodes, and time, the book introduces partitioning and replication, distinguishes consistency from isolation, and devotes separate chapters to consensus, distributed transactions, and event ordering.

Figure 4-37 adds a term 4 entry to each of the first three logs. Now the candidate whose log ends in term 3 cannot secure a vote from any of those servers. Comparing this diagram with the next one reveals precisely where a relaxed commit rule could fail. The final chapter returns to concrete systems including Bigtable, Dynamo, and Cassandra. The treatment of Raft includes counterexamples and exercises that invite readers to test their reasoning about leadership changes, configuration changes, and progress. The final chapter uses classic systems to explain design decisions. Specific database behavior still needs checking against the version in use.

## Mental Models

- **Draw a log matrix**: Use one row per server and one column per index. Put terms in the cells.
- **Test the next election**: Remove the leader immediately and count potential votes for each candidate.
- **Identify the guarantee**: Ask separately about replica agreement, transaction visibility and a common commit outcome.

## Core Theses

- **Log freshness**: Election restrictions require voters to compare the terms of the last entries first. Only a tie brings the indexes into play. A candidate with a longer log can still lose.
- **Committing a prefix**: Indirect commitment lets a leader commit an earlier prefix along with an entry from its own term once that entry reaches a majority.
- **Commit and isolation**: Atomic commitment concerns whether participants agree to commit or abort. Concurrency control separately constrains conflicts between transactions. Percolator illustrates how two-phase commit works with snapshot isolation.
- **Detecting concurrency**: Vector clocks maintain one component per process. When neither event’s vector dominates the other, the events are concurrent.

## Chapter Guide

1. **Chapter 1 — Getting to Know Distributed Systems**: Weigh the benefits of cooperation against uncertainty from partial failure.
2. **Chapter 2 — Distributed System Models**: Thought experiments isolate assumptions about links, nodes and timing.
3. **Chapter 3 — Foundations of Distributed Data**: Partitioning and replication motivate a distinction between consistency and isolation.
4. **Chapter 4 — Distributed Consensus**: Compare protocols and test Raft commitment rules against election counterexamples.
5. **Chapter 5 — Distributed Transactions**: Trace atomic commitment and concurrency control through Percolator transactions.
6. **Chapter 6 — Time and Event Ordering**: Move from physical clock synchronization to vector clocks and snapshots.
7. **Chapter 7 — Case Studies**: Compare coordination and storage choices in ZooKeeper, Bigtable and Dynamo.
