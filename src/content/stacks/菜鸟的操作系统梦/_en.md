---
title: "A Beginner’s Operating System Dream"
oneLiner: "Build a tiny kernel twice, first in assembly and then with C, to inspect startup and interrupt handling."
prerequisites: "Ability to read simple C programs and willingness to work through hexadecimal addresses and register values."
readingApproach: "Compare the timer interrupt entries in Parts One and Three. Mark the stack contents before and after the call into C."
sourceDigest: "5d18745ddf0240b65e1a77c8a8d27dca611420d68798ba37e631aeea39e8d099"
---

## Book Abstract

Two tasks take turns printing characters. Press a key and one stops. Press it again and the task resumes. Even this modest demonstration requires the kernel to remember where each task left off and to let both timer and keyboard interrupts influence what runs next. SnailOS makes the decisions of a small scheduler visible on the screen.

Part A starts with a boot sector and builds up the assembly program through segment descriptors, protected mode, display routines, interrupts, and task switching. Part B pauses kernel development to set up tools and boot media on Windows. Part C repeats the experiment with C taking over some of the logic while assembly handles the low-level entry points. Comparing the two listings reveals which stack operations the compiler now performs on the programmer’s behalf.

The author closes with two unresolved general protection faults. One occurs under repeated keyboard input and the other when task zero is selected for suspension. The book leaves their causes open. Alternating characters on the screen establish that some sequences of events work, leaving other interleavings to be investigated.

## Mental Models

- **Read the schedule on screen**: Give each task a distinctive character and watch which ones run after an interrupt.
- **Account for the stack**: Sketch the stack at assembly entry, at the call into C, and on interrupt return.
- **Follow the image update**: Trace the object files into the virtual disk and check that the emulator boots the kernel just built.
- **Compare implementations**: Locate the same hardware action in both listings to separate processor requirements from language conventions.

## Core Theses

- **Load addresses matter**: A mismatch between assumed and actual placement can send data references to the wrong bytes.
- **Selectors need tables**: The selected descriptor supplies the bounds and access rights of a segment.
- **Suspension can preserve state**: Temporarily removing a task state segment pointer from consideration leaves the saved context available for resumption.
- **Interrupts have a return protocol**: After a C routine returns, the assembly wrapper still has to restore the interrupted context.

## Chapter Guide

1. **Part A — Building an Operating System Prototype in Assembly**: Build from boot code to timer-driven scheduling and change task eligibility with keyboard input.
2. **Part B — Setting Up the Desired Development Environment on Windows**: Prepare the tools and GRUB menu that make the compiled kernel bootable. Follow the Makefile as objcopy converts the kernel format, WinImage updates the virtual disk, and Bochs starts the guest.
3. **Part C — Switching to Mixed Assembly and C Programming**: Trace calls across the assembly and C boundary in the revised interrupt and task code, then follow myprintf as it reads variable arguments, converts numbers, and emits individual characters under the assumed calling convention.
