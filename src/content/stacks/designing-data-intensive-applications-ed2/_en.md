---
title: "Designing Data-Intensive Applications"
subtitle: "The Big Ideas Behind Reliable, Scalable, and Maintainable Systems"
oneLiner: "Following a write through replicas, indexes, and caches reveals which delays an application can tolerate and which errors permanently compromise data integrity."
prerequisites: "Experience building web applications and familiarity with relational databases and SQL. A basic grasp of TCP and HTTP helps."
readingApproach: "Start with the social network in Chapter 2. Compare the guarantees for transactions and individual operations in Chapters 8 and 10, then draw timelines for index rebuilds and request retries in Chapters 12 and 13."
sourceDigest: "b6285aafa1b187eb80753c9410ce5d69fdcd059c3e1b0caca40d2e02e87cc4f3"
---

## Extended Abstract

Two clients update the same record. Each writes to the database first and the search index second. The database sees A followed by B. The index sees B followed by A. All four writes succeed, yet the systems disagree indefinitely. The example illustrates the distinction between timeliness and integrity. A lagging replica can catch up. Waiting cannot repair a discrepancy caused by applying the writes in opposite orders.

Kleppmann and Riccomini start with workloads and reliability requirements. They show how data models, storage layouts, and encodings shape query costs and the ease of evolving a system. With replication and sharding, transactions can span machines and encounter partial failures. A timeout cannot establish that a leader has crashed. Consensus protocols such as Raft rely on majority confirmation for writes, so a minority cannot commit independently. The second edition explores how batch jobs can reprocess historical data in object stores and how event streams keep derived views current. The final chapter asks how predictions can reinforce bias and how much choice users have over data collection.

The authors compare designs under the same workload. Assembling a social network’s home timeline on demand makes every refresh merge posts. Precomputing timelines can turn one celebrity post into millions of writes. Given the skewed distribution of follower counts, Chapter 2 suggests delivering most posts to followers’ timelines in advance and merging in celebrity posts at read time.

## Key Pillars

- **Log-structured merge trees** batch writes into sorted files. Background compaction consumes bandwidth, and a lookup for one key may have to check several files.
- **Snapshot isolation** lets two doctors each see a colleague on duty and take themselves off call. Their transactions update different rows, yet together they leave the shift uncovered, an anomaly called write skew.
- **Serializability** requires transactions to have the effect of some serial execution. Linearizability requires each operation on an individual object to appear to take effect at a single instant between invocation and response.
- **Change data capture** lets an index start from a consistent snapshot and follow changes from the corresponding log position, avoiding the ordering race between independent client writes.

## Distinctive Value & Scope

Chapter 13 follows correctness all the way to the client. When a transfer times out, carrying the same request ID through a retry lets a database uniqueness constraint prevent a second debit. That path crosses several components. Verifying a particular product’s isolation behavior and performance still calls for its documentation and tests with the intended workload.
