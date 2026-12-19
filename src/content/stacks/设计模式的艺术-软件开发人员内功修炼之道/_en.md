---
title: "The Art of Design Patterns"
subtitle: "Building Core Skills for Software Developers"
oneLiner: "Examples from image viewing, logging, and ticket pricing reveal which classes should change together when a requirement changes."
prerequisites: "Familiarity with classes, interfaces, inheritance, composition, and basic Java."
readingApproach: "Sketch the image viewer, add a format and a platform separately, and compare the classes touched by each change."
sourceDigest: "5e6f84984ae02ac12e963f488b28662a7bf49d02e5876514911277e5ad577f3b"
---

## Book Abstract

An image viewer must handle several file formats on several operating systems. With a subclass for every combination, adding one format requires a new implementation for each platform. Liu Wei uses this example to raise a question that precedes drawing the class diagram. How many aspects of the problem can change independently?

The book introduces object-oriented design principles and UML before grouping patterns by creation, structure, and behavior. How much must a caller know about the concrete type of an object it needs? Can a structure separate independent sources of change? When objects collaborate, how many callers must change with a single business rule? These questions also give readers a way to compare patterns that look similar on paper.

Each worked example comes with a separate exercise. Bridge begins with the image viewer and asks readers to design a data conversion tool. Once image formats and drawing platforms give way to data sources and output formats, the original class names offer little help. Readers must identify the interface through which the two families of objects can cooperate. A further requirement tests the design. Counting the existing classes it touches reveals which changes the abstraction accommodates.

## Mental Models

- **Draw axes of change**: Add a format and a platform in separate trials. Mark classes touched by both.
- **Read dependencies from clients**: Circle concrete names clients must know. Can different objects create, select and use a product?
- **Distinguish wrappers by intent**: An adapter translates calls, a decorator adds duties and a proxy controls access.

## Core Theses

- **Abstract factories favor new families**: A new skin adds implementations. A new widget category changes the factory contract across skins.
- **Bridge limits combinations**: A stable drawing interface lets parsers and platforms grow independently without a subclass for each pairing.
- **Shallow copies share mutable objects**: Reports sharing an attachment see each other’s edits. Copy depth follows the need for independent editing.
- **Visitors favor new operations**: Stable employee types make new reports easy to add. New types require every visitor to handle them.

## Chapter Guide

1. **Chapter 1 — An Overview of Design Patterns**: Relates recurring design problems to pattern names, applicability and categories.
2. **Chapter 2 — UML Class Diagrams and Object-Oriented Design Principles**: Reads inheritance, associations and dependencies through seven principles of responsibility and coupling.
3. **Chapter 3 — Singleton**: Compares eager and lazy load balancer initialization under concurrency.
4. **Chapter 4 — Simple Factory**: Centralizes chart selection and locates the branch needed for a new chart.
5. **Chapter 5 — Factory Method**: Pairs loggers with concrete factories selected through configuration.
6. **Chapter 6 — Abstract Factory**: Groups widgets by skin and examines the cost of another widget category.
7. **Chapter 7 — Prototype**: Copies weekly reports and attachments to explore cloning depth and prototype management.
8. **Chapter 8 — Builder**: A director sequences game character assembly while builders supply parts.
9. **Chapter 9 — Adapter**: Adapts a closed algorithm library through inheritance or delegation.
10. **Chapter 10 — Bridge**: Combines independently extensible image formats and platform renderers at runtime.
11. **Chapter 11 — Composite**: Builds a file scanning tree and asks whether leaves should expose child operations.
12. **Chapter 12 — Decorator**: Wraps interface components and examines which added operations clients can see.
13. **Chapter 13 — Facade**: Offers a single entry to a file processing sequence to reduce client dependencies.
14. **Chapter 14 — Flyweight**: Shares stones by color and supplies board coordinates on placement.
15. **Chapter 15 — Proxy**: Preserves a query interface while adding access checks and billing records.
16. **Chapter 16 — Chain of Responsibility**: Routes purchase requests through approval levels according to spending authority.
17. **Chapter 17 — Command**: Binds keys to commands so controls and receivers can vary independently.
18. **Chapter 18 — Interpreter**: Parses robot commands into expressions governed by a small grammar.
19. **Chapter 19 — Iterator**: Moves traversal state into an iterator that hides sales collection internals.
20. **Chapter 20 — Mediator**: Coordinates interactions between customer management controls through a mediator.
21. **Chapter 21 — Memento**: Saves state before a chess move and tests what undo restores.
22. **Chapter 22 — Observer**: Uses a multiplayer distress call to examine registration, removal and notification.
23. **Chapter 23 — State**: Uses balance changes to switch account states and permitted actions.
24. **Chapter 24 — Strategy**: Encapsulates cinema discounts as interchangeable pricing algorithms.
25. **Chapter 25 — Template Method**: Fixes the interest calculation sequence and delegates account-specific steps to subclasses.
26. **Chapter 26 — Visitor**: Dispatches departmental reports by employee type and compares extending reports with extending types.
