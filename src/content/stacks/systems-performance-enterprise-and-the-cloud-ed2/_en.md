---
title: "Systems Performance"
subtitle: "Enterprise and the Cloud"
oneLiner: "Start from user-visible latency and test suspected bottlenecks against saturation, queueing time, and individual system events."
prerequisites: "Comfort with a Linux shell and basic knowledge of scheduling, virtual memory, and disk I/O."
readingApproach: "Read Chapter 2, apply Appendix A to a familiar host, then revisit the resource chapters with unexplained waiting time in hand."
sourceDigest: "bf5a4dd12a50ae37b75b3efdf452c8bfbf4ab5783bd250a3774802b12dd66544"
---

## Extended Abstract

The slowest requests suddenly take hundreds of milliseconds longer, yet average CPU utilization sits at fifty percent. An average across cores can hide one busy processor. An average over time can smooth away a brief queue. Brendan Gregg begins with questions about the affected requests, the onset of the problem, and changes in workload before deciding what to measure.

Two lines of investigation can check each other. Starting at the application, account for the time a request spends running on a CPU and waiting off it. Starting at the machine, inventory each resource and check utilization, saturation, and errors. The approaches meet particularly clearly at the file system. Caching intervenes between bytes read by an application and bytes actually transferred by a disk.

Each resource chapter places architecture alongside analysis methods and tool output. Locating the point where a counter increments helps reveal what an aggregate leaves out. Later chapters on sampling and tracing show how stacks and individual events can supply missing evidence about execution paths. A closing case study follows an investigation across these boundaries.

## Key Pillars

- **Workload characterization** gives metrics a denominator. Doubling request size can double the volume of data handled at an unchanged rate of operations.
- **Resource saturation** concerns work still awaiting service. Run queues reveal contention among runnable tasks that busy time alone cannot distinguish.
- **Latency distributions** separate rare long pauses from a mass of quick operations. Plotting a heat map over time can also expose periodic congestion.
- **Benchmark analysis** includes the load generator. If it runs out of processing capacity, a throughput plateau says little about the limit of the service under test.

## Distinctive Value & Scope

The second edition connects observations across applications, kernels, and cloud environments. On an instance with restricted visibility, contention on the host may have to be inferred indirectly. Kernel configuration also determines which tracing facilities are available.
