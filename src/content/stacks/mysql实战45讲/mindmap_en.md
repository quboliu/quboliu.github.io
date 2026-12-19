# **MySQL in Practice: 45 Lessons**

## Why a One-Row Query Can Be Slow

### Can the Statement Start?
- A long transaction holding a metadata lock can stall a schema change
- Pending `DDL` can block subsequent queries requesting metadata read locks

### Work After Locating a Row
- An **old snapshot** can require many steps through the `undo` chain
- Compare the same key in fresh and old transactions to isolate reconstruction cost

### Why the Optimizer Misjudges
- Sampling errors can lead the optimizer to underestimate scanned rows
- An implicit conversion on the indexed column can prevent ordered lookup
- Inspect the chosen index and estimated rows with `EXPLAIN`

## Mapping Work onto Index Trees

### Clustered Lookups and Covering Reads
- A secondary lookup yields a primary key for fetching the clustered record
- A **covering index** often serves a plain read without fetching the full row

### Affected Rows and Locked Intervals
- Under `RR`, mark where a range update starts, matches, and stops
- **Gap locks** can prevent inserts where no record currently exists
- Try inserts on both sides in another session and verify index and isolation

### How Sorting and Joins Multiply Work
- Wider sort records leave room for fewer rows in a fixed buffer
- Nested loops revisit the inner table and join indexes shape each lookup cost

## Why Updates Suddenly Stall

### Immediate Index Maintenance
- Unique inserts must check for conflicts, often requiring the target page
- Eligible nonunique secondary changes can enter the `change buffer`

### One Commit Across Two Logs
- The `redo log` supports engine recovery and the `binlog` records replication events
- **Two-phase commit** coordinates preparation, binary logging, and final commitment

### Dirty Pages and Log Space
- Flush relevant dirty pages to advance the checkpoint as circular redo space runs low
- Foreground writes stall when space reclamation falls behind updates

## Timing Across Primary and Replica

### Receipt and Replay
- Record primary commit, replica receipt, and completed replay positions separately
- Large transactions slow replay and dependencies limit parallel replication

### Read Routing and Promotion
- Read the primary after writing or wait for the replica to reach the target position
- Check unapplied transactions before promotion and weigh downtime against missing data
