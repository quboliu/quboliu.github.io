---
title: "High Availability in Depth: Principles and System Design"
oneLiner: "Packet routes and replication order reveal which service guarantees can survive a failure."
prerequisites: "Basic TCP/IP, Linux processes, database transactions, and the ability to read network diagrams."
readingApproach: "Draw the three forwarding paths in Chapter 4, study log replication in Chapter 6, then choose an observation point for each diagram."
sourceDigest: "fbe61ebf8b62c1e08662d70e39187a005c4d82ea29aa99814ddc64f2cf842b3c"
---

## Book Abstract

A load balancer spreads requests across many servers. Why might a single machine still limit the throughput of the entire cluster? Imagine a query of a few dozen bytes that retrieves several megabytes. Whether the response passes through the front end again makes an enormous difference to the bandwidth demands on the same equipment.

Wang Weifeng moves from networking and application protocols to traffic distribution, distributed transactions, and consensus. The front end can send the next request to a healthy server. Which version of the data that server holds depends on how writes propagate and commit. Chapters on containers, service meshes, and observability return to running clusters, where instances come and go and operators need to locate delays.

Chapter 4 compares direct routing, tunneling, and network address translation. Drawing both directions and annotating the addresses that change at each hop reveals which designs let a backend reply directly to a client. The discussion of log storage rewards a similar exercise. Write down an operational question first, then decide which fields deserve an index at ingestion. The online edition ends by asking who keeps checking deployed applications against the state their owners declared.

## Mental Models

- **Draw both directions**: Count request and response bytes at each hop to find links that adding backends cannot relieve.
- **Interrupt replication**: Lose contact with the leader after append, replication or commit. Which entries must the next leader retain?
- **Design telemetry from questions**: Choose metrics, trace spans and log fields by spelling out what an investigation must establish.

## Core Theses

- **Return paths determine bandwidth**: Direct replies reduce ingress load for downloads when the network permits backends to answer with the service address.
- **Routing cannot establish freshness**: Health checks exclude unreachable instances. Replication progress and the read protocol determine whether a recent commit is visible.
- **Compensation can repeat**: A cancellation reply can disappear. Repeating the cancellation must release the reservation only once.
- **Log indexes cost writes**: Full text indexing supports searches across messages. Indexing only labels saves work at ingestion but may increase scanning.

## Chapter Guide

1. **Chapter 1 — An Introduction to Cloud Native Technologies**: Use changing deployment needs to distinguish containers, orchestration and service meshes.
2. **Chapter 2 — Building Network Services That Are Fast Enough**: Break latency into DNS, connection setup and HTTPS negotiation to locate avoidable round trips.
3. **Chapter 3 — Inside Linux Kernel Networking**: Trace packet processing and examine which steps kernel bypass and virtualization change.
4. **Chapter 4 — Load Balancing and Proxy Technologies**: Compare proxy placement and layer 4 and 7 decisions, then trace replies across direct routing, tunneling and NAT.
5. **Chapter 5 — Data Consistency and Distributed Transactions**: Connect ACID, CAP and BASE to TCC and Saga, checking repeated reservations, confirmations and compensation.
6. **Chapter 6 — Distributed Consensus and Algorithms**: Move from Paxos proposals and acceptance to Raft elections, log append and commitment.
7. **Chapter 7 — Container Orchestration**: Follow resource declarations through scheduling to placement on a suitable node.
8. **Chapter 8 — Service Mesh Technologies**: Separate proxy forwarding from control plane policy distribution to trace traffic between services.
9. **Chapter 9 — System Observability**: Compare logs, metrics, traces, profiles and dumps and examine collection with OpenTelemetry.
10. **Chapter 10 — Application Packaging and Delivery**: Compare configuration reuse, runtime control and application modeling with Kustomize, Helm, Operators and OAM.
