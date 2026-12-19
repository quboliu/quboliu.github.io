---
title: "Go Programming from Beginners to Masters, Volume 1"
subtitle: "Thinking, Methods and Techniques"
oneLiner: "Slice sharing, interface comparisons, and error returns reveal the language rules behind everyday Go idioms."
prerequisites: "Ability to write and run small Go programs independently."
readingApproach: "Predict the outputs in items 13 and 26, run the examples, and record what remains shared after each assignment."
sourceDigest: "10c431ec3794d00ec0bc83b89a96e1b6780172d6cbb539dc9d20d499dd3458e2"
---

## Extended Abstract

A function promises to return an error. Internally it uses a pointer to a custom error type to record failures. The operation succeeds and the pointer is nil, so why does the caller take the error branch? In item 26, Bai Ming examines the variables on either side of the return statement to expose a conversion that is easy to miss.

Volume 1 opens with language design and project organization before turning to subtleties in everyday code. After copying a slice, changing an element can affect the other slice. Assigning a nil pointer to an error interface supplies that interface with type information. Understanding what each step copies or retains prepares the reader to make decisions about methods, interface design, and concurrent work.

The volume’s 39 recommendations invite reading across sections. Pair the account of interface representation with the closing discussion of errors and work backward from the caller to the function’s contract. A function reporting success should return a literal nil for its error result. Now replace the concrete error type and check whether the caller still needs to know about the old implementation. That experiment reveals how much change the interface actually absorbs.

## Key Pillars

- **Project conventions** – Predictable directory layouts and formatting help a new contributor locate entry points and see what changed in a patch.
- **Slice capacity** – Whether an append fits in the available space determines whether the result can keep using the original backing array.
- **Small interfaces** – Start with the methods a consumer actually calls to reduce the work required of a test double.
- **Error semantics** – Consider how the caller can respond to a failure before choosing which context to preserve and which problems to resolve locally.

## Distinctive Value & Scope

The first volume gives readers a way to test a programming recommendation against a counterexample. That makes it particularly useful for revisiting disagreements in code review. Questions about benchmarking, performance sampling, and dependency management lead naturally to the experiments in the second volume.
