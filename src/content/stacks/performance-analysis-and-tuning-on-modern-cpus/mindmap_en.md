# **Performance Analysis and Tuning on Modern CPUs**

## Can the Difference Be Measured?

### A Comparable Unit of Work
- Fix inputs, verify results, and normalize elapsed time per request or element
- Confirm a regression under production load and isolate suspect loops with microbenchmarks

### Timers and Noise
- Repeat runs to compare the proposed gain with normal timing variation
- Separate core and reference cycles to distinguish frequency shifts from code improvements

### Why Fewer Instructions May Not Help
- `IPC = retired instructions / core cycles` counts only instructions that retire
- Discarded instructions still consume resources on speculative paths
- If instructions fall by a fifth with unchanged time, investigate data stalls

## Accounting for Pipeline Slots

### Top-Down Classification
- **Retiring** covers committed work and **bad speculation** accounts for discarded work and recovery
- A starved **front end** delivers too few operations, while a stalled **back end** cannot accept them

### From Events to Instructions
- `PMU` counts give totals while samples locate instructions near event hotspots
- Use `LBR` to reconstruct recent branches and check compiler reports against assembly
- Check event definitions and availability when changing processor models

### Compute and Bandwidth Ceilings
- `Roofline` measures arithmetic intensity as operations per byte transferred
- Throughput is bounded by the lesser of peak compute and bandwidth times arithmetic intensity

## Matching Code Changes to Bottlenecks

### Instruction Supply and Layout
- Place hot blocks together and move rare error paths out of line
- Compare instruction cache misses and front-end stalls after rearranging code

### Data Stalls and Dependencies
- Contiguous access uses more of each cache line and transfers less unused data
- Independent accumulators can shorten loop-carried dependency chains
- Inspect generated vector instructions and check execution resource saturation

### Unpredictable Branches
- Table lookups or predication can reduce pipeline flushes from mispredictions
- **Branchless code** may evaluate both alternatives, trading extra work for fewer mispredictions

## Parallel Gains and Final Verification

### Speedup and Waiting
- Compute speedup as `T₁ / Tₙ` and divide by thread count for efficiency
- Compare work and waits across threads to separate imbalance from synchronization overhead

### Cache Coherence and Retesting
- **False sharing** makes threads updating separate fields contend for ownership of one cache line
- Separate frequently written fields and measure the change in coherence traffic
- Change one factor at a time and retime the original workload end to end
