# **Learn Concurrent Programming with Go**

## Who Has to Wait for Whom

### Dependencies Between Tasks
- **Concurrency** organizes overlapping tasks while parallel execution also needs computing resources
- Draw the condition each waiter needs and the goroutine that can change it

### Two Timelines for Matrix Computation
- A `WaitGroup` reaching zero releases the main goroutine waiting for all results
- A **barrier** holds early finishers until the other participants arrive
- Workers reading one another’s results next round must rendezvous each round

## Building Synchronization from Shared State

### Scope of Mutual Exclusion
- Locking reads and writes separately can lose updates, so protect the whole read-modify-write sequence
- `RWMutex` admits concurrent readers and gives writers exclusive access

### From Conditions to Semaphores
- `Cond.Wait` releases the lock to wait and reacquires it before returning
- Recheck the condition in a `for` loop because another waiter may have taken the resource
- A **semaphore** counts available permits to bound concurrent entry

### How Locks Handle Waiting
- Contend for lock state with `CAS`, spending CPU time while spinning
- A `futex` lets contenders sleep, trading wakeup overhead for available CPU time

## Coordinating Through Messages

### From Handoff to Buffering
- Unbuffered channels require a rendezvous and coordinated wakeups in a manual implementation
- A **bounded queue** absorbs bursts until sustained slow consumption stalls senders

### Selection and Shutdown
- `select` chooses among ready operations and a `nil` channel disables its case
- Let senders observe a quit signal when consumers leave early

### Pipelines and Distribution
- **Fan-out** distributes tasks among workers and fan-in merges their results
- Broadcast notifies every subscriber while pool members divide the work

## Progress and Parallel Speedup

### Detecting Circular Waits
- Draw ownership and request edges for account locks in a transfer
- Add blocked channel operations to the graph and locate their possible partners

### Task Granularity
- Compare waiting under data partitioning, fork/join, and staged processing
- Shrink tasks until scheduling and merging costs consume the parallel speedup
