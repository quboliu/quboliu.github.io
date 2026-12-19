# **Java Concurrency in Practice**

## Invariants of Shared State

### The Two-Reference Counterexample
- Interleaved writes can pair one cached input with another request’s result
- Guard related fields with one lock or replace an **immutable snapshot** as a unit
- Defensively copy mutable arrays so callers cannot alter cached results

### Visibility and Atomicity
- With `volatile`, two increments can still read the same old value
- Trace `happens-before` relationships to verify that readers see initialization writes
- Prevent `this` from escaping construction to keep partially initialized objects private

### Sharing One Computation
- **Check then put** lets two concurrent misses duplicate work
- Register a `Future` with `putIfAbsent` so callers with the same key share one result
- Remove the matching entry after cancellation to allow a fresh attempt

## From Task Submission to Shutdown

### Execution Policy and Thread Ownership
- An `Executor` separates task definitions from scheduling policy
- Move expensive computation off the event thread and return UI updates to it

### Pool Capacity and Queues
- Size the worker pool around blocking time and resource limits
- Bound queued work and define a rejection policy for saturation

### Cooperative Cancellation
- `interrupt` requests cancellation and tasks respond at defined points
- Handle interrupted waits and release resources in `finally`
- Specify what happens to running and queued tasks during shutdown

## Liveness and Synchronization Protocols

### Cycles in Wait Dependencies
- Acquire account locks in a consistent order to prevent cyclic waits during transfers
- **Thread starvation deadlock** occurs when every worker awaits a child queued in the same pool
- A larger queue holds more tasks but frees no workers

### Condition Queues and Explicit Locks
- Recheck conditions under lock with `while` because another thread may consume the resource first
- `ReentrantLock` supports interruptible acquisition and an optional fairness policy
- `AQS` combines synchronization state and a wait queue for custom synchronizers

### Nonblocking Updates
- `CAS` installs a new value only if the current value matches expectations
- Reread and recompute after contention, accounting for the extra work of retries

## Testing Correctness and Throughput

### Bounded Buffer Experiments
- Pair producers with consumers and check for missing or duplicate data
- Check that consumers wait on an empty buffer and producers wait on a full one

### Limits to Scaling
- Estimate the speedup ceiling from serial work and then locate lock contention
- Hold JVM version and workload constant while varying thread count and measuring throughput
