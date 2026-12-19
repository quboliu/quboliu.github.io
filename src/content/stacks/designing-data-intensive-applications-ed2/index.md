---
workId: "designing-data-intensive-applications-ed2"
title: "Designing Data-Intensive Applications"
titleZh: "数据密集型应用系统设计"
subtitle: "The Big Ideas Behind Reliable, Scalable, and Maintainable Systems"
authors:
  - "Martin Kleppmann"
  - "Chris Riccomini"
publisher: "O'Reilly Media"
edition: "2nd Edition"
category: "distributed-systems"
addedDatetime: 2026-12-18T10:05:00+08:00
cover: "./cover.jpg"
oneLiner: "沿一次写入从数据库追到副本、索引和缓存，辨别哪些延迟可以容忍，哪些错误会永久破坏数据完整性。"
prerequisites: "有 Web 应用开发经验，熟悉关系数据库和 SQL，了解 TCP 和 HTTP 更有帮助。"
readingApproach: "先读第 2 章的社交网络案例，再对照第 8、10 章辨析事务与单次读写的保证。读第 12、13 章时，画出索引重建和请求重试的时序图。"
tags:
  - "distributed-systems"
  - "databases"
  - "storage-engines"
  - "consistency"
  - "stream-processing"
officialUrl: "https://oreil.ly/DesigningDataIntensiveApps2"
relatedPosts:
  - "0186"
  - "0199"
  - "0119"
---

## 核心摘要

两个客户端并发更新一条记录，各自先写数据库，再写搜索索引。数据库依次收到 A、B，索引收到的顺序却是 B、A。四次写入都成功，两个系统却留下不同的值。时效性与完整性的区别正在于此。落后的副本可以追上，顺序颠倒造成的分歧靠等待无法消除。

第二版从负载和可靠性要求出发，考察数据模型、存储布局与编码如何影响查询成本和系统演进。事务跨越分片和副本时要应对局部失效。超时无法证明主节点已经宕机，Raft 等共识协议依靠多数节点确认写入，代价是少数派无法独立提交。批处理和流处理各章讨论怎样在对象存储上重算历史数据，再用事件流持续更新派生视图。末章追问预测系统如何强化偏见，用户对数据收集又有多少选择权。

作者常用同一负载比较不同设计。社交网络若在用户刷新首页时汇总帖子，每次读取都要做合并。若在发帖时预先分发，热门账号的一条帖子就可能触发数百万次写入。第 2 章根据关注者数量的分布提出折中方案，只把热门账号的帖子留到读取时合并。

## 核心脉络

- **日志结构合并树**把写入分批排序后落盘。后台合并占用带宽，查一个键也可能要读多个文件。
- **快照隔离**下，两名医生都看到对方在岗，便各自取消值班。两笔事务改动不同行，却让值班表空了，这就是写偏斜。
- **可串行化**要求事务的效果等同于某种串行执行。线性一致性要求对单个对象的每次操作都像在调用和返回之间的某一刻生效。
- **变更数据捕获**让索引基于一致快照建立，再从对应的日志位置接续更新，避免客户端双写时的乱序。

## 独特价值与边界

第 13 章把客户端重试也纳入正确性分析。转账超时后，客户端沿用同一请求标识，数据库就能用唯一约束防止重复扣款。这种分析跨越了单个组件的文档范围，具体产品的隔离行为和性能仍需查阅文档并实测。
