---
workId: "distributed-services-with-go"
title: "Distributed Services with Go"
subtitle: "Your Guide to Reliable, Scalable, and Maintainable Systems"
authors:
  - "Travis Jeffery"
publisher: "The Pragmatic Bookshelf"
year: 2021
edition: "P1.0"
category: "distributed-systems"
addedDatetime: 2026-12-18T10:23:00+08:00
cover: "./cover.jpg"
oneLiner: "用 Go 从头搭建一项可复制的日志服务，沿着追加和读取两个操作检查存储、共识与客户端路由的配合。"
prerequisites: "能用 Go 编写并测试 HTTP 服务，熟悉接口、文件读写和并发编程。"
readingApproach: "按章实现日志服务，保留每一层的测试。读到第 9 章时分别跟踪一次写入和一次读取选中了哪个节点。"
tags:
  - "distributed-systems"
  - "go"
  - "grpc"
  - "raft"
  - "kubernetes"
officialUrl: "https://pragprog.com/book/tjgo"
relatedPosts: []
---

## 核心摘要

客户端追加一条记录，得到一个偏移量，以后就能凭这个数字读回内容。Jeffery 先用一个内存切片和两个 HTTP 操作兑现这个承诺。进程重启后，切片里的数据全没了。把记录写进文件解决了保存问题，也引出了下一个问题。记录长短不一，怎样找到第十万条记录的起始位置？

第 3 章把记录和索引分开存放，再把两者配成可以轮换的段。网络部分用 Protocol Buffers 定义消息，通过 gRPC 提供单次调用和流式接口，接着加入身份验证、权限检查与遥测。服务扩展到多台机器后，节点先要发现彼此，还要就追加顺序达成共识。最后几章把节点选择交给客户端，再把集群部署到 Kubernetes。

第 7、8 章连续改写同一个服务，最能看出两种机制的分工。借助 Serf 收到新成员加入的通知后，进程可以连上对方并拉取记录。如果两个节点各自接受了一笔写入，成员列表却无法告诉它们哪笔在前。引入 Raft 后，客户端提交的追加命令要经过复制和提交，再由状态机执行。

## 核心脉络

- **段内索引**把相对偏移量映射为存储文件中的字节位置。固定长度的索引项可以直接定位。
- **双向 TLS**让客户端和服务端互验身份。服务再从证书取得调用者身份，检查它能否执行指定操作。
- **状态机**把已经提交的命令应用到业务日志。排查偏移量问题时，要分清 Raft 日志条目和用户追加的记录。
- **客户端选路**由解析器更新节点地址和角色，选择器把写请求发给领导者，把读请求分给跟随者。

## 独特价值与边界

同一组接口从内存原型一直用到多节点测试，读者可以逐层定位一次失败。书中采用的 Go 依赖和部署清单对应 2021 年的环境，复现实验时要核对库接口和集群版本。
