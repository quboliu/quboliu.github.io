---
workId: "postgresql-16-administration-cookbook"
title: "PostgreSQL 16 Administration Cookbook"
subtitle: "Solve real-world Database Administration challenges with 180+ practical recipes and best practices"
authors:
  - "Gianni Ciolli"
  - "Boriss Mejías"
  - "Jimmy Angelakos"
  - "Vibhor Kumar"
  - "Simon Riggs"
publisher: "Packt Publishing Ltd."
year: 2023
category: "databases"
addedDatetime: 2026-12-18T13:07:00+08:00
cover: "./cover.jpg"
oneLiner: "把 PostgreSQL 管理任务拆成可复做的操作，从定位阻塞到验证备份能恢复哪些数据。"
prerequisites: "能用命令行连接 PostgreSQL，熟悉 SQL 和基本的服务器管理。"
readingApproach: "先用两个会话制造锁等待，按第 8 章查找阻塞者，再用第 11 章的不同备份恢复同一张测试表。"
tags:
  - "postgresql"
  - "administration"
  - "backup"
  - "replication"
relatedPosts: []
---

## 核心摘要

业务人员只想找回一张误删的表，管理员手里却是一份整个集群的物理备份。要从哪里开始？这本操作手册按管理员收到的具体请求组织材料。同一个恢复目标，手中有自定义格式的逻辑备份，和只有一份物理备份，需要走的步骤相差很大。

前几章先确认连到了哪台服务器、配置从哪里读入、改动何时生效。接着处理表结构、权限和日常管理，逐渐转入监控、维护与并发问题。最后两章讨论备份、恢复、复制和升级。前面查到的实例信息和权限在这里又有了用处，决定了哪些操作可以执行、结果该去哪里核实。

每个条目围绕一个任务，通常先交代准备条件，给出可运行的命令，再解释结果。以排查阻塞为例，先从活动会话中筛选正在等待的进程，再用进程编号查找阻塞者。把等待事件、用户名和查询文本放在同一行，就能继续追问究竟是哪笔事务占着资源。

## 核心脉络

- **配置生效**有不同的时间点。修改文件后要确认参数需要重载还是重启，并检查运行实例实际采用的值。
- **等待诊断**要区分等锁、等客户端和其他等待。仅凭一条查询挂了多久，很难判断该处理哪个会话。
- **单表恢复**可以从自定义格式的逻辑归档中选取对象。只有物理备份时，可在独立环境恢复集群后再导出目标表。
- **复制槽**能为落后的消费者保留所需日志。消费者停摆时，管理员还得关注主库磁盘空间。

## 独特价值与边界

这本书适合在演练前把一个模糊请求改写成可验证的任务。条目以第十六版及书中选用的工具为背景，具体系统允许丢多少数据、能停多久，仍要由业务方和运维人员共同确定。
