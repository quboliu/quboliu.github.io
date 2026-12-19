---
title: "How does Hash Join work in PostgreSQL and its derivates"
oneLiner: "Trace three students and four scores through a hash join to see how memory pressure and distribution keys move rows."
prerequisites: "Familiarity with SQL joins, hash tables, and scan nodes in query plans."
readingApproach: "Work out four joins on the rows from slide 5. Trace each row through the batch diagrams and the Greenplum plan."
sourceDigest: "37f21839847db1f508411610c929b71b0700590902ac61d85a8f43e54274273d"
---

## Extended Abstract

Jack has two scores, Ariel has none, and one score refers to a student missing from the roster. With just three students and four scores, Yao creates repeated matches and unmatched rows on both sides. Working out the expected results by hand gives the audience a way to decide exactly when the executor may stop looking for another match.

The slides first build a hash table on one input and probe it with rows from the other. When the table outgrows memory, a hybrid hash join keeps the current batch in memory and writes later batches to temporary files. Processing resumes with the corresponding pair of inputs for each batch. If actual sizes exceed estimates, the executor can revise its partitioning while the query runs.

The Greenplum examples distribute the same tables across several workers. Distributing scores by student identifier puts both of Jack’s scores on the worker that owns his student row under a compatible policy. Distributing them by the identifier of the score itself leaves the SQL unchanged but introduces data movement between workers.

## Key Pillars

- **Semi joins** can accept a student on the first qualifying score. A second score does not produce a second copy of the student.
- **Anti joins** emit a candidate only after ruling out every possible match. The first match suffices to discard it.
- **Batch growth** divides rows that previously belonged together. Doubling the batch count can move records that have already gone to disk.
- **Skew handling** uses frequent values on the probe side to prioritize keys for memory, reducing temporary file traffic for popular values.

## Distinctive Value & Scope

The sequence of diagrams showing successive batch doublings lets readers trace the extra work caused by a size estimate that proves too small. This talk documents a 2019 implementation. The closing state machine offers a starting point for reading executor code, while parallel joins receive only a passing mention.
