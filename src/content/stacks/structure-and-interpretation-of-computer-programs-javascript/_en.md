---
title: "Structure and Interpretation of Computer Programs"
oneLiner: "A JavaScript evaluator makes block scope, closures, and early returns visible in the path a program takes."
prerequisites: "Familiarity with function calls, conditional expressions, and simple JavaScript."
readingApproach: "Draw environments for nested blocks, trace declaration scanning and return handling in Chapter 4, then compare the control flow in Chapter 5."
sourceDigest: "f5f50d98d159a1416471a0681b082034506b9e24a7fa73bf78c9fcb1668b086f"
---

## Extended Abstract

An outer block defines a constant. Near the end of an inner block, another declaration uses the same name. Why can a reference near the start of the inner block no longer use the outer value? The answer takes two steps. First determine which binding the name denotes, then ask whether that binding has received a value.

The early chapters work from function composition and data abstraction toward local state. In the environment model a function retains its defining environment, and each call creates fresh parameter bindings. Chapter 4 turns these rules into a program. Before executing a block, the evaluator scans its immediate declarations and reserves a place for each name. Execution of the corresponding declaration supplies the initial value.

A second problem arises in sequences of statements. A return inside a conditional branch can skip several subsequent statements and end a function call. The evaluator tags the result so that the functions handling sequences can pass it outward until the code handling function application extracts the actual value. Readers can follow exactly where execution changes course.

## Key Pillars

- **Function composition** isolates the repeated improvement of a guess. Substituting a different improvement function lets the same iteration approximate solutions to different equations.
- **Data representation** rests on a contract between the constructor and selectors of a pair. Even a function can represent a pair if it honors that contract.
- **Delayed evaluation** wraps the tail of a stream in a function of no arguments. A finite number of requests can then extract results from an infinite sequence.
- **Explicit control** puts the next destination in a register. The stack preserves state that will be needed once a pending call finishes.

## Distinctive Value & Scope

Readers familiar with browser scripts can inspect a language implementation line by line to see how it handles declarations and returns. The authors select a subset of JavaScript suited to studying evaluation. The browser event loop and the full language specification lie outside the model.
