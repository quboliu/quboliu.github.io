---
title: "How does Hash Join work in PostgreSQL and its derivates"
oneLiner: "Trace three students and four scores through a hash join to see how memory pressure and distribution keys move rows."
prerequisites: "Familiarity with SQL joins, hash tables, and scan nodes in query plans."
readingApproach: "Work out four joins on the rows from slide 5. Trace each row through the batch diagrams and the Greenplum plan."
sourceDigest: "71fa3120b2c59d1d2900d9b69401159be993947ab25993d1af6b83918456c111"
---

## Book Abstract

Three students and four scores are enough to distinguish several kinds of join. Jack has two scores, Tom has one, and Ariel has none. One score belongs to a student missing from the roster. An inner join returns three rows. A full outer join keeps both unmatched records as well. Ask only who took an exam and Jack should appear just once.

Yandong Yao turns those results into a sequence of executor decisions. Students enter hash buckets and scores probe them one at a time. When the build side exceeds the memory budget, both inputs need a common rule for assigning rows to batches. The first batch stays in memory while later batches go to temporary files. Underestimating the size can force the executor to increase the batch count and move some rows again.

On Greenplum the question becomes whether a student and the corresponding scores even reach the same machine. Two distribution choices expose the cost of moving data between segments. A final state diagram connects bucket scans, null extension, and transitions between batches in the implementation presented in 2019.

## Mental Models

- **Predict the output**: Mark repeated matches and unmatched rows on each side and write out the required result for each join.
- **Follow one score**: Identify the segment, batch, and bucket where a score looks for its student and explain each choice.
- **Resume the loop**: Pause when the executor returns a row. Should the next call resume this bucket or fetch another probe row?

## Core Theses

- **Semantics determine stopping**: One qualifying match settles a semi join. An anti join can emit a row only after ruling out every match.
- **Buckets and batches serve different purposes**: Buckets narrow a search. Batches bound resident data and must keep equal keys together across inputs.
- **Batch growth adds I/O**: Doubling sends some current rows to future batches, where uneven distribution can trigger further splits.
- **Frequent probes merit special handling**: Keeping build rows for common outer values in the first batch saves many probe rows a trip to disk.
- **Placement governs network traffic**: Distributing both tables by their own IDs can separate scores from students because the IDs denote different things.

## Chapter Guide

1. **Slides 2–8 — JOIN Types and Algorithms**: Compare results on the roster and scores before considering nested loops, merge joins, and hash joins.
2. **Slides 9–16 — Build and Probe**: Walk through inner and full joins, distinguish SQL sides from physical inputs, and trace semi and anti joins.
3. **Slides 17–26 — Hybrid Hash Join and Batch Growth**: Relate row counts, widths, and memory to sizing and trace redistribution when batch zero overflows.
4. **Slides 27–30 — Skew Optimization and Parallel Join**: Build and probe a special table for frequent outer values before the transition to parallel joins.
5. **Slides 31–39 — Hash Join in Greenplum**: Switch score distribution from student ID to score ID and locate intersegment transfers in the plan.
6. **Slides 40–41 — Hash Join State Machine**: Follow the branches for fetching a probe row, scanning a bucket, emitting unmatched tuples, and switching batches.
