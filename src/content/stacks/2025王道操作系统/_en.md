---
title: "Operating Systems Review Guide for the 2025 Graduate Entrance Examination"
oneLiner: "Exam problems use timelines, page tables, and resource allocations to teach how system state changes."
prerequisites: "Familiarity with queues, binary arithmetic, and the memory hierarchy."
readingApproach: "Draw each state before reading the solution. Group mistakes by the condition you missed and retry with new numbers a few days later."
sourceDigest: "e74580b29a6948cd2d5298d29ae89af990cbed3ffae51cf3d7d213e563925d12"
---

## Extended Abstract

Two students use shortest job first and get different average turnaround times. One sorted the entire list before starting, including jobs that had yet to arrive. This exam guide from Wangdao Forum trains readers to reconstruct the decision behind a calculation. At what instant does the scheduler choose, and which jobs can it consider at that instant?

The opening chapter connects operating system services to the way programs enter the kernel. Processes and threads compete for processor time, but synchronization can keep a process waiting even when a processor is idle. Memory management introduces another reason to wait. A reference to a missing page may require a disk read. The chapters on files and I/O follow the rest of that request as the system locates data, arranges a transfer, and signals completion.

Each topic comes with exercises and worked answers. For page replacement, try drawing a row for each frame and a column for each reference. Mark every hit. A hit can change the next victim under least recently used replacement while leaving the first-in, first-out queue untouched. That quiet difference often explains a much later discrepancy in fault counts.

## Key Pillars

- **Scheduling decisions** depend on whether the policy allows a new arrival to preempt the running job.
- **Synchronization order** matters when a buffer fills. A producer that reserves space before taking the mutex leaves the consumer free to make room.
- **Address translation** preserves the low bits that encode the offset within a page. Page size determines how many bits to keep.
- **Disk scheduling** requires tracking the head from its initial position and direction. A trip to the endpoint costs more than an early reversal.

## Distinctive Value & Scope

Multiple choice questions expose confused definitions. Longer problems show how changing one condition affects every subsequent decision. The exercises usually specify the algorithm and its costs. Measuring how long a real page fault takes requires runtime evidence to distinguish a cached read from physical disk I/O.
