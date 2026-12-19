# **PostgreSQL Query Optimization (2nd Ed.)**

## Measuring the Work a Query Requires

### Short and Long Queries in PostgreSQL Air
- A **short query** can join six tables to find a few flights between two airports
- For `n` airports, the cross product of origins and destinations contains `n²` rows
- A **long query** may read every booking to return one total

### Finding the First Bad Estimate
- Compare estimated and actual rows from scans upward with `EXPLAIN ANALYZE`
- Multiply average rows per execution by `loops` to estimate total node output
- Underestimating outer rows understates the number of inner probes in a nested loop

## Narrowing the Search

### Index Design from Predicates
- Match an equality prefix before bounding the date range in a composite `B-tree`
- A **partial index** is an option when the query implies its predicate
- Check operator classes for text, spatial and document searches

### Where Scan Choices Change
- Widen the date filter and record matching rows and page visits
- When most pages qualify, a sequential scan avoids scattered heap fetches

## Avoiding Repeated Work on Large Inputs

### Join and Grouping Order
- An equijoin can build a hash table and probe it in one pass
- Filtering removes irrelevant groups, while early aggregation collapses repeated keys
- Check for double counting across one-to-many joins before moving aggregates

### Intermediate Results and Reuse
- Materializing a `CTE` can save recomputation but block predicate pushdown
- A **materialized view** trades refresh work for reuse across reports
- Partition pruning skips data, while parallel scans share the remaining work

### The Full Cost of an Update
- Measure locating target rows separately from writing new versions
- Include index maintenance, foreign key checks, triggers and later vacuum work

## End-to-End Request Latency

### Statement Shape and Call Count
- Dynamic `SQL` can specialize a plan for actual filters at a replanning cost
- Row-by-row function calls can multiply internal queries with input size

### Object Mapping and Retesting
- An `N+1` pattern adds a round trip per object for related data
- `NORM` returns nested results together to reduce client calls
- Retest database, network and object assembly time together with identical parameters
