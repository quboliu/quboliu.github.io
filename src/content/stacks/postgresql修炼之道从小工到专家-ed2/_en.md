---
title: "Guide To Expert, The Pragmatic PostgreSQL"
oneLiner: "Follow a database from installation to failover and use plans and server activity to locate the source of a slowdown."
prerequisites: "Basic SQL and familiarity with the command line and files."
readingApproach: "Use the tools in Chapter 4 for the plans in Chapter 9. Take the standby from Chapter 13 through a failure scenario in Chapter 20."
sourceDigest: "e7746c83ff428d79689e670eb2c09543b81efcb132aeded684d9e54ad7e90ab2"
---

## Extended Abstract

A query runs quickly in testing but leaves requests queuing in production. Where does the time go? A request might be waiting for a connection, blocked on a lock, or reading far more pages than expected. Tang Cheng connects what an application developer sees at the client with what an administrator can observe inside the server.

After installing a server, readers inspect object definitions at the command line and experiment with data types and queries. The discussion of processes, memory, and files gives physical meaning to scans and joins in a plan. The second half expands the system to several machines. How does a standby keep up with changes? How does a pool allocate connections? Which machine takes over when the primary fails?

The second edition gives a particularly useful comparison of standby setup across releases. Older servers looked for a separate recovery configuration file. Starting with PostgreSQL 12, recovery settings go into the regular configuration and a signal file requests standby mode. Comparing the two procedures separates the decision to start as a standby from the settings that tell it where to find its upstream server.

## Key Pillars

- **Object resolution** depends on the current user and search path. Two schemas can contain tables with identical names, so check which one an unqualified query actually reads.
- **Row estimates** can be checked against actual counts at each node. Work from scans toward joins to find the earliest discrepancy.
- **Transaction pooling** lets clients share backend processes. Check any application state that needs to survive across transactions on the same connection.
- **Failover** involves more than promoting a standby. Isolate the old primary and verify where clients reconnect before accepting writes.

## Distinctive Value & Scope

The progression from a single instance to high availability gives readers three ways to investigate one incident, through queries, connections, and replication. The third-party tools have their own configuration conventions. Check component versions and runtime requirements before reproducing the earlier clustering recipes.
