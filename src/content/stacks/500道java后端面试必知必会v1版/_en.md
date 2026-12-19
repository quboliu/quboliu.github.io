---
title: "500 Essential Java Backend Interview Questions"
oneLiner: "A series of interview questions tests how far you can trace a backend operation, from a Java expression that fails to compile to a message delivered twice."
prerequisites: "Ability to read Java classes and collection operations and write simple database queries."
readingApproach: "Cover the answers, explain each result aloud, and write a small example that distinguishes the alternatives. Record the JDK version you use."
sourceDigest: "5cf8385aa6ae9341064a02b1c3f347d77e51871ecbd5e75de70cd88e6d72f335"
---

## Extended Abstract

Take a Java variable of type `short`, add one, and assign the result back to the variable. Why does the compiler accept only one of two apparently equivalent spellings? The preface describes a familiar problem for someone who has finished a first pass through Java. How much of it can you actually explain? Predicting which statement compiles gives you a concrete test. Explaining the prediction requires accounting for the intermediate type and the conversion on assignment.

The questions move from syntax, generics, reflection, and strings to collections, concurrency, and the virtual machine. The framework sections ask how a container manages objects, how a request reaches a controller, and how a mapped statement receives parameters. Networking, operating systems, databases, and middleware get separate groups of questions. One way to connect them is to follow a request through connection setup, record lookup, cache population, and message delivery.

The questions on hash tables reward answering several in succession. Draw the buckets and nodes, then mark where an insertion computes a position, compares keys, and triggers a resize. Switch to a lookup and explain why a null result leaves a question open. Adding a second thread exposes the assumptions about exclusive access implicit in the drawing.

## Key Pillars

- **Type conversion** determines whether the result fits the assignment rules. Compound assignment includes a conversion that explains the difference between the two spellings.
- **Map semantics** allow a null result to have two meanings when the map accepts null values. A separate membership test distinguishes them.
- **A covering index** supplies every column a query needs. Changing just the list of selected columns can introduce another lookup.
- **Idempotent consumption** preserves the intended outcome across repeated deliveries. Consider a payment that succeeds just before the acknowledgment goes missing.

## Distinctive Value & Scope

The collection helps identify steps you skip when explaining a mechanism. Adjacent questions compare hash table implementations across JDK releases, making version dependencies easier to spot. For an interview about a particular system, check those details against its library source and database execution plans.
