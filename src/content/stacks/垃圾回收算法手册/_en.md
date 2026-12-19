---
title: "The Garbage Collection Handbook"
subtitle: "The Art of Automatic Memory Management"
oneLiner: "A missed reference reveals how allocators, compilers, and concurrent collectors cooperate to keep live objects safe."
prerequisites: "Familiarity with graph traversal, heap allocation, basic thread synchronization, and algorithmic pseudocode."
readingApproach: "Start with the comparison in Chapter 6, then pair the barrier implementations in Chapter 11 with the concurrent marking conditions in Chapter 15."
sourceDigest: "76db3532ab3e493cffc33bc57005be403693b0ca576dd92f192d40cb3e4d2b02"
---

## Book Abstract

A collector has scanned A but has yet to visit B. The application copies a reference to C from B into A, then deletes the old reference from B. When the collector finally visits B, the path to C has vanished. Unless something prompts another look at A or its new target, the collector may reclaim C while the application can still reach it.

Explaining the omission requires knowing what information the collector has at each stage. The handbook compares mark-sweep, compaction, copying, and reference counting before bringing allocation, heap partitioning, and runtime interfaces into the analysis. Collecting part of a heap requires finding incoming references from outside. Moving objects also requires knowing which values in registers and stack slots to update.

The chapter on concurrent marking uses three colors to represent scanning progress and considers the two writes separately. An incremental update barrier can record work when the new edge appears. A snapshot-at-the-beginning barrier can preserve the previous target before the old edge disappears. Both protect C, with different consequences for the work done on pointer writes. This edition is useful for tracing the origins of algorithms. Defaults and tuning options depend on the particular virtual machine release.

## Mental Models

- **Construct a missed mark**: Use three objects and two writes. Test whether tracing can still find the target with each form of edge protection removed.
- **Draw the collection boundary**: Outline one part of the heap and treat incoming pointers as roots for this partial collection.
- **Charge work to each phase**: Measure allocation, pointer accesses, and pauses separately to see what shorter pauses cost during application execution.

## Core Theses

- **Heap layout affects allocation speed**: Allocation costs depend on the shape of free space. Contiguous space permits a pointer bump, while holes of varying sizes require searching or classification.
- **Coarse records require rescanning**: Remembered sets track incoming references across regions. A card table saves space by recording areas that have seen writes, leaving those areas to be scanned later.
- **The compiler helps locate roots**: Precise root enumeration requires the compiler to tell the runtime which registers and stack slots hold references at points where execution can pause.
- **Uneven graphs call for load balancing**: Work stealing lets idle collector threads take tasks from other workers’ queues, balancing the load when branches of the object graph differ greatly in size.

## Chapter Guide

1. **Chapter 1 — Introduction**: Compare explicit and automatic reclamation and consider how workloads and metrics affect experiments.
2. **Chapter 2 — Mark-Sweep Collection**: Track progress with three colors and examine bitmaps, lazy sweeping, and cache misses.
3. **Chapter 3 — Mark-Compact Collection**: Compare how two-finger, Lisp 2, and threaded compaction calculate destinations and repair references.
4. **Chapter 4 — Copying Collection**: Vary traversal order during semispace copying to examine locality after relocation.
5. **Chapter 5 — Reference Counting**: Compare deferred, coalesced, and limited-field counting and examine how collectors reclaim cycles.
6. **Chapter 6 — Comparing Garbage Collectors**: Compare throughput, pauses, and space, then relate counting and tracing within a common framework.
7. **Chapter 7 — Allocation**: Bump allocation, free lists, and segregated fits expose fragmentation and concurrent allocation costs.
8. **Chapter 8 — Heap Partitioning**: Examine why, how, and when to partition the heap for partial collection.
9. **Chapter 9 — Generational Garbage Collection**: Test the generational hypothesis and compare age tracking, promotion policies, and intergenerational pointer management.
10. **Chapter 10 — Other Partitioning Schemes**: Partition by object size or graph topology and examine hybrids of sweeping and copying.
11. **Chapter 11 — Run-Time Interface**: Inspect pointers at safepoints, on stacks, and in foreign code and connect barriers to thread suspension.
12. **Chapter 12 — Language-Specific Concerns**: Finalization and weak references reveal what a program can observe after strong reachability ends.
13. **Chapter 13 — Concurrency Preliminaries**: Hardware ordering and synchronization primitives lead to work sharing, progress guarantees, and termination detection.
14. **Chapter 14 — Parallel Garbage Collection**: Distribute marking, copying, sweeping, and compaction across workers and compare synchronization and balancing costs.
15. **Chapter 15 — Concurrent Garbage Collection**: Derive correctness conditions for tracing a changing graph and compare barrier strategies.
16. **Chapter 16 — Concurrent Mark-Sweep**: Follow marking from initialization to termination while accounting for fresh allocations and overlapping sweeps.
17. **Chapter 17 — Concurrent Copying and Compaction**: Compare Baker’s algorithm, Brooks indirection, and multiversion copying for access during relocation.
18. **Chapter 18 — Concurrent Reference Counting**: Examine buffered updates, cycle handling, and sliding views under concurrent mutations.
19. **Chapter 19 — Real-Time Garbage Collection**: Compare work-based, slack-based, and time-based scheduling and examine how fragmentation affects deadlines.
