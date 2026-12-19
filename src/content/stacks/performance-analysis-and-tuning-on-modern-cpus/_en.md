---
title: "Performance Analysis and Tuning on Modern CPUs"
oneLiner: "Use repeatable measurements and processor events to explain hot code and test whether a change helps."
prerequisites: "Ability to compile C or C++ and read simple assembly loops."
readingApproach: "Time a fixed input repeatedly, collect counters for one hotspot, and change one factor per experiment."
sourceDigest: "a695a5ce04efa5bd6f2d256b290d7dbb24c830d2c576473df7a3bbecb2061609"
---

## Book Abstract

A change cuts the number of instructions by a fifth, yet the elapsed time barely moves. The processor might be waiting for data or repeatedly fetching instructions that it will later discard. Before distinguishing these explanations, an engineer must establish that both runs did the same work, that variation between runs is small enough to interpret the difference, and that the selected counters actually measure the events in question.

The first half moves from timers, microbenchmarks, and production measurements into the workings of an out-of-order core. Top-down analysis accounts for pipeline slots through retiring, bad speculation, front-end bounds, and back-end bounds. Sampling locates hot code. Branch records and compiler reports connect the symptoms seen in hardware to particular loops and decisions in the source.

The second half changes code layout, data access, and branches before extending the investigation to waiting between threads and cache coherence traffic. Several observation techniques depend on facilities available on particular Intel processors. Moving to a new machine means checking event definitions again and measuring the proposed improvement with the original workload. The final comparison is elapsed time for completing the same task.

## Mental Models

- **Choose a unit of work**: Normalize time and events per request or element so workload changes cannot conceal regressions.
- **Account for unused capacity**: Distinguish missing front-end delivery from back-end stalls before selecting more events.
- **Cross-check evidence**: Map samples to assembly and verify transformations claimed in optimization reports.

## Core Theses

- **Noise limits resolution**: One timing cannot establish a gain comparable to normal variation between runs.
- **Retirement counts only part of the work**: Speculative instructions consume resources even when the processor discards their results.
- **Branch removal can add work**: Predication avoids mispredictions but may require computing both alternatives.
- **Independent variables can contend**: Threads writing distinct fields in one cache line still generate coherence traffic.

## Chapter Guide

1. **Chapter 1 — Introduction**: Define the questions performance analysis addresses and the scope of source tuning.
2. **Chapter 2 — Measuring Performance**: Compare timers and noise sources from production regression checks to microbenchmarks.
3. **Chapter 3 — CPU Microarchitecture**: Connect pipelining, instruction parallelism, memory hierarchy, and hardware monitoring.
4. **Chapter 4 — Terminology and metrics in performance analysis**: Distinguish execution from retirement and core from reference cycles when interpreting IPC.
5. **Chapter 5 — Performance Analysis Approaches**: Compare instrumentation, tracing, and sampling and estimate compute and bandwidth ceilings with Roofline.
6. **Chapter 6 — CPU Features For Performance Analysis**: Combine top-down analysis, last branch records, and event sampling to locate losses.
7. **Chapter 7 — CPU Front-End Optimizations**: Reorder basic blocks and split cold code to improve instruction delivery.
8. **Chapter 8 — CPU Back-End Optimizations**: Separate memory stalls from core resource limits and tune access patterns or computation accordingly.
9. **Chapter 9 — Optimizing Bad Speculation**: Try table lookups and predication for unpredictable branches.
10. **Chapter 10 — Other Tuning Areas**: Investigate compile-time work, intrinsics, cache warming, and slow floating-point operations.
11. **Chapter 11 — Optimizing Multithreaded Applications**: Use scaling efficiency and profiling tools to identify parallel overhead and coherence problems.
