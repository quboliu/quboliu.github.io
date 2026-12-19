# **Oracle Database Flashback Technologies**

## Identifying What Disappeared

### Deletion, Drop, or Truncation
- After `DELETE`, the table remains and undo may supply earlier rows
- After `DROP TABLE`, check the recycle bin for an unpurged object
- `TRUNCATE` leaves the definition but puts prior rows beyond ordinary undo and recycle-bin recovery

### The Last Known Good State
- Bound the incident by timestamp or system change number (`SCN`)
- Mark subsequent valid commits to estimate the cost of a wider rewind

## Investigating History Without Changing Live Data

### Inspecting One Instant
- Use `AS OF TIMESTAMP` to inspect orders before the deletion
- Compare historical and current order keys to isolate missing rows

### Inspecting an Interval
- `VERSIONS BETWEEN` exposes successive committed versions over an interval
- Pair starting and ending `SCN` values with the operation type to distinguish changes

### From One Row to a Transaction
- Use `VERSIONS_XID` to find other changes from the same transaction
- Review `UNDO_SQL` for changes that could overwrite later legitimate values

## How Far Back Can History Reach?

### Undo and Retention Windows
- **Available undo** bounds ordinary flashback queries and table rewinds
- Check retention settings and test whether the target time is still queryable

### Extending Historical Queries
- Assign storage and a retention period to the Flashback Data Archive
- **Enroll tables in advance** because enabling archiving cannot recreate lost history

## Repair Scope and Collateral Changes

### Repairing Selected Rows
- Recover missing values from a snapshot while preserving later edits to other orders
- Verify key fields and related records after the selective repair

### Rewinding or Undropping a Table
- Check undo coverage and row movement before using `FLASHBACK TABLE` on an existing table
- Recover a dropped table with `TO BEFORE DROP` and verify dependent objects

### Aligning Multiple Tables in Time
- Check that flashback logs cover the target before using `FLASHBACK DATABASE`
- A **database rewind** realigns related tables and removes unrelated later commits
