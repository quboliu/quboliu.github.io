# **Mastering PostgreSQL 17 (6th Ed.)**

## Accounting for Query Time

### Identifying Waiters
- `pg_stat_activity` reveals active sessions, transaction start times, and wait events
- Follow the wait chain to blocking sessions with `pg_blocking_pids`

### Two Sessions Contend for a Row
- An uncommitted transaction can retain row locks after its update finishes
- The second writer waits for the first, and a cycle triggers deadlock detection
- The **isolation level** affects whether an update can proceed after waiting

### Reconstructing Past Load
- `pg_stat_statements` reports call counts and elapsed time for each normalized statement
- Align slow statement logs with disk and memory pressure over the same interval

## Reading Plans from the Scans Up

### Index Eligibility
- An **operator class** determines which predicates an index method can support
- `B-tree` supports ordered ranges and `GIN` can accelerate full-text matching
- An eligible index still competes with the cost of a sequential scan

### How Cardinality Errors Compound
- Read `EXPLAIN ANALYZE` upward to locate the first row estimate error
- Underestimating outer rows hides the cost of repeated inner lookups in a nested loop
- Account for `loops` when comparing total node work with a hash join

### Eliminating and Sharing Work
- Partition pruning skips irrelevant partitions and parallel plans divide remaining scans
- `JIT` compilation overhead may outweigh savings on short queries

## Query Semantics and Privileges

### Information Available to the Planner
- Windows retain detail rows and `GROUPING SETS` expresses multiple aggregation levels
- Function volatility declarations constrain when the planner may precompute results

### Roles and Migration Compatibility
- Object privileges govern operations while row policies constrain visible records
- Check empty-string and null behavior when porting `Oracle` applications

## Recovery Scope and Commit Cost

### From a Lost Table to Cluster Recovery
- Restore selected objects from a `pg_dump` archive and save cluster roles separately
- A base backup and continuous `WAL` support point-in-time recovery
- Combine version 17 incremental backups with their predecessors before restoring

### Replicas and Acknowledgments
- **Synchronous replication** can add standby acknowledgment time to commits
- Asynchronous replication reduces foreground waiting but failover can lose recent commits
- Publications select logical changes while slots retain logs needed by consumers
