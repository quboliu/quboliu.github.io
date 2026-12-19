---
title: "Mastering PostgreSQL Administration"
subtitle: "Internals, Operations, Monitoring, and Oracle Migration Strategies"
oneLiner: "Explore PostgreSQL through disk pages and recovery logs, then compare migration paths using three Oracle sample schemas."
prerequisites: "Familiarity with SQL and the Linux shell. The migration chapters assume some knowledge of Oracle schemas and objects."
readingApproach: "Inspect a page and rehearse point-in-time recovery, then diagram bulk loading and continuous replication with Chapters 8 and 9."
sourceDigest: "2fc11807e07247b58f43e564ee7526c030814b970d592f78ccf2bf57b7d5d3fe"
---

## Book Abstract

How much space does a table occupy, which processes can change it, and how does a server recover committed records after a restart? The book begins with processes, directories, and pages an administrator can inspect. Readers initialize a cluster, follow tablespaces to relation files, examine page layouts, and return to query processing to understand how a statement reaches those structures.

Daily operations revolve around keeping the instance usable. Administrators configure local and remote connections, assign ownership of schemas, and compare what can be recovered from logical dumps, physical backups, and continuous archives. Planner statistics, old row versions, indexes, and logs each need different maintenance. System views and monitoring dashboards reveal when these activities begin to affect resource consumption.

The migration chapters use three Oracle sample schemas to demonstrate direct loading, bulk copying, and individual inserts. A separate deployment introduces continuous replication. This structure lets readers check object conversion, the initial population of tables, and the subsequent delivery of changes independently. The final chapter returns to PostgreSQL 17 with a selection of topics including incremental backups, combined I/O operations, and changes to query planning.

## Mental Models

- **Locate objects on disk**: Trace a table through its database and tablespace to a relation file and inspect how records occupy a page.
- **Match tasks to signals**: Find separate evidence for poor estimates, accumulated row versions, and growing logs.
- **Validate migration in stages**: Check object definitions, compare initial row sets, and measure whether the target catches up with ongoing writes.

## Core Theses

- **Tablespaces govern placement**: Schemas organize names and tablespaces locate storage. Check both when moving data.
- **Recovery requires log continuity**: A base backup starts replay. A missing archive segment can put the target time out of reach.
- **Statistics and reclamation serve separate needs**: ANALYZE estimates distributions for the planner. VACUUM makes obsolete tuple space reusable.
- **Initial loading leaves a change stream**: If the source stays writable, verify the replication starting position and apply progress before cutover.

## Chapter Guide

1. **Chapter 1 — PostgreSQL System Architecture**: Identify server and background processes and trace a client request through the architecture.
2. **Chapter 2 — PostgreSQL Installation and Initialization**: Check requirements and practice installation, initialization, shutdown modes, and removal.
3. **Chapter 3 — PostgreSQL Physical Structures**: Move from directories, databases, and tablespaces to page layout and physical inspection.
4. **Chapter 4 — PostgreSQL Management of Database Server**: Create databases and schemas, configure ownership and authentication, and order role and object removal.
5. **Chapter 5 — PostgreSQL Backup and Recovery**: Compare dumps, filesystem backups, and continuous archiving and practice with Barman and pgBackRest.
6. **Chapter 6 — PostgreSQL Routine Maintenance**: Use catalogs to find large tables and idle indexes and schedule analysis, vacuuming, reindexing, and log maintenance.
7. **Chapter 7 — PostgreSQL Monitoring Using PgAdmin and Grafana**: Correlate host resource measures with database activity views and configure dashboards.
8. **Chapter 8 — Data Migration from Oracle to PostgreSQL Using Ora2Pg**: Prepare the environment, load HR directly, use COPY for CO and INSERT for SH, and review migration issues.
9. **Chapter 9 — Data Replication from Oracle to PostgreSQL Using Oracle GoldenGate**: Create deployments and configure source and target for ongoing delivery of Oracle changes to PostgreSQL.
10. **Chapter 10 — New Features of PostgreSQL 17**: Install the release and examine incremental backups, logical replication from standbys, combined I/O, and planner changes.
