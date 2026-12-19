---
workId: "architectural-styles-and-the-design-of-network-based-software-architectures"
title: "Architectural Styles and the Design of Network-based Software Architectures"
titleZh: "架构风格与基于网络的软件架构设计"
authors:
  - "Roy Thomas Fielding"
publisher: "University of California, Irvine"
year: 2000
category: "software-engineering"
addedDatetime: 2026-12-18T11:40:00+08:00
oneLiner: "从开放网络的演化要求推导 REST 的约束，解释统一接口给整个 Web 带来的收益与代价。"
prerequisites: "了解 HTTP 请求、代理和缓存的基本工作方式。"
readingApproach: "先读第五章的推导，再回看第三章的风格比较，最后用第六章检验自己的理解。"
tags:
  - "rest"
  - "http"
  - "software-architecture"
officialUrl: "https://ics.uci.edu/~fielding/pubs/dissertation/fielding_dissertation.pdf"
relatedPosts: []
---

## 核心摘要

浏览器、服务器和代理分别由不同组织维护，谁也无法要求所有参与者在同一天升级。这样的网络怎样才能持续扩展，还允许旧程序与新服务互通？菲尔丁把早期万维网的设计经验整理成一套分析方法，考察对组件交互方式施加哪些限制，能够让整个系统获得所需的性质。

论文先区分运行时架构和程序的静态组织，再用性能、可扩展性、可见性与可修改性等尺度比较多种网络架构风格。到了第五章，作者从不带任何约束的系统出发，逐步加入客户机与服务器分离、无状态通信、缓存、统一接口和分层等要求。每一步都交代新获得的能力以及随之失去的自由。

最后两章可以对照着读。一边是抽象模型中的资源与表述，另一边是标识符与协议的实际演化。同一个地址可以始终指向当天的天气，返回的内容却每天变化。把标识对象和传输内容分开，才能解释链接为何可以长期有效。

## 核心脉络

- **无状态通信**要求每个请求带齐理解它所需的信息。服务器可以保存资源状态，处理请求时无需找回上一次会话的上下文。
- **缓存**允许复用明确标为可缓存的响应，省去整次网络交互，却可能让用户读到过期的表述。
- **统一接口**让中间组件理解通用操作的语义。专为某个应用定制的接口有时能更高效地传递同样的信息。
- **超媒体**把下一步可选的操作放在表述中，客户端根据当前收到的链接和控件推进应用状态。

## 独特价值与边界

这篇博士论文尤其适合用来审查架构决策。读者可以追问某项约束保护了哪种性质，以及去掉它会影响哪些参与者。文中的协议经验来自早期万维网，今天实现代理或缓存时，还需对照现行规范核实具体行为。
