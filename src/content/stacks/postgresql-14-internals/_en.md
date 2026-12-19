---
title: "PostgreSQL 14 Internals"
oneLiner: "Follow successive versions of one row through PostgreSQL snapshots, space reclamation, logging, and index access."
prerequisites: "Familiarity with transaction isolation and the ability to alternate between two psql sessions."
readingApproach: "Repeat the snapshot experiments in Chapter 4, keep an old transaction open, and observe pruning and vacuuming in Chapters 5 and 6."
sourceDigest: "73865ce07db59f4cdf646b6c108f9a6b891048f27a636210142ec36ecbba2d30"
---

## Book Abstract

Open a repeatable read transaction in one session and read a row. Update that row in another session and commit. The first session can still retrieve the old value. Egor Rogov invites the reader to open the heap page, locate both versions of the row and compare their transaction identifiers with the snapshot. Once the older transaction ends, the experiment turns to which space can be reclaimed locally and which index entries still need attention from vacuum.

The experiments expand outward from visible evidence on the page. While a page sits in shared buffers, write-ahead logging governs what must reach durable storage first. When several processes reach the same page, protecting memory and coordinating transactions require different locks. The second half carries these questions into execution plans. Estimates determine how the planner values table access, index scans, joins, hashing and sorting. Six chapters on index types close the investigation by showing which candidates each structure can eliminate. The experiments describe PostgreSQL 14 in enough detail to explain why a plan touched particular pages and to identify implementation choices worth checking again on a different release.

## Mental Models

- **Identify each version**: Label versions by block and item, then record their creating and deleting transactions separately from the logical key.
- **Observe both sessions**: Keep a snapshot open while another session updates and vacuums. Compare visible rows with physical contents.
- **Translate plans into page visits**: Map plan nodes to index pages, heap pages and temporary files to locate the effects of estimation errors.

## Core Theses

- **Old snapshots constrain cleanup**: Vacuum must preserve versions that an old snapshot might still need, even after the writer commits.
- **HOT saves index writes**: When indexed attributes stay unchanged and the new tuple fits on the page, a HOT chain can reuse existing index entries.
- **WAL precedes data**: WAL describing changes to a logged page must reach durable storage before the changed page does.
- **Index-only scans may visit the heap**: Even a covering index requires heap checks when the visibility map cannot certify the page as all-visible.

## Chapter Guide

1. **Chapter 1 — Introduction**: Locate catalogs, processes and memory, then trace client protocol messages.
2. **Chapter 2 — Isolation**: Compare isolation levels through anomalies in concurrent histories.
3. **Chapter 3 — Pages and Tuples**: Inspect headers and item pointers before and after row changes.
4. **Chapter 4 — Snapshots**: Test tuple visibility against active transactions and commit status.
5. **Chapter 5 — Page Pruning and HOT Updates**: Follow pruning and redirection along a same-page update chain.
6. **Chapter 6 — Vacuum and Autovacuum**: Trace heap and index cleanup and examine autovacuum thresholds.
7. **Chapter 7 — Freezing**: Relate transaction ID wraparound to freezing old tuples.
8. **Chapter 8 — Rebuilding Tables and Indexes**: Compare space recovery and locking costs of rewrites and reindexing.
9. **Chapter 9 — Buffer Cache**: Follow buffer lookup, pinning, eviction and dirty writes.
10. **Chapter 10 — Write-Ahead Log**: Connect log sequence numbers and checkpoints to crash replay.
11. **Chapter 11 — WAL Modes**: Compare logging detail and commit waits against recovery needs.
12. **Chapter 12 — Relation-Level Locks**: Use the conflict matrix to test concurrent table operations.
13. **Chapter 13 — Row-Level Locks**: Decode tuple lock information and waits on a shared row.
14. **Chapter 14 — Miscellaneous Locks**: Examine advisory locking for application-defined resources.
15. **Chapter 15 — Locks on Memory Structures**: Compare the critical sections protected by spinlocks and lightweight locks.
16. **Chapter 16 — Query Execution Stages**: Trace parsing, rewriting, planning and execution.
17. **Chapter 17 — Statistics**: Estimate selectivity from common values, histograms and extended statistics.
18. **Chapter 18 — Table Access Methods**: Follow sequential heap access and parallel division of work.
19. **Chapter 19 — Index Access Methods**: Relate operator classes and access method interfaces to supported predicates.
20. **Chapter 20 — Index Scans**: Compare heap visits in plain, index-only and bitmap scans.
21. **Chapter 21 — Nested Loop**: Count inner probes and examine reuse of repeated results.
22. **Chapter 22 — Hashing**: Examine hash joins, aggregation and batching under memory pressure.
23. **Chapter 23 — Sorting and Merging**: Compare in-memory and external sorts and exploit ordering for merge joins.
24. **Chapter 24 — Hash**: Trace equality searches through buckets, collisions and splits.
25. **Chapter 25 — B-tree**: Follow ordered searches, page splits and duplicate handling.
26. **Chapter 26 — GiST**: Use bounding regions to prune subtrees during search.
27. **Chapter 27 — SP-GiST**: Partition space or prefixes to route a search to relevant branches.
28. **Chapter 28 — GIN**: Map keys to postings for text, arrays and JSON documents.
29. **Chapter 29 — BRIN**: Summarize block ranges and measure how physical order affects skipping.
