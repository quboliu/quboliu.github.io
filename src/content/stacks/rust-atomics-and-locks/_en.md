---
title: "Rust Atomics and Locks"
subtitle: "Low-Level Concurrency in Practice"
oneLiner: "Building a spin lock and a sleeping mutex separates the jobs of atomic operations, memory ordering, and wakeups."
prerequisites: "Ability to read Rust code involving ownership, borrowing, generics, and threads."
readingApproach: "Draw the thread histories in Chapter 3, then annotate each mutex transition in Chapter 9 with the threads that might be asleep."
sourceDigest: "428be27a1c18ff841b24c51e7902f6c0262c00219202f8bf4fae7cbe6c652b28"
---

## Extended Abstract

One thread writes some data and sets an atomic flag to indicate that the result is ready. A second thread sees the new flag. Can it now read the data? Even if both operations on the flag are indivisible, we still need an account of how the data reaches the reader. The example separates guarantees about a single location from ordering across locations.

Mara Bos starts with thread lifetimes and shared references, uses progress counters to explain relaxed ordering, and then introduces release and acquire. A successful acquire on a spin lock gives the new owner access to changes made by the previous owner. A one-shot channel adds further obligations. Only one receive can take the message, and someone must destroy a leftover value if the receiver disappears.

The mutex raises a question about the cost of waiting. An initial implementation tries to wake a thread on every unlock. A refinement splits the locked state in two, distinguishing the case with no waiters from one where somebody might be waiting. That extra state saves a trip to the operating system on the common uncontended path.

## Key Pillars

- **Modification order** orders updates to one atomic location. Reading two independent counters need not yield a snapshot of a single instant.
- **Release and acquire** establish a connection when the acquire reads the appropriate value. Earlier writes by the publishing thread then become visible to the reader.
- **Lock guards** tie access to protected data to a borrow. Dropping the guard unlocks the mutex even on an early return.
- **Address-based waiting** checks the expected value before sleeping so a thread cannot go to sleep on a stale observation after the unlock and wakeup have passed.

## Distinctive Value & Scope

Each optimization invites a review in terms of a concrete interleaving of two threads. The comparisons of processor instructions help explain costs on a particular machine. The memory model remains the place to settle whether the implementation works across architectures.
