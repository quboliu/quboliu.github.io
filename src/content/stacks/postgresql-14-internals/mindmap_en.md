# **PostgreSQL 14 Internals**

## Row Versions on a Heap Page

### One Row in Two Sessions
- `ctid` identifies a physical version by block and item number
- A **snapshot** combines the active transaction set with commit status to test visibility
- A repeatable read transaction retains its snapshot after another session commits

### Same-Page Update Chains
- `HOT` requires room on the page and unchanged indexed attributes
- Pruning can redirect the chain head while preserving the index entry

### Reclamation and Freezing
- `VACUUM` preserves versions that older snapshots may still need
- Per-table change thresholds trigger automatic heap and index cleanup
- **Freezing** protects old tuples against transaction ID wraparound

## Concurrency and Durability of Shared Pages

### Buffer Lifetime
- A **pin** prevents eviction while a backend uses a buffer
- Evicting a dirty page requires a write, while a hit avoids a read

### Write-Ahead Ordering
- The page `LSN` determines how far the log must flush before writeback
- The checkpoint records where crash recovery should begin replay

### What Each Lock Protects
- Relation lock conflicts determine whether schema changes can overlap queries
- Tuple headers record row locks that can make writers wait for transaction completion
- Spinlocks and `LWLock` protect critical sections in shared memory

## From Estimates to Page Visits

### Selectivity and Scans
- Common values and histograms estimate matches, while extended statistics capture dependencies
- Bitmap scans collect tuple locations before visiting heap pages in order
- An **index-only scan** checks the heap when the all-visible bit is clear

### Join Costs
- Nested loops probe per outer row, and `Memoize` reuses results for repeated keys
- Oversized hash joins split the build and probe work into batches
- Merge joins exploit ordered inputs, while external sorts need temporary files

## How Six Index Types Eliminate Candidates

### Scalar Key Lookup
- `Hash` selects a bucket and rechecks matches for equality
- `B-tree` ordering lets a range scan proceed from its lower bound

### Dividing the Search Space
- `GiST` can prune subtrees whose bounding regions miss the query
- `SP-GiST` routes searches through space partitions or prefixes

### Postings and Block Summaries
- `GIN` maps keys to postings for matching documents or arrays
- `BRIN` skips block ranges most effectively when physical order tracks the key
