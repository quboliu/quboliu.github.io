---
title: "Formal Reasoning"
oneLiner: "From ambiguous sentences to automata, Geuvers shows how models test inferences and how grammars and machines describe languages."
prerequisites: "Elementary algebra, sets, and functions. The appendix reviews set notation."
readingApproach: "Build models for two sentences with reversed quantifiers. Then describe one regular language with an expression and an automaton."
sourceDigest: "f1a8935c511d797f1186ff324545f043205f5cbe025ca9ea7083458f1c6707f2"
---

## Book Abstract

“Everyone knows someone” and “There is someone everyone knows” can share exactly the same dictionary. In the first sentence the answer may depend on whom we ask. The second requires a single name that works for everybody. Formal reasoning begins by recording these easily overlooked choices in a formula that another reader can inspect.

Herman Geuvers moves from truth tables for propositional logic to predicate logic. A model must specify a domain of discourse, identify the objects named by constants, and say which objects stand in each relation. Graph coloring, the Tower of Hanoi, and binary trees introduce another kind of exercise in the discrete mathematics chapter. A small instance suggests a pattern, and induction explains why that pattern continues to hold.

The later chapters turn formal languages into objects of study. A grammar can derive a particular string from its start symbol. An automaton reads the string along a path and tests where that path ends. The final chapter returns to logic. Accessibility between possible worlds gives a meaning to necessity and possibility, allowing a statement to have different truth values in different worlds. An appendix collects the set notation used throughout the definitions of models.

## Mental Models

- **Write a dictionary**: Assign meanings to constants and predicates before choosing quantifier scope.
- **Seek a countermodel**: Try to satisfy every premise while falsifying the conclusion.
- **Follow the construction**: Match leaves and subtree assembly to the base and inductive cases.

## Core Theses

- **Quantifier order constrains witnesses**: An existential before a universal requires one witness that works for every object.
- **Isomorphism preserves adjacency**: Renaming vertices must preserve adjacency and nonadjacency for every pair.
- **One accepting run suffices**: A nondeterministic automaton accepts if some run consumes the word and ends in a final state.
- **Necessity depends on accessibility**: A statement is necessary exactly when it holds in every accessible world.

## Chapter Guide

1. **Chapter 1 — Propositional Logic**: Use truth tables to distinguish equivalence from one-way entailment. Inspect each row where all premises hold and ask whether the conclusion can fail.
2. **Chapter 2 — Predicate Logic**: Evaluate quantified formulas with equality in an interpreted domain. In a domain of two people who each know only themselves, everyone knows someone yet nobody is known by both people.
3. **Chapter 3 — Discrete Mathematics**: Move from graph coloring, Hanoi and trees to induction and counting partitions.
4. **Chapter 4 — Languages**: Describe words with regular expressions and context-free grammars, then restrict productions to right-linear form.
5. **Chapter 5 — Automata**: Compare deterministic and nondeterministic state transitions during recognition. After each character, collect all possible destination states into one set so that a deterministic step can simulate several runs.
6. **Chapter 6 — Modal Logic**: Interpret possibility and necessity in Kripke models and extend the approach to time.
