---
title: "深入分布式缓存"
subtitle: "从原理到实践"
oneLiner: "Follow a popular product from reads through updates and recovery to see how each cache layer redistributes traffic and consistency costs."
prerequisites: "Experience building web backends and familiarity with database queries, key-value stores, and load balancing."
readingApproach: "Start with the product page in Chapter 14. Draw separate paths for hits, misses, and updates, then consult Chapters 5 through 8 for the components involved."
sourceDigest: "948545b8954bb39376ebadb0c9fcfc6a927995f437e7cc73fd560eccbb3babfd"
---

## Book Abstract

Moving a product into Redis before a flash sale takes pressure off the database. Once requests converge on a single key, the machine serving it can run out of bandwidth. Chapter 14 pushes hot data to the web tier so several Nginx servers can answer directly. When the product changes, how will every server know to discard its old copy?

The authors locate caches along the request path, from the browser through the network to backend services. They then build a small framework with an interface, a storage container, and eviction policies. That exercise gives readers a basis for comparing memory allocation, lookup, and expiration in an in-process Guava cache, a shared Memcached service, and a sharded Redis deployment.

The case studies separate workloads by access pattern. A social network stores relationships, post bodies, and timelines separately. Counters and membership tests each invite different optimizations. Tongcheng’s Phoenix cache starts from the difficulties of teams managing Redis independently and examines sharding, monitoring, and client behavior together. Chapter 14 puts hot keys, concurrent updates, and instance failures on the same request path, making it a useful starting point for load tests. The deployment settings reflect the workloads of the time. Capacity planning depends on the actual key distribution and the volume of misses the backend can absorb.

## Mental Models

- **Estimate load per key**: Break requests down by key and machine to estimate headroom on the busiest node.
- **Trace misses**: Remove a cache tier and calculate how many extra requests reach the next one.
- **Set freshness per field**: Compare the consequences of stale descriptions and stale stock counts.

## Core Theses

- **Spreading demand**: Local hot caches let applications check their own memory before contacting a remote cache. A scheduled promotion also gives operators time to distribute product data to the web tier in advance.
- **Removing stale values**: Invalidation notifications let nodes subscribe to changes and remove stale values. Fields that tolerate brief discrepancies can expire and reload on the next request.
- **Serializing updates**: Update ordering determines whether concurrent writers can leave an older value behind. Routing updates by key to queues with one worker each preserves their arrival order within each queue.
- **Remapping keys**: Consistent hashing limits the range of keys that need new destinations when an instance disappears, reducing the risk of a sudden wave of database requests.

## Chapter Guide

1. **Chapter 1 — Why Caching Matters**: Locate redundant work from the browser to the application server.
2. **Chapter 2 — Distributed Systems Theory**: Connect concurrency and retries to replication and consistency under failure.
3. **Chapter 3 — Building a Cache**: Implement the interface, storage container and eviction policy.
4. **Chapter 4 — Ehcache and Guava Cache**: Compare entry lifetimes in two in-process caches.
5. **Chapter 5 — Centralized Caching with Memcached**: Follow requests through centralized storage and memory allocation.
6. **Chapter 6 — Memcached Ecosystem**: Place Twemcache, Twemproxy and Mcrouter in a cache architecture.
7. **Chapter 7 — Inside Redis**: Connect Redis commands to their underlying data structures.
8. **Chapter 8 — Distributed Redis**: Trace key placement through sharding, replication and failover.
9. **Chapter 9 — Inside Tair**: Follow a client request through configuration and data servers.
10. **Chapter 10 — Inside EVCache**: Use workloads and code to explore performance and availability.
11. **Chapter 11 — Aerospike and Advertising**: Relate advertising workloads to storage design choices.
12. **Chapter 12 — Social Architecture from Database to Cache**: Separate relationship lookups, counters and membership tests.
13. **Chapter 13 — Caching Social Feeds**: Compare the cost of assembling feeds at publication and read time.
14. **Chapter 14 — Caching in E-Commerce**: Product pages and flash sales expose hot keys, ordering and origin load.
15. **Chapter 15 — Tongcheng’s Redis-Based Phoenix Cache**: Trace sharding, clients and monitoring through a shared cache platform.
16. **Chapter 16 — A New Journey**: Review cache categories and questions to ask before adoption.
