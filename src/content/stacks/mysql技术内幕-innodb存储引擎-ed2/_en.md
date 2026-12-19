---
title: "Inside MySQL"
subtitle: "InnoDB Storage Engine"
oneLiner: "Pages, memory buffers, and logs explain how InnoDB handles concurrent writes and recovers from a crash."
prerequisites: "Familiarity with SQL, indexes, transactions, and the distinction between memory and disk."
readingApproach: "Read Chapter 2 on the buffer pool alongside Chapter 4 on pages, then follow an update into the transaction logs in Chapter 7."
sourceDigest: "a287832a832444425d3230eb0146aa01db70ac02598a62d6be77d32b7193a3c9"
---

## Book Abstract

At commit time a modified page may still be in memory. What preserves the change if the power fails at that instant? Jiang Chengyao starts with the background threads and buffer pool inside a running instance. He separates modifying a page, generating redo records, flushing the log and eventually writing the page back to its data file. Marking the checkpoint on the sequence of log records gives the reader a way to reason about how much work the engine may need to repeat after a crash.

The same page ties indexing to transactions. Clustered leaves hold rows, while a secondary lookup can lead back to a row through its primary key. When two transactions contend, the useful questions are which index entries each visited and where an insertion would block. Page diagrams, monitor output and source code offer different ways to check the answers. The closing chapters apply this knowledge to recovery, hardware selection and debugging a local build. The second edition compares several early InnoDB releases, so file layouts, defaults and build instructions need to be read alongside the version used in each example.

## Mental Models

- **Separate instance and files**: Inventory what survives shutdown and what the instance must recreate at startup.
- **Follow the primary key**: Place the primary key in each secondary leaf entry before estimating how much space another column costs.
- **Triangulate observations**: Relate a monitor counter to a page operation and locate the branch responsible in the source.

## Core Theses

- **Commit can precede page writes**: With durable commits, flushing redo allows the engine to defer scattered data page writes.
- **Key width compounds**: A wide primary key consumes space across secondary indexes, reducing entries per page and increasing cache pressure.
- **Torn pages need repair**: A torn write may leave a mixture of old and new bytes. Doublewrite supplies an intact page before redo proceeds.
- **Locks have different lifetimes**: A latch typically protects a brief memory operation. A transactional record lock can last until commit.

## Chapter Guide

1. **Chapter 1 — MySQL Architecture and Storage Engines**: Distinguish databases from instances and locate engine responsibilities along the query path.
2. **Chapter 2 — The InnoDB Storage Engine**: Trace dirty pages through background work and checkpoints, then examine insert buffering and doublewrite.
3. **Chapter 3 — Files**: Identify configuration, socket and tablespace files and distinguish binary logging from redo.
4. **Chapter 4 — Tables**: Descend from segments and extents to records and follow long values onto overflow pages.
5. **Chapter 5 — Indexes and Algorithms**: Use searches and splits to compare index maintenance and identify covering queries.
6. **Chapter 6 — Locks**: Test record, gap and next-key locks against concurrent inserts and deadlock examples.
7. **Chapter 7 — Transactions**: Connect redo and undo to durability and rollback, then examine isolation and implicit commits.
8. **Chapter 8 — Backup and Recovery**: Compare cold and logical backups and resume binary log replay from a backup position.
9. **Chapter 9 — Performance Tuning**: Match CPU, memory, disks and RAID choices to the resource constraining throughput.
10. **Chapter 10 — Compiling and Debugging InnoDB Source Code**: Navigate the source tree and compare older build procedures with CMake for debugging.
