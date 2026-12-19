---
title: "Software Debugging"
subtitle: "Volume 2: Debugging on Windows"
oneLiner: "Windows exception dispatch reveals how the operating system, compiler, and debugger shape the evidence available after a fault."
prerequisites: "Ability to read C or C++ and familiarity with processes, threads, call stacks, and processor exceptions."
readingApproach: "Read Chapters 9 through 12 together. Use a stack trace to revisit compiler support, debugging symbols, and WinDbg."
sourceDigest: "d5fa92aee334bfbb0e8d811c6569b5e983b77aa1eabe77b2944ca53651179905"
---

## Extended Abstract

A debugger reports an access violation. The developer chooses to continue and the program resumes. Sometimes the same exception signals that a process is about to terminate. Sometimes the application has yet to run its own handler. To distinguish those situations, the developer needs to know who has already had a chance to handle the exception.

Volume 2 starts with processes, threads, and system startup. Special calling mechanisms, compatibility shims, managed execution, and the Linux subsystem introduce the environments through which code may travel. Zhang Yinkui then follows user mode debugging through exception dispatch, error reporting, and event recording. The final two parts examine the compiler that produced the running code and the debugger interpreting its state.

A single stack trace connects these discussions. Start with how a function call preserves a return location. Examine the information the compiler provides for unwinding the stack. Finally, check whether the symbols loaded by the debugger match the module in memory. Each step explains part of the journey from a numeric address to a function name and source line.

## Key Pillars

- **Debug events** deliver changes in the target process to the debugger. The debugger must tell the system how execution should proceed after an event.
- **Exception dispatch** gives the debugger a first chance. If it passes the exception on and the application cannot handle it, the debugger gets a final chance.
- **Heap checks** can expose some writes beyond allocation boundaries earlier. The farther execution travels before detection, the harder it becomes to find the damaging instruction.
- **Symbol matching** ties addresses to a specific build. Identical source filenames can conceal differences in the layout of generated instructions.

## Distinctive Value & Scope

Following an exception through to a displayed stack trace shows how much the operating system and compiler contribute to the evidence. The focus is Windows. Volume 1 explains processor exceptions, while current tool interfaces and command options require separate verification.
