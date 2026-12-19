---
title: "System Architecture Design and Practice for Hundreds of Millions of Users"
oneLiner: "Follow a post from publication to a follower’s home feed to see how a large social platform distributes read traffic, writes, and storage costs."
prerequisites: "Familiarity with relational databases, Redis, message queues, and common backend APIs."
readingApproach: "Start with Chapter 2, then connect Chapters 7, 8, 10, and 11 in a data flow diagram covering publication, counters, relationships, and feeds."
sourceDigest: "e5bbb938281fa65cc0c49d048a1254faff5c37aaeb325165a6144ca1e59bd46c"
---

## Extended Abstract

A user publishes a post. Followers refresh their feeds and see it with a like count that keeps changing. All of this appears on one card, yet the body, follower relationships, timeline entries, and counters have very different patterns of reads and writes. Li Chenxuan uses these differences to explain why a simple product feature involves several backend services.

The book proceeds in three stages. Data centers and backend components lead into concurrent access and service management. Unique identifiers, login, and push notifications provide shared capabilities. The final part examines publication, counters, rankings, relationships, timelines, comments, and instant messaging. Readers can follow one content identifier across those services and compare what each stores.

The chapter on counters examines storage costs inside individual records. A count takes few bytes, but keys, objects, and supporting data structures also occupy space. Starting with increments and reads, Li investigates memory overhead, custom storage structures, separation of hot and cold data, and exceptionally popular objects. Comparing these techniques clarifies which ones save capacity and which ones relieve pressure from concentrated traffic.

## Key Pillars

- **Unique identifiers** let publication, comment, and counting services refer to the same post while maintaining the data each needs for its own work.
- **Hot and cold storage** reserves scarce memory for frequently accessed records. Estimating the savings also requires pricing the next read of a cold record.
- **Relationship lookups** run in two directions. Publication may require a list of an author’s followers. Reading may require everyone a reader follows.
- **Hybrid feed delivery** places some updates in inboxes ahead of time and merges others on refresh, limiting the writes a popular author can trigger with one post.

## Distinctive Value & Scope

The book helps readers unpack the interdependent backend services of Chinese social platforms. Its storage details are especially useful alongside the request paths. The scale in the title cannot predict capacity for a specific deployment. Planning still requires measurements of active users, traffic concentration, and actual bytes per record.
