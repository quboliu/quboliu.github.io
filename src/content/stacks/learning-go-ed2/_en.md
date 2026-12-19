---
title: "Learning Go"
subtitle: "An Idiomatic Approach to Real-World Go Programming"
oneLiner: "Value semantics, small interfaces, and generics help experienced programmers express the dependencies a Go program actually needs."
prerequisites: "Programming experience in another language and familiarity with functions, collections, and basic testing."
readingApproach: "Replace the greeting service’s data source after Chapter 7, then test the caller with the techniques in Chapter 15."
sourceDigest: "1829416a28ddc3377ee06e6fdddbfa9453746d548b3d975389a12dfb711f1909"
---

## Book Abstract

A greeting service looks up a name by ID and writes a greeting to a web page. How much of the greeting logic should change when names move from an in-memory map to a database? Jon Bodner has the consumer specify the lookup operation it needs. Storage, logging, and business logic can then be assembled separately. Reading the constructor arguments backward reveals just how many capabilities a seemingly simple operation depends on.

The second edition starts with assignments and arguments. It asks when a pointer is necessary, how to choose a receiver, and how an interface lets callers substitute behavior. Generics pose a different question. When several types share an algorithm, how can the compiler preserve the relationship between input and output types? Later chapters revisit design choices through packages, concurrency, the standard library, and testing. Readers can return to the greeting service and give a request a deadline or supply a stub that always returns one name. A final chapter on reflection, unsafe operations, and calls into C helps experienced programmers decide when to step outside ordinary static checks. The greeting example offers a familiar baseline for judging that extra complexity.

## Mental Models

- **Predict the assignment**: Identify the copy and any shared data it reaches before choosing a pointer.
- **Inventory consumer needs**: List the operations needed for a greeting and check for leaked storage details.
- **Separate behavior from algorithms**: Ask whether implementations or element types vary when choosing interfaces or type parameters.

## Core Theses

- **Pointers express mutation**: A pointer lets a function replace the entire value in a caller’s storage.
- **Small interfaces reduce substitution cost**: A stub implements only the methods its consumer uses.
- **Generics preserve type relationships**: A shared type parameter can yield a concrete result without a type assertion.
- **Wrapping exposes error semantics**: An inspectable cause becomes a dependency to consider when evolving an API.

## Chapter Guide

1. **Chapter 1 — Setting Up Your Go Environment**: Install the toolchain, run a first program, and establish formatting and build habits.
2. **Chapter 2 — Predeclared Types and Declarations**: Compare inference and conversion across literals, constants, and variable declarations.
3. **Chapter 3 — Composite Types**: Choose arrays, slices, maps, and structs according to size, sharing, and lookup needs.
4. **Chapter 4 — Blocks, Shadows, and Control Structures**: Trace short declarations through branches to identify shadowed variables.
5. **Chapter 5 — Functions**: Organize results, state, and cleanup with multiple returns, closures, and defer.
6. **Chapter 6 — Pointers**: Decide when to pass an address from the changes a caller should observe.
7. **Chapter 7 — Types, Methods, and Interfaces**: Compose types with embedding and implicit interfaces and inject greeting service dependencies.
8. **Chapter 8 — Generics**: Parameterize algorithms and constrain the operations available on their inputs.
9. **Chapter 9 — Errors**: Compare sentinels, wrapping, and multiple errors and inspect causes with Is and As.
10. **Chapter 10 — Modules, Packages, and Imports**: Relate repositories, modules, and packages to versioning and dependency retrieval.
11. **Chapter 11 — Go Tooling**: Connect formatting checks, embedding, generation, and cross-platform builds.
12. **Chapter 12 — Concurrency in Go**: Assess the case for concurrency before comparing channel selection with mutex protection.
13. **Chapter 13 — The Standard Library**: Combine I/O interfaces, time, JSON, HTTP, and structured logging.
14. **Chapter 14 — The Context**: Propagate request values, cancellation, and deadlines through calls.
15. **Chapter 15 — Writing Tests**: Check behavior and cost with table tests, fuzzing, benchmarks, and HTTP substitutes.
16. **Chapter 16 — Here Be Dragons: Reflect, Unsafe, and Cgo**: Examine the costs of runtime type inspection, direct memory access, and foreign integration.
