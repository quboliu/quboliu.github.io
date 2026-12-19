---
title: "System Design Interview"
subtitle: "An Insider’s Guide"
oneLiner: "Rate limiting and key-value storage turn open questions into design decisions that candidates can quantify, compare, and defend."
prerequisites: "Basic knowledge of HTTP, hash tables, and database operations."
readingApproach: "Use Chapter 3 to design a rate limiter independently, then read Chapters 4 through 6 and revisit each decision for a distributed deployment."
sourceDigest: "2355ad99acb748ab50c567c10d6c82af1b92e41ac4762c95796067b2f1864772"
---

## Extended Abstract

An interviewer asks for a rate limiter. How many requests can arrive per minute? Does the allowance belong to a user or an address? Are short bursts acceptable? Each answer affects how to count requests and where to keep the counter. Alex Xu puts clarification before diagramming so both participants can agree on what correct behavior looks like.

The book grows a single server into a fleet and estimates capacity from active users, request frequency, and data size. Chapter 3 divides a discussion into defining scope, agreeing on a broad design, examining the critical parts, and reviewing the outcome. Later cases repeat that sequence. The hardest requirement in each problem determines where the discussion goes deepest.

Chapter 4 compares rate limiting algorithms on a timeline. Suppose the limit is five requests per minute. Five arrive in the last second of one minute and five in the first second of the next. Both fixed windows respect their quotas, yet ten requests pass in two seconds. This counterexample shows why the interval covered by a promise needs a precise definition.

## Key Pillars

- **A token bucket** replenishes tokens at an agreed rate. Its capacity limits how much burst allowance can accumulate during an idle period.
- **Concurrent counters** need an indivisible check and deduction. Otherwise two servers can both admit a request against the last available slot.
- **Consistent hashing** places keys and nodes on a ring so changes in membership reassign only some keys. Virtual nodes help spread the load.
- **Replica quorums** set how many responses a read or write must await. These choices affect whether operations can finish when some replicas become unreachable.

## Distinctive Value & Scope

A particularly useful exercise is to challenge a sketch with one counterexample and explain the cost of fixing it. Interview discussions leave limited room for failure analysis. Production decisions still need evidence about bursts, storage latency, and recovery time under representative traffic.
