---
title: "Designing Data-Intensive Applications"
subtitle: "The Big Ideas Behind Reliable, Scalable, and Maintainable Systems"
oneLiner: "Follow a page view into a join with a user profile to see how databases, batch jobs, and streams maintain different representations of the same data."
prerequisites: "Familiarity with SQL, indexes, backend programming, and simple request timelines."
readingApproach: "Start with Figure 10-3, revisit logs and replication in Chapters 3 and 5, then use Chapter 11 to turn the batch join into a continuous computation."
sourceDigest: "fa6b92b0b7e2a06be8f0a383edbeeba6ed6906bd8bfa2ba075b91e5faaef98be"
---

## Extended Abstract

Which pages attract readers of a particular age? A page view carries a user ID, while the date of birth lives in a profile. Looking up each visitor over the network would make the production database bear the cost of analytics. Chapter 10 gives a batch job both a profile snapshot and the activity log so records for the same user can meet on one machine.

Trusting the result requires knowing which writes made it into the snapshot. Kleppmann starts with data models, indexes, and encodings on one machine. Once data spans machines, replication lag, transaction isolation, and partial failures all affect what a reader can see. The last part asks a question common to replicas, indexes, and analytical results. Which of them could we regenerate if we kept the authoritative records?

The book returns to the join in its discussion of streams. A batch job can sort each profile ahead of the corresponding page views. A continuous job keeps profiles locally and subscribes to changes. If a profile changes before a late event arrives, the analyst has to decide which version the statistic should reflect.

## Key Pillars

- **Secondary sorting** delivers the date of birth to the reducer first. It can then process visits one at a time, even for a user with more activity than fits in memory.
- **Replication lag** can hide a profile change from the person who just made it. Routing recent writers back to the leader for reads helps close that gap.
- **Snapshot isolation** gives successive queries in a transaction a stable view, useful when a backup must read several tables.
- **Log compaction** retains the latest value for each key. A new consumer can rebuild current state even though earlier versions may have disappeared.

## Distinctive Value & Scope

The first edition connects index maintenance inside a database with derived data maintained by applications. Following one join across chapters makes it easier to decide what to retain for recomputation. Hadoop illustrates the cost of moving data. Tuning a particular cluster still requires measurements.
