---
workId: "database-design-and-modeling-with-postgresql-and-mysql"
title: "Database Design and Modeling with PostgreSQL and MySQL"
subtitle: "Build efficient and scalable databases for modern applications using open source databases"
authors:
  - "Alkin Tezuysal"
  - "Ibrar Ahmed"
publisher: "Packt Publishing"
year: 2024
edition: "1st Edition"
category: "databases"
addedDatetime: 2026-12-18T12:53:00+08:00
cover: "./cover.jpg"
oneLiner: "把业务规则画成实体关系图，再用 PostgreSQL 和 MySQL 检验约束、索引与扩容方案。"
prerequisites: "了解表、行和基本查询，能在本机运行数据库。"
readingApproach: "先画一张订单关系图，跟第 4 章在两套数据库建表，再按第 5 至 7 章检查查询与维护成本。"
tags:
  - "postgresql"
  - "mysql"
  - "data-modeling"
relatedPosts: []
---

## 核心摘要

一张订单可以包含多件商品，同一件商品又能出现在许多订单里。购买数量应该记在哪里？把它放到商品表里，下一笔交易就会改掉上一笔的事实。两位作者从这类业务规则出发，说明设计表之前需要先说清每行数据描述的对象，以及哪些关系必须长期成立。

全书先比较关系模型与几种非关系模型，再从需求推导实体、属性和联系。读者在两套开源数据库中建好实验环境后，就能把图上的关系落实为键和约束。接着，查询优化、视图和触发器把讨论引向实际负载，后几章再加入容量增长、访问权限和故障后的可用性。

双平台的安排给了读者一个检验模型的办法。可以在两边各插入一条找不到所属订单的明细，观察数据库怎样拒绝它，再查某件商品的全部历史订单。前一个实验检验数据能否保持一致，后一个实验则暴露从相反方向访问同一关系的成本。

## 核心脉络

- **关系基数**决定外键可以放在哪一侧。多对多关系拆出的明细表还能记录每次购买独有的数量和成交价。
- **规范化**让同一事实有明确的维护位置，避免修改一处地址时遗漏散落在其他记录里的副本。
- **访问路径**取决于查询给出的条件。按订单号排列的联合索引对只给商品号的查询帮助有限。
- **扩展策略**要对照读写比例来选。增加副本能分担读取，拆分数据还要考虑哪些查询会跨越分片。

## 独特价值与边界

本书把需求访谈时要问的问题一直带到上线后的维护阶段，适合拿着自己的表结构做设计评审。两种产品提供了具体参照，但章节篇幅分散在多项设计决策上，涉及特定版本的执行计划或复制行为时仍需单独验证。
