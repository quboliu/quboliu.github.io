---
title: "gRPC Microservices in Go"
oneLiner: "An order’s journey to a payment service ties message evolution and remote failure handling to tracing a deployed Go application."
prerequisites: "Experience writing Go services and familiarity with network requests and databases."
readingApproach: "Connect the Order and Payment services locally, delay a payment response, and compare the caller’s error with its trace."
sourceDigest: "71646168e0b451c6f87ab91f364c6762a120648eb01e8f9e0b7ee454d2758b1b"
---

## Book Abstract

An order service sends a payment request and reaches its deadline without a reply. Payment might never have started. It might also have completed while the reply was still in transit. A generated client makes a remote call look familiar to a Go programmer, but the application must still decide how long to wait, which failures justify another attempt, and how to reconstruct one transaction from records kept by two services.

The book weighs the scaling benefits of splitting a system against the cost of coordinating data. Field numbers, generated code, and mixed-version calls establish a contract. Ports isolate the order application from storage and payment adapters. Load balancing, status codes, timeouts, and circuit breakers then enter the call path. Tests widen from individual units to the complete application, while container deployment and distributed tracing extend the investigation into a running cluster. The example makes it possible to follow one request across all these boundaries. Preventing a second charge after an ambiguous outcome still requires an explicit decision about how the payment application identifies repeated operations. The response code alone cannot supply that missing history.

## Mental Models

- **Reverse the upgrade order**: Test old clients with new servers and new clients with old servers to check field interpretation.
- **Work outward from the domain**: Describe the payment capability orders need before examining the adapter.
- **Separate observations**: Record payment completion separately from receipt of the status to expose uncertainty.

## Core Theses

- **Field numbers carry compatibility**: Reusing a retired number can give an old message a new meaning.
- **Ports narrow tests**: A substitute payment adapter lets tests exercise order rules in isolation.
- **Timeouts leave outcomes open**: A retry of a side effect must account for a first attempt that already succeeded.
- **Traces depend on propagation**: Correlation across services places downstream latency in the context of the originating request.

## Chapter Guide

1. **Chapter 1 — Introduction to Go gRPC microservices**: Compare REST and RPC through interoperability, streaming, and production use cases.
2. **Chapter 2 — gRPC meets microservices**: Connect monolith scaling to decomposition, sagas, discovery, and RPC.
3. **Chapter 3 — Getting up and running with gRPC and Golang**: Define messages, generate stubs, and test field and oneof changes in both upgrade directions.
4. **Chapter 4 — Microservice project setup**: Build an order core, ports, and adapters with hexagonal architecture and wire up an endpoint.
5. **Chapter 5 — Interservice communication**: Compare client and server load balancing, connect the payment port, and handle remote errors.
6. **Chapter 6 — Resilient communication**: Combine timeouts, retries, and circuit breakers and inspect error responses and TLS credentials.
7. **Chapter 7 — Testing microservices**: Arrange unit, integration, and end-to-end tests and interpret coverage.
8. **Chapter 8 — Deployment**: Package with Docker and deploy to Kubernetes with certificate management and rollout strategies.
9. **Chapter 9 — Observability**: Use OpenTelemetry to observe calls across services running in Kubernetes.
