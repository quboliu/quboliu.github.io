# **Rust Atomics and Locks**

## What Atomic Operations Guarantee

### Modification Order per Location
- `fetch_add` combines reading, addition and writing into one atomic update
- `Relaxed` suits independent progress counters whose readings may come from different instants
- `compare_exchange` replaces a value only when it matches the expectation

### From a Ready Flag to Published Data
- The writer initializes data before storing the ready flag with `Release`
- An `Acquire` load that reads the released value makes earlier writes visible to the reader
- `SeqCst` adds a single total order over sequentially consistent operations

## Using Types to Constrain Shared Access

### Threads and Interior Mutability
- `Send` permits transfer across threads and `Sync` permits sharing references across threads
- `UnsafeCell` permits interior mutation while the wrapper must enforce exclusive writes

### Spin Lock and Guard
- A successful atomic swap acquires access to the previous holder’s writes
- A **lock guard** limits borrows of protected data to the time the lock is held
- `Drop` unlocks with release ordering even on an early return

### One-Shot Channel
- Consuming each endpoint limits it to one successful operation
- Publish readiness after writing and drop any unread value if the receiver disappears

### Two Lifetimes in Reference Counting
- The last strong `Arc` reference drops the contained value
- Remaining `Weak` references keep the allocation containing the counts alive

## Waiting Under Contention

### From Processor to Operating System
- **False sharing** makes writes to independent variables contend for one cache line
- Brief contention may justify spinning, while longer waits can sleep via `futex`
- Instructions explain machine costs and the memory model governs portable correctness

### A Three-State Mutex
- `0` means unlocked, `1` locked, and `2` locked with possible waiters
- On unlock, inspect the old state and wake only if waiters might exist
- **Address-based waiting** rechecks the expected value before sleep to avoid missing an unlock

### Conditions and Reader-Writer Coordination
- A condition variable counter detects notifications between releasing the mutex and sleeping
- Recheck the predicate under the lock because another thread may have consumed the resource
- Reader-writer locks track shared readers and exclusive writers to direct wakeups
