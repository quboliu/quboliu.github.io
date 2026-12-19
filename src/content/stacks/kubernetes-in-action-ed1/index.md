---
workId: "kubernetes-in-action-ed1"
title: "Kubernetes in Action"
titleZh: "Kubernetes in Action 中文版"
authors:
  - "Marko Lukša"
publisher: "Manning Publications Co."
year: 2018
edition: "First Edition"
category: "cloud-native"
addedDatetime: 2026-12-18T10:18:00+08:00
cover: "./cover.jpg"
oneLiner: "跟着 Kubia 应用观察容器重启、Pod 替换和流量切换，辨认 Kubernetes 各个控制器的职责。"
prerequisites: "了解 Linux 进程、端口和 HTTP 请求，能在命令行运行简单程序。第 2 章介绍 Docker 基础。"
readingApproach: "先做第 4 章的存活探针实验，再删除控制器管理的 Pod。记录两次操作前后的名称、地址和重启次数。"
tags:
  - "kubernetes"
  - "pods"
  - "services"
  - "controllers"
officialUrl: "https://www.manning.com/books/kubernetes-in-action"
relatedPosts: []
---

## 核心摘要

第 4 章的 Kubia 应用只正常回答前五次请求，此后每次都返回 HTTP 500。进程还活着，容器也在运行，谁来判断服务已经失效？Lukša 为它配置一个定期发出请求的存活探针。连续失败达到阈值后，节点上的 kubelet 重启容器，原来的 Pod 仍留在原处。

接下来，读者可以把整个 Pod 删掉。副本控制器发现符合标签条件的实例少于期望数，便创建新的 Pod。新实例可能换了名字、地址甚至节点。客户端仍能访问同一个 Service，因为服务用标签选择后端，准备好接收请求的实例才会进入正常的流量分配。

这套实验只需要一个能在响应中报出主机名的小程序。向同一地址反复发请求，响应里的名字就能告诉读者是哪一个副本在工作。到了有状态应用一章，程序还会把收到的数据存下来。此时要检查的就多了一项，替换后的实例能否读回属于自己的记录。

## 核心脉络

- **探针**把恢复和接流量分开。存活检查影响容器是否重启，就绪检查影响服务是否继续向它转发请求。
- **标签选择器**给控制器划定计数范围。改掉一个标签，即使进程仍在运行，也可能触发控制器补建副本。
- **滚动升级**通过调整新旧副本集的规模逐步换版。更新期间允许多建多少实例、允许多少实例不可用，分别约束资源开销和服务容量。
- **稳定身份**让有状态副本各有归属。StatefulSet 为副本分配序号，配合无头服务提供可预测的名称，并让替代实例重新使用对应的存储卷。

## 独特价值与边界

先看应用表现，再读第 11 章的控制平面实现，容易分清谁观察到了变化、谁采取了行动。作者用 Kubernetes 1.8 验证示例，复现实验时需要按目标集群核对清单的 API 版本和命令。
