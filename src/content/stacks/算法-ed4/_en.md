---
title: "Algorithms"
oneLiner: "Runnable Java programs, operation counts, and doubling experiments let readers test predictions about performance as inputs grow."
prerequisites: "Basic Java, arrays, objects, and recursion."
readingApproach: "Repeat the doubling experiment for ThreeSum, then count array accesses in three implementations of union-find."
sourceDigest: "6fbd217fd9d6aed2a543144beee5bcb60bfe0cb926642325f5158c65fc6ae84b"
---

## Extended Abstract

How much longer will a program run when its input doubles? To count triples whose values sum to zero, the simplest program chooses three distinct positions in turn. If the addition and test inside the three nested loops account for most of the time, doubling the input should multiply the running time by roughly eight. Readers can time the program on their own machines and return to the loops to explain the measurements.

Robert Sedgewick and Kevin Wayne use bags, queues, and stacks to show how an interface specifies what clients can do. Sorting, searching, graphs, and strings follow, bringing earlier structures back into use. A priority queue can sort items or help a graph algorithm select the next edge. A symbol table maps names to integers so that graph routines can keep numbering vertices with integers.

The dynamic connectivity study at the end of Chapter 1 compresses this method into a few arrays. Quick-find gives every site in a component the same identifier, so a union may scan the entire array. Quick-union makes each site point to a parent, shifting work to the search for roots. Choosing which root to attach by tree size then limits how quickly paths grow.

## Key Pillars

- **Cost models** begin with a countable operation. Sorting invites separate counts of comparisons and exchanges, while union-find suggests counting array accesses.
- **Doubling experiments** estimate growth from the ratio of successive timings. Repeating measurements helps reveal the effects of input distribution and machine load.
- **Ordered symbol tables** support range queries as well as lookup by key, giving a concrete way to assess the benefits of maintaining order.
- **String sorting** can exploit individual characters to group keys with common prefixes and avoid repeatedly comparing the same leading characters.

## Distinctive Value & Scope

The companion website supplies code and data for comparing local measurements with the curves in the book. Experiments can expose factors missing from a cost model. Establishing a worst case requires looking beyond a handful of inputs to the loop bounds and the properties maintained by each data structure.
