---
title: "Advanced Programming in the UNIX Environment"
oneLiner: "File offsets and buffers reveal how UNIX processes inherit, share, and release resources."
prerequisites: "Ability to compile C programs and use pointers, structures, and a terminal."
readingApproach: "Run the fork example in Chapter 8 with terminal output and again with redirection. Revisit Chapters 3 and 5 to explain the difference."
sourceDigest: "50ddc4438db6c8da4d73f26520fa1ecbc30bcc811b7b03ca6226be3c104f3b3a"
---

## Book Abstract

A program prints a line and calls `fork`. The line appears once on a terminal but may appear twice when output goes to a file. The inherited descriptors refer to one open file description, while each process gets a copy of any characters still in the library buffer. Stevens and Rago use small programs like this to reveal where the library and the kernel keep their state.

The third edition establishes what standards require and where implementations differ. Files, directories, and buffered streams introduce questions of ownership that recur in process control, signal delivery, and threaded programs. Change a single close operation and watch when a pipe reader sees end of file. Change the foreground process group on a terminal and follow the next signal generated at the keyboard.

Two substantial applications bring the pieces together. A database library coordinates access to records, and a network printing service carries a request across processes and machines. Both make error handling part of the design. The platform comparisons document the systems tested for this edition. A port still needs to check optional interfaces and limits on its destination system.

## Mental Models

- **Draw the references**: Connect descriptors to open file descriptions and inodes. Mark where offsets and attributes live.
- **Audit inheritance**: Compare memory, signal settings, and descriptors across process creation and program replacement.
- **Vary the surroundings**: Run the same program with terminal, file, and pipe input to expose buffering and blocking behavior.

## Core Theses

- **Duplicates share an offset**: Seeking through one descriptor changes the position seen through its duplicate.
- **Normal exit flushes streams**: A child calling `exit` can flush inherited data again. `_exit` skips standard I/O cleanup.
- **Every writer counts**: A pipe reports end of file once buffered data drains and the last writer closes.
- **Checking before sleeping can race**: Block the signal first, then use `sigsuspend` to change the mask and wait atomically.
- **Short writes require bookkeeping**: A successful write can transfer fewer bytes than requested. Resume at the first unwritten byte.

## Chapter Guide

1. **Chapter 1 — UNIX System Overview**: Directory listing, file copying, and a miniature shell introduce system calls and library functions.
2. **Chapter 2 — UNIX Standardization and Implementations**: Compare standards and implementations to separate compile-time constants from limits queried at runtime.
3. **Chapter 3 — File I/O**: Opening, seeking, transferring bytes, and duplicating descriptors explain file sharing and atomic append.
4. **Chapter 4 — Files and Directories**: Hard links, symbolic links, and removal separate names from attributes and access rights.
5. **Chapter 5 — Standard I/O Library**: Compare three buffering modes and examine stream positioning, formatting, and error indicators.
6. **Chapter 6 — System Data Files and Information**: Query user identities, group records, system information, and calendar time through library interfaces.
7. **Chapter 7 — Process Environment**: Trace arguments, environment entries, memory layout, and resource limits from startup to termination.
8. **Chapter 8 — Process Control**: Combine process creation, program execution, and waiting to collect a child’s termination status.
9. **Chapter 9 — Process Relationships**: Login sessions, controlling terminals, and process groups explain shell job control.
10. **Chapter 10 — Signals**: Follow generation and delivery through masks, pending signals, and restrictions on handlers.
11. **Chapter 11 — Threads**: Create and join threads, then coordinate shared access with mutexes and condition variables.
12. **Chapter 12 — Thread Control**: Explore how thread attributes, private data, cancellation, and signal handling interact.
13. **Chapter 13 — Daemon Processes**: Detach a service from its terminal, log diagnostics, and enforce a single instance.
14. **Chapter 14 — Advanced I/O**: Compare nonblocking operations, record locks, multiplexing, asynchronous transfers, and memory mapping.
15. **Chapter 15 — Interprocess Communication**: Compare data transfer and coordination through pipes, queues, semaphores, and shared memory.
16. **Chapter 16 — Network IPC: Sockets**: Resolve addresses, establish connections, and compare stream transfers with datagram delivery.
17. **Chapter 17 — Advanced IPC**: A separate service opens files and passes descriptors through UNIX domain sockets.
18. **Chapter 18 — Terminal I/O**: Configure terminal attributes to compare line input with noncanonical read thresholds and timeouts.
19. **Chapter 19 — Pseudo Terminals**: Follow an interactive program through both ends of a pseudo terminal to see how session recording works.
20. **Chapter 20 — A Database Library**: Build keyed access over index and data files and place record locks around concurrent updates.
21. **Chapter 21 — Communicating with a Network Printer**: Follow a job from client submission through the spool queue to the printer’s protocol response.
