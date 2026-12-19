---
title: "Uncovering How Operating Systems Work"
oneLiner: "Build a small x86 operating system in stages, from the master boot record to a working shell."
prerequisites: "Comfort with C pointers and the purpose of registers and stacks."
readingApproach: "Keep a bootable disk image for each chapter. Inspect jump targets, page tables, and thread stacks in Bochs."
sourceDigest: "5ed31a432eee4914ad4d5d3edf51c8d0cf0435659dfb983a9f87b0f4c22f1031"
---

## Book Abstract

When the processor hands control to a boot sector, even printing a greeting requires some understanding of how the display relates to video memory. By the end, typing a program name at a prompt can make the kernel locate a file, create a process, load the program, and wait for it to exit. The book builds the machinery between those two moments on the screen.

The experiments begin in Bochs with instructions and addresses in real mode. A loader prepares descriptor tables and page tables before transferring control to a kernel written in assembly and C. Timer interrupts provide occasions to switch threads. A buffer lets the keyboard driver and its readers work at different speeds. Once user processes have address spaces of their own, printing and memory allocation cross a system call boundary.

The final chapters turn disk sectors into files and directories and connect programs through pipes. Repeating the experiments in order exposes the earlier code each new service depends on. The examples assume a conventional BIOS boot and 32-bit x86 protected mode. Porting them requires revisiting those hardware conventions.

## Mental Models

- **Follow control transfers**: Record the target address, processor mode, and active stack at each handoff.
- **Separate address domains**: Resolve a selector and offset to a linear address before walking the page tables.
- **Work backward from callers**: Use a shell waiting for a child to identify the exit information the kernel must retain.

## Core Theses

- **Paging requires continuity**: Both the current instruction stream and the eventual kernel entry need valid mappings when paging takes effect.
- **A prepared stack starts a thread**: A synthetic stack frame lets the normal restore path enter a new thread’s first function.
- **Buffering has limits**: A ring absorbs bursts, but full and empty states still determine which participant can proceed.
- **Creation and loading are distinct**: Loading a program into a child leaves the parent free to interpret commands and reap children.

## Chapter Guide

1. **Chapter 0 — Questions That May Be Puzzling You**: Relate segments, addresses, stacks, and traps to the division of work between applications and hardware.
2. **Chapter 1 — Setting Up the Environment**: Configure compilers and Bochs and test the guest image on the host.
3. **Chapter 2 — Writing the MBR and Taking Control**: Follow the BIOS handoff and display a message from the first sector.
4. **Chapter 3 — Extending the MBR**: Use real-mode addressing, video memory, and disk reads to bring in the loader.
5. **Chapter 4 — Introducing Protected Mode**: Build the global descriptor table and reload code segment state with a far jump.
6. **Chapter 5 — Advanced Protected Mode and Kernel Loading**: Detect available memory, enable paging, load the kernel, and examine privilege checks.
7. **Chapter 6 — Extending the Kernel**: Implement assembly display routines callable from C under a shared calling convention.
8. **Chapter 7 — Interrupts**: Configure the interrupt descriptor table, 8259A controller, and timer for periodic interrupts.
9. **Chapter 8 — Memory Management**: Track free space with bitmaps and map allocated virtual pages to physical frames.
10. **Chapter 9 — Threads**: Organize stacks and doubly linked lists to schedule runnable threads.
11. **Chapter 10 — Input and Output**: Serialize console output with locks and queue keyboard input in a ring.
12. **Chapter 11 — User Processes**: Initialize the task state segment and prepare a user stack and return frame.
13. **Chapter 12 — Further Kernel Development**: Provide system calls for user output and heap allocation.
14. **Chapter 13 — Writing a Disk Driver**: Combine disk commands, completion interrupts, and partition discovery in a driver.
15. **Chapter 14 — File System**: Build pathname lookup and file operations from a superblock, inodes, and directory entries.
16. **Chapter 15 — System Interaction**: Implement a command loop, load and reap children, and connect commands with pipes.
