---
workId: "kubernetes-in-action-ed2"
title: "Kubernetes in Action"
authors:
  - "Marko Lukša"
publisher: "Manning Publications Co."
year: 2026
edition: "Second Edition"
category: "cloud-native"
addedDatetime: 2026-12-18T10:19:00+08:00
cover: "./cover.jpg"
oneLiner: "用 Kiada 的两条发布路径区分副本数量与请求比例，追踪从网关路由到工作负载更新的过程。"
prerequisites: "了解 HTTP、容器镜像与命令行，能读简单的 YAML。第 2、3 章介绍镜像构建与集群部署。"
readingApproach: "顺读第 11 至 13 章，比较 Service、Ingress 和 Gateway API。再做第 15 章的滚动升级，分别记录流量权重和副本数。"
tags:
  - "kubernetes"
  - "gateway-api"
  - "deployments"
  - "statefulsets"
officialUrl: "http://www.manning.com/books/kubernetes-in-action-second-edition"
relatedPosts: []
---

## 核心摘要

想让新版应用先接收十分之一的请求，需要给它分配十分之一的副本吗？第 13 章给 Kiada 的稳定版和新版各建一个服务，在同一条 HTTPRoute 规则中把两个后端的权重设为九和一。只改路由就能调整请求分配，两个版本各运行多少个实例可以另行决定。

Lukša 从镜像和 Pod 讲起，先让读者观察容器启动、健康检查和终止，再给应用接上配置与存储。等单个实例能独立工作了，书中才引入稳定的服务地址、共享入口和路由规则。后面几章回到副本管理，说明控制器怎样补足实例、替换版本，以及为有状态应用保留身份。

跨命名空间的例子展示了怎样从对象状态查明配置为何没有生效。Kiada 的路由引用另一个命名空间里的服务，状态消息提示缺少授权。读者要到服务所在的命名空间创建 ReferenceGrant，才能让服务的管理者决定哪些外部路由可以引用它。

## 核心脉络

- **生命周期**有几个不同的判断时刻。启动探针给初始化留出时间，就绪探针决定何时接收流量，存活探针帮助发现需要重启的容器。
- **入口分工**体现在对象的归属上。平台团队可以管理网关和监听端口，应用团队则在路由中声明哪些请求交给哪个服务。
- **流量权重**描述大量匹配请求的预期分布。九比一的配置无法保证每十次请求中恰有一次命中新版。
- **版本替换**由 Deployment 调节新旧副本集。观察两个集合的期望数量，可以跟踪升级进度，也能看清回滚时的变化。

## 独特价值与边界

第二版把入口流量和副本管理拆成可分别验证的实验。作者在 Kubernetes 1.35 上测试示例，第 13 章还涉及网关实现的安装。复现时要核对所用实现支持哪些路由功能，尤其是扩展功能。
