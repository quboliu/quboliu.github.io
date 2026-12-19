---
title: "Microservices with Go"
subtitle: "Building scalable and reliable microservices with Go"
oneLiner: "A movie application shows how services find one another, exchange data, and expose failures when metadata and ratings live separately."
prerequisites: "Experience writing a small Go HTTP service and basic knowledge of SQL and containers."
readingApproach: "Build the movie example in order. After adding telemetry, stop a rating instance and inspect traces and alerts."
sourceDigest: "53b01b97061c07292e376987115954e0be283a6cb7ea07b17d30e0193d4b80e9"
---

## Book Abstract

A user looks up one movie. Behind that request, a service must find available instances of the metadata and rating services and combine their replies. When a rating arrives late, the engineer on call needs to distinguish time spent discovering an instance, making a network call, and querying a database. Shuiskov follows this short chain from the first Go packages to operating the application.

The example separates request handlers, business logic, storage, and gateways to other services. Consul replaces fixed addresses. Protocol Buffers describes the data exchanged, gRPC retrieves current results, and a Kafka consumer ingests rating events as they arrive. Once MySQL and Kubernetes enter the project, the distinction between unit and integration tests becomes concrete. Some assumptions can only be checked against a running dependency.

The maintenance chapters turn reliability goals into rate limits, logs, metrics, traces, and alerts. Keeping the movie lookup recognizable throughout makes it possible to compare implementations as infrastructure changes. The business rules remain deliberately small. Readers facing a large organization still have to work out how to allocate service ownership and migrate existing systems over time.

## Mental Models

- **Trace responsibilities**: Walk from the movie handler through the controller, gateways, and repositories. Mark who translates data and returns errors.
- **Ask who must wait**: Separate a rating needed for an immediate answer from a rating event that can be processed later.
- **Work backward from an incident**: Choose metrics, spans, and log fields around questions an engineer must answer during a slow lookup.

## Core Theses

- **Independent deployment adds dependencies**: Separate releases turn local calls into operations exposed to discovery and network failures.
- **Contracts span versions**: Old events can reach new consumers. Explicit versions clarify how missing fields should be interpreted.
- **Rate limits protect capacity**: Bounding admissions and bursts helps keep excess work from exhausting processing resources.
- **Alerts should enable action**: A threshold merits a page when responders can assess the impact and take corrective action.

## Chapter Guide

1. **Chapter 1 — Introduction to Microservices**: Weigh independent development and scaling against operating costs and consider where Go fits.
2. **Chapter 2 — Scaffolding a Go Microservice**: Organize handlers, controllers, and data access into packages for movie, metadata, and rating services.
3. **Chapter 3 — Service Discovery**: Abstract registration and lookup and use Consul to locate running instances.
4. **Chapter 4 — Serialization**: Compare wire formats and generate Go types from Protocol Buffers messages.
5. **Chapter 5 — Synchronous Communication**: Define service methods and wire the movie lookup through gRPC clients and gateways.
6. **Chapter 6 — Asynchronous Communication**: Ingest rating events from Kafka and examine consumer offsets and schema evolution.
7. **Chapter 7 — Storing Service Data**: Implement persistent repositories with MySQL and trace service reads and writes.
8. **Chapter 8 — Deployment with Kubernetes**: Prepare images and deployment configuration to run and reach service instances.
9. **Chapter 9 — Unit and Integration Testing**: Isolate components with test doubles and verify behavior across integrated dependencies.
10. **Chapter 10 — Reliability Overview**: Combine automated protections such as rate limiting with development processes and team practices.
11. **Chapter 11 — Collecting Service Telemetry Data**: Use logs for events, metrics for trends, and distributed traces for request timing.
12. **Chapter 12 — Setting Up Service Alerting**: Configure Prometheus alert rules and evaluate thresholds and notification noise.
13. **Chapter 13 — Advanced Topics**: Explore Go profiling, dashboards, frameworks, ownership records, and JWT authentication.
