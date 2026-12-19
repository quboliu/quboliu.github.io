# **Latency: Reduce Delay in Software Systems**

## Measuring the User’s Wait

### Submission, Feedback, and Completion
- Record submission, first feedback, and final completion separately
- **Batching** amortizes fixed costs while early requests wait for the batch to fill

### Dependencies Determine Total Time
- Add serial durations and take the maximum across simultaneously started required branches
- Separate time waiting in a queue from time receiving service

### Fan-Out Amplifies the Tail
- Each independent node meets the deadline with probability `0.99` when its timeout rate is `1%`
- Waiting for all 100 gives a timeout probability of `1 − 0.99^100 ≈ 63.4%`

## How Far Data Travels

### Colocation and Replication
- Embedding a database removes a network trip and changes how processes share data
- Place replicas near readers and account for synchronous replication in write latency
- Asynchronous replication can shorten write waits while exposing stale reads

### Partitioning and Routing
- Use horizontal `SQLite` partitions to distinguish logical key ranges from physical placement
- Measure queues on hot partitions to assess load skew

### Cache Trade-offs
- `Moka` hit rates depend on access patterns, capacity, and eviction policy
- **Expiry** limits reuse time while updates raise separate coherence questions

## Shortening Actual Execution

### Eliminating Work
- Break down encoding, allocation, and system call costs to find removable work
- Remeasure changes against the same inputs with `Criterion`

### Waiting Between Threads
- An `SPSC` queue assigns one cursor to the producer and one to the consumer
- Store the item before publishing its position for the consumer to observe
- Concurrency overlaps independent work while transaction conflicts and retries erode gains

## The Cost of Earlier Feedback

### Asynchronous Work and Backlogs
- Asynchronous `I/O` overlaps waiting with other work while background queues defer execution
- Apply **backpressure** to bound backlog and track errors after acknowledgment

### Prefetching and Optimistic Updates
- Correct prefetches save foreground time while wrong guesses waste bandwidth and cache space
- Count rollback and correction costs when an optimistic update fails to commit
