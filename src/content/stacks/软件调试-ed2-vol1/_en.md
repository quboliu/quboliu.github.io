---
title: "Software Debugging"
subtitle: "Volume 1: Hardware Foundations"
oneLiner: "A breakpoint leads down to processor exceptions and the evidence different hardware can preserve about a software failure."
prerequisites: "Basic assembly language, registers, memory addressing, and operating system interrupts."
readingApproach: "Pair Chapters 3 and 4. Diagram a breakpoint hit and resumption, then compare what stops on a graphics processor."
sourceDigest: "6b7ba4c65aae2ff9705b912a2afac8ef9a12e84f5a4da146685d35319870cd17"
---

## Book Abstract

Click beside a source line and the program stops there. The processor executes machine instructions. How does it know where to stop? Suppose a variable changes unexpectedly and nobody knows which line wrote to it. What assistance can the hardware give a debugger when the location of the offending instruction is still unknown?

Zhang Yinkui breaks these familiar operations down into events a processor can recognize. After introducing the debugging process, Volume 1 explores interrupts, exceptions, breakpoints, single stepping, and branch records on Intel and ARM processors. The graphics chapters introduce another question. When many threads execute the same program in parallel, which ones hit the breakpoint and whose execution state does the tool display?

Chapter 4 lends itself to a timeline from installing a software breakpoint to resuming the program. Record the original instruction at the target address, mark the exception raised by the breakpoint instruction, and follow how the original instruction eventually gets to run. Comparing this timeline with a hardware breakpoint reveals the respective costs of modifying code and reserving processor resources. The closing chapters return to software design and ask which call histories and data origins should survive an intermittent failure.

## Mental Models

- **Translate actions into events**: Express stopping, stepping and watching writes as processor conditions. When does the machine preserve state?
- **Separate state from history**: List what registers reveal now and which questions about earlier paths require branch recording.
- **Identify the execution unit**: Before reading GPU state, identify the instruction, active threads and execution resources they share.

## Core Theses

- **Software breakpoints require recovery**: After instruction replacement, resumption must allow the original instruction to run and restore a persistent breakpoint.
- **Watchpoints are scarce**: Hardware can signal a data access, but processors limit the number of addresses and supported access widths.
- **Branch histories have limits**: Finite storage can overwrite earlier transfers. A missing branch cannot rule out a path.
- **Provenance requires preparation**: A stack captures active calls. Finding who produced data on another thread requires a record of its origin.

## Chapter Guide

1. **Chapter 1 — Software Debugging Fundamentals**: Separates defects from observable errors and surveys the history and categories of debugging.
2. **Chapter 2 — CPU Fundamentals**: Builds an execution model from instructions, registers, segments and pages, then compares ARM.
3. **Chapter 3 — Interrupts and Exceptions**: Classifies events by origin and priority and compares exception entry on Intel and ARM.
4. **Chapter 4 — Breakpoints and Single Stepping**: Uses a real mode debugger to compare software breakpoints, hardware breakpoints and the trap flag.
5. **Chapter 5 — Branch Recording and Performance Monitoring**: Compares register and memory histories, illustrates path observation with CpuWhere and introduces performance counters.
6. **Chapter 6 — Machine Check Architecture**: Traces machine checks from Pentium to MCA and shows how software reads hardware error records.
7. **Chapter 7 — JTAG Debugging**: Explains the test interface and compares external debugging support on Intel and ARM processors.
8. **Chapter 8 — GPU Fundamentals**: Connects device identity, drivers and programming interfaces to the states a debugger can inspect.
9. **Chapter 9 — Nvidia GPUs and Debugging Facilities**: Relates CUDA, PTX and machine instructions to traps and breakpoints in Nsight and CUDA GDB.
10. **Chapter 10 — AMD GPUs and Debugging Facilities**: Uses GCN wavefronts to explain the scope of address watches, stepping and code breakpoints.
11. **Chapter 11 — Intel GPUs and Debugging Facilities**: Tracks work through command streams, ring buffers and execution units to examine exceptions and stepping.
12. **Chapter 12 — Mali GPUs and Debugging Facilities**: Compares Midgard and Bifrost and distinguishes information from the graphics debugger, Gator and Kbase.
13. **Chapter 13 — PowerVR GPUs and Debugging Facilities**: Connects Rogue and its microkernel to offline compilation, disassembly and breakpoint support in PVR-GDB.
14. **Chapter 14 — A Survey of GPUs**: Compares vendors and examines tensions between observation and control in parallel execution.
15. **Chapter 15 — An Overview of Debuggability**: Derives principles from hard-to-debug code and weighs visibility against performance and confidentiality.
16. **Chapter 16 — Implementing Debuggability**: Assigns responsibility for stack traces, data lineage, self checks and automated reporting.
