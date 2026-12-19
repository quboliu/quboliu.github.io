---
title: "Procedural Programming with PostgreSQL PL/pgSQL"
subtitle: "Design Complex Database-Centric Applications with PL/pgSQL"
oneLiner: "Design database routines around what callers supply, what results they receive, and which changes survive an error."
prerequisites: "Experience creating tables, joining and updating rows, and writing conditions and loops."
readingApproach: "Write a function returning several rows. Add a dynamic condition, an exception handler, and a trigger in turn, comparing results for the same input."
sourceDigest: "272640613fc39875dfc108ea34b11b7049211dff4bacc3577caaf57d76aefb5a"
---

## Extended Abstract

An application sends a batch of records to the database. Its caller needs to know which rows succeeded, how many results to expect, and which changes survive a failure halfway through. Baji Shaik and Dinesh Kumar Chemuduru build the language skills needed to answer these questions by combining queries, branches, and loops inside a routine.

Variables and types determine what intermediate results can hold. Arrays and nested JSON documents introduce traversal and conversion. Cursors let a program fetch rows in batches, while custom operators and casts let expressions use familiar syntax. In the chapters on functions and procedures, parameter modes, return types, and transaction control determine how another program can call the code.

The dynamic SQL chapter suggests a useful experiment. First let the caller supply a filter value. Then let the caller choose a column. Both inputs might arrive as strings, but the value can be bound at execution time. The column name must appear in the statement before parsing, so restrict the choices and quote the name as an identifier.

## Key Pillars

- **Result shape** governs the calling convention. Compare the declaration with the output for a scalar, a composite row, and a set accumulated over several steps.
- **Exception scope** follows the block that catches an error. Changes to the database inside that block roll back, while local variables retain their values at the point of failure.
- **Trigger timing** determines what code can inspect or change. Row triggers can examine individual records, while statement triggers run for the operation as a whole.
- **Aggregate state** passes between input rows. Define how each row updates the state before deciding how to turn it into a final result.

## Distinctive Value & Scope

The later material on notifications and checking extensions suggests boundary tests for existing routines. Short examples make individual language behaviors easy to isolate. Before moving a batch operation into a loop, compare its cost with an equivalent set-based query.
