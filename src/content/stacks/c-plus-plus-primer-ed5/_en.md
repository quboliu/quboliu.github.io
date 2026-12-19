---
title: "C++ Primer"
oneLiner: "From grouping bookstore transactions to composing text queries, successive revisions of working programs show how to define the behavior of a C++ type."
prerequisites: "Familiarity with variables, loops, functions, and compiling small programs from the command line."
readingApproach: "Keep the Chapter 12 text search program. In Chapter 15, compare single-word and compound queries on the same input."
sourceDigest: "eac1d787576f1fc90544d584f36ed5cb1760b47186d3af8ca98dec024efc9556"
---

## Extended Abstract

A bookstore supplies sales records grouped by book identifier. The program must read them in order and report units sold and revenue for each book. The first chapter puts a ready-made sales type in the reader’s hands. All you need to know is how to read, print, and add records and retrieve an identifier. By the time you define a class yourself, you have tried its interface and know which operations matter.

That shift from using a type to designing one shapes the book. Strings and vectors handle collections of data. Iterators let generic algorithms work on those collections. Dynamic allocation raises questions about how long objects live, and copy control makes the class designer decide what happens to resources when an object is copied. Operator overloading, inheritance, and templates offer choices about which behavior to share and which decisions to defer until runtime.

A text search program brings these choices together. Its first version maps words to sets of line numbers and keeps the original text for display. Suppose a reader now wants lines containing two words but excluding a third. The authors retain the word index and express the request as a combination of query objects. Each object knows how to compute its own result.

## Key Pillars

- **Input state** determines when to report a group. A new identifier closes the preceding group, while the end of input requires a separate step for the last one.
- **Iterator ranges** specify where traversal begins and ends. The same search can cover a whole container or just part of it.
- **Copy control** defines the relationship between copies. Two objects might own independent data or keep one shared allocation alive together.
- **Dynamic binding** supports recursive evaluation. A compound query asks its children for sets of line numbers and combines them according to its operator.

## Distinctive Value & Scope

Revisiting a working program makes it possible to identify the specific difficulty each language feature addresses. The fifth edition uses C++11 and gives sustained practice in designing classes that work with the standard library. Concepts and the ranges library in later standards require additional reading.
