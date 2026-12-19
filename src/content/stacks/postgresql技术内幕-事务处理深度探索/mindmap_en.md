# **PostgreSQL Internals: A Deep Dive into Transaction Processing**

## Two Sessions, One Row

### Which Version a Reader Sees
- `xmin` identifies the creator, while `xmax` can also carry row lock information
- A **snapshot** records active transactions for visibility checks alongside commit status
- An earlier snapshot may still see the old value after the update commits

### Which Writers Must Wait
- A reader can use the old version while a competing writer waits
- Row locks serialize conflicting changes, and cycles in the wait graph reveal deadlocks

### Where Old Values Live
- **Heap tables** retain tuple versions until older snapshots release them
- The proposed `Zheap` design links transaction slots to undo records for reconstructing old values

## Conflicts Beyond a Single Row

### Write Skew and Antidependencies
- Each transaction reads a row the other later changes
- **Write skew** can violate a multirow invariant without colliding writes
- `SSI` checks consecutive read-write antidependencies and may abort a transaction

### Waiting in Two-Phase Commit
- After `PREPARE TRANSACTION`, the participant retains state and locks
- A delayed coordinator decision can hold up other writers
- The final commit or rollback resolves the prepared state

## Moving the Point of Power Loss

### Generation, Flush and Acknowledgment
- Flushing `WAL` after writing makes those records durable across power loss
- The **write-ahead rule** makes log records durable before their dirty pages
- Asynchronous commit can acknowledge recent transactions that power loss then erases

### Checkpoints and Recovery Evidence
- Checkpoints locate the redo start and full-page images can repair torn pages
- Continuous archived logs advance a base backup to the recovery target

## Two Consumers of the Same Log

### Physical Standby
- A standby redoes page changes, and replay progress bounds what queries can see
- Hot standby queries may need versions removed by replayed cleanup records

### Logical Subscriber
- **Logical decoding** reconstructs row changes by transaction for subscribers to apply
- Replication slots track consumption, so lagging consumers can delay log recycling
