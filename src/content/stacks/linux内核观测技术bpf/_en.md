---
title: "Linux Observability with BPF"
oneLiner: "An execution request illustrates how to select BPF probes, preserve event state, and interpret measurements."
prerequisites: "Familiarity with Linux system calls and the ability to read short C functions and Python scripts."
readingApproach: "Run the example in Chapter 2. Use Chapters 3 and 4 to replace individual event messages with counts grouped by key."
sourceDigest: "d9d262c5e74388da2f15f6db89f3bf3d8b567c63791511ce5d05ff110648a38c"
---

## Extended Abstract

Which programs just ran on this machine? Polling a process list can miss a short command that starts and finishes between samples. David Calavera and Lorenzo Fontana move the observation point into the kernel path that handles execution requests. A new question follows immediately. Seeing a request establishes that someone tried to execute a program. What evidence tells us whether the attempt succeeded?

The book starts with loading a first program, explaining how the kernel checks it and runs it when a selected event occurs. Local variables disappear after an invocation, but maps can preserve counts and timestamps for later inspection from user space. With this division of labor in place, the authors move from kernel functions to application functions and the packet receive path. Each attachment point offers a different set of possible actions.

The tracing chapter pairs entry and return probes on the `execve` system call. Entry exposes arguments and return reveals the outcome. Try a valid command and an execution request for a missing file. Compare both streams to see which failed attempts an entry counter would include.

## Key Pillars

- **Event selection** starts with the question. A kernel probe can expose implementation details, while a tracepoint provides a particular set of fields to inspect.
- **Persistent state** in a map associates keys with values so separate events can contribute to a common table of counts.
- **Reporting** aggregated results from the kernel reduces the cost of moving individual records at the expense of some ordering information.
- **Network ingress** offers an early opportunity to make decisions about packets before they travel through the rest of the stack.

## Distinctive Value & Scope

This introduction breaks a measurement into steps readers can inspect and explain. Its examples depend on particular tools and kernel symbols. Check probe locations and required permissions on the target system before interpreting a reproduction.
