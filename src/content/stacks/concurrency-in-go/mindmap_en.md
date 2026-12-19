# **Concurrency in Go**

## Task Structure and State Ownership

### Communicating Sequential Processes
- `CSP` models sequential processes that coordinate at explicit communication points
- **Concurrency** permits interleaving while **parallelism** requires simultaneous execution resources

### Confining Shared State
- Confine a mutable object to one goroutine and let others send requests
- Use a `Mutex` around the whole update when several goroutines modify shared state

### Scheduling and Correctness
- Idle workers steal runnable goroutines from other queues
- Use synchronization to establish every ordering the program relies on

## Moving Data Between Stages

### Channels and Backpressure
- An unbuffered channel brings sender and receiver together
- **Bounded buffers** absorb bursts but sustained overproduction eventually blocks senders

### Fan-Out and Fan-In
- **Fan-out** divides a shared input among multiple workers
- **Fan-in** merges results and waits on a `WaitGroup` before closing the output
- Variable completion times require extra coordination to preserve input order

### Duplicating and Joining Streams
- A `tee` sends each value to both outputs, coupling their progress
- A `bridge` drains successive input channels into one output stream

## Propagating Cancellation from the Consumer

### Taking a Finite Prefix
- When consumers return early, an upstream send may wait forever
- Closing a shared `done` channel broadcasts cancellation to all listeners

### An Exit at Each Blocking Point
- Use `select` to make both sends and receives responsive to cancellation
- `orDone` combines input reads with cancellation checks
- A `context` propagates deadlines and cancellation to derived tasks

## Progress and Load at Scale

### Heartbeats and Failure Propagation
- Periodic heartbeats show activity while completion events demonstrate progress
- Return worker errors to the layer with enough context to choose recovery

### Tail Latency and Capacity
- Replicated requests spend spare capacity to reduce tail latency with the first reply
- **Rate limiting** bounds incoming work so retries leave capacity for other requests
