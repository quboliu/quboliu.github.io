# **Build Your Own Database From Scratch in Go (2nd Ed.)**

## A Disk-Backed Ordered Tree

### Page Layout
- Internal `B+Tree` nodes route searches by separator keys to leaves holding records
- Offsets locate variable-length records while headers describe node type and key count

### Preserving Page Size and Key Order
- Choose **split** points by byte size so long keys fit their destination pages
- After deletion, merge neighboring pages when possible and update parent separators
- Traverse the tree to compare key order and contents with a reference set

## Which Tree Survives a Crash

### Copying the Path to the Root
- **Copy-on-write** rebuilds the modified path while the old root still reaches old data
- Unchanged subtrees can serve both versions of the tree

### Ordered Publication
- Flush new data pages before writing and syncing the metadata naming their root
- Simulate failure between flushes and verify every page reachable from the old root

### Staging and Conflict Detection
- Stage key changes together for one commit or discard the entire set
- Check for conflicts against writes committed since the transaction’s snapshot

### Snapshots and Reclamation
- Readers pin a root to follow old paths across concurrent updates
- The **free list** must defer reuse of pages reachable by older snapshots

## Encoding Relations in Key Order

### Tables and Order-Preserving Encodings
- Table prefixes separate key spaces and nonkey columns form the value
- Flip the sign bit before big-endian encoding to sort negative integers before nonnegative ones
- Escapes and terminators preserve the boundaries of variable-length fields
- Leading composite columns determine which rows form a contiguous scan

### Maintaining Secondary Indexes
- Append the primary key to index fields to retrieve the full row
- Commit removal, insertion and base-row changes together when an indexed value changes

## From SQL Expression to Next Row

### Grammar and Scan Bounds
- **Recursive descent** parses nested expressions into a tree
- Encode index bounds and position the iterator at the starting key

### Pull-Based Execution
- Filters skip nonmatches and projections compute output columns
- `OFFSET` consumes initial rows and `LIMIT` stops pulling once satisfied
