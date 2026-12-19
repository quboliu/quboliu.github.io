---
title: "Event-Driven Architecture in Golang"
subtitle: "Building complex systems with asynchronicity and eventual consistency"
oneLiner: "An order’s journey through a marketplace shows how asynchronous messages change transaction boundaries and recovery."
prerequisites: "Familiarity with Go, database transactions, and message queues."
readingApproach: "Start with the MallBots modules in Chapter 3 and simulate duplicate delivery after reading Chapters 7 through 9."
sourceDigest: "ae8ad8160c7c904b38eb32ea9b3a2007accff0506cf069fef093babf2775021c"
---

## Book Abstract

An order reaches the database and the process exits before notifying other modules. Sending the message first creates a different hazard. A consumer might act on an order that never commits. Michael Stack follows an order through the MallBots shopping application to ask what evidence each module has that its work succeeded and where it can resume after a crash.

The project begins with EventStorming and a modular monolith in Go. Domain events move side effects out of business methods, and event sourcing preserves the changes to an aggregate. With NATS JetStream in place, a shopping basket can consult a local copy of store information. An order search module combines updates from several sources. Queries lose synchronous dependencies at the expense of having to tolerate different views of the same business at different points in time.

A saga tracks the progress of order creation across modules. An inbox and an outbox address duplicate and missing messages within individual steps. Contract tests, deployment to AWS, and telemetry complete the exercise. By postponing the split into independently deployed services, Stack lets readers observe the consequences of asynchronous communication separately from those of changing the deployment model.

## Mental Models

- **Identify message intent**: Distinguish facts, commands, and replies to locate responsibility for the next step.
- **Reconstruct state over time**: Replay changes for one aggregate and identify the streams a search page must combine.
- **Crash at commit boundaries**: Stop before and after database writes, publication, and acknowledgment. Inventory the durable evidence left behind.

## Core Theses

- **Event sourcing changes the record of truth**: A durable event sequence reconstructs the aggregate while projections can follow query patterns.
- **State transfer removes callbacks**: Consumers trade calls to the producer at query time for the risk of stale local copies.
- **Compensation needs business rules**: Earlier saga steps may already have committed. Recovery requires explicit actions that counter their effects.
- **Reliable publication can repeat**: Committing outgoing messages with business changes prevents omissions. Receivers still need to recognize retries by the relay.

## Chapter Guide

1. **Chapter 1 — Introduction to Event-Driven Architectures**: MallBots illustrates how exchanging facts loosens dependencies and complicates tracing.
2. **Chapter 2 — Supporting Patterns in Brief**: Domain-centric architectures and DDD establish responsibilities alongside separate command and query models.
3. **Chapter 3 — Design and Planning**: EventStorming uncovers workflows and boundaries that inform architectural decision records.
4. **Chapter 4 — Event Foundations**: Classify events at module boundaries and move side effects into domain event handlers.
5. **Chapter 5 — Tracking Changes with Event Sourcing**: Persist aggregate streams in the monolith and explore stream lifetimes and query models.
6. **Chapter 6 — Asynchronous Connections**: Connect Store Management and Shopping Baskets through publication and subscription on NATS JetStream.
7. **Chapter 7 — Event-Carried State Transfer**: Replace synchronous lookups with local reads and combine events from several sources for order search.
8. **Chapter 8 — Message Workflows**: Compare distributed transaction options and drive order creation with saga commands and replies.
9. **Chapter 9 — Transactional Messaging**: Locate gaps between local commits and broker operations and introduce inboxes and outboxes.
10. **Chapter 10 — Testing**: Allocate checks across unit, integration, contract, and end-to-end tests.
11. **Chapter 11 — Deploying Applications to The Cloud**: Split modules into services and use Terraform to provision AWS infrastructure and deploy them.
12. **Chapter 12 — Monitoring and Observability**: Instrument the services with OpenTelemetry and Prometheus and inspect the resulting telemetry.
