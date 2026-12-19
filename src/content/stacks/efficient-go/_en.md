---
title: "Efficient Go"
subtitle: "Data-Driven Performance Optimization"
oneLiner: "Repeated experiments on a file summation program show how performance goals determine what to measure, what to change, and when to stop."
prerequisites: "Familiarity with file handling, Go benchmarks, the stack, the heap, and garbage collection."
readingApproach: "Set time and memory limits for the sum in Chapter 10, then consult Chapters 8 and 9 for measurement techniques."
sourceDigest: "07412b5fe5c42d00061d2b68082d919133e1bec20d45ae08f31ec7a2ac9b427f"
---

## Extended Abstract

A straightforward way to sum integers in a file is to read it into memory, split it into lines, convert each number, and accumulate the total. Temporary allocations barely visible on a small file can exhaust memory on a large one. A user who cares primarily about time to an answer gives the same problem a different measure of success.

Płotka asks who pays for resources and what limits on time and memory would be acceptable. Understanding how processors wait for data and what a garbage collector scans helps generate hypotheses. Service metrics identify a gap between observed behavior and a target. Benchmarks isolate a repeatable workload, and profiles connect the expense to particular call paths.

The summation program keeps returning. One round of changes targets latency, another treats memory as the main constraint, and a third explores whether concurrency can reduce waiting further. Record inputs, allocations, and elapsed time side by side. The resulting comparison shows where costs move when you eliminate a conversion or process several sections of a file concurrently.

## Key Pillars

- **Resource budgets** An explicit allowance per request gives maintainers a way to judge whether a change earns its ongoing maintenance cost.
- **Sample selection** Input size and distribution can shift the hot spots. Timing a convenient small sample may explain very little about production behavior.
- **Memory profiles** Cumulative allocations reveal the cost of allocation activity. Objects still live at the time of sampling help explain why memory use stays high.
- **Concurrency costs** Splitting work introduces buffers, coordination, and a final merge. The time saved must cover these additional costs.

## Distinctive Value & Scope

Solving the same problem under different constraints makes these experiments especially useful to repeat. Hardware, compiler, and input all influence the reported numbers. Borrow the experimental design and measure your own service before making capacity estimates.
