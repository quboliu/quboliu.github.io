---
title: "Domain-Driven Design with Golang"
subtitle: "Use Golang to create simple, maintainable systems to solve complex business problems"
oneLiner: "A coffee company’s purchase and recommendation workflows show how business rules become Go types, methods, and tests."
prerequisites: "Ability to read and write Go structs, interfaces, and unit tests."
readingApproach: "Run the purchase flow in Chapter 5, then compare the recommendation service in Chapter 6 and annotate terms whose meanings change."
sourceDigest: "1ebc4cde586d23166b6035b4b188ea72a0b2d8484b299fecb069d8fb6c14cbe6"
---

## Book Abstract

A hotel partner quotes a nightly rate. A traveler wants to know whether the entire stay fits a budget. If a recommendation team simply adopts the fields returned by its supplier, where does the relationship between nights and total cost belong? Boyle uses differences in meaning like this to show how conversations with domain experts shape Go types, interfaces, and tests.

The first half separates subdomains and bounded contexts before asking which objects require identity, which values can be replaced as a whole, and which rules must hold across a change. Two independent projects put those choices to work. CoffeeCo extends a monolithic purchase flow with payments, CoffeeBux, and discounts specific to individual stores. At a travel comparison site, an anti-corruption layer translates hotel offers from a partner system into data the recommendation service can use.

Once work crosses a process boundary, a single method call may give way to several steps that can fail independently. The closing chapters connect failure handling and behavioral tests to the original modeling decisions. For applications that mainly store and retrieve records, the cost of maintaining these abstractions deserves as much attention as their benefits.

## Mental Models

- **Probe the vocabulary**: Ask each team for a concrete price and mark its unit and applicable dates.
- **Test for identity**: Substitute an object with identical attributes. Would the business still need to track the original?
- **Design from the use case**: Specify what the recommendation algorithm needs before adapting the partner protocol to that interface.

## Core Theses

- **Language has a scope**: Explicit translation lets the same term carry different rules in separate contexts.
- **Aggregates protect consistency**: Routing changes through a root allows checks involving several members before a change takes effect.
- **Repositories isolate persistence**: The application can request products in domain terms while the implementation handles database queries.
- **Deployment adds obligations**: Models can have boundaries inside a monolith. Separate services add network failures, deployment work, and monitoring costs.

## Chapter Guide

1. **Chapter 1 — A Brief History of Domain-Driven Design**: Trace the origins and adoption of DDD and identify problems that justify a modeling investment.
2. **Chapter 2 — Understanding Domains, Ubiquitous Language, and Bounded Contexts**: Identify subdomains and map the relationships that determine where particular terms apply.
3. **Chapter 3 — Entities, Value Objects, and Aggregates**: Express identity and value equality in Go and discover aggregate boundaries through invariants.
4. **Chapter 4 — Exploring Factories, Repositories, and Services**: Separate object construction, persistence, domain calculations, and application coordination.
5. **Chapter 5 — Applying Domain-Driven Design to a Monolithic Application**: Build product storage and payments for CoffeeCo, then add CoffeeBux and store discounts.
6. **Chapter 6 — Building a Microservice Using DDD**: A travel service translates hotel offers through an anti-corruption layer and exposes recommendations to other teams.
7. **Chapter 7 — DDD for Distributed Systems**: Compare failure handling in two-phase commit and sagas alongside CQRS, events, and message buses.
8. **Chapter 8 — TDD, BDD, and DDD**: Move from a failing test to minimal code and refactoring, then describe acceptance criteria in business language.
