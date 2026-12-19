---
title: "Software Debugging"
subtitle: "Volume 1: Hardware Foundations"
oneLiner: "A breakpoint leads down to processor exceptions and the evidence different hardware can preserve about a software failure."
prerequisites: "Basic assembly language, registers, memory addressing, and operating system interrupts."
readingApproach: "Pair Chapters 3 and 4. Diagram a breakpoint hit and resumption, then compare what stops on a graphics processor."
sourceDigest: "b8a76ac0a59f689ba2a6095f35838fabd9384d0fb229781f0e4c3c1e210dddd5"
---

## Extended Abstract

Click beside a source line and the program stops there. The processor executes machine instructions. How does it know where to stop? Suppose a variable changes unexpectedly and nobody knows which line wrote to it. What assistance can the hardware give a debugger when the location of the offending instruction is still unknown?

Zhang Yinkui breaks these familiar operations down into events a processor can recognize. After introducing the debugging process, Volume 1 explores interrupts, exceptions, breakpoints, single stepping, and branch records on Intel and ARM processors. The graphics chapters introduce another question. When many threads execute the same program in parallel, which ones hit the breakpoint and whose execution state does the tool display?

Chapter 4 lends itself to a timeline from installing a software breakpoint to resuming the program. Record the original instruction at the target address, mark the exception raised by the breakpoint instruction, and follow how the original instruction eventually gets to run. Comparing this timeline with a hardware breakpoint reveals the respective costs of modifying code and reserving processor resources.

## Key Pillars

- **Exception context** captures execution state at a transfer of control. Interpreting the saved instruction address requires knowing when the exception occurs relative to instruction execution.
- **Data breakpoints** monitor accesses to selected locations. Hardware constrains the number of locations, their size, and their alignment.
- **Branch records** provide clues about the path to the current instruction. Finite recording capacity means earlier jumps may have disappeared.
- **Debuggability** starts during design. What an engineer can inspect after a failure depends on which state the system retained and how tools can retrieve it.

## Distinctive Value & Scope

Comparing facilities across processor families explains why the same debugger option carries different restrictions on another platform. Volume 2 follows exceptions into Windows debuggers. The manual for a particular chip remains the place to check register definitions.
