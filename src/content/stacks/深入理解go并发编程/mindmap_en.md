# **Go Concurrency in Depth**

## Which Orders Matter for Correctness

### Scheduling and Parallelism
- The scheduler decides when a new `goroutine` first runs
- By **Amdahl’s law**, a serial fraction `s` caps speedup at `1/s`

### Tracing Reads Back to Writes
- Combine program order and synchronization to derive `happens-before`
- `CAS` updates one value atomically while multi-field invariants need coordinated protection

### Protecting Shared State
- Copying a used `Mutex` can leave independent locks guarding the same data
- A waiting writer can make recursive `RWMutex` read locking deadlock
- Sharding maps by key gives independent groups separate locks

## Who Can Release a Waiter

### Registration and Rendezvous
- Call `WaitGroup.Add` before launching the first tasks to prevent an early return at zero
- Each task balances its registration with `Done` on exit
- A **cyclic barrier** waits for all participants in each round

### Condition Variables and Ownership
- `Cond.Wait` releases the lock to sleep and reacquires it before returning
- Another waiter may claim the resource, so recheck the predicate in a `for` loop

### Channels and Cancellation
- Unbuffered channels require a rendezvous and full buffers block senders
- A `select` on `ctx.Done()` gives blocked work an exit path
- `errgroup.WithContext` cancels the derived context on the first task error

## How Long Reuse Lasts

### Initialization and Overlapping Requests
- `sync.Once` executes once per instance and recursive entry deadlocks
- `singleflight` shares overlapping calls by key and allows later recomputation

### Scratch Objects and Capacity
- `sync.Pool` can drop objects at any time, so callers need a fallback
- A **weighted semaphore** charges by task cost and requires matching releases

## From a Narrow Bridge to Multiple Nodes

### Capacity and Rate
- Bridge capacity bounds occupancy while admission control limits arrivals per second
- A token bucket saves credit for bursts while a leaky bucket smooths departures

### Progress and Coordination Scope
- A common utensil order breaks circular wait among dining philosophers
- Cross-process elections use `etcd` leases to bound leadership tenure
