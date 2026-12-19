---
title: "Learn PostgreSQL"
subtitle: "Use, manage, and build secure and scalable databases with PostgreSQL 16"
oneLiner: "Use forum data to explore PostgreSQL 16 from window queries and access control through backup and two forms of replication."
prerequisites: "Comfort running programs in a terminal and a basic understanding of tables and primary keys."
readingApproach: "Keep the forum database, observe transactions in two sessions, then build a physical standby and a logical subscription."
sourceDigest: "c08ac3e6193ff38f84e37c45156c417a43468e1b916dcc773b1cb82b790994ee"
---

## Extended Abstract

How can a forum show both a category count and a sitewide count beside every post without losing the individual posts? Ferrari and Pirozzi use two windows with different scopes. Readers can inspect the numbers beside each row, then remove repeated combinations of counts and categories to see what information disappears from the result.

The second edition starts with initializing an instance, exploring the cluster directory, and establishing connections. Basic statements lead to window functions, server programming, triggers, and partitioning. Roles determine who can reach the data. Transactions and multiversion concurrency control explain which version of a record each session sees. Write-ahead logging carries committed changes into crash recovery.

Commands appear alongside their output, inviting variations on the same practice database. Try editing a post in one session and opening a second connection to inspect it before and after commit. Extend the exercise to another server and observe when the edit reaches a standby. The two experiments separate transaction visibility from replication delay.

## Key Pillars

- **Window partitions** define the records available to each calculation. Two windows in one query can use different groups of rows.
- **Declarative partitioning** routes inserts by a key while applications address the parent table. Administrators can attach or detach individual partitions.
- **Execution plans** assign scans and filters to specific nodes. Comparing estimated and observed row counts helps locate a misleading estimate.
- **Replication scope** depends on the mechanism. A physical standby follows cluster logs, while logical subscriptions receive changes for tables in a publication.

## Distinctive Value & Scope

The book gives query writers practice maintaining the instance that serves their queries. It is especially useful for a first move from a standalone installation to a primary and standby. The examples target PostgreSQL 16. Failover procedures and capacity limits still require testing under actual deployment conditions.
