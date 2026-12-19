---
title: "PostgreSQL: Up and Running"
subtitle: "A Practical Guide to the Advanced Open Source Database"
oneLiner: "Explore PostgreSQL types, tools, and extensions through runnable examples that progress from connecting to a server to querying external files."
prerequisites: "Basic SQL and the ability to create a local test database."
readingApproach: "Inspect objects with the psql commands in Chapter 3, then try lateral joins in Chapter 7 and foreign tables in Chapter 10."
sourceDigest: "c14d8f3c526c002fdb678ba41fc0c1aa3413c74121cd8b89bbee8850358c26ed"
---

## Extended Abstract

Given a pipe-delimited list of developers, do you need an import program before you can query names and companies? Near the end of the book, Regina Obe and Leo Hsu define two columns, tell PostgreSQL about the header and delimiter, and query the file like an ordinary table. The example brings together several skills developed along the way.

The authors establish how servers, databases, and schemas relate, introduce roles and backups, and explore existing objects through command-line and graphical tools. They move from what a column can hold to what a table can enforce, bringing arrays, documents, constraints, and indexes into queries. Functions and execution plans help readers examine where computation happens and what it costs. The final chapter extends the range of data sources to other servers and files.

The lesson on lateral joins begins with a statement that fails. A year in a census facts table determines which category of indicators a subquery on the right should select. That subquery cannot see the year on the left. Adding LATERAL lets it refer to the current left row. Comparing the two runs reveals exactly where the column reference becomes valid.

## Key Pillars

- **Schemas** supply namespaces for tables and functions. When names overlap, the search path explains which object an unqualified reference selects.
- **Data types** determine the operations available on a column. A binary JSON document supports queries on internal keys and values as well as suitable indexes.
- **Window functions** let each row draw on its group for rankings or statistics while retaining the individual records for further processing.
- **Foreign tables** separate column definitions from access methods. Queries use familiar SQL while a foreign data wrapper handles the reads.

## Distinctive Value & Scope

This third edition suits developers bringing experience from another database who want to try several features quickly. It covers PostgreSQL through version 10. Its administration interfaces and replication instructions reflect that release, and a deeper investigation of the optimizer calls for additional material.
