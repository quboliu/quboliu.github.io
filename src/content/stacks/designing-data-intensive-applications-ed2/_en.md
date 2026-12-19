---
title: "Designing Data-Intensive Applications"
subtitle: "The Big Ideas Behind Reliable, Scalable, and Maintainable Systems"
oneLiner: "Following a write through replicas, indexes, and caches reveals which delays an application can tolerate and which errors permanently compromise data integrity."
prerequisites: "Experience building web applications and familiarity with relational databases and SQL. A basic grasp of TCP and HTTP helps."
readingApproach: "Start with the social network in Chapter 2. Compare the guarantees for transactions and individual operations in Chapters 8 and 10, then draw timelines for index rebuilds and request retries in Chapters 12 and 13."
sourceDigest: "15db513b49beb4e9e3bde818e27117318920c024375dafb18dd5740d5b49baa0"
---

## Book Abstract

Two clients update the same record. Each writes to the database first and the search index second. The database sees A followed by B. The index sees B followed by A. All four writes succeed, yet the systems disagree indefinitely. The example illustrates the distinction between timeliness and integrity. A lagging replica can catch up. Waiting cannot repair a discrepancy caused by applying the writes in opposite orders.

Kleppmann and Riccomini start with workloads and reliability requirements. They show how data models, storage layouts, and encodings shape query costs and the ease of evolving a system. With replication and sharding, transactions can span machines and encounter partial failures. A timeout cannot establish that a leader has crashed. Consensus protocols such as Raft rely on majority confirmation for writes, so a minority cannot commit independently. The second edition explores how batch jobs can reprocess historical data in object stores and how event streams keep derived views current. The final chapter asks how predictions can reinforce bias and how much choice users have over data collection.

Chapter 13 follows correctness all the way to the client. When a transfer times out, carrying the same request ID through a retry lets a database uniqueness constraint prevent a second debit. That path crosses several components. Verifying a particular product’s isolation behavior and performance still calls for its documentation and tests with the intended workload.

## Mental Models

- **Hold the workload fixed**: Use the follower distribution to estimate work per post and per refresh. Which accounts dominate the cost of each design?
- **Specify observable behavior**: Draw a history of reads and writes by two users. Identify which results would break an application promise before choosing a consistency model.
- **Trace data lineage**: For each index or cache, identify the authoritative source, the rebuild procedure, and where incremental updates resume. Could you safely discard the copy?
- **Insert failures into a timeline**: Pause execution between sending a request, applying its effects, and receiving the reply. List what each participant can know at each pause.

## Core Theses

- **Precomputation shifts cost**: Fan-out on write saves reads at refresh time but creates bursts of writes for popular accounts. Merging their posts on demand limits that amplification.
- **Snapshots permit write skew**: Two doctors can each see the other on duty and update separate rows to leave a shift uncovered. Detecting competing writes to one row misses this cross-row constraint.
- **Serial order and real time differ**: Serializability requires the effect of some serial execution of transactions. Linearizability makes each operation on an object appear to take effect between invocation and response.
- **Quorums constrain progress**: Majority quorums intersect, allowing consensus protocols to preserve committed decisions across leader changes. An isolated minority cannot commit new decisions alone.
- **Retries need end-to-end deduplication**: After a lost reply, the client must reuse its request ID and the service must commit the deduplication record with the business update to prevent duplicate effects.

## Chapter Guide

1. **Chapter 1 — Trade-Offs in Data Systems Architecture**: Contrasting transactional and analytical access patterns explains why warehouses derive data from systems of record and how managed services shift operational duties.
2. **Chapter 2 — Defining Nonfunctional Requirements**: A social feed makes load measurable. Response time percentiles reveal user experience alongside requirements for reliability, scalability, and maintainability.
3. **Chapter 3 — Data Models and Query Languages**: Representing many-to-many relationships in tables, documents, and graphs exposes the different costs of joins, nesting, and path traversal.
4. **Chapter 4 — Storage and Retrieval**: Compare page updates in B-trees with background compaction in LSM-trees, then see how columnar layouts reduce reads during analytical scans.
5. **Chapter 5 — Encoding and Evolution**: Following data through databases, service calls, and queues shows how field numbers and defaults affect backward and forward compatibility.
6. **Chapter 6 — Replication**: Trace writes through single-leader, multi-leader, and leaderless systems to locate replication lag, failover hazards, and concurrent write conflicts.
7. **Chapter 7 — Sharding**: Range and hash partitioning distribute keys differently. Hot spots, secondary indexes, and rebalancing complicate request routing.
8. **Chapter 8 — Transactions**: Lost updates and write skew motivate stronger isolation. The chapter compares serial execution, two-phase locking, and serializable snapshot isolation.
9. **Chapter 9 — The Trouble with Distributed Systems**: Delays, clock errors, and process pauses confound failure detection. Storage can reject stale lock holders using fencing tokens.
10. **Chapter 10 — Consistency and Consensus**: Linearizable registers and ID allocation illustrate the difference between ordering events with logical clocks and agreeing on an order through consensus.
11. **Chapter 11 — Batch Processing**: Scaling a command-line log analysis to distributed files and object storage reveals how parallel jobs repartition, join, and aggregate records.
12. **Chapter 12 — Stream Processing**: Change data capture keeps indexes current. Windows, stream joins, and checkpoints address late events and recovery in stateful computations.
13. **Chapter 13 — A Philosophy of Streaming Systems**: Replayable events connect specialized stores. Cross-system updates, constraint enforcement, and client retries test which guarantees survive end to end.
14. **Chapter 14 — Doing the Right Thing**: Predictions influence future training data through feedback loops. Surveillance, consent, and privacy raise questions about designers’ responsibilities.
