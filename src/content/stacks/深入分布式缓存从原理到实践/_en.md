---
title: "深入分布式缓存"
subtitle: "从原理到实践"
oneLiner: "Follow a popular product from reads through updates and recovery to see how each cache layer redistributes traffic and consistency costs."
prerequisites: "Experience building web backends and familiarity with database queries, key-value stores, and load balancing."
readingApproach: "Start with the product page in Chapter 14. Draw separate paths for hits, misses, and updates, then consult Chapters 5 through 8 for the components involved."
sourceDigest: "2bafa61fd23c4387d92eb314827f51bb0098f4c4afbdb86d9cf1ee3bd66a0a13"
---

## Extended Abstract

Moving a product into Redis before a flash sale takes pressure off the database. Once requests converge on a single key, the machine serving it can run out of bandwidth. Chapter 14 pushes hot data to the web tier so several Nginx servers can answer directly. When the product changes, how will every server know to discard its old copy?

The authors locate caches along the request path, from the browser through the network to backend services. They then build a small framework with an interface, a storage container, and eviction policies. That exercise gives readers a basis for comparing memory allocation, lookup, and expiration in an in-process Guava cache, a shared Memcached service, and a sharded Redis deployment.

The case studies separate workloads by access pattern. A social network stores relationships, post bodies, and timelines separately. Counters and membership tests each invite different optimizations. Tongcheng’s Phoenix cache starts from the difficulties of teams managing Redis independently and examines sharding, monitoring, and client behavior together.

## Key Pillars

- **Local hot caches** let applications check their own memory before contacting a remote cache. A scheduled promotion also gives operators time to distribute product data to the web tier in advance.
- **Invalidation notifications** let nodes subscribe to changes and remove stale values. Fields that tolerate brief discrepancies can expire and reload on the next request.
- **Update ordering** determines whether concurrent writers can leave an older value behind. Routing updates by key to queues with one worker each preserves their arrival order within each queue.
- **Consistent hashing** limits the range of keys that need new destinations when an instance disappears, reducing the risk of a sudden wave of database requests.

## Distinctive Value & Scope

Chapter 14 puts hot keys, concurrent updates, and instance failures on the same request path, making it a useful starting point for load tests. The deployment settings reflect the workloads of the time. Capacity planning depends on the actual key distribution and the volume of misses the backend can absorb.
