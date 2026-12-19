---
workId: "postgresql-query-optimization-ed2"
title: "PostgreSQL Query Optimization"
subtitle: "The Ultimate Guide to Building Efficient Queries"
authors:
  - "Henrietta Dombrovskaya"
  - "Boris Novikov"
  - "Anna Bailliekova"
publisher: "Apress"
year: 2024
edition: "2nd Edition"
category: "databases"
addedDatetime: 2026-12-18T13:08:00+08:00
cover: "./cover.jpg"
oneLiner: "从查询必须处理的数据量出发，判断该缩小索引查找范围，还是减少大批数据的重复处理。"
prerequisites: "会写多表连接和聚合查询，能在 PostgreSQL 中执行 EXPLAIN。"
readingApproach: "恢复书中的航空订票示例库，按第 5 章补齐索引并更新统计信息，再对照第 6 章的扫描计划。"
tags:
  - "postgresql"
  - "query-optimization"
  - "indexing"
officialUrl: "https://doi.org/10.1007/979-8-8688-0069-6"
relatedPosts: []
---

## 核心摘要

把机场表和自己做笛卡尔积，只要四行语句，却要列出所有出发地和目的地的组合。另一条查询连接了六张表，限定从纽约肯尼迪机场飞往芝加哥奥黑尔机场的航班和很短的出发日期范围，反而有机会很快完成。三位作者用这组例子说明，判断查询长短要问完成任务必须处理多少数据。

书中先借关系运算和连接算法说明执行计划有哪些选择，再分开讨论两类目标。只需访问少量数据时，要让数据库尽早找到合适的记录。大范围报表必须读过大量记录，优化的机会便转到减少反复扫描、缩小中间结果和安排聚合顺序。后半部进一步追查表设计、函数和应用生成的语句如何限制这些选择。

航空订票示例库贯穿练习。读者可以先记下每个节点预计返回多少行，再运行查询，核对实际行数和循环次数。换一个机场或放宽日期条件，同一份索引可能就失去了优势。这时再读计划，便能指出变化究竟从哪个节点开始。

## 核心脉络

- **选择性**决定一个条件能排除多少候选行。即便最终只返回一个平均数，求值过程仍可能遍历整张表。
- **循环次数**会放大内层查找的代价。看嵌套循环时，要把单次执行的行数和外层输入一起考虑。
- **顺序扫描**适合需要读取表中很大一部分数据的工作，强求索引访问可能增加分散取页的成本。
- **应用调用**也会重复劳动。对象映射框架逐条取关联数据时，单次查询再快也可能积累出大量往返。

## 独特价值与边界

第二版把执行计划和发起请求的应用放在一起考察，尤其适合排查单条语句都很快、整个页面却很慢的问题。示例库能复现推理过程，实际收益仍取决于业务数据分布和请求频率。
