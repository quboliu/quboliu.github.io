---
title: "System Design Interview"
subtitle: "An Insider’s Guide"
oneLiner: "News feeds, web crawling, and autocomplete illustrate how to decide which work to do ahead of time and which to leave until a request arrives."
prerequisites: "Familiarity with caches, queues, basic data structures, and rough traffic estimates."
readingApproach: "Compare Chapters 9, 11, and 13. Draw separate paths for background updates and foreground reads in each case."
sourceDigest: "12bb22647f40146f8109f689c128692666732008aba769a6c8e9b0eb23e46ff4"
---

## Extended Abstract

An account with millions of followers publishes a post. The service could immediately copy its identifier into every follower’s home feed or fetch it when someone opens the page. The first approach generates a flood of writes. The second leaves merging to every refresh. Alex Xu uses decisions like this to see how well a candidate can justify a design from access patterns.

The volume introduces estimation and interview structure, moves through rate limiting, data placement, and identifier generation, then tackles complete applications. Read web crawling, news feeds, and autocomplete together and a common set of questions emerges. Which results deserve advance preparation? How often should they be recomputed? How old can the data shown to a user be?

A search box offers a paper exercise. Every keystroke calls for a short list of popular completions. Traversing an entire subtree and sorting its contents makes common prefixes particularly expensive. Storing likely answers at each node shortens the query and shifts the job of maintaining rankings into the background.

## Key Pillars

- **Traffic estimates** convert daily operations into average requests per second. Peak periods and the skew introduced by popular objects need separate consideration.
- **Crawl scheduling** must give important pages early attention while spacing requests to the same host so a burst of fetches cannot overwhelm it.
- **Hybrid distribution** delivers ordinary posts to follower feeds in advance and merges updates from popular accounts at read time, limiting the cost of a single publication.
- **A trie** lets queries with a shared prefix follow the same path. Caching more candidates at each node increases memory consumption.

## Distinctive Value & Scope

These cases work well for practicing a particular interview move. Change one assumption and trace through the diagram to show which components must adapt. The popularity patterns and refresh intervals illustrate tradeoffs. Product teams still need to measure actual distributions from access logs and test how much delay their users tolerate.
