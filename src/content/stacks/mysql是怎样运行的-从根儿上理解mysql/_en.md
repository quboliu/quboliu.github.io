---
title: "How MySQL Works"
subtitle: "Understanding MySQL from the Ground Up"
oneLiner: "Build an index tree from a record’s byte layout, then use it to reason about query cost and transaction visibility."
prerequisites: "Basic SQL for reading and modifying rows."
readingApproach: "Redraw the records and pages in Chapters 4 through 6, then use one table to test access methods and execution plans."
sourceDigest: "820c3fc0958234d15706b4f3454479927ae99536e57ecafaa4635fc50fbb2600"
---

## Book Abstract

Suppose a record with key three arrives between keys one and five. Does the engine have to move the existing records? Starting with the bytes in a single row, the author draws the pointer in its header and links records together in key order. Physical placement and search order can now vary independently. To shorten the walk, the engine groups records and builds a directory over the groups. When a page fills, a directory over pages extends the same reasoning to a tree.

Why would an optimizer still scan a table once it has a tree? Readers draw the intervals a composite index can search, count the pages needed to fetch missing columns and compare their estimates with statistics, execution plans and optimizer traces. Transactions bring the diagrams back to a single row. A rollback pointer leads to earlier versions, a read view determines where to stop and a locking read follows different rules. Each drawing adds just enough detail to explain the next observation. Cost constants and file layouts belong to the particular MySQL releases illustrated in the book.

## Mental Models

- **Start with bytes**: Pair each length, flag and offset with the operation that consumes it. What extra work would omission require?
- **Sketch key intervals**: Place predicates beside sorted keys and distinguish range bounds from tests on candidates.
- **Walk version chains**: Annotate versions with writer IDs and test them against the active transactions in the read view.

## Core Theses

- **Two stages within a page**: A binary search over directory slots identifies a group. A short linked walk locates the record.
- **Matches incur further work**: Enough secondary matches can make repeated row retrieval costlier than scanning the clustered index.
- **Sampling shapes joins**: Underestimating the first input also understates how often the inner table will be probed.
- **Snapshot timing matters**: Read committed refreshes the view per consistent read. Repeatable read normally reuses the first such view.

## Chapter Guide

1. **Chapter 0 — Prologue**: Establish conventions and explain why later diagrams depend on earlier ones.
2. **Chapter 1 — Meeting MySQL**: Trace a request from its connection to the storage engine interface.
3. **Chapter 2 — Startup Options and System Variables**: Compare command-line, file and session settings by scope and lifetime.
4. **Chapter 3 — Character Sets and Collations**: Follow character conversion across a connection and use collations to explain ordering.
5. **Chapter 4 — InnoDB Record Storage**: Decode variable lengths, null flags, hidden fields and overflow storage.
6. **Chapter 5 — InnoDB Data Pages**: Locate linked records using directory slots within a page.
7. **Chapter 6 — B+ Tree Indexes**: Build upper levels and compare clustered and secondary leaf entries.
8. **Chapter 7 — Using B+ Tree Indexes**: Derive composite ranges and check whether sorting or row retrieval can be avoided.
9. **Chapter 8 — The MySQL Data Directory**: Map schemas and tables to files across engines.
10. **Chapter 9 — InnoDB Tablespaces**: Trace page allocation through extents, segments and management pages.
11. **Chapter 10 — Single-Table Access Methods**: Compare candidate sets for constant, equality, range and full scans.
12. **Chapter 11 — How Joins Work**: Swap join inputs and count repeated inner lookups.
13. **Chapter 12 — Cost-Based Optimization**: Estimate page and predicate costs for alternative join orders.
14. **Chapter 13 — Collecting InnoDB Statistics**: Derive distinct counts from samples and compare persistent and transient statistics.
15. **Chapter 14 — Rule-Based Optimization**: Simplify predicates and test when semijoins or materialization apply.
16. **Chapter 15 — EXPLAIN in Detail**: Decode access types, chosen keys, row estimates and extra operations.
17. **Chapter 16 — Optimizer Trace**: Locate the cost comparison that eliminated a candidate path.
18. **Chapter 17 — The InnoDB Buffer Pool**: Follow free, LRU and flush lists through a page’s stay in memory.
19. **Chapter 18 — Introducing Transactions**: Use a loan to explore transaction boundaries, rollback and durability.
20. **Chapter 19 — Redo Logging**: Follow grouped changes through log sequence numbers, flushing, checkpoints and replay.
21. **Chapter 20 — Undo Logging**: Compare undo for inserts, deletes and updates and locate rollback segments.
22. **Chapter 21 — Isolation Levels and MVCC**: Apply visibility rules to successive versions to reproduce different reads.
23. **Chapter 22 — Locks**: Contrast consistent and locking reads and test record and gap conflicts.
