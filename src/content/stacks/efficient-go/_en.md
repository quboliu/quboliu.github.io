---
title: "Efficient Go"
subtitle: "Data-Driven Performance Optimization"
oneLiner: "Repeated experiments on a file summation program show how performance goals determine what to measure, what to change, and when to stop."
prerequisites: "Familiarity with file handling, Go benchmarks, the stack, the heap, and garbage collection."
readingApproach: "Set time and memory limits for the sum in Chapter 10, then consult Chapters 8 and 9 for measurement techniques."
sourceDigest: "95458aa644ed6038ee724a6deebd214992820489647f90daad89d5c9bb3ebfb1"
---

## Book Abstract

How much memory does the fastest way to sum a file of integers require? Reading the entire file makes it easy to split lines and divide work among workers. As files grow, temporary slices and string conversions can dominate the resource bill. Bartłomiej Płotka revisits the same summation program through several revisions, naming the metric he wants to improve and measuring the effect of each change.

The book starts with how long users can wait and how many resources a system can afford. It then descends into processor caches, operating system memory management, and the Go runtime. Understanding these mechanisms prepares the reader to choose useful signals, question whether a benchmark represents actual work, and locate code worth changing in a profile.

The summation experiments compare eliminating conversions, reading a stream, and distributing work across workers. Reducing peak memory and shortening elapsed time can favor different implementations. The closing patterns cover reducing allocations, reusing storage, and recycling objects. Their value in another application depends on the distribution of its inputs and the objectives agreed upon before the first measurement on the target machine.

## Mental Models

- **Budget resources first**: Set latency and memory limits for a given workload to decide when optimization can stop.
- **Trace costs downward**: Follow a conversion into allocation, copying, and cache access to form a hypothesis a profile can test.
- **Change the scale**: Translate a function benchmark into its contribution to a whole request to estimate the visible gain.

## Core Theses

- **Goals determine efficiency**: Caching spends memory to save computation. The scarcer resource determines whether the exchange pays.
- **Allocation and retention differ**: Short-lived objects can generate substantial collection work even when little memory remains live at sampling time.
- **Streaming bounds resident input**: Incremental summation keeps the current chunk and partial sums without retaining the entire file.
- **Parallelism incurs coordination**: Partitioning, dispatch, and reduction can consume the time saved by parallel computation.

## Chapter Guide

1. **Chapter 1 — Software Efficiency Matters**: User delays and resource waste establish when optimization matters.
2. **Chapter 2 — Efficient Introduction to Go**: Basic and advanced language features frame the question of how fast Go is.
3. **Chapter 3 — Conquering Efficiency**: Set goals and choose between architectural, algorithmic, and local changes.
4. **Chapter 4 — How Go Uses the CPU Resource (or Two)**: Assembly and compiler output illuminate caches, memory stalls, and scheduling.
5. **Chapter 5 — How Go Uses Memory Resource**: Trace physical memory and operating system mappings into Go memory management.
6. **Chapter 6 — Efficiency Observability**: Latency instrumentation shows how metric definitions affect interpretation.
7. **Chapter 7 — Data-Driven Efficiency Assessment**: Compare complexity estimates with benchmarks and examine experimental reliability.
8. **Chapter 8 — Benchmarking**: Design microbenchmarks and system workloads for different experimental questions.
9. **Chapter 9 — Data-Driven Bottleneck Analysis**: Use CPU, heap, and goroutine profiles to narrow the search for a cause.
10. **Chapter 10 — Optimization Examples**: Revise file summation from splitting and parsing through streamed sharding.
11. **Chapter 11 — Optimization Patterns**: Reduce allocations, reuse and recycle memory, and verify resource cleanup.
