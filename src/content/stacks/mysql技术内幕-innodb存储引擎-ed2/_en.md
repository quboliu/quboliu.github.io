---
title: "Inside MySQL"
subtitle: "InnoDB Storage Engine"
oneLiner: "Pages, memory buffers, and logs explain how InnoDB handles concurrent writes and recovers from a crash."
prerequisites: "Familiarity with SQL, indexes, transactions, and the distinction between memory and disk."
readingApproach: "Read Chapter 2 on the buffer pool alongside Chapter 4 on pages, then follow an update into the transaction logs in Chapter 7."
sourceDigest: "8cee18e442fcc5a3a281ba10c693f204fab8a69ab15da5d8ef58700f0249b18d"
---

## Extended Abstract

A transaction has committed, yet the page it changed may still be in memory. What makes the commit durable if power fails now? What if the disk received only part of a page? Jiang Chengyao separates these two failures and examines the evidence the storage engine leaves behind at each stage of a write.

The book moves from background threads and memory inside an instance to tablespaces, segments, extents, and pages on disk. Understanding how records fit on a page reveals what the leaves of a clustered index contain and which additional pages a secondary index lookup may visit. The chapters on locking and transactions use the same physical structures to explain concurrent access. Backup, tuning, and source debugging round out the investigation.

A worked example matches a hexadecimal dump to a diagram of a data page. Readers can locate the record count and the boundary of free space in the header, then follow offsets from record to record. By the time the page directory appears, the distinction between physical placement and traversal in key order is visible in the bytes.

## Key Pillars

- **The buffer pool** lets successive updates share a page in memory. Background threads flush dirty pages in batches, and checkpoints track recovery progress.
- **The insert buffer** can defer inserts into nonunique secondary index pages absent from memory until the engine merges the changes into their target pages.
- **Doublewrite protection** saves copies of pages before scattering writes across data files. A saved copy can repair a partially written page.
- **Undo records** retain information for rolling back changes. Consistent reads also use them to reconstruct older versions of a record.

## Distinctive Value & Scope

The second edition lets readers cross-check bytes in a file against engine status reports. Its division of labor among background threads, parameter defaults, and debugging instructions describe a particular generation of InnoDB. Consult the corresponding source tree when investigating a newer installation.
