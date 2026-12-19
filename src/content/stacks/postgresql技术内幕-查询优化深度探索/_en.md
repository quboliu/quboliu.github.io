---
title: "PostgreSQL Internals: A Deep Dive into Query Optimization"
oneLiner: "Follow equivalent transformations and competing access paths to understand why the optimizer selected a particular execution plan."
prerequisites: "Comfort reading plans, relational algebra, indexes, and C."
readingApproach: "Test rewrites with students and scores. Change the distribution of the test tables and compare scan and join paths."
sourceDigest: "bd2c7c713422035bac3ca9351cf8648c44764385714afbaa93795dd2581ac435"
---

## Book Abstract

A query contains a subquery, but the plan shows only a join. Another query still uses a sequential scan after someone builds an index on the filter column. Zhang Shujie separates two questions. Which transformations preserve the meaning of the query tree? Which ways of retrieving the data are available, and how much does the optimizer expect each to cost?

Logical optimization processes expressions and subqueries, then uses predicates, outer join constraints, and equivalence relationships to reduce intermediate results. Physical optimization begins with individual tables. Statistics suggest how many rows will survive each filter. The planner builds scan paths, combines smaller sets of relations into larger ones, compares join methods, and deals with operations such as grouping and sorting.

The author changes examples halfway through the argument. Students, courses, scores, and teachers make it easy to ask whether a rewrite lost a student with no grades. During path search, tables and columns have short, abstract names. Attention shifts to how row counts, ordering, and costs change with the join sequence. The examples follow PostgreSQL 10.0. When investigating a slow query, distinguish a path the planner never generated from one it considered too expensive.

## Mental Models

- **Test rewrites with counterexamples**: Add a student without grades and two identical scores. Check nulls and multiplicity after each rewrite.
- **Separate generation from pruning**: For a missing index path, check which clauses could produce it and where competing candidates were compared.
- **Track sets of relations**: For each joined subset, record cardinality, ordering and required outer values before considering the next join.

## Core Theses

- **Outer joins**: A left join preserves a left row when no right row matches. Moving a condition from the join to the final filter may discard the rows extended with nulls.
- **Equivalence classes**: If two inner join keys are equal and one equals a constant, the planner can infer a filter on the other.
- **Selectivity**: The planner estimates the fraction of rows a condition retains. An underestimate can make repeated visits to the inner table look deceptively cheap.
- **Output order**: An ordered scan can eliminate a later sort. The value of a scan path depends in part on whether a parent node can use that ordering.

## Chapter Guide

1. **Chapter 1 — Overview**: Map logical and physical optimization to source files and the two sets of sample tables.
2. **Chapter 2 — Query Trees**: Follow variables, range table entries and join expressions to resolve column references.
3. **Chapter 3 — Logical Optimization by Rewriting**: Examine when pulling up subqueries, simplifying expressions and removing outer joins preserve results.
4. **Chapter 4 — Logical Optimization by Decomposition**: Build relation descriptors, infer restrictions from equivalence classes and check limits on predicate movement and lateral references.
5. **Chapter 5 — Statistics and Selectivity**: Common values and histograms supply estimates for equality and range predicates.
6. **Chapter 6 — Scan Paths**: Compare startup and total costs for sequential, index and bitmap scans on a base table.
7. **Chapter 7 — Dynamic Programming and Genetic Algorithms**: Building larger relation sets and evolving join orders offer different search costs as table counts grow.
8. **Chapter 8 — Join Paths**: Check join legality and compare nested loop, merge and hash paths by cost and useful properties.
9. **Chapter 9 — Non-SPJ Optimization**: Set operations, grouping and sorting impose new requirements on the paths below them.
10. **Chapter 10 — Generating an Execution Plan**: Convert the selected path into plan nodes recursively, then clean up the tree and fix expression references.
