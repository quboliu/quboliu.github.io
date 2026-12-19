---
title: "Distributed Services with Go"
subtitle: "Your Guide to Reliable, Scalable, and Maintainable Systems"
oneLiner: "Build a replicated log in Go and trace how storage, consensus, and client routing work together on appends and reads."
prerequisites: "Experience writing and testing HTTP services in Go, including interfaces, file operations, and concurrency."
readingApproach: "Build the service in order and keep the tests for each layer. In Chapter 9, trace which server the client picks for a write and a read."
sourceDigest: "40bf23e3d4d58581781c4e6dd08efbbab9dee37a52c9f42a2321ed707cabfce9"
---

## Book Abstract

A client appends a record, receives an offset, and uses that number to retrieve the record later. Jeffery first delivers this behavior with a slice in memory and two HTTP operations. Restarting the process loses the slice. Writing to a file preserves the records but raises another question. If their lengths vary, where does the hundred thousandth record begin?

Chapter 3 separates records from their index and pairs the two files in a segment that can roll over. The networking chapters define messages with Protocol Buffers, expose unary and streaming calls through gRPC, and add authentication, authorization, and telemetry. Once the service spans machines, servers need to find each other and agree on append order. The final chapters move server selection into the client and deploy the cluster on Kubernetes.

Chapters 7 and 8 illustrate the division of labor by revising the same service twice. A Serf notification about a new member lets a process connect to its peer and pull records. If two nodes independently accept writes, the membership list cannot decide which comes first. With Raft, append commands go through replication and commitment before the state machine executes them. The same basic interface survives from the prototype through cluster tests, making it possible to isolate failures layer by layer. The Go dependencies and deployment manifests reflect a 2021 environment. Check library interfaces and cluster versions when reproducing the exercises.

## Mental Models

- **Keep the interface fixed**: Rerun append and read tests after replacing each layer to detect changed guarantees.
- **Map three positions**: Annotate one write with its user offset, file position and consensus index.
- **Observe from the client**: Change leaders and track the address list, node roles and destination of the next call.

## Core Theses

- **Direct lookup**: Segment indexes map relative offsets to byte positions in the store file. Fixed-size index entries support direct lookup.
- **Authentication and authorization**: Mutual TLS authenticates both endpoints. The service extracts the caller’s identity from the certificate and checks permission for the requested operation.
- **Two distinct logs**: The state machine applies committed commands to the application log. Debugging offsets requires distinguishing Raft entries from records appended by users.
- **Routing by operation**: Client routing splits responsibility between a resolver that updates addresses and roles and a picker that sends writes to the leader and distributes reads among followers.

## Chapter Guide

1. **Chapter 1 — Let's Go**: An in-memory log and HTTP handlers establish the append and read contract.
2. **Chapter 2 — Structure Data with Protocol Buffers**: Specify records as messages and generate Go types.
3. **Chapter 3 — Write a Log Package**: Combine stores, indexes and rotating segments into a persistent log.
4. **Chapter 4 — Serve Requests with gRPC**: Expose log operations through unary and streaming RPCs.
5. **Chapter 5 — Secure Your Services**: Use mutual authentication to identify callers and authorize individual operations.
6. **Chapter 6 — Observe Your Systems**: Instrument remote calls with logs, metrics and traces.
7. **Chapter 7 — Server-to-Server Service Discovery**: Use Serf membership events to initiate replication between servers.
8. **Chapter 8 — Coordinate Your Services with Consensus**: Commit append commands through Raft and apply them to the state machine.
9. **Chapter 9 — Discover Servers and Load Balance from the Client**: A resolver and picker direct reads and writes according to server roles.
10. **Chapter 10 — Deploy Applications with Kubernetes Locally**: Exercise startup, storage and discovery on a local cluster.
11. **Chapter 11 — Deploy Applications with Kubernetes to the Cloud**: Move deployment to the cloud and test access from external clients.
