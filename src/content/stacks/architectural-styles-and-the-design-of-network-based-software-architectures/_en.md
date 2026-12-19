---
title: "Architectural Styles and the Design of Network-based Software Architectures"
oneLiner: "Fielding derives REST from the demands of an evolving Web and weighs the costs of a uniform interface against its benefits for the network."
prerequisites: "Basic familiarity with HTTP requests, proxies, and caches."
readingApproach: "Read the derivation in Chapter 5, revisit the comparison of styles in Chapter 3, and test your understanding against Chapter 6."
sourceDigest: "157a50978f164a6426fa2e8d83d5f44dd15d601dd6d92e9b5238c0d6d355774b"
---

## Book Abstract

A weather report can change every day at a stable address. Yesterday’s forecast can also have a permanent address of its own. Fielding’s distinction between a resource and a representation accounts for both cases. An identifier names a concept whose mapping to values may change over time. A message carries a selected representation. Browsers, proxies, and servers can evolve independently as long as they agree on the rules of interaction.

The dissertation defines architecture in terms of a running system. It compares styles based on data flow, replication, hierarchy, mobile code, and peer interaction. Fielding then takes the requirements of a global hypermedia system and derives REST by adding constraints one at a time. Each step has consequences that can be examined separately. Including all the information needed to understand a request makes interactions more visible to intermediaries and can also increase the volume of repetitive data.

Fielding tests the model against decisions he helped make during URI and HTTP standardization. A uniform interface gives up some of the efficiency of operations tailored to a particular application. Its benefits are especially valuable when participants belong to different organizations and have to accommodate changes they cannot plan together.

## Mental Models

- **Observe the running system**: Map the data passing through connectors between components and identify the interactions that configuration permits.
- **Add constraints incrementally**: Start with an unconstrained system. For each rule, identify the designs it excludes and the properties it induces.
- **Change vantage points**: Read the same message as a browser, a shared cache, and an origin server. What can each infer?

## Core Theses

- **Identity can outlast a value**: A resource identifier can keep naming the same concept while the mapping to particular values changes.
- **Statelessness governs session dependence**: Each request supplies the context needed to understand it. Servers retain resource state while clients track application progress.
- **Caching changes the interaction count**: Reusing a fresh response can eliminate a round trip. Reusing stale data inappropriately compromises reliability.
- **Uniformity requires hypermedia**: Resource identification, manipulation through representations, and self-descriptive messages work alongside controls that reveal possible next actions.

## Chapter Guide

1. **Chapter 1 — Software Architecture**: Components, connectors, data, and configurations supply a vocabulary for describing families of architectures.
2. **Chapter 2 — Network-based Application Architectures**: Distinguish network applications from distributed computation and define criteria including performance, scalability, modifiability, and visibility.
3. **Chapter 3 — Network-based Architectural Styles**: Compare the properties induced by pipes and filters, caches, layered systems, mobile code, and peer interaction.
4. **Chapter 4 — Designing the Web Architecture: Problems and Insights**: Open participation and independent deployment make coexistence of old and new components a central problem for Web standards.
5. **Chapter 5 — Representational State Transfer (REST)**: Derive the style from client–server separation through layering and optional code on demand, then examine its architectural views.
6. **Chapter 6 — Experience and Evaluation**: Examine how the definition of resources in URI and the treatment of caches and intermediaries in HTTP fit the model.
