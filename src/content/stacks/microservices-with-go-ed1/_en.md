---
title: "Microservices with Go"
subtitle: "Building scalable and reliable microservices with Go"
oneLiner: "A movie application shows how services find one another, exchange data, and expose failures when metadata and ratings live separately."
prerequisites: "Experience writing a small Go HTTP service and basic knowledge of SQL and containers."
readingApproach: "Build the movie example in order. After adding telemetry, stop a rating instance and inspect traces and alerts."
sourceDigest: "7e5258e21a69265928c8b525534f84d3edb68df735556e38904d2d69df484806"
---

## Extended Abstract

A movie’s release year rarely changes. Viewers can submit new ratings at any time. Someone opening a detail page expects to see both. Shuiskov uses the differences in update frequency and access patterns to separate metadata, ratings, and the work of assembling a result. The page remains simple while the backend acquires a series of network operations that can fail independently.

The early chapters build runnable Go services and then address changing instance addresses and agreement on data formats across processes. Synchronous calls and asynchronous messages serve different purposes. Following a request helps readers decide when the caller needs an immediate answer. Persistent storage, container deployment, and testing take the program from one machine to an environment with multiple instances.

The later chapters adopt the perspective of the engineer maintaining the application. Suppose movie detail pages suddenly slow down. Metrics can reveal the proportion of affected requests. A trace can identify the slowest hop, and logs from that instance can supply context. Adding these signals to code the reader has built makes the questions each signal can answer concrete.

## Key Pillars

- **Service discovery** lets callers look up available instances by service name. Registration data must change as instances join and leave.
- **Serialization** turns an in-memory value into bytes both parties understand. Changes to fields must account for the period when old and new versions coexist.
- **Integration tests** exercise real exchanges between components, exposing disagreements about interfaces that isolated handler tests can easily miss.
- **Alerting rules** turn sustained changes in metrics into notifications that an engineer can act on. Thresholds and duration both affect false alarms.

## Distinctive Value & Scope

The same exercise covers writing a service and maintaining it, a useful combination for developers taking responsibility for a running Go system for the first time. The movie example keeps business relationships simple. Data ownership across teams and transactions spanning services require further design and validation.
