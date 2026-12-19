---
title: "The Art of Design Patterns"
subtitle: "Building Core Skills for Software Developers"
oneLiner: "Examples from image viewing, logging, and ticket pricing reveal which classes should change together when a requirement changes."
prerequisites: "Familiarity with classes, interfaces, inheritance, composition, and basic Java."
readingApproach: "Sketch the image viewer, add a format and a platform separately, and compare the classes touched by each change."
sourceDigest: "566519607786d9ac18d52c74f83ea0e88e202926099e4e983564834cedc39546"
---

## Extended Abstract

An image viewer must handle several file formats on several operating systems. With a subclass for every combination, adding one format requires a new implementation for each platform. Liu Wei uses this example to raise a question that precedes drawing the class diagram. How many aspects of the problem can change independently?

The book introduces object-oriented design principles and UML before grouping patterns by creation, structure, and behavior. How much must a caller know about the concrete type of an object it needs? Can a structure separate independent sources of change? When objects collaborate, how many callers must change with a single business rule? These questions also give readers a way to compare patterns that look similar on paper.

Each worked example comes with a separate exercise. Bridge begins with the image viewer and asks readers to design a data conversion tool. Once image formats and drawing platforms give way to data sources and output formats, the original class names offer little help. Readers must identify the interface through which the two families of objects can cooperate.

## Key Pillars

- **Factory Method** lets a concrete factory decide which logger to create. Business code that writes to the log depends on a common interface.
- **Bridge** gives an image a reference to a drawing interface. Format parsers and platform renderers can evolve independently and combine at runtime.
- **Composite** gives files and folders a common operation. A scan starting at the root passes recursively through folders to their children.
- **Strategy** puts movie ticket discounts in interchangeable objects so the pricing procedure can remain stable as individual promotions change.

## Distinctive Value & Scope

The paired examples test whether readers can recognize a familiar design problem in unfamiliar business terms. The exercises make the sources of change unusually clear. In a working codebase, revision history can help determine whether a particular change occurs often enough to justify another interface and an indirect call.
