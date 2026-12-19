---
title: "Go Programming Cookbook"
subtitle: "Over 85 recipes to build modular, readable, and testable Golang applications across various domains"
oneLiner: "Wrapping a network call and organizing workers illustrate how replaceable, testable components fit together in a Go service."
prerequisites: "Familiarity with Go interfaces, channels, HTTP clients, and database queries."
readingApproach: "Run the Chapter 7 client decorator, check call order with Chapter 9 testing techniques, and then try the worker pool in Chapter 10."
sourceDigest: "58c5589a1ba15074357d1d8b82851b4d80058dd26e641af0139c6c2fc8b431e9"
---

## Book Abstract

A request from an application to an external API passes through a client, a network, and a remote service. If client construction, credential lookup, dispatch, and result handling all happen in one place, testing a single failure path can require the entire environment. Aaron Torres separates these jobs into runnable recipes that reveal who holds state and which dependencies can be supplied from outside.

The second edition starts with files, command-line tools, and data conversion. Currency precision, database nulls, and error context lead into services built from connection pools, network clients, and handlers. A chapter on testing exercises these components with substitutes and tables of cases. The concurrency recipes expand a single task into a pool of workers and then connect several processing stages with channels.

Later chapters distribute work across processes and cloud platforms through service discovery, message streams, and functions invoked on demand. Profiling brings the investigation back to the running program. The third-party libraries reflect the tool ecosystem at publication. When adapting an example, readers can preserve its input and output contracts and tests while checking the specific interfaces offered by their chosen dependencies.

## Mental Models

- **Identify state owners**: Trace connections, credentials, and configuration along a request to decide which objects to reuse.
- **Design tests from failures**: List possible dependency errors and build substitutes that return them reliably.
- **Map pipeline stages**: Mark inputs, outputs, and waits to see where a slow consumer blocks work.

## Core Theses

- **Absence needs representation**: Database null and numeric zero can carry different meanings. Pointers or nullable types preserve the distinction.
- **Clients reward reuse**: Passing an existing HTTP client shares connection policy and allows tests to replace transport behavior.
- **Pools bound active jobs**: A fixed worker count limits simultaneous processing. Queued data needs its own bound.
- **Asynchronous sends defer confirmation**: Producers must still process asynchronous results to learn which messages failed.

## Chapter Guide

1. **Chapter 1 — I/O and Filesystems**: Use common stream interfaces with files, CSV, temporary storage, and templates.
2. **Chapter 2 — Command-Line Tools**: Combine arguments, environment variables, configuration files, and pipes with signal handling.
3. **Chapter 3 — Data Conversion and Composition**: Examine monetary precision, database nulls, and struct tags.
4. **Chapter 4 — Error Handling in Go**: Add context with pkg/errors, choose logging points, and carry request information.
5. **Chapter 5 — Network Programming**: Progress from TCP echo and UDP to name resolution, WebSockets, and RPC.
6. **Chapter 6 — All about Databases and Storage**: Handle MySQL transactions, pooling, and timeouts before using Redis and MongoDB.
7. **Chapter 7 — Web Clients and APIs**: Reuse HTTP clients, dispatch parallel requests, and implement token storage.
8. **Chapter 8 — Microservices for Applications in Go**: Maintain handler state with structs and closures and add validation, content negotiation, and middleware.
9. **Chapter 9 — Testing Go Code**: Compare manual substitutes with Mockgen output and organize table-driven tests.
10. **Chapter 10 — Parallelism and Concurrency**: Coordinate pools and pipelines with channels, synchronization primitives, and context.
11. **Chapter 11 — Distributed Systems**: Explore Consul discovery and Raft consensus alongside container deployment and monitoring.
12. **Chapter 12 — Reactive Programming and Data Streams**: Connect asynchronous Kafka production to Goflow and build a GraphQL server.
13. **Chapter 13 — Serverless Programming**: Deploy Lambda functions with Apex and explore App Engine and Firebase.
14. **Chapter 14 — Performance Improvements, Tips, and Tricks**: Locate bottlenecks with benchmarks and pprof and inspect heap allocation and alternative HTTP implementations.
