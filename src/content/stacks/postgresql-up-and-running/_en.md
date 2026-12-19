---
title: "PostgreSQL: Up and Running"
subtitle: "A Practical Guide to the Advanced Open Source Database"
oneLiner: "Explore PostgreSQL types, tools, and extensions through runnable examples that progress from connecting to a server to querying external files."
prerequisites: "Basic SQL and the ability to create a local test database."
readingApproach: "Inspect objects with the psql commands in Chapter 3, then try lateral joins in Chapter 7 and foreign tables in Chapter 10."
sourceDigest: "b2267f6a27c051655e314650d6eba236444acc34016ab2b48e5799fe88fc8221"
---

## Book Abstract

A list of developers arrives as a text file with a vertical bar between each name and company. How much import code does it take to query the list? In the final chapter Regina Obe and Leo Hsu define two columns, identify the header and specify a delimiter. They can then query the file much as they would an ordinary table. The example brings together schemas, column types, extensions and query syntax introduced in earlier chapters.

The third edition starts by distinguishing an instance from a database and a schema. Readers inspect objects from the command line and through a graphical client. Choosing a column type leads to questions about which errors a constraint can prevent and which operations an index can accelerate. A deliberately broken lateral join exposes the limits of column visibility inside a subquery. Changing one keyword lets readers observe the difference directly. Later chapters cover functions, plans, replication and external data. Readers coming from another relational system can try each feature independently. The administration screens and replication procedures reflect PostgreSQL around the time of version 10.

## Mental Models

- **Resolve a name**: Check the connection, search path and schema before inspecting the definition and privileges of the resolved object.
- **Choose types by operation**: List the time comparisons, overlap tests or document searches required before choosing column types.
- **Learn from a failing query**: Keep the failing statement and change one construct at a time to relate errors and results to scope.

## Core Theses

- **Search paths resolve names**: Schemas can contain identically named tables. An unqualified reference resolves to the first matching table on the path.
- **Constraints apply across clients**: Unique and foreign key constraints enforce common rules across programs writing the same table.
- **Windows retain detail**: A window can assign ranks or running totals within a partition while retaining individual rows.
- **Foreign tables share SQL syntax**: Column definitions describe the rows. The wrapper determines how to fetch them and whether writes are possible.

## Chapter Guide

1. **Chapter 1 — The Basics**: Identify objects, services, administration tools and drivers involved in a connection.
2. **Chapter 2 — Database Administration**: Manage connections, roles, privileges, extensions and backups.
3. **Chapter 3 — psql**: Inspect objects with meta-commands and compare interactive work with scripted output.
4. **Chapter 4 — Using pgAdmin**: Explore tables and grants in the browser and read a graphical plan.
5. **Chapter 5 — Data Types**: Test operators on numbers, text, dates, arrays, ranges and documents.
6. **Chapter 6 — Tables, Constraints, and Indexes**: Define integrity rules and choose indexes for frequent lookups.
7. **Chapter 7 — SQL: The PostgreSQL Way**: Combine views, lateral joins, windows and common table expressions in multi-stage queries.
8. **Chapter 8 — Writing Functions**: Compare parameters, return values and control flow across three function languages.
9. **Chapter 9 — Query Performance Tuning**: Use plans and statement statistics to evaluate rewrites and parallel execution.
10. **Chapter 10 — Replication and External Data**: Compare replication with access through foreign tables over files and remote databases.
