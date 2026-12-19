---
title: "Event-Driven Architecture in Golang"
subtitle: "Building complex systems with asynchronicity and eventual consistency"
oneLiner: "An order’s journey through a marketplace shows how asynchronous messages change transaction boundaries and recovery."
prerequisites: "Familiarity with Go, database transactions, and message queues."
readingApproach: "Start with the MallBots modules in Chapter 3 and simulate duplicate delivery after reading Chapters 7 through 9."
sourceDigest: "89a98b6311279b35bda95d66f1fb6c44cc89565048fb54ed0f9208e455849ae3"
---

## Extended Abstract

An order reaches the database, then the process exits before notifying other modules. A customer looking for that order may find nothing in search. Stack uses a marketplace called MallBots to explore how a question once answered by a function’s return value becomes a question for several participants. Who knows that work has finished? Who knows enough to resume it after an interruption?

Stack starts with the marketplace in one process and uses domain events to move side effects out of business operations. He introduces event sourcing selectively and gradually replaces calls between modules with messages. A new order search module draws on several sources, showing how a view tailored to queries can evolve independently of the model that accepts writes.

Order creation brings those decisions together. Even after one step succeeds, a later participant can reject a request. A saga orchestrator tracks progress and issues the next command or requests compensation. Stack then narrows the focus to a single local commit to check whether a business change and its outgoing message can survive a crash together.

## Key Pillars

- **Domain events** record facts about the business. Publishing across modules requires deciding which details the sender can promise to other teams.
- **Event sourcing** restores an aggregate by replaying its history in order. As the stream grows, loading time becomes worth measuring.
- **Query projections** organize incoming data into searchable records. Avoiding remote calls at query time means accounting for updates that have yet to arrive.
- **Inbox and outbox records** preserve the identifiers of processed messages and the messages awaiting publication, respectively. Both give recovery code a durable basis for retries.

## Distinctive Value & Scope

Following one marketplace through modeling, messaging, contract tests, and observability makes it easier to pinpoint the step where a failure occurs. The implementation uses NATS JetStream and a particular cloud environment. Moving to another platform calls for a fresh look at acknowledgments, redelivery rules, and durability guarantees.
