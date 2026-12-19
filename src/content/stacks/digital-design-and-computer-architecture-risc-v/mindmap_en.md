# **Digital Design and Computer Architecture (RISC-V Edition)**

## From Voltages to Reliable State

### Digital Abstraction
- **Noise margins** separate guaranteed output levels from input recognition thresholds
- Derive Boolean expressions from truth tables and compare gate count and delay after simplification

### Combinational and Sequential Logic
- Combinational outputs depend on current inputs and flip-flops capture state at clock edges
- An `FSM` computes its next state from current state and inputs

### Two Bounds on Timing
- The slowest path must meet **setup time** before the next clock edge
- The fastest path must still respect **hold time** after the edge

## Designing a Datapath Around Instructions

### Building and Verifying Hardware
- Adders and logic form the `ALU` while multiplexers select operand sources
- Describe concurrent hardware in `SystemVerilog` or `VHDL`
- A testbench drives inputs and checks expected outputs cycle by cycle

### Architecturally Visible Effects
- `RISC-V` register fields select operands and the opcode guides control generation
- A branch selects the next instruction address from a comparison
- `lw` adds base and offset, reads a word and writes the destination register

## Three Implementations of One Load

### Single-Cycle and Multicycle Designs
- A **single-cycle** clock accommodates the longest path from fetch to writeback
- A **multicycle** design saves intermediate results to reuse hardware across steps

### Pipeline Throughput
- Fetch, decode, execute, memory and writeback can serve different instructions simultaneously
- Pipeline registers add latency while overlap improves steady-state completion rate

### Hazards and Correctness
- Forwarding supplies results early but an immediate load consumer may stall
- Flush wrong-path instructions after a redirect and compare committed register writes

## Memory Hierarchy and Peripherals

### Average Memory Access Time
- `AMAT` equals hit time plus miss rate times miss penalty
- A `1`-cycle hit and `2%` misses costing `100` extra cycles average `3` cycles

### Address Translation and Device Control
- The `TLB` caches page mappings to avoid repeated page table accesses
- **Memory-mapped I/O** exposes device registers to ordinary load and store instructions
