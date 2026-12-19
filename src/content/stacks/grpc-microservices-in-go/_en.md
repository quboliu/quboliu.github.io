---
title: "gRPC Microservices in Go"
oneLiner: "An order’s journey to a payment service ties message evolution and remote failure handling to tracing a deployed Go application."
prerequisites: "Experience writing Go services and familiarity with network requests and databases."
readingApproach: "Connect the Order and Payment services locally, delay a payment response, and compare the caller’s error with its trace."
sourceDigest: "0f1f283fb99298f3099d58b629587c91f298188a67682549579596bd8e999036"
---

## Extended Abstract

The Order service requests a payment and times out before a reply arrives. It knows how long it waited. Did the payment go through? Generated client code makes a remote operation look like an ordinary method call. Deciding what to do after the timeout depends on what the two services agree a result or failure means.

Hüseyin Babal starts with splitting a monolith and the consequences for consistency when services own their data independently. Readers define messages and methods with Protocol Buffers, generate client and server code, and connect the Order service to storage and payments. As a request crosses more processes, the different roles of timeouts, retries, and circuit breakers become easier to distinguish.

The book returns repeatedly to the same ordering application. Start by adding a field to a message. Consider what happens if only the server upgrades, then reverse the experiment and upgrade just the client. Once the services run in a cluster, interceptors collect telemetry that helps readers follow the time spent on an order. The boundaries drawn in code now offer clues for locating delays.

## Key Pillars

- **Message evolution** – Receivers identify fields by number. Changes to a definition have to account for peers still running an earlier version.
- **Ports and adapters** – The application expresses its need for payment through a port. An adapter builds the request and invokes the generated client.
- **Failure handling** – Distinguish a deadline expiring from an explicit refusal. Consider the consequences of executing an operation twice before retrying it.
- **Observability** – Metrics show the extent of a latency change, traces reconstruct an individual request, and logs supply details of particular events.

## Distinctive Value & Scope

The recurring example connects interface definitions and service implementation to investigations after deployment. It suits readers who have their first RPC working. A real payment system still needs business rules for identifying duplicate requests, reconciling accounts, and compensating for failed operations.
