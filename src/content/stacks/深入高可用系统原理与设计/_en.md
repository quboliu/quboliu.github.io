---
title: "High Availability in Depth: Principles and System Design"
oneLiner: "Packet routes and replication order reveal which service guarantees can survive a failure."
prerequisites: "Basic TCP/IP, Linux processes, database transactions, and the ability to read network diagrams."
readingApproach: "Draw the three forwarding paths in Chapter 4, study log replication in Chapter 6, then choose an observation point for each diagram."
sourceDigest: "4635bf051f8512e2f7cd1fd6aef7b5c9ad35dbf657135e099c16e2ef5263d60c"
---

## Extended Abstract

A load balancer spreads requests across many servers. Why might a single machine still limit the throughput of the entire cluster? Imagine a query of a few dozen bytes that retrieves several megabytes. Whether the response passes through the front end again makes an enormous difference to the bandwidth demands on the same equipment.

Wang Weifeng moves from networking and application protocols to traffic distribution, distributed transactions, and consensus. The front end can send the next request to a healthy server. Which version of the data that server holds depends on how writes propagate and commit. Chapters on containers, service meshes, and observability return to running clusters, where instances come and go and operators need to locate delays.

Chapter 4 compares direct routing, tunneling, and network address translation. Drawing both directions and annotating the addresses that change at each hop reveals which designs let a backend reply directly to a client. The discussion of log storage rewards a similar exercise. Write down an operational question first, then decide which fields deserve an index at ingestion.

## Key Pillars

- **Forwarding paths** determine how much response traffic reaches the front end. Direct replies impose conditions on backend addressing and network topology.
- **Routing granularity** depends on protocol visibility. A transport layer balancer distributes connections, while an application gateway can select a service by request path.
- **Log replication** uses terms and indexes to identify shared history. A follower checks the preceding entry before accepting subsequent changes.
- **Search costs** shift between ingestion and retrieval. Full text indexes and label indexes leave different amounts of data to scan during an investigation.

## Distinctive Value & Scope

The online edition connects traffic routing with ownership of state, a useful pairing when stale reads persist after failover. Diagrams establish which machines handle traffic. Capacity estimates still require measurements with representative packet sizes and workloads.
