---
title: "Introduction to Computer Systems"
oneLiner: "Follow a call across source files to distinguish symbol resolution, relocation, and address translation at runtime."
prerequisites: "Experience compiling separate C files with GCC and familiarity with pointers and hexadecimal notation."
readingApproach: "Inspect a call before and after linking in Chapter 4, then trace an instruction fetch with the diagrams in Chapter 6."
sourceDigest: "34e0a9eed101cef554d5b1649d78fbf3bdadb5b34831d0d7e8004afe29c8c2a9"
---

## Extended Abstract

When the compiler processes a main program, a function in another source file may have no known address. Yet the compiler can already emit a machine instruction to call it. How will the processor eventually jump to the right place? The second edition separates the construction of an executable from its execution. A single call provides a way to cross that divide.

The first part moves from data representation and translation to linking. Symbol resolution matches a reference to a definition. Relocation fills in values that depend on the final arrangement of sections. The second part asks how the processor fetches the target instruction. If the virtual page containing the code is absent from memory, the operating system may have to establish a mapping before execution can continue.

Chapter 4 presents relocation record fields alongside two ways of calculating values. For a relative call, mark the bytes to be patched in the disassembly, locate the following instruction, and work backward to the target address. Applying the same calculation to a data item holding an absolute address produces the wrong answer. The distinction lies in how the reference is used.

## Key Pillars

- **Separate compilation** lets each module produce an object file independently. Unresolved references must carry enough information for the linker to finish the job.
- **Section merging** moves code and data into new positions in the output file. Offsets in the inputs acquire meaning in the context of that layout.
- **Dynamic linking** can postpone binding until loading or execution. Tracing a call requires knowing when its destination becomes fixed.
- **Address translation** finds a physical page using the current process’s mappings. A virtual address identifies a location within that process’s view of memory.

## Distinctive Value & Scope

Yuan Chunfeng and Yu Zihao connect tool output to hardware behavior through examples on a common platform. This helps locate problems between compilation and execution. Moving to another object format or instruction set requires checking its relocation types and calling conventions.
