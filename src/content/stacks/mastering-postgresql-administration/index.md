---
workId: "mastering-postgresql-administration"
title: "Mastering PostgreSQL Administration"
subtitle: "Internals, Operations, Monitoring, and Oracle Migration Strategies"
authors:
  - "Y V Ravi Kumar"
  - "Arun Kumar Samayam"
  - "Phani Kadambari"
publisher: "Apress"
year: 2025
category: "databases"
addedDatetime: 2026-12-18T13:00:00+08:00
cover: "./cover.jpg"
oneLiner: "从磁盘页与恢复日志读懂 PostgreSQL 实例，再用三套 Oracle 示例模式比较迁移路径。"
prerequisites: "熟悉 SQL 和 Linux 命令行，迁移部分需要了解 Oracle 模式与对象。"
readingApproach: "先练习物理页检查和按时间点恢复，再对照第 8、9 章分别画出批量装载与持续复制的流程。"
tags:
  - "postgresql"
  - "oracle"
  - "migration"
  - "monitoring"
officialUrl: "https://doi.org/10.1007/979-8-8688-1507-2"
relatedPosts: []
---

## 核心摘要

把一套仍在接收写入的业务库从Oracle迁到 PostgreSQL，第一批表装载成功后还有两个问题。旧库在装载期间发生的变化怎样跟上？新库接手后，管理员靠什么判断它运行正常，又能在误操作后恢复到哪里？三位作者从接管目标实例所需的日常工作讲起。

从进程、内存到数据目录，前几章把逻辑对象对应到磁盘上的文件，还用工具检查数据页里的实际内容。随后讨论用户、模式与连接管理，比较逻辑导出、文件级备份和连续归档的恢复能力。例行维护与监控两章让读者在迁移之前就有机会记录目标库的正常状态。

Ora2Pg 迁移部分用三套示例模式演示不同装载方法。人力资源模式（HR）采用直接装载，客户订单模式（CO）使用 COPY 批量装载，销售历史模式（SH）则生成 INSERT 语句。下一章换用 Oracle GoldenGate，逐步配置源端与目标端之间的传输路径。把两章并读，可以分清一次性搬运存量数据和持续传递改动各需要哪些准备。

## 核心脉络

- **物理结构**可以通过页检查工具观察。把表中的记录与文件里的页对应起来，有助于理解更新留下的空间怎样回收。
- **时间点恢复**需要从可用的基础备份开始，沿连续的预写日志向前重放，直到预定的恢复位置。
- **监控基线**把日常连接数与资源使用情况记录下来，便于在切换流量后辨认超出平时范围的变化。
- **迁移核对**要把对象转换和数据装载分开检查。表能创建成功，仍需核对行数与关键字段的取值。

## 独特价值与边界

本书把数据库内部结构和跨产品迁移放在同一套操作练习里，适合承担目标库运维的团队。三组演示采用不同数据，无法直接据此比较装载速度。实际切换还需按业务写入量验证复制延迟和停机窗口。
