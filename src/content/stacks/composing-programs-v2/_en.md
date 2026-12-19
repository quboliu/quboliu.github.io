---
title: "Composing Programs"
oneLiner: "Starting with environment diagrams for function calls, the text builds a Python interpreter for a language with names, lexical scope, and procedures."
prerequisites: "Ability to enter expressions at an interactive prompt and inspect the results. No interpreter experience is assumed."
readingApproach: "Draw environments for two independent withdrawal functions, then match each name lookup to an evaluation step in the Chapter 3 interpreter."
sourceDigest: "bd592dab07b2ee73d71fa4bf6e6d80fd2ff528cdcd5ae1a4dcdcc57fde51c262"
---

## Extended Abstract

Open two accounts with the same balance and use the same code to create a withdrawal function for each. Why does calling one leave the other balance untouched? The puzzle separates the body of a function from the environment in which it was created. The two functions share code. Each retains access to a different binding for the balance, which later calls can find and update.

John DeNero establishes evaluation rules for Python expressions and then lets functions accept and return other functions. Data abstraction separates the representation of a value from its uses. Mutable objects show how a change through one reference can affect another. Chapter 3 turns hand-drawn environments into structures an interpreter can search and extend. The final chapter explores lazy sequences, database queries, logical inference, and distributed computation.

The interpreter takes shape in two stages. A calculator can already read nested arithmetic expressions into trees and evaluate their parts recursively. Supporting user-defined procedures requires remembering what names mean and recognizing expressions that need special treatment. A conditional, for instance, must execute only the selected branch. The usual rule for evaluating call arguments would evaluate too much.

## Key Pillars

- **Higher-order functions** capture recurring steps. A summation procedure can fix the pattern of accumulation while the caller supplies a function for each term.
- **Environment diagrams** record local bindings in frames. Following parent links during lookup explains what a closure remembers.
- **Data abstraction** establishes constructors and selectors. Arithmetic on rational numbers survives a change of representation when those operations keep their promises.
- **Declarative queries** specify relationships that results must satisfy. The query system searches for records or variable bindings that meet those conditions.

## Distinctive Value & Scope

The most revealing exercise is to turn the diagrams and rules used to explain one program into another program that runs. Version 2 moves quickly between computational models in its later sections, inviting comparisons across languages. Deploying and operating distributed systems belongs in a more specialized course.
