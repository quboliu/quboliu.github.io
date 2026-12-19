---
title: "Algorithms"
oneLiner: "Runnable Java programs, operation counts, and doubling experiments let readers test predictions about performance as inputs grow."
prerequisites: "Basic Java, arrays, objects, and recursion."
readingApproach: "Repeat the doubling experiment for ThreeSum, then count array accesses in three implementations of union-find."
sourceDigest: "12ea5f5066cfe421dd7640154f1a8bc4f4e69182a21cefec6681e9528aae03df"
---

## Book Abstract

How much longer will a program run when its input doubles? To count triples whose values sum to zero, the simplest program chooses three distinct positions in turn. If the addition and test inside the three nested loops account for most of the time, doubling the input should multiply the running time by roughly eight. Readers can time the program on their own machines and return to the loops to explain the measurements.

Robert Sedgewick and Kevin Wayne use bags, queues, and stacks to show how an interface specifies what clients can do. Sorting, searching, graphs, and strings follow, bringing earlier structures back into use. A priority queue can sort items or help a graph algorithm select the next edge. A symbol table maps names to integers so that graph routines can keep numbering vertices with integers.

The dynamic connectivity study at the end of Chapter 1 compresses this method into a few arrays. Quick-find gives every site in a component the same identifier, so a union may scan the entire array. Quick-union makes each site point to a parent, shifting work to the search for roots. Choosing which root to attach by tree size then limits how quickly paths grow. The final chapter applies these tools to collision simulation and explores why some problems resist efficient solutions.

## Mental Models

- **Pick a countable operation**: Count comparisons and exchanges in sorting and array accesses in union-find.
- **Test predictions by doubling**: Hold the input distribution fixed and compare successive doubling ratios.
- **Trace an interface across applications**: Identify what leaves a priority queue in sorting, graph search and collision simulation.

## Core Theses

- **Triple enumeration grows cubically**: Doubling the input asymptotically multiplies the number of distinct index triples by eight.
- **Weighting limits tree height**: Attaching the smaller tree to the larger at least doubles the component size for nodes that gain depth.
- **Order enables range queries**: An ordered symbol table can enumerate keys starting at a lower bound.
- **Shared prefixes save work**: After grouping by character, recursive sorts can skip the established prefix.

## Chapter Guide

1. **Chapter 1 — Fundamentals**: Develop an analysis method through Java data types, timing and dynamic connectivity.
2. **Chapter 2 — Sorting**: Compare elementary sorts, mergesort and quicksort before deriving heapsort.
3. **Chapter 3 — Searching**: Implement symbol tables with search trees, balanced trees and hashing. Insert keys in sorted order to expose the effect of tree height on lookup.
4. **Chapter 4 — Graphs**: Move from directed and undirected traversal to spanning trees and shortest paths. Breadth-first search groups vertices by edge count. Once edge costs vary, the route with the fewest edges may cost more than a longer one.
5. **Chapter 5 — Strings**: Connect character sorting and tries to substring search, regular expressions and compression.
6. **Chapter 6 — Context**: Explore collision simulation, B-trees, suffix arrays and flow before reductions and intractability.
