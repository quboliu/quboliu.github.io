---
title: "x86 Assembly Language: From Real Mode to Protected Mode"
oneLiner: "Start in a boot sector and build a loader, enter protected mode, and switch tasks on timer interrupts in a virtual machine."
prerequisites: "Comfort with a text editor and shell and a willingness to trace register changes."
readingApproach: "Run the boot code on a virtual disk, then calculate segment locations from the program header in Chapter 8."
sourceDigest: "b5d025ddedc114db8ae6238503575cff0b2a64d15af08facb097eba6ab62efdf"
---

## Extended Abstract

When the machine starts executing boot sector code, no operating system printing function is available. To put a character on screen, a program needs to locate display memory, encode the character and its color, and combine a segment register with an offset to reach the right location. A change to a few bytes gives a beginner an immediately visible result.

Only so much code fits in a sector. The next step is to read a longer program from disk. The authors separate the loader from the user program and define a header recording length, entry point, and segment locations. In protected mode the value in a segment register takes on a new meaning. Software must prepare descriptors telling the processor how large each segment is and who may access it.

The first edition follows this sequence through a task switch triggered by a timer interrupt. A clock display first shows how an interrupt can update the screen while the main program runs. Later the processor uses task state segments to save and restore execution state. The second experiment raises a deeper question. Why can a different program be running after the interrupt?

## Key Pillars

- **Assembly addresses** reflect the layout of code in a file. The loader also needs the actual load location to calculate runtime segment addresses.
- **Port operations** send commands to the disk controller, check its status, and transfer available data into memory.
- **Segment descriptors** record bases, limits, and access rights, giving the processor grounds to reject an access outside bounds or without permission.
- **Timer interrupts** give the system a chance to redistribute processor time even when the current task never yields voluntarily.

## Distinctive Value & Scope

These experiments expose preparation normally hidden in startup code. The first edition preserves a detailed example of hardware task switching that illuminates early processor design. Understanding how a modern kernel switches tasks in software requires a separate comparison with its implementation.
