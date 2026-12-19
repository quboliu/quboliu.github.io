---
title: "Learn PostgreSQL"
subtitle: "Use, manage, and build secure and scalable databases with PostgreSQL 16"
oneLiner: "Use forum data to explore PostgreSQL 16 from window queries and access control through backup and two forms of replication."
prerequisites: "Comfort running programs in a terminal and a basic understanding of tables and primary keys."
readingApproach: "Keep the forum database, observe transactions in two sessions, then build a physical standby and a logical subscription."
sourceDigest: "918edd8a454f89acf4133e0551133b1fddb9b3c10cccdf20092576043ebd47db"
---

## Book Abstract

A forum page should show every post alongside the number of posts by its author. Grouping by author alone would lose the individual posts. A window function preserves each row while computing over related records. The second edition places questions like this inside a working PostgreSQL 16 environment. Readers start a cluster, connect, create roles and tables, and progress from basic filters to joins, aggregates, and windows.

As the forum grows, readers have to decide where rules belong and which rows a moderator or an ordinary member should see. Functions, triggers, and access policies give them different ways to express those decisions. Experiments with isolation and multiversion concurrency explain why two sessions can see different results. The discussion of persistence follows a committed change through a server restart.

The second half examines a running cluster. Readers use execution plans and logs to investigate slow statements, practice backup and restoration, and configure physical and logical replication separately. The exercises invite comparison between the result a client receives, the state the server reports, and the changes that eventually appear on a second instance.

## Mental Models

- **Keep one detail row in view**: Track a single post through grouping and window calculations and inspect which peer information survives.
- **Experiment with two sessions**: Alternate reads and writes on one row and record snapshots, waits, and commits.
- **Follow a change**: Compare client output, server logs, and subscriber data to establish how far a change has traveled.

## Core Theses

- **Window order affects scope**: Partitions define membership. Ordering and frames determine which members contribute to a running result.
- **Login is only the first check**: Authenticated roles need object privileges and may face additional row policies.
- **Snapshots affect cleanup**: Versions visible to old transactions must survive, so long-lived snapshots delay space reuse.
- **Replication granularity matters**: Physical replay follows a cluster. Logical publications select changes for subscribers that need compatible schemas.

## Chapter Guide

1. **Chapter 1 — Introduction to PostgreSQL**: Learn the terminology and install the server.
2. **Chapter 2 — Getting to Know Your Cluster**: Start and stop a cluster, diagnose connections, and locate configuration files on disk.
3. **Chapter 3 — Managing Users and Connections**: Create login and group roles and control incoming connections.
4. **Chapter 4 — Basic Statements**: Set up the practice database and tables and modify rows.
5. **Chapter 5 — Advanced Statements**: Combine joins, aggregates, and subqueries with upserts, returning clauses, and CTEs.
6. **Chapter 6 — Window Functions**: Partition results and compare ordering, ranking, and calculations across rows.
7. **Chapter 7 — Server-Side Programming**: Explore document types and choose a procedural language for server functions.
8. **Chapter 8 — Triggers and Rules**: Contrast statement rewriting, data triggers, and event triggers for schema changes.
9. **Chapter 9 — Partitioning**: Route records through declarative partitions and place them using defaults and tablespaces.
10. **Chapter 10 — Users, Roles, and Database Security**: Combine ACLs, grants, and row policies with password and connection protection.
11. **Chapter 11 — Transactions, MVCC, WALs, and Checkpoints**: Explore isolation through savepoints and deadlocks and connect WAL, checkpoints, and vacuum to recovery and reuse.
12. **Chapter 12 — Extending the Database - the Extension Ecosystem**: Install modules using extension commands and PGXN and package a custom extension.
13. **Chapter 13 — Query Tuning, Indexes and Performance Optimization**: Read plans, refresh statistics, and observe how indexes affect access paths.
14. **Chapter 14 — Logging and Auditing**: Configure logging, extract activity, and audit selected operations.
15. **Chapter 15 — Backup and Restore**: Compare logical dumps and physical backups and identify inputs for point-in-time recovery.
16. **Chapter 16 — Configuration and Monitoring**: Adjust cluster settings and inspect activity and statement workloads through statistics.
17. **Chapter 17 — Physical Replication**: Set up streaming replication and follow log receipt and replay on a standby.
18. **Chapter 18 — Logical Replication**: Use containers to follow selected table changes from publisher to subscriber.
19. **Chapter 19 — Useful Tools and Extensions**: Practice trigram matching, foreign data access, pgBackRest recovery, and migration from MySQL systems.
