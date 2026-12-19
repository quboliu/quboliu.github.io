---
title: "Intel 80386 Programmer’s Reference Manual"
oneLiner: "Trace a memory access through address translation, privilege checks, and exception delivery on the Intel 80386."
prerequisites: "Familiarity with binary arithmetic, registers, stacks, and basic assembly instructions."
readingApproach: "Work through an address translation in Chapters 5 and 6, then check exception conditions in Chapters 9 and 17."
sourceDigest: "692a298ba3dac261b13c48aa6218572d6a13dac0e44cc71e5e30c91f2f1a6b95"
---

## Book Abstract

A memory instruction supplies an offset. How does the processor decide whether the read is legal? In protected mode the 80386 consults the attributes cached in a segment register, checks the requested range against the segment limit, and, if paging is enabled, examines the relevant paging entries. Two paths to the very same physical byte can therefore have different outcomes for the program making the request.

Intel begins with the registers, data types, and instructions visible to applications. The system programmer’s view adds descriptor tables, control registers, task state, and exception dispatch. Compatibility chapters explain how software for earlier processors runs on the newer machine. The final reference lists instruction forms, operations, flag effects, and exceptions by mode, allowing a reader to work backward from machine code to the rules governing execution.

The manual documents the contract for this generation of processors. Establish the current operating mode before reading an instruction entry alongside the systems chapters. Pay particular attention to where the architecture specifies an outcome and where the operating system must choose a policy in response, such as bringing a missing page into memory.

## Mental Models

- **Identify the mode first**: Check the same instruction under real-address, protected, and virtual 8086 conditions.
- **Record address stages**: Separate selector and offset, linear address, and physical address and annotate each lookup.
- **Work back from exception return**: Inspect the saved instruction pointer to determine which instruction will run after the handler returns.

## Core Theses

- **Segmentation precedes paging**: Segmentation yields a linear address. With paging enabled, directory and table entries then identify a physical page.
- **Descriptors have cached state**: Editing a descriptor in memory does not automatically refresh attributes already loaded into a segment register.
- **Faults and traps resume differently**: A fault generally identifies the offending instruction. A trap records where execution continues after it.
- **Code defaults admit overrides**: Operand and address sizes have separate override prefixes and must be decoded independently.

## Chapter Guide

1. **Chapter 1 — Introduction to the 80386**: Survey operating modes and locate material for application and system programmers.
2. **Chapter 2 — Basic Programming Model**: Map registers, flags, data types, and addressing forms to program state.
3. **Chapter 3 — Applications Instruction Set**: Group operations by data transfer, arithmetic, strings, and control flow.
4. **Chapter 4 — Systems Architecture**: Identify the roles of control registers, system address registers, and descriptor tables.
5. **Chapter 5 — Memory Management**: Trace selector and offset through segmentation and optional paging to physical memory.
6. **Chapter 6 — Protection**: Examine segment type, limit, privilege, and page permission checks.
7. **Chapter 7 — Multitasking**: Connect the task state segment and task register to hardware task switching.
8. **Chapter 8 — Input/Output**: Compare ports with memory-mapped access and examine the I/O permission bitmap.
9. **Chapter 9 — Exceptions and Interrupts**: Follow vectors to handlers and distinguish the state left by faults, traps, and aborts.
10. **Chapter 10 — Initialization**: Start from reset state and prepare system tables for entry into protected mode.
11. **Chapter 11 — Coprocessing and Multiprocessing**: Examine coprocessor interaction and exclusion on a shared multiprocessor bus.
12. **Chapter 12 — Debugging**: Relate debug exceptions to debug registers, breakpoints, and single stepping.
13. **Chapter 13 — Executing 80286 Protected-Mode Code**: Compare two ways to run legacy tasks and identify differences between processor generations.
14. **Chapter 14 — 80386 Real-Address Mode**: Examine address formation, interrupts, and compatibility limits in real-address mode.
15. **Chapter 15 — Virtual 8086 Mode**: Explain how a protected system supervises virtual tasks and sensitive operations.
16. **Chapter 16 — Mixing 16-Bit and 32-Bit Code**: Analyze size attributes, overrides, and transfers between segments with different defaults.
17. **Chapter 17 — 80386 Instruction Set**: Use instruction formats and individual entries to check encoding, flag effects, and exceptions.
