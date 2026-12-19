# **PostgreSQL 16 Administration Cookbook**

## Identifying the Server Before a Change

### Connection Target and Role
- Check database, user, host and port with `\conninfo`
- Use `pg_is_in_recovery()` to identify a standby in recovery
- Remote connections depend on both listener settings and authentication rules

### When Settings Take Effect
- Inspect the source in `pg_settings` to trace session overrides
- Check `pending_restart` after reloading to find changes awaiting restart
- Fast shutdown disconnects clients and rolls back open transactions

## Controlled Administration

### Objects and Privileges
- Add a `UNIQUE` constraint after removing duplicate rows
- Test effective privileges after `GRANT` and `REVOKE` using an ordinary role

### Script Failure Boundaries
- Pass query results to later `psql` steps with `\gset`
- `ON_ERROR_STOP` stops the script from executing subsequent commands
- Group operations requiring a shared rollback in **one transaction**

## Tracing an Alert to Its Cause

### Finding the Blocking Session
- Read wait events and transaction start times from `pg_stat_activity`
- Follow `pg_blocking_pids()` from each waiter to the root blocker
- A session **idle in transaction** can still hold row locks

### Bloat and Maintenance
- Compare dead tuple growth with autovacuum history to spot cleanup lag
- Check for old snapshots preventing reclamation before tuning thresholds

### Workload and Response Time
- Statement statistics separate expensive calls from frequent small queries
- Trim returned rows and columns, then remeasure transfer time and contention

## Designing for a Recovery Target

### Recovering a Dropped Table
- Select the required table from a logical archive with `pg_restore`
- With a physical backup, restore a separate cluster before exporting the table

### Point-in-Time Recovery
- **Point-in-time recovery** requires a base backup and an unbroken `WAL` sequence
- Verify changes on both sides of the target transaction during rehearsal

### Replication and Upgrade Cutover
- Compare sent and replayed positions to measure standby lag
- Stalled **replication slots** can retain logs, so track free space on the primary
- Compare `pg_upgrade` downtime with catch-up time for logical replication
