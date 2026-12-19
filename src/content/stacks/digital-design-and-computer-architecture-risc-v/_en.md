---
title: "Digital Design and Computer Architecture"
oneLiner: "Build a RISC-V processor from gates and compare the timing costs of three implementations."
prerequisites: "Familiarity with binary numbers, simple programs, and circuit diagrams."
readingApproach: "Trace a load through the single-cycle, multicycle, and pipelined diagrams and mark when each value arrives."
sourceDigest: "e7f087ec38db50804e907a271498147e40acb2a48cbeaff9715ec9cab1781614"
---

## Book Abstract

When should the result of an addition appear? A programmer wants to know which register receives which value. A circuit designer must also know how many stages of logic the inputs traverse and whether the result will settle before the next clock edge. Starting with voltage levels, the Harrises teach readers to move between these descriptions until they can build a processor that executes instructions.

Combinational logic determines outputs for a given set of inputs. Sequential logic retains the consequences of earlier choices in registers. Readers express both kinds of circuit in hardware description languages and connect adders, multiplexers, and memory arrays into a datapath. At the instruction set boundary, a single RISC-V program supplies a common test for single-cycle, multicycle, and pipelined implementations.

The final chapters connect the processor to a memory hierarchy and to peripherals. The small designs make it possible to inspect every control signal cycle by cycle. Predicting the performance of a finished chip also requires process-specific timing, realistic memory delays, and a representative workload. Recording register writes at each clock edge also allows a direct comparison of results across implementations.

## Mental Models

- **Locate state boundaries**: Circle the values saved at a clock edge and follow combinational paths to derive the next inputs.
- **Test against the ISA**: Start from known register values and check each writeback and memory update against instruction semantics.
- **Budget path delays**: Walk from one register to the next to identify the path limiting clock frequency.

## Core Theses

- **Digital abstraction needs noise margins**: Separation between guaranteed outputs and input thresholds absorbs small disturbances.
- **Timing has two bounds**: Long paths can violate setup time and short paths can violate hold time.
- **Pipelining targets throughput**: Overlap improves completion rate while pipeline registers and hazards add costs.
- **Miss penalties matter**: Even infrequent misses can dominate average access time when lower levels respond slowly.

## Chapter Guide

1. **Chapter 1 — From Zero to One**: Connect number systems and gates to transistor circuits through voltage ranges.
2. **Chapter 2 — Combinational Logic Design**: Derive Boolean expressions from truth tables, simplify circuits, and check propagation delay.
3. **Chapter 3 — Sequential Logic Design**: Build finite state machines from diagrams using flip-flops and verify timing.
4. **Chapter 4 — Hardware Description Languages**: Describe concurrent hardware in SystemVerilog and VHDL and check outputs with testbenches.
5. **Chapter 5 — Digital Building Blocks**: Compare adder designs, assemble an ALU, and examine memory arrays.
6. **Chapter 6 — Architecture**: Translate loops and calls into RISC-V assembly and machine encodings.
7. **Chapter 7 — Microarchitecture**: Design control and datapaths for three processor organizations and resolve pipeline hazards.
8. **Chapter 8 — Memory Systems**: Calculate cache costs and follow translation through the TLB and page table.
9. **Chapter 9 — Embedded I/O Systems**: Control peripherals through memory-mapped registers and examine microcontroller communication.
