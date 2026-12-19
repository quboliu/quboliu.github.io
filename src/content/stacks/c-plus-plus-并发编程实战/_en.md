---
title: "C++ Concurrency in Action"
oneLiner: "A contested stack operation connects the design of concurrent interfaces to memory ordering, object lifetime, and the division of work among threads."
prerequisites: "Ability to read C++ templates, references, smart pointers, destructors, and exception handlers."
readingApproach: "Draw the interleaving in Chapter 3, then mark who can still access a removed node in the implementations in Chapters 6 and 7."
sourceDigest: "170531ea00ea509423946307ccf8d164b07005fdabf4807487de7bf7e550ad54"
---

## Book Abstract

Two threads share a stack. One checks that the stack contains an element. The other removes the last item before the first can read it. Every member function could acquire a mutex on entry and release it on return, yet the first caller would still try to read an empty stack. Anthony Williams uses this gap to ask what a caller can safely assume about an operation.

Thread creation, ownership transfer and shutdown lead into cooperation through mutexes, condition variables and futures. After introducing the memory model, Williams returns to stacks and queues, narrowing the scope of locks and then exploring atomic operations. A node can disappear from a list while another thread still holds its address. Deciding when to reclaim its storage becomes a separate design problem.

The discussion widens to work partitioning, thread pools and parallel standard algorithms. As tasks shrink, scheduling and cache contention can consume the gains from parallelism. The second edition supplies criteria for comparing partitions. Measuring speedup still requires a representative input, a sequential baseline and measurements on the machine that will run the program.

## Mental Models

- **Pause between calls**: Switch threads between checking, reading and removing an item. Which assumptions can another caller invalidate?
- **Track two lifetimes**: Mark when a node leaves the structure and when the last potential reader relinquishes it.
- **Inspect cache lines**: Map frequently updated fields to cache lines to check whether independent counters share one.

## Core Theses

- **Interfaces define atomic units**: A pop that returns an item or reports an empty stack removes the caller’s dependence on an earlier check.
- **Wakeups require a predicate check**: Another consumer can take the data before a waiter regains the lock. Retest the predicate under that lock.
- **Publication needs ordering**: An acquire load that reads from a release store carries earlier writes to the reader through that synchronization edge.
- **Lock freedom guarantees collective progress**: One contender can keep losing and retrying while others complete operations. An individual call may have no time bound.

## Chapter Guide

1. **Chapter 1 — Hello, World of Concurrency in C++!**: Separation of concerns and performance motivate a first threaded program.
2. **Chapter 2 — Managing Threads**: Follow argument passing, ownership transfers and the obligation to join on exceptional paths.
3. **Chapter 3 — Sharing Data Between Threads**: A stack race motivates mutex coverage and an ordering discipline for multiple locks.
4. **Chapter 4 — Synchronizing Concurrent Operations**: Compare waiting for conditions, obtaining one-shot results and setting deadlines.
5. **Chapter 5 — The C++ Memory Model and Operations on Atomic Types**: Atomic operations and memory orders constrain which values a thread can observe.
6. **Chapter 6 — Designing Lock-Based Concurrent Data Structures**: Separate locks at the ends of a queue reveal when pushes and pops can overlap.
7. **Chapter 7 — Designing Lock-Free Concurrent Data Structures**: Compare-and-exchange updates the stack head while hazard pointers offer a way to defer reclamation.
8. **Chapter 8 — Designing Concurrent Code**: Compare data and task partitions against load imbalance and false sharing.
9. **Chapter 9 — Advanced Thread Management**: Evolve a shared queue into a work-stealing pool and examine interruption.
10. **Chapter 10 — Parallel Algorithms**: Execution policies specify how algorithms may schedule user functions.
11. **Chapter 11 — Testing and Debugging Multithreaded Applications**: Classify concurrency bugs and narrow down failures through controlled scheduling and stress tests.
