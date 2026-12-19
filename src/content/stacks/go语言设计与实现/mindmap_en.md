# **Go Language Design and Implementation**

## From a Statement to Machine Instructions

### Minimal-Difference Experiments
- Change one branch at a time and compare intermediate code and call targets
- Record the toolchain version to separate language guarantees from implementation choices

### Responsibilities of Compiler Stages
- Lexing identifies tokens and parsing builds a syntax tree
- The compiler checks types, then rewrites and optimizes an **intermediate representation**
- Code generation translates optimized operations into target instructions

### Three Paths Through `select`
- A lone receive case can become an ordinary receive
- Adding `default` permits a single nonblocking receive attempt
- Multiple communications require coordinated readiness checks and wait registration

## How Layout Shapes Operation Costs

### Arrays, Slices, and Strings
- A slice describes an array region by pointer, length, and capacity
- When `append` outgrows capacity, it moves elements while older slices retain the original array
- A string allows byte indexing but forbids in-place byte updates

### Inside a Hash Lookup
- In this edition’s implementation the hash selects a starting bucket
- Filter by hash fragments, compare candidate keys, and follow overflow buckets

### Crossing Function Boundaries
- A **calling convention** locates arguments, results, and stack frames
- Interfaces dispatch by dynamic type and reflection inspects values at runtime

## When the Runtime Takes Over

### Channels and Scheduling
- Check waiters and buffer state before parking a blocked goroutine
- A successful match makes a waiter runnable until the scheduler selects it
- Timers and `context` cancellation give waiting code additional ways to exit

### Stack Frames and Unwinding
- `defer` runs cleanup actions in reverse registration order
- During `panic` unwinding a deferred function can call `recover` directly

### Costs After Allocation
- Goroutine stacks grow on demand and the allocator manages heap storage
- **Reachability** determines which heap objects a later collection may reclaim

## Runtime Mechanisms in Applications

### When Extensions Enter the Program
- `go generate` produces inspectable source before compilation
- `plugin` loads code and looks up exported symbols at runtime

### Tracing Standard Library Calls
- Trace field matching and reflective assignment through `JSON` decoding
- Follow an `HTTP` request into a database operation and check cancellation propagation
