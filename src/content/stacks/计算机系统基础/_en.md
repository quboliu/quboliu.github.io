---
title: "Introduction to Computer Systems"
oneLiner: "Compare C source, disassembly, and processor datapaths to explain program results and execution time."
prerequisites: "Ability to write C functions using arrays and pointers and perform basic binary arithmetic."
readingApproach: "Sketch the stack during a call, then estimate loop counts for the two byte addition routines in Chapter 3."
sourceDigest: "ea02631c78be5f2e5e43f0e9111cd5f139ba563f0798339270cde31f45f8ec20"
---

## Extended Abstract

Two loops add bytes. One processes a single byte per iteration and the other handles sixteen at a time. The addition operator in a high-level language gives little indication of how much work the processor performs. Yuan Chunfeng connects program translation to execution so readers can look for the answer in the instructions a compiler generates.

To interpret an addition, first establish the operand width, whether the bits represent integers or floating-point numbers, and what happens when a result exceeds the available range. Expressions and procedure calls then expand into register operations and memory accesses. A linker combines separately compiled modules. The processor datapath turns instructions on a page into a sequence of reads and writes with dependencies between them.

Chapter 3 prints the disassembly of a loop that uses vector instructions. Register width and the initial loop count let readers calculate how many bytes the routine processes and compare that prediction with the reported timings. The text also calls attention to alignment requirements on load instructions. Changing an instruction may require changing a previously adequate data layout.

## Key Pillars

- **Number representation** limits the information a fixed number of bits can retain. Rounding intermediate floating-point results can affect the final answer.
- **Procedure calls** leave a return address and saved state for the return path. A stack keeps separate invocations distinct during nested calls.
- **Pipelining** puts several instructions in different stages of execution. An immediate need for the preceding result limits how much those stages can overlap.
- **Input and output** take a request from user code through a driver to a device controller. The device can signal completion with an interrupt.

## Distinctive Value & Scope

This first edition helps readers who already know how to program understand what their machine executes. Many examples use a 32-bit platform. The measured speedup for vector addition depends on the machine and data, so it offers little basis for predicting a speedup in another application.
