---
title: "Garbage Collection Algorithms and Implementation"
oneLiner: "Object diagrams connect collection algorithms to implementation decisions in Python, Dalvik, Rubinius, and V8."
prerequisites: "Ability to follow pointers, linked lists, and recursive traversals, plus basic familiarity with heap storage."
readingApproach: "Draw a cycle of two objects, run reference counting and mark-sweep on it, then compare the Python cycle detector in the implementation chapters."
sourceDigest: "1eb12336fc43eddad90b735e081935a0bdae3f4b3e2e7c15319e09f560bc72d2"
---

## Book Abstract

Two objects point to each other. The program has just dropped its last way into the pair. Following pointers from the roots can no longer reach either object, yet each still has a reference count of one. A collector looking only at the numbers in the object headers will keep that memory indefinitely.

The first part offers several views of the same graph. Mark-sweep traces live objects from the roots and then walks the heap to link up unmarked space. A copying collector moves the live objects it discovers to the other side and frees the entire old space. Moving objects simplifies the search for free space but requires the collector to recognize and repair every pointer to an old address.

The implementation chapters examine these requirements inside language runtimes. For Python containers, the cycle detector takes a working copy of the reference counts and subtracts references internal to the candidate group. The remaining counts identify objects with incoming references from outside. Tracing from those objects reveals which containers with temporary counts of zero must also survive. The implementation chapters capture four runtimes at particular points in their history. Confirming layouts and algorithms in a current release requires the corresponding source code.

## Mental Models

- **Redraw the graph from the roots**: Remove the last external edge and compare what reachability and incoming edge counts say about a cycle.
- **Follow a moved object**: Draw two paths to a shared object and check that both still reach a single copy after relocation.
- **Try the next allocation**: Request the same object after sweeping and after compaction and compare the steps needed to find room.

## Core Theses

- **Free space can be fragmented**: Free lists return scattered blocks to the allocator. A large request may fail for lack of contiguous space even when the total free space would suffice.
- **Relocation must preserve sharing**: Forwarding pointers record where an object moved. A second reference to the same object can reuse its new address, preserving sharing.
- **Ambiguity restricts movement**: Conservative identification treats integers that resemble addresses as potential pointers. This can retain garbage and restrict movement of objects.
- **Partial collection needs incoming edges**: Write barriers record information when the program changes a reference. A collector examining only the young generation can still find pointers into it from older objects.

## Chapter Guide

1. **Chapter 1 — Before Studying GC**: Headers, fields, roots, and the heap describe how a program allocates objects, changes references, and creates garbage.
2. **Chapter 2 — Mark-Sweep GC**: Trace and sweep, then compare how multiple free lists, mark bitmaps, and lazy sweeping distribute the work.
3. **Chapter 3 — Reference Counting**: Trace count changes on pointer updates and examine deferred counting and partial tracing for overhead and cycles.
4. **Chapter 4 — Copying GC**: Follow Cheney’s scan and allocation pointers as the destination space doubles as a work queue.
5. **Chapter 5 — Mark-Compact GC**: Compare two-finger compaction, table-based relocation, and Immix to see which objects move to fill holes.
6. **Chapter 6 — Conservative GC**: Ambiguous pointers motivate indirection, mostly copying collection, and blacklisting.
7. **Chapter 7 — Generational Garbage Collection**: Track promotion out of the young generation and compare ways to record intergenerational pointers.
8. **Chapter 8 — Incremental Garbage Collection**: Break tracing into increments and compare how Steele’s and Yuasa’s barriers handle intervening pointer changes.
9. **Chapter 9 — RC Immix**: Coalesce repeated reference updates to one location and integrate counting with space management inside Immix blocks.
10. **Chapter 10 — Garbage Collection in Python**: Trace allocator layers and reference ownership into cycle detection to see why Python subtracts internal container references.
11. **Chapter 11 — Garbage Collection in DalvikVM**: Connect memory mappings and object layout to the marking and sweeping phases in the Dalvik source.
12. **Chapter 12 — Garbage Collection in Rubinius**: Examine how the runtime identifies references precisely and updates pointers after copying objects.
13. **Chapter 13 — Garbage Collection in V8**: Follow object representations and precise pointer identification through marking, compaction, and address changes.
