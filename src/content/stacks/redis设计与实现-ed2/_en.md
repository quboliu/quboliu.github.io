---
title: "The Design and Implementation of Redis"
oneLiner: "Follow a key from its internal encoding through command execution and replication to see why costs change as the data grows."
prerequisites: "Basic Redis commands, pointers, linked lists, and hash tables."
readingApproach: "Build a set of integers and add a string. Inspect its encoding, then revisit integer sets, dictionaries, and objects."
sourceDigest: "fc66fb2324f5339198fb4700a1dd3921fa07289bffe65470db38e74799c7e713"
---

## Extended Abstract

Add a word to a set that has held only integers. The client still uses the same membership command, but the server may have changed how it stores the entire set. Huang Jianhong uses the distinction between a command and its representation to explain why the cost of an operation depends on both the contents and the size of a key.

The book takes apart strings, dictionaries, skip lists, and compact structures before showing how objects select encodings for different kinds of values. Putting objects back into a database raises questions about expiration, persistence, and the scheduling of client requests. In the chapters on multiple servers, attention shifts from an individual command to how far each side has progressed through a replication stream.

The author frequently breaks an operation into successive drawings. During dictionary expansion, two hash tables coexist and a progress index marks where migration will resume. Trace a lookup and an insertion through the drawings to see why a search may have to visit both tables and why a new key can go straight into the new one.

## Key Pillars

- **Dynamic strings** store length and spare capacity alongside the contents. Reading the length takes no scan, and an append can reuse reserved space.
- **Object encodings** support several representations behind a single set interface. Member types and counts both influence whether a compact representation remains viable.
- **Persistence** can capture a snapshot or append write commands to a log. Recovery loads the saved data or reconstructs state by replaying operations.
- **Partial resynchronization** uses replication offsets to locate a gap. If the primary still holds the missing stretch of data, it may be able to send just that portion.

## Distinctive Value & Scope

The second edition follows Redis 2.9, the development version of 3.0. Its diagrams and pseudocode help readers reason about the pointers and counters affected by a change. Check the actual encodings and conversion conditions before estimating memory use on a newer server.
