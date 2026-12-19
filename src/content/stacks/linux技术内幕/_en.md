---
title: "Linux Internals"
oneLiner: "Follow a C program from compilation to execution to see how Linux represents processes, address spaces, and files."
prerequisites: "Familiarity with C pointers, basic assembly, processor registers, and paging."
readingApproach: "Compare a small executable with its process mappings, then revisit the file system chapters from the point where the program opens a file."
sourceDigest: "5a602958cd3dacf7bcbf3b538e8bde7ebb098313482951e514fb173a9c354b7f"
---

## Book Abstract

Start two copies of a program and each can change its global variables independently, even though there is only one executable on disk. Luo Qiuming starts with a small C program and asks what the compiler put in the file, what addresses the kernel arranged at load time, and which memory the processor ultimately accesses.

A picture of the address space helps explain what the kernel must save across a context switch and where the scheduler finds tasks ready to resume. A request to read a file raises a second question. How does the kernel locate the data? The second half follows directories, files, and open instances through the virtual file system into a concrete disk layout, then examines caching, memory reclaim, and block devices.

Try attaching a question to each diagram. Two processes independently open the same path and each reads ten bytes. Where does the second read begin? Follow each descriptor to the object holding the offset, then locate the object holding the file attributes. The distinction predicts exactly which state changes during the first read. The second part uses ext2 to trace writes to disk. Journaling file systems introduce additional ordering constraints.

## Mental Models

- **Compare representations**: Place source variables, ELF locations, virtual regions, and physical frames on separate layers.
- **Locate state by object**: Follow descriptors to identify who owns offsets, file attributes, and cached pages.
- **Follow mappings both ways**: Translate addresses to frames, then ask how reclaim finds processes mapping a page.

## Core Theses

- **Regions and residency differ**: Regions describe ranges and permissions. First access can fault in a backing frame.
- **Scheduling spans local and global choices**: Each CPU selects local work. Balancing accounts for topology and migration costs.
- **One file can have independent positions**: Separate opens have distinct objects and offsets while sharing an inode and cached data.
- **Backing determines reclaim options**: Clean file pages can be reread. Anonymous data that must survive eviction needs swap backing.
- **Buffered writes can return early**: After a cache update, explicit synchronization or background writeback can carry data onward to storage.

## Chapter Guide

1. **Chapter 1 — Linux Kernel Overview**: Unix and Linux history introduces models of functions, memory, time, space, and privilege.
2. **Chapter 2 — Process Image**: Follow object files through ELF loading and observe heap, stack, and mapping changes.
3. **Chapter 3 — Physical Backing for Virtual Space**: Connect nodes, zones, the buddy system, and page tables to kernel object allocation.
4. **Chapter 4 — Process Organization and Basic Behavior**: Trace identifiers and namespaces through creation, program replacement, exit, and switching.
5. **Chapter 5 — Process Scheduling and Load Balancing**: Compare fair and real-time selection and examine migration between CPUs.
6. **Chapter 6 — Interprocess Communication and Synchronization**: Compare how pipes, System V IPC, and signals organize and deliver information.
7. **Chapter 7 — Kernel Activity**: Follow interrupts into softirqs, tasklets, and workqueues and compare system calls.
8. **Chapter 8 — Time Management**: Separate timekeeping from clock events and trace ordinary and high-resolution timer expiration.
9. **Chapter 9 — Kernel Concurrency and Synchronization**: Preemption and sharing motivate locks, RCU, barriers, and wait queues.
10. **Chapter 10 — File Systems**: Map process-visible files to VFS objects and examine registration and mounting.
11. **Chapter 11 — Page and Block Caches**: Explore file pages in address space objects alongside reverse mappings and block buffers.
12. **Chapter 12 — VFS File Operations**: Trace pathname resolution at open through generic I/O routines to BIO submission.
13. **Chapter 13 — The ext2 File System**: Block groups, bitmaps, superblocks, and inodes explain how directory entries locate files.
14. **Chapter 14 — Page Cache Synchronization (Writeback)**: Follow synchronization calls and background work into ext2 page writes and completion waits.
15. **Chapter 15 — Memory Reclaim and Swapping**: Examine frame selection, unmapping, and swap cache use during reclaim.
16. **Chapter 16 — Device Management**: Compare character device registration and PCI driver matching through sysfs and VFS.
17. **Chapter 17 — Block Devices**: Connect partitions, request queues, and scheduling to driver submission and completion interrupts.
