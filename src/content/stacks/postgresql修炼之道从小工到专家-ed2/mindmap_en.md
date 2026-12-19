# **Guide To Expert, The Pragmatic PostgreSQL (2nd Ed.)**

## From Client to Instance

### Finding the Service and the Table
- Initialize the cluster with `initdb` and verify port and role on first connection
- Check the user and `search_path` in `psql` to disambiguate table names
- Choose ranges for overlap tests or `JSONB` for document searches

### Tracing a Write
- A backend changes data pages in shared buffers
- Tuple transaction IDs and commit status help explain version visibility
- The control file identifies a checkpoint for `WAL` replay

## Why Requests Queue in Production

### Timing Each Stage
- Time connection acquisition, lock waits, execution and result transfer separately
- Compare session waits with disk activity to separate lock contention from storage delays

### From Scans to Joins
- Find the first row estimate error with `EXPLAIN ANALYZE`
- Each extra outer row can trigger another inner probe in a nested loop
- Compare statistics and settings across test and production databases

### When a Connection Returns to the Pool
- `PgBouncer` session pooling returns the connection when the client disconnects
- **Transaction pooling** can switch backends after commit, complicating temporary table reuse

## Getting Writes to the Standby

### Startup Role and Upstream
- A base backup supplies the starting state for streaming replication
- Earlier releases kept recovery settings in a separate `recovery.conf` file
- Starting with version 12, `standby.signal` requests standby mode
- `primary_conninfo` identifies the upstream server for the log receiver

### Commit, Receipt and Replay
- With **asynchronous replication**, commit acknowledgment can precede standby receipt
- The configured acknowledgment level determines where synchronous replication waits
- Compare receive and replay positions to explain stale standby reads

## Dividing Work Across Nodes

### Synchronizing Data and Routing Queries
- `Slony-I` subscribes to replication sets, while `Bucardo` groups tables into synchronization jobs
- `PL/Proxy` routes function calls according to partition rules
- `Postgres-XC` coordinators dispatch distributed table queries to data nodes

### Completing a Failover
- Fence the old primary and check standby progress before admitting writes on the new primary
- Verify `pgpool-II` backend status and where clients reconnect
