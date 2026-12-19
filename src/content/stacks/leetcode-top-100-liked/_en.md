---
title: "LeetCode Hot 100 Bilingual Workbook"
oneLiner: "One hundred bilingual problems separate statements, scratch work, and Go solutions so readers can derive the state each answer requires."
prerequisites: "Read Go slices, maps, and recursive functions, and know the basics of linked lists and binary trees."
readingApproach: "Solve Problems 1 and 560 independently, then compare what the values in their hash tables represent."
sourceDigest: "cd898b61ba1f646fdd400e6945900823967e42c028ebfa1cb704a031e307a0b9"
---

## Book Abstract

Two Sum asks for two indices. Subarray Sum Equals K asks how many contiguous intervals reach a target. Both solutions look up a difference during a scan. One can store a position for each number, while the other needs the frequency of every previous prefix sum. Solving them together shows how much the last sentence of a problem can change a program.

Compiled by quboliu, this workbook groups a hundred LeetCode problems by technique. Each English passage sits beside its Chinese translation in reading order, with a single set of examples and diagrams. Readers can check the conventions for indices, duplicate values, and outputs in both languages, trace pointers or queues on the scratch page, and then consult the Chinese explanation and Go implementation.

Consider Sliding Window Maximum. The deque stores indices. When a new number arrives, smaller or equal values at the back can go because the newcomer is at least as large and will remain in the window longer. At the front, an index expires when it falls outside the window. Giving a separate reason for each deletion explains why the front always identifies a maximum. The scratch pages preserve the reasoning behind each update. Checking runtime behavior still requires running the code on test inputs.

## Mental Models

- **Read the return type first**: Compare pair lookup with subarray counting to choose indices or frequencies.
- **Draw one update**: Draw links before and after reversal to check that the suffix remains reachable.
- **Justify each deletion**: Write separate tests for expiration at the front and domination at the back.

## Core Theses

- **Lookup precedes insertion**: Looking only among earlier indices prevents pairing an element with itself.
- **The empty prefix counts once**: Seeding the frequency of zero includes ranges starting at the first element.
- **Marking prevents revisits**: Flooding land before visiting its four neighbors processes each land cell once.
- **Unreachable differs from free**: Zero requires no coins while an impossible target returns negative one.

## Chapter Guide

1. **Hash Tables (Exercises 1–3)**: Index complements, letter counts and starts of consecutive runs.
2. **Two Pointers (Exercises 4–7)**: Compare pointer moves for containers, triplets and moving zeros.
3. **Sliding Window (Exercises 8–9)**: Maintain unique characters or fixed-width letter counts.
4. **Substrings (Exercises 10–12)**: Compare minimum covers, sliding maxima and subarray sum counts.
5. **Arrays (Exercises 13–17)**: Use placement, interval merging and prefix and suffix products.
6. **Matrices (Exercises 18–21)**: Track boundaries in rotation, spiral traversal, zeroing and search.
7. **Linked Lists (Exercises 22–35)**: Trace node identity through group reversal, cycle entry and LRU eviction.
8. **Binary Trees (Exercises 36–50)**: Separate the returned branch length from a diameter through the current node.
9. **Graph Theory (Exercises 51–54)**: Identify neighbors in islands, prerequisites, tries and spreading rot.
10. **Backtracking (Exercises 55–62)**: Choose and undo placements in queens and word search.
11. **Binary Search (Exercises 63–68)**: Compare boundary searches with finding the ordered side of a rotated array.
12. **Stacks (Exercises 69–73)**: Contrast nesting in parentheses with monotonicity in daily temperatures.
13. **Heaps (Exercises 74–76)**: Choose what the root represents for ranks, frequencies and running medians.
14. **Greedy Algorithms (Exercises 77–80)**: Set boundaries using jump reach and last occurrences of letters.
15. **Dynamic Programming (Exercises 81–90)**: Compare transitions for robbery, coin change and equal partition.
16. **Multidimensional Dynamic Programming (Exercises 91–95)**: Index solutions by grid coordinates or pairs of prefix lengths.
17. **Techniques (Exercises 96–100)**: Exploit ordering, XOR and cycles in permutation and duplicate problems.
