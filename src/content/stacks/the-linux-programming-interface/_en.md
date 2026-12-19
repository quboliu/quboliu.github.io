---
title: "The Linux Programming Interface"
subtitle: "A Linux and UNIX System Programming Handbook"
oneLiner: "Small C programs reveal how Linux and UNIX interfaces interact when processes share and inherit file descriptors."
prerequisites: "Familiarity with C pointers, structures, compilation, and linking, plus the ability to run several processes from a shell."
readingApproach: "Read Chapters 4 and 5, then connect process creation to pipes by drawing the references left after each duplication and close."
sourceDigest: "b975ae18e6dfa0582a3e0edd7efa0af6a8a99f6ecbbb3316366677912b38dc3f"
---

## Book Abstract

A parent has drained a pipe and the child that supplied the data has exited. Why is the parent still waiting? If it kept its own copy of the write end after the fork, the kernel cannot report end of file to the reader. Explaining that single blocked read takes a diagram that combines descriptor references, process inheritance, and pipe semantics.

Michael Kerrisk turns contracts scattered across manual pages into experiments that readers can run. From opening files to creating processes, delivering signals, and synchronizing threads, small C programs let readers change one condition and compare return values, errors, and resource lifetimes. The later chapters on communication offer several ways to revisit a producer and consumer, using message queues, shared memory, or sockets.

The sixty-four chapters work as a topical reference or as a way to follow one failure across several interfaces. Kerrisk takes care to distinguish requirements in standards from behavior specific to an implementation. Where kernel versions matter, the experiment often remains useful even when its result needs checking again on the target system with a different C library or kernel.

## Mental Models

- **Count references after each call**: Redraw ownership after fork, duplication, close, and exec to find the process keeping a resource alive.
- **Separate event stages**: Mark signal generation, pending state, and delivery separately, then insert mask changes.
- **Experiment at the standards boundary**: Identify choices a standard leaves open before relying on an observed result across implementations.

## Core Theses

- **Offsets belong to open file descriptions**: Duplicated descriptors share an offset. Separate opens of one path ordinarily have independent offsets.
- **Execution preserves identity**: A successful exec replaces the image while keeping the PID and ordinarily retaining descriptors without close-on-exec.
- **Standard signals can coalesce**: Repeated instances of a pending standard signal can yield a single delivery, making handler counts unreliable.
- **Shared memory still needs synchronization**: Processes that share bytes must agree on update ordering and when the reader may consume data.
- **Readiness can expire**: Another reader may drain the input after a readiness notification. Nonblocking reads let an event loop move on.

## Chapter Guide

1. **Chapters 1–3 — History, Standards, and Programming Concepts**: Connect UNIX history and standards to system calls, library functions, and error handling.
2. **Chapters 4–5 — File I/O**: Follow open, transfer, seek, and duplication and examine how atomic operations prevent races.
3. **Chapters 6–9 — Processes, Allocation, and Identity**: Move from address spaces and allocation to users, groups, and credentials.
4. **Chapters 10–12 — Time and System Information**: Read clocks, query limits and options, and inspect system and process state.
5. **Chapters 13–19 — Buffering, Filesystems, and Directories**: Connect buffering to filesystems, then examine attributes, extended attributes, ACLs, links, and event monitoring.
6. **Chapters 20–23 — Signals and Timers**: Explore handler constraints, advanced signal delivery, timers, and sleep.
7. **Chapters 24–28 — Process Lifecycle**: Connect creation, termination, waiting, and execution by tracking inherited state.
8. **Chapters 29–33 — Threads**: Move from creation and joining to synchronization, thread safety, per-thread storage, and cancellation.
9. **Chapters 34–37 — Job Control and Process Management**: Relate groups and sessions to job control, scheduling, resource limits, and daemons.
10. **Chapters 38–40 — Privileges, Capabilities, and Login Accounting**: Examine how privileged programs narrow authority and how systems record logins.
11. **Chapters 41–42 — Shared Libraries**: Progress from building and linking libraries to runtime loading and symbol lookup.
12. **Chapters 43–48 — Pipes and System V IPC**: Compare transfer and synchronization across pipes, FIFOs, message queues, semaphores, and shared memory.
13. **Chapters 49–50 — Mappings and Virtual Memory**: Contrast shared and private mappings and examine protection, locking, and other memory operations.
14. **Chapters 51–55 — POSIX IPC and File Locking**: Examine queues, semaphores, and shared memory, then coordinate access with file locks.
15. **Chapters 56–61 — Sockets and Servers**: Extend local communication to TCP/IP, Internet addressing, server design, and advanced options.
16. **Chapters 62–64 — Terminals, Alternative I/O, and Pseudoterminals**: Set terminal modes, compare multiplexing and other I/O models, then control interactive programs with pseudoterminals.
