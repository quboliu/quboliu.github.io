---
title: "Principles of Computer System Design: An Introduction"
oneLiner: "From binding names to recovering state, the authors examine how systems uphold agreements between modules."
prerequisites: "Familiarity with procedure calls, memory, network communication, and simple pseudocode."
readingApproach: "Draw the modules involved in resolving a name, then introduce lost messages and failed machines as you read Part II."
sourceDigest: "3541e7be4bd870c6d35a1c28c6dd05ed5b935e975343c86045d435a1f0d47eea"
---

## Extended Abstract

A program hands a name to a system and gets an object back. Resolve the same name in another directory and the answer may change completely. Saltzer and Kaashoek use familiar observations like this to ask what a module must specify about the context in which its operations make sense.

Part I develops ways to decompose a system and examines how names let modules share resources. A client and a service can limit the state each party can change directly. Virtualization gives each of several users the appearance of a separate resource. Part II connects modules through networks that can lose messages. If a failure interrupts an update, how can a client tell whether the operation took effect? What answers can different replicas safely give?

Tracing a request across interfaces reveals the limits of local guarantees. A service might complete an update only to lose the reply in transit. When the client times out and repeats the request, how can the service recognize a duplicate? The problem connects identifiers in a communication protocol with the state an atomic operation needs to preserve.

## Key Pillars

- **Name binding** distinguishes a name, its interpreting context, and its target. Replacing an implementation and changing the scope of sharing become separate choices.
- **Enforced modularity** restricts communication paths, reducing opportunities for one module to overwrite another module’s private state accidentally.
- **Atomicity** requires a point at which a set of changes takes effect together and a way to recover an allowed state after an interruption.
- **Replica consistency** constrains the order of updates visible to observers. Stronger guarantees can require additional communication to coordinate replicas.

## Distinctive Value & Scope

Design principles recur across file systems, processors, and distributed services, making the two parts useful for comparing mechanisms. Readers who stop at the six printed chapters miss the treatment of networking and fault tolerance. Evaluating a product also requires checking its actual guarantees under failure.
