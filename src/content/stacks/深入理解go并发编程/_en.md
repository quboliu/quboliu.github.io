---
title: "Go Concurrency in Depth"
subtitle: "From Principles to Practice in One Volume"
oneLiner: "A narrow bridge illustrates how Go synchronization primitives coordinate waiting, wakeups, and shared results."
prerequisites: "You have written Go programs with goroutines and channels and can read structs, pointers, and method calls."
readingApproach: "Draw the waiting relationships on the bridge or at the philosophers’ table, then revisit locks, condition variables, and semaphores."
sourceDigest: "ab057feea3048af55f9dfae659603ed413e111440380d269c8108ae310a8fd62"
---

## Book Abstract

A program launches a batch of tasks and waits for them, yet the wait returns early. Every task contains code to increment the counter and report completion. What went wrong? If the scheduler has yet to run any of the new tasks, the waiter can still see zero. Chao Yuepan uses examples where moving a single call changes the outcome to show why correctness depends on every permitted ordering of events.

The book starts with scheduling and the limits of parallel speedup. It takes apart locks, condition variables, pools, contexts, atomic operations and channels. Who blocks, who can wake them and which changes are guaranteed to be visible afterward? The chapter on the memory model brings the ordering guarantees of these tools together so readers can revisit an earlier argument and locate a missing step.

Later chapters extend the discussion to duplicate requests, capacity limits and coordination across nodes. The dining philosophers and sleeping barber problems provide a final comparison of solutions. When reading runtime code, readers need to distinguish an optimization in a particular release from a guarantee available to callers. A successful run alone cannot establish a fixed scheduling order.

## Mental Models

- **Map waits**: Label each blocking point with its release condition and check whether the responsible task can proceed.
- **Trace a read backward**: Follow synchronization events back from a read to the write it is expected to observe.
- **Separate capacity and rate**: Count active tasks and admissions per unit time independently before choosing a limit.

## Core Theses

- **Register work before waiting**: An initial positive addition from zero must precede the wait. Registering inside a new goroutine can be too late.
- **Wakeups require a recheck**: Another task may consume the resource before a waiter reacquires the lock, so the predicate belongs in a loop.
- **Cancellation is cooperative**: A context signals cancellation. Blocked work needs a way to observe that signal and clean up.
- **Coalescing has a time boundary**: Overlapping calls for a key can share one computation. A later call can start fresh after completion.
- **Pools offer no retention guarantee**: Temporary objects can disappear from a pool, so a caller must handle an empty pool.

## Chapter Guide

1. **Chapter 1 — Go Concurrency and the Scheduler**: Distinguish concurrency from parallelism and use Amdahl’s law to bound speedup before examining scheduling.
2. **Chapter 2 — Mutual Exclusion with Mutex**: Trace races and lock evolution through starvation, reentry and accidental lock copies.
3. **Chapter 3 — Read and Write Locking with RWMutex**: Examine reader and writer waits and explain how recursive read locking can deadlock.
4. **Chapter 4 — Coordinating Tasks with WaitGroup**: Relate the counter implementation to late registration, negative counts and incorrect reuse.
5. **Chapter 5 — Condition Variables with Cond**: Connect locked checks, waiting and notification to the need for repeated checks.
6. **Chapter 6 — One-Time Initialization with Once**: Examine one-time execution, recursive calls and failed initialization.
7. **Chapter 7 — Concurrent Maps**: Compare locked maps, sync.Map, sharding and lock-free alternatives.
8. **Chapter 8 — Pooling with Pool**: Trace object retrieval and return and compare temporary, connection and worker pools.
9. **Chapter 9 — More than Context**: Follow values, cancellation and deadlines through derived contexts.
10. **Chapter 10 — Atomic Operations**: Use loads, stores and compare-and-swap in a lock-free queue and distinguish atomicity from visibility.
11. **Chapter 11 — Channel Basics: Another Approach to Concurrency**: Locate panics and goroutine leaks in channel creation, sends, receives and closure.
12. **Chapter 12 — Channel Internals and Pitfalls**: Use reflection with channels and select, then compare notification, exclusion and coordination patterns.
13. **Chapter 13 — The Go Memory Model**: Derive happens-before from sequencing and synchronization and identify missing ordering guarantees.
14. **Chapter 14 — Semaphores**: Compare channel implementations with weighted semaphores and check acquisition against release.
15. **Chapter 15 — Reducing Load with SingleFlight**: Trace how concurrent callers share a result for the same key.
16. **Chapter 16 — Cyclic Barriers**: Follow tasks as they rendezvous and advance together across successive rounds.
17. **Chapter 17 — Group Operations**: Collect task errors with ErrGroup and compare groups that impose capacity limits.
18. **Chapter 18 — Rate Limiting**: Compare burst handling in token and leaky buckets before considering distributed limits.
19. **Chapter 19 — Go Concurrency and the Scheduler**: Explore coordination across nodes through leader election, distributed locks, queues, barriers and software transactional memory.
20. **Chapter 20 — Concurrency Patterns**: Compare request and event handling in circuit breakers, timeouts and reactors.
21. **Chapter 21 — Classic Concurrency Problems**: Compare synchronization strategies for dining philosophers, the barber, a water factory and Fizz Buzz.
