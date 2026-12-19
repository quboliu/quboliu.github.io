---
workId: "cloud-native-go-ed2"
title: "Cloud Native Go"
subtitle: "Building Reliable Services in Unreliable Environments"
authors:
  - "Matthew A. Titmus"
publisher: "O’Reilly Media, Inc."
year: 2024
edition: "Second Edition"
category: "cloud-native"
addedDatetime: 2026-12-18T10:16:00+08:00
cover: "./cover.jpg"
oneLiner: "沿着一次键值写入，从 Go 进程内的并发控制走到多个副本对操作顺序的约定。"
prerequisites: "熟悉 Go 的接口、映射表、通道和 HTTP 处理函数，能读懂简单的并发程序。"
readingApproach: "并排读第 5、13 章的写入代码，标出数据真正改变的位置。再回到第 12 章检查请求输入和传输过程。"
tags:
  - "go"
  - "distributed-systems"
  - "raft"
  - "application-security"
officialUrl: "https://oreil.ly/cloud-native-go-2e"
relatedPosts: []
---

## 核心摘要

两台服务器各自用读写锁保护一张表，同时收到对同一个键的两次更新。只要处理顺序相反，两把锁都能正常工作，两张表却会留下不同的值。第二版重访第 5 章的键值服务，把问题从谁能修改一块内存推进到多个节点如何接受同一串命令。

Titmus 先用 Go 的通道和接口组织并发任务，再把重试、超时、配置和追踪放回服务的运行过程。新增的两章分别追问一条命令是否应该被接受，以及多个副本如何执行它。前者涉及输入校验、身份认证和访问控制，后者从同步与异步复制的差异讲到一致性模型和共识算法。

第 13 章把一次写入拆成两步。服务先将操作编码为命令，交给 Raft 处理。日志条目提交后，状态机的 `Apply` 方法解读命令，更新内存中的表。把这段代码与早先直接修改映射表的实现并排看，就能找出决定顺序与执行操作的分界。

## 核心脉络

- **重试语义**取决于操作的效果。调用超时只能确认客户端停止了等待，服务端可能已经执行了写入。
- **输入边界**随数据的去向而变。参数化查询把值和查询语句分开，身份认证则回答请求来自谁。
- **复制延迟**影响客户端能读到什么。主节点先确认写入再异步传播时，读另一个副本可能得到旧值。
- **状态机复制**要求各副本从相同状态出发，按相同顺序执行确定性的命令，才能得到相同的结果。

## 独特价值与边界

第二版把共识算法接进了读者已经熟悉的 HTTP 服务。末章明确交代了示例的限度，节点还不能加入已有集群，状态的持久化与恢复也留待实现。用它追踪一次命令的执行很合适，验证多节点故障恢复还需要补齐这些功能。
