---
title: "System Design Interview"
subtitle: "An Insider’s Guide (Volume 2)"
oneLiner: "Reservations, payments, and order matching reveal how duplicate requests, unknown outcomes, and conflicting order affect correctness."
prerequisites: "Working knowledge of database transactions, message queues, and distributed systems."
readingApproach: "Read Chapters 7, 11, and 12 together. Diagram recovery from duplicate bookings, payment timeouts, and interrupted wallet transfers."
sourceDigest: "57b49882170f637514f25cdc8c04717138c6262f283351e28521b73a712238ba"
---

## Book Abstract

A hotel may sell ten percent more rooms than it has, yet a guest who clicks twice should still receive one reservation. The first rule governs inventory for a room type on a given date. The second requires recognizing a repeated purchase. Xu and Lam use inventory checks and reservation identifiers to separate two concurrency problems that can look identical in a rough sketch.

The volume opens with nearby businesses, moving friends, and map navigation. The frequency of location changes shapes the choice of index and update channel. Distributed queues, metrics, and advertising clicks introduce a second dimension, time. Which window should receive a late click? Can a published count change? The answers depend on what the number will be used for.

Payments, digital wallets, and a stock exchange put recovery under closer scrutiny. A payment timeout calls for comparison with external records. A transfer needs an auditable history, and a matching engine must be able to reproduce order sequence. Each design starts with explicit assumptions. Changing one of them offers a way to discover exactly where an index, transaction boundary, or recovery procedure stops supporting the intended behavior.

## Mental Models

- **Index by update frequency**: Compare relatively stable businesses with moving friends and estimate index maintenance and subscriber traffic separately.
- **Separate event and processing time**: Mark click time, arrival, and window closure to identify which results a late record affects.
- **Design an auditable history**: Inventory the evidence in provider records, internal ledgers, and exchange logs and test whether decisions can be reconstructed.

## Core Theses

- **Deduplication and inventory control differ**: A unique reservation ID filters retries. Two distinct customers competing for the remaining allowance still require concurrency control.
- **Late data costs time**: Holding windows open captures more clicks. Reconciliation can detect discrepancies beyond the cutoff.
- **Timeouts leave outcomes open**: A provider may already have acted. Reuse the payment identity and resolve uncertainty through status checks or reconciliation.
- **Replay depends on order**: Recording input order and applying deterministic matching logic lets recovery reproduce the same exchange state.

## Chapter Guide

1. **Chapter 1 — Proximity Service**: Compare geohashes and quadtrees and search adjacent cells for businesses near boundaries.
2. **Chapter 2 — Nearby Friends**: Distribute location changes through persistent connections and pub/sub and filter friends by distance.
3. **Chapter 3 — Google Maps**: Separate map tiles, routing, and travel time estimates to understand mobile data needs.
4. **Chapter 4 — Distributed Message Queue**: Follow writes, replication, consumer offsets, and reassignment through partitioned logs.
5. **Chapter 5 — Metrics Monitoring and Alerting System**: Compare push and pull collection and design time-series storage, aggregation, and alert evaluation.
6. **Chapter 6 — Aggregate Ad Click Events**: Count clicks by window and account for duplicates, late arrivals, and recalculation.
7. **Chapter 7 — Hotel Reservation System**: Maintain inventory by room type and date and distinguish competing reservations from retries.
8. **Chapter 8 — Distributed Email Service**: Separate delivery, mailbox storage, attachments, and full-text search.
9. **Chapter 9 — S3-like Object Storage**: Separate metadata from object data and examine multipart uploads, durability, and garbage collection.
10. **Chapter 10 — Real-time Gaming Leaderboard**: Find ranks and neighboring players with Redis sorted sets and extend ranking across shards.
11. **Chapter 11 — Payment System**: Trace pay-ins and payouts and handle uncertain results with idempotency, retries, and reconciliation.
12. **Chapter 12 — Digital Wallet**: Compare distributed transactions for transfers with an auditable event-sourced design.
13. **Chapter 13 — Stock Exchange**: Follow orders through sequencing, the order book, and matching, then examine market data and recovery.
