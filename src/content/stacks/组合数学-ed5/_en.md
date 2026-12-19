---
title: "Introductory Combinatorics"
oneLiner: "Coloring a tetrahedron shows how symmetry changes what counts as an object and how permutation cycles organize the count."
prerequisites: "Permutations, combinations, polynomial expansion, and notation for sets and maps."
readingApproach: "List the two-color assignments, classify the rotations by axis, and work out the fixed colorings for each class in Chapter 14."
sourceDigest: "957cc3e92bb092f9383cd0c7d4b4da36cf0d46d8a1799e288df3913f00160810"
---

## Extended Abstract

Paint each vertex of a regular tetrahedron red or blue. Two choices at each of four vertices give sixteen assignments. Pick up the model and turn it freely, however, and the four assignments with just one red vertex become indistinguishable. Richard Brualdi opens the final chapter with a question that precedes any count. When should two objects be considered the same?

The early chapters build counting methods from permutations, combinations, and binomial coefficients. Inclusion-exclusion handles overlap, recurrences track changes in size, and generating functions package whole sequences of numbers. Systems of distinct representatives, combinatorial designs, and graphs show how apparently different arrangements can be expressed as relationships among points. In the coloring problem, the permitted exchanges of vertices themselves become part of the specification.

Rotate the tetrahedron through a third of a turn about the axis through one vertex and the center of the opposite face. The vertex on the axis stays put while the other three cycle through one another’s positions. For the coloring to survive the rotation unchanged, those three vertices must share a color. The remaining vertex can take either color independently. A spatial rotation has reduced the task to two independent choices.

## Key Pillars

- **Equivalence** depends on the transformations allowed. Fixing the vertices in space and permitting rotations partition the same assignments into different classes.
- **Cycle decomposition** splits a permutation into disjoint cycles. A coloring fixed by the permutation must be constant within each cycle.
- **Burnside’s lemma** averages the number of colorings fixed by each group element to count equivalence classes. The identity transformation participates in that average.
- **The cycle index** records both lengths and multiplicities of cycles. Substituting weights for colors can refine the count by the exact number of red vertices.

## Distinctive Value & Scope

This English reprint rewards reading the early treatment of generating functions alongside the final chapter on symmetry. Concrete models explain the usefulness of group actions. The algebra serves enumeration, leaving a systematic study of the structure of abstract groups to a separate algebra text.
