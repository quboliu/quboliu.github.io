---
title: "Introductory Combinatorics"
oneLiner: "A mutilated chessboard and misplaced hats distinguish existence proofs, counting formulas, and explicit constructions."
prerequisites: "Sets, factorials, elementary algebra, and simple proofs by induction."
readingApproach: "Try the chessboard problem in Chapter 1. List all derangements of four hats and check the inclusion-exclusion calculation in Chapter 6."
sourceDigest: "c483b4654b13c183d07639a5e1ff46b7b14c44476fe5274f461d1a2e177d8e5f"
---

## Extended Abstract

Remove two diagonally opposite corners from a chessboard. The remaining sixty-two squares have exactly the area of thirty-one dominoes. Can they cover it? Each domino covers one black square and one white square, yet the missing squares have the same color. Area alone misses this constraint. Richard Brualdi opens with a case where recording a different property of the objects eliminates every trial placement at once.

The opening problems distinguish several tasks in combinatorics. Sometimes it suffices to prove that an arrangement exists. Sometimes we want its count, or a procedure that generates all arrangements in order. Permutations and combinations supply basic counting tools. The pigeonhole principle turns numerical comparisons into unavoidable collisions. Systems of distinct representatives and graph matchings later ask which local choices can coexist.

Chapter 6 asks how ten gentlemen can retrieve ten hats after a party so that each goes home with someone else’s hat. Subtracting the arrangements that give each individual his own hat removes a permutation with two correct matches twice. Adding back the pairwise intersections still leaves overlaps involving three or more correct matches to resolve.

## Key Pillars

- **Necessary conditions** can eliminate all candidates. Equal numbers of black and white squares are necessary for a tiling, though they cannot guarantee a tiling for every shape.
- **Counting by cases** requires disjoint classes that cover every possibility. The number of remaining choices can depend on the first decision.
- **Inclusion-exclusion** corrects overlaps through successive intersections of the conditions, leaving each valid permutation with a final contribution of one.
- **Distinct representatives** assign a different element to each set. The union of any selection of sets must be large enough to accommodate their representatives.

## Distinctive Value & Scope

This Chinese translation preserves the fifth edition’s progression from concrete puzzles to general theorems. Try a construction before reading the proof, then identify exactly where the attempt failed. Algorithms for generating permutations appear along the way, but the emphasis remains on combinatorial structures and proofs. Implementation and benchmarking require independent practice.
