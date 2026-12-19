---
title: "Essential PostgreSQL"
subtitle: "Your guide to database design, query optimization, and administration"
oneLiner: "Learn what each PostgreSQL command affects by inspecting results and errors from table creation through transactions, privileges, and triggers."
prerequisites: "Basic familiarity with a terminal or a graphical database client."
readingApproach: "Practice joins with the Northwind diagram, keep failed statements for error code lookup, and then tackle the exercises."
sourceDigest: "81f42a83315b1d2378090972b43b648fdff55109c5009257691911fb96c96cb9"
---

## Book Abstract

Why might a new table accept a mandatory column while an existing table rejects the same definition? This introduction turns commands into small, repeatable experiments. Readers create databases from a shell and a graphical interface, inspect schemas and column types, and watch constraints reject invalid writes. The contents of a table before a command runs often matter as much as the statement itself.

The exercises follow the jobs that different parts of SQL perform. Expressions handle missing values, conversions, and grouped totals. Inserts, updates, and deletes can report the rows they affect through a returning clause. Subqueries, joins, and recursion extend the exercises across tables. With transactions and privileges the questions change again. When does a change take effect, how far can it be undone, and would another role be able to issue the same command?

The final group of exercises combines statements in anonymous blocks, procedures, and functions. Triggers demonstrate how a change can invoke further work automatically. A closing survey of backup, restoration, and troubleshooting introduces administrative duties. Appendices supply a sample database and error codes for revisiting failed experiments.

## Mental Models

- **Inspect before and after**: Compare column definitions and existing rows separately to distinguish metadata changes from data changes.
- **Test counterexamples**: Try missing, duplicate, and out-of-range values and identify the rule behind each error.
- **Change identities**: Repeat a statement as the owner and a restricted role to locate the relevant privilege.

## Core Theses

- **Defaults and nullability differ**: A default supplies an omitted value. A separate constraint rejects an explicit null.
- **Filter at the right level**: WHERE selects input rows and HAVING selects groups after aggregation.
- **Stored results age**: A view retains a query definition while a materialized view retains results that can fall behind base tables.
- **Savepoints allow partial rollback**: Earlier work survives rollback to a savepoint and still depends on the enclosing commit.

## Chapter Guide

1. **Chapter 1 — Get Started with PostgreSQL**: Review system features and install a working environment.
2. **Chapter 2 — Working With Database**: Create databases through psql and pgAdmin and identify the target of a drop command.
3. **Chapter 3 — Working With Schema and Table**: Import a database and inspect tables, column sizes, and types within schemas.
4. **Chapter 4 — Managing Table and Datatype**: Define typed columns and explore full-text search.
5. **Chapter 5 — Understanding Constraints**: Test checks, uniqueness, nullability, primary keys, and exclusion alongside defaults and identity columns.
6. **Chapter 6 — Alter Table Structure**: Add, drop, or rename columns and introduce defaults and checks on existing tables.
7. **Chapter 7 — Displaying Data from Database Tables**: Shape results with aliases, conditionals, and casts while handling nulls and JSON fields.
8. **Chapter 8 — PostgreSQL Clauses and Operators**: Combine pattern matching, deduplication, sorting, and grouping with row and group filters.
9. **Chapter 9 — Adding Data to Tables**: Insert individual rows, batches, or query results and retrieve the inserted values.
10. **Chapter 10 — Updating and Deleting Rows**: Update arrays and documents, inspect deleted rows, and handle insert conflicts.
11. **Chapter 11 — Fetching Data using Subquery and Joins**: Express relationships through joins and subqueries and traverse levels with recursive CTEs.
12. **Chapter 12 — Increasing Performance Using Index and View**: Compare partial indexes, views, and materialized views and test view check options.
13. **Chapter 13 — Transaction Control Language**: Set and release savepoints between writes and compare commit with rollback.
14. **Chapter 14 — Data Control Language Commands**: Create roles and grant or revoke privileges at different object levels.
15. **Chapter 15 — Anonymous Block and Postgres Procedure**: Traverse results with variables, loops, and cursors and handle exceptions in procedures.
16. **Chapter 16 — Postgres Stored Functions and Triggers**: Contrast scalar and set returns and explore parameter modes, overloading, and triggers.
17. **Chapter 17 — Administrator’s Responsibilities**: Extend restoration exercises to migration, troubleshooting, and access management.
