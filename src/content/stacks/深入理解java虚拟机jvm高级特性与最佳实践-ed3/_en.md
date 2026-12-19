---
title: "Understanding the JVM"
subtitle: "Advanced Features and Best Practices"
oneLiner: "Heap failures and method calls connect the behavior of Java programs to bytecode, runtime data, and compiled code."
prerequisites: "Ability to write Java and familiarity with classes, inheritance, exceptions, and threads."
readingApproach: "Reproduce a memory failure from Chapter 2, inspect it with the tools in Chapter 4, and use javap when studying method dispatch."
sourceDigest: "5a7d05cd893fc86ba3ff7da996609d771b4730bbbd3420bfc7801d0b0753aa4b"
---

## Book Abstract

A program keeps creating objects until it exhausts the heap. Will more memory let it finish or simply postpone the next failure? Zhou Zhiming asks readers to trigger an allocation failure, capture a heap dump, and follow reference chains back to the roots to discover what still holds those objects.

This way of working backward from an observation recurs throughout the book. Separating the roles of the heap, virtual machine stacks, and method area helps distinguish allocation failures from excessive call depth. In a class file, a method call leaves a symbolic reference in the constant pool and a corresponding invocation instruction. Class loading and dispatch determine how that information translates into runtime behavior.

The same program has a third appearance. Once a hot method goes through the just-in-time compiler, a call may be inlined and even a lock on a temporary object may disappear. Bytecode listings, compilation logs, and small programs help distinguish obligations imposed by the virtual machine specification from optimizations that depend on runtime conditions. The third edition appeared in 2019. Record the virtual machine version, collector, and startup flags when reproducing experiments so that an observation in one configuration stays in context.

## Mental Models

- **Trace failure to a resource**: Identify the exhausted memory area before following reference chains in a heap dump to explain retention.
- **Compare three representations**: Align source, bytecode, and compilation logs to locate the stage at which a call disappears.
- **Separate specification from implementation**: Record the VM version, collector, and flags for each experiment and ask which findings must hold across implementations.

## Core Theses

- **Live references can retain useless data**: Reachability analysis traces objects from a set of roots. Forgotten collection entries can remain reachable long after the application has lost its use for them.
- **A name alone cannot identify a class**: Class identity depends on both a binary name and a defining class loader. Different loaders can define incompatible types from identical bytes.
- **Receiver types influence dispatch**: Method dispatch separates overloading from overriding. With the same descriptor selected at compile time, different receiver types can still lead to different implementations at runtime.
- **Visibility cannot make an increment atomic**: Visibility governs how threads observe writes by other threads. Declaring a counter volatile still leaves the read, increment, and write as separate steps.

## Chapter Guide

1. **Chapter 1 — Getting to Know Java**: Survey the Java platform and VM families and build a JDK for experiments.
2. **Chapter 2 — Java Memory Areas and OutOfMemoryError**: Map runtime areas and HotSpot object layouts to experiments that exhaust different memory resources.
3. **Chapter 3 — Garbage Collectors and Allocation Strategies**: Connect liveness tests to classic and low-latency collectors and observe allocation and promotion.
4. **Chapter 4 — VM Performance Monitoring and Troubleshooting Tools**: Inspect heaps, thread stacks, and collection activity with command-line and graphical tools.
5. **Chapter 5 — Tuning Case Studies and Practice**: Study production failures and compare Eclipse performance before and after configuration changes.
6. **Chapter 6 — Class File Structure**: Decode the constant pool, fields, methods, and attributes to locate data referenced by instructions.
7. **Chapter 7 — Class Loading in the JVM**: Trace loading, linking, and initialization and examine how class loaders interact with modules.
8. **Chapter 8 — The Bytecode Execution Engine**: Trace locals and operands through stack frames and compare dispatch across invocation instructions.
9. **Chapter 9 — Class Loading and Execution in Practice**: Implement remote execution with a custom loader and bytecode changes to connect loading with invocation.
10. **Chapter 10 — Front-End Compilation and Optimization**: Follow Javac through desugaring and build a pluggable annotation processor.
11. **Chapter 11 — Back-End Compilation and Optimization**: Compare just-in-time and ahead-of-time compilation and inspect optimizations in Graal experiments.
12. **Chapter 12 — The Java Memory Model and Threads**: Connect hardware coherence to happens-before rules and distinguish atomicity, visibility, and ordering.
13. **Chapter 13 — Thread Safety and Lock Optimization**: Compare mutual exclusion, nonblocking synchronization, and avoiding shared state, then examine lock elimination and coarsening.
