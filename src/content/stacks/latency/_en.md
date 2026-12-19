---
title: "Latency"
subtitle: "Reduce delay in software systems"
oneLiner: "Enberg follows the delay between an action and its visible effect to distinguish eliminating work, reducing waits, and showing results early."
prerequisites: "Familiarity with threads, memory hierarchies, network requests, and simple distributions."
readingApproach: "Analyze request times with Chapter 2, then compare Chapters 7 and 11 to separate completion time from perceived delay."
sourceDigest: "95bcd37a86fe23239fc124243b7d0196a175172e87e195eb7ecef668834d850f"
---

## Book Abstract

A page requests data from a hundred nodes in parallel and waits for every result. Suppose each node independently has a one percent chance of exceeding a threshold. The page has nearly a two-thirds chance of exceeding it. Enberg starts by defining when an operation begins and ends, then shows how serial dependencies, parallel requests, and queues transform component distributions into the delays users experience.

The first set of interventions changes how far data travels. Embedding a database in an application, placing replicas near readers, partitioning records, and caching results all change the access path. Each also changes the requirements for sharing, updating, or locating data. Inside a process, the search turns to avoidable serialization, allocation, and system calls. A queue with one producer and one consumer makes the cost of synchronization visible.

The final chapters reconsider the endpoint of the measurement. Asynchronous processing can defer work, and optimistic updates can advance visible feedback. Both can make an interface feel faster. Evaluating the improvement requires measuring the backlog, accounting for corrections when predictions fail, and establishing whether the user needs an immediate acknowledgment or a completed operation.

## Mental Models

- **Mark timing boundaries**: Record submission, first feedback, and completion to see which interval actually shrank.
- **Follow dependencies**: Add serial durations, take the maximum across required parallel branches, and account for time in queues.
- **Trace distance**: Inspect movement across hosts, cores, and memory levels to find opportunities for colocation.

## Core Theses

- **Throughput can hide waiting**: Larger batches amortize fixed costs while early arrivals wait longer for the batch to fill.
- **Fan-out amplifies the tail**: Waiting for every branch gives more opportunities for a rare slow response to determine completion.
- **Replication redistributes delay**: Nearby reads shorten trips. Synchronous copies delay writes while asynchronous copies permit stale reads.
- **Predictions consume real resources**: Correct prefetches save foreground waits. Wrong guesses consume bandwidth and cache capacity needed by real requests.

## Chapter Guide

1. **Chapter 1 — Introduction**: Define latency in terms of perception and measurement and distinguish it from bandwidth and energy use.
2. **Chapter 2 — Modeling and measuring latency**: Model compound delays with distributions and apply the analysis to network measurements.
3. **Chapter 3 — Colocation**: Compare inter- and intranode access with a REST API backed by an embedded database.
4. **Chapter 4 — Replication**: Study consistency and synchronization through Viewstamped Replication and a replicated key–value store.
5. **Chapter 5 — Partitioning**: Explore physical and logical layouts, routing, and skew through horizontal partitioning in SQLite.
6. **Chapter 6 — Caching**: Connect hit rates, eviction, expiry, and coherence in an application cache built with Moka.
7. **Chapter 7 — Eliminating work**: Investigate algorithms, encoding, memory, and operating system overhead with Criterion benchmarks.
8. **Chapter 8 — Wait-free synchronization**: Move from mutex contention to atomics and memory barriers in a single-producer, single-consumer queue.
9. **Chapter 9 — Exploiting concurrency**: Compare sequential and concurrent execution and examine how transaction conflicts limit parallel gains.
10. **Chapter 10 — Asynchronous processing**: Distinguish asynchronous I/O from deferred work, apply backpressure, and track failures.
11. **Chapter 11 — Predictive techniques**: Evaluate mistakes in prefetching, optimistic updates, speculative execution, and predictive resource allocation.
