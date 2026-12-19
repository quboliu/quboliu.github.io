---
title: "x86 Assembly Language: From Real Mode to Protected Mode"
oneLiner: "Trace how a kernel uses stacks and interrupts to switch tasks in software as the experiments move into protected mode."
prerequisites: "Familiarity with virtual machines, assembly tools, binary, and hexadecimal notation."
readingApproach: "Compare Chapters 17, 18, and 20. Record who saves registers and how each switch restores a stack."
sourceDigest: "b6cfeb8ea0d1f432c5eb6b8feceb43b2b169926ff41f8b93f18121f6aabf7790"
---

## Book Abstract

Displaying a few characters is a library call in a hosted program. Give the same job to a boot sector that has just received control and the programmer must decide where to put data, how to reach video memory, and what the processor should do after the message appears. The author starts with programs small enough to follow one instruction at a time in a debugger, watching each register change as the instructions run.

Readers assemble a binary, boot it in a virtual machine, and extend the loader to fetch a separate user program from disk. Segment registers familiar from real mode take on a different role in protected mode. A transfer across segments now depends on the descriptor table, a suitable entry point, and access rights. Repeating familiar operations under the new rules makes the transition visible.

Privilege levels, interrupts, paging, and task switches gradually turn these exercises into a small kernel. The final implementation uses a flat memory model and saves task state in software. These experiments assume a legacy boot environment and 32-bit protected mode. A modern 64-bit kernel has a different set of startup requirements.

## Mental Models

- **Predict state at a breakpoint**: Before stepping, record which registers, flags, and bytes of memory should change.
- **Label the address origin**: Compare file offsets, assembled labels, and loaded addresses to identify references needing relocation.
- **Compare two task switches**: Inventory the state saved by hardware and identify what software must preserve explicitly.

## Core Theses

- **Segment semantics change with mode**: Real mode derives a base from the segment value. Protected mode uses a selector to identify a descriptor.
- **Address and data widths are independent**: A byte access can use a 32-bit address calculation. Transfer length alone cannot identify the addressing form.
- **Preemption requires a resumable context**: An interrupt can stop work at an eligible instruction boundary. Resumption requires preserving the interrupted state.
- **Flat segments still permit isolation**: Distinct page mappings can direct the same linear address to different physical pages for different tasks.

## Chapter Guide

1. **Chapter 1 — Hexadecimal Notation**: Convert between binary and hexadecimal to read machine values.
2. **Chapter 2 — Computers and Assembly Language**: Relate mnemonics to registers, memory, and instruction execution.
3. **Chapter 3 — Segmentation and Logical Addresses**: Calculate a real-mode physical address from a segment and offset.
4. **Chapter 4 — Assembly Language and Assemblers**: Assemble source with NASM and inspect labels and data declarations.
5. **Chapter 5 — Installing and Using a Virtual Machine**: Set up a virtual machine and disk around the boot sequence.
6. **Chapter 6 — Writing Master Boot Sector Code**: Debug a boot sector that writes text and a label address to video memory.
7. **Chapter 7 — The Same Function with Different Code**: Rewrite the display routine with block transfers, loops, and conditional jumps.
8. **Chapter 8 — Calculating Faster Than Gauss**: Sum one through one hundred and extract decimal digits for display.
9. **Chapter 9 — Accessing and Controlling the Disk and Video Adapter**: Load a program from disk using its header and let it drive the display.
10. **Chapter 10 — Interrupts and a Live Clock Display**: Install an interrupt handler that updates the displayed time on clock interrupts.
11. **Chapter 11 — The 32-Bit x86 Programming Architecture**: Explore the extended registers and address space of the 32-bit environment.
12. **Chapter 12 — Entering Protected Mode**: Build a global descriptor table, enable protection, and transfer to a new code segment.
13. **Chapter 13 — Operand and Effective Address Sizes**: Read defaults and prefixes to determine data width and address calculation.
14. **Chapter 14 — Memory Protection**: Examine segment loading and access checks and use a segment alias to sort characters.
15. **Chapter 15 — Dynamic Program Loading and Execution**: Start the kernel, relocate a user program, and transfer control.
16. **Chapter 16 — Tasks and Privilege Protection**: Create a user task and separate its privileges from those of the kernel.
17. **Chapter 17 — Cooperative Task Switching**: Initiate a switch with a far jump and trace the state saved and loaded by hardware.
18. **Chapter 18 — Interrupts, Exceptions, and Preemptive Multitasking**: Set up interrupt and exception entries and let timer interrupts rotate tasks.
19. **Chapter 19 — Paging and Dynamic Page Allocation**: Set up paging and allocate pages to the kernel and new tasks.
20. **Chapter 20 — The Flat Memory Model and Software Task Switching**: Switch between kernel and user tasks in software under a flat memory model.
