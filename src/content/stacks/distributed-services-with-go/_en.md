---
title: "Distributed Services with Go"
subtitle: "Your Guide to Reliable, Scalable, and Maintainable Systems"
oneLiner: "Build a replicated log in Go and trace how storage, consensus, and client routing work together on appends and reads."
prerequisites: "Experience writing and testing HTTP services in Go, including interfaces, file operations, and concurrency."
readingApproach: "Build the service in order and keep the tests for each layer. In Chapter 9, trace which server the client picks for a write and a read."
sourceDigest: "17bf7263f493ddefec44415c1b7536bf85463180498eb3c01b8fee08951c5b1a"
---

## Extended Abstract

A client appends a record, receives an offset, and uses that number to retrieve the record later. Jeffery first delivers this behavior with a slice in memory and two HTTP operations. Restarting the process loses the slice. Writing to a file preserves the records but raises another question. If their lengths vary, where does the hundred thousandth record begin?

Chapter 3 separates records from their index and pairs the two files in a segment that can roll over. The networking chapters define messages with Protocol Buffers, expose unary and streaming calls through gRPC, and add authentication, authorization, and telemetry. Once the service spans machines, servers need to find each other and agree on append order. The final chapters move server selection into the client and deploy the cluster on Kubernetes.

Chapters 7 and 8 illustrate the division of labor by revising the same service twice. A Serf notification about a new member lets a process connect to its peer and pull records. If two nodes independently accept writes, the membership list cannot decide which comes first. With Raft, append commands go through replication and commitment before the state machine executes them.

## Key Pillars

- **Segment indexes** map relative offsets to byte positions in the store file. Fixed-size index entries support direct lookup.
- **Mutual TLS** authenticates both endpoints. The service extracts the caller’s identity from the certificate and checks permission for the requested operation.
- **The state machine** applies committed commands to the application log. Debugging offsets requires distinguishing Raft entries from records appended by users.
- **Client routing** splits responsibility between a resolver that updates addresses and roles and a picker that sends writes to the leader and distributes reads among followers.

## Distinctive Value & Scope

The same basic interface survives from the prototype through cluster tests, making it possible to isolate failures layer by layer. The Go dependencies and deployment manifests reflect a 2021 environment. Check library interfaces and cluster versions when reproducing the exercises.
