---
title: "Linux Observability with BPF"
oneLiner: "An execution request illustrates how to select BPF probes, preserve event state, and interpret measurements."
prerequisites: "Familiarity with Linux system calls and the ability to read short C functions and Python scripts."
readingApproach: "Run the example in Chapter 2. Use Chapters 3 and 4 to replace individual event messages with counts grouped by key."
sourceDigest: "5e997f0c8368ebd9d5b80ab3f0016419525d708340cd63aea8a392a940ec4d47"
---

## Book Abstract

Which programs just ran on this machine? Polling a process list can miss a short command that starts and finishes between samples. David Calavera and Lorenzo Fontana move the observation point into the kernel path that handles execution requests. A new question follows immediately. Seeing a request establishes that someone tried to execute a program. What evidence tells us whether the attempt succeeded?

The book starts with loading a first program, explaining how the kernel checks it and runs it when a selected event occurs. Local variables disappear after an invocation, but maps can preserve counts and timestamps for later inspection from user space. With this division of labor in place, the authors move from kernel functions to application functions and the packet receive path. Each attachment point offers a different set of possible actions.

The tracing chapter pairs entry and return probes on the `execve` system call. Entry exposes arguments and return reveals the outcome. Try a valid command and an execution request for a missing file. Compare both streams to see which failed attempts an entry counter would include. The available program types and verifier rules depend on the kernel release.

## Mental Models

- **Define observable events**: Separate attempts, successes, and durations and choose observation points for each.
- **Place state by lifetime**: Keep temporary values local and store timestamps needed across events in maps.
- **Read charts backward**: Check keys, time windows, and filters to establish which activities a chart covers.

## Core Theses

- **Attachment determines visibility**: Entry exposes arguments. Return probes supply outcomes needed to distinguish success from failure.
- **Verification has limits**: The verifier checks properties such as access bounds. Known events test measurement semantics.
- **Map keys set granularity**: Process keys separate process counts. Matching concurrent threads needs finer keys.
- **Aggregation discards detail**: Exporting counts reduces transfers at the cost of losing individual event order.

## Chapter Guide

1. **Chapter 1 — Introduction**: Packet filtering history leads to an event-driven architecture for observation.
2. **Chapter 2 — Running Your First BPF Program**: Compilation, loading, and verification introduce program types, BPF Type Format, and tail calls.
3. **Chapter 3 — BPF Maps**: Compare map types, user-space reads, and pinning in the virtual filesystem.
4. **Chapter 4 — BPF Tracing**: Compare kernel and user probes and connect arguments and results to visualizations.
5. **Chapter 5 — BPF Tools**: Inspect objects with bpftool and compare bpftrace, kubectl-trace, and metric exporters.
6. **Chapter 6 — Linux Networking and BPF**: Locate socket filters and traffic control classifiers within the network stack.
7. **Chapter 7 — XDP**: Early receive decisions lead to BCC integration, testing, and deployment examples.
8. **Chapter 8 — Linux Kernel Security, Capabilities, and Seccomp**: Distinguish process capabilities, system call filtering, and security module hooks.
9. **Chapter 9 — Real-World Use Cases**: Sysdig and Flowmill illustrate how system events and network flows become operational measurements.
