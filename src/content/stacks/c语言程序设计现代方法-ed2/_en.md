---
title: "C Programming: A Modern Approach"
oneLiner: "An inventory table evolves from an array of structures into a linked list, and a stack interface shows how to keep changes in memory layout inside a module."
prerequisites: "Ability to edit a text file and run a compiler. C can be your first programming language."
readingApproach: "Run the same insertions and searches in the inventory programs from Chapters 16 and 17, then compare the three stack implementations in Chapter 19."
sourceDigest: "f532dedb07779e8db80e7452545d85c1083cd407c93b17db100d5c99845d1d21"
---

## Extended Abstract

Each part in a warehouse has a number, a name, and a quantity on hand. Group those fields in a structure and put the structures in an array. You can now search by number, adjust stock, and print a report. What has to change when the warehouse carries more distinct parts than the array can hold? K. N. King introduces the costs of allocation, links, and storage management through a program the reader already knows how to operate.

The first chapters move from input, output, expressions, and control flow to arrays and functions. Readers process sequences by index before learning about addresses, indirection, and pointer arithmetic. They can then explain what information survives when an array is passed to a function. Declarations, headers, and separate compilation extend the discussion across source files. The library chapters supply tools for files, characters, and errors.

Once the inventory uses a linked list, insertion must locate the right position and connect the new node to the existing chain. Chapter 19 reverses the exercise. It establishes a public stack interface first, then implements it with a fixed array, a dynamically allocated array, and a linked list. Comparing the versions reveals which changes affect callers and which stay inside the implementation.

## Key Pillars

- **Type conversions** influence intermediate results. Assigning an integer quotient to a floating-point variable cannot restore the discarded fraction.
- **Array parameters** are adjusted to pointer parameters. A function that visits every element often needs a separate length from its caller.
- **String terminators** occupy storage. A buffer for a C string must accommodate the final zero byte as well as the contents.
- **Opaque types** keep the complete structure definition inside the implementation. Clients manipulate stacks through the agreed operations without direct access to fields.

## Distinctive Value & Scope

Chapter questions help investigate surprising compiler results, while projects test the rules in complete programs. The revised Chinese edition adds material on C11 and C18. Platform-specific integer widths and compiler extensions still require implementation documentation.
