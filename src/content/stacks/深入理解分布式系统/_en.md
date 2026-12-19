---
title: "深入理解分布式系统"
oneLiner: "Follow a log entry through a leadership change to distinguish replica agreement, client-visible consistency, and distributed transaction guarantees."
prerequisites: "Familiarity with database transactions, networking, basic data structures, and diagrams of log entries grouped by term."
readingApproach: "Read the terminology in Chapter 3, redraw Figures 4-37 and 4-38 one cell at a time, then examine transaction boundaries in Chapter 5’s Percolator example."
sourceDigest: "7a224c01ff4578e9ec01f85719da8607a58410f0c8d03b15d7e3a6512493544f"
---

## Extended Abstract

Three of five servers hold the same log entry. Can the leader report success to the client? Chapter 4 presents a deceptive case. The current term is 4, but the entry at index 3 dates from term 2. Despite the majority, a server carrying entries from term 3 could still win the next election and overwrite that entry.

Tang Weizhi separates three questions. How do replicas choose a common value? What order of reads and writes can clients observe? Which intermediate results can concurrent transactions see? Starting with assumptions about links, nodes, and time, the book introduces partitioning and replication, distinguishes consistency from isolation, and devotes separate chapters to consensus, distributed transactions, and event ordering.

Figure 4-37 adds a term 4 entry to each of the first three logs. Now the candidate whose log ends in term 3 cannot secure a vote from any of those servers. Comparing this diagram with the next one reveals precisely where a relaxed commit rule could fail. The final chapter returns to concrete systems including Bigtable, Dynamo, and Cassandra.

## Key Pillars

- **Election restrictions** require voters to compare the terms of the last entries first. Only a tie brings the indexes into play. A candidate with a longer log can still lose.
- **Indirect commitment** lets a leader commit an earlier prefix along with an entry from its own term once that entry reaches a majority.
- **Atomic commitment** concerns whether participants agree to commit or abort. Concurrency control separately constrains conflicts between transactions. Percolator illustrates how two-phase commit works with snapshot isolation.
- **Vector clocks** maintain one component per process. When neither event’s vector dominates the other, the events are concurrent.

## Distinctive Value & Scope

The treatment of Raft includes counterexamples and exercises that invite readers to test their reasoning about leadership changes, configuration changes, and progress. The final chapter uses classic systems to explain design decisions. Specific database behavior still needs checking against the version in use.
