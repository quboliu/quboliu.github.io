---
title: "Concurrency in Go"
subtitle: "Tools and Techniques for Developers"
oneLiner: "An early return by a consumer reveals how each concurrent stage should pass results, wait, and stop."
prerequisites: "Ability to write Go functions and use loops, pointers, and basic channel operations."
readingApproach: "Rebuild a Chapter 4 pipeline, take just a few results, and trace how each stage exits."
sourceDigest: "7a4d6845a4c869317230c76b039288b423b585fa93b757c68b443f5c9f985509"
---

## Book Abstract

A pipeline keeps producing numbers. Its consumer finds the first acceptable result and returns. Who receives the next number? The request appears to have finished, yet a group of goroutines may still be waiting to send. Katherine Cox-Buday uses problems like this to show how components that work in isolation can leave a program unable to shut down cleanly.

Communicating sequential processes provides a vocabulary for dividing the work. The book then examines goroutines, locks, channels, and select. As a single producer grows into a pipeline with several stages, the examples follow results downstream and cancellation signals to every point where work might block. Adding a queue raises a further question about how long it can absorb an imbalance between arrival and processing rates.

At the scale of a service, detecting stalled work and bounding additional load become equally important. Heartbeats, replicated requests, and rate limits each carry costs. The final chapter looks inside the runtime to explain how work stealing creates opportunities for parallel execution. It leaves readers with a useful distinction between a scheduling policy and the ordering that their own program must guarantee.

## Mental Models

- **Work backward from exit**: Let the consumer leave at any time and find a remaining exit at each upstream send.
- **Locate ownership**: List the goroutines that can touch mutable data and try confining it to one.
- **Look for progress**: Choose an event that demonstrates useful activity and decide how often to look for it.

## Core Theses

- **Concurrency describes structure**: Independent tasks can interleave. Resources and scheduling determine whether they execute simultaneously.
- **Cancellation requires cooperation**: Closing a shared signal channel can wake many waiters if blocking operations listen for the signal.
- **Buffers absorb bursts**: When production persistently exceeds consumption, a bounded queue fills and adds waiting time.
- **Replication consumes spare capacity**: Taking the first reply can reduce tail latency at the cost of extra work on servers.

## Chapter Guide

1. **Chapter 1 — An Introduction to Concurrency**: Hardware and web scale motivate a study of races, deadlock, and starvation.
2. **Chapter 2 — Modeling Your Code: Communicating Sequential Processes**: Sequential processes coordinate through messages, clarifying the distinction between concurrency and parallelism.
3. **Chapter 3 — Go’s Concurrency Building Blocks**: Compare goroutines, synchronization primitives, and channels before selecting among events.
4. **Chapter 4 — Concurrency Patterns in Go**: Compose pipelines with fan-out and fan-in and propagate cancellation through context. Compare a tee channel that copies each value to two outputs with a bridge that drains successive input channels into one stream.
5. **Chapter 5 — Concurrency at Scale**: Error propagation, timeouts, heartbeats, and rate limits shape service recovery.
6. **Chapter 6 — Goroutines and the Go Runtime**: Trace how idle workers steal tasks from other queues to share the load.
