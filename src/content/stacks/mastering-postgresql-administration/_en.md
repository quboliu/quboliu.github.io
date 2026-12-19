---
title: "Mastering PostgreSQL Administration"
subtitle: "Internals, Operations, Monitoring, and Oracle Migration Strategies"
oneLiner: "Explore PostgreSQL through disk pages and recovery logs, then compare migration paths using three Oracle sample schemas."
prerequisites: "Familiarity with SQL and the Linux shell. The migration chapters assume some knowledge of Oracle schemas and objects."
readingApproach: "Inspect a page and rehearse point-in-time recovery, then diagram bulk loading and continuous replication with Chapters 8 and 9."
sourceDigest: "e53bae2211d78646d867033ffa5c6475988dda32249731d1922727e5b546c87f"
---

## Extended Abstract

Moving a live Oracle database to PostgreSQL leaves two questions after the first tables load. How will the target catch up with writes made during the transfer? Once the new server takes over, how will its operators recognize normal behavior and determine how far back they can recover after a mistake? The authors begin with the daily work of running the destination.

Early chapters map processes, memory, and logical objects to the data directory and use a utility to inspect individual pages. User, schema, and connection management lead into the recovery options available with SQL dumps, file backups, and continuous archiving. Chapters on maintenance and monitoring give readers a chance to establish a baseline before migration begins.

The Ora2Pg walkthrough assigns different loading techniques to three sample schemas. HR uses direct loading, CO uses bulk transfer with COPY, and SH uses INSERT statements. The next chapter uses Oracle GoldenGate to configure a path for ongoing replication between deployments. Reading the two chapters together separates the preparation needed to move existing records from the work of transporting subsequent changes.

## Key Pillars

- **Physical structures** become visible through page inspection. Mapping records to pages helps explain how space left by updates can be reclaimed.
- **Point-in-time recovery** starts from a usable base backup and replays a continuous sequence of write-ahead logs to the selected target.
- **Monitoring baselines** record typical connection counts and resource use so that operators can recognize unusual behavior after redirecting traffic.
- **Migration checks** separate object conversion from data loading. Successful table creation still leaves row counts and important values to verify.

## Distinctive Value & Scope

The combination of internal structures and migration exercises suits teams taking operational responsibility for the destination. The three demonstrations use different datasets, so their timings cannot rank the loading methods. A cutover rehearsal under representative write traffic is still needed to measure replication lag and downtime.
