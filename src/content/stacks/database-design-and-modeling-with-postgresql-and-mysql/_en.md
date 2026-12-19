---
title: "Database Design and Modeling with PostgreSQL and MySQL"
subtitle: "Build efficient and scalable databases for modern applications using open source databases"
oneLiner: "Turn business rules into an entity relationship diagram and test the resulting constraints, indexes, and scaling choices in PostgreSQL and MySQL."
prerequisites: "Basic knowledge of tables, rows, and queries, plus the ability to run a local database."
readingApproach: "Sketch an order model, implement it in both engines with Chapter 4, and use Chapters 5 through 7 to review query and maintenance costs."
sourceDigest: "cc3333ab7944a58ee3a1ad7f04e87638f8c0acb2e8fc907d7c4d0583e4bb994c"
---

## Book Abstract

A shop has more than a hundred thousand orders. Does a repeated identifier mean someone loaded a record twice, or did one customer buy several items together? The fictional ShopSphere marketplace gives readers a dataset to explore before choosing keys. Establish what a row represents, inspect missing values and duplicates, and look for dependencies that justify giving a fact its own table.

The authors place this exercise within a comparison of relational and document models. An entity relationship diagram captures how objects relate. Normal forms help expose repeated facts that could diverge after an update. Implementing the model in PostgreSQL and MySQL requires expressing business rules as constraints and deciding how to preserve them when writers overlap. Views, indexes, and common table expressions offer a second way to evaluate the design from the perspective of someone querying it.

Later chapters follow the database into daily use, where growth, access controls, data cleaning, and documentation all affect its upkeep. The closing discussion of vector search and columnar storage asks what happens to the original choice of tables and indexes when the questions users ask change substantially.

## Mental Models

- **Establish the grain**: Describe one row in words before treating a repeated identifier as an error.
- **Trace a change**: Count the places a customer detail must change to expose redundant facts.
- **Map reports to entities**: Trace joins and groups back onto the diagram to identify frequently traveled paths.

## Core Theses

- **Normalization reduces update anomalies**: Assigning attributes to the key that determines them reduces the risk of leaving conflicting copies behind.
- **Constraints compose**: Presence, uniqueness, and range each require a separate test for a mandatory identifier with restricted values.
- **Indexes change write costs**: Maintenance accompanies every relevant change, so the payoff depends on query frequency and selectivity.
- **Scaling depends on the bottleneck**: Read replicas can share queries while concentrated writes still require a different distribution of work.

## Chapter Guide

1. **Chapter 1 — SQL and NoSQL Databases: Characteristics, Design, and Trade-Offs**: Compare relational, document, key-value, and graph models and examine availability and consistency during partitions.
2. **Chapter 2 — Building a Strong Foundation for Database Design**: Identify entities, attributes, and relationships and test the diagram against the first three normal forms.
3. **Chapter 3 — Getting Your Hands Dirty with PostgreSQL and MySQL**: Profile ShopSphere orders and inspect types, missing values, and duplicates during preparation and loading.
4. **Chapter 4 — Mastering the Building Blocks of Database Design and Modeling**: Apply keys, defaults, and checks and examine what simultaneous updates mean for integrity.
5. **Chapter 5 — Advanced Techniques for Advanced Databases**: Build reusable views and distinguish the roles of indexes, stored procedures, and common table expressions.
6. **Chapter 6 — Understanding Database Scalability**: Compare larger machines with distributed workloads and explore capacity allocation in serverless databases.
7. **Chapter 7 — Best Practices for Building and Maintaining Your Database**: Connect aggregate tuning with access control, encryption, cleaning, documentation, and monitoring.
8. **Chapter 8 — The Future of Databases and Their Designs**: Survey vector search, the PostgreSQL ecosystem, and column stores through similarity queries and analytical scans.
