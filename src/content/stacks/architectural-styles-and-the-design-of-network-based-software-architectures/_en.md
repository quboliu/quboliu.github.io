---
title: "Architectural Styles and the Design of Network-based Software Architectures"
oneLiner: "Fielding derives REST from the demands of an evolving Web and weighs the costs of a uniform interface against its benefits for the network."
prerequisites: "Basic familiarity with HTTP requests, proxies, and caches."
readingApproach: "Read the derivation in Chapter 5, revisit the comparison of styles in Chapter 3, and test your understanding against Chapter 6."
sourceDigest: "92ddd0294f94c67a326e82fdb5b8ecd2f0a94af4d64ca98dba26de7c1928916e"
---

## Extended Abstract

Browsers, servers, and proxies belong to different organizations. Nobody can make all of them upgrade on the same day. How can a network keep growing while older programs continue to work with new services? Fielding draws on the early development of the Web to ask which restrictions on interactions between components give the system as a whole the properties its participants need.

The dissertation distinguishes runtime architecture from the static organization of a program. Fielding compares network styles in terms of performance, scalability, visibility, and modifiability. Chapter 5 begins with a system free of constraints. It introduces client and server roles, stateless communication, caching, a uniform interface, and layers. At each step Fielding identifies the capability gained and the design freedom surrendered.

Read the last two chapters together to connect the abstract distinction between a resource and a representation with the evolution of identifiers and protocols. An address can keep identifying today’s weather while the content returned changes every morning. Separating what the address identifies from what travels over the network explains how a link can remain useful for years.

## Key Pillars

- **Stateless communication** requires a request to carry the information needed to understand it. A server can maintain resource state without retrieving the context of a previous conversation.
- **Caching** allows reuse of a response marked as cacheable. Avoiding a whole network interaction can save considerable time at the risk of serving a stale representation.
- **A uniform interface** lets intermediaries understand the semantics of common operations. An interface tailored to one application might transfer the same information more efficiently.
- **Hypermedia** puts possible next actions in a representation. Clients advance application state by following the links and using the controls they receive.

## Distinctive Value & Scope

The dissertation gives reviewers two useful questions to ask about an architectural decision. Which property does this constraint protect? Who would feel its removal? The protocol examples reflect the early Web. Engineers implementing a proxy or cache today will also need current specifications to settle details of behavior.
