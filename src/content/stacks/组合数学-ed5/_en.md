---
title: "Introductory Combinatorics"
oneLiner: "Coloring a tetrahedron shows how symmetry changes what counts as an object and how permutation cycles organize the count."
prerequisites: "Permutations, combinations, polynomial expansion, and notation for sets and maps."
readingApproach: "List the two-color assignments, classify the rotations by axis, and work out the fixed colorings for each class in Chapter 14."
sourceDigest: "754c4d3fc13c912539d0167c6ae6e913c3a321b9cc51456a8ad0ff20f277efe0"
---

## Book Abstract

Paint each vertex of a regular tetrahedron red or blue. Two choices at each of four vertices give sixteen assignments. Pick up the model and turn it freely, however, and the four assignments with just one red vertex become indistinguishable. Richard Brualdi opens the final chapter with a question that precedes any count. When should two objects be considered the same?

The early chapters build counting methods from permutations, combinations, and binomial coefficients. Inclusion-exclusion handles overlap, recurrences track changes in size, and generating functions package whole sequences of numbers. Systems of distinct representatives, combinatorial designs, and graphs show how apparently different arrangements can be expressed as relationships among points. In the coloring problem, the permitted exchanges of vertices themselves become part of the specification.

Rotate the tetrahedron through a third of a turn about the axis through one vertex and the center of the opposite face. The vertex on the axis stays put while the other three cycle through one another’s positions. For the coloring to survive the rotation unchanged, those three vertices must share a color. The remaining vertex can take either color independently. A spatial rotation has reduced the task to two independent choices. Averaging these counts over all rotations, including the identity, gives the number of distinct colorings up to rotation.

## Mental Models

- **Define sameness first**: Count colorings of labeled tetrahedron vertices first and then allow rotations.
- **Change the objects counted**: Draw a bipartite graph of representatives to reveal competing claims.
- **Encode by size**: Encode size by exponent and count by coefficient to see how multiplication combines choices.

## Core Theses

- **Overlaps require correction**: Alternating signs by intersection size leaves each object in the union counted once.
- **Subfamilies constrain representatives**: A finite family admits distinct representatives exactly when each subfamily covers at least as many elements as it has sets.
- **Fixed colorings are constant on cycles**: Following a permutation around a cycle forces every vertex on it to share one color.
- **Mean fixed counts give orbit counts**: Averaging fixed colorings over the twelve rotations groups sixteen labeled two-color assignments into five orbits.

## Chapter Guide

1. **Chapter 1 — What Is Combinatorics?**: Identify existence, construction and optimization in tilings, magic squares and shortest routes.
2. **Chapter 2 — Permutations & Combinations**: Compare ordered and unordered selections from sets and multisets before computing finite probabilities.
3. **Chapter 3 — The Pigeonhole Principle**: Force repetition through capacity bounds and introduce Ramsey’s theorem.
4. **Chapter 4 — Generating Permutations & Combinations**: Generate permutations and fixed-size subsets and study inversions and partial orders.
5. **Chapter 5 — The Binomial Coefficients**: Develop expansions from Pascal’s triangle and examine unimodality.
6. **Chapter 6 — The Inclusion-Exclusion Principle & Applications**: Count derangements and forbidden positions before introducing Möbius inversion.
7. **Chapter 7 — Recurrence Relations & Generating Functions**: Compare ordinary and exponential generating functions and solve homogeneous and nonhomogeneous recurrences.
8. **Chapter 8 — Special Counting Sequences**: Explore Catalan numbers, Stirling numbers, partitions and lattice paths.
9. **Chapter 9 — Systems of Distinct Representatives**: Establish conditions for distinct representatives and examine stable marriage.
10. **Chapter 10 — Combinatorial Designs**: Use modular arithmetic in block designs, Steiner triples and Latin squares.
11. **Chapter 11 — Introduction to Graph Theory**: Distinguish edge and vertex traversal before studying bipartite multigraphs and trees.
12. **Chapter 12 — More on Graph Theory**: Move from planar graphs and five colors to independence, cliques, matchings and connectivity.
13. **Chapter 13 — Digraphs & Networks**: Recast bipartite matching as a network flow problem.
14. **Chapter 14 — Polya Counting**: Group symmetric colorings with permutation groups, Burnside’s theorem and cycle indices.
