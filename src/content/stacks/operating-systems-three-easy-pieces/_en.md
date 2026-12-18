---
title: "Operating Systems: Three Easy Pieces"
oneLiner: "Processes, address spaces, and files reveal how a kernel isolates programs, coordinates access to shared state, and restores consistency after a crash."
prerequisites: "Ability to read C programs that use pointers and familiarity with registers, the stack, and instruction execution."
readingApproach: "Trace scheduling and thread interleavings in Chapters 8 and 26 by hand, then check your predictions with the simulators. After Chapter 42, inject crashes into the xv6 journaling project in Appendix H."
sourceDigest: "90fc3174c8d9c1058b9c493467280c194504417fee5847309133b9d25348a36f"
---

## Extended Abstract

Two processes print the same address, `0x200000`, and each can change the value there without disturbing the other. Two threads in one process each increment a shared counter, yet the count may rise by only one. Explaining both experiments in the introduction requires knowing which parts of a program’s state remain private and which are shared as the processor switches between tasks.

The answer explains why virtualization precedes concurrency. In different processes, the same virtual address can map to different physical pages. Threads in one process share an address space. Even on a single core, both can load the same old value and then store the same new one. The chapters on persistence extend this reasoning to crashes. Appending a block changes a file’s inode and the allocation bitmap as well as the data block itself. If only the bitmap reaches disk, the system has allocated a block that no file references. Later chapters extend sharing across machines through network file systems and examine authentication and access control.

Dialogues introduce the problems. C programs and timelines put proposed solutions to the test. Under the initial rules for the multilevel feedback queue in Chapter 8, a job can keep its high priority by yielding just before each time slice expires. Charging the job for all the CPU time it uses at each level closes that loophole.

## Key Pillars

- **Limited direct execution** lets user code run on the processor. A timer interrupt returns control to the kernel, and scheduling policy determines which process runs next.
- **Address translation** requires a page table lookup on a TLB miss. If the page has been swapped out, the process also has to wait for a disk read.
- **Condition variables** let consumers sleep while a buffer is empty. Another thread may take the item before a woken consumer reacquires the lock, so the consumer must check the condition in a loop.
- **Ordered journaling** logs only metadata and ensures that new data reaches disk before the journal commit, saving a second write of the user data.

## Distinctive Value & Scope

An interface manual explains how to call `fsync`. By tracing write order, the book explains why a structurally consistent file system can still lose an application’s latest changes. Locating the precise point where a particular kernel waits for a device to finish a write requires the source for that release.
