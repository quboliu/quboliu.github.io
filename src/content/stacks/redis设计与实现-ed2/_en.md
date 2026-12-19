---
title: "The Design and Implementation of Redis"
oneLiner: "Follow a key from its internal encoding through command execution and replication to see why costs change as the data grows."
prerequisites: "Basic Redis commands, pointers, linked lists, and hash tables."
readingApproach: "Build a set of integers and add a string. Inspect its encoding, then revisit integer sets, dictionaries, and objects."
sourceDigest: "9d33c442f6a9f6a3fe29a17abd7559624f2b214ba5291e0aed60dd80bedffc4a"
---

## Book Abstract

Add a word to a set that has held only integers. The client still uses the same membership command, but the server may have changed how it stores the entire set. Huang Jianhong uses the distinction between a command and its representation to explain why the cost of an operation depends on both the contents and the size of a key.

The book takes apart strings, dictionaries, skip lists, and compact structures before showing how objects select encodings for different kinds of values. Putting objects back into a database raises questions about expiration, persistence, and the scheduling of client requests. In the chapters on multiple servers, attention shifts from an individual command to how far each side has progressed through a replication stream.

The author frequently breaks an operation into successive drawings. During dictionary expansion, two hash tables coexist and a progress index marks where migration will resume. Trace a lookup and an insertion through the drawings to see why a search may have to visit both tables and why a new key can go straight into the new one. The second edition follows Redis 2.9, the development version of 3.0. Check actual encodings and conversion conditions before estimating memory use on a newer server.

## Mental Models

- **Trace commands to encodings**: Insert small integers, large integers and text into a set. Which insertion widens elements and which replaces the representation?
- **Draw intermediate states**: Pause a rehash halfway, mark the remaining buckets and walk through a lookup and a deletion.
- **Track progress**: Locate unsent replies and missing replication bytes in their respective buffers. Identify the state needed to resume each transfer.

## Core Theses

- **Dynamic strings**: An SDS stores length and spare capacity alongside its contents. Reading the length takes no scan, and an append can reuse reserved space.
- **Object encodings**: One set interface supports several representations. Member types and counts both influence whether a compact representation remains viable.
- **Persistence**: Redis can capture a snapshot or append write commands to a log. Recovery loads the saved data or reconstructs state by replaying operations.
- **Partial resynchronization**: Replication offsets locate a gap in the stream. If the primary still holds the missing stretch of data, it may be able to send just that portion.

## Chapter Guide

1. **Chapter 1 — Introduction**: The opening establishes the background needed to connect diagrams and pseudocode to server code.
2. **Chapter 2 — Simple Dynamic Strings**: Length and capacity fields explain binary safety, appends and preallocation.
3. **Chapter 3 — Linked Lists**: Bidirectional links, head and tail pointers and callbacks support reusable list operations.
4. **Chapter 4 — Dictionaries**: Follow collision chains and incremental migration between two hash tables.
5. **Chapter 5 — Skip Lists**: Forward links speed up searches while spans accumulate rank.
6. **Chapter 6 — Integer Sets**: Inserting a wider integer shows how the sorted array expands and upgrades existing entries.
7. **Chapter 7 — Ziplists**: Previous-entry lengths support backward traversal and can propagate a size change through adjacent entries.
8. **Chapter 8 — Objects**: Map five object types to encodings and examine command dispatch, reference counting and sharing.
9. **Chapter 9 — Databases**: Keyspace and expiration dictionaries connect key access to the removal of expired data.
10. **Chapter 10 — RDB Persistence**: Database selectors, key-value entries and end markers show how a snapshot restores state.
11. **Chapter 11 — AOF Persistence**: Follow write commands from the append buffer through file writes and disk synchronization.
12. **Chapter 12 — Events**: File events connect socket readiness to the dispatch of registered handlers.
13. **Chapter 13 — Clients**: Inspect input buffers, command arguments, flags and pending replies in client state.
14. **Chapter 14 — The Server**: Trace a request through reading, command lookup, execution and reply delivery.
15. **Chapter 15 — Replication**: The cost of full synchronization after reconnecting motivates offset-based partial resynchronization.
16. **Chapter 16 — Sentinel**: Startup and initialization show how Sentinel tracks monitored primaries and opens connections.
17. **Chapter 17 — Clustering**: Inspect node state and slot ownership to map a key to its responsible node.
18. **Chapter 18 — Publish and Subscribe**: Channel subscriptions determine how clients join, leave and receive messages.
19. **Chapter 19 — Transactions**: Queueing commands and running them at EXEC separates acceptance from execution.
20. **Chapter 20 — Lua Scripts**: Examine how the server creates a Lua environment and registers libraries for scripts.
21. **Chapter 21 — Sorting**: Follow SORT as it gathers elements, obtains comparison values and returns ordered results.
22. **Chapter 22 — Bit Arrays**: Convert a bit offset into a byte index and a position within that byte for GETBIT.
23. **Chapter 23 — The Slow Query Log**: Duration thresholds and length limits govern how entries are added, inspected and removed.
24. **Chapter 24 — Monitors**: Follow a client into monitoring mode and trace how the server forwards command details.
