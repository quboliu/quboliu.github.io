---
title: "Go Cookbook"
subtitle: "Expert Solutions for Commonly Needed Go Tasks"
oneLiner: "Neighboring recipes compare representations and processing strategies for tasks ranging from reading CSV records to finding shortest paths."
prerequisites: "Ability to use Go functions, slices, maps, and structs."
readingApproach: "Compare the Chapter 8 readers on a file with a header. Then read the heap and shortest path recipes in Chapter 14 together."
sourceDigest: "ce31f87f1928c6ef1457e3d6799b748377ca08fa9b748514b9fcac206eb249f2"
---

## Extended Abstract

Previewing ten records, loading each row into a struct, and reading an entire table unchanged all call for different approaches to the same file. Reading everything before taking the first ten rows may produce the right answer, yet both waiting time and memory use grow with the file. Chang separates these closely related tasks so readers can compare the choices.

Modules, errors, and logging lead into functions, strings, and general I/O. Separate chapters cover CSV, JSON, and binary formats. Moving the same information between formats forces a fresh decision about where records end and how fields correspond. Data structures shift attention to the order of operations. Images, networking, and web applications supply further uses for these techniques.

A recipe poses a problem, gives a short solution, and then discusses it. Heaps and graphs initially appear as independent problems in Chapter 14. A priority queue brings them together when the task becomes finding a shortest path through a weighted graph. The earlier minimum heap can supply the candidate with the smallest current distance each time the algorithm needs one.

## Key Pillars

- **Record boundaries** A quoted field may contain a newline. Letting a CSV parser read a complete record preserves fields that span physical lines.
- **Field mapping** Turning a row of strings into a struct requires decisions about column positions, target types, and how to handle failed conversions.
- **Stream decoding** A decoder can consume successive JSON documents individually. The caller finishes processing each value before asking for the next.
- **Priority queues** With nonnegative edge weights, ordering candidates by tentative distance lets the search advance from the nearest available vertex.

## Distinctive Value & Scope

Look up one operation and read a few pages on either side for useful variations. The algorithm recipes emphasize executable representations and operations. An algorithms text can supply proofs of correctness and a more systematic comparison of complexity.
