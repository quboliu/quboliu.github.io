---
title: "Data Structures in C++"
oneLiner: "Deng follows data through C++ interfaces to connect storage layout and operation costs with the correctness of an algorithm."
prerequisites: "Read C++ templates, pointers, and inheritance, and know recursion and elementary asymptotic notation."
readingApproach: "Compare insertion in vectors and lists. Then read Chapter 6 on priority-first search alongside Exercise 10-16."
sourceDigest: "0ed5263258d6d53d13041f3d46e993e234071bbfe219bde22d215c4fa480a92b"
---

## Extended Abstract

How much does it cost to find a position in a sorted sequence, and how much to make room there? A vector supports direct access by rank, so binary search locates the position quickly. The remaining elements still have to move. With a list, changing a few links suffices once the target node is available, but locating that node may require walking from the head. Junhui Deng uses the two costs to show why the starting conditions matter.

Vectors and lists lead to stacks and queues, which in turn support tree traversals and graph searches. In a search tree, order tells us which way to go, and height limits how far we might travel. Advanced search trees, dictionaries, and priority queues organize data around access patterns, lookup by key, and repeated extraction of an extreme value.

Chapter 6 fits several graph algorithms into a priority-first search framework. When growing a minimum spanning tree, each candidate vertex records the lightest edge joining it to the tree. For shortest paths from a source, the candidate cost also includes the distance already traveled to the start of that edge. Tabulating both values on one graph reveals how the same selection procedure grows different trees.

## Key Pillars

- **Dynamic resizing** spreads occasional relocation across many appends. Analyzing a sequence explains why a costly individual copy can be acceptable.
- **Traversal order** depends on how pending nodes are stored. A queue preserves discovery order, while a stack favors the latest unfinished task.
- **Local rotations** preserve the inorder sequence of a search tree while changing subtree heights to help restore balance.
- **Priority updates** define the meaning of a candidate value. An exercise asks readers to accelerate selection with a priority queue, separating the rule from its implementation cost.

## Distinctive Value & Scope

The companion solutions make it easy to move from code back to proofs and test proposed changes with counterexamples. Deng explains in the preface that classroom examples simplify error handling and leave some optimizations open. Using the templates in a project requires additional tests and error handling.
