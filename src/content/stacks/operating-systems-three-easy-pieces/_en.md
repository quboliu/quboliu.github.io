---
title: "Operating Systems: Three Easy Pieces"
oneLiner: "Processes, address spaces, and files reveal how a kernel isolates programs, coordinates access to shared state, and restores consistency after a crash."
prerequisites: "Ability to read C programs that use pointers and familiarity with registers, the stack, and instruction execution."
readingApproach: "Trace scheduling and thread interleavings in Chapters 8 and 26 by hand, then check your predictions with the simulators. After Chapter 42, inject crashes into the xv6 journaling project in Appendix H."
sourceDigest: "ca6599d88f9793aa7dbba20145cad94d505c428543291030e519927346b66a4a"
---

## Book Abstract

Two processes print the same address, `0x200000`, and each can change the value there without disturbing the other. Two threads in one process each increment a shared counter, yet the count may rise by only one. Explaining both experiments in the introduction requires knowing which parts of a program’s state remain private and which are shared as the processor switches between tasks.

The answer explains why virtualization precedes concurrency. In different processes, the same virtual address can map to different physical pages. Threads in one process share an address space. Even on a single core, both can load the same old value and then store the same new one. The chapters on persistence extend this reasoning to crashes. Appending a block changes a file’s inode and the allocation bitmap as well as the data block itself. If only the bitmap reaches disk, the system has allocated a block that no file references. Later chapters extend sharing across machines through network file systems and examine authentication and access control.

Dialogues introduce the problems. C programs and timelines put proposed solutions to the test. A file system can recover a consistent directory tree and still lose recent edits. Tracing the writes explains why, while the exact point where a kernel waits for a device depends on the implementation.

## Mental Models

- **Predict program output**: List possible outcomes before running a program. Separate those that depend on address mappings from those that depend on instruction interleavings.
- **Separate mechanism from policy**: Distinguish how the kernel regains the processor from whom it runs next. Different scheduling goals can then share one context switch mechanism.
- **Relax assumptions one at a time**: Start with simultaneous arrivals and known job lengths. Remove each assumption in turn to see when a scheduling rule loses its advantage.
- **Stop after each step**: Expand an increment into instructions and an append into disk writes. Switch threads or simulate power loss at each gap and inspect the remaining state.

## Core Theses

- **Direct execution requires preemption for control**: User mode restricts privileged operations. Timer interrupts let the kernel reschedule even when a process never yields.
- **Accounting shapes scheduling**: A feedback scheduler that demotes only jobs using a full slice rewards frequent yields. Charging cumulative CPU time at each level closes that loophole.
- **A TLB miss need not fault**: A page table walk may find a valid resident mapping. Reading from backing storage is necessary only when the missing page requires that data.
- **A wakeup does not reserve an item**: Another consumer may take the item before a woken thread reacquires the lock. Check the predicate in a loop under the lock.
- **Metadata consistency differs from durability**: Ordered journaling writes new data before committing metadata to the journal, avoiding a second data write. Power loss can still erase uncommitted changes.

## Chapter Guide

1. **Chapters 1–2 — A Dialogue on the Book · Introduction to Operating Systems**: Process output, a shared counter, and a file write introduce virtualization, concurrency, and persistence.
2. **Chapters 3–6 — A Dialogue on Virtualization · The Abstraction: The Process · Interlude: Process API · Mechanism: Limited Direct Execution**: Registers and address spaces describe process state. Trace a process through fork, exec, and wait, then follow control through traps and interrupts.
3. **Chapters 7–11 — Scheduling: Introduction · Scheduling: The Multi-Level Feedback Queue · Scheduling: Proportional Share · Multiprocessor Scheduling (Advanced) · Summary Dialogue on CPU Virtualization**: Turnaround and response time favor different schedules. Feedback queues infer job behavior, lottery and stride scheduling divide shares, and multicore schedulers contend with cache affinity.
4. **Chapters 12–17 — A Dialogue on Memory Virtualization · The Abstraction: Address Spaces · Interlude: Memory API · Mechanism: Address Translation · Segmentation · Free-Space Management**: Trace allocation and address translation through base and bounds registers. Segmentation accommodates sparse address spaces while variable-sized blocks require splitting and coalescing.
5. **Chapters 18–24 — Paging: Introduction · Paging: Faster Translations (TLBs) · Paging: Smaller Tables · Beyond Physical Memory: Mechanisms · Beyond Physical Memory: Policies · Complete Virtual Memory Systems · Summary Dialogue on Memory Virtualization**: Fixed-size pages simplify allocation, TLBs accelerate translation, and multilevel tables save space. Locality shapes replacement performance under memory pressure.
6. **Chapters 25–29 — A Dialogue on Concurrency · Concurrency: An Introduction · Interlude: Thread API · Locks · Lock-based Concurrent Data Structures**: Thread creation and joining lead to critical sections and hardware primitives for locks. Counters, lists, and queues show how lock granularity affects contention.
7. **Chapters 30–34 — Condition Variables · Semaphores · Common Concurrency Problems · Event-based Concurrency (Advanced) · Summary Dialogue on Concurrency**: Producers and consumers illustrate waiting with conditions and semaphores. Deadlocks, ordering bugs, and blocking calls in event loops expose different ways progress can fail.
8. **Chapters 35–38 — A Dialogue on Persistence · I/O Devices · Hard Disk Drives · Redundant Arrays of Inexpensive Disks (RAIDs)**: Polling, interrupts, and DMA move requests through devices. Seek and rotation explain disk scheduling, while striping, mirroring, and parity trade capacity for speed or redundancy.
9. **Chapters 39–41 — Interlude: Files and Directories · File System Implementation · Locality and The Fast File System**: Expand pathname lookup and file operations into directory, inode, and data accesses. The Fast File System places related blocks near one another to save seeks.
10. **Chapters 42–46 — Crash Consistency: FSCK and Journaling · Log-structured File Systems · Flash-based SSDs · Data Integrity and Protection · Summary Dialogue on Persistence**: Compare scanning after a crash with replaying a journal. Segment cleaning, flash garbage collection, and checksums address space reclamation and silent corruption.
11. **Chapters 47–51 — A Dialogue on Distribution · Distributed Systems · Sun’s Network File System (NFS) · The Andrew File System (AFS) · Summary Dialogue on Distribution**: Lost messages motivate RPC retries. Stateless NFS requests and AFS cache callbacks have different consequences for server recovery and visibility of shared writes.
12. **Chapters 52–57 — A Dialogue on Security · Introduction to Operating System Security · Authentication · Access Control · Protecting Information With Cryptography · Distributed System Security**: Protection goals distinguish establishing identity from granting access. Encryption and integrity checks extend protection to information exchanged between machines.
