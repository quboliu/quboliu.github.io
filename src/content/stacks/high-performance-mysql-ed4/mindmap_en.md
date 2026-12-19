# **High Performance MySQL (4th Ed.)**

## From Checkout Delay to Database Work

### Shopper Experience and Service Objectives
- A **service objective** specifies the share of checkouts that should meet a deadline
- Check tail latency and timeout rates even when the mean holds steady

### Which Statements Consume Time
- `Performance Schema` summarizes statement activity and wait events
- Compare frequency, per-call latency, and cumulative time by statement digest
- Correlate slow checkout periods with lock waits and storage activity

## Reducing Work per Query

### Transactions and Visibility
- Separate server execution plans from storage engine row access
- `InnoDB` uses `MVCC` for consistent reads and locks to coordinate conflicting writes

### Column Width and Index Layout
- A wide **primary key** consumes space in secondary entries and reduces entries per page
- Choose leading composite columns around filters and sort order
- A **covering index** avoids row lookups at the cost of additional write maintenance

### Rows Examined and Returned
- Quantify how many rows a query examines to return a handful
- Inspect access paths with `EXPLAIN` and remeasure elapsed time after rewriting

## From One Server to Horizontal Scale

### Memory and Storage Throughput
- Budget memory for the buffer pool and concurrent connection overhead
- Match dirty page flushing to sustained storage throughput

### Matching Scale to the Bottleneck
- **Read pools** increase capacity but asynchronous replicas can serve stale reads after writes
- Queues smooth bursts while persistent backlogs call for more processing capacity
- Sharding spreads writes and complicates cross-shard queries and data movement

## Restoring Service After Failure

### Replication and Failover
- Measure log delivery and application separately to assess replica lag
- Check applied transactions before promotion to estimate potential data loss

### Accidental Deletion and Point-in-Time Recovery
- Replication propagates mistaken deletes, so recovery starts with a usable backup
- Replay continuous `binlog` history up to the deletion and time the restore
- `RPO` bounds the acceptable data loss window and `RTO` bounds recovery time

### Hosting and Verifiable Responsibilities
- Assign backup, upgrade, and failover duties between the provider and team
- Retain evidence from recovery drills and control checks for later review
