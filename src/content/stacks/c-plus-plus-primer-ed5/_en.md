---
title: "C++ Primer"
oneLiner: "From grouping bookstore transactions to composing text queries, successive revisions of working programs show how to define the behavior of a C++ type."
prerequisites: "Familiarity with variables, loops, functions, and compiling small programs from the command line."
readingApproach: "Keep the Chapter 12 text search program. In Chapter 15, compare single-word and compound queries on the same input."
sourceDigest: "54fbb44268c475e8551241ecb84a1939fe8f49f23077436856a79663e96e907a"
---

## Book Abstract

A bookstore groups sales by book number. A program reads one record at a time and prints the previous total whenever the number changes. At first the reader only needs to know how to read, combine and print records. Designing the record class raises further questions. What does an empty record contain? Which operations can change the total? Can sales for different books be combined? The fifth edition moves between the roles of client and class designer.

Objects, expressions and functions prepare the ground for containers that store values and algorithms that reach them through iterators. A text search program combines these tools. It maps a word to line numbers and retrieves the corresponding lines from the original text. Keeping results usable after the search object disappears requires a decision about the lifetime of shared data.

The later chapters revisit the program with a common interface for words, negation and compound queries. The example shows how virtual dispatch and overloaded operators cooperate. Within the C++11 language covered by this edition, the central design question is what a type promises during initialization, copying, moving and destruction.

## Mental Models

- **Switch roles**: Write the expressions a client wants to use, then check whether the class can implement them while preserving valid state.
- **Follow object lifetimes**: Trace returns, container growth and scope exits, marking references that still point to old locations.
- **Separate storage from traversal**: Identify the iterator operations an algorithm needs before choosing a container.

## Core Theses

- **Initialization precedes assignment**: Members undergo initialization before the constructor body runs. Reference members need their bindings during initialization.
- **Copies define ownership**: Memberwise copying of a raw pointer duplicates its address. The class must decide between shared resources and independent values.
- **Output ranges constrain algorithms**: Ordinary destination iterators need sufficient space. Insert iterators turn assignment into container insertion.
- **Dispatch preserves query behavior**: A virtual call through a base reference or pointer selects the actual object’s evaluation rule, allowing compound queries to evaluate their children recursively.

## Chapter Guide

1. **Chapter 1 — Getting Started**: Streams and loops aggregate sales grouped by book number.
2. **Chapter 2 — Variables and Basic Types**: Declarations and definitions distinguish objects, references, pointers and constants.
3. **Chapter 3 — Strings, Vectors, and Arrays**: Compare sizing, subscripting and iterator access across sequence types.
4. **Chapter 4 — Expressions**: Separate associativity from evaluation order and implicit conversions.
5. **Chapter 5 — Statements**: Branches, loops and exceptions organize control flow.
6. **Chapter 6 — Functions**: Compare value and reference parameters, trace returns and resolve overloads.
7. **Chapter 7 — Classes**: Give sales records constructors, member operations and access control.
8. **Chapter 8 — The IO Library**: Stream state and shared interfaces support console, file and string processing.
9. **Chapter 9 — Sequential Containers**: Compare insertion and erasure costs and identify invalidated iterators.
10. **Chapter 10 — Generic Algorithms**: Predicates and lambdas customize sorting, searching and duplicate removal.
11. **Chapter 11 — Associative Containers**: Ordered and unordered containers support word counts and key lookup.
12. **Chapter 12 — Dynamic Memory**: Smart pointers keep text and line numbers alive for search results.
13. **Chapter 13 — Copy Control**: Coordinate copying, moving, assignment and destruction for value-like and shared objects.
14. **Chapter 14 — Overloaded Operations and Conversions**: Design operators for class types and diagnose ambiguous conversions.
15. **Chapter 15 — Object-Oriented Programming**: Pricing policies and a query hierarchy illustrate virtual dispatch.
16. **Chapter 16 — Templates and Generic Programming**: Follow argument deduction, instantiation and specialization.
17. **Chapter 17 — Specialized Library Facilities**: Explore tuples, bitsets, regular expressions, random numbers and stream formatting.
18. **Chapter 18 — Tools for Large Programs**: Exceptions, namespaces and multiple inheritance organize interactions across components.
19. **Chapter 19 — Specialized Tools and Techniques**: Examine runtime type identification, pointers to members, unions and low-level controls.
