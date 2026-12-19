---
title: "Go: Under the Hood"
subtitle: "A Not-So-Brief Study of the Source Code"
oneLiner: "The evolution of scheduling and memory management shows why seemingly simple Go features require cooperation across the toolchain."
prerequisites: "Familiarity with Go, data structures, thread scheduling, and a little assembly."
readingApproach: "Use Go 1.26 to connect the function entry sequence in Chapter 2 with preemption in Chapter 9."
sourceDigest: "6ea1601e27c47a9241868b6b5712d8317d3bfd96263d1a4261c5c7b63fa39494"
---

## Book Abstract

Why would a function check a stack boundary before doing any useful work? A few instructions at entry lead to two quite different possibilities. The current stack might lack space for another frame, or the scheduler might have asked the running goroutine to yield. Explaining that branch takes knowledge of both sides of a call. The compiler lays out the frame and emits the check. The runtime can move the stack, adjust pointers, and arrange for execution to resume.

This snapshot follows Go 1.26 from its design history through calling conventions and startup to the representation of types and functions. The concurrency and memory sections interleave historical alternatives, algorithm analysis, and edited source excerpts to explain work stealing, channel wakeups, and concurrent marking. The toolchain chapters return to evidence a reader can collect from compiler output and running programs. The final four chapters take these questions into graphics and model serving. Once a device starts asynchronous work beyond the Go runtime’s control, who waits for completion and who can safely release the memory it still uses? A host trace alone may therefore tell only part of the story.

## Mental Models

- **Read across handoffs**: Pair a compiler-generated check with the runtime branch that handles it.
- **Revisit displaced designs**: Use contention and stack growth costs in earlier systems to explain later changes.
- **Separate completion events**: Mark host return, device completion, and safe buffer reuse independently.

## Core Theses

- **Local queues need balancing**: Local work reduces contention while stealing redistributes tasks to idle processors.
- **Stack relocation needs metadata**: After copying frames the runtime must locate and adjust pointers into the old stack.
- **Concurrent marking constrains writes**: Write barriers account for references the collector could miss while the object graph changes.
- **Device memory has its own lifetime**: Returning from a submission call does not establish that the device has finished using a buffer.

## Chapter Guide

1. **Chapter 1 — Design Philosophy and History**: Trace Go’s design choices through language history and communicating sequential processes.
2. **Chapter 2 — Assembly and Calling Conventions**: Locate register arguments and stack symbols in Plan 9 assembly.
3. **Chapter 3 — The Life Cycle of a Program**: Follow the go command through compilation, linking, and bootstrap.
4. **Chapter 4 — Type System**: Examine type identity through runtime descriptors, interfaces, and aliases.
5. **Chapter 5 — Data Structures**: Compare slice and string storage and unpack Swiss Table lookups.
6. **Chapter 6 — Functions, Defer, and Panic**: Follow deferred calls through panic unwinding and recovery.
7. **Chapter 7 — Error Handling**: Examine how wrapping adds context while preserving inspectable errors.
8. **Chapter 8 — Generics**: Trace generics through contract proposals and type-checking techniques.
9. **Chapter 9 — The Goroutine Scheduler**: Connect stealing, preemption, and network polling to the scheduling of runnable work.
10. **Chapter 10 — Channels and select**: Trace sends, receives, closure, and selection through buffers and wait queues.
11. **Chapter 11 — Synchronization Primitives and Patterns**: Move from atomics and condition variables to concurrent maps and contexts.
12. **Chapter 12 — Memory Allocator**: Follow allocation paths across caches and the heap for different object sizes.
13. **Chapter 13 — Garbage Collector**: Connect write barriers and Green Tea marking to the locality of heap scans.
14. **Chapter 14 — Stack Management**: Examine contiguous stack growth, copying, and pointer adjustment.
15. **Chapter 15 — Compiler Pipeline**: Follow lexing, optimization, and escape analysis and locate cgo in the pipeline.
16. **Chapter 16 — Tools and Observability**: Distinguish the evidence supplied by deadlock checks, race detection, metrics, and profiles.
17. **Chapter 17 — Modules and Dependencies**: Resolve dependency graphs with semantic versions and minimal version selection.
18. **Chapter 18 — GPU and Heterogeneous Computing**: Track thread blocking, asynchronous work, and device memory ownership across foreign calls.
19. **Chapter 19 — Graphics**: Compare thread affinity in graphics bindings with parallel software and browser rendering.
20. **Chapter 20 — AI Inference and Serving**: Follow tokens and tensors into an inference runtime and compare batching with streaming.
21. **Chapter 21 — AI Agent Runtimes**: Trace MCP tool calls, streaming, backpressure, and cancellation through the control loop.
