---
title: "Software Debugging"
subtitle: "Volume 2: Debugging on Windows"
oneLiner: "Windows exception dispatch reveals how the operating system, compiler, and debugger shape the evidence available after a fault."
prerequisites: "Ability to read C or C++ and familiarity with processes, threads, call stacks, and processor exceptions."
readingApproach: "Read Chapters 9 through 12 together. Use a stack trace to revisit compiler support, debugging symbols, and WinDbg."
sourceDigest: "10fc347066f7bccbfb893e3735fbf10ba49add22f517b64046e3bbda7b18801a"
---

## Book Abstract

A debugger reports an access violation. The developer chooses to continue and the program resumes. Sometimes the same exception signals that a process is about to terminate. Sometimes the application has yet to run its own handler. To distinguish those situations, the developer needs to know who has already had a chance to handle the exception.

Volume 2 starts with processes, threads, and system startup. Special calling mechanisms, compatibility shims, managed execution, and the Linux subsystem introduce the environments through which code may travel. Zhang Yinkui then follows user mode debugging through exception dispatch, error reporting, and event recording. The final two parts examine the compiler that produced the running code and the debugger interpreting its state.

A single stack trace connects these discussions. Start with how a function call preserves a return location. Examine the information the compiler provides for unwinding the stack. Finally, check whether the symbols loaded by the debugger match the module in memory. Each step explains part of the journey from a numeric address to a function name and source line. The volume also covers earlier Windows releases. Check the system generation and target architecture before interpreting structures or handler registration.

## Mental Models

- **Order exception recipients**: Place the debugger, application handlers and system defaults on a timeline. Who can resume execution at each point?
- **Give addresses a context**: Select a process and thread, then a register context and frame before interpreting an address.
- **Trace a build backward**: Match compiler options, modules, symbols and source revisions to verify the mappings a debugger displays.

## Core Theses

- **First chance leaves options open**: Application handlers may still run after the initial debugger notification. That event alone cannot predict termination.
- **Exception context anchors a trace**: A thread may already be reporting a fault. Its saved registers let unwinding start at the faulting instruction.
- **Heap damage can surface late**: An overrun may surface at deallocation. Page heap can expose some writes immediately through guard pages.
- **Symbols belong to a build**: Relinking can move functions. Matching filenames alone cannot establish reliable source locations.

## Chapter Guide

1. **Chapter 1 — A Brief History of Windows**: Traces DOS and NT lineages to establish version context for later debugging mechanisms.
2. **Chapter 2 — Processes and Threads**: Maps process resources and thread state to EPROCESS, PEB, ETHREAD and TEB before examining WoW.
3. **Chapter 3 — Architecture and System Components**: Locates system service calls among the kernel, HAL, NTDLL and environment subsystems.
4. **Chapter 4 — Startup**: Follows BootMgr, WinLoad and kernel initialization into session creation and login.
5. **Chapter 5 — Special Procedure Calls**: Compares asynchronous, deferred, local and remote calls and the constraints of interrupt request levels.
6. **Chapter 6 — Shims**: Follows compatibility databases and shim engines as they adjust behavior for selected programs.
7. **Chapter 7 — The Managed World**: Connects classes and method tables to the helper thread, CLR 4 debugging model and SOS.
8. **Chapter 8 — The Linux Subsystem**: Traces Drawbridge into NT and separates the subsystem modules, server and launcher.
9. **Chapter 9 — The User Mode Debugging Model**: Compares debug message collection and delivery before and after the Windows XP transition.
10. **Chapter 10 — The User Mode Debugging Process**: Contrasts launch and attachment through event handling, interruption and session termination.
11. **Chapter 11 — Interrupt and Exception Management**: Follows the interrupt descriptor table into dispatch and distinguishes structured and vectored handlers.
12. **Chapter 12 — Unhandled Exceptions and JIT Debugging**: Examines default handlers, top-level filters, just-in-time debugging and user dumps after an unhandled exception.
13. **Chapter 13 — Hard Errors and Blue Screens**: Distinguishes hard error prompts from bug checks and examines system dump contents.
14. **Chapter 14 — Error Reporting**: Follows Windows Error Reporting through submission and response and examines enterprise reporting.
15. **Chapter 15 — Logging**: Compares the event log framework and Common Log File System in architecture, writing and retrieval.
16. **Chapter 16 — Event Tracing**: Connects ETW providers, session controllers and consumers from event generation to decoding.
17. **Chapter 17 — WHEA**: Organizes Windows hardware error reporting by source, processing and persistence.
18. **Chapter 18 — The Kernel Debugging Engine**: Follows initialization into the kernel protocol and compares remote connections with local debugging.
19. **Chapter 19 — Verification Mechanisms**: Compares how Driver Verifier and Application Verifier reveal invalid operations during execution.
20. **Chapter 20 — Compilation and Compile-Time Checks**: Examines compiler diagnostics and how source annotations express parameter constraints during a build.
21. **Chapter 21 — Runtime Libraries and Runtime Checks**: Follows runtime library linkage, startup and cleanup into check failure reporting.
22. **Chapter 22 — The Stack and Function Calls**: Relates CALL, RET, calling conventions and frame pointer omission to stack layout and unwinding.
23. **Chapter 23 — Heaps and Heap Checks**: Tracks allocation and release through low fragmentation heaps, page heap and runtime leak reports.
24. **Chapter 24 — Compiling Exception Handling Code**: Uses the x86 registration chain to explain compiler support for handlers and filters.
25. **Chapter 25 — Debug Symbols**: Traces decorated names and debug information from object files into images and PDBs.
26. **Chapter 26 — An Overview of Debuggers**: Derives debugger categories from early tools and compares in-process, external and kernel models.
27. **Chapter 27 — VsDebug**: Explores breakpoints, thread control, symbol loading and Edit and Continue in Visual Studio.
28. **Chapter 28 — Debugging Extensions for VS Code**: Uses Python to connect extension packages, debug adapters and the underlying debugger.
29. **Chapter 29 — WinDBG and Its Implementation**: Links engine architecture, targets and sessions to built-in and extension command handling.
30. **Chapter 30 — Using WinDBG in Detail**: Builds from session setup, context and symbols to execution control, stack inspection and memory analysis.
