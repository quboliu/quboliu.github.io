# **C++ Concurrency in Action (2nd Ed.)**

## Thread and Task Lifetimes

### Starting and Transferring Ownership
- `std::thread` stores arguments by value unless wrapped with tools like `std::ref`
- Moving a thread object transfers responsibility for joining or detaching it
- Use `RAII` to call `join` even during exception unwinding

### One-Shot Results and Deadlines
- A `promise` delivers a value or exception through a `future`
- Reuse an absolute deadline so repeated waits cannot extend the timeout

## Atomicity at the Interface

### A Race at the Top of a Stack
- Another thread can take the last element immediately after `empty` returns
- A **compound operation** pops and delivers a value or reports an empty stack

### Lock Coverage
- Protect fields tied by an invariant within one critical section
- Acquire multiple locks in a consistent order to break circular wait
- Separate head and tail locks allow some pushes and pops to overlap

### Predicates and Notifications
- A `condition_variable` wait releases the mutex and reacquires it before returning
- Retest the predicate because another consumer may have taken the data

## Memory Ordering and Lock-Free Structures

### Synchronizing Publication
- `relaxed` preserves atomic access but cannot publish unrelated fields by itself
- When an `acquire` load reads from a `release` store, earlier writes become visible

### Compare-and-Exchange and Progress
- After failed `CAS`, recompute the candidate from the newly observed stack head
- **Lock freedom** guarantees collective progress while an individual thread may starve

### Unlinking and Reclamation
- Readers may retain a node address after it leaves the list
- **Hazard pointers** mark nodes in use so reclamation can wait

## Where Parallel Speedup Goes

### Task Granularity and Work Stealing
- Smaller tasks improve balance while adding queue and scheduling overhead
- Idle workers steal tasks from queues owned by busy peers

### Cache Layout and Execution Policies
- **False sharing** makes independent counters compete for one cache line
- `std::execution::par` permits parallelism and a sequential baseline reveals actual speedup

### Testing Interleavings
- Force a switch between checking and reading to reproduce the race
- Vary thread count and input size to separate contention from imbalance
