---
title: "Computer Systems: A Programmer’s Perspective"
oneLiner: "Follow a C program from source to process to see how the machine shapes its results and running time."
prerequisites: "Ability to compile C programs with pointers, arrays, and function calls from a shell."
readingApproach: "Trace the build of hello, then compare disassembly and cache measurements for two matrix traversal orders."
sourceDigest: "52394797c3b8fda5951ceb58770446febddce8d508b938ae09f9f523027e5116"
---

## Book Abstract

Summing a matrix by rows and summing it by columns take the same number of additions. Why might one traversal take several times as long? The answer depends on how the compiler calculates addresses, how many neighboring elements the processor fetches together, and whether they remain in cache until the next access. Bryant and O’Hallaron choose their material by asking what a programmer can observe and change.

A small program that prints a greeting gives the reader a trail to follow through compilation and execution. Bit patterns and assembly listings reveal what became of the source expressions. A simplified processor shows how instructions can overlap. The linker turns symbolic references into addresses, the operating system can resume a load after bringing in a missing page, and file descriptors connect a process to the outside world. These mechanisms come together in a concurrent server.

The third edition grounds these investigations in C, x86-64, and Linux. Reading disassembly alongside timing results helps separate guarantees of the language from consequences of a particular compiler choice or machine configuration. Changing the optimization level reveals which memory accesses survive in the loop.

## Mental Models

- **Follow one expression**: Translate a subscript into a byte offset, an effective address, and a cache block number to locate the first difference in cost.
- **Trace dependencies**: Draw the inputs each iteration must wait for to distinguish independent work from a serial chain.
- **Map resource ownership**: Label stacks, shared objects, and open files on a diagram of processes and threads to predict who sees a write.

## Core Theses

- **Types determine interpretation**: Reading identical bits as signed or unsigned can reverse a comparison after implicit conversion.
- **Accumulation can limit throughput**: A single accumulator serializes updates. When regrouping is valid, independent accumulators shorten the critical chain.
- **Traversal determines cache use**: Consecutive accesses consume several elements per block while a large stride may use only one.
- **Shared updates need synchronization**: Two threads can read the same old counter and lose one increment even when both finish.

## Chapter Guide

1. **Chapter 1 — A Tour of Computer Systems**: Follow hello from source to terminal output through the toolchain, hardware, and operating system.
2. **Chapter 2 — Representing and Manipulating Information**: Fixed-width integers and floating point illustrate overflow, conversion, and rounding.
3. **Chapter 3 — Machine-Level Representation of Programs**: Reconstruct branches, calls, and structure layouts from x86-64 assembly.
4. **Chapter 4 — Processor Architecture**: Pipeline a sequential Y86-64 design and identify when to forward results or stall.
5. **Chapter 5 — Optimizing Program Performance**: Measure loop unrolling and independent accumulators in cycles per element for a reduction.
6. **Chapter 6 — The Memory Hierarchy**: The memory mountain plots read throughput against stride and working set size.
7. **Chapter 7 — Linking**: Inspect object symbols and relocations to resolve references across files.
8. **Chapter 8 — Exceptional Control Flow**: Connect hardware exceptions to process control and handle child state changes with signals.
9. **Chapter 9 — Virtual Memory**: Trace translation through page tables and see how allocators split and coalesce heap blocks.
10. **Chapter 10 — System-Level I/O**: Handle short transfers and trace sharing and redirection through file descriptors.
11. **Chapter 11 — Network Programming**: Connect clients and servers with sockets and implement a small HTTP server.
12. **Chapter 12 — Concurrent Programming**: Compare process, event, and thread designs and coordinate shared access with semaphores.
