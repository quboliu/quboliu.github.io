# **PostgreSQL Internals: A Deep Dive into Query Optimization**

## Equivalent Transformations on the Query Tree

### Tracing Columns to Relations
- Follow each `Var` to its range table entry in the version 10 `Query` tree
- Join expressions identify both inputs and the scope of their conditions

### Testing Rewrites with Student Scores
- Add a student without scores to test preservation of null-extended rows
- Moving a right-side condition from `ON` to `WHERE` may lose that student
- Add equal scores and verify multiplicity after pulling up a subquery

### Limits of Predicate Movement
- For an inner join, `a=b` and `a=5` can imply `b=5`
- **Equivalence classes** can expose restrictions to both input scans
- Outer joins and `LATERAL` references restrict predicate movement and join order

## Building and Costing Base Paths

### From Distribution to Cardinality
- Common value frequencies capture equality skew, while histograms estimate ranges
- Multiply base cardinality by **selectivity** to estimate surviving rows

### Why an Index Goes Unused
- First check whether the clause matches the index key and operator class
- Then compare startup and total costs for sequential, index and bitmap scans
- `LIMIT` can favor paths that deliver the first rows quickly

## Searching Join Alternatives

### Relation Sets and Legal Orders
- `RelOptInfo` collects competing paths for the same set of relations
- **Dynamic programming** combines smaller sets level by level and excludes illegal joins
- For many relations, `GEQO` limits planning work through genetic search

### Join Methods and Output Properties
- A low outer row estimate makes repeated nested loop probes look cheap
- Hash joins build a table first, while merge joins require ordered inputs
- Keep useful `pathkeys` and outer parameter requirements available to parent paths

## From Candidate Path to Executable Plan

### Requirements from Upper Operations
- A slightly costlier ordered scan can eliminate a later sort
- Grouping and set operations require checking whether hashing or sorting applies

### Turning Paths into Plan Nodes
- `create_plan` recursively turns the chosen path into executor nodes
- Fix target lists and expression references so parents can consume child outputs
