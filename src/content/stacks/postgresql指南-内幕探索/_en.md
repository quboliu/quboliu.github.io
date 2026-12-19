---
title: "The Internals of PostgreSQL for Database Administrators and System Developers"
oneLiner: "Use page layouts, buffer diagrams, and log replay to follow a row through reads, updates, cleanup, and recovery."
prerequisites: "Basic SQL and an understanding of processes, memory, and files."
readingApproach: "Map objects and processes in Chapters 1 and 2. Follow one update through the diagrams in Chapters 5, 6, 8, and 9."
sourceDigest: "4b1ea0168c77c2e23a32902179faa0f9e5613f31123192212396de69c0ff4cdf"
---

## Book Abstract

After an update, another transaction can still read an old value and the table file may have grown. Explaining both observations requires knowing where a row lives in a file and how a reader chooses a version. Hironobu Suzuki starts with the physical layout of database objects and gradually adds processes, memory, and transactions to the picture.

The discussion of query processing follows a statement from parsing to execution. Foreign data wrappers raise the question of which operations a remote server can perform. Concurrency control and vacuuming explain the lifetime of old versions. Buffer management shifts attention to whole pages, while logging, backups, and streaming replication extend the story across restarts and onto another server.

One sequence of diagrams rewards a second look. How does a backend read a new page into a full buffer pool? It searches the mapping table and looks for a reusable slot on a miss. Following the clock hand shows why it must skip some slots and what extra work a dirty victim requires. The Chinese edition captures an earlier implementation. Check the corresponding release when tracing background processes or recovery in a newer server.

## Mental Models

- **Follow an address**: Walk from a relation file to a block and line pointer to distinguish a table name from a tuple location.
- **Put readers on the version chain**: Take snapshots on either side of an update and mark the version each reader can see.
- **Label pages with log positions**: Compare a page’s log sequence number with the WAL flush position to identify outstanding writes.

## Core Theses

- **Row addresses**: A block number and a line pointer number identify a tuple. The pointer can track a tuple as page contents move during compaction.
- **Version lifetime**: Reclamation depends on which snapshots could still need an old value. Commit alone does not make every previous version safe to reclaim.
- **Clock sweep**: The clock hand skips pinned buffers and reduces usage counts on eligible pages until a victim becomes available.
- **Continuous recovery**: Recovery starts with a base backup and replays the required log records in sequence. A missing segment prevents replay from simply jumping ahead to a later state.

## Chapter Guide

1. **Chapter 1 — Database Clusters, Databases and Tables**: Map databases and tablespaces to directories, then trace tuple insertion and retrieval within a heap page.
2. **Chapter 2 — Process and Memory Architecture**: Identify connection, query and maintenance processes and distinguish private memory from shared areas.
3. **Chapter 3 — Query Processing**: Follow parsing and rewriting through scan costing, join planning and row retrieval.
4. **Chapter 4 — Foreign Data Wrappers**: See how postgres_fdw translates a local request into remote SQL and receives the results.
5. **Chapter 5 — Concurrency Control**: Tuple headers, commit status and snapshots explain concurrent reads, lost update prevention and serialization conflicts.
6. **Chapter 6 — Vacuum Processing**: Separate dead tuple removal, visibility map maintenance and freezing from a full table rewrite.
7. **Chapter 7 — Heap-Only Tuples and Index-Only Scans**: Page-local update chains save index work, and visibility map bits can spare heap visits.
8. **Chapter 8 — Buffer Manager**: Trace lookup, pinning, eviction and dirty writes, then examine buffer rings for large scans.
9. **Chapter 9 — WAL**: Segment and record layouts connect WAL writes with checkpoints, crash recovery and archiving.
10. **Chapter 10 — Base Backups and Point-in-Time Recovery**: Replay from a base backup to a target time and use timeline history to follow recovery branches.
11. **Chapter 11 — Streaming Replication**: Follow startup and WAL transfer, then examine multiple standbys and failure detection.
