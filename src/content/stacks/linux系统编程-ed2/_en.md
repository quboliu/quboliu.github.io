---
title: "Linux System Programming"
oneLiner: "Short writes, buffering, and process inheritance reveal the guarantees a Linux application can expect from system calls."
prerequisites: "Ability to compile C programs and use pointers, arrays, and shell redirection."
readingApproach: "Read Chapters 2 through 4 together. Compare buffering strategies on identical input, then test the output with process creation from Chapter 5."
sourceDigest: "5d8c037df5e0fbf4dc49e5c11134a9dc64cbcbcff58b109eb16aa025565be8f4"
---

## Book Abstract

Redirect a program’s standard output from a terminal to a file and a message printed once before a fork may appear twice. A newline usually flushes a line-buffered terminal stream. A fully buffered file stream can still hold the message in memory when the process forks. Both processes then have a copy to flush on normal exit.

Robert Love approaches Linux through behavior an application can observe. Three chapters on file I/O distinguish descriptors, library streams, and the kernel page cache before comparing vectored transfers, event polling, and memory mapping. Processes and threads give these interfaces a second dimension. Which state do two callers share? Who can change the file offset? What happens when a signal interrupts a thread holding a lock?

The last chapters apply the same questions to names, addresses, signals, and clocks. Short C programs make it easy to change the order of two calls and inspect their return values. The second edition’s discussions of schedulers and disk access reflect the machines of its day. Repeating a measurement on the intended workload matters when choosing an optimization.

## Mental Models

- **Locate the bytes**: After each call, mark whether the data remains in a library buffer, has reached the kernel, or has been synchronized to storage.
- **Draw the references**: Draw descriptor tables separately from open file descriptions and follow the arrows that still converge after a fork.
- **Read from the interruption point**: Interrupt a library routine halfway through an update and consider what a second call from a handler would see.

## Core Theses

- **A positive count can be short**: Advance the buffer pointer by the reported count and account for any unwritten bytes.
- **Flushing has layers**: For a regular file, fflush drains the library buffer. Follow a successful flush with an operation such as fsync when storage synchronization matters.
- **Positioned reads avoid interference**: Another thread can intervene between seek and read. A pread uses an explicit offset and leaves the shared position intact.
- **Elapsed time needs a suitable clock**: A wall clock can jump backward after an adjustment. Use a monotonic clock to measure intervals.

## Chapter Guide

1. **Chapter 1 — Introduction and Essential Concepts**: Distinguish source and binary interfaces and locate standards, system calls, and library wrappers.
2. **Chapter 2 — File I/O**: Follow a descriptor through open, transfer, seek, and close, then multiplex several inputs.
3. **Chapter 3 — Buffered I/O**: Change stream buffering to see when small writes coalesce and how streams report errors and end of file.
4. **Chapter 4 — Advanced File I/O**: Compare the calls and data movement saved by scatter/gather I/O, epoll, and mapped files.
5. **Chapter 5 — Process Management**: Separate creation, execution, and waiting, then use sessions and groups to explain daemons.
6. **Chapter 6 — Advanced Process Management**: Explore how fair scheduling, priority, affinity, and resource limits constrain a process.
7. **Chapter 7 — Threading**: Use POSIX thread creation and synchronization to examine races on shared data.
8. **Chapter 8 — File and Directory Management**: Relate copies, moves, and removals to metadata and links, then watch directory changes.
9. **Chapter 9 — Memory Management**: Compare heap, stack, and anonymous mappings by size and lifetime, then examine locking and overcommit.
10. **Chapter 10 — Signals**: Follow generation, masking, and handling to find reentrancy hazards and control delivery with signal sets.
11. **Chapter 11 — Time**: Compare clock resolutions and uses across timestamping, sleeping, and scheduling timer notifications.
