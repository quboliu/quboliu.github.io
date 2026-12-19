---
title: "Build Your Own Database From Scratch in Go"
subtitle: "From B+Tree To SQL"
oneLiner: "Build a database in Go and follow an update from a tree page through crash recovery, concurrent transactions, and SQL."
prerequisites: "Familiarity with Go slices, callbacks, file operations, and binary search."
readingApproach: "Implement splits, commits, and page reuse in order. Replay the two transactions in Chapter 12 while keeping an old snapshot open."
sourceDigest: "5524889269e4a1c69405f23b1a3c45f56923fb24d5990f29c64686c691b0aa8f"
---

## Extended Abstract

Adding a few bytes to a record can overflow its page. Splitting the node changes a pointer in its parent, and the change can propagate all the way to the root. If the process dies halfway through writing those pages, where should the next reader start? Smith uses this question to connect file operations to database design.

The first implementation packs keys and values into fixed-size pages. Callbacks let the tree fetch, allocate, and release pages. Copying the path on an update lets two roots share untouched subtrees. Commit makes new pages durable before publishing the root in the metadata. Once the store starts recycling space, a page absent from the latest tree may still belong to an older reader.

Tables and indexes share an ordered key space. The book builds a range scan interface well before introducing the parser that turns queries into operations on that interface. Tracing a conditional update back down the stack reveals how the executor locates a row and how a single logical change affects several index entries.

## Key Pillars

- **Page layout** uses offsets to locate variable-length records. A split must leave enough room for the actual bytes on each side.
- **Ordered encoding** makes comparisons on bytes agree with numeric order, including the position of negative integers relative to positive ones.
- **Transaction views** combine a snapshot with pending writes. A range scan merges two ordered iterators and suppresses keys marked for deletion.
- **Read dependencies** can hide in a return value. Reporting whether a deletion succeeded tells the caller something about the previous state of the key.

## Distinctive Value & Scope

Testing tree operations alongside the ordering of durable writes makes it clear why each requires different evidence. The small query language keeps the storage mechanisms visible throughout. A full query optimizer and the fault testing needed to operate a production service lie beyond the implementation.
