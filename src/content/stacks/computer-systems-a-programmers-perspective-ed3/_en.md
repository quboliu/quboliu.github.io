---
title: "Computer Systems: A Programmer’s Perspective"
oneLiner: "Follow a C program from source to process to see how the machine shapes its results and running time."
prerequisites: "Ability to compile C programs with pointers, arrays, and function calls from a shell."
readingApproach: "Trace the build of hello, then compare disassembly and cache measurements for two matrix traversal orders."
sourceDigest: "ccc64134bfbba45dc17aa88dc56c6f90538765cf80648a26d74e71d28028986d"
---

## Extended Abstract

Type a program name at a terminal and a greeting appears. How much of what just happened did those few lines of C specify? How many times did the machine move the bytes between the keyboard, storage, memory, and display? Bryant and O’Hallaron follow hello through the system to connect observations a programmer can make with events inside the machine.

The first pass starts with bytes in a source file. A compiler turns operations into instructions, a linker finds definitions for external references, and a processor fetches instructions and data through a memory hierarchy. Once readers can interpret the machine code for a function, the authors widen the view to a running process. Exceptions let the operating system regain control. Virtual memory isolates programs. File descriptors extend familiar read and write operations to network connections.

Matrix multiplication offers a chance to work backward from a surprising measurement. Interchanging loops can leave the number of multiplications and additions unchanged while substantially changing execution time. Mark the elements touched by each iteration of the inner loop. How many elements in each cache block will the processor use before another block displaces it?

## Key Pillars

- **Bit patterns** can change their relative order when interpreted as unsigned integers instead of two’s complement values. Check the conversions before predicting a comparison.
- **Calling conventions** assign locations to arguments and return values and identify the registers whose values must survive a call.
- **Locality** lets several accesses to neighboring elements share the cost of fetching a whole block from a slower level of memory.
- **Concurrent service** lets a server handle other requests while one connection waits for input. It also requires a precise account of which execution flows share each variable.

## Distinctive Value & Scope

Readers can take their own code and investigate whether a surprise follows from language rules, compiler decisions, or the execution environment. The assembly and system calls reflect particular platforms. Moving the analysis to another processor requires checking its calling convention and instruction semantics.
