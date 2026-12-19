---
title: "Composing Programs"
oneLiner: "Starting with environment diagrams for function calls, the text builds a Python interpreter for a language with names, lexical scope, and procedures."
prerequisites: "Ability to enter expressions at an interactive prompt and inspect the results. No interpreter experience is assumed."
readingApproach: "Draw environments for two independent withdrawal functions, then match each name lookup to an evaluation step in the Chapter 3 interpreter."
sourceDigest: "447389d8aa2e421ba6ddf775a4c3cbc998c2e9bbb8c97d5cb83f42524020caad"
---

## Book Abstract

Call a factory function twice to create two withdrawal procedures, each with an initial balance of a hundred dollars. Withdraw twenty from the first. What balance will the second report? To explain the answer you need to distinguish a name in a definition from the binding created on each call and kept alive after it returns. John DeNero asks readers to draw these relationships and eventually to write a program that looks up names by the same rules.

Functions first give names to patterns of computation. Constructors and selectors separate the uses of data from its representation. Mutation makes past operations matter to present results, while recursive structures let a local rule handle an entire tree. In the third chapter, expressions themselves become trees. An interpreter evaluates them and extends the environment when applying a user-defined procedure.

The final chapter asks how to obtain a collection of answers. Generators yield the next value on demand, relational queries specify conditions on results, and distributed processing requires a plan for moving data between machines. Small language subsets keep the evaluation rules visible enough to test by hand.

## Mental Models

- **Draw environment diagrams**: Give each call a frame, follow lexical parents for free names and mark the frames retained by returned functions.
- **Swap representations**: Change how a rational number is stored and see which operations still depend on its layout.
- **Trace evaluation**: Annotate each node with its environment and result. Circle forms that cannot evaluate all their children eagerly.

## Core Theses

- **Higher-order functions capture patterns**: Passing the term calculation as an argument lets different series share one summation procedure.
- **Aliases expose mutation**: Appending through one name changes what another name sees in the same list. Rebinding a name changes only that binding.
- **Procedures retain their defining environment**: A call binds parameters to values in a frame whose parent comes from the definition. Separately created withdrawal procedures can therefore retain independent balances.
- **Laziness makes infinite sequences usable**: A consumer can finish after requesting a finite prefix of an unbounded sequence. Collecting every element would never terminate.

## Chapter Guide

1. **Chapter 1 — Building Abstractions with Functions**: Interactive evaluation, definitions and control flow lead to higher-order functions and recursion. Environment diagrams account for the calls behind repeated computation.
2. **Chapter 2 — Building Abstractions with Data**: Sequences and mutation lead to classes and objects. Implementing attribute lookup exposes the object model, and recursive objects invite analysis of running time.
3. **Chapter 3 — Interpreting Computer Programs**: Functional programming and exceptions prepare the way for a calculator and an interpreter with names, definitions and procedure application. Special forms reveal the limits of ordinary call evaluation.
4. **Chapter 4 — Data Processing**: Implicit sequences lead to declarative queries and logic programming. Unification finds bindings that satisfy relations before the chapter turns to distributed data processing and parallel computation.
