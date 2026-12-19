# **Distributed Systems Principles Illustrated**

## What a Sequence Diagram Can Establish

### Events and Failure Assumptions
- Mark send and receive separately, with the message in transit between them
- With unbounded delays, a timeout alone cannot establish a node crash

### Reasoning with Logical Clocks
- Local order and message edges generate the **happens-before** relation
- `a → b` implies `L(a) < L(b)`, but the converse need not hold

## What a Snapshot Must Preserve

### The Missing Assignment
- `A` records `x = 1` and `B` records `y = 2`, seemingly covering both nodes
- `B` has sent `x = 10` before its snapshot, but `A` has yet to receive it
- Restoring local variables alone silently loses the pending update

### Marking Channel Boundaries
- `Chandy-Lamport` uses markers to delimit snapshots on `FIFO` channels
- After saving local state, record arrivals on each channel until its marker arrives
- Local states and **in-flight messages** together describe the restorable global state

## Replica Progress and Agreement

### When a Client Switches Replicas
- A follower can still serve an older version after the leader commits
- **Monotonic reads** preserve the progress already observed by a client

### Proposals and Replicated Logs
- `Paxos` uses intersecting majorities to preserve an already chosen value
- A `Raft` leader replicates log entries and tracks each follower’s matching prefix

### Concurrent Access and Joint Commit
- **Isolation** constrains what concurrent transactions can observe of one another
- **Atomicity** requires all participants’ changes to take effect together or abort

## Writes during Partition Migration

### How Keys Shape Hotspots
- Range partitioning helps scans but increasing keys funnel writes into the last partition
- Hashing disperses neighboring keys, making range queries span multiple nodes

### Catch-Up and Routing Cutover
- Copy a full snapshot and replay writes received at the source during copying
- Even after catch-up, clients with stale routes may write to the source
- Insert a write on either side of cutover and identify its authorized recipient
