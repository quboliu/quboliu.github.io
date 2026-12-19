---
title: "A Beginner’s Operating System Dream"
oneLiner: "Build a tiny kernel twice, first in assembly and then with C, to inspect startup and interrupt handling."
prerequisites: "Ability to read simple C programs and willingness to work through hexadecimal addresses and register values."
readingApproach: "Compare the timer interrupt entries in Parts One and Three. Mark the stack contents before and after the call into C."
sourceDigest: "e5f4a181311d1ff26b8e71317147baaefc1c01b34591a4c568a872b289918b75"
---

## Extended Abstract

Where do you put a greeting program on a machine with no operating system, and who executes its first instruction? Li Zhiqiang starts at the power button and follows a traditional PC boot sequence until the problem fits into one sector. Once the expected characters appear on screen, there is a way to tell whether execution reached a particular point.

Part One builds a kernel prototype in assembly. Exceptions, timer ticks, and keyboard interrupts introduce the need to suspend execution, handle an event, and return. Part Two sets up a development environment on Windows and uses GRUB 2 to load the kernel. Part Three revisits familiar features with a mixture of assembly and C.

Implementing a feature twice reveals what the compiler takes over. Lay the two interrupt entries side by side. Circle what the processor pushes automatically and mark the registers saved explicitly by the entry code. By the time an ordinary function call becomes possible, an assembly routine has already prepared the environment the function expects.

## Key Pillars

- **The boot sector** holds just 512 bytes. Compare its load address with the origin used by the assembler to check where data references land.
- **Exception entries** direct the processor to a designated routine. Identify the exception number first, then work back to the instruction that triggered it.
- **Timer interrupts** provide periodic observation points in running code. The delay example in Part Three increments a counter once every thirty timer interrupts.
- **Keyboard input** begins with scan codes. Pressing and releasing a key can both generate data, which the handler must distinguish before displaying a character.

## Distinctive Value & Scope

These self-study notes preserve the author’s experiments with tools and conjectures, making them easy to retrace. SnailOS 0.00 demonstrates a kernel prototype. Treat the author’s guesses about early hardware history separately from behavior that the experiments let you observe.
