---
lang: "zh-CN"
author: "Ashish Pratap Singh"
pubDatetime: 2026-11-30T22:02:37-05:00
timezone: "America/New_York"
title: "How to Scale a System from 0 to 10 million+ Users｜如何将系统从零扩展到一千万乃至更多用户"
contentType: "repost"
area: "distributed-systems"
featured: false
draft: false
bilingual: true
tags: ["转载", "系统设计", "分布式系统", "可扩展性"]
description: "从单台服务器到多区域部署，Ashish Pratap Singh 分七个阶段说明如何发现扩展瓶颈，以及何时引入缓存、只读副本、分片和消息队列。"
---

<aside class="source-note">

- Ashish Pratap Singh · [AlgoMaster](https://blog.algomaster.io/p/scaling-a-system-from-0-to-10-million-users) · 2026-01-29
- © 2026 Ashish Pratap Singh

</aside>

<div class="bilingual-unit">

<div lang="en">

Scaling is a complex topic, but after working at **big tech** on services handling millions of requests and scaling my own **startup ([AlgoMaster.io](https://algomaster.io/))** from scratch, I’ve realized that most systems evolve through a surprisingly similar set of stages as they grow.

</div>

<div lang="zh-CN">

系统扩展是个复杂的话题。我曾在**大型科技公司**负责处理数百万次请求的服务，也从零开始把自己的创业项目 **[AlgoMaster.io](https://algomaster.io/)** 做大。这些经历让我发现，大多数系统在成长中都会经过一系列相似得出奇的阶段。

</div>

</div>

<div class="bilingual-unit">

<div lang="en">

The key insight is that **you should not over-engineer from the start**. Start simple, identify bottlenecks, and scale incrementally.

</div>

<div lang="zh-CN">

我体会最深的是，**别在起步时就过度设计**。先从简单的方案做起，找到瓶颈，再逐步扩展。

</div>

</div>

<div class="bilingual-unit">

<div lang="en">

In this article, I’ll walk you through **7 stages of scaling a system** from zero to 10 million users and beyond. Each stage addresses the specific bottlenecks that show up at different growth points. You’ll learn what to add, when to add it, why it helps, and the trade-offs involved.

</div>

<div lang="zh-CN">

本文将带你走过**系统扩展的七个阶段**，从零用户一直到一千万乃至更多。每个阶段都应对特定增长节点上出现的瓶颈。我们会看清楚该加什么、什么时候加、为什么有用，以及要为此付出什么代价。

</div>

</div>

<div class="bilingual-unit">

<div lang="en">

Whether you’re building an app or website, preparing for system design interviews, or just curious about how large-scale systems work, understanding this progression will sharpen they way you think about architecture.

</div>

<div lang="zh-CN">

无论你在做应用或网站、准备系统设计面试，还是好奇大规模系统如何运作，弄懂这段演进过程，都能帮你更准确地判断架构该怎么选。

</div>

</div>

<blockquote>

<div class="bilingual-unit">

<div lang="en">

**Disclaimer:** The user ranges and numbers mentioned in this article are approximate and intended to illustrate a scaling journey. Actual thresholds will vary depending on your product, workload characteristics, and traffic patterns.

</div>

<div lang="zh-CN">

**说明**：文中的用户区间和各项数字都是近似值，用于说明扩展过程。实际阈值取决于产品、负载特征和流量模式。

</div>

</div>

</blockquote>

---

## Stage 1: Single Server (0-100 Users)｜第一阶段：单台服务器（0～100 名用户）

<div class="bilingual-unit">

<div lang="en">

When you’re just starting out, your first priority is simple: **ship something and validate your idea**. Optimizing too early at this stage wastes time and money on problems you may never face.

</div>

<div lang="zh-CN">

刚起步时，最优先的事很简单：**把产品做出来，验证想法**。过早优化会把时间和金钱花在可能永远不会出现的问题上。

</div>

</div>

<div class="bilingual-unit">

<div lang="en">

The simplest architecture puts everything on a **single server**: your web application, database, and any background jobs all running on the same machine.

</div>

<div lang="zh-CN">

最简单的架构把所有东西都放在**一台服务器**上：Web 应用、数据库和所有后台任务共用一台机器。

</div>

</div>

[![用户访问同一台服务器上的 Web 应用、数据库和后台任务。](./images/figure-01.png)](https://substackcdn.com/image/fetch/$s_!Xhwe!,f_auto,q_auto:good,fl_progressive:steep/https%3A%2F%2Fsubstack-post-media.s3.amazonaws.com%2Fpublic%2Fimages%2F996b8082-9df2-4e4f-82b2-b1c7d87d7894_1276x760.png)

<blockquote>

<div class="bilingual-unit">

<div lang="en">

This is how Instagram started. When Kevin Systrom and Mike Krieger launched the first version in 2010, 25,000 people signed up on day one.

They didn’t over-engineer upfront. With a small team and a simple setup, they scaled in response to real demand, adding capacity as usage grew, rather than building for hypothetical future traffic.

</div>

<div lang="zh-CN">

Instagram 就是这样起步的。Kevin Systrom 和 Mike Krieger 在 2010 年发布第一个版本，第一天就有 25,000 人注册。

他们没有预先设计一套复杂架构。团队小，系统也简单，容量跟着实际用量增长，不为设想中的未来流量提前建设。

</div>

</div>

</blockquote>

### What This Architecture Looks Like｜这套架构长什么样

<div class="bilingual-unit">

<div lang="en">

In practice, a single-server setup means:

</div>

<div lang="zh-CN">

单台服务器上通常运行着以下组件：

</div>

</div>

- <span lang="en">A web framework (Django, Rails, Express, Spring Boot) handling HTTP requests</span>

  <div class="list-translation" lang="zh-CN">

  一个处理 HTTP 请求的 Web 框架，例如 Django、Rails、Express 或 Spring Boot。

  </div>

- <span lang="en">A database (PostgreSQL, MySQL) storing your data</span>

  <div class="list-translation" lang="zh-CN">

  一个存放数据的数据库，例如 PostgreSQL 或 MySQL。

  </div>

- <span lang="en">Background job processing (Sidekiq, Celery) for async tasks</span>

  <div class="list-translation" lang="zh-CN">

  一个处理异步任务的后台作业系统，例如 Sidekiq 或 Celery。

  </div>

- <span lang="en">Maybe a reverse proxy (Nginx) in front for SSL termination</span>

  <div class="list-translation" lang="zh-CN">

  前面可能还有一个反向代理，例如 Nginx，负责终止 SSL 连接。

  </div>

<div class="bilingual-unit">

<div lang="en">

All of these run on one virtual machine. Your cloud provider bill might be \$20-50/month for a basic VPS (DigitalOcean Droplet, AWS Lightsail, Linode).

</div>

<div lang="zh-CN">

这些组件都跑在一台虚拟机上。基础款 VPS（DigitalOcean Droplet、AWS Lightsail 或 Linode）的云服务账单可能是每月 20～50 美元。

</div>

</div>

### Why This Works for Early Stage｜为什么它适合早期

<div class="bilingual-unit">

<div lang="en">

At this stage, simplicity is your biggest advantage:

</div>

<div lang="zh-CN">

在这个阶段，简单是你最大的优势：

</div>

</div>

- <span lang="en">**Fast deployment**: One server means one place to deploy, monitor, and debug.</span>

  <div class="list-translation" lang="zh-CN">

  **部署快**。只有一台服务器，部署、监控和调试都在同一个地方。

  </div>

- <span lang="en">**Low cost**: A single \$20-50/month Virtual Private Server (VPS) can comfortably handle your first 100 users.</span>

  <div class="list-translation" lang="zh-CN">

  **成本低**。一台每月 20～50 美元的虚拟专用服务器（VPS），足以轻松服务最初的 100 名用户。

  </div>

- <span lang="en">**Faster iteration**: No distributed systems complexity to slow down development.</span>

  <div class="list-translation" lang="zh-CN">

  **迭代快**。没有分布式系统的复杂性拖慢开发。

  </div>

- <span lang="en">**Easier debugging**: All logs are in one place, and there are no network issues between components.</span>

  <div class="list-translation" lang="zh-CN">

  **容易调试**。日志都在一起，组件之间也没有网络故障需要排查。

  </div>

- <span lang="en">**Full-stack visibility**: You can trace every request end to end because there’s only one execution path.</span>

  <div class="list-translation" lang="zh-CN">

  **看得见整个调用过程**。请求只有一条执行路径，你可以从头追踪到尾。

  </div>

### The Trade-offs You’re Making｜选择单机要接受哪些取舍

<div class="bilingual-unit">

<div lang="en">

This simplicity comes with trade-offs you accept knowingly:

</div>

<div lang="zh-CN">

这种简单也有代价，选择它时就要心中有数：

</div>

</div>

<div class="bilingual-unit">

<div lang="en">

[![Single-server trade-offs, their impact, and why they are tolerable at first.](./images/figure-02.png)](https://substackcdn.com/image/fetch/$s_!_20S!,f_auto,q_auto:good,fl_progressive:steep/https%3A%2F%2Fsubstack-post-media.s3.amazonaws.com%2Fpublic%2Fimages%2F6910b4a2-9e2d-4e75-85aa-0c9c84863481_711x221.png)

</div>

<div lang="zh-CN">

| 取舍 | 影响 | 为什么现阶段可以接受 |
| --- | --- | --- |
| 单点故障 | 服务器宕机，应用随之离线 | 用户少，及时修复即可 |
| 资源争用 | 数据库与应用争用 CPU 和内存 | 流量低，尚不会产生明显争用 |
| 无法水平扩展 | 不容易增加服务器 | 流量低且可预测 |
| 部署导致停机 | 上线新代码必须重启 | 用户可能察觉不到短暂中断 |

</div>

</div>

### When to Move On｜什么时候该往前走

<div class="bilingual-unit">

<div lang="en">

You’ll know it’s time to evolve when you notice these signs:

</div>

<div lang="zh-CN">

出现以下迹象时，就该考虑调整架构了：

</div>

</div>

- <span lang="en">**Database queries slow down during peak traffic**: The app and database compete for the same CPU and memory. One heavy query can drag down API latency for everyone.</span>

  <div class="list-translation" lang="zh-CN">

  **流量高峰时数据库查询变慢**。应用和数据库争用 CPU 和内存。一条开销大的查询，就可能拖慢所有人的 API 请求。

  </div>

- <span lang="en">**Server CPU or memory consistently exceeds 70-80%**: You’re approaching the limits of what a single machine can reliably handle.</span>

  <div class="list-translation" lang="zh-CN">

  **服务器的 CPU 或内存使用率持续超过 70%～80%**。这说明单机可稳定承载的余量已经不多了。

  </div>

- <span lang="en">**Deployments require restarts and cause downtime**: Even short interruptions become noticeable, and users start to complain.</span>

  <div class="list-translation" lang="zh-CN">

  **部署要重启，造成服务中断**。即使停机时间很短，用户也开始察觉并抱怨。

  </div>

- <span lang="en">**A background job crash takes down the web server**: Without isolation, non-user-facing work can impact the user experience.</span>

  <div class="list-translation" lang="zh-CN">

  **后台任务崩溃会拖垮 Web 服务器**。没有隔离，原本不直接服务用户的工作也会影响用户体验。

  </div>

- <span lang="en">**You can’t afford even brief downtime**: Your product has become critical enough that even maintenance windows stop being acceptable.</span>

  <div class="list-translation" lang="zh-CN">

  **连短暂停机也承受不起**。产品已经足够重要，用户连计划内的维护窗口也难以接受。

  </div>

<div class="bilingual-unit">

<div lang="en">

At some point, the server starts to struggle under the weight of doing everything. That’s when it’s time for your first architectural split.

</div>

<div lang="zh-CN">

当一台服务器开始扛不住所有工作时，就到了第一次拆分架构的时候。

</div>

</div>

---

## Stage 2: Separate Database (100-1K Users)｜第二阶段：独立部署数据库（100～1,000 名用户）

<div class="bilingual-unit">

<div lang="en">

As traffic grows, your single server starts struggling. The web application and database compete for the same CPU, memory, and disk I/O. A single heavy query can spike latency and slow down every API response.

</div>

<div lang="zh-CN">

流量增长后，单机开始吃紧。Web 应用和数据库争用 CPU、内存和磁盘 I/O。一条开销大的查询就可能让延迟骤升，把所有 API 响应都拖慢。

</div>

</div>

<div class="bilingual-unit">

<div lang="en">

The first scaling step is simple: **separate the database from the application server**.

</div>

<div lang="zh-CN">

扩展的第一步很简单：**把数据库和应用服务器分开**。

</div>

</div>

[![用户访问应用层，Web 应用再访问独立的数据层。](./images/figure-03.png)](https://substackcdn.com/image/fetch/$s_!3Atu!,f_auto,q_auto:good,fl_progressive:steep/https%3A%2F%2Fsubstack-post-media.s3.amazonaws.com%2Fpublic%2Fimages%2Fefc4c8c3-9f3a-4233-8564-26bb9ce8c3a0_670x192.png)

<div class="bilingual-unit">

<div lang="en">

This two-tier architecture gives you several immediate benefits:

</div>

<div lang="zh-CN">

这种两层架构会立刻带来几项好处：

</div>

</div>

- <span lang="en">**Resource Isolation:** Application and database no longer compete for CPU/memory. Each can use 100% of their allocated resources.</span>

  <div class="list-translation" lang="zh-CN">

  **资源隔离**。应用和数据库不再争抢 CPU 和内存，各自都能用满分配给自己的资源。

  </div>

- <span lang="en">**Independent Scaling:** Upgrade the database (more RAM, faster storage) without touching the app server.</span>

  <div class="list-translation" lang="zh-CN">

  **独立扩容**。可以给数据库加内存、换更快的存储，无须改动应用服务器。

  </div>

- <span lang="en">**Better Security:** Database server can sit in a private network, not exposed to the internet.</span>

  <div class="list-translation" lang="zh-CN">

  **提高安全性**。数据库服务器可以放在私有网络中，不必暴露在互联网上。

  </div>

- <span lang="en">**Specialized Optimization:** Tune each server for its specific workload. High CPU for app server, high I/O for database.</span>

  <div class="list-translation" lang="zh-CN">

  **按负载优化**。应用服务器可以侧重 CPU 性能，数据库服务器则侧重 I/O。

  </div>

- <span lang="en">**Backup Simplicity:** Database backups don’t affect application performance since they run on a different machine.</span>

  <div class="list-translation" lang="zh-CN">

  **简化备份**。数据库备份在另一台机器上运行，不会占用应用服务器的资源。

  </div>

### Managed Database Services｜托管数据库服务

<div class="bilingual-unit">

<div lang="en">

At this stage, most teams use a managed database like **Amazon RDS**, **Google Cloud SQL**, **Azure Database**, or **Supabase** (I use Supabase at **[algomaster.io](https://algomaster.io/)**).

</div>

<div lang="zh-CN">

大多数团队在这个阶段会选用托管数据库，例如 **Amazon RDS**、**Google Cloud SQL**、**Azure Database** 或 **Supabase**。我自己在 **[algomaster.io](https://algomaster.io/)** 上用的就是 Supabase。

</div>

</div>

<div class="bilingual-unit">

<div lang="en">

Managed services typically handle:

</div>

<div lang="zh-CN">

托管服务通常会接手这些工作：

</div>

</div>

- <span lang="en">Automated backups (daily snapshots, point-in-time recovery)</span>

  <div class="list-translation" lang="zh-CN">

  自动备份，包括每日快照和按时间点恢复。

  </div>

- <span lang="en">Security patches and updates</span>

  <div class="list-translation" lang="zh-CN">

  安装安全补丁并更新软件。

  </div>

- <span lang="en">Basic monitoring and alerts</span>

  <div class="list-translation" lang="zh-CN">

  提供基本的监控和告警。

  </div>

- <span lang="en">Optional read replicas (we’ll cover these later)</span>

  <div class="list-translation" lang="zh-CN">

  按需提供只读副本（下文会再谈）。

  </div>

- <span lang="en">Failover to standby instances</span>

  <div class="list-translation" lang="zh-CN">

  故障时切换到备用实例。

  </div>

<div class="bilingual-unit">

<div lang="en">

The cost difference between self-hosting and managed is usually small once you factor in engineering time. A managed PostgreSQL instance might cost **\$50–\$100/month more** than a raw VM, but it can save hours of maintenance every week. Those hours are better spent shipping features.

</div>

<div lang="zh-CN">

把工程师的时间也算进去，自建与托管的成本差距通常不大。一个托管的 PostgreSQL 实例可能比单租虚拟机**每月多花 50～100 美元**，却能每周节省好几个小时的维护时间。把这些时间用来交付功能更划算。

</div>

</div>

<div class="bilingual-unit">

<div lang="en">

The main reasons to self-manage a database are:

</div>

<div lang="zh-CN">

选择自管数据库通常出于以下原因：

</div>

</div>

- <span lang="en">Cost optimization at very large scale</span>

  <div class="list-translation" lang="zh-CN">

  规模特别大，需要进一步压低成本。

  </div>

- <span lang="en">Specific configurations that managed services don’t support</span>

  <div class="list-translation" lang="zh-CN">

  需要托管服务不支持的特定配置。

  </div>

- <span lang="en">Compliance requirements that prohibit managed services</span>

  <div class="list-translation" lang="zh-CN">

  合规要求禁止使用托管服务。

  </div>

- <span lang="en">You’re building a database product</span>

  <div class="list-translation" lang="zh-CN">

  团队本身就在做数据库产品。

  </div>

<div class="bilingual-unit">

<div lang="en">

For most teams, managed services are the right choice until your database bill grows into the **thousands of dollars per month**.

</div>

<div lang="zh-CN">

对大多数团队来说，在数据库账单涨到**每月数千美元**之前，托管服务通常是合适的选择。

</div>

</div>

### Connection Pooling｜连接池

<div class="bilingual-unit">

<div lang="en">

One often-overlooked improvement at this stage is connection pooling. Each database connection consumes resources:

</div>

<div lang="zh-CN">

在这个阶段，连接池是一个经常被忽略的改进点。每条数据库连接都会消耗资源：

</div>

</div>

- <span lang="en">Memory for the connection state (typically 5-10MB per connection in PostgreSQL)</span>

  <div class="list-translation" lang="zh-CN">

  保存连接状态的内存。在 PostgreSQL 中，一条连接通常占 5～10 MB。

  </div>

- <span lang="en">File descriptors on both app and database servers</span>

  <div class="list-translation" lang="zh-CN">

  应用服务器和数据库服务器两端的文件描述符。

  </div>

- <span lang="en">CPU overhead for connection management</span>

  <div class="list-translation" lang="zh-CN">

  管理连接所需的 CPU 时间。

  </div>

<div class="bilingual-unit">

<div lang="en">

Opening a new connection is expensive too. Between the TCP handshake, SSL negotiation, and database authentication, you can add **50–100 ms** of overhead per request.

</div>

<div lang="zh-CN">

新建连接的代价也不低。TCP 握手、SSL 协商和数据库身份验证加起来，可能让每个请求多花 **50～100 毫秒**。

</div>

</div>

<div class="bilingual-unit">

<div lang="en">

A connection pooler like **PgBouncer** (for PostgreSQL) keeps a small set of database connections open and reuses them across requests.

</div>

<div lang="zh-CN">

连接池工具会保持少量数据库连接处于打开状态，让多个请求复用它们。PostgreSQL 的 **PgBouncer** 就是一个例子。

</div>

</div>

[![三个应用实例通过同一个 PgBouncer 连接池访问 PostgreSQL。](./images/figure-04.png)](https://substackcdn.com/image/fetch/$s_!r_Je!,f_auto,q_auto:good,fl_progressive:steep/https%3A%2F%2Fsubstack-post-media.s3.amazonaws.com%2Fpublic%2Fimages%2F889d79be-870e-4147-8bf5-da46855a4641_609x317.png)

<div class="bilingual-unit">

<div lang="en">

With 1,000 users, you might have 100 concurrent connections hitting your API. Without pooling, that’s 100 database connections consuming resources. With pooling, 20-30 actual database connections can efficiently serve those 100 application connections through connection reuse.

</div>

<div lang="zh-CN">

服务 1,000 名用户时，API 可能同时接到 100 条连接。不设连接池，就有 100 条数据库连接在消耗资源。借助连接复用，20～30 条实际的数据库连接就能有效服务这 100 条应用连接。

</div>

</div>

<div class="bilingual-unit">

<div lang="en">

**Connection pooling modes:**

</div>

<div lang="zh-CN">

**连接池有几种工作模式：**

</div>

</div>

- <span lang="en">**Session pooling**: One pool connection per client connection (most compatible, least efficient)</span>

  <div class="list-translation" lang="zh-CN">

  **会话级池化**。每条客户端连接独占一条池中连接，兼容性最好，利用率最低。

  </div>

- <span lang="en">**Transaction pooling**: Connection returned to the pool after each transaction (best balance for most apps)</span>

  <div class="list-translation" lang="zh-CN">

  **事务级池化**。每次事务结束就归还连接，对大多数应用来说比较均衡。

  </div>

- <span lang="en">**Statement pooling**: Connection returned after each statement (most efficient, but can break features)</span>

  <div class="list-translation" lang="zh-CN">

  **语句级池化**。每条语句结束就归还连接，效率最高，但某些功能可能无法正常工作。

  </div>

<div class="bilingual-unit">

<div lang="en">

Most applications work best with **transaction pooling**, which often improves connection efficiency by **3–5x**.

</div>

<div lang="zh-CN">

对多数应用，**事务级池化**最合适，连接使用效率往往能提高到原来的 **3～5 倍**。

</div>

</div>

### Network Latency Considerations｜网络延迟也要算进去

<div class="bilingual-unit">

<div lang="en">

Separating the database introduces network latency. When app and database were on the same machine, “network” latency was essentially zero (loopback interface). Now every query adds 0.1-1ms of network round-trip time.

</div>

<div lang="zh-CN">

单独部署数据库会引入网络延迟。应用和数据库在同一台机器上时，走的是回环接口，“网络”延迟几乎为零。现在每次查询会多出 0.1～1 毫秒的网络往返时间。

</div>

</div>

<div class="bilingual-unit">

<div lang="en">

For most applications, this is negligible. But if your code makes hundreds of database queries per request (an anti-pattern, but common), this latency adds up. The solution isn’t to put them back on the same machine, but to optimize your query patterns:

</div>

<div lang="zh-CN">

对多数应用，这点时间可以忽略。但如果每个请求要查询数据库几百次（这是一种常见的反模式），延迟就会累积。此时应优化查询方式，不必把应用和数据库搬回同一台机器：

</div>

</div>

- <span lang="en">Batch queries where possible</span>

  <div class="list-translation" lang="zh-CN">

  能批量执行的查询尽量合并。

  </div>

- <span lang="en">Use JOINs instead of N+1 query patterns</span>

  <div class="list-translation" lang="zh-CN">

  用 JOIN 代替 N+1 查询。

  </div>

- <span lang="en">Cache frequently accessed data</span>

  <div class="list-translation" lang="zh-CN">

  缓存频繁读取的数据。

  </div>

- <span lang="en">Use connection pooling to avoid repeated connection setup overhead</span>

  <div class="list-translation" lang="zh-CN">

  用连接池避免反复建立连接的开销。

  </div>

<div class="bilingual-unit">

<div lang="en">

With the database on its own server, you’ve bought yourself room to grow. But you’ve also created a new single point of failure: the application server is now the weak link. What happens when it goes down, or when it simply can’t keep up with demand?

</div>

<div lang="zh-CN">

把数据库放到单独的服务器上，为继续增长腾出了空间，但也使应用服务器成了新的单点。它宕机了怎么办？如果它只是不够快，跟不上请求量，又怎么办？

</div>

</div>

---

## Stage 3: Load Balancer + Horizontal Scaling (1K-10K Users)｜第三阶段：负载均衡与水平扩展（1,000～1 万名用户）

<div class="bilingual-unit">

<div lang="en">

Your separated architecture handles load better now, but you’ve introduced a new problem: your single application server is now a **single point of failure**. If it crashes, your entire application goes down. And as traffic grows, that one server can’t keep up.

</div>

<div lang="zh-CN">

拆分后的架构更能应付负载，但现在唯一的应用服务器成了**单点故障源**。它一旦崩溃，整个应用就会离线。流量持续增长，它迟早也会跟不上。

</div>

</div>

<div class="bilingual-unit">

<div lang="en">

The next step is to run **multiple application servers** behind a **load balancer**.

</div>

<div lang="zh-CN">

下一步是在**负载均衡器**后面运行**多台应用服务器**。

</div>

</div>

[![负载均衡器把请求分发给三台应用服务器，三者共用数据库。](./images/figure-05.png)](https://substackcdn.com/image/fetch/$s_!2Tb9!,f_auto,q_auto:good,fl_progressive:steep/https%3A%2F%2Fsubstack-post-media.s3.amazonaws.com%2Fpublic%2Fimages%2F329f47dd-6c66-4c66-b973-487ef28e77de_725x511.png)

<div class="bilingual-unit">

<div lang="en">

The load balancer sits in front of your servers and distributes incoming requests across them. If one server fails, the load balancer detects this (via health checks) and routes traffic only to healthy servers. Users experience no downtime when a single server fails.

</div>

<div lang="zh-CN">

负载均衡器位于服务器前方，负责把进入系统的请求分配给各台服务器。如果一台服务器发生故障，负载均衡器会通过健康检查发现，并只向健康的服务器转发流量。用户不会因为单台服务器故障而遭遇停机。

</div>

</div>

<div class="bilingual-unit">

<div lang="en">

The load balancer needs to decide which server handles each request. Common algorithms include: **Round Robin**, **Weighted Round Robin**, **Least Connections**, **IP Hash**, and **Random**.

</div>

<div lang="zh-CN">

负载均衡器要决定每个请求由哪台服务器处理。常见算法有**轮询**、**加权轮询**、**最少连接**、**按 IP 哈希**和**随机分配**。

</div>

</div>

<div class="bilingual-unit">

<div lang="en">

Most teams start with Round Robin (simple, works well for most cases) and switch to Least Connections if they have requests with varying processing times.

</div>

<div lang="zh-CN">

大多数团队先用轮询：它简单，也适用于大多数情况。如果各个请求的处理时间差别很大，再换成最少连接。

</div>

</div>

<div class="bilingual-unit">

<div lang="en">

Modern load balancers operate at different layers:

</div>

<div lang="zh-CN">

现代负载均衡器可以工作在不同的网络层：

</div>

</div>

- <span lang="en">**Layer 4 (Transport)**: Routes based on IP and port. Fast, but can’t inspect HTTP headers.</span>

  <div class="list-translation" lang="zh-CN">

  **四层（传输层）**。根据 IP 和端口转发。速度快，但看不到 HTTP 请求头。

  </div>

- <span lang="en">**Layer 7 (Application)**: Routes based on HTTP headers, URLs, cookies. More flexible, slightly more overhead.</span>

  <div class="list-translation" lang="zh-CN">

  **七层（应用层）**。根据 HTTP 请求头、URL 或 Cookie 转发。更灵活，开销也稍高。

  </div>

<div class="bilingual-unit">

<div lang="en">

For most web applications, Layer 7 load balancing is preferable because it enables:

</div>

<div lang="zh-CN">

对多数 Web 应用，七层负载均衡更合适，因为它支持：

</div>

</div>

- <span lang="en">Path-based routing (`/api/*` to API servers, `/static/*` to CDN)</span>

  <div class="list-translation" lang="zh-CN">

  按路径路由，例如将 `/api/*` 发往 API 服务器，把 `/static/*` 发往 CDN。

  </div>

- <span lang="en">Header-based routing (different versions for mobile vs desktop)</span>

  <div class="list-translation" lang="zh-CN">

  按请求头路由，例如为移动端和桌面端提供不同版本。

  </div>

- <span lang="en">SSL termination at the load balancer</span>

  <div class="list-translation" lang="zh-CN">

  在负载均衡器上终止 SSL 连接。

  </div>

- <span lang="en">Request/response inspection for security</span>

  <div class="list-translation" lang="zh-CN">

  检查请求和响应，以满足安全需求。

  </div>

### Vertical vs Horizontal Scaling｜垂直扩展与水平扩展

<div class="bilingual-unit">

<div lang="en">

Before adding more servers, you might ask: why not just get a bigger server? This is the classic vertical vs horizontal scaling trade-off.

</div>

<div lang="zh-CN">

增加服务器之前，你可能会问：为什么不直接换一台更强的机器？这正是垂直扩展与水平扩展之间的经典取舍。

</div>

</div>

<div class="bilingual-unit">

<div lang="en">

**Vertical scaling** means moving to a larger server. It works well early on and usually requires no code changes. But you eventually run into two problems: hard hardware limits and rapidly increasing costs.

</div>

<div lang="zh-CN">

**垂直扩展**是换用规格更高的服务器。它在早期效果很好，通常不用改代码。但最后会遇到两个问题：硬件有上限，成本也会迅速上升。

</div>

</div>

<div class="bilingual-unit">

<div lang="en">

Bigger machines are priced non-linearly, so doubling CPU or memory can cost 3–4x more. And even the largest instances have a ceiling.

</div>

<div lang="zh-CN">

大机器的价格并不随规格线性增长。CPU 或内存翻倍，成本可能变成原来的 3～4 倍。而且再大的实例也有上限。

</div>

</div>

<div class="bilingual-unit">

<div lang="en">

**Horizontal scaling** means adding more servers. It is harder at first because your application must be **stateless**, so any server can handle any request. But it gives you effectively unlimited capacity and built-in redundancy. If one server fails, the system keeps running.

</div>

<div lang="zh-CN">

**水平扩展**则是增加服务器数量。起步更难，因为应用必须**无状态**，才能让任意一台服务器处理任意请求。作为回报，容量几乎可以持续扩展，同时也有了冗余：坏一台，系统照样运行。

</div>

</div>

### The Session Problem｜会话问题

<div class="bilingual-unit">

<div lang="en">

This is where horizontal scaling gets tricky. If a user logs in and their session lives in **Server 1’s memory**, what happens when the next request lands on **Server 2**? From the app’s perspective, the session is missing, so the user looks logged out.

</div>

<div lang="zh-CN">

水平扩展的棘手之处在这里。用户登录后，会话存在**服务器 1 的内存**中。如果下一次请求落到**服务器 2**，会怎样？它找不到会话，于是会把用户当成已经退出登录。

</div>

</div>

<div class="bilingual-unit">

<div lang="en">

This is the **stateful server problem**, and it’s the biggest obstacle to horizontal scaling.

</div>

<div lang="zh-CN">

这就是**有状态服务器问题**，也是水平扩展最大的障碍。

</div>

</div>

<div class="bilingual-unit">

<div lang="en">

There are two common ways to handle it:

</div>

<div lang="zh-CN">

常见的处理办法有两种。

</div>

</div>

#### 1. Sticky Sessions (Session Affinity)｜1. 粘性会话（会话亲和性）

<div class="bilingual-unit">

<div lang="en">

The load balancer routes all requests from the same user to the same server, typically using a cookie or IP hash.

</div>

<div lang="zh-CN">

负载均衡器把同一用户的所有请求转发到同一台服务器，通常用 Cookie 或 IP 哈希来决定去向。

</div>

</div>

<div class="bilingual-unit">

<div lang="en">

Pros:

</div>

<div lang="zh-CN">

优点：

</div>

</div>

- <span lang="en">Requires no application changes</span>

  <div class="list-translation" lang="zh-CN">

  无须修改应用。

  </div>

- <span lang="en">Works with any session storage</span>

  <div class="list-translation" lang="zh-CN">

  适用于任意会话存储方式。

  </div>

<div class="bilingual-unit">

<div lang="en">

Cons:

</div>

<div lang="zh-CN">

缺点：

</div>

</div>

- <span lang="en">If that server fails, the user loses their session</span>

  <div class="list-translation" lang="zh-CN">

  这台服务器一旦宕机，用户就会丢失会话。

  </div>

- <span lang="en">Uneven load distribution if some users are more active than others</span>

  <div class="list-translation" lang="zh-CN">

  用户活跃度差异大时，各台服务器的负载不均。

  </div>

- <span lang="en">Limits true horizontal scaling (can’t freely move users between servers)</span>

  <div class="list-translation" lang="zh-CN">

  用户不能在服务器之间自由迁移，限制了水平扩展。

  </div>

- <span lang="en">New servers take time to “warm up” with sessions</span>

  <div class="list-translation" lang="zh-CN">

  新服务器要花时间积累会话，才能逐渐接到足够的流量。

  </div>

#### 2. External Session Store｜2. 外部会话存储

<div class="bilingual-unit">

<div lang="en">

Move session data out of the application servers into a shared store like **Redis** or **Memcached**.

</div>

<div lang="zh-CN">

把会话数据移出应用服务器，放入 **Redis** 或 **Memcached** 等共享存储。

</div>

</div>

[![负载均衡器后的三台应用服务器共用 Redis 会话存储和数据库。](./images/figure-06.png)](https://substackcdn.com/image/fetch/$s_!YpnN!,f_auto,q_auto:good,fl_progressive:steep/https%3A%2F%2Fsubstack-post-media.s3.amazonaws.com%2Fpublic%2Fimages%2Fe63f85e2-22f2-4a48-85bf-95dd6d784d5c_624x471.png)

<div class="bilingual-unit">

<div lang="en">

Now any server can handle any request because session data is centralized. This is the pattern most large-scale systems use. The added latency of a Redis lookup (sub-millisecond) is negligible compared to the flexibility it provides.

</div>

<div lang="zh-CN">

会话集中存放后，任何一台服务器都能处理任何请求。这是大多数大型系统采用的做法。查一次 Redis 增加的延迟通常不到一毫秒，与这种灵活性相比几乎可以忽略。

</div>

</div>

<div class="bilingual-unit">

<div lang="en">

You can now handle more traffic and survive server failures. But as your user base grows, you’ll notice something: no matter how many application servers you add, they’re all hammering the same database. The database is becoming your next bottleneck.

</div>

<div lang="zh-CN">

现在系统既能承载更多流量，又能经受服务器故障。但用户继续增长时，你会发现，无论加多少应用服务器，它们都在访问同一个数据库。数据库正成为下一个瓶颈。

</div>

</div>

---

## Stage 4: Caching + Read Replicas + CDN (10K-100K Users)｜第四阶段：缓存、只读副本与 CDN（1 万～10 万名用户）

<div class="bilingual-unit">

<div lang="en">

With 10,000+ users, a new bottleneck emerges: your database. Every request hits the database, and as traffic grows, query latency increases. The database that handled 100 QPS (queries per second) fine starts struggling at 1,000 QPS.

</div>

<div lang="zh-CN">

超过 1 万名用户后，新的瓶颈出现在数据库。每个请求都要访问数据库，流量一大，查询延迟就上升。原来能轻松处理 100 QPS（每秒查询数）的数据库，到了 1,000 QPS 就开始吃力。

</div>

</div>

<div class="bilingual-unit">

<div lang="en">

Read-heavy applications (which most are, with read-to-write ratios of 10:1 or higher) suffer especially hard.

</div>

<div lang="zh-CN">

对以读为主的应用，影响尤其明显。大多数应用都属于这一类，读写比通常达到 10∶1，甚至更高。

</div>

</div>

<div class="bilingual-unit">

<div lang="en">

This stage introduces three complementary solutions: **caching**, **read replicas**, and **CDNs**. Together, they can reduce database load by 90% or more.

</div>

<div lang="zh-CN">

这个阶段可以引入三种互补的手段：**缓存**、**只读副本**和 **CDN**。三者配合，有望将数据库负载降低 90% 甚至更多。

</div>

</div>

### Caching Layer｜缓存层

<div class="bilingual-unit">

<div lang="en">

Most web applications follow the 80/20 rule: 80% of requests access 20% of the data. A product page viewed 10,000 times doesn’t need 10,000 database queries. The user’s profile that loads on every page view doesn’t need to be fetched fresh each time.

</div>

<div lang="zh-CN">

多数 Web 应用符合二八定律：80% 的请求访问 20% 的数据。一张商品详情页被浏览 1 万次，用不着查数据库 1 万次。每次打开页面都会加载的用户资料，也不必次次重新查询。

</div>

</div>

<div class="bilingual-unit">

<div lang="en">

Caching stores frequently accessed data in memory for near-instant retrieval. While database queries take 1-100ms, cache reads take 0.1-1ms.

</div>

<div lang="zh-CN">

缓存把频繁访问的数据放在内存里，读取时几乎不用等。数据库查询要 1～100 毫秒，读缓存只要 0.1～1 毫秒。

</div>

</div>

[![旁路缓存命中时约 0.5 毫秒返回；未命中时查询数据库（约 10 毫秒），并把结果写入缓存。](./images/figure-07.png)](https://substackcdn.com/image/fetch/$s_!xvPD!,f_auto,q_auto:good,fl_progressive:steep/https%3A%2F%2Fsubstack-post-media.s3.amazonaws.com%2Fpublic%2Fimages%2F77126385-84af-4ed2-81fb-f8610da54796_1036x215.png)

<div class="bilingual-unit">

<div lang="en">

The most common caching pattern is **cache-aside** (also called lazy loading):

</div>

<div lang="zh-CN">

最常见的是**旁路缓存**（cache-aside，也称惰性加载）：

</div>

</div>

1. <span lang="en">Application checks the cache first</span>

   <div class="list-translation" lang="zh-CN">

   应用先查缓存。

   </div>

2. <span lang="en">If data exists (cache hit), return it immediately</span>

   <div class="list-translation" lang="zh-CN">

   如果数据存在（缓存命中），就立即返回。

   </div>

3. <span lang="en">If not (cache miss), query the database</span>

   <div class="list-translation" lang="zh-CN">

   如果不存在（缓存未命中），就查询数据库。

   </div>

4. <span lang="en">Store the result in cache for future requests (with TTL)</span>

   <div class="list-translation" lang="zh-CN">

   将结果写入缓存，并设置生存时间（TTL），供后续请求使用。

   </div>

5. <span lang="en">Return the data</span>

   <div class="list-translation" lang="zh-CN">

   返回数据。

   </div>

<div class="bilingual-unit">

<div lang="en">

Redis and Memcached are the standard choices here. Redis is more feature-rich (supports data structures like lists, sets, sorted sets; persistence; pub/sub; Lua scripting), while Memcached is simpler and slightly faster for pure key-value caching.

</div>

<div lang="zh-CN">

常见选择是 Redis 和 Memcached。Redis 功能更丰富，支持列表、集合、有序集合等数据结构，也支持持久化、发布订阅和 Lua 脚本。Memcached 更简单，纯键值缓存场景下速度略快。

</div>

</div>

<div class="bilingual-unit">

<div lang="en">

Most teams choose Redis because the additional features are useful (using sorted sets for leaderboards, lists for queues, etc.), and the performance difference is negligible.

</div>

<div lang="zh-CN">

大多数团队选择 Redis，因为有序集合可以做排行榜，列表可以做队列，这些额外功能很实用，而两者的性能差异可以忽略。

</div>

</div>

#### What to Cache｜什么适合缓存

<div class="bilingual-unit">

<div lang="en">

Not everything should be cached. Good cache candidates include:

</div>

<div lang="zh-CN">

并非所有数据都值得缓存。以下是合适的候选项：

</div>

</div>

<div class="bilingual-unit">

<div lang="en">

[![Cache candidates with example TTLs and the reason for caching each data type.](./images/figure-08.png)](https://substackcdn.com/image/fetch/$s_!Yox4!,f_auto,q_auto:good,fl_progressive:steep/https%3A%2F%2Fsubstack-post-media.s3.amazonaws.com%2Fpublic%2Fimages%2F631419f2-b691-4368-b270-6d660476e4d7_649x221.png)

</div>

<div lang="zh-CN">

| 数据类型 | 生存时间（TTL） | 原因 |
| --- | --- | --- |
| 用户资料 | 5～15 分钟 | 每页都会加载，数据很少变化 |
| 商品列表 | 1～5 分钟 | 读取量大，可以容忍短时间的旧数据 |
| API 响应 | 1～60 秒 | 减少昂贵的计算 |
| 数据库查询结果 | 视情况而定 | 避免重复执行昂贵的查询 |
| 会话数据 | 30 分钟 | 每个已通过身份验证的请求都需要 |
| 限流计数器 | 1 分钟 | 访问量大，对精确度的要求较低 |

</div>

</div>

<div class="bilingual-unit">

<div lang="en">

**Poor cache candidates:**

</div>

<div lang="zh-CN">

**以下数据不太适合缓存：**

</div>

</div>

- <span lang="en">Highly personalized data (different for every user, low reuse)</span>

  <div class="list-translation" lang="zh-CN">

  高度个性化的数据。每个用户看到的都不同，复用率低。

  </div>

- <span lang="en">Frequently changing data (constant invalidation overhead)</span>

  <div class="list-translation" lang="zh-CN">

  频繁变化的数据。不断使缓存失效会产生开销。

  </div>

- <span lang="en">Large blobs (consumes memory without proportional benefit)</span>

  <div class="list-translation" lang="zh-CN">

  大块二进制数据。占用大量内存，收益却不成比例。

  </div>

- <span lang="en">Transactional data where staleness causes issues</span>

  <div class="list-translation" lang="zh-CN">

  过期值会引发问题的事务数据。

  </div>

#### Cache Invalidation｜缓存失效

<div class="bilingual-unit">

<div lang="en">

The hardest part of caching isn’t adding it, it’s keeping it accurate. When underlying data changes, cached data becomes stale. This is famously one of the “two hard problems in computer science.”

</div>

<div lang="zh-CN">

加缓存不难，难的是让缓存一直准确。底层数据发生变化，缓存里的值就会过时。这正是人们常说的“计算机科学中的两大难题”之一。

</div>

</div>

<div class="bilingual-unit">

<div lang="en">

**Common strategies include:**

</div>

<div lang="zh-CN">

**常用策略包括：**

</div>

</div>

<div class="bilingual-unit">

<div lang="en">

[![Five cache update and invalidation strategies compared.](./images/figure-09.png)](https://substackcdn.com/image/fetch/$s_!lz77!,f_auto,q_auto:good,fl_progressive:steep/https%3A%2F%2Fsubstack-post-media.s3.amazonaws.com%2Fpublic%2Fimages%2F2e7239d5-b3d5-4f77-b022-dba3789704b7_708x294.png)

</div>

<div lang="zh-CN">

| 策略 | 工作方式 | 取舍 |
| --- | --- | --- |
| TTL（生存时间） | 数据在 N 秒后自动过期 | 实现简单，但 TTL 窗口内可能读到旧数据 |
| 直写（Write-Through） | 数据库更新时立即更新缓存 | 缓存始终最新，写入延迟增加 |
| 回写（Write-Behind） | 先更新缓存，之后异步写数据库 | 写入快；缓存故障可能导致数据丢失 |
| 旁路缓存并主动失效 | 数据变化时删除缓存键 | 可精确控制；下一次读取无法命中 |
| 事件驱动 | 监听数据库变更，据此使缓存失效 | 精确，但需要变更数据捕获（CDC）等事件基础设施 |

</div>

</div>

<div class="bilingual-unit">

<div lang="en">

Most systems start with TTL-based expiration (set cache to expire after 5-60 minutes) and add explicit invalidation for data where staleness causes problems. For example:

</div>

<div lang="zh-CN">

多数系统先采用 TTL 过期策略，让缓存项在 5～60 分钟后过期；如果某类数据一旦过时就会造成问题，再对它显式执行失效操作。例如：

</div>

</div>

```python
def update_user_profile(user_id, new_data):
    # Update database
    db.update("users", user_id, new_data)
    # Invalidate cache
    cache.delete(f"user:{user_id}")
```

<div class="bilingual-unit">

<div lang="en">

The next read will miss the cache and fetch fresh data from the database.

</div>

<div lang="zh-CN">

下一次读取将无法命中缓存，于是会从数据库取回最新数据。

</div>

</div>

### Read Replicas｜只读副本

<div class="bilingual-unit">

<div lang="en">

Even with caching, some requests will still hit the database, especially **writes** and **cache misses**. Read replicas help by distributing read traffic across multiple copies of the database.

</div>

<div lang="zh-CN">

即使用了缓存，仍有请求需要访问数据库，尤其是**写入**和**缓存未命中的读取**。只读副本可以把读流量分摊给多个数据库副本。

</div>

</div>

[![两台应用服务器写主库，并从两个异步更新的只读副本读取数据。](./images/figure-10.png)](https://substackcdn.com/image/fetch/$s_!7waW!,f_auto,q_auto:good,fl_progressive:steep/https%3A%2F%2Fsubstack-post-media.s3.amazonaws.com%2Fpublic%2Fimages%2F3b6ec905-207f-4781-9e2f-cc7a44798613_524x579.png)

<div class="bilingual-unit">

<div lang="en">

The primary database handles all writes. Changes are then replicated (usually asynchronously) to one or more **read replicas**. Your application sends read queries to replicas and keeps the write workload on the primary, which reduces contention and improves overall throughput.

</div>

<div lang="zh-CN">

所有写入都由主库处理，再把变更复制到一个或多个**只读副本**，通常采用异步复制。应用把读查询发给副本，写请求留给主库，既能减少资源争用，又能提高总体吞吐量。

</div>

</div>

#### Replication Lag｜复制延迟

<div class="bilingual-unit">

<div lang="en">

One important consideration is **replication lag**. Since replication is often asynchronous (for performance), replicas might be milliseconds to seconds behind the primary.

</div>

<div lang="zh-CN">

需要留意的是**复制延迟**。为提高性能，复制往往异步进行，从库可能落后主库几毫秒到几秒钟。

</div>

</div>

<div class="bilingual-unit">

<div lang="en">

For most applications, this is acceptable. If a social media feed is a second behind, most users will not notice. But some flows require stronger consistency.

</div>

<div lang="zh-CN">

多数应用可以接受这种延迟。社交媒体的信息流晚一秒出现，大多数用户不会察觉。但有些流程需要更强的一致性。

</div>

</div>

<div class="bilingual-unit">

<div lang="en">

A common failure mode is **read-your-writes consistency**:

</div>

<div lang="zh-CN">

常见问题是无法保证**读到自己的写入**：

</div>

</div>

<div class="bilingual-unit">

<div lang="en">

A user updates their profile and refreshes immediately. If that read lands on a replica that has not caught up, they see old data and assume the update failed.

</div>

<div lang="zh-CN">

用户更新个人资料后立刻刷新。如果这次读取落到了尚未追上主库的副本，用户看到的还是旧资料，便以为更新失败了。

</div>

</div>

<div class="bilingual-unit">

<div lang="en">

**Solutions:**

</div>

<div lang="zh-CN">

**可以这样处理：**

</div>

</div>

1. <span lang="en">**Read from primary after writes**: For a short window (N seconds) after a write, route that user’s reads to the primary.</span>

   <div class="list-translation" lang="zh-CN">

   **写后读主库**。写入后的一小段时间（N 秒）内，把该用户的读请求发往主库。

   </div>

2. <span lang="en">**Session-level consistency**: Track the user’s last write timestamp and only read from replicas that have caught up past that point.</span>

   <div class="list-translation" lang="zh-CN">

   **会话级一致性**。记录用户最后一次写入的时间戳，只从已经同步到该时间点或更晚的副本读取。

   </div>

3. <span lang="en">**Explicit read-from-primary**: For critical reads (viewing just-updated data), always hit the primary.</span>

   <div class="list-translation" lang="zh-CN">

   **明确指定读主库**。查看刚更新的数据等关键读取，始终访问主库。

   </div>

<div class="bilingual-unit">

<div lang="en">

Most frameworks have built-in support for read/write splitting. For example, Rails (ActiveRecord), Django, and Hibernate can route reads to replicas and writes to the primary automatically.

</div>

<div lang="zh-CN">

许多框架内置了读写分离支持。例如 Rails（ActiveRecord）、Django 和 Hibernate，都可以自动把读取发往副本、写入发往主库。

</div>

</div>

### Content Delivery Network (CDN)｜内容分发网络（CDN）

<div class="bilingual-unit">

<div lang="en">

Static assets like images, CSS, JavaScript, and videos rarely change and don’t need to hit your application servers at all. They’re also the largest files you serve, which makes them expensive in both bandwidth and compute if you serve them directly.

</div>

<div lang="zh-CN">

图片、CSS、JavaScript、视频等静态资源很少变化，根本不必请求应用服务器。它们往往也是站点提供的最大文件，直接提供这些文件既占带宽，也耗计算资源。

</div>

</div>

<div class="bilingual-unit">

<div lang="en">

A **CDN** solves this by caching static assets on globally distributed servers called **edge locations** (or points of presence).

</div>

<div lang="zh-CN">

**CDN** 把静态资源缓存在分布于全球的服务器上。这些服务器所在的位置称为**边缘节点**，也叫接入点（PoP）。

</div>

</div>

[![东京用户距本地 CDN 节点约 50 毫秒；只在缓存未命中时，节点才访问约 300 毫秒外的美国东部源站。](./images/figure-11.png)](https://substackcdn.com/image/fetch/$s_!kJei!,f_auto,q_auto:good,fl_progressive:steep/https%3A%2F%2Fsubstack-post-media.s3.amazonaws.com%2Fpublic%2Fimages%2Fe002e51c-50c1-453d-b247-b0592778bf87_2636x476.png)

<div class="bilingual-unit">

<div lang="en">

Here’s what happens when a user in Tokyo requests an image:

</div>

<div lang="zh-CN">

假设东京的一位用户请求一张图片：

</div>

</div>

- <span lang="en">The request is routed to the **CDN edge in Tokyo** (low latency, say ~50 ms round trip).</span>

  <div class="list-translation" lang="zh-CN">

  请求被路由到 **CDN 在东京的边缘节点**，延迟较低，例如往返约 50 毫秒。

  </div>

- <span lang="en">If the file is already cached (**cache hit**), the CDN serves it immediately.</span>

  <div class="list-translation" lang="zh-CN">

  如果文件已在缓存中（**缓存命中**），CDN 立即返回。

  </div>

- <span lang="en">If it’s not cached (**cache miss**), the CDN fetches it from your **origin** (maybe in the US, ~300 ms), stores a copy at the edge, and then returns it to the user.</span>

  <div class="list-translation" lang="zh-CN">

  如果文件不在缓存中（**缓存未命中**），CDN 就从**源站**拉取文件（源站可能在美国，耗时约 300 毫秒），在边缘保留一份副本，再将文件返回给用户。

  </div>

- <span lang="en">The next user in Tokyo gets the cached version from the edge, again at ~50 ms.</span>

  <div class="list-translation" lang="zh-CN">

  东京的下一位用户就可以就近读缓存，往返时间仍约为 50 毫秒。

  </div>

<div class="bilingual-unit">

<div lang="en">

Popular CDNs include **Cloudflare** (strong free tier), **AWS CloudFront**, **Fastly**, and **Akamai**.

</div>

<div lang="zh-CN">

常见的 CDN 有 **Cloudflare**（免费套餐很实用）、**AWS CloudFront**、**Fastly** 和 **Akamai**。

</div>

</div>

<div class="bilingual-unit">

<div lang="en">

With caching, read replicas, and a CDN in place, your system can handle steady growth. The next challenge is **spiky traffic**. A viral post, a marketing campaign, or even the difference between 3 AM and 3 PM can create 10x traffic variation. At that point, manually adjusting capacity stops working.

</div>

<div lang="zh-CN">

有了缓存、只读副本和 CDN，系统足以应付平稳增长。下一道难题是**流量尖峰**。一篇爆红的帖子、一次营销活动，甚至凌晨三点和下午三点的差别，都可能让流量相差十倍。此时再手动调整容量就行不通了。

</div>

</div>

---

## Stage 5: Auto-Scaling + Stateless Design (100K-500K Users)｜第五阶段：自动伸缩与无状态设计（10 万～50 万名用户）

<div class="bilingual-unit">

<div lang="en">

At 100K+ users, traffic patterns become less predictable. You might have:

</div>

<div lang="zh-CN">

用户超过 10 万后，流量模式越发难以预测。你可能会遇到：

</div>

</div>

- <span lang="en">Daily peaks (morning in US, evening in EU)</span>

  <div class="list-translation" lang="zh-CN">

  每日高峰，例如美国的早晨、欧洲的傍晚。

  </div>

- <span lang="en">Weekly patterns (higher on weekdays for B2B, weekends for consumer)</span>

  <div class="list-translation" lang="zh-CN">

  每周规律，例如企业产品在工作日更忙，消费产品则在周末更忙。

  </div>

- <span lang="en">Marketing campaign spikes (10x traffic for hours)</span>

  <div class="list-translation" lang="zh-CN">

  营销活动带来的尖峰，流量连续数小时达到平时的 10 倍。

  </div>

- <span lang="en">Viral moments (100x traffic, unpredictable duration)</span>

  <div class="list-translation" lang="zh-CN">

  内容意外走红，流量猛增到平时的 100 倍，持续时间无法预料。

  </div>

<div class="bilingual-unit">

<div lang="en">

At this point, manually adding and removing servers is no longer viable. You need infrastructure that reacts automatically.

</div>

<div lang="zh-CN">

此时手动增减服务器已经不可行。基础设施需要能够自动响应负载变化。

</div>

</div>

<div class="bilingual-unit">

<div lang="en">

This stage focuses on **auto-scaling** (automatically adjusting capacity) and ensuring your application is truly **stateless** (servers can be added or removed freely without data loss or user impact).

</div>

<div lang="zh-CN">

这个阶段要解决两件事：**自动伸缩**，也就是自动调整容量；以及让应用真正**无状态**，使服务器能自由增减，既不丢数据，也不影响用户。

</div>

</div>

### Stateless Architecture｜无状态架构

<div class="bilingual-unit">

<div lang="en">

For auto-scaling to work, your application servers must be interchangeable. Any request can go to any server. Any server can be terminated without losing data. A new server can start handling requests immediately.

</div>

<div lang="zh-CN">

自动伸缩的前提是应用服务器可以互换。任一请求都能发给任一服务器。任一服务器被终止，都不会丢失数据。新服务器一就绪，就应当能处理请求。

</div>

</div>

[![伸缩组将会话与缓存放在 Redis，文件与媒体放在对象存储，主数据放在数据库。](./images/figure-12.png)](https://substackcdn.com/image/fetch/$s_!qFmb!,f_auto,q_auto:good,fl_progressive:steep/https%3A%2F%2Fsubstack-post-media.s3.amazonaws.com%2Fpublic%2Fimages%2Faac6241d-eb41-47f6-a9cb-9f1217887ac4_1415x473.png)

<div class="bilingual-unit">

<div lang="en">

When a new server joins the cluster, it typically:

</div>

<div lang="zh-CN">

新服务器加入集群时，通常会：

</div>

</div>

1. <span lang="en">Starts the application</span>

   <div class="list-translation" lang="zh-CN">

   启动应用。

   </div>

2. <span lang="en">Registers with the load balancer (or gets discovered)</span>

   <div class="list-translation" lang="zh-CN">

   向负载均衡器注册，或由服务发现机制找到它。

   </div>

3. <span lang="en">Connects to Redis, database, and other shared services</span>

   <div class="list-translation" lang="zh-CN">

   连接 Redis、数据库和其他共享服务。

   </div>

4. <span lang="en">Immediately starts handling requests</span>

   <div class="list-translation" lang="zh-CN">

   开始处理请求。

   </div>

<div class="bilingual-unit">

<div lang="en">

When a server is removed:

</div>

<div lang="zh-CN">

移除服务器时，过程如下：

</div>

</div>

1. <span lang="en">Load balancer stops sending new requests</span>

   <div class="list-translation" lang="zh-CN">

   负载均衡器停止向它发送新请求。

   </div>

2. <span lang="en">In-flight requests complete (graceful shutdown)</span>

   <div class="list-translation" lang="zh-CN">

   等待正在处理的请求完成，即优雅关闭。

   </div>

3. <span lang="en">Server terminates</span>

   <div class="list-translation" lang="zh-CN">

   终止服务器。

   </div>

<div class="bilingual-unit">

<div lang="en">

No data is lost, because nothing important is stored locally.

</div>

<div lang="zh-CN">

重要数据都没有保存在本地，因此不会丢失。

</div>

</div>

### Auto-Scaling Strategies｜自动伸缩策略

<div class="bilingual-unit">

<div lang="en">

Auto-scaling adjusts capacity based on metrics. The scaling system continuously monitors metrics and adds or removes servers based on thresholds.

</div>

<div lang="zh-CN">

自动伸缩系统会持续监控指标，根据阈值增加或移除服务器，从而调整容量。

</div>

</div>

<div class="bilingual-unit">

<div lang="en">

Most teams start with CPU-based scaling. It’s simple, works for most workloads, and is easy to reason about. Add queue-depth scaling for background job workers.

</div>

<div lang="zh-CN">

大多数团队从基于 CPU 使用率的伸缩开始。它简单，适用于多数负载，也容易理解。对执行后台任务的工作进程，可以再按队列深度进行伸缩。

</div>

</div>

#### Scaling Parameters｜伸缩参数

<div class="bilingual-unit">

<div lang="en">

When configuring auto-scaling, you’ll set these parameters:

</div>

<div lang="zh-CN">

配置自动伸缩时，需要设置以下参数：

</div>

</div>

```text
Minimum instances: 2       # Always running, even at zero traffic
Maximum instances: 20      # Cost ceiling and resource limit
Scale-up threshold: 70%    # CPU percentage to trigger scale-up
Scale-down threshold: 30%  # CPU percentage to trigger scale-down
Scale-up cooldown: 3 min   # Wait time after scaling up before next action
Scale-down cooldown: 10 min # Wait time after scaling down
Instance warmup: 2 min     # Time for new instance to become fully operational
```

<div class="bilingual-unit">

<div lang="en">

**Important considerations:**

</div>

<div lang="zh-CN">

**有几点值得注意：**

</div>

</div>

- <span lang="en">**Minimum instances**: Should be at least 2 for redundancy. If one fails, the other handles traffic while a replacement spins up.</span>

  <div class="list-translation" lang="zh-CN">

  **最少实例数**。为保证冗余，应至少保留两个实例。一个发生故障，另一个可以在替代实例启动期间接住流量。

  </div>

- <span lang="en">**Cooldown periods**: Prevent thrashing (rapidly scaling up and down). Scale-down cooldown is typically longer because removing capacity is riskier than adding it.</span>

  <div class="list-translation" lang="zh-CN">

  **冷却时间**。防止短时间内反复扩容、缩容。缩容通常设置更长的冷却时间，因为移除容量比增加容量风险更高。

  </div>

- <span lang="en">**Instance warmup**: New servers need time to start, load code, warm up caches, establish database connections. Don’t count them toward capacity until they’re ready.</span>

  <div class="list-translation" lang="zh-CN">

  **实例预热**。新服务器需要时间启动、加载代码、预热缓存、建立数据库连接。准备好之前，不要把它算入可用容量。

  </div>

- <span lang="en">**Asymmetric scaling**: Scale up aggressively (react quickly to load), scale down conservatively (don’t remove capacity too soon).</span>

  <div class="list-translation" lang="zh-CN">

  **采用不对称的伸缩策略**。扩容要快，及时应对负载；缩容要谨慎，以免过早移除容量。

  </div>

### JWT for Stateless Authentication｜用 JWT 做无状态身份验证

<div class="bilingual-unit">

<div lang="en">

At this scale, many teams move from session-based to token-based authentication using JWTs (JSON Web Tokens). With session-based auth, every request requires a session store lookup. With JWTs, authentication state is contained in the token itself.

</div>

<div lang="zh-CN">

到了这个规模，许多团队会把基于会话的身份验证改为基于令牌的验证，使用 JWT（JSON Web Token）。基于会话时，每次请求都要查询会话存储；使用 JWT 时，验证身份所需的状态包含在令牌本身中。

</div>

</div>

<div class="bilingual-unit">

<div lang="en">

A JWT has three parts:

</div>

<div lang="zh-CN">

JWT 由三部分组成：

</div>

</div>

```text
Header.Payload.Signature

eyJhbGciOiJIUzI1NiJ9.eyJ1c2VyX2lkIjoxMjM0NTZ9.signature_here
```

<div class="bilingual-unit">

<div lang="en">

The payload contains claims like user ID, roles, and expiration. The signature ensures the token wasn’t tampered with. Any server can verify the signature using a shared secret key without querying a database.

</div>

<div lang="zh-CN">

载荷中包含用户 ID、角色、过期时间等声明。签名用于确认令牌未被篡改。任何服务器都可以用共享密钥验证签名，无须查询数据库。

</div>

</div>

<div class="bilingual-unit">

<div lang="en">

**Trade-offs with JWTs:**

</div>

<div lang="zh-CN">

**JWT 的取舍如下：**

</div>

</div>

- <span lang="en">**Pro**: Truly stateless, no session store lookup for every request</span>

  <div class="list-translation" lang="zh-CN">

  **优点**：真正无状态，每次请求都省去一次会话查询。

  </div>

- <span lang="en">**Pro**: Works across services (microservices, mobile apps, third-party APIs)</span>

  <div class="list-translation" lang="zh-CN">

  **优点**：可以跨服务使用，包括微服务、移动应用和第三方 API。

  </div>

- <span lang="en">**Con**: Can’t invalidate individual tokens before expiry (user logs out, but token remains valid)</span>

  <div class="list-translation" lang="zh-CN">

  **缺点**：令牌过期前无法单独使其失效。用户即使退出登录，令牌仍然有效。

  </div>

- <span lang="en">**Con**: Token size adds to each request (500 bytes vs 32-byte session ID)</span>

  <div class="list-translation" lang="zh-CN">

  **缺点**：每次请求都多带一些数据，例如令牌要 500 字节，而会话 ID 只需 32 字节。

  </div>

<div class="bilingual-unit">

<div lang="en">

A common pattern is **short-lived access tokens** (for example, 15 minutes) plus **long-lived refresh tokens** (for example, 7 days). That limits how long a compromised or stale token can be used.

</div>

<div lang="zh-CN">

常见做法是搭配使用**短期访问令牌**（例如 15 分钟）和**长期刷新令牌**（例如 7 天），以限制泄露或已经过时的访问令牌还能使用多久。

</div>

</div>

<div class="bilingual-unit">

<div lang="en">

At this point, your application tier scales elastically. Traffic spikes and more servers spin up. Traffic drops and they spin down.

</div>

<div lang="zh-CN">

至此，应用层已经能弹性伸缩：流量猛增，就启动更多服务器；流量下降，就撤掉部分服务器。

</div>

</div>

<div class="bilingual-unit">

<div lang="en">

But a new ceiling is coming: the database can only handle so many writes, the monolith becomes harder to change safely, and some operations are too slow to run synchronously. That’s when you bring in the heavy machinery.

</div>

<div lang="zh-CN">

但新的上限正在逼近：数据库能承受的写入量有限，单体应用越来越难安全修改，还有些操作慢到不适合同步执行。这时才轮到更复杂的手段上场。

</div>

</div>

---

## Stage 6: Sharding + Microservices + Message Queues (500K-1M Users)｜第六阶段：分片、微服务与消息队列（50 万～100 万名用户）

<div class="bilingual-unit">

<div lang="en">

With 500K+ users, you’ll hit new ceilings that the previous optimizations can’t solve:

</div>

<div lang="zh-CN">

用户超过 50 万后，之前的优化手段已经无法突破一些新的上限：

</div>

</div>

- <span lang="en">Writes overwhelm a single primary database, even if reads are offloaded to replicas.</span>

  <div class="list-translation" lang="zh-CN">

  即使把读流量分给副本，单个主库也扛不住写入量。

  </div>

- <span lang="en">The monolith becomes painful to ship. A small change to notifications forces a full redeploy of the entire application.</span>

  <div class="list-translation" lang="zh-CN">

  单体应用越来越难发布。只是改一下通知功能，也要重新部署整个应用。

  </div>

- <span lang="en">Previously fast operations start taking seconds because too much work is happening synchronously in the request path.</span>

  <div class="list-translation" lang="zh-CN">

  原本很快的操作开始耗费好几秒，因为请求路径上同步执行的工作太多。

  </div>

- <span lang="en">Different parts of the product need different scaling profiles. Search and feeds may need 10x the capacity of profile pages.</span>

  <div class="list-translation" lang="zh-CN">

  产品的不同部分需要不同的扩展幅度。搜索和信息流所需的容量可能是个人资料页的 10 倍。

  </div>

<div class="bilingual-unit">

<div lang="en">

This is where the heavy machinery comes in: **database sharding**, **microservices**, and **asynchronous processing** (message queues).

</div>

<div lang="zh-CN">

这时才需要更重的工具：**数据库分片**、**微服务**和借助消息队列进行的**异步处理**。

</div>

</div>

### Database Sharding｜数据库分片

<div class="bilingual-unit">

<div lang="en">

Read replicas solved read scaling, but writes all still go to one primary database. At high volume, this primary becomes the bottleneck. You’re limited by what one machine can handle in terms of:

</div>

<div lang="zh-CN">

只读副本解决了读取扩展的问题，但所有写入仍然要经过一个主库。数据量上来后，主库就成了瓶颈。以下几项都受单台机器能力的限制：

</div>

</div>

- <span lang="en">Write throughput (inserts, updates, deletes)</span>

  <div class="list-translation" lang="zh-CN">

  写入吞吐量，包括插入、更新和删除。

  </div>

- <span lang="en">Storage capacity (even big disks have limits)</span>

  <div class="list-translation" lang="zh-CN">

  存储容量，再大的磁盘也有上限。

  </div>

- <span lang="en">Connection count (even with pooling)</span>

  <div class="list-translation" lang="zh-CN">

  连接数，用了连接池也不例外。

  </div>

<div class="bilingual-unit">

<div lang="en">

Sharding splits your data across multiple databases based on a **shard key**. Each shard holds a subset of the data and handles both reads and writes for that subset.

</div>

<div lang="zh-CN">

分片依据**分片键**，将数据分散到多个数据库。每个分片只存放其中一部分数据，并负责这部分数据的读写。

</div>

</div>

[![分片路由器将 A～H、I～P、Q～Z 三组用户分别路由到三个分片。](./images/figure-13.png)](https://substackcdn.com/image/fetch/$s_!qmYA!,f_auto,q_auto:good,fl_progressive:steep/https%3A%2F%2Fsubstack-post-media.s3.amazonaws.com%2Fpublic%2Fimages%2F325c5f29-9c73-402a-8520-6ae9b1f49d27_1542x1302.png)

#### Sharding Strategies｜分片策略

<div class="bilingual-unit">

<div lang="en">

[![Hash, range, directory, and geographic sharding compared, including the hash expression.](./images/figure-14.png)](https://substackcdn.com/image/fetch/$s_!hkKK!,f_auto,q_auto:good,fl_progressive:steep/https%3A%2F%2Fsubstack-post-media.s3.amazonaws.com%2Fpublic%2Fimages%2F8e8d7a78-50d8-4211-9be6-c36adb77a042_713x328.png)

</div>

<div lang="zh-CN">

| 策略 | 工作方式 | 优点 | 缺点 |
| --- | --- | --- | --- |
| 哈希分片 | `hash(user_id) % num_shards` | 数据在各分片间分布均匀 | 添加分片需要迁移数据，所有数据重新计算哈希 |
| 范围分片 | 1 至 100 万号用户在分片 1，100 万至 200 万号在分片 2 | 实现简单，分片内部可做范围查询 | 某些区间更活跃时负载不均 |
| 目录分片 | 通过查找表将每个键映射到一个分片 | 最灵活，可单独迁移某个键 | 查找表可能成为瓶颈，并增加延迟 |
| 地理分片 | 美国用户在分片 1，欧盟用户在分片 2 | 延迟低，便于满足数据驻留要求 | 分布可能不均，用户跨区域迁移时处理复杂 |

</div>

</div>

<blockquote>

<div class="bilingual-unit">

<div lang="en">

**Consistent hashing** is a popular improvement over simple hash-based sharding. Instead of `hash(key) % num_shards`, you place keys on a ring. When you add a new shard, only keys adjacent to its position move, not all keys. This means adding a fourth shard moves ~25% of data instead of ~75%.

</div>

<div lang="zh-CN">

**一致性哈希**是对简单哈希分片的一种常见改进。与直接按 `hash(key) % num_shards` 分片相比，一致性哈希将键放在环上。新增分片时，只移动与该位置相邻的键。例如，加入第四个分片时，需要迁移的数据约为 25%，而简单哈希分片约为 75%。

</div>

</div>

</blockquote>

#### When to Shard｜什么时候该分片

<div class="bilingual-unit">

<div lang="en">

Sharding is a **one-way door**. Once you shard:

</div>

<div lang="zh-CN">

分片是个**难以逆转的决定**。一旦分片：

</div>

</div>

- <span lang="en">Cross-shard queries become expensive or impossible (joining data across shards)</span>

  <div class="list-translation" lang="zh-CN">

  跨分片查询（例如联接不同分片上的数据）成本很高，甚至无法执行。

  </div>

- <span lang="en">Transactions spanning shards are complex (two-phase commit or give up on atomicity)</span>

  <div class="list-translation" lang="zh-CN">

  跨分片事务变得复杂，需要两阶段提交，或者放弃原子性。

  </div>

- <span lang="en">Schema changes must be applied to all shards</span>

  <div class="list-translation" lang="zh-CN">

  每次数据库模式变更都要应用到所有分片。

  </div>

- <span lang="en">Operations (backups, migrations) multiply by shard count</span>

  <div class="list-translation" lang="zh-CN">

  备份、迁移等运维工作量会随分片数量成倍增加。

  </div>

- <span lang="en">Application code becomes more complex (shard routing logic)</span>

  <div class="list-translation" lang="zh-CN">

  应用代码要处理分片路由，变得更加复杂。

  </div>

<div class="bilingual-unit">

<div lang="en">

Before sharding, exhaust these options:

</div>

<div lang="zh-CN">

分片之前，应当先试尽以下办法：

</div>

</div>

1. <span lang="en">**Optimize queries**: Add missing indexes, rewrite slow queries, denormalize where helpful</span>

   <div class="list-translation" lang="zh-CN">

   **优化查询**。补齐缺失的索引，重写慢查询，在确有收益时做反规范化。

   </div>

2. <span lang="en">**Vertical scaling**: Upgrade to a bigger database server (more CPU, RAM, faster SSDs)</span>

   <div class="list-translation" lang="zh-CN">

   **垂直扩展**。升级数据库服务器，增加 CPU 和内存，换更快的 SSD。

   </div>

3. <span lang="en">**Read replicas**: If read-heavy, add replicas to handle reads</span>

   <div class="list-translation" lang="zh-CN">

   **只读副本**。读多写少时，增加副本分担读流量。

   </div>

4. <span lang="en">**Caching**: Reduce load on database by caching frequently accessed data</span>

   <div class="list-translation" lang="zh-CN">

   **缓存**。缓存频繁访问的数据，减轻数据库负载。

   </div>

5. <span lang="en">**Archival**: Move old data to cold storage (separate database, object storage)</span>

   <div class="list-translation" lang="zh-CN">

   **归档**。把旧数据迁移到冷存储，例如单独的数据库或对象存储。

   </div>

6. <span lang="en">**Connection pooling**: Reduce connection overhead</span>

   <div class="list-translation" lang="zh-CN">

   **连接池**。减少连接管理的开销。

   </div>

<div class="bilingual-unit">

<div lang="en">

Only shard when you’re truly write-bound and a single node physically cannot handle your throughput, or when your dataset exceeds what fits on one machine.

</div>

<div lang="zh-CN">

只有在确认瓶颈是写入、单节点确实无法承担所需吞吐量，或者数据集大到单机装不下时，才应分片。

</div>

</div>

### Microservices｜微服务

<div class="bilingual-unit">

<div lang="en">

As the product and team grow, a monolith becomes harder to evolve safely. Common signals you might benefit from microservices:

</div>

<div lang="zh-CN">

产品和团队不断成长时，想稳妥地修改单体应用会越来越难。下面这些现象意味着微服务可能帮得上忙：

</div>

</div>

- <span lang="en">A change to one area (like notifications) requires redeploying the entire app.</span>

  <div class="list-translation" lang="zh-CN">

  改动一个局部功能（例如通知），就得重新部署整个应用。

  </div>

- <span lang="en">Teams can’t ship independently without coordinating every release.</span>

  <div class="list-translation" lang="zh-CN">

  团队无法独立交付，每次发布都要相互协调。

  </div>

- <span lang="en">Different parts of the app have different scaling needs (search needs 10 servers, profile viewing needs 2)</span>

  <div class="list-translation" lang="zh-CN">

  应用不同部分的容量需求不同，例如搜索要 10 台服务器，查看个人资料只需 2 台。

  </div>

- <span lang="en">Engineers frequently conflict in the same codebase.</span>

  <div class="list-translation" lang="zh-CN">

  工程师在同一个代码库中频繁遇到改动冲突。

  </div>

- <span lang="en">A bug in one subsystem takes down the whole application.</span>

  <div class="list-translation" lang="zh-CN">

  某个子系统里的缺陷会拖垮整个应用。

  </div>

<div class="bilingual-unit">

<div lang="en">

Microservices split the application into independent services that communicate over the network.

</div>

<div lang="zh-CN">

微服务将应用拆成独立的服务，通过网络通信。

</div>

</div>

[![API 网关把客户端请求路由到用户、订单、通知、搜索和支付服务，各服务使用各自的数据库、队列或搜索引擎。](./images/figure-15.png)](https://substackcdn.com/image/fetch/$s_!0Bo5!,f_auto,q_auto:good,fl_progressive:steep/https%3A%2F%2Fsubstack-post-media.s3.amazonaws.com%2Fpublic%2Fimages%2F77207148-e49e-448c-af06-a1f888a201ef_2346x1056.png)

<div class="bilingual-unit">

<div lang="en">

Each service:

</div>

<div lang="zh-CN">

每个服务都具备以下特征：

</div>

</div>

- <span lang="en">**Owns its data** (a database only it writes to directly)</span>

  <div class="list-translation" lang="zh-CN">

  **拥有自己的数据**。它的数据库只允许该服务直接写入。

  </div>

- <span lang="en">**Deploys independently** (ship notifications without touching checkout)</span>

  <div class="list-translation" lang="zh-CN">

  **独立部署**。发布通知功能时不用改动结账服务。

  </div>

- <span lang="en">**Scales independently** (search can scale separately from profiles)</span>

  <div class="list-translation" lang="zh-CN">

  **独立扩展**。可以单独为搜索扩容，不必一起扩展个人资料服务。

  </div>

- <span lang="en">**Uses fit-for-purpose tech** (search might use Elasticsearch, payments might need Postgres with strong consistency)</span>

  <div class="list-translation" lang="zh-CN">

  **按需求选择技术**。搜索可以用 Elasticsearch；支付可能需要具有强一致性的 Postgres。

  </div>

- <span lang="en">**Exposes a clear API contract** (other services integrate via stable endpoints)</span>

  <div class="list-translation" lang="zh-CN">

  **提供明确的 API 契约**。其他服务通过稳定的端点接入。

  </div>

<div class="bilingual-unit">

<div lang="en">

The trade-off is a big jump in operational complexity. The safest approach is to start with **one extraction**: pick the service with the cleanest boundaries and the clearest independent scaling needs. Avoid splitting into dozens of services upfront.

</div>

<div lang="zh-CN">

代价是运维复杂度大幅上升。最稳妥的是**先拆出一个服务**：选边界最清楚、也最需要独立扩展的那一个。不要一开始就拆成几十个服务。

</div>

</div>

### Message Queues and Async Processing｜消息队列与异步处理

<div class="bilingual-unit">

<div lang="en">

Not everything needs to happen synchronously in the request path. When a user places an order, some steps must complete immediately, while others can happen in the background.

</div>

<div lang="zh-CN">

并非所有工作都要在请求路径上同步完成。以用户下单为例，有些步骤必须当场完成，另一些则可以交给后台。

</div>

</div>

<div class="bilingual-unit">

<div lang="en">

**Must be synchronous:**

</div>

<div lang="zh-CN">

**必须同步完成：**

</div>

</div>

- <span lang="en">Validate payment method</span>

  <div class="list-translation" lang="zh-CN">

  验证支付方式。

  </div>

- <span lang="en">Check inventory</span>

  <div class="list-translation" lang="zh-CN">

  检查库存。

  </div>

- <span lang="en">Create order record</span>

  <div class="list-translation" lang="zh-CN">

  创建订单记录。

  </div>

- <span lang="en">Return order confirmation</span>

  <div class="list-translation" lang="zh-CN">

  返回订单确认结果。

  </div>

<div class="bilingual-unit">

<div lang="en">

**Can be asynchronous:**

</div>

<div lang="zh-CN">

**可以异步完成：**

</div>

</div>

- <span lang="en">Send confirmation email</span>

  <div class="list-translation" lang="zh-CN">

  发送确认邮件。

  </div>

- <span lang="en">Update analytics dashboard</span>

  <div class="list-translation" lang="zh-CN">

  更新分析看板。

  </div>

- <span lang="en">Notify warehouse for fulfillment</span>

  <div class="list-translation" lang="zh-CN">

  通知仓库履行订单。

  </div>

- <span lang="en">Update recommendation engine</span>

  <div class="list-translation" lang="zh-CN">

  更新推荐引擎。

  </div>

- <span lang="en">Sync to accounting system</span>

  <div class="list-translation" lang="zh-CN">

  同步到财务系统。

  </div>

<div class="bilingual-unit">

<div lang="en">

Message queues like **Kafka**, **RabbitMQ**, or **SQS** decouple producers from consumers. The order service publishes an event like OrderPlaced, and downstream systems consume it independently.

</div>

<div lang="zh-CN">

**Kafka**、**RabbitMQ**、**SQS** 等消息队列可以把生产者与消费者解耦。订单服务发布一个事件，例如 `OrderPlaced`，各个下游系统可以独立消费它。

</div>

</div>

[![订单和用户服务向消息队列发布事件，邮件、分析、仓储和推荐服务分别消费。](./images/figure-16.png)](https://substackcdn.com/image/fetch/$s_!LUmw!,f_auto,q_auto:good,fl_progressive:steep/https%3A%2F%2Fsubstack-post-media.s3.amazonaws.com%2Fpublic%2Fimages%2F57410267-7412-4510-a448-8ba8ad0c5d5f_1087x600.png)

<div class="bilingual-unit">

<div lang="en">

**Benefits of async processing:**

</div>

<div lang="zh-CN">

**异步处理带来的好处包括：**

</div>

</div>

- <span lang="en">**Resilience**: If email service is down, messages queue up. Order still completes. Email sends when service recovers.</span>

  <div class="list-translation" lang="zh-CN">

  **韧性**。即使邮件服务宕机，消息也会排队，订单仍可完成。服务恢复后再把邮件发出去。

  </div>

- <span lang="en">**Scalability**: Consumers scale independently based on queue depth. Holiday rush? Add more warehouse notification processors without touching the orders service.</span>

  <div class="list-translation" lang="zh-CN">

  **可扩展性**。消费者可以根据队列深度独立扩展。遇到节假日高峰，只要增加处理仓库通知的工作进程，无须改动订单服务。

  </div>

- <span lang="en">**Decoupling**: The order service doesn’t need to know who consumes the event. You can add a new consumer (fraud detection, CRM sync) without changing the producer.</span>

  <div class="list-translation" lang="zh-CN">

  **解耦**。订单服务不必知道谁在消费事件。可以接入新的消费者，如欺诈检测或 CRM 同步服务，不必修改生产者。

  </div>

- <span lang="en">**Smoothing bursts**: Queues absorb spikes and let downstream systems process at a sustainable rate instead of getting overloaded.</span>

  <div class="list-translation" lang="zh-CN">

  **平抑流量尖峰**。队列吸收突发流量，让下游系统以能持续承受的速度处理工作，避免过载。

  </div>

- <span lang="en">**Retry handling**: Failed messages can be retried automatically. Dead letter queues capture messages that fail repeatedly for investigation.</span>

  <div class="list-translation" lang="zh-CN">

  **处理重试**。失败的消息可以自动重试；反复失败的消息进入死信队列，留待排查。

  </div>

<div class="bilingual-unit">

<div lang="en">

A common real-world pattern is “do the write now, do the heavy work later.”

</div>

<div lang="zh-CN">

现实中经常采用的模式是：“先完成写入，耗时的工作留到后面。”

</div>

</div>

<div class="bilingual-unit">

<div lang="en">

For example, in social apps, creating a post is usually a fast write and an immediate success response. Expensive work like fan-out, indexing, notifications, and feed updates happens asynchronously, which is why you sometimes see small delays in like counts or feed propagation.

</div>

<div lang="zh-CN">

比如社交应用创建帖子时，通常只做一次快速写入，就立即返回成功响应。扇出分发、建立索引、发送通知、更新信息流等开销大的工作随后异步执行。因此，点赞数更新、帖子出现在其他人的信息流中，有时都会稍有延迟。

</div>

</div>

<div class="bilingual-unit">

<div lang="en">

At this point, your architecture can handle massive scale within a single region. But your users aren’t all in one place, and neither should your infrastructure be.

</div>

<div lang="zh-CN">

到这里，架构已经能在单个区域承载很大的规模。但用户不会全都集中在一个地方，基础设施也不该如此。

</div>

</div>

<div class="bilingual-unit">

<div lang="en">

Once you have users across continents, latency becomes noticeable, and a single datacenter becomes a single point of failure for your entire global user base.

</div>

<div lang="zh-CN">

一旦用户遍布多个大洲，网络延迟就会变得明显，而唯一的数据中心也会成为影响全球所有用户的单点故障源。

</div>

</div>

---

## Stage 7: Multi-Region + Advanced Patterns (1M-10M+ Users)｜第七阶段：多区域部署与进阶架构模式（100 万～1,000 万及以上用户）

<div class="bilingual-unit">

<div lang="en">

With millions of users worldwide, new challenges emerge:

</div>

<div lang="zh-CN">

在全球拥有数百万用户时，新的挑战接踵而来：

</div>

</div>

- <span lang="en">Users in Australia experience 300ms latency hitting US servers</span>

  <div class="list-translation" lang="zh-CN">

  澳大利亚用户访问美国服务器会遇到 300 毫秒的延迟。

  </div>

- <span lang="en">A datacenter outage (fire, network partition, cloud provider issue) takes down your entire service</span>

  <div class="list-translation" lang="zh-CN">

  数据中心一旦因火灾、网络分区或云服务商故障而停摆，整个服务就会中断。

  </div>

- <span lang="en">Your database schema can’t efficiently serve both write-heavy real-time updates and read-heavy analytics dashboards</span>

  <div class="list-translation" lang="zh-CN">

  同一套数据库模式难以兼顾写入密集的实时更新和读取密集的分析看板。

  </div>

- <span lang="en">Different regions have different data residency requirements (GDPR in EU, data localization laws)</span>

  <div class="list-translation" lang="zh-CN">

  不同地区的数据驻留要求不同，例如欧盟的 GDPR 和各地的数据本地化法规。

  </div>

<div class="bilingual-unit">

<div lang="en">

This stage covers **multi-region deployment**, **advanced caching**, and **specialized patterns** like CQRS.

</div>

<div lang="zh-CN">

这个阶段会讨论**多区域部署**、**进阶缓存策略**，以及 CQRS 等**专用架构模式**。

</div>

</div>

### Multi-Region Architecture｜多区域架构

<div class="bilingual-unit">

<div lang="en">

Deploying to multiple geographic regions achieves two main goals:

</div>

<div lang="zh-CN">

在多个地理区域部署主要有两个目标：

</div>

</div>

1. <span lang="en">**Lower latency**: Users connect to nearby servers. Tokyo users hit Tokyo servers (20ms) instead of US servers (200ms).</span>

   <div class="list-translation" lang="zh-CN">

   **降低延迟**。用户连接附近的服务器。例如东京用户访问东京服务器只要 20 毫秒，访问美国服务器则要 200 毫秒。

   </div>

2. <span lang="en">**Disaster recovery**: If one region fails, others continue serving traffic. True high availability.</span>

   <div class="list-translation" lang="zh-CN">

   **灾难恢复**。一个区域出现故障时，其他区域仍能接收流量，实现真正的高可用。

   </div>

[![全球 DNS 将用户路由到三个区域；美国东部主库将数据异步复制到亚太和欧洲西部的副本。](./images/figure-17.png)](https://substackcdn.com/image/fetch/$s_!96qq!,f_auto,q_auto:good,fl_progressive:steep/https%3A%2F%2Fsubstack-post-media.s3.amazonaws.com%2Fpublic%2Fimages%2F1a69a915-b8e6-455c-ba12-c65b75dc7dba_2632x1016.png)

<div class="bilingual-unit">

<div lang="en">

There are two main approaches:

</div>

<div lang="zh-CN">

主要有两种做法。

</div>

</div>

#### Active-Passive (Primary-Secondary)｜主备模式（Active-Passive）

<div class="bilingual-unit">

<div lang="en">

One region (primary) handles all writes. Other regions serve reads and can take over if the primary fails.

</div>

<div lang="zh-CN">

一个区域作为主区域，处理所有写入。其他区域提供读取服务，并可在主区域故障时接管。

</div>

</div>

<div class="bilingual-unit">

<div lang="en">

**Pros:**

</div>

<div lang="zh-CN">

**优点：**

</div>

</div>

- <span lang="en">Simpler to implement</span>

  <div class="list-translation" lang="zh-CN">

  实现较简单。

  </div>

- <span lang="en">No write conflict resolution needed</span>

  <div class="list-translation" lang="zh-CN">

  不需要解决写入冲突。

  </div>

- <span lang="en">Strong consistency for writes</span>

  <div class="list-translation" lang="zh-CN">

  写入具有强一致性。

  </div>

<div class="bilingual-unit">

<div lang="en">

**Cons:**

</div>

<div lang="zh-CN">

**缺点：**

</div>

</div>

- <span lang="en">Higher write latency for users far from primary</span>

  <div class="list-translation" lang="zh-CN">

  离主区域较远的用户写入延迟更高。

  </div>

- <span lang="en">Failover isn’t instantaneous (DNS propagation, replica promotion)</span>

  <div class="list-translation" lang="zh-CN">

  故障转移无法瞬间完成，DNS 变更传播、副本提升为主库都需要时间。

  </div>

- <span lang="en">Primary region is still a single point of failure</span>

  <div class="list-translation" lang="zh-CN">

  主区域仍是单点故障源。

  </div>

#### Active-Active｜多活模式（Active-Active）

<div class="bilingual-unit">

<div lang="en">

All regions handle both reads and writes. This requires solving the hard problem: what happens when users in US and EU update the same record simultaneously?

</div>

<div lang="zh-CN">

所有区域都能读写。这样就必须解决一个难题：美国用户和欧洲用户同时修改同一条记录，会发生什么？

</div>

</div>

<div class="bilingual-unit">

<div lang="en">

**Pros:**

</div>

<div lang="zh-CN">

**优点：**

</div>

</div>

- <span lang="en">Lowest possible latency for all operations</span>

  <div class="list-translation" lang="zh-CN">

  所有操作都能以尽可能低的延迟进行。

  </div>

- <span lang="en">True high availability, any region failure is seamless</span>

  <div class="list-translation" lang="zh-CN">

  可实现真正的高可用，任一区域故障都能无缝切换。

  </div>

- <span lang="en">No single point of failure</span>

  <div class="list-translation" lang="zh-CN">

  没有单点故障源。

  </div>

<div class="bilingual-unit">

<div lang="en">

**Cons:**

</div>

<div lang="zh-CN">

**缺点：**

</div>

</div>

- <span lang="en">Conflict resolution is complex (and can cause data issues if done wrong)</span>

  <div class="list-translation" lang="zh-CN">

  解决冲突很复杂，处理不当会引发数据问题。

  </div>

- <span lang="en">Eventually consistent, not suitable for all data types</span>

  <div class="list-translation" lang="zh-CN">

  采用最终一致性，不适用于所有类型的数据。

  </div>

- <span lang="en">More complex to reason about and debug</span>

  <div class="list-translation" lang="zh-CN">

  更难理解、推断系统行为，也更难调试。

  </div>

<div class="bilingual-unit">

<div lang="en">

Most companies start with active-passive. Active-active requires solving distributed consensus problems and accepting eventual consistency.

</div>

<div lang="zh-CN">

大多数公司先采用主备模式。采用多活架构，既要解决分布式共识问题，也要能接受最终一致性。

</div>

</div>

### CAP Theorem at Global Scale｜全球规模下的 CAP 定理

<div class="bilingual-unit">

<div lang="en">

The CAP theorem becomes very real at global scale. It states that a distributed system can only provide two of three guarantees:

</div>

<div lang="zh-CN">

在全球规模下，CAP 定理会变成切实的工程约束。它指出，一个分布式系统无法同时提供以下三项保证：

</div>

</div>

- <span lang="en">**Consistency**: Every read receives the most recent write</span>

  <div class="list-translation" lang="zh-CN">

  **一致性（Consistency）**。每次读取都能得到最近一次写入的值。

  </div>

- <span lang="en">**Availability**: Every request receives a response (not an error)</span>

  <div class="list-translation" lang="zh-CN">

  **可用性（Availability）**。每个请求都能得到正常响应，而不是错误。

  </div>

- <span lang="en">**Partition Tolerance**: System continues despite network partitions</span>

  <div class="list-translation" lang="zh-CN">

  **分区容错性（Partition Tolerance）**。出现网络分区时系统仍能继续运行。

  </div>

<div class="bilingual-unit">

<div lang="en">

Since network partitions between regions are inevitable (undersea cables get cut, cloud providers have outages), you’re really choosing between consistency and availability during a partition.

</div>

<div lang="zh-CN">

区域间的网络分区不可避免，例如海底光缆被切断，或云服务商出现故障。因此真正要做的选择是：发生分区期间，保一致性还是保可用性？

</div>

</div>

<div class="bilingual-unit">

<div lang="en">

Most global systems choose **eventual consistency** for most operations:

</div>

<div lang="zh-CN">

对多数操作，大多数全球系统选择**最终一致性**：

</div>

</div>

- <span lang="en">A user’s post might take 1-2 seconds to appear for followers in other regions</span>

  <div class="list-translation" lang="zh-CN">

  用户发出的帖子，可能要等 1～2 秒才出现在其他区域关注者的信息流中。

  </div>

- <span lang="en">A product rating might show slightly different averages in different regions briefly</span>

  <div class="list-translation" lang="zh-CN">

  在短时间内，某件商品的平均评分在不同区域可能略有差异。

  </div>

- <span lang="en">User profile updates might take a moment to propagate</span>

  <div class="list-translation" lang="zh-CN">

  用户个人资料的更新可能需要片刻才能传播出去。

  </div>

<div class="bilingual-unit">

<div lang="en">

Only operations where inconsistency causes real problems (payments, inventory decrements, financial transactions) require strong consistency, and those might route to a primary region.

</div>

<div lang="zh-CN">

只有在数据不一致会引发实际问题的地方，例如支付、扣减库存、金融交易，才需要强一致性。这些操作可以路由到主区域。

</div>

</div>

### CQRS Pattern｜CQRS 模式

<div class="bilingual-unit">

<div lang="en">

As systems grow, read and write patterns diverge significantly:

</div>

<div lang="zh-CN">

随着系统增长，读写两条路径的需求会显著分化：

</div>

</div>

- <span lang="en">Writes need transactions, validation, normalized data, audit logs</span>

  <div class="list-translation" lang="zh-CN">

  写入需要事务、数据验证、规范化数据和审计日志。

  </div>

- <span lang="en">Reads need denormalized data, fast aggregations, full-text search</span>

  <div class="list-translation" lang="zh-CN">

  读取需要反规范化的数据、快速聚合和全文搜索。

  </div>

- <span lang="en">Write volume might be 1/100th of read volume</span>

  <div class="list-translation" lang="zh-CN">

  写入量可能只有读取量的百分之一。

  </div>

<div class="bilingual-unit">

<div lang="en">

**CQRS (Command Query Responsibility Segregation)** separates these concerns entirely.

</div>

<div lang="zh-CN">

**CQRS**（命令查询职责分离）将这两类职责彻底分开。

</div>

</div>

[![CQRS 将写入端的验证与规范化数据库同查询端的反规范化数据库分开，投影服务消费事件并更新读库。](./images/figure-18.png)](https://substackcdn.com/image/fetch/$s_!1L23!,f_auto,q_auto:good,fl_progressive:steep/https%3A%2F%2Fsubstack-post-media.s3.amazonaws.com%2Fpublic%2Fimages%2F7ebf5186-dcd2-43f8-ae84-4b0dd89cc97e_990x822.png)

<div class="bilingual-unit">

<div lang="en">

The write side uses a normalized schema optimized for data integrity and transactional guarantees. The read side uses denormalized views optimized for query performance. Events synchronize the two.

</div>

<div lang="zh-CN">

写入端采用规范化的数据库模式，针对数据完整性和事务保证进行优化；读取端使用反规范化的视图，针对查询性能优化。两端通过事件保持同步。

</div>

</div>

<div class="bilingual-unit">

<div lang="en">

Real-world example: Twitter’s timeline architecture.

</div>

<div lang="zh-CN">

现实中的例子是 Twitter 的时间线架构。

</div>

</div>

- <span lang="en">**Write path**: When you tweet, it’s written to a normalized tweets table with proper indexing, constraints, and transactions.</span>

  <div class="list-translation" lang="zh-CN">

  **写入路径**。发推文时，内容写入一张规范化的推文表，有相应的索引、约束和事务。

  </div>

- <span lang="en">**Event**: A “tweet created” event fires.</span>

  <div class="list-translation" lang="zh-CN">

  **事件**。系统触发一条“推文已创建”事件。

  </div>

- <span lang="en">**Projection**: A fan-out service reads the event and adds the tweet to each follower’s timeline (a denormalized, per-user data structure optimized for “show me my feed” queries).</span>

  <div class="list-translation" lang="zh-CN">

  **投影**。扇出服务读取事件，把这条推文加入每个关注者的时间线。这是一种按用户组织的反规范化数据结构，专门优化了“给我看我的信息流”这类查询。

  </div>

- <span lang="en">**Read path**: When you open Twitter, you read from your pre-computed timeline, not a complex query joining tweets, follows, and users.</span>

  <div class="list-translation" lang="zh-CN">

  **读取路径**。打开 Twitter 时，你读取的是预先计算好的个人时间线，无须执行一条联接推文、关注关系和用户数据的复杂查询。

  </div>

<div class="bilingual-unit">

<div lang="en">

CQRS adds complexity but enables:

</div>

<div lang="zh-CN">

CQRS 增加了复杂度，但也让以下做法成为可能：

</div>

</div>

- <span lang="en">Independent scaling of read and write paths</span>

  <div class="list-translation" lang="zh-CN">

  读写路径分别扩展。

  </div>

- <span lang="en">Optimized schemas for each access pattern</span>

  <div class="list-translation" lang="zh-CN">

  针对每类访问模式单独优化数据结构。

  </div>

- <span lang="en">Different technology choices (PostgreSQL for writes, Elasticsearch for reads)</span>

  <div class="list-translation" lang="zh-CN">

  分别选择合适的技术，例如写入用 PostgreSQL，读取用 Elasticsearch。

  </div>

- <span lang="en">Better performance for both operations</span>

  <div class="list-translation" lang="zh-CN">

  两类操作都能获得更好的性能。

  </div>

### Advanced Caching Patterns｜进阶缓存策略

<div class="bilingual-unit">

<div lang="en">

At global scale, caching becomes more sophisticated:

</div>

<div lang="zh-CN">

在全球规模下，缓存也会用得更精细。

</div>

</div>

#### Multi-Tier Caching｜多级缓存

[![逐级未命中时，请求从本地内存依次转向 Redis 集群、CDN 边缘节点，最后到源站数据库。](./images/figure-19.png)](https://substackcdn.com/image/fetch/$s_!NmDL!,f_auto,q_auto:good,fl_progressive:steep/https%3A%2F%2Fsubstack-post-media.s3.amazonaws.com%2Fpublic%2Fimages%2Ffa52d751-9fb2-4ec5-8329-d7e60e0f1273_2638x258.png)

<div class="bilingual-unit">

<div lang="en">

[![Latency, size, and use cases for three cache tiers and the origin database.](./images/figure-20.png)](https://substackcdn.com/image/fetch/$s_!I6Fh!,f_auto,q_auto:good,fl_progressive:steep/https%3A%2F%2Fsubstack-post-media.s3.amazonaws.com%2Fpublic%2Fimages%2Fa3bb11c6-5f8b-4deb-9a91-2151737002d4_707x241.png)

</div>

<div lang="zh-CN">

| 层级 | 类型 | 延迟 | 容量 | 使用场景 |
| --- | --- | --- | --- | --- |
| L1 | 应用内存 | 小于 0.1 毫秒 | 小，GB 级 | 热点数据、请求范围内的数据 |
| L2 | 分布式缓存（Redis） | 0.5～2 毫秒 | 中等，数十至数百 GB | 共享数据、会话 |
| L3 | CDN 边缘 | 10～50 毫秒 | 大，TB 级 | 静态内容、API 响应 |
| 源站 | 数据库 | 10～100 毫秒 | 非常大 | 权威数据 |

</div>

</div>

#### Cache Warming｜缓存预热

<div class="bilingual-unit">

<div lang="en">

When a new cache server starts (or cache expires after maintenance), the first requests face cache misses, causing latency spikes and origin load. Cache warming pre-populates caches before traffic arrives:

</div>

<div lang="zh-CN">

新的缓存服务器刚启动，或维护之后缓存已过期时，最先到达的请求会连续遇到缓存未命中，导致延迟飙升、源站负载增加。缓存预热则在流量到来之前填入数据：

</div>

</div>

- <span lang="en">**On deployment**: Load popular items into cache during startup, before receiving traffic</span>

  <div class="list-translation" lang="zh-CN">

  **部署时**。在启动过程中、接收流量之前，把热门数据放入缓存。

  </div>

- <span lang="en">**Before campaigns**: Before a marketing push, warm caches with products/pages likely to be accessed</span>

  <div class="list-translation" lang="zh-CN">

  **活动前**。营销活动开始前，把预计会被访问的商品或页面提前放入缓存。

  </div>

- <span lang="en">**Cache replication**: When adding a new cache node, copy state from existing nodes</span>

  <div class="list-translation" lang="zh-CN">

  **缓存复制**。添加新的缓存节点时，从已有节点复制状态。

  </div>

<blockquote>

<div class="bilingual-unit">

<div lang="en">

Netflix pre-warms edge caches with popular content before peak hours. When evening viewing starts, the most-watched shows are already cached at edge locations.

</div>

<div lang="zh-CN">

Netflix 会在高峰时段到来之前，把热门内容预先放入边缘缓存。晚间观众打开电视时，最受欢迎的节目已经缓存在边缘节点。

</div>

</div>

</blockquote>

#### Write-Behind (Write-Back) Caching｜异步回写缓存（Write-Behind / Write-Back）

<div class="bilingual-unit">

<div lang="en">

For write-heavy workloads, write to cache first and asynchronously persist to database:

</div>

<div lang="zh-CN">

对写入密集的负载，可以先写缓存，再异步持久化到数据库：

</div>

</div>

1. <span lang="en">Write goes to cache (immediate return to user)</span>

   <div class="list-translation" lang="zh-CN">

   写入先到缓存，用户立即得到响应。

   </div>

2. <span lang="en">Cache acknowledges write</span>

   <div class="list-translation" lang="zh-CN">

   缓存确认写入。

   </div>

3. <span lang="en">Background process flushes writes to database periodically</span>

   <div class="list-translation" lang="zh-CN">

   后台进程定期将写入刷新到数据库。

   </div>

<div class="bilingual-unit">

<div lang="en">

This reduces write latency dramatically but introduces risk: if the cache fails before flushing, writes are lost. Use only when:

</div>

<div lang="zh-CN">

这会显著降低写入延迟，但也带来风险：缓存若在刷新前发生故障，这些写入就会丢失。只在以下条件下使用：

</div>

</div>

- <span lang="en">Some data loss is acceptable (analytics counters, view counts)</span>

  <div class="list-translation" lang="zh-CN">

  能接受一定程度的数据丢失，如分析计数器或浏览次数。

  </div>

- <span lang="en">Cache is highly available (Redis with replication and persistence)</span>

  <div class="list-translation" lang="zh-CN">

  缓存具备高可用性，例如启用复制和持久化的 Redis。

  </div>

- <span lang="en">Durability can be sacrificed for performance</span>

  <div class="list-translation" lang="zh-CN">

  可以为了性能牺牲一部分持久性保证。

  </div>

<div class="bilingual-unit">

<div lang="en">

You’ve now built a globally distributed system that handles millions of users with low latency worldwide. But the journey doesn’t end here. At truly massive scale, even the best off-the-shelf solutions start showing their limits.

</div>

<div lang="zh-CN">

至此，你已搭建起一个全球分布式系统，能以较低延迟服务世界各地的数百万用户。但这条路还没到头。规模再往上，即使最好的现成方案也会逐渐显出局限。

</div>

</div>

---

## Beyond 10 Million Users｜超过一千万用户之后

<div class="bilingual-unit">

<div lang="en">

At 10 million users and beyond, you enter territory where off-the-shelf solutions don’t always work. Companies at this scale often build custom infrastructure tailored to their specific access patterns. The problems become unique to your workload.

</div>

<div lang="zh-CN">

用户数达到一千万乃至更多时，现成方案未必处处适用。这一规模的公司经常会按自身访问模式定制基础设施。系统遇到的问题开始取决于它自己特有的负载。

</div>

</div>

### Specialized Data Stores｜专用数据存储

<div class="bilingual-unit">

<div lang="en">

No single database handles all access patterns well. The concept of “polyglot persistence” means using different databases for different use cases:

</div>

<div lang="zh-CN">

没有一个数据库能擅长所有访问模式。“多元持久化”（polyglot persistence）指的就是为不同场景选用不同的数据库：

</div>

</div>

[![应用按数据类型使用七种存储，例如 PostgreSQL 存事务数据、Redis 存会话与缓存、ClickHouse 做分析。](./images/figure-21.png)](https://substackcdn.com/image/fetch/$s_!iUBY!,f_auto,q_auto:good,fl_progressive:steep/https%3A%2F%2Fsubstack-post-media.s3.amazonaws.com%2Fpublic%2Fimages%2F2c4f0ecf-ea50-43b9-9667-2fb913c79fdd_2974x580.png)

<div class="bilingual-unit">

<div lang="en">

[![Database choices and their strengths for eight different data types.](./images/figure-22.png)](https://substackcdn.com/image/fetch/$s_!I1yF!,f_auto,q_auto:good,fl_progressive:steep/https%3A%2F%2Fsubstack-post-media.s3.amazonaws.com%2Fpublic%2Fimages%2Fdd6a7801-af9d-46a7-897b-308a7015b623_707x423.png)

</div>

<div lang="zh-CN">

| 数据类型 | 数据库或存储选择 | 选择原因 |
| --- | --- | --- |
| 事务数据 | PostgreSQL、MySQL、CockroachDB | ACID 保证、熟悉的 SQL、成熟的工具 |
| 缓存与会话 | Redis、Memcached | 亚毫秒级延迟，多种数据结构 |
| 全文搜索 | Elasticsearch、OpenSearch、Meilisearch | 倒排索引、相关性评分、分面搜索 |
| 时间序列 | TimescaleDB、InfluxDB、Prometheus | 针对按时间顺序写入、降采样和数据保留做了优化 |
| 图关系 | Neo4j、Amazon Neptune、Dgraph | 高效遍历，在关系上做模式匹配 |
| 媒体与文件 | S3、GCS、Azure Blob | 便宜、持久、可持续扩展的对象存储 |
| 分析 | ClickHouse、BigQuery、Snowflake | 列式存储、快速聚合、支持极大规模 |
| 大规模键值数据 | DynamoDB、Cassandra、ScyllaDB | 各种规模下延迟可预测，支持水平扩展 |

</div>

</div>

<div class="bilingual-unit">

<div lang="en">

Each database is optimized for specific access patterns. Using PostgreSQL for time-series data works but is inefficient. Using Elasticsearch for transactions is possible but dangerous.

</div>

<div lang="zh-CN">

每种数据库都针对特定访问模式做了优化。用 PostgreSQL 存时间序列数据也能工作，但效率不高；用 Elasticsearch 处理事务也许做得到，却有风险。

</div>

</div>

### Custom Solutions at Scale｜大规模系统中的定制方案

<div class="bilingual-unit">

<div lang="en">

At extreme scale, some companies build custom infrastructure because their requirements go beyond what general-purpose systems can deliver:

</div>

<div lang="zh-CN">

到了极大规模，有些公司的需求超出了通用系统能提供的能力，它们因此开始自建基础设施：

</div>

</div>

- <span lang="en">**Facebook’s TAO:** A custom data system for the social graph, built to meet Facebook’s latency and throughput needs at massive scale when off-the-shelf options couldn’t.</span>

  <div class="list-translation" lang="zh-CN">

  **Facebook 的 TAO**。为社交图谱定制的数据系统。当现成方案达不到 Facebook 在巨大规模下的延迟和吞吐量要求时，团队为此开发了 TAO。

  </div>

- <span lang="en">**Google Spanner:** A globally distributed SQL database designed to provide strong consistency across regions, combining properties that were hard to get together at the time.</span>

  <div class="list-translation" lang="zh-CN">

  **Google Spanner**。全球分布式 SQL 数据库，目标是跨区域提供强一致性，把当时难以兼得的几种特性结合起来。

  </div>

- <span lang="en">**Netflix’s EVCache:** A large-scale caching layer built on Memcached, with additional replication, reliability, and operational tooling to support Netflix’s traffic patterns.</span>

  <div class="list-translation" lang="zh-CN">

  **Netflix 的 EVCache**。基于 Memcached 构建的大规模缓存层，加入了复制机制、可靠性保障和运维工具，以应对 Netflix 的流量模式。

  </div>

- <span lang="en">**Discord’s storage journey:** MongoDB (2015) → Cassandra (2017) → ScyllaDB (2022). Each move was driven by the limits of the previous choice, and Discord has shared detailed write-ups on the trade-offs behind those migrations.</span>

  <div class="list-translation" lang="zh-CN">

  **Discord 的存储演进**。MongoDB（2015）→ Cassandra（2017）→ ScyllaDB（2022）。每次迁移都是因为前一种方案遇到了上限。Discord 发表过详细文章，解释每次迁移背后的取舍。

  </div>

- <span lang="en">**Uber’s Schemaless:** A MySQL-based storage layer designed to keep transactional semantics while scaling beyond a single MySQL setup, with operational simplicity for teams.</span>

  <div class="list-translation" lang="zh-CN">

  **Uber 的 Schemaless**。基于 MySQL 的存储层，在保留事务语义的同时突破单套 MySQL 的规模上限，也尽量让团队容易运维。

  </div>

<div class="bilingual-unit">

<div lang="en">

These aren’t options you’ll reach for initially, but they illustrate that scaling is an ongoing journey, not a destination. The architecture that works at 1 million users is rarely the one you’ll want at 100 million.

</div>

<div lang="zh-CN">

起步时用不到这些方案，但这些例子说明，扩展是持续的过程。适合 100 万用户的架构，很少会是一亿用户时仍想采用的架构。

</div>

</div>

### Edge Computing｜边缘计算

<div class="bilingual-unit">

<div lang="en">

The next frontier is pushing computation closer to users. Instead of all logic running in centralized data centers, edge computing runs code at CDN edge locations worldwide:

</div>

<div lang="zh-CN">

下一个方向是让计算更靠近用户。边缘计算把代码放到世界各地的 CDN 边缘节点执行，无须把所有逻辑都集中在数据中心：

</div>

</div>

- <span lang="en">**Cloudflare Workers**: JavaScript/WASM at 250+ edge locations</span>

  <div class="list-translation" lang="zh-CN">

  **Cloudflare Workers**。在 250 多个边缘节点运行 JavaScript 或 WASM。

  </div>

- <span lang="en">**AWS Lambda@Edge**: Lambda functions at CloudFront edge</span>

  <div class="list-translation" lang="zh-CN">

  **AWS Lambda@Edge**。在 CloudFront 边缘运行 Lambda 函数。

  </div>

- <span lang="en">**Fastly Compute@Edge**: Compute at Fastly’s edge network</span>

  <div class="list-translation" lang="zh-CN">

  **Fastly Compute@Edge**。在 Fastly 的边缘网络上运行计算任务。

  </div>

- <span lang="en">**Deno Deploy**: Globally distributed JavaScript runtime</span>

  <div class="list-translation" lang="zh-CN">

  **Deno Deploy**。全球分布式 JavaScript 运行时。

  </div>

<div class="bilingual-unit">

<div lang="en">

Edge computing represents a fundamental shift: instead of “request → CDN → origin → CDN → response”, many requests become “request → edge → response” with the edge having enough compute capability to handle the logic.

</div>

<div lang="zh-CN">

边缘计算改变了请求的路径。过去是“请求 → CDN → 源站 → CDN → 响应”；当边缘已有足够算力来执行逻辑时，许多请求可以简化成“请求 → 边缘 → 响应”。

</div>

</div>

<div class="bilingual-unit">

<div lang="en">

Now that we’ve covered the full progression from a single server to global-scale infrastructure, an important question remains: how do you know when to take each step? Scaling too early wastes resources; scaling too late causes outages.

</div>

<div lang="zh-CN">

从单台服务器到全球基础设施，整个演进过程已经讲完。还有一个重要问题：怎么判断何时该迈出哪一步？扩展过早会浪费资源，过晚则会导致故障。

</div>

</div>

---

## Summary｜总结

<div class="bilingual-unit">

<div lang="en">

Scaling a system from zero to millions of users follows a predictable progression. Each stage solves problems that emerge at specific thresholds:

</div>

<div lang="zh-CN">

从零用户扩展到数百万用户，系统通常会经历一系列可预期的阶段。每个阶段都为了解决达到某一规模后出现的问题：

</div>

</div>

<div class="bilingual-unit">

<div lang="en">

[![User ranges, architecture changes, and main benefits across all seven scaling stages.](./images/figure-23.png)](https://substackcdn.com/image/fetch/$s_!tfJp!,f_auto,q_auto:good,fl_progressive:steep/https%3A%2F%2Fsubstack-post-media.s3.amazonaws.com%2Fpublic%2Fimages%2F720aa4eb-2654-4e95-a50c-41aba07af610_705x350.png)

</div>

<div lang="zh-CN">

| 阶段 | 用户数 | 主要变化 | 主要收益 |
| --- | --- | --- | --- |
| 1 | 0～100 | 单台服务器承载所有组件 | 快速上线，验证想法 |
| 2 | 100～1,000 | 将数据库与应用服务器分离 | 资源隔离，独立扩展 |
| 3 | 1,000～1 万 | 负载均衡，水平扩展 | 增加冗余，承载更多流量 |
| 4 | 1 万～10 万 | 缓存、只读副本、CDN | 减轻数据库负载，加快读取 |
| 5 | 10 万～50 万 | 自动伸缩，状态外置 | 自动应对流量尖峰 |
| 6 | 50 万～100 万 | 分片、微服务、消息队列 | 扩展写入能力，团队独立交付 |
| 7 | 100 万～1,000 万及以上 | 多区域、CQRS、专用存储 | 改善全球访问性能，支持灾难恢复 |

</div>

</div>

### Key Principles to Remember｜值得记住的原则

1. <span lang="en">**Start simple**: Don’t optimize for problems you don’t have yet. A single server is fine until it isn’t.</span>

   <div class="list-translation" lang="zh-CN">

   **从简单开始**。别优化还没遇到的问题。一台服务器能胜任时，就先用一台。

   </div>

2. <span lang="en">**Measure first**: Identify the actual bottleneck before adding infrastructure. CPU-bound problems need different solutions than I/O-bound ones.</span>

   <div class="list-translation" lang="zh-CN">

   **先测量**。增添基础设施前，先找到真正的瓶颈。CPU 受限和 I/O 受限的问题，需要不同的解决办法。

   </div>

3. <span lang="en">**Stateless servers are the prerequisite**: You can’t horizontally scale or auto-scale until your servers hold no local state.</span>

   <div class="list-translation" lang="zh-CN">

   **无状态服务器是前提**。要水平扩展或自动伸缩，服务器首先不能依赖本地保存的状态。

   </div>

4. <span lang="en">**Cache aggressively**: Most data is read far more often than written. Caching gives you 10-100x performance improvement for read-heavy workloads.</span>

   <div class="list-translation" lang="zh-CN">

   **充分利用缓存**。多数数据被读取的次数远多于被写入的次数；对读密集型负载，缓存可以把性能提高到原来的 10～100 倍。

   </div>

5. <span lang="en">**Async when possible**: Not everything needs to happen in the request path. Email sending, analytics, notifications can all be queued.</span>

   <div class="list-translation" lang="zh-CN">

   **能异步就异步**。并非所有工作都要放在请求路径上。发送邮件、做分析、发通知，都可以排队处理。

   </div>

6. <span lang="en">**Shard reluctantly**: Database sharding is a one-way door with significant complexity. Exhaust other options first.</span>

   <div class="list-translation" lang="zh-CN">

   **谨慎分片**。数据库分片很难回头，也会大幅增加复杂度。先试尽其他选择。

   </div>

7. <span lang="en">**Accept trade-offs**: Perfect consistency and availability don’t coexist during network partitions. Know which operations truly need strong consistency.</span>

   <div class="list-translation" lang="zh-CN">

   **接受取舍**。发生网络分区时，严格一致性与可用性不能兼得。要清楚哪些操作确实需要强一致性。

   </div>

8. <span lang="en">**Complexity has costs**: Every component you add is a component that can fail, needs monitoring, requires expertise to operate.</span>

   <div class="list-translation" lang="zh-CN">

   **复杂度有代价**。每增加一个组件，就多了一个可能出故障、需要监控、也需要专业知识才能运维的环节。

   </div>

<div class="bilingual-unit">

<div lang="en">

The path to scale isn’t about implementing everything at once. It’s about understanding which problems emerge at each stage and applying the right solutions at the right time.

</div>

<div lang="zh-CN">

扩展系统并不要求一次实现所有机制，而是要看懂各阶段会冒出哪些问题，再在合适的时候选用相应的办法。

</div>

</div>

<div class="bilingual-unit">

<div lang="en">

The best architecture is the simplest one that meets your current needs, with a clear path to evolve when those needs change.

</div>

<div lang="zh-CN">

最好的架构，是能满足当前需求的最简单方案，同时也能在需求改变时沿清晰的路径演进。

</div>

</div>

<div class="bilingual-unit">

<div lang="en">

Thank you so much for reading. If you found it valuable, consider subscribing for more such content every week. If you have any questions or suggestions, please email me your comments or feel free to improve it.

</div>

<div lang="zh-CN">

感谢阅读。如果你觉得本文有帮助，可以订阅，每周收到更多这样的内容。有问题或建议，欢迎通过电子邮件告诉我，也欢迎提出改进。

</div>

</div>
