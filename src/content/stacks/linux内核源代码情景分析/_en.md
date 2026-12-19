---
title: "Linux Kernel Source Code Analysis by Scenario"
oneLiner: "Trace a read, page fault, or connection through the kernel subsystems that cooperate to complete it."
prerequisites: "Ability to read C with function pointers and linked lists, plus familiarity with processes, descriptors, and interrupts."
readingApproach: "Start with pipes in Chapter 6. Consult Chapter 5 for file operations and Chapter 4 for waiting and waking."
sourceDigest: "798463c97b3d27b4281677d9d5848c400c003d745aa5f36d18702fb3c6c9652a"
---

## Book Abstract

Two processes exchange data through a pipe. The reader arrives first and finds no bytes available. Does the read finish immediately or wait for another process to supply data? Mao Decao and Hu Ximing take the reader to the point where the kernel decides. The byte count alone leaves two questions unanswered. Is a writer still present, and did the caller request nonblocking operation?

The book establishes processor addressing, memory management, and system call entry before turning to processes, files, and communication. Follow a pipe read and a descriptor leads to an open file. Its operations table dispatches the generic request to the pipe implementation. A reader waiting for data can join a wait queue and give up the processor. A writer can wake it after supplying data, but the scheduler determines when it actually resumes.

Scenarios expose the branches in an apparently simple operation. Compare an anonymous pipe with the opening of a named pipe to see how the participants find each other. The socket chapter separates binding, listening, accepting, and initiating a connection. That structure invites a diagram interleaving calls on the two sides. Details such as the device file system reflect the kernel generation examined here.

## Mental Models

- **Fix a scenario**: Change only whether the writer has closed and locate the first divergent branch.
- **Resolve indirect calls**: Trace operations tables back to installation to identify the implementation.
- **Pair the paths**: Align waiter and waker accesses to shared queues and conditions.

## Core Theses

- **Empty pipes have three outcomes**: With writers, reads wait or report temporary unavailability. Without writers, an empty pipe returns EOF.
- **Valid addresses can fault**: Fault handling can supply a missing translation in a permitted region and retry.
- **Wakeup precedes switching**: An event makes a task runnable. Scheduling selects it before its context resumes.
- **Listening and conversation use separate sockets**: Accept returns a connection descriptor and leaves the listener available.

## Chapter Guide

1. **Chapter 1 — Preliminaries**: x86 addressing and paging prepare readers for C and assembly interfaces.
2. **Chapter 2 — Memory Management**: Bounds violations and stack growth lead to page turnover, brk, and mmap.
3. **Chapter 3 — Interrupts, Exceptions, and System Calls**: Compare entry, dispatch, and return for interrupts, page faults, and system calls.
4. **Chapter 4 — Processes and Scheduling**: Locate switching decisions across creation, program replacement, exit, and waiting.
5. **Chapter 5 — File Systems**: Follow dispatch through lookup, permission checks, mounting, and I/O.
6. **Chapter 6 — Traditional Unix Interprocess Communication**: Compare wait conditions for pipes, signals, messages, shared memory, and semaphores.
7. **Chapter 7 — Socket-Based Interprocess Communication**: Pair binding, listening, and acceptance with client connection, then follow transfers and close.
8. **Chapter 8 — Device Drivers**: Device nodes and modules lead into PCI, block devices, terminals, USB, and asynchronous I/O.
9. **Chapter 9 — Symmetric Multiprocessing Architecture**: Revisit exclusion, cache coherence, interrupts, and scheduling on multiple CPUs.
10. **Chapter 10 — System Boot and Initialization**: Locate earlier structures across three initialization stages, then examine shutdown and reboot.
