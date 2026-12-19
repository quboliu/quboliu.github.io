# **How MySQL Works: Understanding MySQL from the Ground Up**

## Building an Index Tree from Three Keys

### Clues in a Record Header
- Variable lengths and a null bitmap locate column bytes within a record
- Insert `3` between `1` and `5` by changing links to preserve key order
- **Logical order** permits the three records to occupy nonadjacent locations

### Two Steps Within a Page
- Binary search over directory slots identifies the target group of records
- A short linked walk then finds the record without scanning from the start

### A Directory over Pages
- Upper nodes navigate by keys and child page numbers in a `B+` tree
- Clustered leaves hold rows while secondary leaves hold indexed columns and primary keys

## Why a Table Scan Can Win

### Intervals in Composite Keys
- In `(a,b,c)` order, `a=1` selects a contiguous prefix
- A range on `b` may still leave `c` to filter individual candidates
- Collation determines equality and ordering for textual keys

### Total Cost of Candidate Records
- Estimate page reads and per-row predicate checks separately
- Many secondary matches can make repeated row fetches costlier than a clustered scan
- A **covering query** avoids extra row lookups for missing columns

### Join Order and Sampling Error
- Distinct counts estimated from sampled pages affect equality selectivity
- Underestimating the driving table also understates repeated inner probes
- Swap inputs and compare outer cardinality multiplied by cost per probe

### How a Plan Wins
- Eligible subqueries can become semijoins or materialized results
- Inspect `type`, `key`, and `rows` in `EXPLAIN` for the chosen path
- Use `optimizer trace` to recover the cost comparison that rejected an alternative

## Pages on Disk and in Memory

### Page Allocation and Eviction
- Tablespaces manage pages through segments and extents while the buffer pool loads pages
- The free list supplies frames and the `LRU` list supplies eviction candidates
- The flush list tracks pages still awaiting writeback

### Resuming After a Crash
- `redo` records page changes and `LSN` values mark log progress
- Scan from the checkpoint and reapply missing page changes as needed

## Several Versions of One Row

### Following Rollback Pointers
- A hidden transaction ID identifies the writer and a rollback pointer references `undo`
- Check each writer against the read view’s active transactions and ID bounds

### When Snapshots Form
- Under `RC`, each consistent read gets a fresh view and may see recent commits
- Under `RR`, consistent reads normally reuse the transaction’s first such view
- A **locking read** locks current records and a range scan may also lock gaps
