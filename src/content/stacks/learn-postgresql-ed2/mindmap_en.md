# **Learn PostgreSQL (2nd Ed.)**

## A Forum Post Through Different Queries

### Detail Rows and Author Totals
- Use `JOIN` to link posts to profiles by author ID
- `GROUP BY` collapses rows by author while window aggregates retain every post
- With window `w` partitioned by author, `count(1) OVER w` adds each author’s post count

### Running and Whole-Partition Results
- `PARTITION BY` defines which rows belong together
- `ORDER BY` and the window frame define which rows contribute to the current aggregate

### Results After a Write
- `ON CONFLICT` specifies what to do after a unique key collision
- `RETURNING` retrieves fields produced by the write itself

## Enforcing Forum Rules in the Database

### From Login to Row Visibility
- Authenticated login roles still need privileges on database objects
- **Row policies** can give moderators and members different views of posts

### Functions, Triggers, and Rules
- Functions package callable operations and data triggers react to table changes
- Rules rewrite statements before execution and event triggers react to selected schema changes

### Where Rows Live
- **Declarative partitioning** routes rows by key and a default partition receives unmatched rows
- Tablespaces determine where individual partitions store their data

## Changes Seen by Two Sessions

### Isolation and Waiting
- Interleave two queries and a commit to compare snapshots across isolation levels
- `SAVEPOINT` enables partial rollback and circular lock waits can cause deadlock

### Row Versions and Cleanup
- `MVCC` lets different snapshots read different versions of a row
- Long-lived snapshots can delay space reuse by `VACUUM`

### From Slow Query to Execution Plan
- Use logs and statistics views to locate costly statements and session waits
- Compare estimated and actual row counts in `EXPLAIN ANALYZE` to spot estimation errors
- Refresh statistics before comparing index and sequential scans

## Preserving and Propagating a Write

### Logs and Recovery Points
- `WAL` records changes before data page writes and checkpoints limit recovery replay
- Logical dumps rebuild objects while point-in-time recovery needs a base backup and continuous logs

### Physical Standbys and Logical Subscriptions
- **Physical replication** replays cluster changes, with separate positions for receipt and replay
- **Logical replication** publishes selected table changes to subscribers with compatible schemas
- Edit one post and compare the source, standby, and subscriber
