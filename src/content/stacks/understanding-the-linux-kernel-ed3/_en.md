---
title: "Understanding the Linux Kernel"
oneLiner: "Follow an ordinary file read through scheduling, the page cache, and device interrupts in Linux."
prerequisites: "Familiarity with C structures, function pointers, x86 registers, and paging."
readingApproach: "Start with Chapter 12, then trace a cache hit and a missing page through Chapters 14 to 16."
sourceDigest: "8d55bfb32f31076c45ce7b51b39a87351fa7018b048758a56d0d834f458c8618"
---

## Book Abstract

A process reads a page from a regular file and the disk may do nothing at all. If the page cache holds a valid copy, the kernel can supply the bytes from memory. If the read must wait for a device, the task may give up the processor and return to a run queue when I/O completes. Explaining the difference in elapsed time draws on filesystems, memory management, and scheduling.

Bovet and Cesati base the third edition on Linux 2.6.11. They begin with the processor interpreting addresses, saving state, and responding to exceptions. Task descriptors, run queues, page frames, and virtual memory areas give that hardware behavior a place in the kernel. By the chapter on the virtual filesystem, readers can connect the objects found during pathname lookup to the pages involved in later transfers.

The account alternates between data structures and execution paths. Mark the pointers connecting objects, then look up which locks protect changes to those links. Scheduling algorithms, page table layouts, and device interfaces depend on the release and processor architecture. The corresponding source tree supplies the context needed to evaluate those choices.

## Mental Models

- **Reconstruct object relationships**: Follow the current task’s file table to a file object, dentry, inode, and cached pages.
- **Identify execution context**: Mark the active stack, saved registers, and return point at syscall, exception, and interrupt entry.
- **Expand the slow path**: Start with a cache hit and add allocation, submission, sleep, and wakeup to uncover synchronization requirements.

## Core Theses

- **Valid mappings can fault**: A legal access can fault until the kernel supplies the page and retries the instruction.
- **Wakeup restores eligibility**: A woken task competes for the CPU according to run queue state and scheduling policy.
- **Local interrupt masking has limits**: Other processors can still reach shared objects, so cross-CPU critical sections need synchronization.
- **Caching separates modification from storage**: A write can dirty a cached page and leave storage updates to writeback or explicit synchronization.
- **Reclaim must find users**: Reverse mapping locates page table entries that need attention before a mapped frame can be freed.

## Chapter Guide

1. **Chapter 1 — Introduction**: Survey Unix kernel responsibilities, execution modes, and Linux organization.
2. **Chapter 2 — Memory Addressing**: Trace segmentation, paging, and translation caches on the way to a physical frame.
3. **Chapter 3 — Processes**: Use task descriptors and kernel stacks to explain creation, switching, and termination.
4. **Chapter 4 — Interrupts and Exceptions**: Follow processor entry paths through exceptions, interrupts, and deferred work.
5. **Chapter 5 — Kernel Synchronization**: Identify the races addressed by atomics, locks, and preemption control.
6. **Chapter 6 — Timing Measurements**: Connect hardware clocks to timekeeping, statistics, and software timers.
7. **Chapter 7 — Process Scheduling**: Examine priorities, active and expired arrays, and multiprocessor balancing.
8. **Chapter 8 — Memory Management**: Move from buddy allocation of frames to caches for small kernel objects.
9. **Chapter 9 — Process Address Space**: Follow virtual memory areas and faults through demand allocation and copy-on-write.
10. **Chapter 10 — System Calls**: Trace entry from user mode, dispatch to a service routine, and return.
11. **Chapter 11 — Signals**: Connect pending sets and masks to delivery and context restoration.
12. **Chapter 12 — The Virtual Filesystem**: Locate superblocks, inodes, dentries, and file objects during lookup and file operations.
13. **Chapter 13 — I/O Architecture and Device Drivers**: Connect the device model and special files to character driver callbacks.
14. **Chapter 14 — Block Device Drivers**: Trace transfers through the generic block layer, I/O scheduler, and driver.
15. **Chapter 15 — The Page Cache**: Examine how file blocks occupy pages and when dirty pages reach disk.
16. **Chapter 16 — Accessing Files**: Compare ordinary reads and writes with mappings, direct transfers, and asynchronous I/O.
17. **Chapter 17 — Page Frame Reclaiming**: Locate page table entries through reverse mapping and follow reclaim and swap.
18. **Chapter 18 — The Ext2 and Ext3 Filesystems**: Study Ext2 layout and allocation before examining the journal in Ext3.
19. **Chapter 19 — Process Communication**: Compare kernel implementations of pipes, FIFOs, System V IPC, and POSIX message queues.
20. **Chapter 20 — Program Execution**: Follow executable format recognition and loading as exec replaces a process image.
