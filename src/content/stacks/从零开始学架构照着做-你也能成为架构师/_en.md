---
title: "Learning Software Architecture from Scratch"
subtitle: "Follow Along and Become an Architect"
oneLiner: "Designing a message queue for a microblogging service turns business requirements into criteria for comparing architectures."
prerequisites: "Experience developing backend services and familiarity with databases and network requests."
readingApproach: "Read the first three chapters, work through Chapter 16 independently, then revisit the storage and computation chapters."
sourceDigest: "ba046420e408bf2723a4298855b5674063358578a2ecec5a91e5d6e8b2b7eff3"
---

## Book Abstract

The fictional Qianlang Weibo produces ten million messages and a hundred million downstream reads a day. That works out to roughly 115 writes and 1,150 reads per second on average. Even allowing three times the average for peaks, the team has room to prioritize reliable delivery and incident response. Li Yunhua uses the example to show why identifying the hardest constraint comes before selecting an architecture.

After distinguishing systems, modules, and components, Li proposes three principles of suitability, simplicity, and evolution. The design process begins by locating complexity. Teams generate alternatives, evaluate them against business goals, and flesh out the selected option. Chapters organized around performance, availability, and extensibility supply several ways of approaching the same problem.

Returning to the queue, a six-person team compares adopting Kafka, using MySQL, and developing its own storage engine. Existing operational experience, limited engineering capacity, and a path to scaling by adding groups favor the familiar database in this scenario. The closing discussion of architectural restructuring and open source adoption asks when a change in organizational circumstances should prompt a fresh evaluation of earlier decisions.

## Mental Models

- **Locate complexity**: Check performance, availability, extensibility, cost, security, and scale for constraints that change the decision.
- **Compare alternatives consistently**: Ask development, testing, and operations to estimate each option against the same business priorities.
- **Work backward from failure impact**: Remove a component and trace affected user actions and recovery options along dependencies.

## Core Theses

- **Suitability depends on the team**: Even mature software needs people who can diagnose and repair it. Operational skills can change the selection.
- **Simplicity includes maintenance**: Custom storage adds development, validation, and recovery work that a small team may avoid by reusing a database.
- **Evolution needs a feasible next step**: When current capacity suffices, define how to add data groups and expand as demand warrants.
- **Availability reaches the business operation**: Replicated storage cannot prevent overload elsewhere in a call chain. Critical interfaces may need limits, circuit breakers, or reduced functionality.

## Chapter Guide

1. **Chapter 1 — Architecture Fundamentals**: Distinguish systems, modules, components, frameworks, and architectures and identify sources of complexity.
2. **Chapter 2 — Principles of Architecture Design**: Apply suitability, simplicity, and evolution to judge a design against current conditions.
3. **Chapter 3 — The Architecture Design Process**: Move from identifying complexity to generating, evaluating, selecting, and detailing alternatives.
4. **Chapter 4 — High-Performance Storage**: Compare replicas, sharding, NoSQL, and caching and examine repeated misses, mass expiry, and hot keys.
5. **Chapter 5 — High-Performance Computing**: Move from processes and threads to Reactor and Proactor and compare cluster balancing algorithms.
6. **Chapter 6 — CAP**: Explore consistency and availability during partitions and distinguish ACID from BASE.
7. **Chapter 7 — FMEA**: Apply failure mode and effects analysis to consequences, detection, and mitigation.
8. **Chapter 8 — Highly Available Storage**: Compare standby, primary-replica, dual-primary, and clustered storage and examine failover and partitioning.
9. **Chapter 9 — Highly Available Computing**: Classify standby, primary-worker, symmetric, and asymmetric arrangements by active roles and responsibilities.
10. **Chapter 10 — Business Availability**: Connect active deployment across regions with degradation, circuit breaking, rate limiting, and queuing.
11. **Chapter 11 — Extensibility Patterns**: Trace how changes propagate and separate responsibilities to contain their effects.
12. **Chapter 12 — Layered Architecture**: Compare layering schemes and how dependencies shape responsibilities and the scope of changes.
13. **Chapter 13 — Service-Oriented Architecture**: Trace the origins of SOA and its approach to enterprise integration.
14. **Chapter 14 — Microservices**: Compare microservices with SOA and examine granularity, common pitfalls, and infrastructure requirements.
15. **Chapter 15 — Microkernel Architecture**: Use OSGi and rule engines to show how a core manages replaceable extensions.
16. **Chapter 16 — Designing a Message Queue in Practice**: Estimate peak traffic, compare three designs, and detail log tables, message tables, and failover.
17. **Chapter 17 — Evolution of Internet Architectures**: Relate technology changes to growing user populations and business complexity.
18. **Chapter 18 — An Internet Architecture Template**: Map storage, development, services, networking, user functions, business logic, and shared platforms.
19. **Chapter 19 — Architectural Restructuring**: Plan objectives, cross-team coordination, project management, and technical execution together.
20. **Chapter 20 — Open Source Systems**: Evaluate fit and maturity, then plan tests, staged rollout, contingency measures, and customization.
