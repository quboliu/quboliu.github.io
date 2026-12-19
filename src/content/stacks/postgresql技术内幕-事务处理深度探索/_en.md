---
title: "PostgreSQL Internals: A Deep Dive into Transaction Processing"
oneLiner: "Trace row versions through concurrent transactions and follow the log records that let a server recover committed changes after a crash."
prerequisites: "Familiarity with isolation levels and the ability to follow C structures and function calls."
readingApproach: "Interleave two updates in separate sessions. After Chapter 3, follow the resulting log records through Chapters 4 and 6."
sourceDigest: "fe0237c068d336d95fc3c7f34f9b38cd20efbe16c136c0c358d57bc68779c40e"
---

## Extended Abstract

One session has updated a row without committing. A second session can still read the old value, yet it may have to wait if it tries to update that same row. Zhang Shujie explains these different outcomes through the information in tuple headers, the status of each transaction, and the queue of processes waiting for a lock.

After examining locking and multiversion concurrency control, the book asks which changes must already be on disk if the machine loses power. The write-ahead log that answers this question can also supply another server with updates. Physical replication replays changes recorded in the log. Logical decoding reconstructs the operations that transactions performed on tables.

A useful way to follow the code is to draw two timelines for one update. On the first, mark when the transaction acquires a snapshot, writes a version, and commits. On the second, mark log generation, flushing, and replay. Moving the reader’s snapshot tests isolation. Moving the point of failure tests durability.

## Key Pillars

- **Snapshot visibility** depends on the transactions that created and retired a tuple. A transaction that has since committed may still be invisible to an earlier snapshot.
- **Write ordering** requires the relevant log records to reach durable storage before the data page. Recovery can then redo changes missing from disk.
- **Read/write dependencies** can arise when each transaction changes data previously read by the other. Even updates to separate rows can produce an outcome that no serial order explains.
- **Two-phase commit** requires a prepared participant to retain state and locks until it learns the decision. A delayed coordinator can keep other transactions waiting.

## Distinctive Value & Scope

Comparing heap storage with the Zheap proposal brings out two design choices. Where do old values live, and who reclaims the space? Zheap illustrates an alternative using separate undo records. Establish which storage implementation a running system uses before applying the analysis to table growth.
