---
title: "Data Structures in C++"
oneLiner: "Deng follows data through C++ interfaces to connect storage layout and operation costs with the correctness of an algorithm."
prerequisites: "Read C++ templates, pointers, and inheritance, and know recursion and elementary asymptotic notation."
readingApproach: "Compare insertion in vectors and lists. Then read Chapter 6 on priority-first search alongside Exercise 10-16."
sourceDigest: "cd337b292b07d7f9192ae79d0b6044fb7b55a20b95a8aed94e75c94e245cd1df"
---

## Book Abstract

How much does it cost to find a position in a sorted sequence, and how much to make room there? A vector supports direct access by rank, so binary search locates the position quickly. The remaining elements still have to move. With a list, changing a few links suffices once the target node is available, but locating that node may require walking from the head. Junhui Deng uses the two costs to show why the starting conditions matter.

Vectors and lists lead to stacks and queues, which in turn support tree traversals and graph searches. In a search tree, order tells us which way to go, and height limits how far we might travel. Advanced search trees, dictionaries, and priority queues organize data around access patterns, lookup by key, and repeated extraction of an extreme value.

Chapter 6 fits several graph algorithms into a priority-first search framework. When growing a minimum spanning tree, each candidate vertex records the lightest edge joining it to the tree. For shortest paths from a source, the candidate cost also includes the distance already traveled to the start of that edge. Tabulating both values on one graph reveals how the same selection procedure grows different trees. The closing chapters on string matching and sorting ask which comparisons can inform later decisions.

## Mental Models

- **Specify the starting point**: Price insertion starting from a rank and from a node reference.
- **Track pending nodes**: Sketch pending nodes in a stack or queue to predict the next visit.
- **Swap update rules**: Keep the priority search loop and substitute edge weights or path lengths.

## Core Theses

- **Finding a position leaves elements to move**: Binary search locates a position in logarithmic time while insertion can move linearly many items.
- **Doubling bounds total copying**: Over successive appends from empty, doubling makes relocation costs a geometric sum linear in the number of appends.
- **Rotation preserves the inorder sequence**: Changing local parent links can reduce height while retaining search order.
- **Light connections and short paths differ**: Prim compares crossing edge weights while Dijkstra compares cumulative distances on nonnegative graphs.

## Chapter Guide

1. **Chapter 1 — Introduction**: Introduce abstract data types alongside computation models and recursion costs.
2. **Chapter 2 — Vectors**: Study resizing, ordered lookup and sorting lower bounds.
3. **Chapter 3 — Lists**: Use predecessor and successor links for updates and sorting.
4. **Chapter 4 — Stacks and Queues**: Simulate recursion and backtracking with stacks and manage waiting with queues.
5. **Chapter 5 — Binary Trees**: Implement traversals and construct Huffman coding trees.
6. **Chapter 6 — Graphs**: Compare matrix and list representations and extend traversal to priority search.
7. **Chapter 7 — Search Trees**: Derive AVL rebalancing from binary search tree updates.
8. **Chapter 8 — Advanced Search Trees**: Compare splay trees, B-trees, red-black trees and kd-trees.
9. **Chapter 9 — Dictionaries**: Trace key lookup through skip lists and hash tables.
10. **Chapter 10 — Priority Queues**: Compare heap extremum operations with leftist heap merging.
11. **Chapter 11 — Strings**: Compare direct matching, KMP, Boyer–Moore and Karp–Rabin.
12. **Chapter 12 — Sorting**: Study quicksort partitioning, median selection and Shellsort.
