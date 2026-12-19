---
title: "The Garbage Collection Handbook"
subtitle: "The Art of Automatic Memory Management"
oneLiner: "A missed reference reveals how allocators, compilers, and concurrent collectors cooperate to keep live objects safe."
prerequisites: "Familiarity with graph traversal, heap allocation, basic thread synchronization, and algorithmic pseudocode."
readingApproach: "Start with the comparison in Chapter 6, then pair the barrier implementations in Chapter 11 with the concurrent marking conditions in Chapter 15."
sourceDigest: "006f9f11ac055deb1a29704bac1eacbd432d06bc0bb36649bf145d765debcbaf"
---

## Extended Abstract

A collector has scanned A but has yet to visit B. The application copies a reference to C from B into A, then deletes the old reference from B. When the collector finally visits B, the path to C has vanished. Unless something prompts another look at A or its new target, the collector may reclaim C while the application can still reach it.

Explaining the omission requires knowing what information the collector has at each stage. The handbook compares mark-sweep, compaction, copying, and reference counting before bringing allocation, heap partitioning, and runtime interfaces into the analysis. Collecting part of a heap requires finding incoming references from outside. Moving objects also requires knowing which values in registers and stack slots to update.

The chapter on concurrent marking uses three colors to represent scanning progress and considers the two writes separately. An incremental update barrier can record work when the new edge appears. A snapshot-at-the-beginning barrier can preserve the previous target before the old edge disappears. Both protect C, with different consequences for the work done on pointer writes.

## Key Pillars

- **Allocation costs** depend on the shape of free space. Contiguous space permits a pointer bump, while holes of varying sizes require searching or classification.
- **Remembered sets** track incoming references across regions. A card table saves space by recording areas that have seen writes, leaving those areas to be scanned later.
- **Precise root enumeration** requires the compiler to tell the runtime which registers and stack slots hold references at points where execution can pause.
- **Work stealing** lets idle collector threads take tasks from other workers’ queues, balancing the load when branches of the object graph differ greatly in size.

## Distinctive Value & Scope

The handbook makes it possible to compare designs from several papers under one correctness condition and ask who pays during allocation, writes, or pauses. This edition is useful for tracing the origins of algorithms. Defaults and tuning options depend on the particular virtual machine release.
