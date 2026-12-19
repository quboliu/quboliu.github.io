---
title: "Go: Under the Hood"
subtitle: "A Not-So-Brief Study of the Source Code"
oneLiner: "The evolution of scheduling and memory management shows why seemingly simple Go features require cooperation across the toolchain."
prerequisites: "Familiarity with Go, data structures, thread scheduling, and a little assembly."
readingApproach: "Use Go 1.26 to connect the function entry sequence in Chapter 2 with preemption in Chapter 9."
sourceDigest: "eef1d53481ed77fc5b49096fb1e08f72d66e6bb076498d20aed6bd73df6ac7e7"
---

## Extended Abstract

One goroutine is busy in a tight loop. Will another runnable goroutine on the same processor ever get a turn? An operating system can switch threads, but the Go runtime also needs to know where it can suspend a computation without damaging its state. Changkun Ou uses that distinction to trace the evolution of preemption.

The story begins at function entry. The runtime can repurpose the check for available stack space to arrange for a goroutine to yield on its next call. A loop that makes no calls can leave that request pending indefinitely. With asynchronous preemption, a signal gives the runtime an opportunity to interrupt the thread. Information supplied by the compiler helps it decide whether the interrupted instruction is a safe place to stop.

Separate treatments of assembly, the scheduling loop, and memory management connect through references between chapters. Following a suspension request backward brings the garbage collector into view. If a live pointer resides temporarily in a register, how will a stack scan account for it? That question explains why the scheduler has to consider pointer visibility when deciding where to pause.

## Key Pillars

- **Execution resources** – Distinguishing runnable goroutines, operating system threads, and the resources needed to execute Go code clarifies who can take over when a thread blocks.
- **Work stealing** – Local queues keep work close to a processor. An idle processor can take a share of another processor’s tasks.
- **Safe points** – A signal creates an opportunity to inspect the interrupted state. The runtime still has to exclude instruction sequences that cannot tolerate interruption.
- **Source history** – Comparing cooperative and asynchronous preemption separates lasting constraints from implementation techniques specific to a release.

## Distinctive Value & Scope

The book rewards readers tracking design decisions across the compiler and runtime. The text examined here uses Go 1.26 as its baseline and concentrates on Linux on amd64. Check the corresponding implementation before carrying details of signal handling or register use over to another architecture.
