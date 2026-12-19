---
title: "IPC in PostgreSQL"
subtitle: "Doing things at just the right time"
oneLiner: "A missed wake-up illustrates how PostgreSQL processes wait for work and respond to interrupts."
prerequisites: "Ability to read C pseudocode and familiarity with processes, signals, and blocking calls."
readingApproach: "Compare slides 29 and 36. Insert a notification between each pair of steps and see whether the process can sleep through it."
sourceDigest: "951b4609ba81a8497700283a8aace9b544605b6732bc75c190af6313c477ab88"
---

## Extended Abstract

A background process checks shared state and finds no work. Just before it goes to sleep, another process sends a notification. The signal handler returns, and the process goes to sleep anyway, perhaps until another notification arrives. In this PGCon talk, Thomas Munro uses a few lines of code to show why even remembering that a signal arrived can leave a race between checking and waiting.

The talk follows hardware interrupts into the operating system and asks when a signal handler can take control. The interrupted code may already hold a lock. A handler that tries to acquire the same lock can deadlock against itself. A series of examples gradually narrows the duties of asynchronous handlers and moves substantive work back into the main loop.

Slide 36 presents a loop worth tracing line by line. Reset the latch, check for work, then wait. A notification arriving after the check leaves the latch set when the wait begins. Swap the first two steps and the process can erase that very notification. The placement of a single line determines whether the task runs promptly.

## Key Pillars

- **Signal safety** includes saving and restoring the error number. Even a single write inside a handler can change the value the interrupted code expects to read.
- **A latch** remembers that something needs attention. Shared state tells the process what to do, so several notifications can coalesce.
- **Wait event sets** combine socket readiness, latch activity, and postmaster death in one wait, reducing the need for periodic polling.
- **Interrupt checks** require cooperation from wait loops and long computations. A request that needs every backend to respond can stall behind the last one to check.

## Distinctive Value & Scope

The slides make a useful companion for reviewing wait loops in the PostgreSQL source. The closing proposals for simplifying signaling between processes deserve separate consideration from the implementation changes described earlier for PostgreSQL 16.
