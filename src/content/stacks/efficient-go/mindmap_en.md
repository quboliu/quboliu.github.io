# **Efficient Go**

## Defining Work Worth Optimizing

### Performance Budgets and Stopping Rules
- Fix file size and value distribution before budgeting runtime and peak memory
- **Stop optimizing** once representative inputs meet all agreed budgets

### Choosing the Scale of Change
- Inspect scaling behavior before deciding whether to change algorithms
- Caching trades resident memory for saved computation according to hit frequency

## Turning Runtime Mechanics into Testable Hypotheses

### Processors and Data Movement
- Trace one conversion through copying, allocation and cache traffic
- Inspect compiler output to see which operations remain inside the loop

### Allocation Pressure and Memory Use
- **Total allocation** measures bytes requested and **live memory** measures bytes retained
- Short-lived objects can burden `GC` even when the live heap is small
- Runtime page retention and system mappings also affect resident memory

## Locating Costs at Different Scales

### Benchmark Boundaries
- **Microbenchmarks** isolate parsing while system benchmarks include reads and scheduling
- Repeat measurements of `ns/op` and `B/op` with stable inputs and machine conditions
- Halving parsing time saves `5%` overall if parsing accounts for `10%` of serial runtime

### Choosing the Next Step from Profiles
- CPU samples in `pprof` locate active computation while waits need separate evidence
- Compare `alloc_space` with `inuse_space` to separate allocation churn from retention
- Goroutine stacks reveal where tasks pause in calls or synchronization

## Successive Experiments in File Summation

### Whole-File Reads and Parsing
- Reading the whole file simplifies partitioning but keeps all input resident
- Parse bytes directly and remeasure allocation after removing temporary strings

### Streaming and Buffer Reuse
- Incremental sums need a buffer, an incomplete line and partial totals
- Before reusing a buffer, verify that previous consumers released it
- Check results with long lines and a missing final newline

### Net Gains from Parallel Shards
- Partition at line boundaries to count every integer exactly once
- Include dispatch and reduction costs when comparing against sequential execution
- Increase worker count gradually and track elapsed time against the memory budget
