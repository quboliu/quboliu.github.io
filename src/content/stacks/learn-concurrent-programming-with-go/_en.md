---
title: "Learn Concurrent Programming with Go"
oneLiner: "Building synchronization tools and tracing waiting tasks reveal how shared memory and message passing coordinate concurrent work."
prerequisites: "Ability to read Go functions, loops, and structs and to work with arrays."
readingApproach: "Draw a timeline for the two goroutines in Chapter 6, then explain every barrier in the matrix multiplication example."
sourceDigest: "f0aa130ca33f002c063d6171f785f664da6bc30e37e42ff2d16a5e9db7820734"
---

## Book Abstract

Can two goroutines start another round as soon as each finishes its own part of a matrix? If the next round reads the other worker’s results, the first to finish must wait. If the main program only needs to know when all computation has ended, workers need never wait for one another. Drawing both timelines reveals a difference between a barrier and a waitgroup. They release different participants at different points in the computation.

The author starts with threads, shared variables, and races, then asks readers to construct each new tool from primitives they already understand. A condition variable coordinates waiting, a count represents available permits, and queues and wakeups help implement a channel. With message passing the questions shift to splitting and merging streams and telling producers when a consumer leaves early. The closing chapters connect task granularity and deadlock to the machinery inside a lock. Homemade primitives expose waiting conditions and costs. Using one in a real application would also require addressing contention and platform differences that library implementations already handle. The useful exercise is to predict which participant can run next before executing the example.

## Mental Models

- **Draw release conditions**: Identify the state each waiter needs and the participant able to change it.
- **Build the primitive**: Implement a channel with locks and condition variables to expose the handoff.
- **Graph the waits**: Follow resource ownership and request edges for cycles and inspect channel dependencies too.

## Core Theses

- **Protect the whole update**: Locking the read and write separately can still let one update overwrite another.
- **Recheck after waking**: Another task may consume the resource before a waiter reacquires the lock.
- **Buffers absorb temporary differences**: A persistently slower consumer eventually fills a finite queue and stalls the producer.
- **Decomposition costs time**: Scheduling tiny tasks and combining results can cost more than parallel execution saves.

## Chapter Guide

1. **Chapter 1 — Stepping into concurrent programming**: Evaluate concurrency through throughput, responsiveness, and scaling limits.
2. **Chapter 2 — Dealing with threads**: Compare processes, threads, and goroutines and distinguish concurrency from parallelism.
3. **Chapter 3 — Thread communication using memory sharing**: Interleave shared reads and writes to reproduce races.
4. **Chapter 4 — Synchronization with mutexes**: Bound critical sections and examine where reader–writer locks permit concurrent reads.
5. **Chapter 5 — Condition variables and semaphores**: Wait for state changes and count permits to limit simultaneous access.
6. **Chapter 6 — Synchronizing with waitgroups and barriers**: Compare collecting completion signals with rendezvous between rounds.
7. **Chapter 7 — Communication using message passing**: Derive a channel implementation from send and receive semantics.
8. **Chapter 8 — Selecting channels**: Multiplex communication with select, disable cases with nil channels, and compare shared memory.
9. **Chapter 9 — Programming with channels**: Connect CSP to pipelines, fan-in, fan-out, broadcast, and quit signals.
10. **Chapter 10 — Concurrency patterns**: Decompose by task or data and compare fork/join, worker pools, and pipelines.
11. **Chapter 11 — Avoiding deadlocks**: Use a ledger and resource allocation graphs to analyze circular waits and channel deadlocks.
12. **Chapter 12 — Atomics, spin locks, and futexes**: Build a lock with compare-and-swap and examine spinning versus kernel-assisted sleep.
