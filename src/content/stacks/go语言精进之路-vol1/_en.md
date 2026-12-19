---
title: "Go Programming from Beginners to Masters, Volume 1"
subtitle: "Thinking, Methods and Techniques"
oneLiner: "Slice sharing, interface comparisons, and error returns reveal the language rules behind everyday Go idioms."
prerequisites: "Ability to write and run small Go programs independently."
readingApproach: "Predict the outputs in items 13 and 26, run the examples, and record what remains shared after each assignment."
sourceDigest: "0821807a82a948f0a0f380fbe03ac31d0d1b2014bf365ee253679951074e83d9"
---

## Book Abstract

A function declares an error result. On success it returns a nil pointer of a concrete error type, yet its caller takes the error branch. Another function receives a slice by value and changes elements visible to its caller. Bai Ming turns surprises like these into a sequence of practical recommendations. Each asks readers to reconstruct what an assignment copied, which information the resulting value still carries, and which storage two pieces of code can still reach.

The first volume covers items 1 through 39. Version selection, project layout, and naming lead into questions a code reviewer can test. What state does a type require for its first operation? Which method set determines whether a value can satisfy an interface? The later sections apply the same reasoning to concurrent work and errors. Someone must know when communication can end, and callers need enough information to decide what to do after failure. The scheduler and container internals explain the implementation available to the author. Applying that advice across releases requires distinguishing language guarantees from the particular mechanisms that delivered them. The distinction matters especially when interpreting examples of slice growth.

## Mental Models

- **Start with first use**: Write the first operation after declaration to see whether construction needs extra steps.
- **Simulate assignment**: Inventory what gets copied for a slice, an interface, and a method receiver.
- **Classify errors at the caller**: Ask whether recovery depends on a particular value, type, or behavior.

## Core Theses

- **Useful zero values compose**: Fields that work immediately often spare the enclosing struct explicit initialization.
- **Appending can change sharing**: Append can reuse spare capacity and moves to a new array when capacity runs out.
- **Interface nil depends on type**: An interface holding a typed nil pointer retains its dynamic type and compares unequal to nil.
- **Calls and assignments have distinct rules**: A call can implicitly take an address, while interface assignment checks the assigned type’s own method set.

## Chapter Guide

1. **Part 1 (Items 1–4) — Getting to Know Go**: Connect release choices and design history to habits carried over from other languages.
2. **Part 2 (Items 5–7) — Project Layout, Code Style, and Naming**: Use familiar layouts, gofmt, and naming conventions to make structure easier to read.
3. **Part 3 (Items 8–19) — Declarations, Types, Statements, and Control Structures**: Connect constants and zero values to slices, maps, and strings, then examine evaluation order and scope.
4. **Part 4 (Items 20–25) — Functions and Methods**: Explore initialization, function values, deferred calls, receiver choice, and variadic arguments.
5. **Part 5 (Items 26–30) — Interfaces**: Inspect interface representation and compose small interfaces that admit test substitutes.
6. **Part 6 (Items 31–36) — Concurrent Programming**: Relate scheduling to concurrency patterns and compare channels, synchronization primitives, and atomic reads.
7. **Part 7 (Items 37–39) — Error Handling**: Compare propagation, sentinels, type checks, and behavior checks, then simplify repeated handling and limit panic use.
