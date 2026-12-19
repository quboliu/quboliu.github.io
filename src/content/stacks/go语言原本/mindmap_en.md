# **Go: Under the Hood**

## Where Compiler and Runtime Meet

### From Build to First Call
- Follow `go build` through compilation, linking, and startup in `Go 1.26`
- Locate register arguments and stack frames in `Plan 9` assembly

### Stack Checks at Function Entry
- The **stack guard** checks whether another frame fits
- The scheduler can use that check to request cooperative preemption
- A `panic` runs deferred calls as the stack unwinds

### Type Information and Value Layout
- Interfaces retain dynamic type information and aliases preserve type identity
- A `Swiss Table` filters by control bytes before comparing candidate keys

## Runnable Work, Waiting, and Wakeups

### Locality and Load Balancing
- Thread `M` needs processor `P` to run user code for goroutine `G`
- Local queues reduce contention and **work stealing** redistributes tasks to idle processors

### Paths Back from Blocking
- The network poller makes waiters runnable when descriptors become ready
- Buffer state and wait queues determine whether a channel pairs, buffers, or parks
- Once a `select` case wins, the runtime removes the other wait registrations

### Observing Scheduling and Synchronization
- Distinguish deadlock from a data race caused by unsynchronized conflicting accesses
- Compare runtime statistics and profiles to separate waiting from computation

## Movable Stacks and Concurrent Collection

### Growing Stacks and Relocating Pointers
- When a contiguous stack fills, copy active frames into a larger stack
- **Pointer maps** help the runtime locate and adjust references into the old stack

### From Escape to Allocation
- Escape analysis determines whether an object can safely remain on the stack
- Small allocations use size classes and draw from local caches first

### Correctness and Locality in Marking
- **Write barriers** track changing references that concurrent marking might miss
- `Green Tea` groups nearby objects for scanning to improve locality

## Work Beyond the Go Runtime

### Device Execution and Memory Ownership
- Graphics bindings may require calls to stay on one OS thread
- A `GPU` submission can return before completion, so confirm completion before reusing buffers

### Model Serving and Control Loops
- Batching groups inference requests and streaming delivers partial results early
- Trace backpressure and cancellation from slow consumers through `MCP` tool calls
