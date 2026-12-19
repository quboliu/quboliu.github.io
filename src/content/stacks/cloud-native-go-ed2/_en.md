---
title: "Cloud Native Go"
subtitle: "Building Reliable Services in Unreliable Environments"
oneLiner: "Trace a key-value write from concurrency control inside one Go process to agreement on command order across replicas."
prerequisites: "Familiarity with Go interfaces, maps, channels, HTTP handlers, and basic concurrent programs."
readingApproach: "Compare the write paths in Chapters 5 and 13. Mark where the data changes, then revisit Chapter 12 to examine input handling and transport."
sourceDigest: "74aa76868cecc98c668975b9f889d10dfb19e68ace84bea5fb3379229f4a33c9"
---

## Extended Abstract

Two servers each protect a map with a read-write mutex. Both receive two updates to the same key. If the servers process them in opposite orders, both locks can work perfectly and the maps can still disagree. The second edition returns to the key-value service from Chapter 5 to ask how several nodes can agree on a sequence of commands.

Matthew Titmus first uses Go channels and interfaces to organize concurrent tasks. He then examines retries, timeouts, configuration, and tracing in running services. Two new chapters ask whether a service should accept a command and how its replicas should execute it. The first covers input validation, authentication, and access control. The second explores consistency models and consensus algorithms alongside the tradeoffs between synchronous and asynchronous replication.

Chapter 13 splits a write into two steps. The service encodes the operation as a command and submits it to Raft. Once the log entry commits, the state machine’s `Apply` method interprets the command and updates the map in memory. Comparing this path with the earlier direct update makes it possible to point to the code responsible for ordering commands and the code responsible for executing them.

## Key Pillars

- **Retry semantics** depend on the effect of an operation. A timeout tells the client that its wait ended. The server may already have performed the write.
- **Input handling** depends on where the data goes. Parameterized queries separate values from SQL instructions. Authentication establishes who sent the request.
- **Replication lag** affects what clients observe. When a leader acknowledges a write before propagating it asynchronously, another replica may still return the old value.
- **State machine replication** relies on replicas starting in the same state and applying deterministic commands in the same order to produce the same result.

## Distinctive Value & Scope

The second edition connects consensus to a familiar HTTP service. Titmus spells out the limits of the final example. Nodes cannot yet join an existing cluster, and persisting and restoring state remain future work. The example supports tracing a command through the service. Testing recovery across multiple nodes requires those additional pieces.
