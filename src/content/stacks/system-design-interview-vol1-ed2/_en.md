---
title: "System Design Interview"
subtitle: "An Insider’s Guide"
oneLiner: "News feeds, web crawling, and autocomplete illustrate how to decide which work to do ahead of time and which to leave until a request arrives."
prerequisites: "Familiarity with caches, queues, basic data structures, and rough traffic estimates."
readingApproach: "Compare Chapters 9, 11, and 13. Draw separate paths for background updates and foreground reads in each case."
sourceDigest: "a812fc29138a325070bad0f1d2dd6f06af69861230f9de4c4e38c590f84777a8"
---

## Book Abstract

A single keystroke calls for a handful of popular search suggestions. Enumerating and sorting every match puts the heaviest load on the most common prefixes. Storing top candidates in a trie moves the work elsewhere and raises a new question. How often should those rankings change? Alex Xu uses decisions like this to demonstrate what an interviewer can learn from the reasoning behind a design.

The second edition grows a website from one server to multiple data centers and translates user counts into peak request rates, bandwidth, and storage. A four-step interview framework follows. Clarify scope, agree on an overall design, investigate selected components in depth, and revisit bottlenecks and improvements. Rate limiters, hash rings, key–value stores, and ID generators provide mechanisms that recur throughout the larger examples.

Read together, the crawler, news feed, and autocomplete exercises show three different ways to schedule background work. Crawlers must respect the capacity of other sites, feeds depend on follower distributions, and suggestions depend on how quickly popularity changes. The estimates help eliminate unsuitable designs during a discussion. Actual capacity still needs measurement against the intended traffic.

## Mental Models

- **Narrow the question**: List supported actions, tolerable delay, and deferred features before drawing the first diagram.
- **Track units**: Convert daily actions to requests per second and multiply by bytes per request to estimate bandwidth.
- **Separate foreground and background**: Trace what the user waits for and where background updates meet that path.

## Core Theses

- **Scaling changes ownership**: Modulo placement can move many keys when membership changes. Consistent hashing limits movement to affected ranges.
- **Popular authors change fan-out costs**: Merging celebrity posts at read time avoids a burst of writes to every follower’s feed.
- **Precomputation has a freshness cost**: Cached candidates per prefix speed up queries. Rebuild frequency limits how quickly new terms appear.
- **Retries can duplicate notifications**: Delivery may precede a lost acknowledgment. Event identifiers help recognize repeated attempts.

## Chapter Guide

1. **Chapter 1 — Scale from Zero to Millions of Users**: Grow a single host into a system with separate storage, caches, stateless servers, data centers, and shards.
2. **Chapter 2 — Back-of-the-Envelope Estimation**: Use orders of magnitude, latency references, and availability figures to size a workload.
3. **Chapter 3 — A Framework for System Design Interviews**: A feed exercise illustrates scoping, agreeing on a design, exploring details, and wrapping up.
4. **Chapter 4 — Design a Rate Limiter**: Compare token buckets and window counters and address races in distributed counting.
5. **Chapter 5 — Design Consistent Hashing**: Locate owners on a ring and use virtual nodes to improve balance.
6. **Chapter 6 — Design a Key-Value Store**: Combine partitioning, replicas, and quorums with version information for conflict detection.
7. **Chapter 7 — Design a Unique ID Generator in Distributed Systems**: Compare multi-master counters, UUIDs, and ticket servers with the bit layout of Snowflake IDs.
8. **Chapter 8 — Design a URL Shortener**: Compare hash truncation and Base62 conversion and trace creation and redirection.
9. **Chapter 9 — Design a Web Crawler**: Schedule URLs by priority and host politeness and deduplicate URLs and content.
10. **Chapter 10 — Design a Notification System**: Queue push, SMS, and email separately and handle preferences, retries, and duplicates.
11. **Chapter 11 — Design a News Feed System**: Trace publishing and retrieval through push, pull, and hybrid fan-out.
12. **Chapter 12 — Design a Chat System**: Use persistent connections for live messages and handle offline synchronization, groups, and presence.
13. **Chapter 13 — Design a Search Autocomplete System**: Aggregate query logs and store ranked suggestions at trie nodes.
14. **Chapter 14 — Design YouTube**: Separate upload, transcoding, and playback and deliver video through a CDN.
15. **Chapter 15 — Design Google Drive**: Split files into blocks and coordinate incremental sync, metadata changes, and device conflicts.
16. **Chapter 16 — The Learning Continues**: A reading list points to production architectures and the problems behind their technology choices.
