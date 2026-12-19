---
title: "Garbage Collection Algorithms and Implementation"
oneLiner: "Object diagrams connect collection algorithms to implementation decisions in Python, Dalvik, Rubinius, and V8."
prerequisites: "Ability to follow pointers, linked lists, and recursive traversals, plus basic familiarity with heap storage."
readingApproach: "Draw a cycle of two objects, run reference counting and mark-sweep on it, then compare the Python cycle detector in the implementation chapters."
sourceDigest: "03c0c7ffbd1323b662c35a4166f7dca05969db1086150d42629d79f8fc1493e8"
---

## Extended Abstract

Two objects point to each other. The program has just dropped its last way into the pair. Following pointers from the roots can no longer reach either object, yet each still has a reference count of one. A collector looking only at the numbers in the object headers will keep that memory indefinitely.

The first part offers several views of the same graph. Mark-sweep traces live objects from the roots and then walks the heap to link up unmarked space. A copying collector moves the live objects it discovers to the other side and frees the entire old space. Moving objects simplifies the search for free space but requires the collector to recognize and repair every pointer to an old address.

The implementation chapters examine these requirements inside language runtimes. For Python containers, the cycle detector takes a working copy of the reference counts and subtracts references internal to the candidate group. The remaining counts identify objects with incoming references from outside. Tracing from those objects reveals which containers with temporary counts of zero must also survive.

## Key Pillars

- **Free lists** return scattered blocks to the allocator. A large request may fail for lack of contiguous space even when the total free space would suffice.
- **Forwarding pointers** record where an object moved. A second reference to the same object can reuse its new address, preserving sharing.
- **Conservative identification** treats integers that resemble addresses as potential pointers. This can retain garbage and restrict movement of objects.
- **Write barriers** record information when the program changes a reference. A collector examining only the young generation can still find pointers into it from older objects.

## Distinctive Value & Scope

Read the diagrams alongside the pseudocode and check who can still reach each object after a pointer changes. The implementation chapters capture four runtimes at particular points in their history. Confirming layouts and algorithms in a current release requires the corresponding source code.
