---
title: "Systems Performance"
subtitle: "Enterprise and the Cloud"
oneLiner: "Start from user-visible latency and test suspected bottlenecks against saturation, queueing time, and individual system events."
prerequisites: "Comfort with a Linux shell and basic knowledge of scheduling, virtual memory, and disk I/O."
readingApproach: "Read Chapter 2, apply Appendix A to a familiar host, then revisit the resource chapters with unexplained waiting time in hand."
sourceDigest: "0cd329fa67d716226853e44642d58239c1f0ddf68dbb1a4db4919c8d5d2131d9"
---

## Book Abstract

A microservice runs three to four times faster after moving from a virtual machine to a container. Can the team count on the same improvement next time? In the closing case study, Brendan Gregg finds that the container has a host to itself while the virtual machine faces heavy CPU contention. The advantage could disappear as neighbors move in.

Gregg starts by turning a performance complaint into questions that measurements can answer. How much of a request’s time goes to execution and how much to waiting? Which resources are busy, which have queues, and which report errors? Chapters on applications, CPUs, memory, file systems, disks, and networks put the mechanics of each component alongside its counters, analysis methods, and experiments.

The second edition examines sharing and limits in cloud environments. Three chapters then show how to sample stacks, trace kernel events, and aggregate data where events occur. These tools can explain a brief stall. Extending a measurement to a production forecast also calls for evidence about the workload, hardware, and other tenants present during the test. Even the placement of a single competing service can change that forecast.

## Mental Models

- **Inventory resources**: Use the USE method to list utilization, saturation, and errors for each resource, marking gaps in coverage.
- **Account for request time**: Separate running, runnable, and blocked intervals on the critical path and compare them with user latency.
- **Predict before measuring**: If disk queues explain a slowdown, predict how queue length and latency should move together before choosing tools.

## Core Theses

- **Averages hide tails**: A few long stalls may barely shift the mean. A distribution can reveal a second mode and outliers.
- **Busy time and queueing differ**: A busy resource may serve a new arrival promptly or leave it waiting behind a long queue.
- **Sampling scope determines visibility**: On-CPU stacks explain execution cost. Scheduling events can recover where blocked time began.
- **Benchmarks depend on contention**: A solitary tenant may enjoy exclusive cache capacity that disappears on a shared host.

## Chapter Guide

1. **Chapter 1 — Introduction**: Identify stakeholders, goals, and the scope of systems analysis.
2. **Chapter 2 — Methodologies**: Narrow investigations with workload characterization, resource checks, and latency analysis.
3. **Chapter 3 — Operating Systems**: Locate scheduling, memory, and I/O mechanisms across the kernel boundary.
4. **Chapter 4 — Observability Tools**: Compare the resolution and overhead of counters, sampling, and tracing.
5. **Chapter 5 — Applications**: Look for stalls in locks, thread behavior, and language runtimes.
6. **Chapter 6 — CPUs**: Relate run queues, instruction throughput, and cache behavior to efficiency.
7. **Chapter 7 — Memory**: Diagnose pressure through address translation, faults, reclaim, and paging.
8. **Chapter 8 — File Systems**: Separate application operations and cache hits from requests reaching storage.
9. **Chapter 9 — Disks**: Explain throughput and latency using request size, access order, and queue depth.
10. **Chapter 10 — Network**: Investigate drops, retransmissions, and limits across the stack and interfaces.
11. **Chapter 11 — Cloud Computing**: Assess capacity under virtualization, quotas, and neighboring workloads.
12. **Chapter 12 — Benchmarking**: Control workload and environment and identify what actually limits a test.
13. **Chapter 13 — perf**: Move from hardware event counts to sampled stacks and hot spots.
14. **Chapter 14 — Ftrace**: Reconstruct kernel execution order and delays with function and event tracing.
15. **Chapter 15 — BPF**: Filter and aggregate at event sites to reduce transfers to user space.
16. **Chapter 16 — Case Study**: Compare context switches, caches, and host load to explain an unexpected speedup.
