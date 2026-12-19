# **Distributed Systems in Depth**

## Assumptions Behind Distributed Work

### Partial Failure and Time
- Late messages, lost replies, and node crashes can all produce timeouts
- **Safety** rules out bad outcomes while progress can depend on restored communication

### Data Placement
- Partitioning distributes keys and replication keeps multiple copies of each key
- `Bigtable` partitions row ranges while `Dynamo` places replicas on a hash ring

### Client-Visible Order
- **Linearizability** respects the real-time order of completed writes and subsequent reads
- Transaction isolation constrains intermediate states visible to concurrent transactions

## Testing Agreement Against the Next Election

### Intersecting Majorities
- A `Paxos` proposer reuses the value of the highest-numbered accepted proposal reported by its quorum
- `Raft` voters compare last terms first and break ties by last index

### A Five-Server Counterexample
- Arrange servers in rows, indexes in columns, and terms in cells
- In term `4`, the old entry at index `3` dates from term `2`
- Even with three copies, a candidate ending in term `3` could still win

### How the Current Term Protects Its Prefix
- Append a term `4` entry on three servers and the older candidate loses all three votes
- **Indirect commitment** commits the earlier prefix with the current-term entry

## Two Guarantees for Distributed Transactions

### A Common Decision
- `2PC` gathers prepare votes and requires unanimous agreement to commit
- Prepared participants may hold locks while awaiting the decision

### Snapshots and Write Conflicts
- `Percolator` selects readable versions by transaction start timestamp
- Prewrite checks for write conflicts and locks the primary and secondary keys
- Once the primary commits, its record settles the outcome even if secondary keys remain locked

## Ordering Events Across Processes

### From Timestamps to Causality
- Physical clocks drift while a message send precedes its receipt
- **Vector clocks** track each process separately and incomparable vectors indicate concurrency

### Global Observation and Coordination
- A consistent snapshot accounts for messages sent but still in transit
- `ZooKeeper` gives clients an ordered sequence of updates for coordination
