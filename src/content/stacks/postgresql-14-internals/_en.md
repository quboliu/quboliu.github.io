---
title: "PostgreSQL 14 Internals"
oneLiner: "Follow successive versions of one row through PostgreSQL snapshots, space reclamation, logging, and index access."
prerequisites: "Familiarity with transaction isolation and the ability to alternate between two psql sessions."
readingApproach: "Repeat the snapshot experiments in Chapter 4, keep an old transaction open, and observe pruning and vacuuming in Chapters 5 and 6."
sourceDigest: "952ff1a2efb1ad9e6347e73dcb76ce251f672a54da4934b4337702b0b5b7054f"
---

## Extended Abstract

Once an update commits, a new transaction can see the new value while an earlier snapshot still shows the old one. Both reads may visit the same page. Egor Rogov starts with what SQL isolation levels allow a reader to observe and works down to the tuple versions that let one logical row occupy several physical locations.

Keeping old versions serves concurrent readers and creates a second problem. When can the engine reclaim the space? After examining cleanup, the book turns to buffers and write-ahead logging to establish the order in which changes travel from memory to disk. Locks coordinate access to shared objects. The last two parts return to query execution, exploring how plan nodes obtain data and how different indexes narrow a search.

Rogov alternates short statements across sessions and uses page inspection tools to read transaction identifiers from tuple headers. Comparing commit times, snapshot times, and page contents explains why each session sees one row while the inspection tool lists several versions. Leaving the older snapshot in place reveals its effect on subsequent cleanup.

## Key Pillars

- **Snapshots** capture information needed to judge transaction visibility. Readers test individual tuple versions as they encounter them without copying an entire table.
- **Heap-only tuple updates** can avoid adding index entries when indexed columns remain unchanged and the new tuple fits on the original page. Readers follow a chain of versions.
- **Space reclamation** depends on which snapshots are still in use. A long transaction can force vacuum to retain many otherwise obsolete versions.
- **Write-ahead logging** requires the relevant log records to reach durable storage before dirty pages do. This supports crash recovery and separates commit from page flushing.

## Distinctive Value & Scope

The combination of concurrent experiments and physical evidence is especially useful for investigating why a long transaction affects table size. The examples target PostgreSQL 14. Check implementation details before applying the same interpretation to page layouts or execution plans from another release.
