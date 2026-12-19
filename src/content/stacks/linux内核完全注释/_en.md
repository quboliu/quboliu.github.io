---
title: "A Heavily Commented Linux Kernel Source Code"
subtitle: "Linux Version 0.11"
oneLiner: "Page table updates in Linux 0.11 connect process creation, write protection faults, and physical page reclamation."
prerequisites: "C pointers, bit operations, paging, and enough assembly to follow a function call."
readingApproach: "Jump from process creation in Chapter 8 to Chapter 13. Track two mappings and one write to a single physical page."
sourceDigest: "108caecb8f08c268be332a4def79af67cb75232c3baa3aaa94bdd5534f6f4770"
---

## Book Abstract

Copying every byte of a parent process would waste considerable work if the child immediately loaded a different program. The Linux 0.11 code annotated by Zhao Jiong offers a way to defer that expense. Parent and child can read the same physical page while the kernel withholds permission to write. Only an attempted modification forces a decision about allocating a second page.

The path crosses process management, memory management, and the exception entry code. Copying page tables increments the reference count of an ordinary shared page and restricts writes through both mappings. When a write violates protection, the processor saves state and the exception handler examines an error code. If another user still needs the page, the kernel allocates a new one and copies the contents. With just one user left, restoring write permission suffices.

The commentary follows source files, but an event provides a useful alternative reading order. Draw two timelines. In one, the parent exits first. In the other, the child writes first. Record the physical address, writable bit, and reference count after each step. Both sequences can leave the child with a private page at different copying costs. The final chapter uses Bochs to recreate the hardware environment of this early kernel.

## Mental Models

- **Read the stack**: Match assembly pushes to C arguments and restored registers.
- **Translate in stages**: Separate logical, linear, and physical addresses to distinguish segmentation from paging.
- **Pair producer and consumer**: Match image fields written by build tools to reads during boot.

## Core Theses

- **Boot order reflects dependencies**: Protected mode requires descriptors and paging needs mappings for executing code.
- **Sharing delays copying**: Write protection on shared pages defers the copying decision until a write.
- **Fault causes determine remedies**: The error code selects separate paths for absent pages and protection faults.
- **Buffer state has several dimensions**: References track use, locks track I/O, and dirty flags indicate pending writes.

## Chapter Guide

1. **Chapter 1 — Overview**: Early Linux history sets up the source reading order.
2. **Chapter 2 — Microcomputer Architecture**: Ports, memory, BIOS, and controllers identify the hardware involved in boot.
3. **Chapter 3 — Kernel Languages and Environment**: Connect assembler dialects, C calling conventions, and object formats to the build.
4. **Chapter 4 — 80X86 Protected Mode Programming**: A multitasking example illustrates segments, paging, protection, and switching.
5. **Chapter 5 — Linux Kernel Architecture**: Map memory, interrupts, system calls, processes, and filesystems onto the source tree.
6. **Chapter 6 — Boot Code (BOOT)**: Follow bootsect, setup, and head through loading, mode switching, and initial paging.
7. **Chapter 7 — Initialization (INIT)**: Follow initialization in main into the first tasks establishing a user environment.
8. **Chapter 8 — Kernel Code (KERNEL)**: Compare traps, system calls, scheduling, signals, task creation, and exit.
9. **Chapter 9 — Block Device Drivers (BLOCK DRIVER)**: Follow queued requests to disk, RAM disk, and floppy drivers.
10. **Chapter 10 — Character Device Drivers (CHAR DRIVER)**: Trace keyboard and serial input into terminal queues and output to the console.
11. **Chapter 11 — Math Coprocessor (MATH)**: Inspect the emulation entry to see the limits of software support without a coprocessor.
12. **Chapter 12 — File System (FS)**: Trace open and execution through buffers, bitmaps, inodes, and pathname lookup.
13. **Chapter 13 — Memory Management (MM)**: Connect fault entry to page allocation, sharing, and release.
14. **Chapter 14 — Header Files (INCLUDE)**: Macros, structures, and inline assembly reveal shared layouts.
15. **Chapter 15 — Library Files (LIB)**: Compare syscall wrappers, error handling, string functions, and allocation routines.
16. **Chapter 16 — Build Tools (TOOLS)**: Inspect how build validates and joins the boot sector, setup code, and system image.
17. **Chapter 17 — Setting Up and Using the Lab**: Use Bochs, disk images, and GDB to reproduce boot and verify address changes.
