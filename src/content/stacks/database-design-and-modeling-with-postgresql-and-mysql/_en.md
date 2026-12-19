---
title: "Database Design and Modeling with PostgreSQL and MySQL"
subtitle: "Build efficient and scalable databases for modern applications using open source databases"
oneLiner: "Turn business rules into an entity relationship diagram and test the resulting constraints, indexes, and scaling choices in PostgreSQL and MySQL."
prerequisites: "Basic knowledge of tables, rows, and queries, plus the ability to run a local database."
readingApproach: "Sketch an order model, implement it in both engines with Chapter 4, and use Chapters 5 through 7 to review query and maintenance costs."
sourceDigest: "a89a0927d30b498fc85a19fd7e4480361ad548c989b3d69ef9514f4971e0c322"
---

## Extended Abstract

An order can contain many products, and each product can appear on many orders. Where does the quantity belong? Putting it on the product would let a later purchase overwrite a fact about an earlier one. The authors approach modeling by asking what a row describes and which relationships must survive every change to the data.

A comparison of relational and nonrelational models leads into deriving entities, attributes, and relationships from requirements. After setting up both open source systems, readers can express the diagram as keys and constraints. Query optimization, views, and triggers introduce the workload that the resulting schema must support. Later chapters add growth, access control, and availability to the design brief.

Working with two engines suggests a useful experiment. Try inserting a line item for a missing order in each system and observe how the database rejects it. Then retrieve the order history for a single product. The first exercise tests the integrity rule. The second reveals the cost of traversing the same relationship in the opposite direction.

## Key Pillars

- **Cardinality** guides foreign key placement. A junction table can also hold quantities and prices specific to each purchase.
- **Normalization** gives a fact a clear home so that changing an address does not leave stale copies in unrelated rows.
- **Access paths** depend on the available predicates. An index ordered first by order number offers limited help when only the product is known.
- **Scaling choices** depend on the mix of reads and writes. Replicas can absorb reads, while sharding requires identifying queries that cross partitions.

## Distinctive Value & Scope

The book carries questions from requirements gathering into ongoing maintenance, making it useful for reviewing an existing schema. The two products give concrete points of reference across a broad set of decisions. Execution plans and replication behavior still need testing on the particular releases intended for deployment.
