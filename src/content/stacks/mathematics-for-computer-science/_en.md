---
title: "Mathematics for Computer Science"
oneLiner: "Stable matching introduces program proofs before discrete structures, counting, and probability come together in the analysis of computation."
prerequisites: "High school algebra and familiarity with simple set notation and program flow."
readingApproach: "Read Chapters 5 and 6 and prove termination and stability separately. Then explore conditional probability and random walks."
sourceDigest: "a79689798fa2a9018e278bd2ffab2e172a009350ad228420d15abfaf6268dcb5"
---

## Book Abstract

At the end of a round of proposals, some people have tentative partners and others must cross a name off a list. Will this process stop? Will everyone have a partner when it does? Could two people both prefer each other to their assigned partners? Chapter 6 separates these questions to show how many distinct claims a proof of correctness may have to establish.

The authors start with propositions, well ordering, and induction. Applied to state transitions, induction shows that a property holds in every reachable state. Directed graphs and partial orders express dependencies, while networks and simple graphs describe connections. Counting prepares readers to construct probability spaces. Random variables and measures of deviation then let them ask how far a single run might stray from average behavior.

Return to the matching procedure. Every round that fails to end the process removes at least one name, so finite lists bound the number of rounds. Ruling out a mutually preferred pair takes another observation. Once someone rejects a suitor, the person retained in each subsequent round is at least as desirable as the one retained before. That fact connects a past rejection to the final matching. The final part derives recurrences from recursive calls in the Towers of Hanoi and mergesort.

## Mental Models

- **Separate proof obligations**: Prove termination, completeness and absence of blocking pairs separately.
- **Draw dependencies**: Draw prerequisite edges and look for circular dependencies.
- **Define outcomes first**: List the choices recorded by a trial before assigning equal probabilities.

## Core Theses

- **A least counterexample enables descent**: Any nonempty set of natural counterexamples has a least member, so finding a smaller one refutes the assumption.
- **Invariants cover reachable states**: A property true initially and preserved at every step holds after every finite run.
- **Rejections rule out blocking pairs**: A person who rejects a proposal retains an equally good or better option thereafter.
- **Expectations add**: The expected sum of finitely many indicators equals the sum of event probabilities even under dependence.

## Chapter Guide

1. **Chapter 1 — What is a Proof?**: Check each inference in direct proofs and proofs by contradiction.
2. **Chapter 2 — The Well Ordering Principle**: Organize descent around a least counterexample.
3. **Chapter 3 — Logical Formulas**: Specify claims through connectives and quantifiers.
4. **Chapter 4 — Mathematical Data Types**: Describe correspondences with sets, relations and functions.
5. **Chapter 5 — Induction**: Compare the hypotheses available in ordinary and strong induction.
6. **Chapter 6 — State Machines**: Separate invariants from termination in matching.
7. **Chapter 7 — Recursive Data Types**: Prove properties by induction on construction rules.
8. **Chapter 8 — Infinite Sets**: Compare infinite cardinalities by bijections and diagonalization.
9. **Chapter 9 — Number Theory**: Connect divisibility and greatest common divisors to congruences.
10. **Chapter 10 — Directed graphs & Partial Orders**: Use reachability to model prerequisites and schedules.
11. **Chapter 11 — Communication Networks**: Compare path length and congestion across network layouts.
12. **Chapter 12 — Simple Graphs**: Relate degrees and edges to connectivity and coloring.
13. **Chapter 13 — Planar Graphs**: Use Euler’s formula to bound edges in planar embeddings.
14. **Chapter 14 — Sums and Asymptotics**: Estimate accumulated work and isolate dominant terms.
15. **Chapter 15 — Cardinality Rules**: Count sets by partition, correspondence and multiplicity.
16. **Chapter 16 — Generating Functions**: Multiply power series to combine counting choices.
17. **Chapter 17 — Events and Probability Spaces**: Assign probabilities to outcomes and sum over events.
18. **Chapter 18 — Conditional Probability**: Recompute probabilities given evidence and test independence.
19. **Chapter 19 — Random Variables**: Map outcomes to numbers and compute distributions and means.
20. **Chapter 20 — Deviation from the Mean**: Bound tail probabilities with Markov’s and Chebyshev’s inequalities.
21. **Chapter 21 — Random Walks**: Extend gambler’s ruin to random walks on graphs.
22. **Chapter 22 — Recurrences**: Study linear and divide-and-conquer recurrences through Hanoi and mergesort.
