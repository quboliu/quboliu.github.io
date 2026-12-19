# **Database Design and Modeling with PostgreSQL and MySQL**

## Recovering Business Facts from Store Data

### What One Row Represents
- Distinguish `ShopSphere` orders from line items before flagging duplicates
- An order number alone cannot identify each line in a multi-item order
- Profile missing values, repeated combinations and field ranges before importing

### Choosing Relations or Documents
- An **entity relationship diagram** records cardinalities among customers, orders and products
- Line items turn a many-to-many order–product relationship into two one-to-many relationships
- Embedding simplifies whole-order reads while shared facts may need updates across documents

## Encoding Rules in the Schema

### Keys and Functional Dependencies
- `1NF` replaces repeating product groups with individually addressable rows
- `2NF` checks for nonprime attributes depending on part of a composite candidate key
- Use `3NF` to spot transitive dependencies and update customer details in one place

### Enforceable Constraints
- `NOT NULL` requires a value and `UNIQUE` restricts duplicates
- `CHECK` bounds quantities and foreign keys link items to existing orders
- Test both engines with the same boundary values to verify schema rules

### Concurrent Writers
- Two writers can both see an unused identifier before inserting it
- Let uniqueness resolve collisions and update related rows within one transaction

## Tracing Reports Back to Access Paths

### Joins and Grouping Grain
- Joining one order to three lines makes a naive sum count the order total three times
- Use a `CTE` to aggregate by order before grouping by customer
- Views reuse joins to keep report definitions consistent

### Index Benefits and Costs
- Prioritize frequently queried columns with high **selectivity** when evaluating indexes
- Additional indexes consume space and require maintenance when indexed values change

## When Workloads and Questions Change

### Finding the Scaling Bottleneck
- Identify CPU, memory or disk bottlenecks before **scaling up**
- Read replicas share queries while concentrated writes require a separate distribution plan

### Maintenance and Model Evolution
- Document field meanings, permissions and cleaning rules for the team
- **Vector search** finds similar items while **column stores** narrow analytical scans
