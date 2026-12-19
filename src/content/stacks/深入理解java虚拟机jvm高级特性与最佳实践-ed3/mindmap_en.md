# **Understanding the JVM: Advanced Features and Best Practices (3rd Ed.)**

## Reading a Memory Failure

### Runtime Data Areas
- The heap holds objects, the method area holds types, and each thread owns a stack
- Distinguish failed heap allocation from `StackOverflowError` by the reported failure

### Why Objects Survive
- Trace strong references from `GC Roots` to mark reachable objects
- **Logical leaks** arise when collections retain obsolete entries
- Trace retainers in a heap dump before deciding whether more space will help

### Where Collection Time Goes
- Generational collection exploits survival rates and may promote long-lived objects
- `G1` estimates reclaimable space and pause cost by region
- Concurrent marking moves work outside pauses and consumes processor time

## From Class File to Invocation

### Evidence in Bytecode
- `javac` lowers syntactic sugar and records method references in the constant pool
- Use `javap -v` to match invocation instructions with pool entries and descriptors

### Type Identity and Initialization
- A **binary name** and its defining class loader jointly identify a type
- Linking verifies bytecode and first active use can trigger initialization

### Dispatch and Stack Frames
- Overload resolution fixes the descriptor while the runtime receiver determines the override
- `invokevirtual` takes the receiver and arguments from the operand stack

## How Hot Code Changes

### Compilation Timing and Inlining
- `JIT` uses runtime profiles to compile hot code while `AOT` compiles ahead
- **Inlining** expands a callee at its call site and exposes further optimizations

### Escape Analysis and Evidence
- The compiler may remove locks on objects confined to one thread
- Align source, bytecode, and compilation logs to locate a vanished call
- Check collection counts with `jstat` and record VM versions and flags before comparing timings

## Observable Thread Behavior

### Visibility and Atomicity
- `happens-before` orders an unlock before subsequent acquisition of that lock
- `volatile` gives visibility while `i++` still admits competing read-modify-write sequences

### Costs of Thread Safety
- `synchronized` guards compound invariants and failed `CAS` operations can retry
- **Lock coarsening** merges adjacent critical sections to reduce repeated acquisitions
