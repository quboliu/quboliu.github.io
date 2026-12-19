---
title: "100 Go Mistakes and How to Avoid Them"
oneLiner: "A hundred plausible mistakes expose assumptions worth questioning during a Go code review."
prerequisites: "Familiarity with slices, interfaces, error returns, and goroutines."
readingApproach: "Read mistakes 20 through 26 together. Draw the backing arrays before changing the capacity and checking your predictions."
sourceDigest: "f9b5b37a29f3bd521624642ac8097aa761024c1fce07c15380306592b855f318"
---

## Book Abstract

A function appends an element to a slice and returns the result. The caller discards it. The original slice still has the same length, so how did a value in another slice change? If the first slice had capacity to spare, the append could write into an array that both slices share. Teiva Harsanyi builds his investigations around small programs that compile cleanly and produce a surprise.

The hundred mistakes begin with package organization and interface design. They move through numbers, strings, loops, and methods before following errors up the call stack and data between goroutines. Later chapters apply the same scrutiny to database queries, unit tests, and performance measurements. A useful way to read each example is to predict the output, vary one condition, and locate the first step where the prediction breaks down.

In a code review, these examples invite three different questions. What does the language guarantee? What does a library expect from its caller? Which decisions can the compiler change? The loop variable examples in particular reward checking the language version selected by the project before trying to reproduce the results.

## Mental Models

- **Map shared storage**: Mark the start, length, and capacity of each slice and shade the array positions a write could reach.
- **Read from the call site**: Work backward from the failures a caller must distinguish to the information a function should return.
- **Try another schedule**: Find a second legal ordering of concurrent operations and check whether the conclusion survives.

## Core Theses

- **Capacity affects visibility**: An append beyond capacity allocates a new array. With room to spare, another slice may see the write.
- **Interfaces carry types**: An error interface holding a typed nil pointer retains its concrete type and compares unequal to nil.
- **Wrapping makes a promise**: Once callers can inspect an underlying error, replacing an implementation may change their control flow.
- **Sleep cannot prove completion**: A fixed delay can expire before work finishes. A completion signal expresses the dependency directly.

## Chapter Guide

1. **Chapter 1 — Go: Simple to learn but hard to master**: The gap between learning the syntax and maintaining programs motivates the collection.
2. **Chapter 2 — Code and project organization**: Shadowing, oversized interfaces, and package boundaries complicate code review.
3. **Chapter 3 — Data types**: Numeric conversions, slice growth, and map comparisons test assumptions about values.
4. **Chapter 4 — Control structures**: Trace evaluation and copying in range loops and identify which construct a break exits.
5. **Chapter 5 — Strings**: Separate byte offsets from code points and compare trimming, concatenation, and conversion.
6. **Chapter 6 — Functions and methods**: Receiver choices, named results, and nil pointers reveal effects visible to callers.
7. **Chapter 7 — Error management**: Inspect types and values along an error chain to decide where handling belongs.
8. **Chapter 8 — Concurrency: Foundations**: Workload characteristics inform the choice of parallelism, channels, and locks.
9. **Chapter 9 — Concurrency: Practice**: Follow cancellation, channel capacity, and lock scope to see what prevents goroutines from exiting.
10. **Chapter 10 — The standard library**: Durations, JSON decoding, and SQL queries expose easily missed API contracts.
11. **Chapter 11 — Testing**: Test categories, execution modes, and explicit synchronization help isolate intermittent failures.
12. **Chapter 12 — Optimizations**: Relate caches, allocation, inlining, and garbage collection to execution costs.
