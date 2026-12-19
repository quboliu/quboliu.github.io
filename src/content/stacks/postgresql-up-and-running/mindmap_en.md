# **PostgreSQL: Up and Running (3rd Ed.)**

## From a Connection to an Object

### Instances, Databases and Schemas
- Clients connect to a database within an instance and find objects by schema
- `search_path` picks the first matching table for an unqualified name

### Inspecting the Same Definition
- In `psql`, list tables with `\dt` and inspect columns and constraints with `\d`
- Check table ownership and grants in the `pgAdmin` object browser
- Run the query under the application role to verify effective access

## Expressing Relationships Through Types

### Choosing Types by Operation
- Use time ranges and `&&` to test whether two bookings overlap
- Arrays support element containment and `jsonb` supports document containment

### Write Rules and Access Paths
- **Unique constraints** and foreign keys enforce shared rules across clients
- Check whether `B-tree` or `GIN` supports the operators used most often

## Composing and Checking Queries

### Column Scope in Subqueries
- An ordinary `FROM` subquery cannot reference sibling tables to its left
- `LATERAL` lets the subquery compute a result for each preceding row

### Staged Queries and Windows
- `WITH` names intermediate relations for later steps
- **Window functions** retain detail rows while computing ranks or running totals

### Encapsulation and Measurement
- `SQL` functions package queries, while `PL/pgSQL` adds procedural branches
- Statement statistics flag costly queries and `EXPLAIN` reveals their access paths
- Compare plans before and after rewriting to see how parallel work is divided

## Querying External Data

### The Developer List Experiment
- Enable `file_fdw` and declare columns for name and company
- Specify a vertical bar delimiter, skip the header and check the first row with `SELECT`

### Remote Access and Replication
- A **foreign table** describes rows, while its wrapper determines available operations
- `postgres_fdw` accesses another PostgreSQL server at query time
- Replication maintains a local copy whose freshness depends on lag
