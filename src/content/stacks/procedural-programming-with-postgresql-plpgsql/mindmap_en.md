# **Procedural Programming with PostgreSQL PL/pgSQL**

## Designing the Routine from the Call Site

### Inputs, Outputs and Invocation
- Invoke functions in expressions and use `CALL` for procedures
- `IN`, `OUT` and `INOUT` specify which parameters return results
- Function volatility declarations must reflect dependence on external state

### Zero, One or Many Rows
- Return a scalar directly or assemble fields into a declared composite type
- `SETOF` and `RETURNS TABLE` describe the result set shape
- `RETURN NEXT` appends one row and `RETURN QUERY` appends query results

## Data Flow Inside a Block

### Variables and Composite Data
- Block labels distinguish inner variables from outer namesakes
- Check dimensions and lower bounds or use `FOREACH` to visit array elements
- Distinguish document values from text results when extracting `JSONB` fields

### Cursors and Set Operations
- Use `OPEN`, `FETCH` and `CLOSE` to control batched retrieval
- Compare an equivalent set query before committing to a row-by-row loop

### Two Inputs to Dynamic SQL
- Restrict column choices and quote identifiers with `%I` in `format`
- Bind filter values to parameter positions with `EXECUTE ... USING`

## What Survives an Error

### Empty Results and Exceptions
- After `SELECT INTO`, inspect `FOUND` to see whether a row arrived
- With `STRICT`, zero rows and multiple rows both raise exceptions
- Use `GET STACKED DIAGNOSTICS` to inspect a caught error

### Rollback Boundaries in Nested Blocks
- A caught error rolls back writes in the **protected block** and preserves earlier outer writes
- Local variables keep their values at failure for use in diagnostics
- A procedure’s ability to commit depends on its call stack and surrounding transaction

## Extending Database Behavior

### Triggers and Notifications
- Row triggers inspect `OLD` or `NEW` as applicable, while statement triggers fire per statement
- Use `LISTEN` and `NOTIFY` in two sessions to observe delivery after commit

### Type and Aggregate Extensions
- Custom operators invoke comparison functions and casts can produce `JSONB`
- An **aggregate** updates state per row and can finalize it into a result

### Checking Routines
- `plpgsql_check` flags potential coding and type errors
- `plprofiler` attributes execution time to individual statements
