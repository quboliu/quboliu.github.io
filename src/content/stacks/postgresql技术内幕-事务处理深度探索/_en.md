---
title: "PostgreSQL Internals: A Deep Dive into Transaction Processing"
oneLiner: "Trace row versions through concurrent transactions and follow the log records that let a server recover committed changes after a crash."
prerequisites: "Familiarity with isolation levels and the ability to follow C structures and function calls."
readingApproach: "Interleave two updates in separate sessions. After Chapter 3, follow the resulting log records through Chapters 4 and 6."
sourceDigest: "32b7e44a9f4e839b577b22ba01dbfa0cf37fb2dc15969ac50c812489221a11e6"
---

## Book Abstract

One session has updated a row without committing. A second session can still read the old value, yet it may have to wait if it tries to update that same row. Zhang Shujie explains these different outcomes through the information in tuple headers, the status of each transaction, and the queue of processes waiting for a lock.

After examining locking and multiversion concurrency control, the book asks which changes must already be on disk if the machine loses power. The write-ahead log that answers this question can also supply another server with updates. Physical replication replays changes recorded in the log. Logical decoding reconstructs the operations that transactions performed on tables.

A useful way to follow the code is to draw two timelines for one update. On the first, mark when the transaction acquires a snapshot, writes a version, and commits. On the second, mark log generation, flushing, and replay. Moving the reader’s snapshot tests isolation. Moving the point of failure tests durability. Comparing heap storage with the Zheap proposal brings out two design choices. Where do old values live, and who reclaims the space? Zheap illustrates an alternative using separate undo records. Establish which storage implementation a running system uses before applying the analysis to table growth.

## Mental Models

- **Interleave sessions**: Hold one update open and have a second session read and then write. Compare the visibility test with the need to wait.
- **Move the crash point**: Cut power after a log write, a flush and an acknowledgment in turn. What evidence survives each failure?
- **Identify the log consumer**: For one update, list the page operations a standby replays and the row changes a logical subscriber needs.

## Core Theses

- **Snapshot visibility**: Consult the transactions that created and retired a tuple. A transaction that has since committed may still be invisible to an earlier snapshot.
- **Write ordering**: WAL records must reach durable storage before the corresponding data page. Recovery can then redo changes missing from disk.
- **Read/write dependencies**: Each transaction may change data that the other previously read. Even updates to separate rows can produce an outcome that no serial order explains.
- **Two-phase commit**: A prepared participant retains state and locks until it learns the outcome. A delayed coordinator can keep other transactions waiting.

## Chapter Guide

1. **Chapter 1 — Transaction Overview**: Isolation levels lead into transaction processing. Asynchronous commit exposes the gap between acknowledgment and durability.
2. **Chapter 2 — Locks**: Concurrent schedules motivate locking. Follow regular locks, row locks and the detection of wait cycles.
3. **Chapter 3 — MVCC**: Compare tuple metadata with transactions active at snapshot acquisition to decide visibility.
4. **Chapter 4 — Failure Recovery**: Trace WAL registration, writes and full-page images through checkpoints, base backups and archive recovery.
5. **Chapter 5 — Physical Replication**: Standby setup illustrates synchronous acknowledgment, read access during recovery and WAL retention by slots.
6. **Chapter 6 — Logical Decoding and Logical Replication**: Slots retain decoding progress as changes are reconstructed by transaction for subscribers.
7. **Chapter 7 — SSI**: Consecutive read/write antidependencies expose dangerous structures that could violate serializability.
8. **Chapter 8 — The Zheap Engine**: Transaction slots, overflow pages and undo records support reconstruction and cleanup of prior versions.
9. **Chapter 9 — Two-Phase Commit**: Examine what survives preparation and how a final commit or rollback resolves the pending transaction.
