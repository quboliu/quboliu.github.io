---
title: "Data Structures & Algorithms in Go"
oneLiner: "Jain uses alternative Go solutions to the same search problem to compare sorting costs, extra storage, and passes over the input."
prerequisites: "Basic algebra and the ability to read Go functions, loops, and slices."
readingApproach: "Start with Example 5.17 in Chapter 5. Test each variant on repeated values and on inputs with no solution."
sourceDigest: "2348a3f19332e6641cd6c2944687a41c8b60bfb3108e95aafc1274d30147d065"
---

## Book Abstract

Does an array contain two numbers that add up to a target? Pick one number and try every element after it. When the outer loop moves on, the next search benefits very little from all those earlier comparisons. Hemant Jain uses short problems like this to ask how a program could organize what it has seen so that the next query takes less work.

After introducing Go and showing how to estimate running time, Jain walks through a sequence of decisions that precede a working solution. Read the constraints, generate ideas, estimate costs, write code, and test it. A survey of abstract data types supplies a vocabulary of operations. The chapters on searching and sorting then ask when imposing order on the input will save enough work to justify the initial expense.

Chapter 5 puts several solutions to the pair problem side by side. In sorted order, if the two endpoints sum to less than the target, the smaller endpoint cannot succeed with any other partner either. A hash table offers another route. Look up the complement of each value as it arrives. Trying two equal values reveals whether a procedure accidentally allows one position to serve twice. The closing designs for short links and friend suggestions shift attention to requirements and scale.

## Mental Models

- **Work backward from the result**: Change a pair test to an index query and check what survives sorting.
- **Count the whole procedure**: Vary the query count while tracking setup time, lookup time and storage.
- **Trace edge cases**: Trace termination and pointer movement on empty, singleton and duplicate inputs.

## Core Theses

- **Order eliminates pairs**: If the extreme pair falls short, no remaining partner can rescue the minimum.
- **Lookup saves rescanning**: Looking up the complement before insertion prevents self-pairing.
- **Stock spans take linear time**: Each index enters once and a popped index never returns.
- **Cache keys must capture the state**: Subproblems can share an answer when their remaining choices and objective coincide.

## Chapter Guide

1. **Chapter 0 — How to Use This Book**: Compare preparation plans for different interview deadlines.
2. **Chapter 1 — Introduction – Programming Overview**: Express small algorithms with Go types and functions.
3. **Chapter 2 — Algorithms Analysis**: Derive running times from loop counts and bound their growth.
4. **Chapter 3 — Approach to Solve Algorithm Design Problems**: Filter ideas by constraints before estimating costs, coding and testing.
5. **Chapter 4 — Abstract Data Type & Go Collections**: Distinguish stacks, queues, trees and dictionaries by their operations.
6. **Chapter 5 — Searching**: Compare enumeration, sorting and hashing for pair searches.
7. **Chapter 6 — Sorting**: Track how exchanges, merges and key counts place elements.
8. **Chapter 7 — Linked List**: Trace head and successor links through insertions and deletions.
9. **Chapter 8 — Stack**: Use stock spans to discard earlier prices dominated by a new quote.
10. **Chapter 9 — Queue**: Trace which items await service after each enqueue and dequeue.
11. **Chapter 10 — Tree**: Extend binary search trees to a study of range queries and balancing.
12. **Chapter 11 — Priority Queue**: Restore the extreme element at the root by sifting through a heap.
13. **Chapter 12 — Hash-Table**: Follow insertion and lookup when keys collide.
14. **Chapter 13 — Graphs**: Build on traversal to study topological order, spanning trees and shortest paths.
15. **Chapter 14 — String Algorithms**: Compare finding a pattern in text with looking up a whole word.
16. **Chapter 15 — Algorithm Design Techniques**: Classify strategies by how they split problems and narrow searches.
17. **Chapter 16 — Brute Force Algorithm**: Count candidates and estimate the work of testing each.
18. **Chapter 17 — Greedy Algorithm**: Examine which options remain after each greedy commitment.
19. **Chapter 18 — Divide-and-Conquer, Decrease-and-Conquer**: Apply the master theorem to subproblem sizes and combination costs.
20. **Chapter 19 — Dynamic Programming**: Identify repeated calls and store answers in dependency order.
21. **Chapter 20 — Backtracking**: Undo infeasible choices before exploring sibling branches.
22. **Chapter 21 — Complexity Theory and NP Completeness**: Use decision problems and reductions to distinguish P, NP and NP-hardness.
23. **Chapter 22 — Interview Strategy**: Prepare a résumé, behavioral answers and technical solutions.
24. **Chapter 23 — System Design**: Explore scaling decisions for friend recommendations and short links.
