---
author: "Longhorn"
pubDatetime: 2026-12-19T16:18:03+00:00
modDatetime: 2026-12-19T16:59:20+00:00
timezone: "UTC"
title: "Architecture and Concepts｜Longhorn 架构与概念"
contentType: "docs-translation"
area: "storage-systems"
lang: "zh-CN"
draft: false
featured: false
tags: ["Longhorn", "Kubernetes", "CSI", "iSCSI", "SPDK"]
description: "Longhorn 如何为每个卷配置独立的存储控制器？从副本读写和故障重建，到快照链、增量备份与灾难恢复，本文介绍 Longhorn 的两层架构。"
bilingual: true
---

<aside class="source-note">

- Longhorn 1.6.1（归档） · [Architecture and Concepts](https://longhorn.io/docs/archives/1.6.1/concepts/)
- © 2019–2026 Longhorn, a Series of LF Projects, LLC · [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/) · 中文翻译、图示改绘与网页重排

</aside>

<aside class="translator-note reading-guide">

<div class="bilingual-unit">

<div lang="en">

**Reading guide**　Trace a write through Figure 1. In Section 2.3.3, at what point can a rebuilt replica start serving reads? Sections 1.1 and 1.4 cover both V1 and V2.

</div>

<div lang="zh-CN">

**导读**　沿着图 1 追踪一次写入，再看第 2.3.3 节中新副本何时可以接收读请求。 第 1.1、1.4 节同时介绍 V1 和 V2，阅读时留意所指的数据引擎。

</div>

</div>

</aside>

<div class="bilingual-unit">

<div lang="en">

Longhorn creates a dedicated storage controller for each volume and synchronously replicates the volume across multiple replicas stored on multiple nodes.

</div>

<div lang="zh-CN">

Longhorn 为每个卷创建一个专用的存储控制器，并在多个节点上保存该卷的多个副本，在各副本间同步复制数据。

</div>

</div>

<div class="bilingual-unit">

<div lang="en">

The storage controller and replicas are themselves orchestrated using Kubernetes.

</div>

<div lang="zh-CN">

存储控制器和副本本身都由 Kubernetes 编排。

</div>

</div>

<div class="bilingual-unit">

<div lang="en">

For an overview of Longhorn features, refer to [this section.](https://longhorn.io/docs/archives/1.6.1/what-is-longhorn/)

</div>

<div lang="zh-CN">

关于 Longhorn 的功能概览，请参阅[本节](https://longhorn.io/docs/archives/1.6.1/what-is-longhorn/)。

</div>

</div>

<div class="bilingual-unit">

<div lang="en">

For the installation requirements, go to [this section.](https://longhorn.io/docs/archives/1.6.1/deploy/install/#installation-requirements)

</div>

<div lang="zh-CN">

关于安装要求，请参阅[本节](https://longhorn.io/docs/archives/1.6.1/deploy/install/#installation-requirements)。

</div>

</div>

<blockquote style="quotes: none">

<div class="bilingual-unit">

<div lang="en">

This section assumes familiarity with Kubernetes persistent storage concepts. For more information on these concepts, refer to the [appendix.](#appendix-how-persistent-storage-works-in-kubernetes) For help with the terminology used in this page, refer to [this section.](https://longhorn.io/docs/archives/1.6.1/terminology/)

</div>

<div lang="zh-CN">

本节假定你熟悉 Kubernetes 的持久化存储概念。如需进一步了解这些概念，请参阅[附录](#appendix-how-persistent-storage-works-in-kubernetes)。若要了解本页使用的术语，请参阅[本节](https://longhorn.io/docs/archives/1.6.1/terminology/)。

</div>

</div>

</blockquote>

- <div class="bilingual-unit">

  <div lang="en">

  [1. Design](#1-design)

  </div>

  <div lang="zh-CN">

  [1. 设计](#1-design)

  </div>

  </div>

  - <div class="bilingual-unit">

    <div lang="en">

    [1.1. The Longhorn Manager and the Longhorn Engine](#11-the-longhorn-manager-and-the-longhorn-engine)

    </div>

    <div lang="zh-CN">

    [1.1. Longhorn Manager 与 Longhorn Engine](#11-the-longhorn-manager-and-the-longhorn-engine)

    </div>

    </div>

  - <div class="bilingual-unit">

    <div lang="en">

    [1.2. Advantages of a Microservices Based Design](#12-advantages-of-a-microservices-based-design)

    </div>

    <div lang="zh-CN">

    [1.2. 微服务设计的优势](#12-advantages-of-a-microservices-based-design)

    </div>

    </div>

  - <div class="bilingual-unit">

    <div lang="en">

    [1.3. CSI Driver](#13-csi-driver)

    </div>

    <div lang="zh-CN">

    [1.3. CSI 驱动](#13-csi-driver)

    </div>

    </div>

  - <div class="bilingual-unit">

    <div lang="en">

    [1.4. CSI Plugin](#14-csi-plugin)

    </div>

    <div lang="zh-CN">

    [1.4. CSI 插件](#14-csi-plugin)

    </div>

    </div>

  - <div class="bilingual-unit">

    <div lang="en">

    [1.5. The Longhorn UI](#15-the-longhorn-ui)

    </div>

    <div lang="zh-CN">

    [1.5. Longhorn 用户界面](#15-the-longhorn-ui)

    </div>

    </div>

- <div class="bilingual-unit">

  <div lang="en">

  [2. Longhorn Volumes and Primary Storage](#2-longhorn-volumes-and-primary-storage)

  </div>

  <div lang="zh-CN">

  [2. Longhorn 卷与主存储](#2-longhorn-volumes-and-primary-storage)

  </div>

  </div>

  - <div class="bilingual-unit">

    <div lang="en">

    [2.1. Thin Provisioning and Volume Size](#21-thin-provisioning-and-volume-size)

    </div>

    <div lang="zh-CN">

    [2.1. 精简置备与卷大小](#21-thin-provisioning-and-volume-size)

    </div>

    </div>

  - <div class="bilingual-unit">

    <div lang="en">

    [2.2. Reverting Volumes in Maintenance Mode](#22-reverting-volumes-in-maintenance-mode)

    </div>

    <div lang="zh-CN">

    [2.2. 在维护模式下回退卷](#22-reverting-volumes-in-maintenance-mode)

    </div>

    </div>

  - <div class="bilingual-unit">

    <div lang="en">

    [2.3. Replicas](#23-replicas)

    </div>

    <div lang="zh-CN">

    [2.3. 副本](#23-replicas)

    </div>

    </div>

    - <div class="bilingual-unit">

      <div lang="en">

      [2.3.1. How Read and Write Operations Work for Replicas](#231-how-read-and-write-operations-work-for-replicas)

      </div>

      <div lang="zh-CN">

      [2.3.1. 副本的读写原理](#231-how-read-and-write-operations-work-for-replicas)

      </div>

      </div>

    - <div class="bilingual-unit">

      <div lang="en">

      [2.3.2 How New Replicas are Added](#232-how-new-replicas-are-added)

      </div>

      <div lang="zh-CN">

      [2.3.2 如何添加新副本](#232-how-new-replicas-are-added)

      </div>

      </div>

    - <div class="bilingual-unit">

      <div lang="en">

      [2.3.3. How Faulty Replicas are Rebuilt](#233-how-faulty-replicas-are-rebuilt)

      </div>

      <div lang="zh-CN">

      [2.3.3. 如何重建故障副本](#233-how-faulty-replicas-are-rebuilt)

      </div>

      </div>

  - <div class="bilingual-unit">

    <div lang="en">

    [2.4. Snapshots](#24-snapshots)

    </div>

    <div lang="zh-CN">

    [2.4. 快照](#24-snapshots)

    </div>

    </div>

    - <div class="bilingual-unit">

      <div lang="en">

      [2.4.1. How Snapshots Work](#241-how-snapshots-work)

      </div>

      <div lang="zh-CN">

      [2.4.1. 快照的工作原理](#241-how-snapshots-work)

      </div>

      </div>

    - <div class="bilingual-unit">

      <div lang="en">

      [2.4.2. Recurring Snapshots](#242-recurring-snapshots)

      </div>

      <div lang="zh-CN">

      [2.4.2. 定期快照](#242-recurring-snapshots)

      </div>

      </div>

    - <div class="bilingual-unit">

      <div lang="en">

      [2.4.3. Deleting Snapshots](#243-deleting-snapshots)

      </div>

      <div lang="zh-CN">

      [2.4.3. 删除快照](#243-deleting-snapshots)

      </div>

      </div>

    - <div class="bilingual-unit">

      <div lang="en">

      [2.4.4. Storing Snapshots](#244-storing-snapshots)

      </div>

      <div lang="zh-CN">

      [2.4.4. 快照的存储位置](#244-storing-snapshots)

      </div>

      </div>

    - <div class="bilingual-unit">

      <div lang="en">

      [2.4.5. Crash Consistency](#245-crash-consistency)

      </div>

      <div lang="zh-CN">

      [2.4.5. 崩溃一致性](#245-crash-consistency)

      </div>

      </div>

- <div class="bilingual-unit">

  <div lang="en">

  [3. Backups and Secondary Storage](#3-backups-and-secondary-storage)

  </div>

  <div lang="zh-CN">

  [3. 备份与二级存储](#3-backups-and-secondary-storage)

  </div>

  </div>

  - <div class="bilingual-unit">

    <div lang="en">

    [3.1. How Backups Work](#31-how-backups-work)

    </div>

    <div lang="zh-CN">

    [3.1. 备份的工作原理](#31-how-backups-work)

    </div>

    </div>

  - <div class="bilingual-unit">

    <div lang="en">

    [3.2. Recurring Backups](#32-recurring-backups)

    </div>

    <div lang="zh-CN">

    [3.2. 定期备份](#32-recurring-backups)

    </div>

    </div>

  - <div class="bilingual-unit">

    <div lang="en">

    [3.3. Disaster Recovery Volumes](#33-disaster-recovery-volumes)

    </div>

    <div lang="zh-CN">

    [3.3. 灾难恢复卷](#33-disaster-recovery-volumes)

    </div>

    </div>

  - <div class="bilingual-unit">

    <div lang="en">

    [3.4. Backupstore Update Intervals, RTO, and RPO](#34-backupstore-update-intervals-rto-and-rpo)

    </div>

    <div lang="zh-CN">

    [3.4. 备份存储库更新间隔、RTO 与 RPO](#34-backupstore-update-intervals-rto-and-rpo)

    </div>

    </div>

- <div class="bilingual-unit">

  <div lang="en">

  [Appendix: How Persistent Storage Works in Kubernetes](#appendix-how-persistent-storage-works-in-kubernetes)

  </div>

  <div lang="zh-CN">

  [附录　Kubernetes 持久化存储的工作原理](#appendix-how-persistent-storage-works-in-kubernetes)

  </div>

  </div>

  - <div class="bilingual-unit">

    <div lang="en">

    [How Kubernetes Workloads use New and Existing Persistent Storage](#how-kubernetes-workloads-use-new-and-existing-persistent-storage)

    </div>

    <div lang="zh-CN">

    [Kubernetes 工作负载如何使用新建和已有的持久化存储](#how-kubernetes-workloads-use-new-and-existing-persistent-storage)

    </div>

    </div>

    - <div class="bilingual-unit">

      <div lang="en">

      [Existing Storage Provisioning](#existing-storage-provisioning)

      </div>

      <div lang="zh-CN">

      [置备已有存储](#existing-storage-provisioning)

      </div>

      </div>

    - <div class="bilingual-unit">

      <div lang="en">

      [Dynamic Storage Provisioning](#dynamic-storage-provisioning)

      </div>

      <div lang="zh-CN">

      [动态置备存储](#dynamic-storage-provisioning)

      </div>

      </div>

  - <div class="bilingual-unit">

    <div lang="en">

    [Horizontal Scaling for Kubernetes Workloads with Persistent Storage](#horizontal-scaling-for-kubernetes-workloads-with-persistent-storage)

    </div>

    <div lang="zh-CN">

    [使用持久化存储的 Kubernetes 工作负载如何水平扩缩容](#horizontal-scaling-for-kubernetes-workloads-with-persistent-storage)

    </div>

    </div>

## 1. Design｜1. 设计

<div class="bilingual-unit">

<div lang="en">

The Longhorn design has two layers: the data plane and the control plane. The Longhorn Engine is a storage controller that corresponds to the data plane, and the Longhorn Manager corresponds to the control plane.

</div>

<div lang="zh-CN">

Longhorn 的设计分为两层，即数据平面和控制平面。存储控制器 Longhorn Engine 对应数据平面，Longhorn Manager 对应控制平面。

</div>

</div>

### 1.1. The Longhorn Manager and the Longhorn Engine｜1.1. Longhorn Manager 与 Longhorn Engine

<div class="bilingual-unit">

<div lang="en">

The Longhorn Manager Pod runs on each node in the Longhorn cluster as a Kubernetes [DaemonSet](https://kubernetes.io/docs/concepts/workloads/controllers/daemonset/). It is responsible for creating and managing volumes in the Kubernetes cluster, and handles the API calls from the Longhorn UI or the Longhorn CSI plugin. It follows the Kubernetes controller pattern, which is sometimes called the operator pattern.

</div>

<div lang="zh-CN">

Longhorn Manager Pod 以 Kubernetes [DaemonSet](https://kubernetes.io/docs/concepts/workloads/controllers/daemonset/) 的形式运行在 Longhorn 集群的每个节点上。它负责在 Kubernetes 集群中创建和管理卷，并处理来自 Longhorn UI 或 Longhorn CSI 插件的 API 调用。它遵循 Kubernetes 的控制器模式，有时也称为 Operator 模式。

</div>

</div>

<div class="bilingual-unit">

<div lang="en">

The Longhorn Manager communicates with the Kubernetes API server to create a new Longhorn volume [CR](https://kubernetes.io/docs/concepts/extend-kubernetes/api-extension/custom-resources/). Then the Longhorn Manager watches the API server’s response, and when it sees that the Kubernetes API server created a new Longhorn volume CR, the Longhorn Manager creates a new volume.

</div>

<div lang="zh-CN">

Longhorn Manager 与 Kubernetes API 服务器通信，创建一个新的 Longhorn 卷[自定义资源（CR）](https://kubernetes.io/docs/concepts/extend-kubernetes/api-extension/custom-resources/)。随后 Longhorn Manager 会监视 API 服务器的响应。发现 Kubernetes API 服务器已创建新的 Longhorn 卷 CR 时，Longhorn Manager 就会创建一个新卷。

</div>

</div>

<div class="bilingual-unit">

<div lang="en">

When the Longhorn Manager is asked to create a volume, it creates a Longhorn Engine instance on the node the volume is attached to, and it creates a replica on each node where a replica will be placed. Replicas should be placed on separate hosts to ensure maximum availability.

</div>

<div lang="zh-CN">

收到创建卷的请求时，Longhorn Manager 会在卷所挂接的节点上创建一个 Longhorn Engine 实例，并在每个选定的副本存放节点上各创建一个副本。要尽可能提高可用性，应将各副本放在不同主机上。

</div>

</div>

<div class="bilingual-unit">

<div lang="en">

The multiple data paths of the replicas ensure high availability of the Longhorn volume. Even if a problem happens with a certain replica or with the Engine, the problem won’t affect all the replicas or the Pod’s access to the volume. The Pod will still function normally.

</div>

<div lang="zh-CN">

各副本提供的多条数据路径保证了 Longhorn 卷的高可用性。原文认为，即使某个副本或引擎出现问题，也不会波及所有副本，或影响 Pod 对卷的访问。Pod 仍能正常运行。

</div>

</div>

<aside class="translator-note edition-note" id="lh-note-41">

<div class="bilingual-unit">

<div lang="en">

**Editor’s note · Redundancy and access**　If a replica fails, the engine can use the remaining healthy replicas. Losing the engine’s node can still interrupt I/O because the local device may disappear. See [volume recovery after node failure](/en/posts/0310/#what-to-expect-when-a-failed-kubernetes-node-recovers).

</div>

<div lang="zh-CN">

**译注 · 数据冗余与访问中断**　一个副本失效后，引擎仍可使用其他健康副本。如果卷引擎所在的节点宕机，原设备可能消失，Pod 的 I/O 也可能中断。重新挂接和挂载的过程见[节点故障后的卷恢复](/posts/0310/#what-to-expect-when-a-failed-kubernetes-node-recovers)。

</div>

</div>

</aside>

<div class="bilingual-unit">

<div lang="en">

The Longhorn Engine always runs in the same node as the Pod that uses the Longhorn volume. It synchronously replicates the volume across the multiple replicas stored on multiple nodes.

</div>

<div lang="zh-CN">

Longhorn Engine 始终与使用 Longhorn 卷的 Pod 运行在同一节点上。它在分布于多个节点的多个副本之间同步复制卷数据。

</div>

</div>

<div class="bilingual-unit">

<div lang="en">

The Engine and replicas are orchestrated using Kubernetes.

</div>

<div lang="zh-CN">

引擎和副本都由 Kubernetes 编排。

</div>

</div>

<div class="bilingual-unit">

<div lang="en">

In the figure below,

</div>

<div lang="zh-CN">

下图展示了以下内容。

</div>

</div>

- <div class="bilingual-unit">

  <div lang="en">

  There are three instances with Longhorn volumes.

  </div>

  <div lang="zh-CN">

  三个实例都使用了 Longhorn 卷。

  </div>

  </div>

- <div class="bilingual-unit">

  <div lang="en">

  Each volume has a dedicated controller, called the Longhorn Engine. For V1 volumes, the engine runs as a Linux process, while for V2 volumes, it operates as an SPDK RAID block device (bdev).

  </div>

  <div lang="zh-CN">

  每个卷都有一个专用控制器，称为 Longhorn Engine。对于 V1 卷，引擎以 Linux 进程的形式运行。对于 V2 卷，引擎则作为 SPDK RAID 块设备（bdev）运行。

  </div>

  </div>

- <div class="bilingual-unit">

  <div lang="en">

  Each Longhorn volume has two replicas. In V1, replicas run as Linux processes, while in V2, they are implemented as SPDK logical volume bdevs.

  </div>

  <div lang="zh-CN">

  每个 Longhorn 卷都有两个副本。在 V1 中，副本以 Linux 进程的形式运行。在 V2 中，副本则由 SPDK 逻辑卷 bdev 实现。

  </div>

  </div>

  <aside class="translator-note edition-note" id="lh-note-47">

  <div class="bilingual-unit">

  <div lang="en">

  **Editor’s note · Release and data engine**　The 1.6.1 archive describes both V1 and V2. The discussion of sparse files, differencing disks and the read index below concerns V1. The [1.13.1 release notes](https://longhorn.io/docs/1.13.1/important-notes/) date V2 general availability to 1.12.0.

  </div>

  <div lang="zh-CN">

  **译注 · 区分版本与数据引擎**　1.6.1 归档文档同时介绍了 V1 和 V2。下文的稀疏文件、差分盘和读索引要放在 V1 的背景下理解。据 [1.13.1 版本说明](https://longhorn.io/docs/1.13.1/important-notes/)，V2 数据引擎从 1.12.0 起正式可用。

  </div>

  </div>

  </aside>

- <div class="bilingual-unit">

  <div lang="en">

  The arrows in the figure indicate the read/write data flow between the volume, controller instance, replica instances, and disks.

  </div>

  <div lang="zh-CN">

  图中的箭头表示卷、控制器实例、副本实例和磁盘之间的读写数据流向。

  </div>

  </div>

- <div class="bilingual-unit">

  <div lang="en">

  By creating a separate Longhorn Engine for each volume, if one controller fails, the function of other volumes is not impacted.

  </div>

  <div lang="zh-CN">

  由于每个卷都有独立的 Longhorn Engine，即使一个控制器出现故障，其他卷的功能也不受影响。

  </div>

  </div>

<figure id="lh-figure-1">

<p lang="zh-CN"><strong>英文原图 · 图 1</strong></p>

[![卷、控制器实例、副本实例与磁盘之间的读写数据流](/reposts/0306/how-longhorn-works-with-kubernetes.svg)](/reposts/0306/how-longhorn-works-with-kubernetes.svg)

<p lang="zh-CN"><strong>中文改绘</strong> · ImageGen</p>

[![中文改绘：卷、控制器实例、副本实例与磁盘之间的读写数据流](/reposts/0306/longhorn-bilingual-01-01-zh.png)](/reposts/0306/longhorn-bilingual-01-01-zh.png)

</figure>

<div class="bilingual-unit bilingual-caption">

<div lang="en">

**Figure 1. Read/write Data Flow between the Volume, Longhorn Engine, Replica Instances, and Disks**

</div>

<div lang="zh-CN">

**图 1　卷、Longhorn Engine、副本实例与磁盘之间的读写数据流**

</div>

</div>

<aside class="translator-note figure-guide">

<div class="bilingual-unit">

<div lang="en">

**Reading the figure**　Each engine serves one volume. Number the replicas from left to right. The three engines connect to replicas 1 and 4, 2 and 5, and 3 and 6, respectively. Each pair spans two nodes.

</div>

<div lang="zh-CN">

**读图**　每个引擎只服务自己的卷。图中从左到右三组引擎分别连接第 1 和第 4、第 2 和第 5、第 3 和第 6 个副本，每一组都跨两个节点。

</div>

</div>

</aside>

### 1.2. Advantages of a Microservices Based Design｜1.2. 微服务设计的优势

<div class="bilingual-unit">

<div lang="en">

In Longhorn, each Engine only needs to serve one volume, simplifying the design of the storage controllers. Because the failure domain of the controller software is isolated to individual volumes, a controller crash will only impact one volume.

</div>

<div lang="zh-CN">

在 Longhorn 中，每个引擎只需要服务一个卷，这简化了存储控制器的设计。控制器软件的故障域被隔离在单个卷内，因此一个控制器崩溃只会影响一个卷。

</div>

</div>

<div class="bilingual-unit">

<div lang="en">

The Longhorn Engine is simple and lightweight, allowing us to create thousands of separate engines. Kubernetes schedules these separate engines, drawing resources from a shared set of disks and working with Longhorn to form a resilient distributed block storage system.

</div>

<div lang="zh-CN">

Longhorn Engine 简单轻量，因此我们可以创建数千个独立的引擎。Kubernetes 调度这些独立的引擎，从一组共享磁盘中分配资源，与 Longhorn 共同构成一个能抵御故障的分布式块存储系统。

</div>

</div>

<div class="bilingual-unit">

<div lang="en">

Because each volume has its own controller, the controller and replica instances for each volume can also be upgraded without causing a noticeable disruption in IO operations.

</div>

<div lang="zh-CN">

每个卷都有自己的控制器，因此还可以分别升级各卷的控制器和副本实例，而不会给 I/O 操作带来明显中断。

</div>

</div>

<div class="bilingual-unit">

<div lang="en">

Longhorn can create a long-running job to orchestrate the upgrade of all live volumes without disrupting the on-going operation of the system. To ensure that an upgrade does not cause unforeseen issues, Longhorn can choose to upgrade a small subset of the volumes and roll back to the old version if something goes wrong during the upgrade.

</div>

<div lang="zh-CN">

Longhorn 可以创建一个长时间运行的任务来编排所有在线卷的升级，整个系统可以照常运行。为了防范升级引起的意外问题，Longhorn 可以选择先升级一小部分卷，一旦升级过程中出现问题，就回滚到旧版本。

</div>

</div>

### 1.3. CSI Driver｜1.3. CSI 驱动

<div class="bilingual-unit">

<div lang="en">

The Longhorn CSI driver takes the block device, formats it, and mounts it on the node. Then the [kubelet](https://kubernetes.io/docs/reference/command-line-tools-reference/kubelet/) bind-mounts the device inside a Kubernetes Pod. This allows the Pod to access the Longhorn volume.

</div>

<div lang="zh-CN">

Longhorn CSI 驱动接收块设备，将其格式化并挂载到节点上。接着，[kubelet](https://kubernetes.io/docs/reference/command-line-tools-reference/kubelet/) 通过绑定挂载将该设备挂载到 Kubernetes Pod 内。这样，Pod 就可以访问 Longhorn 卷了。

</div>

</div>

<aside class="translator-note edition-note" id="lh-note-57">

<div class="bilingual-unit">

<div lang="en">

**Editor’s note · When formatting applies**　This describes initial preparation of a filesystem volume. On a subsequent mount, check the device and existing filesystem first. Formatting an existing volume can destroy its data.

</div>

<div lang="zh-CN">

**译注 · 格式化的前提**　这里概括的是首次准备文件系统卷的过程。已有文件系统的卷再次挂载时，应先核对设备和原有文件系统。每次挂载都执行格式化可能破坏已有数据。

</div>

</div>

</aside>

<div class="bilingual-unit">

<div lang="en">

The required Kubernetes CSI Driver images will be deployed automatically by the longhorn driver deployer. To install Longhorn in an air gapped environment, refer to [this section](https://longhorn.io/docs/archives/1.6.1/deploy/install/airgap/).

</div>

<div lang="zh-CN">

Longhorn 驱动部署器会自动部署所需的 Kubernetes CSI 驱动镜像。要在隔离网络环境中安装 Longhorn，请参阅[本节](https://longhorn.io/docs/archives/1.6.1/deploy/install/airgap/)。

</div>

</div>

### 1.4. CSI Plugin｜1.4. CSI 插件

<div class="bilingual-unit">

<div lang="en">

Longhorn is managed in Kubernetes via a [CSI Plugin.](https://kubernetes-csi.github.io/docs/) This allows for easy installation of the Longhorn plugin.

</div>

<div lang="zh-CN">

在 Kubernetes 中，通过 [CSI 插件](https://kubernetes-csi.github.io/docs/)管理 Longhorn。这种方式让 Longhorn 插件的安装十分方便。

</div>

</div>

<div class="bilingual-unit">

<div lang="en">

The Kubernetes CSI plugin calls Longhorn to create volumes to create persistent data for a Kubernetes workload. The CSI plugin gives you the ability to create, delete, attach, detach, mount the volume, and take snapshots of the volume. All other functionality provided by Longhorn is implemented through the Longhorn UI.

</div>

<div lang="zh-CN">

Kubernetes CSI 插件调用 Longhorn 创建卷，使 Kubernetes 工作负载能够持久保存数据。你可以通过 CSI 插件创建、删除、挂接、解除挂接和挂载卷，还可以为卷拍摄快照。Longhorn 提供的其他功能均通过 Longhorn UI 实现。

</div>

</div>

<div class="bilingual-unit">

<div lang="en">

The Kubernetes cluster internally uses the CSI interface to communicate with the Longhorn CSI plugin. And the Longhorn CSI plugin communicates with the Longhorn Manager using the Longhorn API.

</div>

<div lang="zh-CN">

Kubernetes 集群在内部通过 CSI 接口与 Longhorn CSI 插件通信。Longhorn CSI 插件则通过 Longhorn API 与 Longhorn Manager 通信。

</div>

</div>

<div class="bilingual-unit">

<div lang="en">

For v1 volumes, Longhorn uses iSCSI, which may require additional configuration on your nodes:

</div>

<div lang="zh-CN">

对于 v1 卷，Longhorn 使用 iSCSI，可能需要在节点上进行额外配置。

</div>

</div>

- <div class="bilingual-unit">

  <div lang="en">

  Depending on the Linux distribution, you need to install either `open-iscsi` or `iscsiadm`.

  </div>

  <div lang="zh-CN">

  根据所用的 Linux 发行版，需要安装 `open-iscsi` 或 `iscsiadm`。

  </div>

  </div>

<div class="bilingual-unit">

<div lang="en">

In contrast, v2 volumes come with different prerequisites, depending on the configuration:

</div>

<div lang="zh-CN">

v2 卷的前提条件有所不同，具体取决于配置。

</div>

</div>

- <div class="bilingual-unit">

  <div lang="en">

  Kernel modules like `vfio_pci` and `uio_pci_generic` are required.

  </div>

  <div lang="zh-CN">

  需要 `vfio_pci` 和 `uio_pci_generic` 等内核模块。

  </div>

  </div>

- <div class="bilingual-unit">

  <div lang="en">

  For the NVMe-TCP frontend, the `nvme_tcp` module is necessary.

  </div>

  <div lang="zh-CN">

  使用 NVMe-TCP 前端时需要 `nvme_tcp` 模块。

  </div>

  </div>

### 1.5. The Longhorn UI｜1.5. Longhorn 用户界面

<div class="bilingual-unit">

<div lang="en">

The Longhorn UI interacts with the Longhorn Manager through the Longhorn API, and acts as a complement of Kubernetes. Through the Longhorn UI, you can manage snapshots, backups, nodes and disks.

</div>

<div lang="zh-CN">

Longhorn UI 通过 Longhorn API 与 Longhorn Manager 交互，补充 Kubernetes 的功能。通过 Longhorn UI 可以管理快照、备份、节点和磁盘。

</div>

</div>

<div class="bilingual-unit">

<div lang="en">

Besides, the space usage of the cluster worker nodes is collected and illustrated by the Longhorn UI. See [here](https://longhorn.io/docs/archives/1.6.1/nodes-and-volumes/nodes/node-space-usage/) for details.

</div>

<div lang="zh-CN">

此外，Longhorn UI 还会收集并以图形方式展示集群中工作节点的空间使用情况。详情请见[这里](https://longhorn.io/docs/archives/1.6.1/nodes-and-volumes/nodes/node-space-usage/)。

</div>

</div>

## 2. Longhorn Volumes and Primary Storage｜2. Longhorn 卷与主存储

<div class="bilingual-unit">

<div lang="en">

When creating a volume, the Longhorn Manager creates the Longhorn Engine microservice and the replicas for each volume as microservices. Together, these microservices form a Longhorn volume. Each replica should be placed on a different node or on different disks.

</div>

<div lang="zh-CN">

创建卷时，Longhorn Manager 会为每个卷创建 Longhorn Engine 和各个副本，它们都以微服务的形式运行。这些微服务共同组成一个 Longhorn 卷。各副本应分别放在不同的节点或磁盘上。

</div>

</div>

<div class="bilingual-unit">

<div lang="en">

After the Longhorn Engine is created by the Longhorn Manager, it connects to the replicas. The Engine exposes a block device on the same node where the Pod is running.

</div>

<div lang="zh-CN">

Longhorn Manager 创建 Longhorn Engine 后，引擎会连接各个副本，并在 Pod 所运行的节点上对外提供一个块设备。

</div>

</div>

<div class="bilingual-unit">

<div lang="en">

A Longhorn volume can be created with kubectl.

</div>

<div lang="zh-CN">

可以使用 kubectl 创建 Longhorn 卷。

</div>

</div>

### 2.1. Thin Provisioning and Volume Size｜2.1. 精简置备与卷大小

<div class="bilingual-unit">

<div lang="en">

Longhorn is a thin-provisioned storage system. That means a Longhorn volume will only take the space it needs at the moment. For example, if you allocated a 20 GB volume but only use 1GB of it, the actual data size on your disk would be 1 GB. You can see the actual data size in the volume details in the UI.

</div>

<div lang="zh-CN">

Longhorn 是一个采用精简置备的存储系统。这意味着 Longhorn 卷只占用当前所需的空间。例如，你分配了一个 20 GB 的卷，却只用了其中 1 GB，那么磁盘上的实际数据大小就是 1 GB。在 UI 的卷详情中可以查看实际数据大小。

</div>

</div>

<div class="bilingual-unit">

<div lang="en">

A Longhorn volume itself cannot shrink in size if you’ve removed content from your volume. For example, if you create a volume of 20 GB, used 10 GB, then removed the content of 9 GB, the actual size on the disk would still be 10 GB instead of 1 GB. This happens because Longhorn operates on the block level, not the filesystem level, so Longhorn doesn’t know if the content has been removed by a user or not. That information is mostly kept at the filesystem level.

</div>

<div lang="zh-CN">

从卷中删除内容后，Longhorn 卷本身不会随之缩小。例如，创建一个 20 GB 的卷，使用其中 10 GB，再删除 9 GB 的内容，磁盘上的实际占用仍为 10 GB，并不会降至 1 GB。这是因为 Longhorn 工作在块设备层，无法得知用户是否已经删除内容。这类信息主要保存在文件系统层。

</div>

</div>

<aside class="translator-note edition-note" id="lh-note-77">

<div class="bilingual-unit">

<div lang="en">

**Editor’s note · Deleting files and reclaiming blocks**　This example concerns ordinary file deletion. A supported filesystem can reclaim some space through TRIM. Valid snapshots may still reference the blocks. See [filesystem TRIM in 1.6.1](https://longhorn.io/docs/archives/1.6.1/nodes-and-volumes/volumes/trim-filesystem/).

</div>

<div lang="zh-CN">

**译注 · 删除文件与回收块**　这一例子讨论普通删除。文件系统支持并执行 TRIM 后，部分空间可以回收。仍被有效快照引用的块有额外限制，见 [1.6.1 文件系统 TRIM](https://longhorn.io/docs/archives/1.6.1/nodes-and-volumes/volumes/trim-filesystem/)。

</div>

</div>

</aside>

<div class="bilingual-unit">

<div lang="en">

For more introductions about the volume-size related concepts, see this [doc](https://longhorn.io/docs/archives/1.6.1/nodes-and-volumes/volumes/volume-size/) for more details.

</div>

<div lang="zh-CN">

关于卷大小相关概念的进一步介绍，请参阅[这份文档](https://longhorn.io/docs/archives/1.6.1/nodes-and-volumes/volumes/volume-size/)。

</div>

</div>

### 2.2. Reverting Volumes in Maintenance Mode｜2.2. 在维护模式下回退卷

<div class="bilingual-unit">

<div lang="en">

When a volume is attached from the Longhorn UI, there is a checkbox for Maintenance mode. It’s mainly used to revert a volume from a snapshot.

</div>

<div lang="zh-CN">

从 Longhorn UI 挂接卷时，可以勾选维护模式。该模式主要用于将卷回退到某个快照。

</div>

</div>

<div class="bilingual-unit">

<div lang="en">

The option will result in attaching the volume without enabling the frontend (block device or iSCSI), to make sure no one can access the volume data when the volume is attached.

</div>

<div lang="zh-CN">

勾选此选项后，挂接卷时不会启用前端（块设备或 iSCSI），从而确保在卷处于挂接状态时无人能访问卷中的数据。

</div>

</div>

<div class="bilingual-unit">

<div lang="en">

After v0.6.0, the snapshot reverting operation required the volume to be in maintenance mode. This is because if the block device’s content is modified while the volume is mounted or being used, it will cause filesystem corruption.

</div>

<div lang="zh-CN">

自 v0.6.0 之后，执行快照回退操作时，卷必须处于维护模式。这是因为卷在挂载或使用期间，如果底层块设备的内容被修改，就会造成文件系统损坏。

</div>

</div>

<div class="bilingual-unit">

<div lang="en">

It’s also useful to inspect the volume state without worrying about the data being accessed by accident.

</div>

<div lang="zh-CN">

如需检查卷的状态，又不希望有人意外访问数据，维护模式也很有用。

</div>

</div>

### 2.3. Replicas｜2.3. 副本

<div class="bilingual-unit">

<div lang="en">

Each replica contains a chain of snapshots of a Longhorn volume. A snapshot is like a layer of an image, with the oldest snapshot used as the base layer, and newer snapshots on top. Data is only included in a new snapshot if it overwrites data in an older snapshot. Together, a chain of snapshots shows the current state of the data.

</div>

<div lang="zh-CN">

每个副本都包含 Longhorn 卷的一条快照链。一个快照就像镜像的一层，最早的快照作为基础层，较新的快照依次叠在上面。只有覆盖了旧快照中数据的内容才会纳入新快照。整条快照链合起来反映数据的当前状态。

</div>

</div>

<aside class="translator-note edition-note" id="lh-note-85">

<div class="bilingual-unit">

<div lang="en">

**Editor’s note · First writes also count**　An overwrite illustrates how a difference is recorded. Writing to a previously empty block also changes the volume. A read must find the latest valid data at the requested offset.

</div>

<div lang="zh-CN">

**译注 · 新写入的块也要保留**　这里用覆盖写来说明差分。首次写入原先为空的块也会改变卷的内容。结合下文的读索引看，读取某个位置时要找该位置最新的有效数据。

</div>

</div>

</aside>

<div class="bilingual-unit">

<div lang="en">

For each Longhorn volume, multiple replicas of the volume should run in the Kubernetes cluster, each on a separate node. All replicas are treated the same, and the Longhorn Engine always runs on the same node as the pod, which is also the consumer of the volume. In that way, we make sure that even if the Pod is down, the Engine can be moved to another Pod and your service will continue undisrupted.

</div>

<div lang="zh-CN">

对于每个 Longhorn 卷，Kubernetes 集群中都应运行该卷的多个副本，每个副本位于不同的节点上。所有副本地位相同，Longhorn Engine 则始终与使用卷的 Pod 运行在同一节点上。这样，即使 Pod 停止运行，引擎也可以迁移到另一个 Pod，确保服务持续运行。

</div>

</div>

<div class="bilingual-unit">

<div lang="en">

The default replica count can be changed in the [settings.](https://longhorn.io/docs/archives/1.6.1/references/settings/#default-replica-count) When a volume is attached, the replica count for the volume can be changed in the UI.

</div>

<div lang="zh-CN">

可以在[设置](https://longhorn.io/docs/archives/1.6.1/references/settings/#default-replica-count)中更改默认副本数。卷处于挂接状态时，可以在 UI 中更改该卷的副本数。

</div>

</div>

<div class="bilingual-unit">

<div lang="en">

If the current healthy replica count is less than specified replica count, Longhorn will start rebuilding new replicas.

</div>

<div lang="zh-CN">

如果当前健康副本数少于指定的副本数，Longhorn 就会开始重建新副本。

</div>

</div>

<div class="bilingual-unit">

<div lang="en">

If the current healthy replica count is more than the specified replica count, Replica Auto Balance and Data Locality are disabled, Longhorn will do nothing. In this situation, if a replica fails or is deleted, Longhorn won’t start rebuilding new replicas unless the healthy replica count dips below the specified replica count. If Replica Auto Balance or Data Locality are set, Longhorn might delete one of the replicas.

</div>

<div lang="zh-CN">

如果当前健康副本数多于指定的副本数，且副本自动均衡和数据本地性都已禁用，Longhorn 就不会采取任何操作。在这种情况下，即使有副本故障或被删除，Longhorn 也要等到健康副本数低于指定值才会开始重建新副本。如果设置了副本自动均衡或数据本地性，Longhorn 可能会删除其中一个副本。

</div>

</div>

<div class="bilingual-unit">

<div lang="en">

Longhorn replicas are built using Linux [sparse files,](https://en.wikipedia.org/wiki/Sparse_file) which support thin provisioning.

</div>

<div lang="zh-CN">

Longhorn 使用支持精简置备的 Linux [稀疏文件](https://en.wikipedia.org/wiki/Sparse_file)构建副本。

</div>

</div>

#### 2.3.1. How Read and Write Operations Work for Replicas｜2.3.1. 副本的读写原理

<div class="bilingual-unit">

<div lang="en">

When data is read from a replica of a volume, if the data can be found in the live data, then that data is used. If not, the newest snapshot will be read. If the data is not found in the newest snapshot, the next-oldest snapshot is read, and so on, until the oldest snapshot is read.

</div>

<div lang="zh-CN">

从卷的某个副本读取数据时，如果能在当前可写层（live data）中找到所需数据，就使用该数据。否则，先读最新的快照。如果在最新快照里找不到，就读取次新的快照，依此类推，直至读到最早的快照。

</div>

</div>

<div class="bilingual-unit">

<div lang="en">

When you take a snapshot, a [differencing](https://en.wikipedia.org/wiki/Data_differencing) disk is created. As the number of snapshots grows, the differencing disk chain (also called a chain of snapshots) could get quite long. To improve read performance, Longhorn therefore maintains a read index that records which differencing disk holds valid data for each 4K block of storage.

</div>

<div lang="zh-CN">

创建快照时会创建一个[差分](https://en.wikipedia.org/wiki/Data_differencing)磁盘。随着快照数增加，差分磁盘链（也称为快照链）可能变得很长。为提高读取性能，Longhorn 维护了一份读索引，记录每个 4K 存储块的有效数据位于哪个差分磁盘上。

</div>

</div>

<div class="bilingual-unit">

<div lang="en">

In the following figure, the volume has eight blocks. The read index has eight entries and is filled up lazily as read operations take place.

</div>

<div lang="zh-CN">

下图中的卷有八个块。读索引也有八个条目，随着读操作发生才按需逐项填充。

</div>

</div>

<div class="bilingual-unit">

<div lang="en">

A write operation resets the read index, causing it to point to the live data. The live data consists of data at some indices and empty space in other indices.

</div>

<div lang="zh-CN">

写操作会重置相应的读索引条目，使其指向当前可写层。在当前可写层中，一些索引位置有数据，另一些位置为空。

</div>

</div>

<div class="bilingual-unit">

<div lang="en">

Beyond the read index, we currently do not maintain additional metadata to indicate which blocks are used.

</div>

<div lang="zh-CN">

除了读索引，我们目前不再维护额外的元数据来标明哪些块已经使用。

</div>

</div>

<figure id="lh-figure-2">

<p lang="zh-CN"><strong>英文原图 · 图 2</strong></p>

[![读索引记录各个数据块最新版本的位置](/reposts/0306/read-index.png)](/reposts/0306/read-index.png)

<p lang="zh-CN"><strong>中文改绘</strong> · ImageGen</p>

[![中文改绘：读索引记录各个数据块最新版本的位置](/reposts/0306/longhorn-bilingual-01-02-zh.png)](/reposts/0306/longhorn-bilingual-01-02-zh.png)

</figure>

<div class="bilingual-unit bilingual-caption">

<div lang="en">

**Figure 2. How the Read Index Keeps Track of Which Snapshot Holds the Most Recent Data**

</div>

<div lang="zh-CN">

**图 2　读索引如何跟踪最新数据所在的快照**

</div>

</div>

<aside class="translator-note figure-guide">

<div class="bilingual-unit">

<div lang="en">

**Reading the figure**　Read index 0 points to the newest snapshot. Entries 2, 3 and 4 point to the oldest. Entries 1, 5, 6 and 7 point to live data. The green line shows the previous target of entry 5, before the overwrite.

</div>

<div lang="zh-CN">

**读图**　读索引第 0 项从最新快照取数，第 2、3、4 项从最早的快照取数。第 1、5、6、7 项指向当前可写层（图中的“实时数据”）。绿色连线代表第 5 项覆盖写之前的旧指向。

</div>

</div>

</aside>

<div class="bilingual-unit">

<div lang="en">

The figure above is color-coded to show which blocks contain the most recent data according to the read index, and the source of the latest data is also listed in the table below:

</div>

<div lang="zh-CN">

上图用颜色区分读索引所指示的、包含最新数据的块。下表也列出了各块最新数据的来源。

</div>

</div>

| <span lang="en">Read Index</span><br><span lang="zh-CN">读索引</span> | <span lang="en">Source of the latest data</span><br><span lang="zh-CN">最新数据的来源</span> |
| --- | --- |
| 0 | <span lang="en">Newest snapshot</span><br><span lang="zh-CN">最新快照</span> |
| 1 | <span lang="en">Live data</span><br><span lang="zh-CN">当前可写层</span> |
| 2 | <span lang="en">Oldest snapshot</span><br><span lang="zh-CN">最早的快照</span> |
| 3 | <span lang="en">Oldest snapshot</span><br><span lang="zh-CN">最早的快照</span> |
| 4 | <span lang="en">Oldest snapshot</span><br><span lang="zh-CN">最早的快照</span> |
| 5 | <span lang="en">Live data</span><br><span lang="zh-CN">当前可写层</span> |
| 6 | <span lang="en">Live data</span><br><span lang="zh-CN">当前可写层</span> |
| 7 | <span lang="en">Live data</span><br><span lang="zh-CN">当前可写层</span> |

<div class="bilingual-unit">

<div lang="en">

Note that as the green arrow shows in the figure above, Index 5 of the read index previously pointed to the second-oldest snapshot as the source of the most recent data, then it changed to point to the the live data when the 4K block of storage at Index 5 was overwritten by the live data.

</div>

<div lang="zh-CN">

请注意上图中的绿色箭头。读索引的第 5 项原本指向第二早的快照，表示最新数据来自该快照。索引 5 处的 4K 存储块被当前可写层覆盖后，该条目就改为指向当前可写层。

</div>

</div>

<div class="bilingual-unit">

<div lang="en">

The read index is kept in memory and consumes one byte for each 4K block. The byte-sized read index means you can take as many as 254 snapshots for each volume.

</div>

<div lang="zh-CN">

读索引保存在内存中，每个 4K 块占用一个字节。由于读索引条目只有一个字节，每个卷最多可以创建 254 个快照。

</div>

</div>

<div class="bilingual-unit">

<div lang="en">

The read index consumes a certain amount of in-memory data structure for each replica. A 1 TB volume, for example, consumes 256 MB of in-memory read index.

</div>

<div lang="zh-CN">

读索引会为每个副本占用一定的内存。例如，一个 1 TB 卷的读索引要占用 256 MB 内存。

</div>

</div>

<aside class="translator-note edition-note" id="lh-note-101">

<div class="bilingual-unit">

<div lang="en">

**Editor’s note · Two different snapshot limits**　The 254 figure comes from the encoding of the read index. The configurable global snapshot count in [Longhorn 1.6.1](https://longhorn.io/docs/archives/1.6.1/snapshots-and-backups/snapshot-space-management/) ranges from 2 to 250.

</div>

<div lang="zh-CN">

**译注 · 254 和 250 的口径**　254 来自上文对读索引编码的描述。配置快照限制时，请查阅 [1.6.1 快照空间管理](https://longhorn.io/docs/archives/1.6.1/snapshots-and-backups/snapshot-space-management/)，其中全局快照数量上限的可设范围为 2 至 250。

</div>

</div>

</aside>

#### 2.3.2 How New Replicas are Added｜2.3.2 如何添加新副本

<div class="bilingual-unit">

<div lang="en">

When a new replica is added, the existing replicas are synced to the new replica. The first replica is created by taking a new snapshot from the live data.

</div>

<div lang="zh-CN">

添加新副本时，系统会把已有副本的数据同步到新副本。创建第一个副本的方式是对当前可写层拍摄一个新快照。

</div>

</div>

<div class="bilingual-unit">

<div lang="en">

The following steps show a more detailed breakdown of how Longhorn adds new replicas:

</div>

<div lang="zh-CN">

下面分步骤说明 Longhorn 如何添加新副本。

</div>

</div>

1. <div class="bilingual-unit">

   <div lang="en">

   The Longhorn Engine is paused.

   </div>

   <div lang="zh-CN">

   暂停 Longhorn Engine。

   </div>

   </div>

2. <div class="bilingual-unit">

   <div lang="en">

   Let’s say that the chain of snapshots within the replica consists of the live data and a snapshot. When the new replica is created, the live data becomes the newest (second) snapshot and a new, blank version of live data is created.

   </div>

   <div lang="zh-CN">

   假设副本内的快照链由当前可写层和一个快照组成。创建新副本时，当前可写层变为最新的快照（即第二个快照），系统再创建一个空白的新可写层。

   </div>

   </div>

3. <div class="bilingual-unit">

   <div lang="en">

   The new replica is created in WO (write-only) mode.

   </div>

   <div lang="zh-CN">

   以 WO（只写）模式创建新副本。

   </div>

   </div>

4. <div class="bilingual-unit">

   <div lang="en">

   The Longhorn Engine is unpaused.

   </div>

   <div lang="zh-CN">

   恢复 Longhorn Engine 的运行。

   </div>

   </div>

5. <div class="bilingual-unit">

   <div lang="en">

   All the snapshots are synced.

   </div>

   <div lang="zh-CN">

   同步所有快照。

   </div>

   </div>

6. <div class="bilingual-unit">

   <div lang="en">

   The new replica is set to RW (read-write) mode.

   </div>

   <div lang="zh-CN">

   将新副本设为 RW（读写）模式。

   </div>

   </div>

#### 2.3.3. How Faulty Replicas are Rebuilt｜2.3.3. 如何重建故障副本

<div class="bilingual-unit">

<div lang="en">

Longhorn will always try to maintain at least given number of healthy replicas for each volume.

</div>

<div lang="zh-CN">

Longhorn 始终会尽量让每个卷的健康副本数不低于指定值。

</div>

</div>

<div class="bilingual-unit">

<div lang="en">

When the controller detects failures in one of its replicas, it marks the replica as being in an error state. The Longhorn Manager is responsible for initiating and coordinating the process of rebuilding the faulty replica.

</div>

<div lang="zh-CN">

控制器检测到某个副本出现故障后，会将该副本标记为错误状态。Longhorn Manager 负责发起和协调整个故障副本重建过程。

</div>

</div>

<div class="bilingual-unit">

<div lang="en">

To rebuild the faulty replica, the Longhorn Manager creates a blank replica and calls the Longhorn Engine to add the blank replica into the volume’s replica set.

</div>

<div lang="zh-CN">

为了重建故障副本，Longhorn Manager 会创建一个空白副本，再调用 Longhorn Engine 将这个空白副本加入卷的副本集合。

</div>

</div>

<div class="bilingual-unit">

<div lang="en">

To add the blank replica, the Engine performs the following operations:

</div>

<div lang="zh-CN">

为了添加空白副本，引擎会执行以下操作。

</div>

</div>

1. <div class="bilingual-unit">

   <div lang="en">

   Pauses all read and write operations.

   </div>

   <div lang="zh-CN">

   暂停所有读写操作。

   </div>

   </div>

2. <div class="bilingual-unit">

   <div lang="en">

   Adds the blank replica in WO (write-only) mode.

   </div>

   <div lang="zh-CN">

   以 WO（只写）模式加入空白副本。

   </div>

   </div>

3. <div class="bilingual-unit">

   <div lang="en">

   Takes a snapshot of all existing replicas, which will now have a blank differencing disk at its head.

   </div>

   <div lang="zh-CN">

   为所有已有副本拍摄快照。此时，每个已有副本的链头都会出现一块空白的差分磁盘。

   </div>

   </div>

4. <div class="bilingual-unit">

   <div lang="en">

   Unpauses all read and write operations. Only write operations will be dispatched to the newly added replica.

   </div>

   <div lang="zh-CN">

   恢复所有读写操作。新加入的副本只会收到写操作。

   </div>

   </div>

5. <div class="bilingual-unit">

   <div lang="en">

   Starts a background process to sync all but the most recent differencing disk from a good replica to the blank replica.

   </div>

   <div lang="zh-CN">

   启动后台进程，将一个健康副本中除最新差分磁盘以外的所有差分磁盘同步到空白副本。

   </div>

   </div>

6. <div class="bilingual-unit">

   <div lang="en">

   After the sync completes, all replicas now have consistent data, and the volume manager sets the new replica to RW (read-write) mode.

   </div>

   <div lang="zh-CN">

   同步完成后，所有副本的数据便已一致。卷管理器将新副本设为 RW（读写）模式。

   </div>

   </div>

<div class="bilingual-unit">

<div lang="en">

Finally, the Longhorn Manager calls the Longhorn Engine to remove the faulty replica from its replica set.

</div>

<div lang="zh-CN">

最后，Longhorn Manager 调用 Longhorn Engine，从副本集合中移除故障副本。

</div>

</div>

### 2.4. Snapshots｜2.4. 快照

<div class="bilingual-unit">

<div lang="en">

The snapshot feature enables a volume to be reverted back to a certain point in history. Backups in secondary storage can also be built from a snapshot.

</div>

<div lang="zh-CN">

快照功能可以把卷回退到过去的某个时间点。也可以用快照在二级存储中创建备份。

</div>

</div>

<div class="bilingual-unit">

<div lang="en">

When a volume is restored from a snapshot, it reflects the state of the volume at the time the snapshot was created.

</div>

<div lang="zh-CN">

从快照恢复卷后，卷呈现的是创建该快照时的状态。

</div>

</div>

<div class="bilingual-unit">

<div lang="en">

The snapshot feature is also a part of Longhorn’s rebuilding process. Every time Longhorn detects a replica is down, it will automatically take a (system) snapshot and start rebuilding it on another node.

</div>

<div lang="zh-CN">

快照功能也是 Longhorn 重建流程的一部分。每当 Longhorn 检测到一个副本停止运行，就会自动拍摄一个系统快照，并开始在另一个节点上重建该副本。

</div>

</div>

#### 2.4.1. How Snapshots Work｜2.4.1. 快照的工作原理

<div class="bilingual-unit">

<div lang="en">

A snapshot is like a layer of an image, with the oldest snapshot used as the base layer, and newer snapshots on top. Data is only included in a new snapshot if it overwrites data in an older snapshot. Together, a chain of snapshots shows the current state of the data. For a more detailed breakdown of how data is read from a replica, refer to the section on [read and write operations for replicas.](#231-how-read-and-write-operations-work-for-replicas)

</div>

<div lang="zh-CN">

快照就像镜像的一层，最早的快照作为基础层，较新的快照依次叠在上面。只有覆盖了旧快照中数据的内容才会纳入新快照。整条快照链合起来反映数据的当前状态。有关如何从副本读取数据的详细分解，请参阅[副本的读写原理](#231-how-read-and-write-operations-work-for-replicas)一节。

</div>

</div>

<div class="bilingual-unit">

<div lang="en">

Snapshots cannot change after they are created, unless a snapshot is deleted, in which case its changes are conflated with the next most recent snapshot. New data is always written to the live version. New snapshots are always created from live data.

</div>

<div lang="zh-CN">

快照创建后无法更改。唯一的例外是删除快照，此时该快照中的变更会合并到比它新一级的快照中。新数据始终写入当前可写层，新快照也始终从当前可写层创建。

</div>

</div>

<div class="bilingual-unit">

<div lang="en">

To create a new snapshot, the live data becomes the newest snapshot. Then a new, blank version of the live data is created, taking the place of the old live data.

</div>

<div lang="zh-CN">

创建新快照时，当前可写层变成最新的快照。随后，系统创建一个空白的新可写层，取代原来的可写层。

</div>

</div>

#### 2.4.2. Recurring Snapshots｜2.4.2. 定期快照

<div class="bilingual-unit">

<div lang="en">

To reduce the space taken by snapshots, user can schedule a recurring snapshot or backup with a number of snapshots to retain, which will automatically create a new snapshot/backup on schedule, then clean up for any excessive snapshots/backups.

</div>

<div lang="zh-CN">

为了减少快照占用的空间，用户可以安排定期执行的快照或备份任务，指定保留的快照数量。系统会按计划自动创建新快照或备份，然后清理超出保留数量的快照或备份。

</div>

</div>

#### 2.4.3. Deleting Snapshots｜2.4.3. 删除快照

<div class="bilingual-unit">

<div lang="en">

Unwanted snapshots can be manually deleted through the UI. Any system generated snapshots will be automatically marked for deletion if the deletion of any snapshot was triggered.

</div>

<div lang="zh-CN">

可以通过 UI 手动删除不再需要的快照。一旦触发了任意快照的删除操作，所有由系统生成的快照都会自动标记为待删除。

</div>

</div>

<div class="bilingual-unit">

<div lang="en">

In Longhorn, the latest snapshot cannot be deleted. This is because whenever a snapshot is deleted, Longhorn will conflate its content with the next snapshot, so that the next and later snapshot retains the correct content.

</div>

<div lang="zh-CN">

在 Longhorn 中，无法直接删除最新快照。每次删除快照时，Longhorn 都会将其内容合并到下一个快照中，以确保下一个快照及其之后的快照都保留正确的内容。

</div>

</div>

<div class="bilingual-unit">

<div lang="en">

But Longhorn cannot do that for the latest snapshot since there is no more recent snapshot to be conflated with the deleted snapshot. The next “snapshot” of the latest snapshot is the live volume (volume-head), which is being read/written by the user at the moment, so the conflation process cannot happen.

</div>

<div lang="zh-CN">

对于最新快照，Longhorn 无法这样做，因为已经没有更新的快照可以接收待删除快照的内容。最新快照的下一个“快照”就是当前正在使用的卷（卷头，volume-head）。用户此刻还在对它进行读写，所以无法执行合并。

</div>

</div>

<div class="bilingual-unit">

<div lang="en">

Instead, the latest snapshot will be marked as removed, and it will be cleaned up next time when possible.

</div>

<div lang="zh-CN">

因此，最新快照会先标记为已移除，等到下一次条件允许时再清理。

</div>

</div>

<div class="bilingual-unit">

<div lang="en">

To clean up the latest snapshot, a new snapshot can be created, then the previous “latest” snapshot can be removed.

</div>

<div lang="zh-CN">

要清理最新快照，可以先创建一个新快照，这样就能移除之前那个“最新”快照了。

</div>

</div>

#### 2.4.4. Storing Snapshots｜2.4.4. 快照的存储位置

<div class="bilingual-unit">

<div lang="en">

Snapshots are stored locally, as a part of each replica of a volume. They are stored on the disk of the nodes within the Kubernetes cluster. Snapshots are stored in the same location as the volume data on the host’s physical disk.

</div>

<div lang="zh-CN">

快照是卷的每个副本的一部分，保存在本地，位于 Kubernetes 集群内各节点的磁盘上。在主机的物理磁盘上，快照与卷数据存放在同一位置。

</div>

</div>

#### 2.4.5. Crash Consistency｜2.4.5. 崩溃一致性

<div class="bilingual-unit">

<div lang="en">

Longhorn is a crash-consistent block storage solution.

</div>

<div lang="zh-CN">

Longhorn 是一种提供崩溃一致性的块存储方案。

</div>

</div>

<div class="bilingual-unit">

<div lang="en">

It’s normal for the OS to keep content in the cache before writing into the block layer. This means that if all of the replicas are down, then Longhorn may not contain the changes that occurred immediately before the shutdown, because the content was kept in the OS-level cache and wasn’t yet transferred to the Longhorn system.

</div>

<div lang="zh-CN">

操作系统通常会先把内容放在缓存里，再写入块层。这意味着，如果所有副本都停止运行，Longhorn 可能还没有保存停机前最后一刻发生的变更，因为这些内容还在操作系统的缓存中，尚未传到 Longhorn 系统。

</div>

</div>

<div class="bilingual-unit">

<div lang="en">

This problem is similar to problems that could happen if your desktop computer shuts down due to a power outage. After resuming the power, you may find some corrupted files in the hard drive.

</div>

<div lang="zh-CN">

这与台式机突然断电关机时可能出现的问题类似。恢复供电后，你可能会发现硬盘上的一些文件已经损坏。

</div>

</div>

<div class="bilingual-unit">

<div lang="en">

To force the data to be written to the block layer at any given moment, the sync command can be manually run on the node, or the disk can be unmounted. The OS would write the content from the cache to the block layer in either situation.

</div>

<div lang="zh-CN">

如果希望在某个时刻强制将数据写入块层，可以在节点上手动执行 sync 命令，也可以卸载磁盘。无论采用哪种方式，操作系统都会将缓存中的内容写入块层。

</div>

</div>

<div class="bilingual-unit">

<div lang="en">

Longhorn runs the sync command automatically before creating a snapshot.

</div>

<div lang="zh-CN">

Longhorn 会在创建快照之前自动执行 sync 命令。

</div>

</div>

<aside class="translator-note edition-note" id="lh-note-146">

<div class="bilingual-unit">

<div lang="en">

**Editor’s note · Scope of consistency**　The `sync` command flushes operating system buffers. It cannot by itself establish that a database has coordinated its transactions or that snapshots of multiple volumes represent the same application-level point in time.

</div>

<div lang="zh-CN">

**译注 · 一致性的范围**　这里的 `sync` 针对操作系统缓存。单凭这一步，无法证明数据库已完成事务层面的协调，也无法证明多个卷的快照对应同一个业务时间点。

</div>

</div>

</aside>

## 3. Backups and Secondary Storage｜3. 备份与二级存储

<div class="bilingual-unit">

<div lang="en">

A backup is an object in the backupstore, which is an NFS or S3 compatible object store external to the Kubernetes cluster. Backups provide a form of secondary storage so that even if your Kubernetes cluster becomes unavailable, your data can still be retrieved.

</div>

<div lang="zh-CN">

备份是备份存储库（backupstore）中的一个对象。备份存储库位于 Kubernetes 集群之外，使用 NFS 或兼容 S3 的对象存储。备份提供了一种二级存储方式，即使 Kubernetes 集群不可用，你仍能取回数据。

</div>

</div>

<div class="bilingual-unit">

<div lang="en">

Because the volume replication is synchronized, and because of network latency, it is hard to do cross-region replication. The backupstore is also used as a medium to address this problem.

</div>

<div lang="zh-CN">

卷采用同步复制，加上网络延迟的影响，跨地域复制很难实现。备份存储库还可以作为解决这个问题的中介。

</div>

</div>

<div class="bilingual-unit">

<div lang="en">

When the backup target is configured in the Longhorn settings, Longhorn can connect to the backupstore and show you a list of existing backups in the Longhorn UI.

</div>

<div lang="zh-CN">

在 Longhorn 设置中配置备份目标后，Longhorn 就能连接备份存储库，并在 Longhorn UI 中列出现有备份。

</div>

</div>

<div class="bilingual-unit">

<div lang="en">

If Longhorn runs in a second Kubernetes cluster, it can also sync disaster recovery volumes to the backups in secondary storage, so that your data can be recovered more quickly in the second Kubernetes cluster.

</div>

<div lang="zh-CN">

如果在第二个 Kubernetes 集群中也运行 Longhorn，还可以让其中的灾难恢复卷与二级存储中的备份保持同步，从而在第二个 Kubernetes 集群中更快地恢复数据。

</div>

</div>

### 3.1. How Backups Work｜3.1. 备份的工作原理

<div class="bilingual-unit">

<div lang="en">

A backup is created using one snapshot as a source, so that it reflects the state of the volume’s data at the time that the snapshot was created. A backup is stored remotely outside of the cluster.

</div>

<div lang="zh-CN">

创建备份时使用一个快照作为数据源，因此备份反映的是创建该快照时卷中数据的状态。备份远程存放在集群之外。

</div>

</div>

<div class="bilingual-unit">

<div lang="en">

By contrast to a snapshot, a backup can be thought of as a flattened version of a chain of snapshots. Similar to the way that information is lost when a layered image is converted to a flat image, data is also lost when a chain of snapshots is converted to a backup. In both conversions, any overwritten data would be lost.

</div>

<div lang="zh-CN">

可以把备份看作将一条快照链合并为单层的结果。把多图层图像合并为单层图像会丢失一些信息，将快照链转换为备份也会丢失一些数据。这两种转换都会舍弃已被覆盖的数据。

</div>

</div>

<div class="bilingual-unit">

<div lang="en">

Because backups don’t contain snapshots, they don’t contain the history of changes to the volume data. After you restore a volume from a backup, the volume initially contains one snapshot. This snapshot is a conflated version of all the snapshots in the original chain, and it reflects the live data of the volume at the time at the time the backup was created.

</div>

<div lang="zh-CN">

备份不包含快照，所以也不包含卷数据的变更历史。从备份恢复出来的卷最初只有一个快照。这个快照由原快照链中的所有快照合并而成，反映了创建备份时卷中的当前数据。

</div>

</div>

<div class="bilingual-unit">

<div lang="en">

While snapshots can be hundreds of gigabytes, backups are made of 2 MB files.

</div>

<div lang="zh-CN">

一个快照可能有数百 GB，而备份由一个个 2 MB 的文件组成。

</div>

</div>

<div class="bilingual-unit">

<div lang="en">

Each new backup of the same original volume is incremental, detecting and transmitting the changed blocks between snapshots. This is a relatively easy task because each snapshot is a [differencing](https://en.wikipedia.org/wiki/Data_differencing) file and only stores the changes from the last snapshot. This design also means that if no blocks have changed and a backup is taken, that backup in the backupstore will show as 0 bytes. However if you were to restore from that backup it would still contain the full volume data, since it would restore the necessary blocks already present on the backupstore, that are required for a backup.

</div>

<div lang="zh-CN">

对同一个原始卷，每次新建备份都采用增量方式，检测并传输两次快照之间发生变化的数据块。由于每个快照都是一个[差分文件](https://en.wikipedia.org/wiki/Data_differencing)，只存放上一次快照以来的变更，这一过程相对简单。这种设计还意味着，如果没有任何数据块发生变化，此时创建的备份在备份存储库中会显示为 0 字节。不过，从这个备份恢复时仍可得到完整的卷数据，因为恢复过程会取回备份存储库中已有的、该备份所需的各个数据块。

</div>

</div>

<div class="bilingual-unit">

<div lang="en">

To avoid storing a very large number of small blocks of storage, Longhorn performs backup operations using 2 MB blocks. That means that, if any 4K block in a 2MB boundary is changed, Longhorn will back up the entire 2MB block. This offers the right balance between manageability and efficiency.

</div>

<div lang="zh-CN">

为了避免存储数量庞大的小数据块，Longhorn 以 2 MB 为单位执行备份。也就是说，只要一个 2 MB 范围内的任意一个 4K 块发生变化，Longhorn 就会备份整个 2 MB 的块。这样的粒度在可管理性与效率之间取得了适当的平衡。

</div>

</div>

<figure id="lh-figure-3">

<p lang="zh-CN"><strong>英文原图 · 图 3</strong></p>

[![主存储中的快照和二级存储中的备份之间的关系](/reposts/0306/longhorn-backup-creation.png)](/reposts/0306/longhorn-backup-creation.png)

<p lang="zh-CN"><strong>中文改绘</strong> · ImageGen</p>

[![中文改绘：主存储中的快照和二级存储中的备份之间的关系](/reposts/0306/longhorn-bilingual-01-03-zh.png)](/reposts/0306/longhorn-bilingual-01-03-zh.png)

</figure>

<div class="bilingual-unit bilingual-caption">

<div lang="en">

**Figure 3. The Relationship between Backups in Secondary Storage and Snapshots in Primary Storage**

</div>

<div lang="zh-CN">

**图 3　二级存储中的备份与主存储中的快照之间的关系**

</div>

</div>

<aside class="translator-note figure-guide">

<div class="bilingual-unit">

<div lang="en">

**Reading the figure**　Backups move from primary storage to the external store on the left. Restores move in the opposite direction. The two backups reference the same blue block and one common green block.

</div>

<div lang="zh-CN">

**读图**　向左是把主存储中的快照备份到外部存储，向右是从外部恢复。两份备份共同引用一个蓝块和一个绿块。

</div>

</div>

</aside>

<div class="bilingual-unit">

<div lang="en">

The above figure describes how backups are created from snapshots in Longhorn:

</div>

<div lang="zh-CN">

上图展示了 Longhorn 如何从快照创建备份。

</div>

</div>

- <div class="bilingual-unit">

  <div lang="en">

  The Primary Storage side of the diagram shows one replica of a Longhorn volume in the Kubernetes cluster. The replica consists of a chain of four snapshots. In order from newest to oldest, the snapshots are Live Data, snap3, snap2, and snap1.

  </div>

  <div lang="zh-CN">

  图中主存储一侧展示了 Kubernetes 集群中某个 Longhorn 卷的一个副本。该副本包含一条由四个快照组成的链，从新到旧分别是当前可写层（Live Data）、snap3、snap2 和 snap1。

  </div>

  </div>

- <div class="bilingual-unit">

  <div lang="en">

  The Secondary Storage side of the diagram shows two backups in an external object storage service such as S3.

  </div>

  <div lang="zh-CN">

  二级存储一侧展示了 S3 等外部对象存储服务中的两个备份。

  </div>

  </div>

- <div class="bilingual-unit">

  <div lang="en">

  In Secondary Storage, the color coding for backup-from-snap2 shows that it includes both the blue change from snap1 and the green changes from snap2. No changes from snap2 overwrote the data in snap1, therefore the changes from both snap1 and snap2 are both included in backup-from-snap2.

  </div>

  <div lang="zh-CN">

  在二级存储中，backup-from-snap2 的颜色标记表明，它既包含 snap1 中蓝色的变更，也包含 snap2 中绿色的变更。snap2 中的变更没有覆盖 snap1 中的任何数据，因此这两个快照的变更都保存在 backup-from-snap2 中。

  </div>

  </div>

- <div class="bilingual-unit">

  <div lang="en">

  The backup named backup-from-snap3 reflects the state of the volume’s data at the time that snap3 was created. The color coding and arrows indicate that backup-from-snap3 contains all of the dark red changes from snap3, but only one of the green changes from snap2. This is because one of the red changes in snap3 overwrote one of the green changes in snap2. This illustrates how backups don’t include the full history of change, because they conflate snapshots with the snapshots that came before them.

  </div>

  <div lang="zh-CN">

  名为 backup-from-snap3 的备份反映创建 snap3 时卷中数据的状态。颜色和箭头表明，backup-from-snap3 包含 snap3 中全部深红色的变更，却只包含 snap2 中的一处绿色变更。原因是 snap3 中的一处红色变更覆盖了 snap2 中的一处绿色变更。这说明备份没有保留完整的变更历史，因为它会将快照与之前的快照合并。

  </div>

  </div>

- <div class="bilingual-unit">

  <div lang="en">

  Each backup maintains its own set of 2 MB blocks. Each 2 MB block is backed up only once. The two backups share one green block and one blue block.

  </div>

  <div lang="zh-CN">

  每个备份都维护着自己的一组 2 MB 数据块。每个 2 MB 数据块只备份一次。图中的两个备份共用一个绿色块和一个蓝色块。

  </div>

  </div>

<div class="bilingual-unit">

<div lang="en">

When a backup is deleted from the secondary storage, Longhorn does not delete all the blocks that it uses. Instead, it performs a garbage collection periodically to clean up unused blocks from secondary storage.

</div>

<div lang="zh-CN">

从二级存储中删除备份时，Longhorn 不会把该备份使用的所有数据块都删除。它会定期执行垃圾回收，清理二级存储中已不再使用的块。

</div>

</div>

<div class="bilingual-unit">

<div lang="en">

The 2 MB blocks for all backups belonging to the same volume are stored under a common directory and can therefore be shared across multiple backups.

</div>

<div lang="zh-CN">

同一个卷的所有备份所用的 2 MB 数据块都存放在同一个目录下，因此可以由多个备份共享。

</div>

</div>

<div class="bilingual-unit">

<div lang="en">

To save space, the 2 MB blocks that didn’t change between backups can be reused for multiple backups that share the same backup volume in secondary storage. Because checksums are used to address the 2 MB blocks, we achieve some degree of deduplication for the 2 MB blocks in the same volume.

</div>

<div lang="zh-CN">

为了节省空间，二级存储中属于同一个备份卷的多个备份可以复用备份期间没有变化的 2 MB 数据块。由于我们使用校验和来寻址这些块，同一个卷内的 2 MB 数据块在一定程度上也能实现去重。

</div>

</div>

<div class="bilingual-unit">

<div lang="en">

Volume-level metadata is stored in volume.cfg. The metadata files for each backup (e.g., snap2.cfg) are relatively small because they only contain the [offsets](https://en.wikipedia.org/wiki/Offset_(computer_science)) and [checksums](https://en.wikipedia.org/wiki/Checksum) of all the 2 MB blocks in the backup.

</div>

<div lang="zh-CN">

卷级元数据保存在 volume.cfg 中。每个备份的元数据文件（例如 snap2.cfg）都比较小，因为其中只包含该备份中所有 2 MB 数据块的[偏移量](https://en.wikipedia.org/wiki/Offset_(computer_science))和[校验和](https://en.wikipedia.org/wiki/Checksum)。

</div>

</div>

<div class="bilingual-unit">

<div lang="en">

Each 2 MB block (.blk file) is compressed.

</div>

<div lang="zh-CN">

每个 2 MB 数据块（.blk 文件）都经过压缩。

</div>

</div>

### 3.2. Recurring Backups｜3.2. 定期备份

<div class="bilingual-unit">

<div lang="en">

Backup operations can be scheduled using the recurring snapshot and backup feature, but they can also be done as needed.

</div>

<div lang="zh-CN">

可以通过定期快照和备份功能安排备份计划，也可以按需执行备份。

</div>

</div>

<div class="bilingual-unit">

<div lang="en">

It’s recommended to schedule recurring backups for your volumes. If a backupstore is not available, it’s recommended to have the recurring snapshot scheduled instead.

</div>

<div lang="zh-CN">

建议为卷安排定期备份。如果没有可用的备份存储库，建议改为安排定期快照。

</div>

</div>

<div class="bilingual-unit">

<div lang="en">

Backup creation involves copying the data through the network, so it will take time.

</div>

<div lang="zh-CN">

创建备份需要通过网络复制数据，因此需要一定时间。

</div>

</div>

### 3.3. Disaster Recovery Volumes｜3.3. 灾难恢复卷

<div class="bilingual-unit">

<div lang="en">

A disaster recovery (DR) volume is a special volume that stores data in a backup cluster in case the whole main cluster goes down. DR volumes are used to increase the resiliency of Longhorn volumes.

</div>

<div lang="zh-CN">

灾难恢复（DR）卷是一种特殊的卷。它把数据存放在备用集群中，以防整个主集群宕机。DR 卷用于提高 Longhorn 卷应对故障的能力。

</div>

</div>

<div class="bilingual-unit">

<div lang="en">

Because the main purpose of a DR volume is to restore data from backup, this type of volume doesn’t support the following actions before it is activated:

</div>

<div lang="zh-CN">

DR 卷的主要用途是从备份恢复数据，因此在激活之前不支持以下操作。

</div>

</div>

- <div class="bilingual-unit">

  <div lang="en">

  Creating, deleting, and reverting snapshots

  </div>

  <div lang="zh-CN">

  创建、删除和回退快照

  </div>

  </div>

- <div class="bilingual-unit">

  <div lang="en">

  Creating backups

  </div>

  <div lang="zh-CN">

  创建备份

  </div>

  </div>

- <div class="bilingual-unit">

  <div lang="en">

  Creating persistent volumes

  </div>

  <div lang="zh-CN">

  创建持久卷

  </div>

  </div>

- <div class="bilingual-unit">

  <div lang="en">

  Creating persistent volume claims

  </div>

  <div lang="zh-CN">

  创建持久卷申领

  </div>

  </div>

<div class="bilingual-unit">

<div lang="en">

A DR volume can be created from a volume’s backup in the backup store. After the DR volume is created, Longhorn will monitor its original backup volume and incrementally restore from the latest backup. A backup volume is an object in the backupstore that contains multiple backups of the same volume.

</div>

<div lang="zh-CN">

可以从备份存储库中某个卷的备份创建 DR 卷。创建 DR 卷后，Longhorn 会监视其源备份卷，以最新备份为基础进行增量恢复。备份卷是备份存储库中的一个对象，包含同一卷的多个备份。

</div>

</div>

<div class="bilingual-unit">

<div lang="en">

If the original volume in the main cluster goes down, the DR volume can be immediately activated in the backup cluster, so it can greatly reduce the time needed to restore the data from the backup store to the volume in the backup cluster.

</div>

<div lang="zh-CN">

如果主集群中的原始卷发生故障，可以立即在备用集群中激活 DR 卷，从而大大缩短从备份存储库将数据恢复到备用集群中卷上的时间。

</div>

</div>

<div class="bilingual-unit">

<div lang="en">

When a DR volume is activated, Longhorn will check the last backup of the original volume. If that backup has not already been restored, the restoration will be started, and the activate action will fail. Users need to wait for the restoration to complete before retrying.

</div>

<div lang="zh-CN">

激活 DR 卷时，Longhorn 会检查原始卷的最后一次备份。如果该备份尚未恢复，系统会启动恢复流程，本次激活操作将失败。用户需要等到恢复完成后再重试。

</div>

</div>

<div class="bilingual-unit">

<div lang="en">

The Backup Target in the Longhorn settings cannot be updated if any DR volumes exist.

</div>

<div lang="zh-CN">

只要还有 DR 卷存在，就不能更新 Longhorn 设置中的备份目标（Backup Target）。

</div>

</div>

<div class="bilingual-unit">

<div lang="en">

After a DR volume is activated, it becomes a normal Longhorn volume and it cannot be deactivated.

</div>

<div lang="zh-CN">

DR 卷激活后会变为普通的 Longhorn 卷，无法再取消激活。

</div>

</div>

### 3.4. Backupstore Update Intervals, RTO, and RPO｜3.4. 备份存储库更新间隔、RTO 与 RPO

<div class="bilingual-unit">

<div lang="en">

Typically incremental restoration is triggered by the periodic backup store update. Users can set backup store update interval in Setting - General - Backupstore Poll Interval.

</div>

<div lang="zh-CN">

通常，备份存储库的周期性更新会触发增量恢复。用户可以在 Setting → General → Backupstore Poll Interval 中设置备份存储库的更新间隔。

</div>

</div>

<div class="bilingual-unit">

<div lang="en">

Notice that this interval can potentially impact Recovery Time Objective (RTO). If it is too long, there may be a large amount of data for the disaster recovery volume to restore, which will take a long time.

</div>

<div lang="zh-CN">

请注意，这个间隔可能影响恢复时间目标（RTO）。间隔过长，灾难恢复卷可能有大量数据需要恢复，耗时也会很长。

</div>

</div>

<div class="bilingual-unit">

<div lang="en">

As for Recovery Point Objective (RPO), it is determined by recurring backup scheduling of the backup volume. If recurring backup scheduling for normal volume A creates a backup every hour, then the RPO is one hour. You can check [here](https://longhorn.io/docs/archives/1.6.1/snapshots-and-backups/scheduling-backups-and-snapshots/) to see how to set recurring backups in Longhorn.

</div>

<div lang="zh-CN">

至于恢复点目标（RPO），则取决于备份卷的定期备份计划。如果普通卷 A 的定期备份计划是每小时备份一次，那么 RPO 就是 1 小时。可在[此处](https://longhorn.io/docs/archives/1.6.1/snapshots-and-backups/scheduling-backups-and-snapshots/)查看如何在 Longhorn 中设置定期备份。

</div>

</div>

<div class="bilingual-unit">

<div lang="en">

The following analysis assumes that the volume creates a backup every hour, and that incrementally restoring data from one backup takes five minutes:

</div>

<div lang="zh-CN">

下面的分析假设每小时为卷创建一次备份，从一份备份增量恢复数据需要 5 分钟。

</div>

</div>

- <div class="bilingual-unit">

  <div lang="en">

  If the Backupstore Poll Interval is 30 minutes, then there will be at most one backup worth of data since the last restoration. The time for restoring one backup is five minutes, so the RTO would be five minutes.

  </div>

  <div lang="zh-CN">

  如果 Backupstore Poll Interval 为 30 分钟，那么自上次恢复后，最多会积累相当于一份备份的数据。恢复一份备份需要 5 分钟，因此 RTO 为 5 分钟。

  </div>

  </div>

- <div class="bilingual-unit">

  <div lang="en">

  If the Backupstore Poll Interval is 12 hours, then there will be at most 12 backups worth of data since last restoration. The time for restoring the backups is `5 * 12 = 60` minutes, so the RTO would be 60 minutes.

  </div>

  <div lang="zh-CN">

  如果 Backupstore Poll Interval 为 12 小时，那么自上次恢复后，最多会积累相当于 12 份备份的数据。恢复这些备份需要 `5 × 12 = 60` 分钟，因此 RTO 为 60 分钟。

  </div>

  </div>

## Appendix: How Persistent Storage Works in Kubernetes｜附录　Kubernetes 持久化存储的工作原理

<div class="bilingual-unit">

<div lang="en">

To understand persistent storage in Kubernetes, it is important to understand Volumes, PersistentVolumes, PersistentVolumeClaims, and StorageClasses, and how they work together.

</div>

<div lang="zh-CN">

要理解 Kubernetes 中的持久化存储，需要先了解 Volume、PersistentVolume、PersistentVolumeClaim 和 StorageClass，以及它们如何协同工作。

</div>

</div>

<div class="bilingual-unit">

<div lang="en">

One important property of a Kubernetes Volume is that it has the same lifecycle as the Pod it belongs to. The Volume is lost if the Pod is gone. In contrast, a PersistentVolume continues to exist in the system until users delete it. Volumes can also be used to share data between containers inside the same Pod, but this isn’t the primary use case because users normally only have one container per Pod.

</div>

<div lang="zh-CN">

Kubernetes 卷（Volume）的一个重要特性是，它与所属的 Pod 具有相同的生命周期。Pod 消失时，Volume 也随之消失。持久卷（PersistentVolume）则一直保留在系统中，直到用户删除它。Volume 还可以用来在同一个 Pod 的各容器之间共享数据。不过，一个 Pod 通常只有一个容器，因此这并非主要使用场景。

</div>

</div>

<div class="bilingual-unit">

<div lang="en">

A [PersistentVolume (PV)](https://kubernetes.io/docs/concepts/storage/persistent-volumes/) is a piece of persistent storage in the Kubernetes cluster, while a [PersistentVolumeClaim (PVC)](https://kubernetes.io/docs/concepts/storage/persistent-volumes/#persistentvolumeclaims) is a request for storage. [StorageClasses](https://kubernetes.io/docs/concepts/storage/storage-classes/) allow new storage to be dynamically provisioned for workloads on demand.

</div>

<div lang="zh-CN">

[持久卷（PV）](https://kubernetes.io/docs/concepts/storage/persistent-volumes/)是 Kubernetes 集群中的一块持久化存储，[持久卷申领（PVC）](https://kubernetes.io/docs/concepts/storage/persistent-volumes/#persistentvolumeclaims)则是对存储资源的请求。[存储类（StorageClass）](https://kubernetes.io/docs/concepts/storage/storage-classes/)允许系统按需为工作负载动态置备新的存储。

</div>

</div>

### How Kubernetes Workloads use New and Existing Persistent Storage｜Kubernetes 工作负载如何使用新建和已有的持久化存储

<div class="bilingual-unit">

<div lang="en">

Broadly speaking, there are two main ways to use persistent storage in Kubernetes:

</div>

<div lang="zh-CN">

总体而言，在 Kubernetes 中使用持久化存储主要有两种方式。

</div>

</div>

- <div class="bilingual-unit">

  <div lang="en">

  Use an existing persistent volume

  </div>

  <div lang="zh-CN">

  使用已有的持久卷

  </div>

  </div>

- <div class="bilingual-unit">

  <div lang="en">

  Dynamically provision new persistent volumes

  </div>

  <div lang="zh-CN">

  动态置备新的持久卷

  </div>

  </div>

#### Existing Storage Provisioning｜置备已有存储

<div class="bilingual-unit">

<div lang="en">

To use an existing PV, your application will need to use a PVC that is bound to a PV, and the PV should include the minimum resources that the PVC requires.

</div>

<div lang="zh-CN">

要使用已有的 PV，应用需要使用一个已与某个 PV 绑定的 PVC，而该 PV 至少应当提供 PVC 所要求的资源。

</div>

</div>

<div class="bilingual-unit">

<div lang="en">

In other words, a typical workflow for setting up existing storage in Kubernetes is as follows:

</div>

<div lang="zh-CN">

换句话说，在 Kubernetes 中配置已有存储的典型流程如下。

</div>

</div>

1. <div class="bilingual-unit">

   <div lang="en">

   Set up persistent storage volumes, in the sense of physical or virtual storage that you have access to.

   </div>

   <div lang="zh-CN">

   准备好持久化存储卷，也就是你有权访问的物理或虚拟存储。

   </div>

   </div>

2. <div class="bilingual-unit">

   <div lang="en">

   Add a PV that refers to the persistent storage.

   </div>

   <div lang="zh-CN">

   添加一个指向该持久化存储的 PV。

   </div>

   </div>

3. <div class="bilingual-unit">

   <div lang="en">

   Add a PVC that refers to the PV.

   </div>

   <div lang="zh-CN">

   添加一个指向该 PV 的 PVC。

   </div>

   </div>

4. <div class="bilingual-unit">

   <div lang="en">

   Mount the PVC as a volume in your workload.

   </div>

   <div lang="zh-CN">

   在工作负载中将该 PVC 作为卷挂载。

   </div>

   </div>

<div class="bilingual-unit">

<div lang="en">

When a PVC requests a piece of storage, the Kubernetes API server will try to match that PVC with a pre-allocated PV as matching volumes become available. If a match can be found, the PVC will be bound to the PV, and the user will start to use that pre-allocated piece of storage.

</div>

<div lang="zh-CN">

当 PVC 请求一块存储时，Kubernetes API 服务器会在符合条件的卷可用时，尝试将该 PVC 与预先分配的 PV 匹配。如果找到匹配项，就将 PVC 绑定到该 PV，用户随即可以开始使用这块预先分配好的存储。

</div>

</div>

<div class="bilingual-unit">

<div lang="en">

if a matching volume does not exist, PersistentVolumeClaims will remain unbound indefinitely. For example, a cluster provisioned with many 50 Gi PVs would not match a PVC requesting 100 Gi. The PVC could be bound after a 100 Gi PV is added to the cluster.

</div>

<div lang="zh-CN">

如果没有匹配的卷，持久卷申领就会一直处于未绑定状态。例如，即使集群中置备了许多 50 Gi 的 PV，也无法匹配一个请求 100 Gi 的 PVC。向集群添加一个 100 Gi 的 PV 后，这个 PVC 就可以与它绑定。

</div>

</div>

<div class="bilingual-unit">

<div lang="en">

In other words, you can create unlimited PVCs, but they will only be bound to PVs if the Kubernetes master can find a sufficient PV that has at least the amount of disk space required by the PVC.

</div>

<div lang="zh-CN">

换句话说，你可以创建任意数量的 PVC，但只有当 Kubernetes 主节点找到磁盘空间至少达到 PVC 要求的 PV 时，才会将二者绑定。

</div>

</div>

#### Dynamic Storage Provisioning｜动态置备存储

<div class="bilingual-unit">

<div lang="en">

For dynamic storage provisioning, your application will need to use a PVC that is bound to a StorageClass. The StorageClass contains the authorization to provision new persistent volumes.

</div>

<div lang="zh-CN">

要动态置备存储，应用需要使用关联到某个 StorageClass 的 PVC。原文将 StorageClass 描述为提供置备新持久卷所需授权的对象。

</div>

</div>

<aside class="translator-note edition-note" id="lh-note-213">

<div class="bilingual-unit">

<div lang="en">

**Editor’s note · What a PVC binds to**　A PVC requests a storage class through `storageClassName`. The object it binds to is a PV. See [Kubernetes persistent volumes](https://kubernetes.io/docs/concepts/storage/persistent-volumes/#class-1).

</div>

<div lang="zh-CN">

**译注 · PVC 的绑定对象**　准确地说，PVC 通过 `storageClassName` 指定存储类，最终绑定的是 PV。见 [Kubernetes 持久卷文档](https://kubernetes.io/docs/concepts/storage/persistent-volumes/#class-1)。

</div>

</div>

</aside>

<div class="bilingual-unit">

<div lang="en">

The overall workflow for dynamically provisioning new storage in Kubernetes involves a StorageClass resource:

</div>

<div lang="zh-CN">

在 Kubernetes 中动态置备新存储的整体流程涉及一个 StorageClass 资源。

</div>

</div>

1. <div class="bilingual-unit">

   <div lang="en">

   Add a StorageClass and configure it to automatically provision new storage from the storage that you have access to.

   </div>

   <div lang="zh-CN">

   添加一个 StorageClass，并将它配置为从你有权访问的存储中自动置备新的存储空间。

   </div>

   </div>

2. <div class="bilingual-unit">

   <div lang="en">

   Add a PVC that refers to the StorageClass.

   </div>

   <div lang="zh-CN">

   添加一个引用该 StorageClass 的 PVC。

   </div>

   </div>

3. <div class="bilingual-unit">

   <div lang="en">

   Mount the PVC as a volume for your workload.

   </div>

   <div lang="zh-CN">

   将该 PVC 作为卷挂载，供工作负载使用。

   </div>

   </div>

<div class="bilingual-unit">

<div lang="en">

Kubernetes cluster administrators can use a Kubernetes StorageClass to describe the “classes” of storage they offer. StorageClasses can have different capacity limits, different IOPS, or any other parameters that the provisioner supports. The storage vendor specific provisioner is be used along with the StorageClass to allocate PV automatically, following the parameters set in the StorageClass object. Also, the provisioner now has the ability to enforce the resource quotas and permission requirements for users. In this design, admins are freed from the unnecessary work of predicting the need for PVs and allocating them.

</div>

<div lang="zh-CN">

Kubernetes 集群管理员可以用 Kubernetes StorageClass 描述所提供的各类存储。各存储类的容量限制、IOPS 以及置备器支持的其他参数都可以不同。存储厂商提供的专用置备器与 StorageClass 配合，按照 StorageClass 对象中设置的参数自动分配 PV。同时，置备器还能对用户执行资源配额和权限方面的限制。采用这种设计，管理员就无须预估 PV 需求并提前分配 PV 了。

</div>

</div>

<div class="bilingual-unit">

<div lang="en">

When a StorageClass is used, a Kubernetes administrator is not responsible for allocating every piece of storage. The administrator just needs to give users permission to access a certain storage pool, and decide the quota for the user. Then the user can carve out the needed pieces of the storage from the storage pool.

</div>

<div lang="zh-CN">

使用 StorageClass 后，Kubernetes 管理员无须逐块分配存储空间。管理员只需授予用户访问某个存储池的权限，并确定用户的配额。随后，用户就可以自行从存储池中划出所需的存储空间。

</div>

</div>

<div class="bilingual-unit">

<div lang="en">

StorageClasses can also be used without explicitly creating a StorageClass object in Kubernetes. Since the StorageClass is also a field used to match a PVC with a PV, a PV can be created manually with a custom Storage Class name, then a PVC can be created that asks for a PV with that StorageClass name. Kubernetes can then bind your PVC to the PV with the specified StorageClass name, even if the StorageClass object doesn’t exist as a Kubernetes resource.

</div>

<div lang="zh-CN">

在 Kubernetes 中，即使不显式创建 StorageClass 对象，也能使用存储类。由于存储类也是匹配 PVC 与 PV 时所用的字段之一，可以手动创建一个带有自定义存储类名称的 PV，然后创建一个 PVC，请求具有该存储类名称的 PV。即使 Kubernetes 中并不存在相应的 StorageClass 资源对象，也能将该 PVC 绑定到指定了这一存储类名称的 PV。

</div>

</div>

<div class="bilingual-unit">

<div lang="en">

Longhorn introduces a Longhorn StorageClass so that your Kubernetes workloads can carve out pieces of your persistent storage as necessary.

</div>

<div lang="zh-CN">

Longhorn 引入了一个 Longhorn StorageClass，让 Kubernetes 工作负载能够按需划分持久化存储空间。

</div>

</div>

### Horizontal Scaling for Kubernetes Workloads with Persistent Storage｜使用持久化存储的 Kubernetes 工作负载如何水平扩缩容

<div class="bilingual-unit">

<div lang="en">

The VolumeClaimTemplate is a StatefulSet spec property, and it provides a way for the block storage solution to scale horizontally for a Kubernetes workload.

</div>

<div lang="zh-CN">

VolumeClaimTemplate 是 StatefulSet 规约中的一项属性，它使块存储方案能够随 Kubernetes 工作负载一起水平扩缩容。

</div>

</div>

<div class="bilingual-unit">

<div lang="en">

This property can be used to create matching PVs and PVCs for Pods that were created by a StatefulSet.

</div>

<div lang="zh-CN">

可以使用这项属性为 StatefulSet 创建的 Pod 生成相互匹配的 PV 和 PVC。

</div>

</div>

<div class="bilingual-unit">

<div lang="en">

Those PVCs are created using a StorageClass, so they can be set up automatically when the StatefulSet scales up.

</div>

<div lang="zh-CN">

这些 PVC 使用 StorageClass 创建，因此 StatefulSet 扩容时可以自动完成置备。

</div>

</div>

<div class="bilingual-unit">

<div lang="en">

When a StatefulSet scales down, the extra PVs/PVCs are kept in the cluster, and they are reused when the StatefulSet scales up again.

</div>

<div lang="zh-CN">

StatefulSet 缩容时，多出来的 PV 和 PVC 会保留在集群中，等 StatefulSet 再次扩容时复用。

</div>

</div>

<div class="bilingual-unit">

<div lang="en">

The VolumeClaimTemplate is important for block storage solutions like EBS and Longhorn. Because those solutions are inherently [ReadWriteOnce,](https://kubernetes.io/docs/concepts/storage/persistent-volumes/#access-modes) they cannot be shared between the Pods.

</div>

<div lang="zh-CN">

对于 EBS 和 Longhorn 等块存储方案，VolumeClaimTemplate 十分重要。按原文的说法，这些方案本身采用 [ReadWriteOnce](https://kubernetes.io/docs/concepts/storage/persistent-volumes/#access-modes) 访问模式，因此不能由多个 Pod 共享。

</div>

</div>

<div class="bilingual-unit">

<div lang="en">

Deployments don’t work well with persistent storage if you have more than one Pod running with persistent data. For more than one pod, a StatefulSet should be used.

</div>

<div lang="zh-CN">

如果有多个 Pod 使用持久化数据，Deployment 就难以很好地配合持久化存储。这种情况下，应该使用 StatefulSet。

</div>

</div>

<aside class="translator-note edition-note" id="lh-note-228">

<div class="bilingual-unit">

<div lang="en">

**Editor’s note · Same-node access and scale-down**　[ReadWriteOnce](https://kubernetes.io/docs/concepts/storage/persistent-volumes/#access-modes) restricts read-write mounts to one node. Multiple pods on that node can still access the volume. The StatefulSet field is `spec.volumeClaimTemplates`. Scale-down retains PVCs by default. If a [PVC retention policy](https://kubernetes.io/docs/concepts/workloads/controllers/statefulset/#persistentvolumeclaim-retention) is configured, check `whenScaled`.

</div>

<div lang="zh-CN">

**译注 · 同节点访问与缩容保留**　[ReadWriteOnce](https://kubernetes.io/docs/concepts/storage/persistent-volumes/#access-modes) 限定单节点读写，同一节点仍可能有多个 Pod 访问该卷。StatefulSet 中的实际字段为 `spec.volumeClaimTemplates`。缩容默认保留 PVC，配置了 [PVC 保留策略](https://kubernetes.io/docs/concepts/workloads/controllers/statefulset/#persistentvolumeclaim-retention)时还需检查 `whenScaled`。

</div>

</div>

</aside>
