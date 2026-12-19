---
title: "Digital Design and Computer Architecture"
oneLiner: "Build a RISC-V processor from gates and compare the timing costs of three implementations."
prerequisites: "Familiarity with binary numbers, simple programs, and circuit diagrams."
readingApproach: "Trace a load through the single-cycle, multicycle, and pipelined diagrams and mark when each value arrives."
sourceDigest: "472d04b365054731ff7fc3ce3619ad5e53e484be3eb296994a6704d8cd3d70f2"
---

## Extended Abstract

A load asks a processor to put a word from memory into a register. The instruction specifies how to calculate the address and where to write the result. How many adders should the designer provide? When must memory deliver the word? Harris and Harris use these choices to connect digital circuit design with computer architecture.

Truth tables describe combinational functions. Registers introduce state that survives a clock edge. Adders, multiplexers, and a register file gradually become a datapath, with a controller directing traffic according to fields in the instruction. Once a complete instruction can traverse the machine in a single cycle, readers can see why the longest path slows down other instructions. Dividing the work into cycles and overlapping successive instructions address different parts of that problem.

The authors frequently show SystemVerilog and VHDL descriptions of the same module side by side. Follow one alongside the circuit diagram and vary inputs and clock edges in a testbench to see when assignments take effect. This habit pays off in the pipeline, where several cycles may separate the production of a result from the moment another instruction can read it from the register file.

## Key Pillars

- **Combinational logic** maps inputs to outputs. Propagation delays through actual gates determine when those outputs settle.
- **State machines** summarize relevant past events in a current state, letting a finite set of components carry out a sequence of operations.
- **Instruction encoding** gives the controller fixed locations for several fields. An immediate generator assembles other bits according to the instruction format.
- **Data hazards** arise when a consumer requests a value too early. Forwarding shortens the wait, although some dependencies still require a stall.

## Distinctive Value & Scope

Tracing one instruction cycle by cycle through three processors separates the behavior software relies on from internal design choices. The teaching cores implement a selected instruction subset. A complete commercial design would also require the privileged architecture specification and verification of many additional exceptional cases.
