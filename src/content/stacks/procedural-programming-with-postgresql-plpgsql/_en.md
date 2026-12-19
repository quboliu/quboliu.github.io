---
title: "Procedural Programming with PostgreSQL PL/pgSQL"
subtitle: "Design Complex Database-Centric Applications with PL/pgSQL"
oneLiner: "Design database routines around what callers supply, what results they receive, and which changes survive an error."
prerequisites: "Experience creating tables, joining and updating rows, and writing conditions and loops."
readingApproach: "Write a function returning several rows. Add a dynamic condition, an exception handler, and a trigger in turn, comparing results for the same input."
sourceDigest: "bc2ae32d4ac7f8996303f6bcdb76c0e890c3529247243148e1c04f148304b4fa"
---

## Book Abstract

An application sends a batch of records to the database. Its caller needs to know which rows succeeded, how many results to expect, and which changes survive a failure halfway through. Baji Shaik and Dinesh Kumar Chemuduru build the language skills needed to answer these questions by combining queries, branches, and loops inside a routine.

Variables and types determine what intermediate results can hold. Arrays and nested JSON documents introduce traversal and conversion. Cursors let a program fetch rows in batches, while custom operators and casts let expressions use familiar syntax. In the chapters on functions and procedures, parameter modes, return types, and transaction control determine how another program can call the code.

The dynamic SQL chapter suggests a useful experiment. First let the caller supply a filter value. Then let the caller choose a column. Both inputs might arrive as strings, but the value can be bound at execution time. The column name must appear in the statement before parsing, so restrict the choices and quote the name as an identifier. Short examples make individual language behaviors easy to isolate. Before moving a batch operation into a loop, compare its cost with an equivalent set-based query.

## Mental Models

- **Start at the call site**: Write queries that consume zero, one or many rows before choosing return types and parameter modes.
- **Separate syntax from data**: Mark table names, column names and values to decide what belongs in the SQL text and what can be bound.
- **Test nested failures**: Write in both an outer and an inner block, raise an error inside and inspect variables and stored rows separately.

## Core Theses

- **Result shape**: The return type determines how callers consume results. Compare the declaration with the output for a scalar, a composite row, and a set accumulated over several steps.
- **Exception scope**: The enclosing block defines the scope of its exception handler. Changes to the database inside that block roll back, while local variables retain their values at the point of failure.
- **Trigger timing**: The firing point determines what code can inspect or change. Row triggers can examine individual records, while statement triggers run for the operation as a whole.
- **Aggregate state**: Each input row contributes to a running state. Define how each row updates the state before deciding how to turn it into a final result.

## Chapter Guide

1. **Chapter 1 — Introduction to PL/pgSQL**: Compare anonymous and named blocks and follow execution from declarations into statements.
2. **Chapter 2 — PL/pgSQL Variables**: Constants, aliases and records illustrate name resolution and assignment in nested scopes.
3. **Chapter 3 — PL/pgSQL Data Types**: Base types, composites, domains, ranges and multiranges determine what a variable can hold.
4. **Chapter 4 — Dealing with Strings, Numbers, and Arrays**: Formatting, null handling and arithmetic combine scalar and array expressions.
5. **Chapter 5 — Control Statements**: Compare branching with the entry and exit conditions of several loop forms.
6. **Chapter 6 — Handling Arrays**: Use bounds and lengths to find duplicates, append or merge arrays and traverse multiple dimensions.
7. **Chapter 7 — Handling JSON**: Build functions over JSON documents and relate field access to indexing choices.
8. **Chapter 8 — Cursors**: Trace opening, fetching and closing with scrollable and forward-only cursors.
9. **Chapter 9 — Custom Operators**: Register functions as operators for case-insensitive comparisons and arithmetic on custom types.
10. **Chapter 10 — Custom Casting**: Define casts between types, including a conversion from a custom value to JSONB.
11. **Chapter 11 — Dynamic SQL**: Build statements at runtime with formatted identifiers for columns and bound parameters for values.
12. **Chapter 12 — Building Functions and Procedures**: Compare functions and procedures and classify function volatility by dependence on external state.
13. **Chapter 13 — Return Values and Parameters**: Compare scalar, SETOF, table and OUT declarations with the results callers receive.
14. **Chapter 14 — Handling Exceptions**: Use status and diagnostics to distinguish an empty result from an exception and handle each case.
15. **Chapter 15 — Triggers**: Compare when row, statement, INSTEAD OF and event triggers fire.
16. **Chapter 16 — Transaction Management**: Nested blocks and exception handlers illustrate transaction boundaries and partial rollback.
17. **Chapter 17 — Aggregates**: Design a state type, a transition function and a final function for a custom aggregate.
18. **Chapter 18 — Listen and Notify**: Observe notifications across sessions and use the TCN extension to report table changes.
19. **Chapter 19 — PL/pgSQL Essential Extensions**: Install plprofiler and plpgsql_check to locate expensive statements and potential coding errors.
