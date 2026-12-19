---
title: "Introduction to Computer Systems"
oneLiner: "Follow a call across source files to distinguish symbol resolution, relocation, and address translation at runtime."
prerequisites: "Experience compiling separate C files with GCC and familiarity with pointers and hexadecimal notation."
readingApproach: "Inspect a call before and after linking in Chapter 4, then trace an instruction fetch with the diagrams in Chapter 6."
sourceDigest: "86ffac30bda1e9ad7616819c4ed73999a44a1eb53f5c8ca44b931acc5bb4bb00"
---

## Book Abstract

A source file calls a function defined elsewhere. The assembler can emit a call instruction long before the function has a final address. Even once the executable exists, the processor still has to fetch and decode instructions and translate addresses to reach the code. Yuan Chunfeng divides the book into two parts around the production and execution of an executable file. Following the same program through both parts reveals when each missing piece of information becomes available.

The first four chapters move from number representations into the instruction set. Expressions, loops, procedure calls, and compound data structures acquire concrete locations in registers and memory. Symbol tables and relocation records show how separately translated modules fit together. The next four chapters follow instructions through a datapath and pipeline, track data through the memory hierarchy, and use exceptions, interrupts, and input and output to explain when the kernel takes control and how execution resumes.

The second edition develops its examples primarily on IA-32 and Linux. Comparing compiler output, object files, and register values in a debugger helps distinguish the rules of the source language from toolchain decisions and hardware behavior.

## Mental Models

- **Track unresolved information**: Mark known bytes and pending addresses at each stage and identify the tool responsible for completing them.
- **Recover circuit actions**: Break a load into register reads, address calculation, memory access, and writeback.
- **Trace transfers of control**: Follow a device request and identify what the application, kernel, and controller each wait for.

## Core Theses

- **Representation bounds arithmetic**: Finite widths limit available values. Conversion and rounding depend on both source and destination types.
- **Resolution and relocation differ**: Resolution selects a definition for a reference. Relocation patches the value according to layout.
- **Dependencies constrain pipelines**: A consumer that needs a result too early requires forwarding or a stall.
- **Cache misses differ from page faults**: Hardware typically fills a cache miss. Access to a valid nonresident page may require kernel intervention.

## Chapter Guide

1. **Chapter 1 — Computer System Overview**: Identify system layers during development and execution and compare performance using execution time.
2. **Chapter 2 — Machine Representation and Processing of Data**: Compare integers, floating point, and character encodings and examine storage and arithmetic.
3. **Chapter 3 — Program Translation and Machine-Level Representation**: Recover C control flow and layouts from IA-32 instructions and examine 64-bit extensions.
4. **Chapter 4 — Program Linking**: Read symbols and relocations in object files and compare static and dynamic linking.
5. **Chapter 5 — Program Execution**: Trace instructions through the datapath and analyze overlap in a pipeline.
6. **Chapter 6 — The Memory Hierarchy**: Connect main memory, disks, caches, and virtual memory through address translation on Linux.
7. **Chapter 7 — Exceptional Control Flow**: Distinguish process context switches, synchronous exceptions, and external interrupts.
8. **Chapter 8 — Implementing I/O Operations**: Follow a user request through kernel software and hardware interfaces to a device.
