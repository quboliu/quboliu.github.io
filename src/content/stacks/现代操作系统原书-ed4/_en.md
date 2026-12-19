---
title: "Modern Operating Systems"
oneLiner: "Processes, address spaces, and files provide a common vocabulary for comparing resource management across operating systems."
prerequisites: "Basic knowledge of processors, memory, and disks and the ability to read simple C programs."
readingApproach: "Trace the producer and consumer example in Chapter 2, then use Chapter 6 to decide whether a wait can resolve itself."
sourceDigest: "7066490dfbae672f80462b3e1fbecc8dfe0cdb4da376d10d4b3a6c79346385f3"
---

## Book Abstract

One program waits for a disk while another is ready to compute. Giving the second program the processor sounds simple. The operating system must preserve the first program’s execution state, keep the two address spaces apart, and wake the right thread when the pending disk operation finally completes. These linked decisions illustrate how an operating system manages resources while presenting a convenient machine to programs.

The chapters on processes, threads, memory, files, and devices introduce the interfaces programs see and compare the scheduling, page replacement, disk layout, and interrupt handling behind them. Deadlocks put separate allocation decisions back into one resource graph. Virtualization and multiprocessing then change the boundaries of the machine. Several systems may share hardware, or several processors may divide up a single workload.

Two case studies in the fourth edition show how these choices fit together in working systems. The Windows discussion of cache management, for example, rewards comparison with the earlier treatment of file systems. The closing design chapter considers interfaces, performance, and project organization together to explain how practical constraints influence the choices available to implementers.

## Mental Models

- **Work inward from an interface**: Break a file read into directory lookup, cache access, and device requests.
- **Hold resources constant**: Compare page faults under different replacement policies with identical traces and frame counts.
- **Draw wait dependencies**: Map holdings and requests together to see which process can finish next.

## Core Theses

- **Workloads shape scheduling**: Interactive response and batch throughput can favor different time slices.
- **Paging depends on locality**: When active pages cannot fit, repeated faults consume time otherwise available for computation.
- **Allocation affects future progress**: Granting an available resource can eliminate the last safe completion sequence.
- **Coordination limits speedup**: Critical sections on shared state limit the throughput gained from more processors.

## Chapter Guide

1. **Chapter 1 — Introduction**: Use hardware, history, and system calls to introduce resource management and machine abstraction.
2. **Chapter 2 — Processes and Threads**: Compare exclusion, synchronization, and scheduling through classic IPC problems.
3. **Chapter 3 — Memory Management**: Develop paging and segmentation from address spaces and test replacement algorithms on reference strings.
4. **Chapter 4 — File Systems**: Trace file and directory operations to block allocation, free space management, and performance.
5. **Chapter 5 — Input/Output**: Follow hardware and software layers through disks, clocks, user interfaces, and power management.
6. **Chapter 6 — Deadlocks**: Compare when detection and recovery, avoidance, and prevention intervene.
7. **Chapter 7 — Virtualization and the Cloud**: Compare two hypervisor types and explore memory and I/O virtualization through VMware.
8. **Chapter 8 — Multiple Processor Systems**: Contrast communication in shared-memory multiprocessors, multicomputers, and distributed systems.
9. **Chapter 9 — Security**: Relate protection models, authentication, and defenses to access decisions.
10. **Chapter 10 — Case Study 1 — UNIX, Linux, and Android**: Trace the UNIX lineage through Linux subsystems and Android platform design.
11. **Chapter 11 — Case Study 2 — Windows 8**: Follow programming interfaces into Windows 8.1 threads, memory, caching, and I/O.
12. **Chapter 12 — Operating System Design**: Connect interface decisions to implementation, performance measurement, and project management.
13. **Chapter 13 — Reading List and Bibliography**: Pair topical reading recommendations with an alphabetical bibliography.
