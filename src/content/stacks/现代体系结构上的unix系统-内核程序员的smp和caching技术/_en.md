---
title: "UNIX Systems for Modern Architectures"
subtitle: "SMP and Caching for Kernel Programmers"
oneLiner: "How cache hardware identifies copies of data determines what a UNIX kernel must do to keep shared memory usable across processors."
prerequisites: "Familiarity with virtual addresses, page tables, cache lines, and kernel critical sections."
readingApproach: "Draw two virtual mappings of a single physical page and compare the cache designs in Chapters 3 through 6."
sourceDigest: "01a7e36e2392f41d1fa1c8ec03911a7a7ee26134764ca609afac8bbe23a86b55"
---

## Book Abstract

Two processes share a physical page at different virtual addresses. One changes a value. What will the other read? The answer depends on which address bits select a cache entry and which tag confirms a hit. Even on a single processor, a kernel changing a mapping may have to account for multiple copies of the same data.

The book repeatedly tests context switches, process creation, mapped files, and device I/O against different cache organizations. With each change of hardware, the reader can ask which entries remain valid and which need writeback or invalidation. The multiprocessor chapters allow several processors to enter the kernel and compare the limits on parallelism imposed by a master processor, spin locks, and semaphores.

The closing chapters bring memory ordering and cache coherence together. After establishing how copies of one location stay consistent, a programmer must still check whether observers can see operations on different locations in the required order. The examples rely on specific machines. Applying the analysis to a new platform begins with identifying the guarantees its hardware actually provides for address translation, ordering, and coherence.

## Mental Models

- **Vary hardware under one operation**: List the entries that survive the same context switch in virtual and physical caches.
- **Separate index and tag**: Calculate the selected set before checking what establishes a hit.
- **Track sharing granularity**: Draw field boundaries alongside cache lines to expose unnecessary transfers.

## Core Theses

- **Virtual names are ambiguous**: Identical virtual addresses may name different pages, and distinct addresses may alias one page.
- **Key reuse requires care**: Address space keys reduce flushing on switches, but stale entries must be handled before reuse.
- **Waiting consumes different resources**: Spinning occupies a processor while sleeping incurs blocking and rescheduling costs.
- **Coherence leaves ordering questions open**: Agreement on writes to each location still allows different observations across locations.

## Chapter Guide

1. **Chapter 1 — Review of UNIX Kernel Principles**: Establish process address spaces, context switches, and system calls as recurring tests.
2. **Chapter 2 — Overview of Cache Memory Systems**: Compare mapping, replacement, and write policies for a memory access.
3. **Chapter 3 — Virtual Caches**: Examine ambiguous lookups under address reuse and shared mappings.
4. **Chapter 4 — Keyed Virtual Caches**: Revisit context switches and shared pages with address space keys.
5. **Chapter 5 — Virtually Indexed, Physically Tagged Caches**: Separate indexing from tag comparison and check aliases for shared files.
6. **Chapter 6 — Physical Caches**: Examine physical addressing, cache hierarchies, and bus snooping during I/O.
7. **Chapter 7 — Efficient Cache Management Techniques**: Reduce overhead through layout, delayed invalidation, and data alignment.
8. **Chapter 8 — Overview of Multiprocessor Systems**: Identify races and synchronization needs when processors share kernel state.
9. **Chapter 9 — Master–Slave Kernels**: Examine the serialization bottleneck when one processor handles kernel work.
10. **Chapter 10 — Kernels with Spin Locks**: Divide work into critical sections and track contention during busy waits.
11. **Chapter 11 — Kernels with Semaphores**: Compare short exclusions, blocking waits, and concurrent readers.
12. **Chapter 12 — Other MP Primitives**: Compare monitors, event counts, and the primitives in SVR4.2.
13. **Chapter 13 — Other Memory Models**: Test Dekker’s algorithm against store buffers, TSO, and PSO.
14. **Chapter 14 — Overview of MP Cache Coherence**: Compare uncached shared data with selective software flushing.
15. **Chapter 15 — Hardware Cache Coherence**: Compare invalidation and update protocols, including MESI, directory mechanisms, and lock contention.
