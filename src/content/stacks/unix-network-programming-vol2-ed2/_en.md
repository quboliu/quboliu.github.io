---
title: "UNIX Network Programming, Volume 2"
subtitle: "Interprocess Communications"
oneLiner: "Message boundaries, object lifetime, and access order offer a way to compare UNIX mechanisms for communication between processes."
prerequisites: "Familiarity with C, process creation, file descriptors, and basic thread operations."
readingApproach: "Implement a handoff with a pipe and again with shared memory. Mark where each participant can block before reading the performance appendix."
sourceDigest: "12bd93b529af905d392d399058b81042522557896dc03bd0de080aa2a17a48ab"
---

## Book Abstract

A producer fills a buffer and a consumer takes records out of it. With a pipe, the kernel holds the bytes and makes a blocking writer wait when the pipe fills. With shared memory, both parties can reach the records directly. They now need a way to agree on when a record is complete, who may read it, and which slot is free to reuse.

Stevens separates several questions that a single communication call can hide. How do processes find the same object? Who preserves message boundaries? How do contenders wait for a resource? How long does the object survive its users? Parallel examples of POSIX and System V message queues, semaphores, and shared memory bring differences in naming, permissions, and cleanup into view.

The last two chapters shift from moving data to invoking procedures, first across a local process boundary and then across a network. The performance appendix measures latency and bandwidth separately and offers a design for repeating those comparisons. Doors depend on platform support, and the measured rankings depend on the machines and message sizes in the experiment.

## Mental Models

- **Trace object lifetime**: Plot creation, opening, name removal, and final close to determine what remains accessible after exit.
- **Follow a slot**: Mark a slot as free, being filled, or readable and identify who may change its state.
- **State the wait condition**: Decide whether a thread awaits data, space, or exclusive access before choosing a count, lock, or notification.

## Core Theses

- **Pipes carry bytes**: Atomic small writes prevent interleaving among writers. Readers still need to delimit records.
- **Condition variables rely on shared state**: Another thread may consume the data before a waiter reacquires the lock. The waiter must test the predicate again.
- **Shared memory leaves coordination to the application**: Avoiding copies through a kernel buffer still leaves indices to protect and slots to recycle safely.
- **Removing a name can precede destruction**: Existing mappings survive removal of a POSIX shared memory name. The object persists until outstanding references disappear.

## Chapter Guide

1. **Chapter 1 — Introduction**: Compares processes, threads, and communication objects by scope and persistence.
2. **Chapter 2 — Posix IPC**: Surveys shared conventions for names, creation flags, permissions, and removal.
3. **Chapter 3 — System V IPC**: Follows keys and identifiers through creation, inspection, and control of kernel objects.
4. **Chapter 4 — Pipes and FIFOs**: Compares related and unrelated processes and the effect of opening and closing pipe ends on waiting peers.
5. **Chapter 5 — Posix Message Queues**: Examines priority ordering and notification when an empty queue gains a message.
6. **Chapter 6 — System V Message Queues**: Uses message types to select requests and direct replies to clients.
7. **Chapter 7 — Mutexes and Condition Variables**: Derives critical sections and conditional waits from producer and consumer races.
8. **Chapter 8 — Read-Write Locks**: Examines admission policies for concurrent readers and exclusive writers.
9. **Chapter 9 — Record Locking**: Expresses conflicts as file byte ranges and compares blocking and immediate lock requests.
10. **Chapter 10 — Posix Semaphores**: Coordinates a bounded buffer with counts of free slots and available records.
11. **Chapter 11 — System V Semaphores**: Explores grouped operations on semaphore sets and adjustments at process exit.
12. **Chapter 12 — Shared Memory Introduction**: Compares ordinary I/O and memory mapping to explain how processes share data.
13. **Chapter 13 — Posix Shared Memory**: Combines creation, sizing, mapping, and synchronization in a handoff.
14. **Chapter 14 — System V Shared Memory**: Distinguishes obtaining a segment, attaching it, detaching it, and marking it for removal.
15. **Chapter 15 — Doors**: Follows arguments and results across a local process boundary using Solaris doors.
16. **Chapter 16 — Sun RPC**: Connects interface definitions and external data representation to client stubs and service procedures.
