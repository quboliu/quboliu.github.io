---
title: "IPC in PostgreSQL"
subtitle: "Doing things at just the right time"
oneLiner: "A missed wake-up illustrates how PostgreSQL processes wait for work and respond to interrupts."
prerequisites: "Ability to read C pseudocode and familiarity with processes, signals, and blocking calls."
readingApproach: "Compare slides 29 and 36. Insert a notification between each pair of steps and see whether the process can sleep through it."
sourceDigest: "c55a5305f7ed3177c1df847bb0acc3db20eb44a17645f1fac421b746c19d6642"
---

## Book Abstract

A background process checks its queue and finds it empty. Just before it goes to sleep, another process adds work and sends a signal. By the time the first process enters its blocking call, the handler has already returned. Who will wake it now? Thomas Munro moves the delivery point through successive versions of a waiting loop. Even a handler that sets a flag correctly can leave the process asleep with work outstanding.

Starting with hardware interrupts, Munro examines what happens when a signal interrupts ordinary code. Compiler reordering, reentrant calls and locks each break a different assumption about the interrupted program. PostgreSQL latches let him rewrite the loop so that the process checks its work after clearing the notification. A single wait can also monitor sockets and the death of the postmaster. A process busy computing has a different obligation. It must reach places where it can check for pending interrupts. The final part explores handling selected requests during error cleanup and reducing reliance on signals. These proposals go beyond the existing PostgreSQL interfaces demonstrated earlier in the talk.

## Mental Models

- **Insert a signal between steps**: Try delivery in every gap between tests, resets and blocking calls. What evidence of the wakeup survives?
- **Inspect the interrupted code**: Suppose the interrupted code holds a lock the handler wants. Can the owner ever reach its unlock?
- **Separate sleep from computation**: Identify a waitable event for sleeping code and safe interrupt checks for long computations.

## Core Theses

- **Atomic flags leave a gap**: An atomic load cannot close the interval between checking a flag and entering a blocking call.
- **Wakeups coalesce**: Several sets may leave one latch set. A queue or other shared state must retain the work itself.
- **Reset before checking**: The post-reset test finds earlier work. A later arrival leaves the latch set for the wait.
- **Responsiveness requires cooperation**: A long loop can delay cancellation until its next interrupt check even after signal delivery.
- **A barrier needs every backend**: When a barrier asks every backend to close the file descriptors held by its storage manager, completion depends on the last backend reaching an interrupt check and processing the request.

## Chapter Guide

1. **Part I — Signal handlers are dangerous (Slides 5–31)**: Move from interrupts and signal delivery to reordering, reentrancy, deadlock and clobbered error state. A missed wakeup tests the flag-based loop.
2. **Part II — Modern PostgreSQL IPC APIs (Slides 32–42)**: Rebuild the loop with SetLatch, ResetLatch and WaitLatch. Wait sets combine sockets and process death, while PMSignal, ProcSignal and barriers illustrate dispatch and acknowledgment.
3. **Part III — Some ideas for future improvements (Slides 43–47)**: Consider finer interrupt control, multiplexable subprocesses, shared flags with direct wakeups and alternatives to signal emulation on Windows.
