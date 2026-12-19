# **The Internals of PostgreSQL for Database Administrators and System Developers**

## Locating a Tuple by Table Name

### From Cluster to Heap Page
- The database and tablespace determine where a relation file resides
- A **tuple address** combines a block number with a line pointer index
- Page compaction updates line pointers as tuple bytes move within the page

### Processes and Access Paths
- The postmaster accepts connections and backends run queries against shared pages
- Parsing and rewriting produce a query tree for costing scans and joins
- `postgres_fdw` sends eligible filters to the remote server

## Placing Snapshots Around an Update

### Two Readers on a Version Chain
- Compare tuple headers, commit records and snapshots to identify each reader’s version
- The earlier reader still sees the old value while the new version occupies extra space
- `HOT` lets eligible versions on one page share an index entry

### Evidence Left by Vacuum
- **Regular vacuum** reclaims obsolete versions for reuse within the table
- The all-visible bit lets an index-only scan skip a heap visit
- Freezing protects old tuples and `VACUUM FULL` compacts the table by rewriting it

## Reading a Page into a Full Buffer Pool

### From the Mapping Table to the Clock Hand
- Look up the page tag and pin its buffer on a hit
- On a miss, the **clock sweep** skips pinned buffers
- Decrement usage counts until an unpinned buffer with zero usage is found

### Extra Work Before Reuse
- Compare the page `LSN` with the log flush position before writing a dirty victim
- Large scans reuse a buffer ring to limit displacement of hot pages

## Recovery Paths Through the Log

### From Checkpoint to Target Time
- Crash recovery starts at the redo position identified by the checkpoint
- A base backup needs uninterrupted `WAL` to reach a recovery target
- **Timeline history** identifies where a recovery branch diverged

### Replay on Another Server
- Streaming replication continuously carries new log records to a standby
- Check each standby’s connection and replay progress to distinguish disconnection from backlog
