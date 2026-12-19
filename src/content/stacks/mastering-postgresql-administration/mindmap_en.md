# **Mastering PostgreSQL Administration**

## From Instance to Data Page

### Processes and Clusters
- `initdb` creates a cluster whose server accepts client connections
- Session backends execute statements while background processes handle writes and maintenance

### Object Names and Physical Placement
- A **schema** organizes names and a **tablespace** determines file placement
- Resolve a table to its relation file and use block numbers to find page contents
- Compare header, line pointers, and tuple storage to estimate free space

### Connections and Ownership
- `pg_hba.conf` matches authentication rules by origin, database, and role
- Inspect dependent objects and reassign ownership before dropping a role

## Matching Maintenance to Evidence

### Bad Estimates and Obsolete Versions
- `ANALYZE` samples data distributions to refresh row estimates
- `VACUUM` makes space reusable when old versions are no longer needed

### Large Tables and Idle Indexes
- Combine catalogs and size functions to separate table and index storage
- Check the statistics window and periodic jobs before declaring an index unused

### Monitoring Timelines
- Inspect active sessions and wait events in `pgAdmin`
- Align `Grafana` host metrics with maintenance logs to explain resource peaks

## Recovery Materials and Reachable Times

### Selecting the Restore Unit
- Logical dumps select objects while physical backups restore a whole cluster
- Version 17 incremental backups depend on an intact chain of predecessors

### Continuity of the Log
- **Point-in-time recovery** replays archived `WAL` from a base backup
- A missing intermediate log segment can make the target time unreachable
- Rehearse restores with `Barman` or `pgBackRest` and verify the recovered rows

## Three Checks for Oracle Migration

### Object Definitions
- Convert schemas with `Ora2Pg` and compare types and constraints
- Verify target schemas, owners, and access privileges before loading

### Initial Row Sets
- `HR` illustrates direct loading and `CO` uses `COPY` for bulk transfer
- Row-by-row `INSERT` in `SH` exposes error localization and loading costs
- Compare source and target counts alongside values in key columns

### Ongoing Changes and Cutover
- `GoldenGate` captures subsequent source writes and applies them at the target
- **Before cutover**, reconcile the initial load boundary, replication start, and apply position
