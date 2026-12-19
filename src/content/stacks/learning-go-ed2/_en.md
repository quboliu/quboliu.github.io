---
title: "Learning Go"
subtitle: "An Idiomatic Approach to Real-World Go Programming"
oneLiner: "Value semantics, small interfaces, and generics help experienced programmers express the dependencies a Go program actually needs."
prerequisites: "Programming experience in another language and familiarity with functions, collections, and basic testing."
readingApproach: "Replace the greeting service’s data source after Chapter 7, then test the caller with the techniques in Chapter 15."
sourceDigest: "9537b9014efb89503cdccb720c3ffbf473e998170e77f99b990215beb4c7703f"
---

## Extended Abstract

A greeting service looks up a name by user ID and writes a greeting to a web page. If a database might replace the map of names tomorrow, how much should the business logic know about storage today? Jon Bodner reduces the requirement to one lookup operation. The consumer specifies the method it needs, and any storage implementation that provides that method can participate.

Earlier chapters on assignment and parameter passing prepare readers for this approach. Decide whether a call needs to change the original value before choosing a pointer. When behavior needs to vary, concrete types can supply methods that callers use through small interfaces. The second edition adds generics, bringing a different requirement into focus. One algorithm can work across several types while preserving a relationship between its input and output types.

The greeting example assembles a logging function, a data store, and business logic before connecting the HTTP handler. Reading backward through constructor parameters produces an inventory of dependencies for testing any one layer. The later discussions of context and testing invite readers to revisit the example and ask how far cancellation should travel and which components can be checked independently.

## Key Pillars

- **Value semantics** – A function receiving a slice gets a copy of its descriptor. Changing an existing element can still affect the caller.
- **Method sets** – A method available only on a pointer type can determine whether a value and a pointer both satisfy a particular interface.
- **Type parameters** – Constraints specify which operations an algorithm needs on its elements while preserving a concrete result type for callers.
- **Error chains** – Choosing whether wrapping exposes an underlying cause determines what callers can rely on when inspecting failures later.

## Distinctive Value & Scope

The book helps experienced programmers reconsider habits acquired in other languages. It introduces reflection and calls across language boundaries. Explaining a particular memory layout or quantifying runtime costs calls for closer inspection of the implementation and measurements.
