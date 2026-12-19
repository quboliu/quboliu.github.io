# **Analysis of the PostgreSQL Database Kernel**

## Who Handles a Query

### Connections and Backends
- The `Postmaster` accepts a connection and starts a backend for the session
- Set breakpoints in the executing backend and identify auxiliary processes separately

### Resolving a Name
- **System catalogs** store relations, attributes and types in tables
- Use the relation ID from `pg_class` to find column numbers in `pg_attribute`
- Authentication establishes identity and object checks enforce role privileges

## From Query Text to a Plan Tree

### Analysis and Rewriting
- Parsing identifies structure and analysis binds a column reference to a `Var`
- Rewrite rules can expand a view reference into its defining query

### Planning and Dispatch
- Estimate scan and join costs and use `GEQO` to explore complex join orders
- For an ID lookup, locate the predicate in index conditions or later filters
- `DDL` goes through `ProcessUtility`, while planned queries go to the executor

## The Layers Behind a Row Fetch

### Resuming a Plan Node
- `Plan` describes operations and `PlanState` holds the **runtime state**
- A parent calls `ExecProcNode` repeatedly to request tuples from its child
- A scan resumes at its saved position and extracts values by attribute number

### Organizing Search Information
- `B-tree` preserves key order and `Hash` directs equality lookups to buckets
- `GiST` prunes irrelevant subtrees using extensible consistency tests
- The `GIN` **inverted index** maps search terms to records containing them

### Storage and Buffering
- The storage manager translates relation block requests into file operations
- Buffers reuse whole pages and tuple routines locate individual records within them

## Statement Completion and Error Exits

### Transaction Boundaries
- `MVCC` selects visible versions and the lock manager coordinates conflicting changes
- Savepoints allow partial rollback and two-phase commit preserves pending decisions
- Write-ahead records support replay of durable changes after a crash

### Who Releases Resources
- Register acquired buffer references with the `ResourceOwner`
- Simulate an error after fetching a page and trace reference release through transaction cleanup
