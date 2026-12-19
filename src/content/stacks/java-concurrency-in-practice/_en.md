---
title: "Java Concurrency in Practice"
oneLiner: "An integer factoring service exposes the rules for protecting shared state and leads into decisions about task submission, cancellation, and shutdown."
prerequisites: "Familiarity with Java classes, exceptions, collections, basic thread operations, and generic code."
readingApproach: "Compare the caches in Chapter 5. Draw two requests missing the same key, then inspect failure paths using the cancellation rules in Chapter 7."
sourceDigest: "dcf149f9a9f88cef018359da4c51675a4c3663277f339a4d4f35651d59bfa1cb"
---

## Book Abstract

A factorization service keeps the last number it received and the corresponding factors in two atomic references. Interleave updates from two requests and the cache can hold one number alongside the factors of another. Each reference supports atomic reads and writes, yet a caller gets the wrong answer. Brian Goetz and his coauthors start by identifying the pieces of state that must change together.

The discussion grows from invariants inside one object to publishing objects, composing concurrent collections and sharing a computation across requests. At the service level, someone must decide when to accept work, who can cancel it and what happens to queued tasks during shutdown. A task that occupies a worker while waiting for a child submitted to the same pool can stall a program even in the absence of lock contention.

The later chapters examine liveness, throughput and correctness separately before exploring explicit locks, synchronizers, nonblocking algorithms and the Java Memory Model. The examples use the executors and concurrency utilities of their day. Interpreting the performance experiments calls for particular care about the virtual machine version and the workload under test.

## Mental Models

- **Inventory invariants**: List the writers of each field, group fields that must agree and name the lock guarding them.
- **Trace references**: Follow objects from constructor to collection to client, checking for exposed arrays and partially constructed instances.
- **Map dependencies**: Include workers, queue slots and locks. Does a waiter hold a resource needed to satisfy its own condition?

## Core Theses

- **Visibility leaves compound updates exposed**: Two threads can read the same volatile counter value and lose one increment.
- **Publish immutable snapshots**: Packaging a number and defensively copied factors together lets one safely published reference deliver a consistent pair.
- **Cancellation is cooperative**: Interruption conveys a request. Tasks need response points, a policy for interrupted waits and cleanup for acquired resources.
- **Pool capacity affects liveness**: If every worker awaits a queued subtask, a larger queue still leaves nobody to run it.

## Chapter Guide

1. **Chapter 1 — Introduction**: The benefits of threads come with safety, liveness and performance risks.
2. **Chapter 2 — Thread Safety**: Successive factorizer designs establish one locking policy for related fields.
3. **Chapter 3 — Sharing Objects**: Trace visibility, escape, thread confinement and safe publication.
4. **Chapter 4 — Composing Objects**: Determine when components can take responsibility for thread safety.
5. **Chapter 5 — Building Blocks**: Blocking queues and synchronizers lead to a cache that shares computations.
6. **Chapter 6 — Task Execution**: Executors separate work from scheduling policy and expose opportunities for parallelism.
7. **Chapter 7 — Cancellation and Shutdown**: Coordinate interruption, service termination, abnormal thread exits and JVM shutdown.
8. **Chapter 8 — Applying Thread Pools**: Task dependencies, waiting time and queue capacity inform executor configuration.
9. **Chapter 9 — GUI Applications**: Move expensive work into the background and return updates to the event thread.
10. **Chapter 10 — Avoiding Liveness Hazards**: Transfers expose lock-order deadlocks. Starvation and livelock explain other failures to progress.
11. **Chapter 11 — Performance and Scalability**: Estimate limits from serial work and compare ways to reduce contention.
12. **Chapter 12 — Testing Concurrent Programs**: A bounded buffer supports separate tests of integrity and throughput.
13. **Chapter 13 — Explicit Locks**: Compare interruptible acquisition, fairness policies and read-write locks.
14. **Chapter 14 — Building Custom Synchronizers**: Condition queues motivate waiting protocols and the design of AbstractQueuedSynchronizer.
15. **Chapter 15 — Atomic Variables and Non-blocking Synchronization**: Compare-and-set underpins retry loops and nonblocking structures.
16. **Chapter 16 — The Java Memory Model**: Happens-before relationships explain publication and visibility of initialization.
