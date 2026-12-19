---
title: "Hints for Computer System Design"
oneLiner: "Lampson draws on Xerox systems to explain how interface promises, execution costs, and recovery constrain one another."
prerequisites: "Basic familiarity with file systems, caches, and procedure calls."
readingApproach: "Read the summary table first, then find the conditions behind two apparently conflicting hints."
sourceDigest: "836d2c9cac4163f93c4bf0def43de08e3329a91779784dde100f9b0ef2e81461"
---

## Extended Abstract

Does a richer interface always save its clients work? Butler Lampson points out that a program depends both on the behavior an interface promises and on a reasonable cost for each call. If a rarely used convenience slows down every request, clients may end up bypassing an interface they could otherwise have reused.

The paper considers functionality, speed, and fault tolerance in turn. Individual systems recur under different headings. An interface should be simple, yet designers have good reasons to preserve access to a powerful underlying operation. An implementation can take shortcuts on common requests while retaining a path that handles the worst case. When two recommendations pull in different directions, the designer has to identify the circumstances that give one priority.

In the Alto file system, the system checks a disk sector’s label before writing. A remembered address can lead directly to a candidate sector. Even if the address has gone stale, the label check can prevent an incorrect write. Separating lookup from verification makes it possible to discuss the speed gained by better predictions independently of the consequences of a wrong guess.

## Key Pillars

- **Interface stability** matters more as clients accumulate dependencies. A working transition mechanism allows clients to migrate at different times.
- **Policy placement** depends on the cost of a call. When returning control is cheap, clients can combine basic operations to implement their own policies.
- **Load shedding** requires deciding which requests to abandon before resources run out, leaving enough capacity to finish accepted work.
- **Update logs** preserve the sequence of operations that changed an object and can provide the information needed to rebuild state after a failure.

## Distinctive Value & Scope

This short paper supplies questions for a design review. Descriptions of the machines and applications behind the hints make their assumptions visible. Applying the same tradeoffs to a contemporary service still requires measurements of call costs, workload distributions, and recovery times.
