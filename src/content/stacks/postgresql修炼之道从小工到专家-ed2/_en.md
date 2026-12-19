---
title: "Guide To Expert, The Pragmatic PostgreSQL"
oneLiner: "Follow a database from installation to failover and use plans and server activity to locate the source of a slowdown."
prerequisites: "Basic SQL and familiarity with the command line and files."
readingApproach: "Use the tools in Chapter 4 for the plans in Chapter 9. Take the standby from Chapter 13 through a failure scenario in Chapter 20."
sourceDigest: "0ec900b90b4c5507ab9d6db1813cb0016564f34d1c17902b056799f423eb3df8"
---

## Book Abstract

A query runs quickly in testing but leaves requests queuing in production. Where does the time go? A request might be waiting for a connection, blocked on a lock, or reading far more pages than expected. Tang Cheng connects what an application developer sees at the client with what an administrator can observe inside the server.

After installing a server, readers inspect object definitions at the command line and experiment with data types and queries. The discussion of processes, memory, and files gives physical meaning to scans and joins in a plan. The second half expands the system to several machines. How does a standby keep up with changes? How does a pool allocate connections? Which machine takes over when the primary fails?

The second edition gives a particularly useful comparison of standby setup across releases. Older servers looked for a separate recovery configuration file. Starting with PostgreSQL 12, recovery settings go into the regular configuration and a signal file requests standby mode. Comparing the two procedures separates the decision to start as a standby from the settings that tell it where to find its upstream server. The third-party tools have their own configuration conventions. Check component versions and runtime requirements before reproducing the earlier clustering recipes.

## Mental Models

- **Time each stage**: Measure connection acquisition, lock waits, execution and result transfer separately to locate a delay.
- **Locate state**: Track a temporary table, an open transaction and a persistent table across connection changes to see which state survives.
- **Follow one write**: Mark commit acknowledgment, WAL receipt and replay to predict what a reader will see after promotion.

## Core Theses

- **Object resolution**: Check the current user and search path. Two schemas can contain tables with identical names, so check which one an unqualified query actually reads.
- **Row estimates**: Compare estimates with actual counts at each node. Work from scans toward joins to find the earliest discrepancy.
- **Transaction pooling**: Clients can share backend processes across transactions. Check any application state that needs to survive across transactions on the same connection.
- **Failover**: Promotion changes the standby’s role. Isolate the old primary and verify where clients reconnect before accepting writes.

## Chapter Guide

1. **Chapter 1 — Introducing PostgreSQL**: A comparison with other databases places PostgreSQL’s features in the context of choosing a system.
2. **Chapter 2 — Installing and Configuring PostgreSQL**: Package and source installations lead to cluster initialization and a first connection.
3. **Chapter 3 — Getting Started with SQL**: Creating a table and changing its rows separates schema definition from data manipulation.
4. **Chapter 4 — The psql Tool**: Meta-commands inspect objects, switch connections and control result formatting.
5. **Chapter 5 — Data Types**: Numbers, dates, arrays, ranges and JSON illustrate how types determine valid values and operations.
6. **Chapter 6 — Managing Logical Structures**: Schemas organize tables, views and indexes while privileges govern access to them.
7. **Chapter 7 — Core PostgreSQL Architecture**: Trace a client call into a backend and relate memory structures to files on disk.
8. **Chapter 8 — Service Management**: Startup and shutdown procedures frame configuration, connection rules, backup and restore.
9. **Chapter 9 — PostgreSQL Execution Plans**: Scan and join estimates reveal how statistics and configuration influence the chosen plan.
10. **Chapter 10 — Inside PostgreSQL**: System columns, commit status, the control file and WAL connect row versions to crash recovery.
11. **Chapter 11 — Distinctive PostgreSQL Features**: Notifications, advisory locks, full-text search and parallel queries move different tasks into the server.
12. **Chapter 12 — Database Optimization**: Monitoring helps distinguish storage bottlenecks from configuration and query problems.
13. **Chapter 13 — Setting Up a Standby**: Build a hot standby from a base backup, inspect replication progress and compare synchronous and asynchronous operation.
14. **Chapter 14 — PgBouncer**: Pool modes determine when a backend becomes available to another client.
15. **Chapter 15 — Using Slony-I**: Group tables into replication sets, configure subscriptions and examine replication limits.
16. **Chapter 16 — Using Bucardo**: Define participating databases and tables, configure synchronization jobs and monitor their operation.
17. **Chapter 17 — Using PL/Proxy**: A proxy function selects a cluster and routes calls according to partition rules.
18. **Chapter 18 — Using pgpool-II**: Basic proxy configuration leads to high availability and the handling of backend failures.
19. **Chapter 19 — Using Postgres-XC**: Configure coordinators and data nodes to see how queries reach distributed tables.
20. **Chapter 20 — Designing for High Availability**: Compare how shared storage, WAL shipping, triggers and middleware divide responsibility for synchronization and takeover.
