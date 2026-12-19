---
title: "System Architecture Design and Practice for Hundreds of Millions of Users"
oneLiner: "Follow a post from publication to a follower’s home feed to see how a large social platform distributes read traffic, writes, and storage costs."
prerequisites: "Familiarity with relational databases, Redis, message queues, and common backend APIs."
readingApproach: "Start with Chapter 2, then connect Chapters 7, 8, 10, and 11 in a data flow diagram covering publication, counters, relationships, and feeds."
sourceDigest: "c867123cc900af34310342631751cdc3fa6a78452d36187fffb9433708f0a466"
---

## Book Abstract

Copy a 100-kilobyte article into ten thousand followers’ inboxes and a single post consumes roughly a gigabyte. Li Chenxuan separates feed assembly into two steps. An inbox stores only content identifiers and publication times. Once the service knows which items belong on the screen, it retrieves the articles, author profiles, and interaction counts. The space saved becomes additional service calls at read time.

The book follows clients into a data center through discovery, remote calls, and storage, then examines concurrent reads and writes and failures in downstream services. The later cases follow data through a social product. How does approved content enter distribution? Who follows the author? Which followers merit advance delivery? Can increments for a popular post be combined? Together these decisions determine the work behind a refresh.

The error each feature can tolerate sets a limit on optimization. A leaderboard can maintain exact positions at the top and estimate other ranks from score intervals. In a conversation, losing one intermediate message can change the meaning of the exchange. Both the service and the receiving client need enough information to restore order.

## Mental Models

- **Cost one screen**: Count the calls for identifiers, bodies, counters, and avatars and identify opportunities to batch reads.
- **Consider both sides of distribution**: Combine follower count and reader activity to estimate the fraction of advance deliveries that will be read.
- **Specify tolerable error**: Ask how far and how long counts, ranks, and message sequences may depart from the expected result.

## Core Theses

- **A single hot key survives sharding**: One popular counter still targets one shard. Combining increments by key reduces physical writes.
- **Cold counters can leave memory**: Keep frequent counters in Redis and move infrequent ones to disk to lower retention costs.
- **Fan-out can vary by follower**: Even a popular author can push to active readers and leave other readers to fetch posts on demand.
- **Ordered storage still needs gap repair**: Push delivery can skip messages. Clients must detect and fetch gaps to restore conversation order.

## Chapter Guide

1. **Chapter 1 — Infrastructure at Large Internet Companies**: Trace DNS, ingress, discovery, RPC, and storage before comparing standby and active sites across locations.
2. **Chapter 2 — General Architecture for High Concurrency**: Distribute reads through replicas and caches and absorb writes with sharding, queues, and aggregation.
3. **Chapter 3 — Managing Service Availability**: Examine retry amplification and when to use circuit breakers, isolation, adaptive limits, and degradation.
4. **Chapter 4 — Unique ID Generators**: Distinguish strict from approximate ordering and compare timestamps, database ranges, and Leaf.
5. **Chapter 5 — User Login Service**: Trace account and session handling across phone, email, third-party, and QR code login.
6. **Chapter 6 — Large-Scale Push Delivery**: Locate device connections and deliver messages across a distributed fleet of persistent connections.
7. **Chapter 7 — Content Publishing System**: Connect storage and moderation to lifecycle management, distribution, and display.
8. **Chapter 8 — General-Purpose Counting System**: Compare Redis layouts and use compact encoding, tiered storage, and combined writes to reduce costs.
9. **Chapter 9 — Leaderboard Service**: Combine exact top ranks in sorted sets with segment-tree estimates for other users.
10. **Chapter 10 — User Relationship Service**: Compare sorted sets, relational tables, and graph storage for following lists and relationship queries.
11. **Chapter 11 — Timeline Feed Service**: Derive hybrid distribution from inboxes and outboxes and refine delivery tasks, pagination, and assembly.
12. **Chapter 12 — Comment Service**: Organize storage, reply links, and retrieval for flat, stacked, and two-level comments.
13. **Chapter 13 — Instant Messaging Service**: Trace delivery, ordering, receipts, and client recovery through conversation and user message streams.
