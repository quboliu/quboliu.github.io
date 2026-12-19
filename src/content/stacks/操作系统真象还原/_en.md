---
title: "Uncovering How Operating Systems Work"
oneLiner: "Build a small x86 operating system in stages, from the master boot record to a working shell."
prerequisites: "Comfort with C pointers and the purpose of registers and stacks."
readingApproach: "Keep a bootable disk image for each chapter. Inspect jump targets, page tables, and thread stacks in Bochs."
sourceDigest: "1e0e6af709257afccf36ede2ef955e5012586aac36b88491ee8d45c939200f94"
---

## Extended Abstract

Who gives a program its stack and places its instructions at the expected addresses? Zheng Gang starts with the first sector on disk. No filesystem is available yet, and even displaying a line of text takes deliberate work. The first boot program that prints characters supplies a tool for observing everything that follows.

The master boot record reads a loader into memory. The loader enters protected mode, sets up paging, and transfers control to the kernel. Once interrupts and memory allocation work, threads get their own stacks and timer interrupts allow the processor to switch between them. Keyboard and disk drivers introduce the problem of waiting. The shell finally brings the filesystem and user processes together.

Each chapter revises the same system, so decisions made early reappear much later. Consider a thread about to run for the first time. No actual call has left a return address on its stack. Reading the switch routine to see the order in which it restores registers tells us what thread creation must put on that stack in advance.

## Key Pillars

- **Segmentation and paging** translate addresses in succession. Before enabling paging, the loader must ensure that the next instruction will still be mapped.
- **Memory allocation** tracks virtual addresses and physical frames separately. A page table entry connects the results of the two allocations.
- **Keyboard buffering** separates the arrival of an interrupt from the moment a thread consumes a character. A reader can yield the processor while the queue is empty.
- **Directory lookup** resolves each path component to an inode number. The final inode identifies the blocks holding file data.

## Distinctive Value & Scope

The system is small enough to step through the entire journey from typing a command to running a user program. The experiments assume a traditional boot sequence and a 32-bit processor environment. Moving to another boot protocol or processor requires changes to early initialization.
