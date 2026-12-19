---
title: "Fenix Architecture"
subtitle: "Building a Reliable Large-Scale Distributed System"
oneLiner: "A bookstore purchase reveals how transactions, remote calls, and traffic controls share responsibility for reliability as a system splits into services."
prerequisites: "Familiarity with web requests, database transactions, and basic service deployment."
readingApproach: "Sketch the bookstore purchase first. Mark possible failures as you read about transactions, fault tolerance, and observability."
sourceDigest: "93c91bbbad39fd507560d43dd197946748bab3905e56026cdeb60ccea8d3a7d5"
---

## Extended Abstract

A bookstore sells a book. The buyer pays, the seller receives the money, and the warehouse deducts a copy from stock. A local transaction can commit all three changes together when the tables share a database. Give each operation to a separate service and a question arises. If payment succeeds and inventory never replies, who can determine the outcome of the sale?

Zhou Zhiming traces the evolution from monoliths to microservices before following a request through the resulting architecture. Remote calls need a convention for expressing operations. Transactions specify which changes must commit together. Caches influence when readers see those changes. Once services cooperate across machines, discovery, traffic controls, and recovery policies determine whether a request can reach an instance capable of handling it.

The companion bookstore project keeps the business problem stable across implementations. Pick one call and locate the application code that chooses a destination instance. Then examine which decisions a proxy takes over when a service mesh enters the picture. A deployment diagram reveals where work that disappeared from the application now runs.

## Key Pillars

- **Transaction boundaries** define what a database can roll back together. Services need a way to confirm uncertain outcomes or compensate for completed steps.
- **Cache freshness** depends on when copies expire. Following an update means accounting for responses stored in browsers and intermediaries.
- **Traffic controls** distinguish arrival rate from concurrency. Slower responses downstream increase the number of outstanding requests even at a steady arrival rate.
- **Distributed tracing** links calls across services using a shared trace identifier, helping readers locate queues and remote waits on a timeline.

## Distinctive Value & Scope

Keeping the purchase constant makes changes in the division of labor between developers and platform operators visible. The deployment examples reflect the software available when the book appeared. Check component interfaces and defaults against the versions used for an experiment.
