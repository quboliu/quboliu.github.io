---
title: "Build Your Own Database From Scratch in Go"
subtitle: "From B+Tree To SQL"
oneLiner: "Build a database in Go and follow an update from a tree page through crash recovery, concurrent transactions, and SQL."
prerequisites: "Familiarity with Go slices, callbacks, file operations, and binary search."
readingApproach: "Implement splits, commits, and page reuse in order. Replay the two transactions in Chapter 12 while keeping an old snapshot open."
sourceDigest: "27367e458feda748c6cbb03120b451a790a8a1b31e414db90e0a1636139e65b3"
---

## Book Abstract

If a machine loses power halfway through a write, can the program still read the last committed value? The Go implementation copies a path through a tree from leaf to root. The old root still leads to a complete set of records. Once the new pages are durable, the program can publish their root in a metadata page. That small update changes which version of the entire tree a reader sees.

The same tree then stores relational tables. Primary key columns become the key and the remaining columns become the value. Prefixes give each table and index a distinct region of the key space. A numerical range must occupy a contiguous run of bytes, which takes some care with negative integers and variable-length strings. Once readers can hold older roots, even the decision to reuse a free page depends on transaction history.

The closing chapters connect scans, filters, and projections through iterators. Readers can follow a query down to individual pages and use the result as an embedded key-value store, a relational interface, or a small SQL-like language. A network service remains a follow-up exercise.

## Mental Models

- **Follow durable pointers**: Stop before and after each flush and trace the tree reachable from the metadata page.
- **Design keys from scans**: List the records a scan must visit together, then choose prefixes and column order to place them together.
- **Trace one row**: Locate the transitions from bytes to columns, from candidates to matches, and from matches to output expressions.

## Core Theses

- **Publication requires ordering**: Every page reachable through a newly published root must already be durable for recovery to work.
- **Reclamation depends on readers**: A replaced page must remain intact while an older snapshot can still reach it.
- **Indexes participate in commits**: Changing a column can require removing an old entry, inserting a new one, and updating the base record atomically.
- **Iterators bound intermediate storage**: Pulling one row at a time lets a limit stop the underlying scan early.

## Chapter Guide

1. **Chapter 0 — Introduction**: Three design questions organize the project around durability, indexing, and relational access.
2. **Chapter 1 — From Files To Databases**: Compare in-place writes, atomic renames, and append logs at each synchronization boundary.
3. **Chapter 2 — Indexing Data Structures**: Compare hash tables, sorted arrays, trees, and log structures for lookups, scans, and updates.
4. **Chapter 3 — B-Tree & Crash Recovery**: Map a balanced multiway tree to disk pages and preserve a recoverable old path.
5. **Chapter 4 — B+Tree Node and Insertion**: Lay out headers, offsets, and records and split overflowing nodes by byte size.
6. **Chapter 5 — B+Tree Deletion and Testing**: Merge neighboring nodes after deletion and test tree contents and ordering.
7. **Chapter 6 — Append-Only KV Store**: Back the tree with a file and handle failures during the two stages of publication.
8. **Chapter 7 — Free List: Recyle & Reuse**: Link free page numbers on disk and restrict which ones the current update can consume.
9. **Chapter 8 — Tables on KV**: Store schemas and encode key and nonkey columns separately for row operations.
10. **Chapter 9 — Range Queries**: Combine tree traversal with order-preserving encodings for bounded composite scans.
11. **Chapter 10 — Secondary Indexes**: Store indexed fields with primary keys and follow them back to complete records.
12. **Chapter 11 — Atomic Transactions**: Stage several key changes for a single commit or discard them together.
13. **Chapter 12 — Concurrency Control**: Pin reader snapshots and consult commit history to detect writer conflicts.
14. **Chapter 13 — SQL Parser**: Define the grammar and parse nested expressions and statements by recursive descent.
15. **Chapter 14 — Query Language**: Chain iterators for range scans, filtering, offsets, limits, and expression evaluation.
