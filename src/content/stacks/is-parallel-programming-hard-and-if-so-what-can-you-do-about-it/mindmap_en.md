# **Is Parallel Programming Hard, And, If So, What Can You Do About It?**

## Scaling a Single Counter

### Hardware Cost of Shared Writes
- Multiple cores writing one **cache line** repeatedly transfer write ownership
- Atomic increments preserve updates while contention at the hotspot limits throughput

### Statistics and Hard Limits
- Per-CPU counters make updates cheap and require readers to gather every part
- Traffic statistics may tolerate estimates while the last admission must respect a hard limit
- Allocate local quotas so coordination concentrates on quota transfers

## Partitioning, Ownership, and Locks

### Work That Can Proceed Independently
- Partition shared structures by key and identify queries that still span partitions
- A **single writer** handles updates while other threads send requests and pay for queuing

### Critical Sections and Contention
- Short uncontended critical sections can cost less than elaborate lock avoidance
- Finer locks allow more concurrency and require consistent acquisition order across locks

### Read-Mostly Trade-offs
- A **sequence lock** lets readers detect overlapping writes and retry using sequence numbers
- Frequent writes can force repeated retries, so check reader progress requirements

## Object Removal and Memory Reclamation

### How Long References Remain Valid
- Mark unlinking, last use, and physical reclamation separately
- Reference counts track holders and **hazard pointers** publish objects currently in use

### Read-Copy Update
- An `RCU` updater redirects new readers to a replacement version
- A **grace period** waits out preexisting read-side sections that could hold old references
- Reclaim the old object once no other holders remain

## Checking Rare Interleavings and Practical Gains

### Visibility Across Processors
- Use small litmus tests to enumerate outcomes processors might observe
- Recheck language and hardware ordering guarantees before porting kernel examples

### When Observation Changes Timing
- Tracing changes timing, so assert count bounds and object lifetime rules
- **Model checking** explores small state spaces for interleavings that stress tests miss

### When Parallelism Pays
- Vary core counts and read-write ratios to find where throughput stops growing
- Compare the implementation effort of parallel APIs on a Mandelbrot computation
