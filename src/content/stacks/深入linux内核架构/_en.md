---
title: "Professional Linux Kernel Architecture"
oneLiner: "Trace references among kernel structures to see how tasks, physical memory, and file mappings interact."
prerequisites: "Familiarity with C structures, linked lists, bit operations, and operating system fundamentals."
readingApproach: "Read Chapters 3 and 4 alongside the chapter on reclaim. Draw both lookup directions for one file-backed page."
sourceDigest: "02363eed63e0a950b94ad77e77da51095af2494a9f242f4027cb4e75889518b0"
---

## Book Abstract

A process reads a byte from a mapped file for the first time. A page fault may follow. The kernel checks that the address belongs to a valid region, works out the file offset, looks for a cached page, requests disk I/O if necessary, and installs a page table entry. That single load connects structures scattered across process management, virtual memory, and the file system.

Starting with task descriptors and scheduling classes, the book separates the allocation of physical frames from the management of virtual regions. Tables of operations then lead from the virtual file system to concrete implementations. Later chapters return to the file page. Who writes changes back to the device? Under memory pressure, who can remove a mapping, and how will the next access recover the data? Networking, interrupts, and timers show how work moves between execution contexts.

The account centers on Linux 2.6.24 with some changes from the next two releases. When comparing writeback code across versions, first identify who tracks dirty pages and what triggers a flush. Function and field names are easier to interpret once those responsibilities are clear.

## Mental Models

- **Follow references**: Walk from the current task to its memory descriptor and from a mapped region to its file.
- **Walk mappings both ways**: Forward lookup resolves an address. Reverse lookup identifies processes affected by reclaim.
- **Identify execution context**: Determine whether code runs in process, interrupt, or softirq context before considering sleep.

## Core Theses

- **Valid regions can lack resident pages**: A valid mapping may acquire a present page table entry only on first access.
- **Operation tables enable dispatch**: VFS function pointers route a common request to the appropriate implementation.
- **Buffered writes defer device work**: A write can return after dirtying a page, leaving the device update to later writeback.
- **Backing determines reclaim cost**: Clean file pages can be reread. Live anonymous data needs swap backing before eviction.

## Chapter Guide

1. **Chapter 1 — Introduction and Overview**: Survey kernel responsibilities, implementation strategies, and recurring structures.
2. **Chapter 2 — Process Management and Scheduling**: Follow creation and wakeup into the fair and real-time scheduling classes.
3. **Chapter 3 — Memory Management**: Trace nodes and zones into buddy allocation for pages and slab allocation for objects.
4. **Chapter 4 — Process Virtual Memory**: Connect region operations and file mappings with reverse mapping and fault handling.
5. **Chapter 5 — Locking and Interprocess Communication**: Compare lock waiting rules and examine coordination through System V IPC objects.
6. **Chapter 6 — Device Drivers**: Follow device files into character and block operations, buses, and resource allocation.
7. **Chapter 7 — Modules**: Examine insertion, removal, and automatic loading on hotplug events.
8. **Chapter 8 — The Virtual Filesystem**: Distinguish state held by superblocks, inodes, dentries, and open files.
9. **Chapter 9 — The Ext Filesystem Family**: Start with the Ext2 disk layout and examine how Ext3 adds journaling.
10. **Chapter 10 — Filesystems Without Persistent Storage**: Compare how proc and sysfs expose kernel information through files.
11. **Chapter 11 — Extended Attributes and Access Control Lists**: Relate named file attributes to finer permission checks through ACLs.
12. **Chapter 12 — Networking**: Track socket buffers across link, network, and transport layers.
13. **Chapter 13 — System Calls**: Trace kernel entry, service dispatch, and the return of a result.
14. **Chapter 14 — Kernel Activities**: Compare interrupts, softirqs, and tasklets and examine wait queues and completions.
15. **Chapter 15 — Time Management**: Compare low-resolution timers with high-resolution timers and dynamic ticks.
16. **Chapter 16 — The Page and Buffer Caches**: Relate cached pages at file offsets to buffers for underlying blocks.
17. **Chapter 17 — Data Synchronization**: Follow periodic pdflush activity and compare background writeback with forced synchronization.
18. **Chapter 18 — Page Reclaim and Swapping**: Trace memory pressure through swap caching, eviction, and faults that restore pages.
19. **Chapter 19 — Auditing**: Follow rule matching into the selection and recording of kernel events.
