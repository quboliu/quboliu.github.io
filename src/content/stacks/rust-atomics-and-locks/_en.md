---
title: "Rust Atomics and Locks"
subtitle: "Low-Level Concurrency in Practice"
oneLiner: "Building a spin lock and a sleeping mutex separates the jobs of atomic operations, memory ordering, and wakeups."
prerequisites: "Ability to read Rust code involving ownership, borrowing, generics, and threads."
readingApproach: "Draw the thread histories in Chapter 3, then annotate each mutex transition in Chapter 9 with the threads that might be asleep."
sourceDigest: "52753204346ec19c157babf7da3c2decffce47bf5d1507bf9cf9f590bf353fc2"
---

## Book Abstract

One thread writes some data and sets an atomic flag to indicate that the result is ready. A second thread sees the new flag. Can it now read the data? Even if both operations on the flag are indivisible, we still need an account of how the data reaches the reader. The example separates guarantees about a single location from ordering across locations.

Mara Bos starts with thread lifetimes and shared references, uses progress counters to explain relaxed ordering, and then introduces release and acquire. A successful acquire on a spin lock gives the new owner access to changes made by the previous owner. A one-shot channel adds further obligations. Only one receive can take the message, and someone must destroy a leftover value if the receiver disappears.

The mutex raises a question about the cost of waiting. An initial implementation tries to wake a thread on every unlock. A refinement splits the locked state in two, distinguishing the case with no waiters from one where somebody might be waiting. That extra state saves a trip to the operating system on the common uncontended path. The comparisons of processor instructions help explain costs on a particular machine. The memory model remains the place to settle whether the implementation works across architectures.

## Mental Models

- **Draw happens-before edges**: Work backward from the write a receiver observes and mark which ordinary accesses are ordered.
- **Explore interleavings**: Insert an unlock between checking the lock and sleeping. Could the waiter miss the last notification?
- **Account for destruction**: Let either endpoint disappear early and identify who drops the message and who releases its storage.

## Core Theses

- **Each atomic has its own history**: Modification order orders updates to one atomic location. Reading two independent counters need not yield a snapshot of a single instant.
- **Publication depends on what the reader observes**: Release and acquire establish a connection when the acquire reads the appropriate value. Earlier writes by the publishing thread then become visible to the reader.
- **Access ends with the guard**: Lock guards tie access to protected data to a borrow. Dropping the guard unlocks the mutex even on an early return.
- **Waiting requires a value check**: Address-based waiting checks the expected value before sleeping so a thread cannot go to sleep on a stale observation after the unlock and wakeup have passed.

## Chapter Guide

1. **Chapter 1 — Basics of Rust Concurrency**: Scoped threads, shared ownership, and interior mutability motivate the rules for sending and sharing values.
2. **Chapter 2 — Atomics**: Stop flags, progress reports, and lazy initialization distinguish loads and stores from atomic updates and compare-exchange.
3. **Chapter 3 — Memory Ordering**: Derive possible outcomes under relaxed, release, acquire, and sequentially consistent ordering.
4. **Chapter 4 — Building Our Own Spin Lock**: Wrap spinning and unsafe access in a guard whose borrow bounds access to the protected value.
5. **Chapter 5 — Building Our Own Channels**: Move from a mutex-protected queue to a one-shot channel whose endpoint types restrict sends and receives.
6. **Chapter 6 — Building Our Own “Arc”**: Adding weak pointers separates destruction of the value from deallocation of the storage holding the counts.
7. **Chapter 7 — Understanding the Processor**: Examine machine instructions for loads, stores, and updates, then assess cache line contention and false sharing.
8. **Chapter 8 — Operating System Primitives**: Compare POSIX synchronization with Linux futexes and other facilities for suspending and waking threads.
9. **Chapter 9 — Building Our Own Locks**: Design state transitions for mutexes, condition variables, and reader-writer locks to limit uncontended system calls.
10. **Chapter 10 — Ideas and Inspiration**: Explore semaphores, read-copy-update, queue locks, and sequence locks as further implementation exercises.
