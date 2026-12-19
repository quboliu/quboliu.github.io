---
title: "Mastering PostgreSQL 17"
subtitle: "Elevate your database skills with advanced deployment, optimization, and security strategies"
oneLiner: "Combine lock waits, system statistics, and execution plans to explain a slow query in PostgreSQL 17."
prerequisites: "Familiarity with SQL, transactions, common indexes, and inspecting plans in psql."
readingApproach: "Reproduce a lock wait in two sessions, then read Chapters 5 and 6 together and compare join plans on the same data."
sourceDigest: "be509e8b7948f0e0bf8d754c0c65f9cedacc2a370d1587483215aaa5bfcd41b7"
---

## Book Abstract

A query has suddenly become slow on an unfamiliar server. Where should an operator look first? Chapter 12 brings together tools introduced throughout the book. Inspect active sessions for lock waits, check statement statistics and logs, and place memory and disk pressure on the same timeline. If a session spent the interval waiting for another transaction to finish, rewriting the query may leave the delay untouched.

Starting with changes in PostgreSQL 17, the author uses concurrent sessions to explain locks and isolation. The relationship between operators and indexes leads into execution plans. How far do estimated row counts diverge from actual counts, and where does the discrepancy first appear? Those estimates influence join choices further up the tree. Advanced SQL and stored procedures also show how the way a developer expresses a task affects the options available to the planner.

The book distinguishes recovery through object dumps, archived transaction logs, and live replication. It closes by moving from routine diagnosis to migration. Applications coming from Oracle provide a test of whether familiar statements and assumptions about their behavior still hold in the new database.

## Mental Models

- **Separate waiting from execution**: Inspect wait events and blockers to determine when a statement could actually run.
- **Read plans from the leaves**: Compare estimated and observed counts from scans upward to find the first consequential error.
- **Identify the recovery unit**: Map a lost table, a damaged cluster, and a failed host to the artifacts available for recovery.

## Core Theses

- **Locks can outlive statements**: A completed update can still block other writers until the transaction ends. Check the transaction start time.
- **Operators determine eligibility**: An existing index can serve a predicate only when its operator is supported by the relevant operator class.
- **Joins magnify estimation errors**: Underestimating outer rows can turn an apparently cheap inner lookup into a costly repeated operation.
- **Synchronous replication changes commit latency**: Requiring standby acknowledgment reduces exposure during failover while adding remote response time to commits.

## Chapter Guide

1. **Chapter 1 — What is New in PostgreSQL 17**: Review maintenance privileges, bulk loading, JSON, incremental backups, replication changes, and compatibility.
2. **Chapter 2 — Understanding Transactions and Locking**: Contend for row locks and compare isolation, deadlock detection, and advisory locks.
3. **Chapter 3 — Making Use of Indexes**: Progress from simple lookups to operator classes, access methods, and full-text search.
4. **Chapter 4 — Handling Advanced SQL**: Express complex queries with ranges, grouping sets, windows, recursion, and documents.
5. **Chapter 5 — Log Files and System Statistics**: Collect runtime statistics and configure logs to distinguish current activity from recorded events.
6. **Chapter 6 — Optimizing Queries for Good Performance**: Inspect plans and joins and experiment with partitioning, parallel execution, and JIT compilation.
7. **Chapter 7 — Writing Stored Procedures**: Compare procedural languages and implementations and examine function properties that affect planning.
8. **Chapter 8 — Managing PostgreSQL Security**: Inspect network access, row policies, and permissions and reassign objects before dropping roles.
9. **Chapter 9 — Handling Backup and Recovery**: Choose dump formats, restore objects, and preserve cluster-wide globals separately.
10. **Chapter 10 — Making Sense of Backups and Replication**: Follow log archives into synchronous and asynchronous replication and distinguish slots from publications.
11. **Chapter 11 — Deciding on Useful Extensions**: Examine extension management and select bundled or external modules for specific tasks.
12. **Chapter 12 — Troubleshooting PostgreSQL**: Narrow the investigation using sessions, slow statements, logs, missing indexes, and resource pressure.
13. **Chapter 13 — Migrating to PostgreSQL**: Review SQL portability and test behavioral assumptions when moving applications from Oracle.
