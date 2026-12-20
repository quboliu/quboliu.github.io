---
author: "Longhorn"
pubDatetime: 2026-12-19T16:18:01+00:00
modDatetime: 2026-12-19T16:59:20+00:00
timezone: "UTC"
title: "Data Locality｜Longhorn 数据本地性"
contentType: "docs-translation"
area: "storage-systems"
lang: "zh-CN"
draft: false
featured: false
tags: ["Longhorn", "Kubernetes", "StorageClass", "ReadWriteMany"]
description: "了解 disabled、best-effort 和 strict-local 三种设置的行为，以及如何通过全局默认值、单卷设置和 StorageClass 控制副本与工作负载的位置关系。"
bilingual: true
---

<aside class="source-note">

- Longhorn 1.6.1（归档） · [Data Locality](https://longhorn.io/docs/archives/1.6.1/high-availability/data-locality/)
- © 2019–2026 Longhorn, a Series of LF Projects, LLC · [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/) · 中文翻译与网页重排

</aside>

<aside class="translator-note reading-guide">

<div class="bilingual-unit">

<div lang="en">

**Reading guide**　Does setting the replica count to one guarantee that the data lives on the node running the pod?

</div>

<div lang="zh-CN">

**导读**　副本数设成 1，能保证数据就在运行 Pod 的那台机器上吗？

</div>

</div>

</aside>

<div class="bilingual-unit">

<div lang="en">

The data locality setting is intended to be enabled in situations where at least one replica of a Longhorn volume should be scheduled on the same node as the pod that uses the volume, whenever it is possible. We refer to the property of having a local replica as having `data locality`.

</div>

<div lang="zh-CN">

如果希望在条件允许时，始终将 Longhorn 卷的至少一个副本调度到使用该卷的 Pod 所在的节点上，就可以启用数据本地性设置。我们把拥有本地副本这一特性称为 `data locality`（数据本地性）。

</div>

</div>

<div class="bilingual-unit">

<div lang="en">

For example, data locality can be useful when the cluster’s network is bad, because having a local replica increases the availability of the volume.

</div>

<div lang="zh-CN">

例如，当集群网络状况不佳时，数据本地性就很有用，因为本地副本能提高卷的可用性。

</div>

</div>

<div class="bilingual-unit">

<div lang="en">

Data locality can also be useful for distributed applications (e.g. databases), in which high availability is achieved at the application level instead of the volume level. In that case, only one volume is needed for each pod, so each volume should be scheduled on the same node as the pod that uses it. In addition, the default Longhorn behavior for volume scheduling could cause a problem for distributed applications. The problem is that if there are two replicas of a pod, and each pod replica has one volume each, Longhorn is not aware that those volumes have the same data and should not be scheduled on the same node. Therefore Longhorn could schedule identical replicas on the same node, therefore preventing them from providing high availability for the workload.

</div>

<div lang="zh-CN">

对于在应用层而非卷层实现高可用的分布式应用（如数据库），数据本地性也很有用。在这种情况下，每个 Pod 只需要一个卷，因此每个卷都应调度到使用它的 Pod 所在的节点上。Longhorn 默认的卷调度行为还可能给分布式应用带来一个问题。假设一个 Pod 有两个副本，各自使用一个卷，Longhorn 并不知道这两个卷保存着相同的数据，也就不知道应该把它们调度到不同的节点。因此，Longhorn 可能将内容相同的副本调度到同一节点上，使这些副本无法为工作负载提供高可用性。

</div>

</div>

<div class="bilingual-unit">

<div lang="en">

When data locality is disabled, a Longhorn volume can be backed by replicas on any nodes in the cluster and accessed by a pod running on any node in the cluster.

</div>

<div lang="zh-CN">

禁用数据本地性后，Longhorn 卷的副本可以分布在集群中的任意节点上，运行在任意节点上的 Pod 都能访问这个卷。

</div>

</div>

## Data Locality Settings｜数据本地性设置

<div class="bilingual-unit">

<div lang="en">

Longhorn currently supports two modes for data locality settings:

</div>

<div lang="zh-CN">

Longhorn 目前支持两种数据本地性模式。

</div>

</div>

<aside class="translator-note edition-note" id="lh-note-6">

<div class="bilingual-unit">

<div lang="en">

**Editor’s note · Number of modes**　The 1.6.1 source says “two” but lists three options: `disabled`, `best-effort` and `strict-local`.

</div>

<div lang="zh-CN">

**译注 · 模式数量**　1.6.1 原文写的是“两种”，实际列出了 `disabled`、`best-effort` 和 `strict-local` 三个可选值，分别表示关闭、尽量本地和严格本地。

</div>

</div>

</aside>

- <div class="bilingual-unit">

  <div lang="en">

  `disabled`: This is the default option. There may or may not be a replica on the same node as the attached volume (workload).

  </div>

  <div lang="zh-CN">

  `disabled` 是默认选项。卷挂接到的节点（即工作负载所在的节点）上可能有该卷的副本，也可能没有。

  </div>

  </div>

- <div class="bilingual-unit">

  <div lang="en">

  `best-effort`: This option instructs Longhorn to try to keep a replica on the same node as the attached volume (workload). Longhorn will not stop the volume, even if it cannot keep a replica local to the attached volume (workload) due to an environment limitation, e.g. not enough disk space, incompatible disk tags, etc.

  </div>

  <div lang="zh-CN">

  `best-effort` 指示 Longhorn 尽量在卷挂接到的节点（即工作负载所在的节点）上保留一个副本。即使受到环境限制，例如磁盘空间不足或磁盘标签不匹配，导致无法在该节点上保留本地副本，Longhorn 也不会停止该卷。

  </div>

  </div>

- <div class="bilingual-unit">

  <div lang="en">

  `strict-local`: This option enforces Longhorn keep the **only one replica** on the same node as the attached volume, and therefore, it offers higher IOPS and lower latency performance. This option is incompatible with [ReadWriteMany (RWX) volume](https://longhorn.io/docs/archives/1.6.1/nodes-and-volumes/volumes/rwx-volumes/).

  </div>

  <div lang="zh-CN">

  `strict-local` 要求 Longhorn 将卷的**唯一一个副本**保留在卷所挂接的节点上，从而提供更高的 IOPS 和更低的延迟。该选项与 [ReadWriteMany（RWX）卷](https://longhorn.io/docs/archives/1.6.1/nodes-and-volumes/volumes/rwx-volumes/) 不兼容。

  </div>

  </div>

## How to Set Data Locality For Volumes｜如何为卷设置数据本地性

<div class="bilingual-unit">

<div lang="en">

There are three ways to set data locality for Longhorn volumes:

</div>

<div lang="zh-CN">

可以通过三种方式为 Longhorn 卷设置数据本地性。

</div>

</div>

### Change the default global setting｜更改全局默认设置

<div class="bilingual-unit">

<div lang="en">

You can change the global default setting for data locality inside Longhorn UI settings. The global setting only functions as a default value, similar to the replica count. It doesn’t change any existing volume’s settings. When a volume is created without specifying data locality, Longhorn will use the global default setting to determine data locality for the volume.

</div>

<div lang="zh-CN">

在 Longhorn UI 的设置中可以更改数据本地性的全局默认值。与副本数类似，全局设置只提供默认值，不会改变任何现有卷的设置。创建卷时如果没有指定数据本地性，Longhorn 就会使用全局默认值。

</div>

</div>

### Change data locality for an individual volume using the Longhorn UI｜在 Longhorn UI 中更改单个卷的数据本地性

<div class="bilingual-unit">

<div lang="en">

You can use Longhorn UI to set data locality for volume upon creation. You can also change the data locality setting for the volume after creation in the volume detail page.

</div>

<div lang="zh-CN">

可以在 Longhorn UI 中创建卷时设置数据本地性，也可以在创建后进入卷详情页修改这项设置。

</div>

</div>

### Set the data locality for individual volumes using a StorageClass｜使用 StorageClass 为单个卷设置数据本地性

<div class="bilingual-unit">

<div lang="en">

Longhorn also exposes the data locality setting as a parameter in a StorageClass. You can create a StorageClass with a specified data locality setting, then create PVCs using the StorageClass. For example, the below YAML file defines a StorageClass which tells the Longhorn CSI driver to set the data locality to `best-effort`:

</div>

<div lang="zh-CN">

Longhorn 也将数据本地性作为 StorageClass 的一个参数对外提供。你可以先创建一个指定了数据本地性的 StorageClass，再用它创建 PVC。例如，下面的 YAML 文件定义了一个 StorageClass，指示 Longhorn CSI 驱动将数据本地性设为 `best-effort`。

</div>

</div>

```yaml
kind: StorageClass
apiVersion: storage.k8s.io/v1
metadata:
  name: hyper-converged
provisioner: driver.longhorn.io
allowVolumeExpansion: true
parameters:
  numberOfReplicas: "2"
  dataLocality: "best-effort"
  staleReplicaTimeout: "2880" # 48 hours in minutes
  fromBackup: ""
```
