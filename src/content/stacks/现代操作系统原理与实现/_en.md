---
title: "Modern Operating Systems: Principle and Implementation"
oneLiner: "Compare service calls in monolithic kernels and microkernels, then explore isolation costs through ARM64 and ChCore exercises."
prerequisites: "Knowledge of C, computer organization, and basic data structures."
readingApproach: "Read Chapter 3 on system structure, then diagram a round trip in the Binder and ChCore examples in Chapter 7."
sourceDigest: "3cd94f449a4e8ad0b467ad0d0a20fd958e333095ef034c0694016ee769e079aa"
---

## Book Abstract

When an application reads a file, the code that resolves the pathname might run inside the kernel or in a separate user process. Both designs can offer similar interfaces. The placement of the service determines how many protection boundaries a request crosses, who can access the buffer, and what can run while the service thread waits for the disk.

Starting with ARM64 hardware, the book develops operating system structure from exceptions, privilege levels, and address translation. Memory and threads clarify what a process owns and what a processor executes. Scheduling, interprocess communication, and synchronization explain how the participants cooperate. Comparing Binder and ChCore makes it possible to separate argument transfer, the handoff of execution, and the return of results in a single service request.

The printed text closes with devices and system virtualization. The contents also list an online advanced section and six ChCore labs that progress from machine startup to a file system and shell. Reading the labs alongside the principles gives each stage a concrete question. What facilities does the kernel already have that allow the next service to start working?

## Mental Models

- **Map protection domains**: Place services and drivers in address spaces and count crossings for one request.
- **Separate ownership from execution**: Track process mappings, thread registers, and the entity selected by the scheduler.
- **Check dependencies in boot order**: Before launching a user process, check allocation, mapping, and exception entry.

## Core Theses

- **Service placement changes communication costs**: An isolated service can contain some failures while requiring argument transfer and execution handoffs.
- **Translation enforces protection**: Page tables can grant different rights to participants mapping the same frame.
- **Shared memory needs coordination**: Participants with a common buffer still need rules for writing and consuming data.
- **Virtualization spans resources**: Guests need a memory view and controlled device access alongside processor state.

## Chapter Guide

1. **Chapter 1 — Operating System Overview**: Relate abstractions and resource management to application and hardware needs.
2. **Chapter 2 — Hardware Architecture**: Examine privilege levels, exception entry, and memory access on ARM64.
3. **Chapter 3 — Operating System Structure**: Compare service placement and invocation in monolithic kernels and microkernels.
4. **Chapter 4 — Memory Management**: Connect physical allocation and page tables to process address spaces.
5. **Chapter 5 — Processes and Threads**: Compare state and switching for processes, threads, and fibers.
6. **Chapter 6 — Operating System Scheduling**: Relate runnable task selection to response, fairness, and efficiency.
7. **Chapter 7 — Interprocess Communication**: Compare how Binder and ChCore carry requests between address spaces.
8. **Chapter 8 — Synchronization Primitives**: Develop atomic operations, locks, and waiting from races on shared data.
9. **Chapter 9 — File Systems**: Follow pathnames and file operations to directories and data placement.
10. **Chapter 10 — Device Management**: Trace request submission by drivers and completion notification by devices.
11. **Chapter 11 — System Virtualization**: Use KVM and QEMU to distinguish roles in CPU, memory, and device virtualization.
12. **Chapter 12 — Multicore and Multiprocessor Systems**: The online advanced section opens with work distribution and sharing across processors.
13. **Chapter 13 — File System Crash Consistency**: Consider whether data and metadata agree after an interrupted update.
14. **Chapter 14 — Network Protocol Stacks and Systems**: Follow sending and receiving across protocol layers and operating system services.
15. **Chapter 15 — Lightweight Virtualization**: Examine which resources isolated environments can share.
16. **Chapter 16 — Operating System Security**: Connect protected resources and requesting principals to permission enforcement.
17. **Chapter 17 — Operating System Debugging and Measurement**: Relate observable behavior to execution state when diagnosing problems.
18. **Chapter 18 — Formal Proof**: Distinguish specifying a property from proving it for an implementation.
19. **Chapter 19 — Lab 1 — Machine Startup**: The online ChCore labs begin with the handoff from machine startup to the kernel.
20. **Chapter 20 — Lab 2 — Memory Management**: Implement allocation and address mapping in the teaching kernel.
21. **Chapter 21 — Lab 3 — User Processes and Exception Handling**: Run user code and trace exceptions back into the kernel.
22. **Chapter 22 — Lab 4 — Multicore Processing**: Extend execution to several cores and examine concurrent access to shared state.
23. **Chapter 23 — Lab 5 — File System and Shell**: Exercise file operations and system services through a shell.
24. **Chapter 24 — Lab 6 — Advanced Practice**: Extend the system assembled over the preceding five labs.
