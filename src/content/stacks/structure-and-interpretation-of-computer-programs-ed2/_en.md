---
title: "Structure and Interpretation of Computer Programs"
oneLiner: "Two factorial procedures lead from the shape of a computation to the environments, stack operations, and registers behind a call."
prerequisites: "High-school algebra and a willingness to run Scheme expressions."
readingApproach: "Trace both factorial procedures, draw environment diagrams for withdrawals, and compare stack depths in the register-machine simulator."
sourceDigest: "a4ebee9a64fae6642345389114290d134ce30881d0816e0be51278afbdbcd204"
---

## Extended Abstract

Does a recursively defined factorial procedure need another stack frame every time it calls itself? One version waits for a smaller factorial to return before multiplying by the current number. Another passes a running product and a counter along to the next step. Both procedures call themselves. Only the first accumulates a backlog of pending multiplications.

The distinction between the text of a program and the process it generates keeps resurfacing. Addition of rational numbers depends only on a constructor and selectors, leaving the representation of numerators and denominators open. With assignment, two withdrawal procedures created with identical opening balances can keep independent accounts. Explaining their behavior requires a picture of the environment each procedure captured when it was created.

In Chapter 4 the rules for evaluation become a Scheme program that readers can edit. Changing when arguments are evaluated reveals expressions that never need to run. Chapter 5 breaks the evaluator into register operations and jumps. The pending multiplications on paper now have counterparts in the instructions that save and restore registers.

## Key Pillars

- **Higher-order procedures** take the rule for computing each term and the rule for advancing as arguments. One accumulation process can serve many series.
- **Abstraction barriers** separate rational arithmetic from the underlying pairs. Reduction to lowest terms can happen at construction or when a selector retrieves a value.
- **The environment model** pairs code with its defining environment. Assignment changes a balance binding in a particular frame and affects the next withdrawal.
- **Tail calls** pass the existing return destination on to the next call. The iterative factorial process can therefore run in constant control space.

## Distinctive Value & Scope

Across five chapters readers can check a single call three ways, by expanding expressions, tracing an interpreter, and counting stack operations. The machine serves to explain evaluation. Predicting the performance of caches and pipelines on a physical processor calls for a separate analysis.
