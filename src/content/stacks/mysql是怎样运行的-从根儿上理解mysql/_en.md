---
title: "How MySQL Works"
subtitle: "Understanding MySQL from the Ground Up"
oneLiner: "Build an index tree from a record’s byte layout, then use it to reason about query cost and transaction visibility."
prerequisites: "Basic SQL for reading and modifying rows."
readingApproach: "Redraw the records and pages in Chapters 4 through 6, then use one table to test access methods and execution plans."
sourceDigest: "6eea882e291af65c507adc0bf4bda627ecd1497094d4c542a794c1a4c169c080"
---

## Extended Abstract

In what order does a table store its records? If a new key falls between two existing keys, must everything after it move? The author begins with a table readers can create themselves. Each field becomes a sequence of bytes, and the diagrams gradually add the information MySQL needs to locate, link, and identify records.

Once records fill a page, the next problem is finding the right page. A directory of pages eventually fills a page of its own and needs another directory above it. The resulting tree becomes a tool for estimating query cost. Readers can compare scanning a table in order with repeatedly fetching complete rows through a secondary index, then examine how the optimizer chooses a join order.

The transaction chapters zoom back in on a single record. In a sample table, a hero changes names several times. Rollback pointers link the history of those changes. Label each change with its transaction and list the transactions still active when the read view was created. The diagram now supplies the information needed to determine which name the reader sees.

## Key Pillars

- **Record formats** use lengths for variable fields and a bitmap for nulls to locate columns. Even the decision to allow nulls affects record overhead.
- **Page directories** divide records into groups. A binary search among slots followed by a short walk through a group avoids scanning the entire page.
- **Composite indexes** order keys by successive columns. Fixing the leading column makes it easier to use the order of the next column to narrow a scan.
- **Consistent reads** test versions against a read view. Read Committed and Repeatable Read create views at different times, which can change the outcome of successive queries.

## Distinctive Value & Scope

The diagrams are particularly useful for anyone picturing an index as a simple sorted copy of a table. The book assumes basic SQL and concentrates on how the engine works. Conceptual database design, normalization, and modeling a complete application lie outside its scope.
