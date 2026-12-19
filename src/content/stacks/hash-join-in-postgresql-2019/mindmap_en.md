# **How does Hash Join work in PostgreSQL and its derivates**

## Three Students, Four Scores

### Duplicate Matches and Unmatched Rows
- `INNER JOIN` produces three rows, two for Jack and one for Tom
- `FULL JOIN` adds Ariel and the orphan score for five rows
- **Null extension** fills columns from the missing side of an unmatched row

### Asking Only About Existence
- A **semi join** stops at the first qualifying match and returns Jack once
- An **anti join** emits Ariel only after ruling out every possible match

## Inside One Executor Probe

### Build and Probe Roles
- Identify the build side by the `Hash` node in the plan, independent of query order
- Build buckets from students and probe with each score’s student ID

### Scanning and Resuming a Bucket
- Hashing narrows candidates before checking keys and additional join conditions
- Save the scan position when returning a row to resume finding matches
- A full join tracks matched build rows and emits unmatched ones at batch end

## Hybrid Hash Join Under a Memory Budget

### Buckets and Batches
- **Buckets** limit candidate chains and **batches** limit resident data
- Estimate initial batches from row count, row width, and available memory
- Equal join keys on both inputs must reach the same batch

### Spilling and Repartitioning
- Keep the first batch resident and spill both sides of later batches to temporary files
- **Doubling batches** moves some current rows to later batches and adds I/O
- Persistent skew can push later batches over budget again

### Frequent Probe Keys
- Use common probe values to select build rows worth retaining
- A separate hash table keeps those rows in memory to reduce probe spills

## Data Placement in a Distributed Join

### Meaning of a Distribution Key
- Distributing both inputs alike by student ID allows local joins
- Distributing by score ID and student ID can separate matching rows

### Finding Movement in the Plan
- Follow `Greenplum` `Motion` nodes to locate transfers between segments
- Trace one score through segment, batch, and bucket to separate network, disk, and lookup costs
