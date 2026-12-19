---
workId: "cloud-native-go-ed1"
title: "Cloud Native Go"
subtitle: "Building Reliable Services in Unreliable Environments"
authors:
  - "Matthew A. Titmus"
publisher: "O’Reilly Media, Inc."
year: 2021
edition: "First Edition"
category: "cloud-native"
addedDatetime: 2026-12-18T10:15:00+08:00
cover: "./cover.jpg"
oneLiner: "从一个 Go 键值服务的重启和请求重试入手，追踪数据如何恢复、故障如何传播。"
prerequisites: "能读懂 Go 接口、方法和基本的 HTTP 请求，了解进程与文件的关系。"
readingApproach: "先跑通第 5 章的键值服务，写入后删除一个键再重启。对照第 4、9 章，推演客户端超时后重试的结果。"
tags:
  - "go"
  - "resilience"
  - "observability"
  - "concurrency"
officialUrl: "https://oreil.ly/cloud-native-go"
relatedPosts: []
---

## 核心摘要

客户端向键值服务写入一条记录，迟迟没有收到响应。服务端可能从未收到请求，也可能已经改完数据，只是响应在途中丢失。客户端能否再发一次？Titmus 在第 5 章动手写服务之前，先讨论重复执行同一操作会给资源留下什么状态。

服务最初只有一张内存映射表。接入 HTTP 后，多个处理函数可以同时访问这张表，读写锁随之登场。锁能协调进程内的访问，却无法在进程退出后保住数据。下一版把写入和删除记入事务日志，再把日志从本地文件迁到外部数据库。等到服务装进容器，数据文件该放在哪里就成了部署问题。

文件日志的回放展示了 Go 并发原语怎样影响服务的启动过程。`ReadEvents` 逐行扫描日志，通过一个通道交付事件，通过另一个通道报告错误。依次写入、覆盖、删除同一个键，再观察重启后的表，就能检查恢复过程有没有保留操作顺序。

## 核心脉络

- **幂等性**关注重复请求的最终效果。对同一键反复写入相同的值，和每次都把计数加一，允许的重试策略不同。
- **通道汇合**让多个输入共用一个输出。`Funnel` 要等所有转发任务结束，才能关闭下游读取的通道。
- **故障隔离**限制等待的代价。超时给一次调用划定期限，熔断器在下游连续失败时暂时拦住新调用。
- **可观测性**把服务整体的延迟变化与单次请求的路径联系起来。指标指出异常出现的时段，追踪帮助定位耗时的调用。

## 独特价值与边界

同一个键值服务串起了 Go 语言机制、接口设计和运行时故障，读者可以沿着一次写入逐层检查自己的假设。第一版止于可观测性，事务日志示例解决单个服务的恢复问题，跨节点如何商定写入顺序留给了第二版。
