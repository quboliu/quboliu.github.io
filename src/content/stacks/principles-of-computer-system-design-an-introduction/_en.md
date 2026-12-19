---
title: "Principles of Computer System Design: An Introduction"
oneLiner: "From binding names to recovering state, the authors examine how systems uphold agreements between modules."
prerequisites: "Familiarity with procedure calls, memory, network communication, and simple pseudocode."
readingApproach: "Draw the modules involved in resolving a name, then introduce lost messages and failed machines as you read Part II."
sourceDigest: "a43b0ad83db90d4cd0459f6518aa065d957c149818643eec0c51511c3f65439d"
---

## Book Abstract

A client sends a request, the service completes an update, and the reply disappears in transit. All the client sees is a timeout. Sending the request again could apply the update twice. A familiar procedure call takes on new meaning when it crosses a machine boundary. Saltzer and Kaashoek use problems like this to explain how naming, communication, and recovery interact as systems grow.

The first part builds systems from memories, interpreters, and communication links. It asks where a name is resolved, how clients and services divide responsibility, and how virtualization enforces boundaries between modules. Caching, queues, and scheduling make the waiting time behind an abstraction open to analysis. The Domain Name System and the Network File System illustrate how the same design principle plays out behind different interfaces.

The second part treats the network itself as a system to design. Component failures, interrupted operations, divergent copies, and unauthorized access each demand a different guarantee. Across both parts the reader can start by stating what an outside observer should see, then examine which assumptions the implementation relies on and how those assumptions might fail.

## Mental Models

- **Supply a naming context**: Identify the resolver, starting point, and binding time to explain how identical names can denote different objects.
- **Test module boundaries**: Assume one module breaks its contract and trace which resources remain isolated.
- **Model interruption and interleaving separately**: Stop an update halfway, then interleave another operation in a separate test. Check recovery and visible order independently.

## Core Theses

- **Indirection preserves flexibility**: Changing a binding can move a service, but clients caching old bindings need a way to refresh them.
- **Queues grow near saturation**: With variable arrivals and service times, a small load increase can greatly extend waiting.
- **Redundancy depends on failure correlation**: Assuming independence overstates reliability when replicas share a cause of failure.
- **Atomicity poses two questions**: Recovery supplies all-or-nothing effects. Concurrency control must also establish a before-or-after order.

## Chapter Guide

1. **Chapter 1 — Systems**: Trace complexity to motivate modularity, abstraction, layering, and hierarchy.
2. **Chapter 2 — Elements of Computer System Organization**: Describe a computer using memories, interpreters, and communication links.
3. **Chapter 3 — The Design of Naming Schemes**: Use URLs to distinguish namespaces, contexts, and resolution steps.
4. **Chapter 4 — Enforcing Modularity with Clients and Services**: Follow requests and replies through remote calls, DNS, and NFS.
5. **Chapter 5 — Enforcing Modularity with Virtualization**: Examine how a kernel isolates address spaces, multiplexes processors, and coordinates threads.
6. **Chapter 6 — Performance**: Analyze latency and throughput through caches, queues, and disk scheduling.
7. **Chapter 7 — The Network as a System and as a System Component**: Move from packet delivery and routing to end-to-end communication and congestion.
8. **Chapter 8 — Fault Tolerance: Reliable Systems from Unreliable Components**: Distinguish faults, errors, and failures and compare the coverage of redundancy schemes.
9. **Chapter 9 — Atomicity: All-or-Nothing and Before-or-After**: Address interrupted execution with recovery logs and interleavings with concurrency control.
10. **Chapter 10 — Consistency**: Extend cache coherence to geographically separated replicas and reconciliation after disconnection.
11. **Chapter 11 — Information Security**: Connect policy to authentication, authorization decisions, and access enforcement.
