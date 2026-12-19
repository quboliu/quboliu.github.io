---
title: "500 Essential Java Backend Interview Questions"
oneLiner: "A series of interview questions tests how far you can trace a backend operation, from a Java expression that fails to compile to a message delivered twice."
prerequisites: "Ability to read Java classes and collection operations and write simple database queries."
readingApproach: "Cover the answers, explain each result aloud, and write a small example that distinguishes the alternatives. Record the JDK version you use."
sourceDigest: "89a0902ae32cc3c3783355ad1eb74230ebbd65af969b6c84924c9b4b62f474b5"
---

## Book Abstract

Knowing how a hash table stores pairs is only the beginning. If a lookup returns null, can you conclude that the key is absent? Where do existing entries go when an insertion triggers a resize? Which parts of your explanation survive a move from JDK 7 to JDK 8? Shuai Di breaks a familiar topic into follow-up questions that reveal exactly where a reader runs out of reasons for an answer.

The collection starts with language rules and libraries, then moves through collections, concurrency and the virtual machine. Framework questions follow the creation of objects, the dispatch of requests to controllers and the mapping of query results. Networking and operating systems supply the background on connections and scheduling. The same questioning technique distinguishes stale reads, lost messages and repeated delivery in the database, cache and messaging sections.

Each topic restarts its numbering, making it easy to rehearse a single subject aloud. Keep separate notes on interface guarantees, implementation choices and symptoms observed during a failure. Version context matters especially for hash table layouts, garbage collectors and the deployment dependencies of messaging systems.

## Mental Models

- **Test a claim with a counterexample**: Compare a lookup of an explicitly stored null with a lookup of a missing key.
- **Replay a request**: Identify the component responsible for dispatch, invocation, querying and mapping at each step.
- **Interrupt before acknowledgment**: Stop a consumer after its database write and list what the database and queue each retain.

## Core Theses

- **A fixed reference permits mutation**: A final reference to a StringBuffer prevents reassignment while allowing appends.
- **Null is ambiguous**: For a HashMap that permits null values, containsKey distinguishes an absent mapping from a stored null.
- **Singleton scope leaves state shared**: Concurrent requests can invoke the same bean and interfere through request data stored in instance fields.
- **Redelivery can repeat effects**: A lost acknowledgment can bring back a processed message. A unique business key lets consumers recognize the operation.

## Chapter Guide

1. **Java Fundamentals**: Questions range from encapsulation, inheritance and polymorphism to copying and serialization.
2. **Java Generics and Reflection**: Examine what survives erasure and how dynamic proxies dispatch calls.
3. **Java Strings**: Compare bytes with characters and examine appends to strings and mutable buffers.
4. **Java Exceptions**: Trace cleanup timing and the limits of catching exceptions across threads.
5. **Java I/O**: Classify streams and compare blocking, nonblocking and asynchronous operations.
6. **Java Collections**: Follow insertion, lookup and resizing across hash table versions.
7. **Java Concurrency**: Thread coordination leads to pool configuration and concurrent collections.
8. **Java Virtual Machine**: Connect memory areas, reachability, collection and class loading.
9. **Spring**: Follow injection through bean lifecycles, scopes and proxies for aspects.
10. **Spring MVC**: Request dispatch reveals the roles of controllers and views.
11. **MyBatis**: Trace mapper interfaces, dynamic SQL and result conversion.
12. **Computer Networks**: Connection establishment leads to application protocols and digital certificates.
13. **Operating Systems**: Compare processes and threads, then examine scheduling, memory and linking.
14. **MySQL**: Index access leads to isolation, row locks and diagnosing high CPU use.
15. **Redis**: Distinguish repeated misses for absent data from mass expiration, then examine persistence and eviction.
16. **Message Queues**: Separate loss, duplication, reordering and backlog before comparing routing and partitioning.
17. **ZooKeeper**: Notifications and replica synchronization frame questions about availability after a node fails.
