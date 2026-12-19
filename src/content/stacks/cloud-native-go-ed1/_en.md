---
title: "Cloud Native Go"
subtitle: "Building Reliable Services in Unreliable Environments"
oneLiner: "Follow a Go key-value service through restarts and retries to see how it recovers data and how failures propagate."
prerequisites: "Familiarity with Go methods and interfaces, basic HTTP requests, processes, and files."
readingApproach: "Run the service in Chapter 5, write and delete a key, then restart. Use Chapters 4 and 9 to reason about a retry after a client timeout."
sourceDigest: "40012adb9e691ab95723580f074022e1f262824025b4710f3b1d9ba62678c124"
---

## Extended Abstract

A client sends a write to a key-value service and hears nothing back. The request may never have reached the server. The server may also have changed the data and lost the response on the way back. Can the client safely try again? Before writing the service in Chapter 5, Matthew Titmus asks what state repeated applications of an operation leave behind.

The service starts with a single map in memory. Adding an HTTP interface lets several handlers access that map concurrently, which calls for a read-write mutex. The lock coordinates access within the process, but the data disappears when the process exits. The next generation records writes and deletions in a transaction log. Titmus implements the log first in a file and then in an external database. Packaging the service in a container turns the location of that file into a deployment decision.

Replaying the file illustrates how Go concurrency primitives shape startup. The logger’s `ReadEvents` method scans one line at a time, delivering events on one channel and reporting errors on another. Write, overwrite, and delete the same key. Checking the map after a restart gives a simple test of whether recovery preserved the order of operations.

## Key Pillars

- **Idempotence** concerns the final effect of repetition. Setting a key to the same value twice permits a different retry policy from incrementing a counter twice.
- **Fan-in** gives several inputs a shared output. The `Funnel` implementation waits for every forwarding task to finish before closing the channel that downstream consumers read.
- **Failure isolation** limits the cost of waiting. A timeout bounds one call. A circuit breaker temporarily blocks new calls after repeated downstream failures.
- **Observability** connects aggregate latency to individual requests. Metrics identify a period of unusual activity, and traces help locate the slow call on a request path.

## Distinctive Value & Scope

Following one write through the same service gives readers a way to check assumptions about Go, API design, and operational failures together. The first edition ends with observability. The transaction log addresses recovery for a single service. Agreement on write order across nodes comes in the second edition.
