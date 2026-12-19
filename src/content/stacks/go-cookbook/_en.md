---
title: "Go Cookbook"
subtitle: "Expert Solutions for Commonly Needed Go Tasks"
oneLiner: "Neighboring recipes compare representations and processing strategies for tasks ranging from reading CSV records to finding shortest paths."
prerequisites: "Ability to use Go functions, slices, maps, and structs."
readingApproach: "Compare the Chapter 8 readers on a file with a header. Then read the heap and shortest path recipes in Chapter 14 together."
sourceDigest: "befaec5671c72b0fae66b68c338d76099adc760188ee0cc099dda37409c5783b"
---

## Book Abstract

Reading a table with a header might mean skipping the first row. It might also involve changing the delimiter used between fields, filtering records, and writing the result one row at a time. Sau Sheong Chang places these small variations side by side. Readers can start with the recipe closest to the immediate problem and look next door to see which lines change when the size or shape of the input changes.

After package dependencies, errors, and logging, the book moves through functions, strings, and general input and output to specific formats. A record might become a struct, a map, or a binary representation. The data structure chapters shift attention from storing values to accessing them. Queues, heaps, and graphs lead up to finding a shortest path.

Image processing, networking, and web services bring these operations into applications. The closing chapters on tests and benchmarks offer ways to compare competing recipes. The examples are small enough to run independently. Combining them into a long-running program leaves the reader to establish boundaries on input, rules for concurrent access, and a policy for handling failures.

## Mental Models

- **Vary one condition**: Switch from reading a whole table to reading rows while holding input and expected output fixed.
- **Choose by access pattern**: Ask whether the next item should be the oldest, newest, or highest priority.
- **Check format boundaries**: Encode and decode a record and inspect which field types and missing values survive.

## Core Theses

- **Row processing saves space**: When rows can be consumed independently, the application can discard earlier records.
- **Representation shifts validation**: Known fields can decode into a struct. Dynamic maps leave some type checks to consumers.
- **Binary layouts require agreement**: Readers and writers must agree on field order and width to interpret the same bytes consistently.
- **Timing defines the comparison**: Including fixture setup changes the measured cost per operation. Competing implementations need equivalent timing boundaries.

## Chapter Guide

1. **Chapter 1 — Getting Started Recipes**: Run small programs, import an external package, and log events.
2. **Chapter 2 — Module Recipes**: Inspect available versions, manage dependencies, and select local replacements.
3. **Chapter 3 — Error Handling Recipes**: Handle repetitive checks, wrapped errors, panic recovery, and interrupts.
4. **Chapter 4 — Logging Recipes**: Customize standard log fields, write to files, and distinguish levels.
5. **Chapter 5 — Function Recipes**: Compare variadic signatures with functions accepting multiple types.
6. **Chapter 6 — String Recipes**: Combine replacement, splitting, joining, and HTML escaping.
7. **Chapter 7 — General Input/Output Recipes**: Copy data between readers and writers and apply the operations to text files.
8. **Chapter 8 — CSV Recipes**: Compare bulk and row operations, remove headers, and skip selected records.
9. **Chapter 9 — JSON Recipes**: Parse known schemas, unstructured content, and streams of objects.
10. **Chapter 10 — Binary Recipes**: Round-trip records through gob and a custom binary layout.
11. **Chapter 11 — Date and Time Recipes**: Apply time arithmetic, time zones, pauses, and display formats.
12. **Chapter 12 — Structs Recipes**: Construct instances, attach methods, and compose existing structs.
13. **Chapter 13 — Data Structure Recipes**: Examine access, mutation, and synchronization for arrays, slices, and maps.
14. **Chapter 14 — More Data Structure Recipes**: Move from queues, sets, and heaps to graphs and shortest paths.
15. **Chapter 15 — Image-Processing Recipes**: Load, create, and save images and manipulate pixels with a vertical flip.
16. **Chapter 16 — Networking Recipes**: Implement both client and server for TCP and UDP.
17. **Chapter 17 — Web Recipes**: Handle uploads, serve JSON APIs, and render templates.
18. **Chapter 18 — Testing Recipes**: Organize subtests, generate random inputs, and exercise web services.
19. **Chapter 19 — Benchmarking Recipes**: Run benchmarks separately, adjust timing boundaries, and compare repeated results.
