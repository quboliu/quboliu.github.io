---
title: "Data Structures & Algorithms in Go"
oneLiner: "Jain uses alternative Go solutions to the same search problem to compare sorting costs, extra storage, and passes over the input."
prerequisites: "Basic algebra and the ability to read Go functions, loops, and slices."
readingApproach: "Start with Example 5.17 in Chapter 5. Test each variant on repeated values and on inputs with no solution."
sourceDigest: "63bb8437530cd9e6c9b3f1d9a7a251886ba1499271603c638d30763992c69b7b"
---

## Extended Abstract

Does an array contain two numbers that add up to a target? Pick one number and try every element after it. When the outer loop moves on, the next search benefits very little from all those earlier comparisons. Hemant Jain uses short problems like this to ask how a program could organize what it has seen so that the next query takes less work.

After introducing Go and showing how to estimate running time, Jain walks through a sequence of decisions that precede a working solution. Read the constraints, generate ideas, estimate costs, write code, and test it. A survey of abstract data types supplies a vocabulary of operations. The chapters on searching and sorting then ask when imposing order on the input will save enough work to justify the initial expense.

Chapter 5 puts several solutions to the pair problem side by side. In sorted order, if the two endpoints sum to less than the target, the smaller endpoint cannot succeed with any other partner either. A hash table offers another route. Look up the complement of each value as it arrives. Trying two equal values reveals whether a procedure accidentally allows one position to serve twice.

## Key Pillars

- **Constraints** determine what information must survive. A decision problem allows rearrangement, while returning original indices requires keeping track of positions.
- **Growth rates** apply to the whole procedure. The two pointers make a linear pass, but sorting still contributes to the running time.
- **Interfaces** suggest representations. When only the most recent surviving candidate matters, a stack offers a natural starting point.
- **Repeated popping** looks expensive in the stock span problem. Each trading day’s index enters the stack once and can leave it only once.

## Distinctive Value & Scope

The book works well for incremental experiments. Keep a simple implementation as a reference, improve it, and compare outputs on small inputs. The 2017 first edition uses the type conventions of its time. Readers who want one container implementation to support many element types will need a separate introduction to modern Go generics.
