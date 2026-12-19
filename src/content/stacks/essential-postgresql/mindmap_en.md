# **Essential PostgreSQL**

## Initial Table State and Write Rules

### Databases, Schemas and Tables
- Check the active database and target schema with `psql` or `pgAdmin`
- Compare column definitions and existing rows before and after `ALTER TABLE`

### Omitted, Null and Conflicting Values
- `DEFAULT` supplies omitted values and `NOT NULL` rejects explicit nulls
- Adding a mandatory column to a populated table requires valid values for existing rows
- Test `UNIQUE` with duplicate values and `CHECK` with out-of-range values

### Observing Write Effects
- `RETURNING` exposes rows affected by inserts, updates or deletes
- `ON CONFLICT` can update or skip an insertion on a unique key collision

## Where Queries Change Results

### Expressions, Rows and Groups
- Test absence with `IS NULL` and pick the first nonnull value with `COALESCE`
- `WHERE` filters input rows and `HAVING` filters groups after aggregation

### Joins and Recursion
- Join `Northwind` customers to orders and inspect how one-to-many relationships expand rows
- `LEFT JOIN` retains customers with no matching orders
- `WITH RECURSIVE` extends seed rows until an iteration produces no more rows

### Indexes and Views
- A **partial index** stores entries only for rows matching its predicate
- A view stores a query definition and a **materialized view** stores results
- Use `REFRESH MATERIALIZED VIEW` to recompute results after base tables change

## Who Can Change Data and When

### Transactions and Partial Rollback
- `SAVEPOINT` marks a boundary and `ROLLBACK TO` discards later changes
- Releasing a **savepoint** leaves earlier writes subject to rollback of the outer transaction

### Roles and Object Privileges
- Check schema `USAGE` and table `SELECT` privileges separately
- Repeat the same statement under different roles to test `GRANT` and `REVOKE`

## Automation and Reproducing Failures

### Procedures, Functions and Triggers
- `DO` runs an anonymous block and `CALL` invokes a stored procedure
- A `PL/pgSQL` function can return one value or a set
- A **row-level trigger** invokes its function once for each affected row

### From Errors to Restoration
- Keep the failed statement and initial data to classify errors by `SQLSTATE`
- Restore into a separate database and verify objects and query results
