---
title: "Linux Kernel Development"
oneLiner: "Execution context determines which kernel work can wait, when code can sleep, and how developers protect shared data."
prerequisites: "Comfort with C structures and function pointers, processes, interrupts, and virtual memory."
readingApproach: "Read Chapters 7 through 10 together. Mark where each path may sleep before revisiting scheduling and allocation."
sourceDigest: "c9231b432626bfba70f1699b1a287c98ea7e74a9af8f8d73be31dcb46bd3fae1"
---

## Book Abstract

A device raises an interrupt. The driver needs to acknowledge it promptly, yet processing the event could take considerable time. Which steps must happen immediately, and who can take over the rest? Robert Love approaches the kernel through decisions like this one. Two functions handling the very same device data may run under different rules about whether they can sleep.

Early chapters introduce task descriptors, scheduling, and system calls to show how the kernel works on behalf of a process. An interrupt can catch an arbitrary process running. Its handler cannot use that process to wait for resources. This distinction motivates the chapters on deferred work and the discussion of concurrent access from other processors and local interrupts. Even a memory allocation requires asking whether the caller can afford to wait for reclaim.

Love explains designs through structures and short kernel functions. When reading about workqueues, mark submission and execution separately on a timeline. Identify the kernel thread that takes over. Now consider moving the same job into a softirq. Any step that could block needs a new home. The third edition uses Linux 2.6.34. Later kernels changed the workqueue interfaces.

## Mental Models

- **Execution context**: Check preemption and interrupt state before allowing a caller to wait.
- **Inventory of users**: Pair up process, softirq, and hardware interrupt accesses and check for overlap.
- **Work item lifetime**: Follow queued work to its callback and check the lifetime of each referenced object.

## Core Theses

- **Weights shape fairness**: CFS scales runtime by weight and favors entities with less virtual runtime.
- **Deferred work has constraints**: Softirqs cannot sleep. Workqueue threads can handle blocking operations.
- **Interrupt masking is local**: Other CPUs can still enter the critical section, so shared data needs coordination.
- **Allocation flags constrain reclaim**: Sleepable allocations may wait for reclaim. Atomic callers must handle failure.
- **Writeback defers transfers**: Buffered writes change cached pages before writeback submits dirty data to storage.

## Chapter Guide

1. **Chapter 1 — Introduction to the Linux Kernel**: Unix history and modular design frame Linux development.
2. **Chapter 2 — Getting Started with the Kernel**: Tour the tree, build a kernel, and examine stack and library restrictions.
3. **Chapter 3 — Process Management**: Task creation, resource sharing, and exit reveal how Linux represents threads.
4. **Chapter 4 — Process Scheduling**: Connect virtual runtime and the red-black tree to selection and preemption.
5. **Chapter 5 — System Calls**: Trace dispatch from user space and examine validation and interface design.
6. **Chapter 6 — Kernel Data Structures**: Compare lists, queues, maps, and red-black trees by access pattern.
7. **Chapter 7 — Interrupts and Interrupt Handlers**: Trace registration and dispatch to isolate urgent device operations.
8. **Chapter 8 — Bottom Halves and Deferring Work**: Compare concurrency and sleep rules for softirqs, tasklets, and workqueues.
9. **Chapter 9 — An Introduction to Kernel Synchronization**: Identify races and deadlock conditions under preemption, interrupts, and parallel execution.
10. **Chapter 10 — Kernel Synchronization Methods**: Match atomic operations, spin locks, mutexes, and barriers to access patterns.
11. **Chapter 11 — Timers and Time Management**: Clock ticks explain delays, busy waiting, and timed wakeups.
12. **Chapter 12 — Memory Management**: Distinguish page allocation, object caches, virtually contiguous memory, and per-CPU data.
13. **Chapter 13 — The Virtual Filesystem**: Superblocks, inodes, dentries, and file objects explain the common interface.
14. **Chapter 14 — The Block I/O Layer**: Follow bios into request queues and compare merging and ordering policies.
15. **Chapter 15 — The Process Address Space**: Trace mapping and unmapping through memory descriptors and virtual memory areas.
16. **Chapter 16 — The Page Cache and Page Writeback**: Examine file page lookup, modification, and dirty page writeback.
17. **Chapter 17 — Devices and Modules**: Connect module loading and unloading to the device model, kernel objects, and sysfs.
18. **Chapter 18 — Debugging**: Use logs, stack traces, and diagnostic build options to isolate failures.
19. **Chapter 19 — Portability**: Expose assumptions about word size, byte order, alignment, and page size.
20. **Chapter 20 — Patches, Hacking, and the Community**: Follow coding conventions and changelogs through patch preparation and review.
