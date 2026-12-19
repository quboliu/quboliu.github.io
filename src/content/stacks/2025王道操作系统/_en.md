---
title: "Operating Systems Review Guide for the 2025 Graduate Entrance Examination"
oneLiner: "Exam problems use timelines, page tables, and resource allocations to teach how system state changes."
prerequisites: "Familiarity with queues, binary arithmetic, and the memory hierarchy."
readingApproach: "Draw each state before reading the solution. Group mistakes by the condition you missed and retry with new numbers a few days later."
sourceDigest: "0190cad43e70eae839597faf7277e9a6ce5b98033da82ee28b50502d7a60fca0"
---

## Book Abstract

A process requests a disk read and another process gets the CPU. When the disk finishes, does the first process immediately resume? The review guide breaks that question into steps that fit on paper. Mark the transitions into and out of the blocked state, check the ready queue under the stated preemption rule, and only then fill in the execution timeline.

Five chapters move from privileged instructions, interrupts, and system calls to the management of processors, memory, files, and devices. Exercises and worked answers accompany individual topics. Each chapter ends by revisiting distinctions that often cause mistakes. A single virtual address provides practice in extracting a page number, consulting the translation lookaside buffer, and deciding whether a page fault occurs. Changing one initial condition can change the number of memory accesses.

The method works particularly well for diagnosing errors in exam solutions. Write down arrival order, initial head position, and tie breaking rules before computing mean turnaround or disk head travel. Two solutions can then be compared at the exact step where they diverge. Caching and parallel work on real hardware complicate any prediction of elapsed time. Even when two scheduling algorithms move the disk head the same total distance, the last request in the queue can experience quite different waiting times.

## Mental Models

- **Record each event**: At arrivals, quantum expirations, and I/O completions, record the running task, ready queue, and reasons for blocking.
- **Count by layer**: Give translation lookups, page tables, data accesses, and disk transfers separate columns with their own costs.
- **Test an interleaving**: Change the order of process steps and see whether the synchronization scheme preserves its invariant.

## Core Theses

- **Wakeup restores eligibility**: A satisfied wait makes a process ready. Scheduling policy determines when it runs.
- **Unsafe states can resolve**: Without a safe sequence, maximum demands cannot all be guaranteed. Smaller actual requests may still allow completion.
- **A translation miss can find a resident page**: A present page table entry supplies the frame number without a disk transfer.
- **Indexes occupy storage**: Count allocated indirect blocks at every level as well as unused space in the final data block.

## Chapter Guide

1. **Chapter 1 — Computer System Overview**: Batch processing, time sharing, interrupts, bootstrapping, and virtual machines illustrate how the OS gains control.
2. **Chapter 2 — Processes and Threads**: Compute turnaround from schedules, coordinate tasks with semaphores, and check resource grants for deadlock avoidance.
3. **Chapter 3 — Memory Management**: Compare partitioning, paging, and segmentation, then simulate replacement over a page reference string.
4. **Chapter 4 — File Management**: Follow directory lookup and allocation to locate the block containing a given file offset.
5. **Chapter 5 — Input/Output Management**: Compare interrupts and DMA, then examine buffering, disk scheduling, and the costs of solid-state storage.
