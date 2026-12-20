---
author: "Longhorn"
pubDatetime: 2026-12-19T16:18:00+00:00
modDatetime: 2026-12-19T16:59:20+00:00
timezone: "UTC"
title: "Scheduling｜Longhorn 副本调度"
contentType: "docs-translation"
area: "storage-systems"
lang: "zh-CN"
draft: false
featured: false
tags: ["Longhorn", "Kubernetes", "Replica Scheduling"]
description: "Longhorn 先筛选节点和可用区，再选择磁盘。本文用两块磁盘的例子说明标签、软反亲和性和最低可用空间如何共同影响副本放置。"
bilingual: true
---

<aside class="source-note">

- Longhorn 1.6.1（归档） · [Scheduling](https://longhorn.io/docs/archives/1.6.1/nodes-and-volumes/nodes/scheduling/)
- © 2019–2026 Longhorn, a Series of LF Projects, LLC · [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/) · 中文翻译与网页重排

</aside>

<aside class="translator-note reading-guide">

<div class="bilingual-unit">

<div lang="en">

**Reading guide**　The pod has a node. Why might the scheduler still fail to find a disk for a replica?

</div>

<div lang="zh-CN">

**导读**　Pod 已经有了目标节点，为什么存储副本还可能找不到盘？

</div>

</div>

</aside>

<div class="bilingual-unit">

<div lang="en">

In this section, you’ll learn how Longhorn schedules replicas based on multiple factors.

</div>

<div lang="zh-CN">

本节介绍 Longhorn 如何综合多种因素调度副本。

</div>

</div>

## Scheduling Policy｜调度策略

<div class="bilingual-unit">

<div lang="en">

Longhorn’s scheduling policy has two stages. The scheduler only goes to the next stage if the previous stage is satisfied. Otherwise, the scheduling will fail.

</div>

<div lang="zh-CN">

Longhorn 的调度策略分为两个阶段。只有满足上一阶段的条件，调度器才会进入下一阶段，否则调度失败。

</div>

</div>

<div class="bilingual-unit">

<div lang="en">

If any tag has been set in order to be selected for scheduling, the node tag and the disk tag have to match when the node or the disk is selected.

</div>

<div lang="zh-CN">

如果调度时指定了用于筛选的标签，那么选取节点或磁盘时，相应的节点标签或磁盘标签必须匹配。

</div>

</div>

<div class="bilingual-unit">

<div lang="en">

The first stage is the **node and zone selection stage.** Longhorn will filter the node and zone based on the `Replica Node Level Soft Anti-Affinity` and `Replica Zone Level Soft Anti-Affinity` settings.

</div>

<div lang="zh-CN">

第一阶段是**选择节点和可用区**。Longhorn 根据 `Replica Node Level Soft Anti-Affinity` 和 `Replica Zone Level Soft Anti-Affinity` 两项设置筛选节点和可用区。

</div>

</div>

<div class="bilingual-unit">

<div lang="en">

The second stage is the **disk selection stage.** Longhorn will filter the disks that satisfy the first stage based on the `Replica Disk Level Soft Anti-Affinity`, `Storage Minimal Available Percentage`, `Storage Over Provisioning Percentage`, and other disk-related factors like requested disk space.

</div>

<div lang="zh-CN">

第二阶段是**选择磁盘**。对于通过第一阶段筛选的节点，Longhorn 会根据 `Replica Disk Level Soft Anti-Affinity`、`Storage Minimal Available Percentage`、`Storage Over Provisioning Percentage` 以及所需磁盘空间等其他与磁盘有关的因素筛选磁盘。

</div>

</div>

### The Node and Zone Selection Stage｜选择节点和可用区

<div class="bilingual-unit">

<div lang="en">

First, Longhorn will always try to schedule the new replica on a new node with a new zone if possible. In this context, “new” means that a replica for the volume has not already been scheduled to the zone or node, and “existing” refers to a node or zone that already has a replica scheduled to it.

</div>

<div lang="zh-CN">

首先，只要条件允许，Longhorn 总会优先尝试把新副本调度到新可用区中的新节点上。这里的“新”表示该卷还没有副本调度到这个可用区或节点上，“已有”则表示这个节点或可用区已经调度了该卷的副本。

</div>

</div>

<div class="bilingual-unit">

<div lang="en">

At this time, if both the `Replica Node Level Soft Anti-Affinity` and `Replica Zone Level Soft Anti-Affinity` settings are un-checked, and if there is no new node with a new zone, Longhorn will not schedule the replica.

</div>

<div lang="zh-CN">

在这一步，如果 `Replica Node Level Soft Anti-Affinity` 和 `Replica Zone Level Soft Anti-Affinity` 都没有勾选，并且找不到位于新可用区的新节点，Longhorn 就不会调度该副本。

</div>

</div>

<div class="bilingual-unit">

<div lang="en">

Then, Longhorn will look for a new node with an existing zone. If possible, it will schedule the new replica on the new node with an existing zone.

</div>

<div lang="zh-CN">

接下来，Longhorn 会在已有可用区中寻找新节点。如果能找到，就把新副本调度到这样的节点上。

</div>

</div>

<div class="bilingual-unit">

<div lang="en">

At this time, if `Replica Node Level Soft Anti-Affinity` is un-checked and `Replica Zone Level Soft Anti-Affinity` is checked, and there is no new node with an existing zone, Longhorn will not schedule the replica.

</div>

<div lang="zh-CN">

在这一步，如果没有勾选 `Replica Node Level Soft Anti-Affinity`，但勾选了 `Replica Zone Level Soft Anti-Affinity`，并且在已有可用区中找不到新节点，Longhorn 就不会调度该副本。

</div>

</div>

<div class="bilingual-unit">

<div lang="en">

Last, Longhorn will look for an existing node with an existing zone to schedule the new replica. At this time both `Replica Node Level Soft Anti-Affinity` and `Replica Zone Level Soft Anti-Affinity` should be checked.

</div>

<div lang="zh-CN">

最后，Longhorn 会在已有可用区中寻找已有节点来调度新副本。此时应当同时勾选 `Replica Node Level Soft Anti-Affinity` 和 `Replica Zone Level Soft Anti-Affinity`。

</div>

</div>

### Disk Selection Stage｜选择磁盘

<div class="bilingual-unit">

<div lang="en">

Once the node and zone stage is satisfied, Longhorn will decide whether it can schedule the replica on any disk of the node. Longhorn will check the available disks on the selected node with the matching tag, the total disk space, and the available disk space. It will also check whether another replica already exists and whether anti-affinity is set to be “hard” (no sharing) or “soft” (prefer not to share.)

</div>

<div lang="zh-CN">

满足节点和可用区选择条件后，Longhorn 会判断能否将副本调度到该节点的某块磁盘上。它会检查所选节点上标签匹配的可用磁盘、磁盘总空间和可用空间，还会检查磁盘上是否已有另一个副本，以及反亲和性设为“硬”（禁止共用）还是“软”（尽量不共用）。

</div>

</div>

<div class="bilingual-unit">

<div lang="en">

For example, after the node and zone stage, Longhorn finds `Node A` satisfies the requirements for scheduling a replica to the node. Longhorn will check all the available disks on this node.

</div>

<div lang="zh-CN">

例如，完成节点和可用区的筛选后，Longhorn 发现 `Node A` 满足副本调度条件，接着就会检查该节点上的所有可用磁盘。

</div>

</div>

<div class="bilingual-unit">

<div lang="en">

Assume this node has two disks and neither one has another replica: `Disk X` with available space 1 GB, and `Disk Y` with available space 2 GB. And the replica Longhorn going to schedule needs 1 GB. With default `Storage Minimal Available Percentage` 25, Longhorn can only schedule the replica on `Disk Y` if this `Disk Y` matches the disk tag, otherwise Longhorn will return failure on this replica selection. But if the `Storage Minimal Available Percentage` is set to 0, and `Disk X` also matches the disk tag, Longhorn can schedule the replica on `Disk X`.

</div>

<div lang="zh-CN">

假设这个节点上有两块磁盘，都没有该卷的其他副本。`Disk X` 有 1 GB 可用空间，`Disk Y` 有 2 GB 可用空间。Longhorn 即将调度的副本需要 1 GB 空间。若 `Storage Minimal Available Percentage` 采用默认值 25，则只有在 `Disk Y` 匹配磁盘标签时，Longhorn 才能把副本调度到 `Disk Y` 上，否则此次副本选盘失败。如果将 `Storage Minimal Available Percentage` 设为 0，并且 `Disk X` 也匹配磁盘标签，Longhorn 就可以将副本调度到 `Disk X` 上。

</div>

</div>

<aside class="translator-note edition-note" id="lh-note-16">

<div class="bilingual-unit">

<div lang="en">

**Editor’s note · Reading the disk selection example**　The example gives free space but omits total capacity and other inputs. Check each disk’s capacity, reservation, scheduled usage, available space and scheduling settings. The 1 GB and 2 GB figures are specific to this example.

</div>

<div lang="zh-CN">

**译注 · 怎样理解选盘示例**　这里仅给出了可用空间，未列出每块盘的总容量等完整参数。实际排查时，还要查总容量、预留量、已调度量、实际可用空间和调度设置。示例中的 1 GB 和 2 GB 并非通用阈值。

</div>

</div>

</aside>

<div class="bilingual-unit">

<div lang="en">

Now suppose one of the potential candidate disks has an existing replica and `Replica Disk Soft Anti-Affinity` is set to `true`. In principle, Longhorn would be allowed to choose either disk, but in practice, it will avoid the existing replica and place the new replica on another disk, even if it is an otherwise inferior choice.

</div>

<div lang="zh-CN">

现在假设其中一块候选磁盘上已有一个副本，且 `Replica Disk Soft Anti-Affinity` 设为 `true`。原则上，Longhorn 可以选择任意一块磁盘。实际调度时，它会避开已有副本的磁盘，将新副本放到另一块磁盘上，即使从其他方面看那块磁盘并非更好的选择。

</div>

</div>

## Settings｜设置

<div class="bilingual-unit">

<div lang="en">

For more information on settings that are relevant to scheduling replicas on nodes and disks, refer to the settings reference:

</div>

<div lang="zh-CN">

关于节点和磁盘上副本调度的相关设置，请参阅设置参考。

</div>

</div>

- <div class="bilingual-unit">

  <div lang="en">

  [Disable Scheduling On Cordoned Node](https://longhorn.io/docs/archives/1.6.1/references/settings/#disable-scheduling-on-cordoned-node)

  </div>

  <div lang="zh-CN">

  [禁止在已标记为不可调度的节点上调度](https://longhorn.io/docs/archives/1.6.1/references/settings/#disable-scheduling-on-cordoned-node)

  </div>

  </div>

- <div class="bilingual-unit">

  <div lang="en">

  [Replica Soft Anti-Affinity](https://longhorn.io/docs/archives/1.6.1/references/settings/#replica-node-level-soft-anti-affinity) (also called Replica Node Level Soft Anti-Affinity)

  </div>

  <div lang="zh-CN">

  [副本软反亲和性](https://longhorn.io/docs/archives/1.6.1/references/settings/#replica-node-level-soft-anti-affinity)（也称为节点级副本软反亲和性）

  </div>

  </div>

- <div class="bilingual-unit">

  <div lang="en">

  [Replica Zone Level Soft Anti-Affinity](https://longhorn.io/docs/archives/1.6.1/references/settings/#replica-zone-level-soft-anti-affinity)

  </div>

  <div lang="zh-CN">

  [可用区级副本软反亲和性](https://longhorn.io/docs/archives/1.6.1/references/settings/#replica-zone-level-soft-anti-affinity)

  </div>

  </div>

- <div class="bilingual-unit">

  <div lang="en">

  [Replica Disk Level Soft Anti-Affinity](https://longhorn.io/docs/archives/1.6.1/references/settings/#replica-disk-level-soft-anti-affinity)

  </div>

  <div lang="zh-CN">

  [磁盘级副本软反亲和性](https://longhorn.io/docs/archives/1.6.1/references/settings/#replica-disk-level-soft-anti-affinity)

  </div>

  </div>

- <div class="bilingual-unit">

  <div lang="en">

  [Storage Minimal Available Percentage](https://longhorn.io/docs/archives/1.6.1/references/settings/#storage-minimal-available-percentage)

  </div>

  <div lang="zh-CN">

  [存储空间最低可用百分比](https://longhorn.io/docs/archives/1.6.1/references/settings/#storage-minimal-available-percentage)

  </div>

  </div>

- <div class="bilingual-unit">

  <div lang="en">

  [Storage Over Provisioning Percentage](https://longhorn.io/docs/archives/1.6.1/references/settings/#storage-over-provisioning-percentage)

  </div>

  <div lang="zh-CN">

  [存储超额配置百分比](https://longhorn.io/docs/archives/1.6.1/references/settings/#storage-over-provisioning-percentage)

  </div>

  </div>

- <div class="bilingual-unit">

  <div lang="en">

  [Allow Empty Node Selector Volume](https://longhorn.io/docs/archives/1.6.1/references/settings/#allow-empty-node-selector-volume)

  </div>

  <div lang="zh-CN">

  [允许节点选择器为空的卷](https://longhorn.io/docs/archives/1.6.1/references/settings/#allow-empty-node-selector-volume)

  </div>

  </div>

- <div class="bilingual-unit">

  <div lang="en">

  [Allow Empty Disk Selector Volume](https://longhorn.io/docs/archives/1.6.1/references/settings/#allow-empty-disk-selector-volume)

  </div>

  <div lang="zh-CN">

  [允许磁盘选择器为空的卷](https://longhorn.io/docs/archives/1.6.1/references/settings/#allow-empty-disk-selector-volume)

  </div>

  </div>

## Notice｜注意事项

<div class="bilingual-unit">

<div lang="en">

Longhorn relies on label `topology.kubernetes.io/zone=<Zone name of the node>` or `topology.kubernetes.io/region=<Region name of the node>` in the Kubernetes node object to identify the zone/region.

</div>

<div lang="zh-CN">

Longhorn 根据 Kubernetes 节点对象上的 `topology.kubernetes.io/zone=<Zone name of the node>` 或 `topology.kubernetes.io/region=<Region name of the node>` 标签识别可用区或地域。

</div>

</div>

<div class="bilingual-unit">

<div lang="en">

Since these are reserved and used by Kubernetes as [well-known labels](https://kubernetes.io/docs/reference/labels-annotations-taints/#topologykubernetesiozone).

</div>

<div lang="zh-CN">

这是因为 Kubernetes 已保留这些标签，并将它们作为[公认标签](https://kubernetes.io/docs/reference/labels-annotations-taints/#topologykubernetesiozone)使用。

</div>

</div>
