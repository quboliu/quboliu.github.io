---
workId: "mastering-postgresql-17-ed6"
title: "Mastering PostgreSQL 17"
titleZh: "精通 PostgreSQL 17"
subtitle: "Elevate your database skills with advanced deployment, optimization, and security strategies"
authors:
  - "Hans-Jürgen Schönig"
publisher: "Packt Publishing"
year: 2024
edition: "6th Edition"
category: "databases"
addedDatetime: 2026-12-18T12:58:00+08:00
cover: "./cover.jpg"
oneLiner: "结合锁等待、系统统计和执行计划，判断 PostgreSQL 17 中一次慢查询究竟慢在哪里。"
prerequisites: "熟悉 SQL、事务和常见索引，会在 psql 中查看执行计划。"
readingApproach: "先用两个会话复现锁等待，再对读第 5、6 章，在同一批数据上比较不同连接计划。"
tags:
  - "postgresql"
  - "query-optimization"
  - "locking"
relatedPosts: []
---

## 核心摘要

一条平时很快的查询突然迟迟不返回，管理员该先看哪里？如果会话在等另一个事务释放锁，给表再建一个索引也无济于事。作者把事务行为、系统统计与查询优化放进同一套排查过程，让读者先判断时间耗在等待还是执行上，再决定下一步实验。

第六版先挑出PostgreSQL 17在管理、查询和备份方面的变化，随后回到隔离级别、死锁和旧版本清理。理解了并发会话怎样相互影响，再看不同索引能支持哪些运算，以及日志和统计视图能留下什么证据。后半部把这些知识用于存储过程、权限、恢复、复制与迁移。

优化章节允许读者暂时改变规划器设置，让同一条语句换一种连接方式执行。先找到两份计划最早分歧的地方，再核对进入连接的行数，就有机会判断原计划为何显得便宜。实验结束后恢复设置，才能看出更新统计信息或改变索引是否真正影响了规划器的选择。

## 核心脉络

- **锁的次序**决定等待能否形成环路。让两个会话按相反顺序更新同一对记录，就能观察死锁检测怎样打破僵局。
- **清理进度**受活跃快照约束。旧事务仍能看见的行版本会占据空间，清理进程也必须保留它们。
- **行数估计**会放大内层扫描的成本误差。外层多出许多记录时，原本便宜的单次查找需要反复执行。
- **增量备份**减少单次需要复制的数据，也让恢复依赖此前的备份。演练时要确认能把所需各段合成完整副本。

## 独特价值与边界

有一定运维经验的读者可以直接拿故障现象去查相关章节，再回到实验验证解释。书中对新功能有所取舍，升级前仍应逐项检查应用依赖的行为，尤其是扩展兼容性与备份工具的版本要求。
