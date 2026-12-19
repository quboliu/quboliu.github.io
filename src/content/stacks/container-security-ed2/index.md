---
workId: "container-security-ed2"
title: "Container Security"
authors:
  - "Liz Rice"
publisher: "O’Reilly Media, Inc."
year: 2025
edition: "Second Edition"
category: "cloud-native"
addedDatetime: 2026-12-18T10:17:00+08:00
cover: "./cover.jpg"
oneLiner: "从 Linux 进程的权限和资源限制出发，判断镜像构建、部署与运行各阶段的防护能解决哪些问题。"
prerequisites: "熟悉 Linux 命令行、进程和文件权限，了解如何用 Docker 启动容器。"
readingApproach: "从第 3 章的内存限额实验读起，再对照第 6、7、15 章，分别记录镜像内容、构建来源和运行行为的证据。"
tags:
  - "containers"
  - "linux"
  - "supply-chain-security"
  - "runtime-security"
officialUrl: "https://oreil.ly/container-security-2e"
relatedPosts: []
---

## 核心摘要

给容器设置一百兆的内存上限，究竟是谁在执行这项限制？Liz Rice 在第 3 章启动一个只运行休眠命令的 Alpine 容器，找到它所属的控制组，读出 `memory.max` 中的 104857600。启动命令里的一个参数，到了内核里就成了一组进程共同受约束的字节数。

从这里回看容器的隔离边界，几个常被混用的问题就能分开。进程看得见哪些资源，能对它们做什么，最多能用多少，分别涉及命名空间、权限和控制组。再与虚拟机比较，读者可以追问，同一台机器上的两个租户究竟共享了哪些系统组件。

沿着镜像从构建到运行的过程，书中又换了几次观察对象。软件物料清单列出镜像包含的组件，构建证明记录产物怎样生成，部署配置决定容器启动时获得哪些权限。等进程真正运行起来，还要把观察到的行为与应用应有的行为对照，才能判断哪些变化值得调查。

## 核心脉络

- **威胁模型**从租户之间的信任关系出发。同一团队的两个服务与互不信任的客户共享主机时，对隔离强度的要求可能相差很大。
- **资源计量**区分上限和用量。对照 `memory.max` 与 `memory.current`，可以看出内核允许使用多少、此刻又用了多少。
- **供应链证据**回答不同的问题。签名帮助核对产物与签署者，组件清单提供了核对已知漏洞的依据。
- **运行时观察**补足镜像清单的局限。一个程序随镜像交付，并不能说明它在生产环境里应该被执行。

## 独特价值与边界

Rice 让读者用内核里可观察的状态检验部署假设。全书以 Docker 和 Kubernetes 中的应用容器为主，整套发行版常驻的系统容器只作对照。具体部署要采用哪些措施，仍取决于租户关系和工作负载。
