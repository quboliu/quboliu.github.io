---
title: "Intel 80386 Programmer’s Reference Manual"
oneLiner: "Trace a memory access through address translation, privilege checks, and exception delivery on the Intel 80386."
prerequisites: "Familiarity with binary arithmetic, registers, stacks, and basic assembly instructions."
readingApproach: "Work through an address translation in Chapters 5 and 6, then check exception conditions in Chapters 9 and 17."
sourceDigest: "aad1cda4e408c3d3300403519d573e4f158715629623926d51eefc5bfa6a4414"
---

## Extended Abstract

An application supplies an address to a load instruction. The processor may have to consult segment information and two levels of paging structures before it can deliver the value. If the access fails, how does system software learn which step went wrong? Intel describes the facilities available to applications separately from the environment system software establishes. Following one access connects the two accounts.

In protected mode a segment selector identifies a descriptor table entry. The processor checks access against segment attributes and limits and adds the offset to the segment base to form a linear address. With paging enabled, upper bits of that address select entries in a page directory and a page table. Identical offsets within a segment can therefore reach different physical pages under different mappings.

An instruction entry lets readers identify an encoding by operand form, examine the operation, check affected flags, and consult exception lists for different modes. Consider a read that crosses a page boundary. The first page may be readable while the second is absent. The exception chapter explains how a handler obtains the linear address responsible for the page fault.

## Key Pillars

- **Descriptor caches** retain attributes obtained when loading segment registers. After changing a descriptor in memory, consider when the processor will reload it.
- **Page offsets** occupy the low twelve address bits for a 4,096-byte page. Translation replaces the page frame and preserves those bits.
- **Exception classes** distinguish faults, traps, and aborts. Check the saved return location before deciding whether an instruction can restart.
- **Virtual 8086 mode** lets system software run older programs under protected mode supervision while retaining control over certain sensitive operations.

## Distinctive Value & Scope

This 1986 English manual documents precise machine behavior on which early software depends. It describes how instructions interact with system state in detail and leaves program organization to implementers. Long mode and subsequent instruction extensions require documentation for later processors.
