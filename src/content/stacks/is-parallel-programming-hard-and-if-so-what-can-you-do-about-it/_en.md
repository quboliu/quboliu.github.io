---
title: "Is Parallel Programming Hard, And, If So, What Can You Do About It?"
oneLiner: "Counters and shared data structures put the correctness and scalability of parallel algorithms to the test."
prerequisites: "Ability to read multithreaded C and reason about pointers, mutexes, and scheduling."
readingApproach: "Try the counting quizzes, then impose a hard limit on one implementation and identify the operations that require coordination."
sourceDigest: "146d55152cb1064aa8f7a759a2f19beef7a80979b980b6dda00463ff2b52d0b1"
---

## Book Abstract

Ask every processor to increment a shared counter and each update may get slower as processors join in. Give each processor a private counter and the reader must gather the pieces. Now let the count represent places remaining under a hard limit. An approximation acceptable for traffic statistics may admit too many users. McKenney repeatedly changes the requirements of this small problem to reveal where each synchronization scheme spends its time.

Cache coherence explains much of the cost of shared writes. The next questions are whether data can be partitioned, whether updates can travel to a designated thread, and whether reclamation can wait. Locking, ownership, and read-copy update lead into concurrent data structures. Traces, assertions, and state-space exploration help investigate rare executions. Later case studies revisit counting and object lifetimes, combining techniques originally introduced in isolation.

Many examples draw on C programs and the Linux kernel. Before transferring an idiom, check which ordering guarantees the target language and runtime provide and exactly how long a reader may retain a reference to a shared object. The quick quizzes scattered through the chapters often bring these hidden assumptions into the open.

## Mental Models

- **Specify precision first**: List update and read rates, acceptable error, and hard limits before designing a counter.
- **Follow the cache line**: Mark which CPU needs write access over time and count transfers per logical update.
- **Split object lifetimes**: Distinguish removal from an index, the final use of a reference, and memory reclamation.

## Core Theses

- **Partitioning changes synchronization frequency**: Local updates avoid global contention while queries across partitions still pay for aggregation.
- **Lock cost depends on contention**: Short uncontended sections can be cheap while a heavily shared lock queues processors.
- **Removal precedes reclamation**: After unlinking an object, an RCU updater must allow preexisting readers that could hold it to finish their read-side sections.
- **Observation changes timing**: Tracing can hide a rare failure. Checking small models can expose interleavings missed under stress.

## Chapter Guide

1. **Chapter 1 — How To Use This Book**: Choose a route by experience and use quick quizzes to test reasoning.
2. **Chapter 2 — Introduction**: Weigh performance, productivity, and cost when deciding whether to parallelize.
3. **Chapter 3 — Hardware and its Habits**: Compare local work with interprocessor communication through cache coherence.
4. **Chapter 4 — Tools of the Trade**: Build working examples with processes, threads, and atomic operations.
5. **Chapter 5 — Counting**: Move from statistics to bounded counts, balancing distributed updates against precise reads.
6. **Chapter 6 — Partitioning and Synchronization Design**: Partition data or work and identify operations that still cross boundaries.
7. **Chapter 7 — Locking**: Examine granularity, acquisition order, deadlock, and lock implementations.
8. **Chapter 8 — Data Ownership**: Compare shipping operations to a designated thread with keeping private data.
9. **Chapter 9 — Deferred Processing**: Study delayed reclamation with reference counts, hazard pointers, and RCU.
10. **Chapter 10 — Data Structures**: Contrast partitionable, read-mostly, and indivisible structures under load.
11. **Chapter 11 — Validation**: Combine tracing, assertions, static analysis, and review to investigate intermittent bugs.
12. **Chapter 12 — Formal Verification**: Compare state-space search, axiomatic approaches, and stateless model checking.
13. **Chapter 13 — Putting It All Together**: Revisit counters and reference management with sequence locks and RCU.
14. **Chapter 14 — Advanced Synchronization**: Examine progress requirements in lock avoidance, nonblocking algorithms, and real-time computing.
15. **Chapter 15 — Advanced Synchronization: Memory Ordering**: Use small concurrent programs to study observable memory orders across processors.
16. **Chapter 16 — Ease of Use**: Apply an API rating scale and a Mandelbrot computation to assess usability.
17. **Chapter 17 — Conflicting Visions of the Future**: Compare prospects for transactional memory, formal regression testing, and functional parallelism.
18. **Chapter 18 — Looking Forward and Back**: Return to the difficulty of parallel programming and review design choices that reduce implementation effort.
