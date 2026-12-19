---
title: "MySQL in Practice: 45 Lessons"
oneLiner: "Trace a statement through MySQL to diagnose slow queries, lock waits, and replication lag."
prerequisites: "Basic SQL and the ability to control transactions in two sessions."
readingApproach: "Read the first eight lessons, then mark the lookups in Lesson 5 and the locks in Lesson 21 on the same index tree."
sourceDigest: "829fde922cd19fa3cb1c150e237dae3ab92521d28d566732bbcb24f3c6135d51"
---

## Book Abstract

A primary key lookup returns one row. Why might it take several seconds? Lin Xiaobin separates two questions that lead to quite different investigations. Did the statement even get a chance to run? A pending change to the table definition can leave new readers waiting for a metadata lock. How much work remained once the engine found the row? A transaction reading from an old snapshot may have to follow a long chain of updates to reconstruct the value it ought to see.

The opening lessons follow a read and a write through the server and storage engine. They establish who chooses an index, when locks accumulate and how two logs record one commit. In the practical lessons, Lin pauses sessions at specific points and varies the index, commit order or server handling a read. The reader can predict the locked intervals and visible values before resuming each session. Failover extends the same exercise to log shipping and replay. Since optimizer decisions and replication behavior depend on the release, reproducing a case starts with recording the version, isolation level and actual plan.

## Mental Models

- **Account for waiting**: Separate metadata waits, index traversal and version reconstruction to identify whose activity accounts for the delay.
- **Draw the scan**: Mark the first key, matches and stopping point. Probe adjacent gaps with inserts from another session.
- **Track commit positions**: Mark commit, receipt and replay separately to predict what a subsequent read can see.

## Core Theses

- **Covering reads**: A secondary index containing the projected columns can often spare a primary key lookup per match.
- **Locks follow access**: Under repeatable read, a range update can lock gaps. The affected row count cannot predict which inserts will wait.
- **Flushing affects latency**: When redo space runs low, updates can stall while dirty pages are flushed to advance the checkpoint.
- **Replica reads can be stale**: After a commit, read from the primary or wait for replay through that transaction when the caller needs its own writes.

## Chapter Guide

1. **Foundations (Lessons 1–8)**: Follow reads and writes through two indexes, two-phase commit and interleaved transactions to explain lookup, recovery and isolation.
2. **Practice (Lessons 9–15)**: Compare unique and ordinary indexes, then connect sampling, flushing, space reuse and counting to unexpected plans and stalls.
3. **Practice (Lessons 16–22)**: Trace sorting and sampling, diagnose conversions and slow point reads, then reproduce phantoms and weigh emergency interventions.
4. **Practice (Lessons 23–30)**: Follow durable writes through replication, promotion, parallel replay and read routing before revisiting health checks and lock acquisition.
5. **Practice (Lessons 31–38)**: Explore recovery, cancellation and large results, then distinguish join strategies, session tables, internal temporary tables and MEMORY tables.
6. **Practice (Lessons 39–45)**: Investigate sequence gaps, insert conflicts, table copies, grants and partitions. Reader questions lead into the consequences of exhausting different identifiers.
