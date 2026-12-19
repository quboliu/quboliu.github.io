---
title: "Foundations of Debugging for Golang"
oneLiner: "From code inspection to production metrics, each debugging technique supplies evidence for a particular hypothesis."
prerequisites: "Ability to run Go tests and read error handling code and simple HTTP services."
readingApproach: "Attempt the inspection exercises unaided, test a hypothesis with a conditional breakpoint, then instrument the sample service."
sourceDigest: "55a2e2ff0789757d561f60770c0161251382a8a0429e5b03186ac8f5e23e4e33"
---

## Book Abstract

An API sometimes slows down, yet every test on the developer’s machine passes. The most useful next step depends on the evidence still missing. A conditional breakpoint in a test can reveal which branch ran. Locating a delay in a chain of remote calls requires connecting the stages of a request. Matthew Boyle organizes his debugging lessons around choices like these.

Early exercises ask readers to predict what a piece of code will do and then inspect error handling, interfaces, and concurrency. In a pair, one person operates the editor while the other watches for gaps in the reasoning. Logs preserve a history of execution. A debugger lets the pair pause under specific conditions and inspect variables and goroutines. Starting from a test makes it possible to return to the same situation repeatedly.

In production the book adds metrics, distributed traces, and profiles to an application. These describe changes across many requests, the path of a single call, and resource consumption inside a process. Boyle also asks readers to weigh the cost of collecting detail continuously when it may be useful only occasionally.

## Mental Models

- **Predict before running**: Predict variable values and begin inspection at the first divergence.
- **Separate control from observation**: Ask the navigator to challenge the hypothesis and reinterpret the evidence after switching roles.
- **Choose a unit of observation**: Decide whether the question concerns a population, one trace, or process resources before choosing a tool.

## Core Theses

- **Tests stabilize the starting point**: Encoding the trigger in a test holds the initial input constant across debugging sessions.
- **Conditions focus inspection**: Stopping at a particular value skips repeated pauses during ordinary iterations.
- **Aggregation loses individual paths**: Metrics describe latency distributions. Linked spans identify downstream calls on a particular slow request.
- **Profiles sample different things**: CPU samples expose hot computation. Goroutine stacks reveal groups of waiting tasks.

## Chapter Guide

1. **Chapter 1 — Welcome!**: The opening introduces the exercises and the route through the book.
2. **Chapter 2 — What is Debugging and why do we do it?**: A gap between expected and observed behavior defines the investigation.
3. **Methods of Debugging · Chapter 1 — Debugging by eye**: Inspect error paths, interface use, and concurrency hazards in short exercises.
4. **Methods of Debugging · Chapter 2 — Pair Programming**: Divide driver and navigator duties, switch roles, and adapt the process to remote work.
5. **Methods of Debugging · Chapter 3 — Logging**: Move from temporary prints to structured logs and decide what to keep and where.
6. **Methods of Debugging · Chapter 4 — The Debugger**: Set breakpoints in two development environments, follow panic traces, and inspect goroutines.
7. **Debugging in Production · Chapter 1 — Metrics**: Instrument an application with Prometheus and use queries and alerts to detect changes.
8. **Debugging in Production · Chapter 2 — Distributed Tracing**: Record attributes and errors with OpenTelemetry and link calls across services.
9. **Debugging in Production · Chapter 3 — Profiling & pprof**: Compare heap, CPU, and goroutine reports and consider the cost of ongoing collection.
10. **Debugging in Production · Chapter 4 — Thank You**: Boyle thanks readers and closes the production debugging section.
