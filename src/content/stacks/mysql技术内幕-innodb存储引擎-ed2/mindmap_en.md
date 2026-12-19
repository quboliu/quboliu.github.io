# **Inside MySQL: InnoDB Storage Engine (2nd Ed.)**

## How Pages Organize a Table

### Instance and Persistent Files
- Startup recreates threads and the buffer pool while tablespace files persist across restarts
- The server handles connections and optimization while `InnoDB` manages pages and transactions

### Segments, Extents, Pages, and Rows
- Index segments obtain extents and pages that hold individual records
- Row format determines how much of a long column moves to overflow pages

### The Cost of a Wide Primary Key
- **Clustered leaves** store rows and secondary entries carry the primary key
- A wider primary key reduces entries per page across secondary indexes
- The same rows occupy more pages and enlarge the buffer pool working set

## Making an Update Durable

### Changes Inside the Buffer Pool
- An update changes cached pages and generates `redo` before background writeback
- The insert buffer can defer nonunique secondary inserts until the target page loads

### Write-Ahead Logging and Checkpoints
- `WAL` requires the relevant redo to reach durable storage before its dirty page
- Durable commits can acknowledge flushed redo while scattered page writes wait
- The **checkpoint** advances along the `LSN` sequence and shortens crash recovery scans

### Power Loss During a Page Write
- A partial write can leave one page containing old and new bytes
- Repair the torn page from the **doublewrite buffer** before applying redo

## Concurrency on the Same Page

### Memory Operations and Transactions
- Latches briefly protect page structures while update locks may last until transaction end
- Draw transaction waits in access order and look for deadlock cycles

### Records and Gaps
- Record locks protect existing entries while gap locks inhibit inserts between them
- A `next-key lock` covers a record and its preceding gap

### Undo and Visibility
- `undo` preserves information needed to reverse changes during rollback
- Consistent reads reconstruct snapshot-visible rows from older versions

## Evidence for Recovery and Tuning

### Restore Points and Log Coverage
- Cold backups preserve files while logical exports reconstruct objects and data
- Resume `binlog` replay at the backup position and stop before the unwanted change

### From Monitoring Back to Source
- Relate page splits, disk reads, and dirty page flushes to workload changes
- Match source paths to the release before attributing throughput limits to memory or storage
