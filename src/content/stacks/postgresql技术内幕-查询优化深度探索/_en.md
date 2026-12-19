---
title: "PostgreSQL Internals: A Deep Dive into Query Optimization"
oneLiner: "Follow equivalent transformations and competing access paths to understand why the optimizer selected a particular execution plan."
prerequisites: "Comfort reading plans, relational algebra, indexes, and C."
readingApproach: "Test rewrites with students and scores. Change the distribution of the test tables and compare scan and join paths."
sourceDigest: "3b0088e763e714bce79e340435e045f17f9ea0b42961a051683003b834058713"
---

## Extended Abstract

A query contains a subquery, but the plan shows only a join. Another query still uses a sequential scan after someone builds an index on the filter column. Zhang Shujie separates two questions. Which transformations preserve the meaning of the query tree? Which ways of retrieving the data are available, and how much does the optimizer expect each to cost?

Logical optimization processes expressions and subqueries, then uses predicates, outer join constraints, and equivalence relationships to reduce intermediate results. Physical optimization begins with individual tables. Statistics suggest how many rows will survive each filter. The planner builds scan paths, combines smaller sets of relations into larger ones, compares join methods, and deals with operations such as grouping and sorting.

The author changes examples halfway through the argument. Students, courses, scores, and teachers make it easy to ask whether a rewrite lost a student with no grades. During path search, tables and columns have short, abstract names. Attention shifts to how row counts, ordering, and costs change with the join sequence.

## Key Pillars

- **Outer joins** preserve a left row when no right row matches. Moving a condition from the join to the final filter may discard the rows extended with nulls.
- **Equivalence classes** can let the planner infer an early filter on one table when two inner join keys are equal and the other key equals a constant.
- **Selectivity** translates a condition into an expected row count. An underestimate can make repeated visits to the inner table look deceptively cheap.
- **Output order** can eliminate a later sort. The value of a scan path depends in part on whether a parent node can use that ordering.

## Distinctive Value & Scope

The PostgreSQL 10.0 source grounds the account of how candidates enter and leave consideration. When investigating a slow query, distinguish a path the planner never generated from one it considered too expensive. Check the search rules and cost parameters of the release under investigation.
