---
title: "x86 Assembly Language: From Real Mode to Protected Mode"
oneLiner: "Trace how a kernel uses stacks and interrupts to switch tasks in software as the experiments move into protected mode."
prerequisites: "Familiarity with virtual machines, assembly tools, binary, and hexadecimal notation."
readingApproach: "Compare Chapters 17, 18, and 20. Record who saves registers and how each switch restores a stack."
sourceDigest: "018cd44913ebe23c851c1522bde2fa16538258c6d0d2d3722592639ca9fbd041"
---

## Extended Abstract

Two programs take turns writing characters to the screen. Where did the first one stop, and what allows it to resume at that point? The second edition pursues these questions through a software task switch in a flat memory model. Reading the final routine requires distinguishing values the processor saves automatically during a transfer of control from values the kernel must preserve explicitly.

Experiments in segmented addressing, boot sectors, disk reads, clock interrupts, and protected mode gradually establish an environment for user programs. Once the processor enters protected mode, a dedicated chapter separates operand size from effective address size. Different instruction prefixes can change the width of the data being moved and the width of the registers used to form an address independently.

Later chapters show a task handing over control voluntarily and then a clock interrupt cutting into a running program. After introducing paging, the authors simplify segmentation with a flat memory model and give software responsibility for switching tasks. Follow the saved stack pointers to the return address on the incoming stack to see how one shared routine resumes different computations.

## Key Pillars

- **Size selection** affects the interpretation of machine code. Check both the code segment defaults and the instruction prefixes when investigating unexpected disassembly.
- **Privilege transitions** let user programs request kernel services through designated entry points. The processor checks access conditions during the transfer.
- **Preemption** can occur at an instruction boundary where the interrupted program still has live values in registers, making preservation of that state essential.
- **Stack switching** changes the source of the values used to restore execution, allowing a common return sequence to resume another task.

## Distinctive Value & Scope

The preface explains the reduced coverage of hardware task switching. New experiments let readers inspect the work software takes over one instruction at a time. The main sequence ends in 32-bit protected mode, leaving long mode page tables and multiprocessor synchronization for further study.
