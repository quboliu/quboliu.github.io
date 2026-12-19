---
title: "C Programming: A Modern Approach"
oneLiner: "An inventory table evolves from an array of structures into a linked list, and a stack interface shows how to keep changes in memory layout inside a module."
prerequisites: "Ability to edit a text file and run a compiler. C can be your first programming language."
readingApproach: "Run the same insertions and searches in the inventory programs from Chapters 16 and 17, then compare the three stack implementations in Chapter 19."
sourceDigest: "bed82931370ab85fac27c507af8aa795662de6f1d11c7a79c35f2a532d0f9ee6"
---

## Book Abstract

An inventory program receives a part number and looks up its name and quantity. With an array of structures, the search can inspect successive entries by index, but insertion must check for a free slot. A linked list can grow on demand. Now the program must handle allocation failure, link nodes correctly and release storage. K. N. King uses the same inventory commands to show how a change in representation changes the boundary cases a program must handle.

Short programs introduce formatted input, expressions, decisions, loops and functions. What reaches a function when the caller supplies an array? Is there space for a string terminator? How long can a pointer to a local variable be used? Such questions lead from syntax to storage and object lifetime. Multiple source files and alternative stack implementations challenge clients to depend only on operations declared in a header.

Later chapters group library facilities by purpose. The questions and answers often trace a plausible line of code back to the range of behavior the standard permits. This revision also devotes a chapter to threads and atomic operations. Check the language version and library support when running those examples.

## Mental Models

- **Sketch storage**: Draw pointers separately from their targets, recording sizes, valid ranges and lifetime endpoints.
- **Trace boundary inputs**: Track indices and capacity through an empty table, the final slot and a full array.
- **Inspect a module as a client**: Hide the implementation and check whether the header explains how to create, use and destroy a stack.

## Core Theses

- **Array parameters lose the count**: An ordinary array parameter adjusts to a pointer. The function needs a separate length or an agreed sentinel.
- **Strings need a terminator**: A sequence of nonzero characters needs an additional slot for the null character. Check destination capacity before copying.
- **Addresses do not extend lifetimes**: Returning the address of an automatic local object cannot keep it alive after its block ends.
- **Hidden representations localize change**: Keeping stack layout private lets clients keep their calls when a linked list replaces an array under the same contract.

## Chapter Guide

1. **Chapter 1 — Introducing C**: The language’s origins, standardization and design choices explain its uses.
2. **Chapter 2 — C Fundamentals**: Compile a first program and identify directives, functions, variables and identifiers.
3. **Chapter 3 — Formatted Input/Output**: Match conversion specifications to argument types and track input consumption.
4. **Chapter 4 — Expressions**: Examine precedence and side effects in arithmetic, assignment and increment.
5. **Chapter 5 — Selection Statements**: Combine logical expressions with conditional and multiway branches.
6. **Chapter 6 — Loops**: Compare entry and exit tests and control early termination.
7. **Chapter 7 — Basic Types**: Ranges, character representations and conversions shape arithmetic results.
8. **Chapter 8 — Arrays**: Initialize and traverse one-dimensional and multidimensional arrays.
9. **Chapter 9 — Functions**: Distinguish declarations from definitions and follow parameters, results and recursion.
10. **Chapter 10 — Program Organization**: Local and external variables illustrate the scope of names.
11. **Chapter 11 — Pointers**: Addressing and indirection let functions modify caller-owned objects.
12. **Chapter 12 — Pointers and Arrays**: Pointer arithmetic traverses arrays up to the one-past position.
13. **Chapter 13 — Strings**: Check termination and compare methods for reading, writing and copying strings.
14. **Chapter 14 — The Preprocessor**: Trace macro expansion, conditional compilation and repeated argument evaluation.
15. **Chapter 15 — Writing Large Programs**: Headers share declarations across separately compiled and linked files.
16. **Chapter 16 — Structures, Unions, and Enumerations**: An inventory uses structures in an array. Unions and enumerations introduce shared storage and named constants.
17. **Chapter 17 — Advanced Uses of Pointers**: Dynamic allocation and linked lists reshape the inventory before a discussion of function pointers.
18. **Chapter 18 — Declarations**: Decode complex declarators, storage classes, qualifiers and initializers.
19. **Chapter 19 — Program Design**: Alternative stacks illustrate modules, information hiding and abstract data types.
20. **Chapter 20 — Low-Level Programming**: Manipulate bits with masks and bit-fields and examine alignment requirements.
21. **Chapter 21 — The Standard Library**: Survey headers, common definitions and additions across language revisions.
22. **Chapter 22 — Input/Output**: Compare character, line and block operations and reposition file streams.
23. **Chapter 23 — Library Support for Numeric and Character Data**: Locate numeric limits, math functions, character classifiers and string operations.
24. **Chapter 24 — Error Handling**: Distinguish assertions, error codes, signals and nonlocal jumps.
25. **Chapter 25 — International Features**: Locales lead to multibyte encodings and wide character conversions.
26. **Chapter 26 — Miscellaneous Library Functions**: Explore variable arguments, general utilities and calendar time.
27. **Chapter 27 — Additional C99 Support for Mathematics**: Connect fixed-width integers, complex arithmetic, type-generic math and the floating-point environment.
28. **Chapter 28 — C1X Support for Multithreading and Atomic Operations**: Thread management, mutexes and condition variables lead to atomic types, memory orders and fences.
