# **Mastering PostgreSQL: A Comprehensive Guide for Developers**

## Where Content Attributes Belong

### Stable Fields and Flexible Documents
- An author ID used in joins benefits from a dedicated foreign key column
- Keep publication dates searchable by range and optional display metadata in `JSONB`

### Document Paths Have Types
- `->>` extracts text, so standardize attribute types before numeric comparisons
- Distinguish missing keys, document `null`, and SQL `NULL`

### Two Indexes for One Predicate
- Compare a dedicated column index with an **expression index** on the document path
- Hold data and filters constant while comparing plans and rows actually read
- `GIN` supports containment queries and adds index maintenance to writes

## Integrity of a Publication

### Business Actions and Commit Boundaries
- Update the article and its tag associations within one transaction
- Use `ROLLBACK` to undo the entire change on failure

### Concurrent Editors and Permissions
- Lock related records in a consistent order to reduce deadlocks
- Separate editor and reader privileges by role and audit changes

### Where to Read a Fresh Edit
- **Asynchronous replication** can show the author an older draft on a replica
- Read from the primary or wait for replica catch-up when freshness matters

## Placing Computation

### Composing Queries in the Database
- Expand a category hierarchy with a recursive `CTE` before joining articles
- Window functions rank articles per author while preserving individual rows
- Functions package explicit calculations and triggers react automatically to table changes

### External Data and Transfer Volume
- An `FDW` exposes remote data through locally queryable foreign tables
- Check whether **predicate pushdown** filters remote rows before transfer
- Use `COPY` for bulk exchange and budget remote latency for live queries

## Evolving Workloads and Delivery

### Individual Updates and Historical Analysis
- Normalization limits duplicate updates while warehouses organize facts by dimension
- Time partitions let device queries skip unrelated intervals
- Prepare report metrics and training features in `SQL` with explicit refresh schedules

### Scaling and Recovery
- Partitioning divides a table while sharding also requires routing across nodes
- Version schema changes and verify compatibility with both application releases
- Rehearse point-in-time recovery and verify restored article and tag relationships
