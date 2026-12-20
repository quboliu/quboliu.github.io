---
author: "Longhorn"
pubDatetime: 2026-12-19T16:18:02+00:00
modDatetime: 2026-12-19T16:59:20+00:00
timezone: "UTC"
title: "Longhorn VolumeAttachment｜Longhorn 卷挂接机制"
contentType: "docs-translation"
area: "storage-systems"
lang: "zh-CN"
draft: false
featured: false
tags: ["Longhorn", "Kubernetes", "VolumeAttachment", "CSI"]
description: "区分 Kubernetes 和 Longhorn 的 VolumeAttachment，跟踪 CSI 挂接与解除挂接的完整流程，并用两个案例说明如何排查滞留或冲突的挂接票据。"
bilingual: true
---

<aside class="source-note">

- Longhorn 1.13.1 · [Longhorn VolumeAttachment](https://longhorn.io/docs/1.13.1/advanced-resources/volumeattachment/)
- © 2019–2026 Longhorn, a Series of LF Projects, LLC · [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/) · 中文翻译与网页重排

</aside>

<aside class="translator-note reading-guide">

<div class="bilingual-unit">

<div lang="en">

**Reading guide**　A PVC is already Bound. Which object tells you whether the volume is attached to the node? At what point does the container gain access to the directory?

</div>

<div lang="zh-CN">

**导读**　如果 PVC 已经 Bound，哪个对象能证明卷已经挂接到节点？哪一步才会把目录交给容器？

</div>

</div>

</aside>

<div class="bilingual-unit">

<div lang="en">

**Table of Contents**

</div>

<div lang="zh-CN">

**目录**

</div>

</div>

- <div class="bilingual-unit">

  <div lang="en">

  [Kubernetes and Longhorn `VolumeAttachment`](#kubernetes-and-longhorn-volumeattachment)

  </div>

  <div lang="zh-CN">

  [Kubernetes 与 Longhorn 的 `VolumeAttachment`](#kubernetes-and-longhorn-volumeattachment)

  </div>

  </div>

- <div class="bilingual-unit">

  <div lang="en">

  [Longhorn VolumeAttachment](#longhorn-volumeattachment)

  </div>

  <div lang="zh-CN">

  [Longhorn 的 VolumeAttachment](#longhorn-volumeattachment)

  </div>

  </div>

  - <div class="bilingual-unit">

    <div lang="en">

    [VolumeAttachment CR](#volumeattachment-cr)

    </div>

    <div lang="zh-CN">

    [VolumeAttachment 自定义资源](#volumeattachment-cr)

    </div>

    </div>

  - <div class="bilingual-unit">

    <div lang="en">

    [Understanding Attachment Tickets](#understanding-attachment-tickets)

    </div>

    <div lang="zh-CN">

    [理解挂接票据](#understanding-attachment-tickets)

    </div>

    </div>

- <div class="bilingual-unit">

  <div lang="en">

  [The CSI Attachment and Detachment Workflow](#the-csi-attachment-and-detachment-workflow)

  </div>

  <div lang="zh-CN">

  [CSI 挂接与解除挂接流程](#the-csi-attachment-and-detachment-workflow)

  </div>

  </div>

  - <div class="bilingual-unit">

    <div lang="en">

    [Core Components in the Workflow](#core-components-in-the-workflow)

    </div>

    <div lang="zh-CN">

    [流程中的核心组件](#core-components-in-the-workflow)

    </div>

    </div>

  - <div class="bilingual-unit">

    <div lang="en">

    [The CSI Volume Attachment Flow](#the-csi-volume-attachment-flow)

    </div>

    <div lang="zh-CN">

    [CSI 卷挂接流程](#the-csi-volume-attachment-flow)

    </div>

    </div>

  - <div class="bilingual-unit">

    <div lang="en">

    [The CSI Volume Detachment Flow](#the-csi-volume-detachment-flow)

    </div>

    <div lang="zh-CN">

    [CSI 解除卷挂接的流程](#the-csi-volume-detachment-flow)

    </div>

    </div>

  - <div class="bilingual-unit">

    <div lang="en">

    [Summary of the Workflow](#summary-of-the-workflow)

    </div>

    <div lang="zh-CN">

    [流程小结](#summary-of-the-workflow)

    </div>

    </div>

- <div class="bilingual-unit">

  <div lang="en">

  [Troubleshooting Volume Attachment Issues](#troubleshooting-volume-attachment-issues)

  </div>

  <div lang="zh-CN">

  [排查卷挂接问题](#troubleshooting-volume-attachment-issues)

  </div>

  </div>

  - <div class="bilingual-unit">

    <div lang="en">

    [Volume is Stuck in `Attaching` or `Detaching` State](#volume-is-stuck-in-attaching-or-detaching-state)

    </div>

    <div lang="zh-CN">

    [卷长时间停留在 `Attaching` 或 `Detaching` 状态](#volume-is-stuck-in-attaching-or-detaching-state)

    </div>

    </div>

    - <div class="bilingual-unit">

      <div lang="en">

      [Possible Causes](#possible-causes)

      </div>

      <div lang="zh-CN">

      [可能的原因](#possible-causes)

      </div>

      </div>

    - <div class="bilingual-unit">

      <div lang="en">

      [Resolution Steps](#resolution-steps)

      </div>

      <div lang="zh-CN">

      [解决步骤](#resolution-steps)

      </div>

      </div>

  - <div class="bilingual-unit">

    <div lang="en">

    [Case Study](#case-study)

    </div>

    <div lang="zh-CN">

    [案例分析](#case-study)

    </div>

    </div>

    - <div class="bilingual-unit">

      <div lang="en">

      [Case 1: Failure to Attach Volume Due to Unexpected `longhorn-ui` Attachment Ticket](#case-1-failure-to-attach-volume-due-to-unexpected-longhorn-ui-attachment-ticket)

      </div>

      <div lang="zh-CN">

      [案例一　意外出现的 `longhorn-ui` 挂接票据导致卷无法挂接](#case-1-failure-to-attach-volume-due-to-unexpected-longhorn-ui-attachment-ticket)

      </div>

      </div>

    - <div class="bilingual-unit">

      <div lang="en">

      [Case 2: Volume Fails to Attach to New Node Due to Backup Job Stuck in Pending State](#case-2-volume-fails-to-attach-to-new-node-due-to-backup-job-stuck-in-pending-state)

      </div>

      <div lang="zh-CN">

      [案例二　备份任务卡在 Pending 状态，卷无法挂接到新节点](#case-2-volume-fails-to-attach-to-new-node-due-to-backup-job-stuck-in-pending-state)

      </div>

      </div>

---

<div class="bilingual-unit">

<div lang="en">

This document provides a detailed overview of Longhorn’s `VolumeAttachment` custom resource, how it integrates with Kubernetes’ native `VolumeAttachment`, its operational flow, and common troubleshooting scenarios.

</div>

<div lang="zh-CN">

本文详细介绍 Longhorn 的 `VolumeAttachment` 自定义资源、它与 Kubernetes 原生 `VolumeAttachment` 的集成方式、运行流程以及常见的排障场景。

</div>

</div>

## Kubernetes and Longhorn `VolumeAttachment`｜Kubernetes 与 Longhorn 的 `VolumeAttachment`

<div class="bilingual-unit">

<div lang="en">

To understand how volume attachments work in Longhorn, it is important to distinguish between the Kubernetes `VolumeAttachment` and Longhorn’s custom `VolumeAttachment`:

</div>

<div lang="zh-CN">

要理解 Longhorn 如何挂接卷，首先要区分 Kubernetes 的 `VolumeAttachment` 与 Longhorn 自定义的 `VolumeAttachment`。

</div>

</div>

- <div class="bilingual-unit">

  <div lang="en">

  **Kubernetes `VolumeAttachment`**: It is a native Kubernetes API resource that is part of the Container Storage Interface (CSI) specification. Its primary role is to signal to a CSI driver that a volume should be attached to a specific node.

  </div>

  <div lang="zh-CN">

  **Kubernetes `VolumeAttachment`** 是 Kubernetes 的原生 API 资源，也是容器存储接口（CSI）规范的一部分。它的主要作用是通知 CSI 驱动将指定的卷挂接到特定节点。

  </div>

  </div>

- <div class="bilingual-unit">

  <div lang="en">

  **Longhorn `VolumeAttachment`**: It is a Custom Resource (CR) defined by Longhorn, with the full name `volumeattachment.longhorn.io`. This internal Longhorn resource is used by the Longhorn Manager to track and manage all attachment requests for a volume.

  </div>

  <div lang="zh-CN">

  **Longhorn `VolumeAttachment`** 是 Longhorn 定义的自定义资源（CR），全名为 `volumeattachment.longhorn.io`。Longhorn Manager 使用这项内部资源跟踪和管理针对某个卷的所有挂接请求。

  </div>

  </div>

## Longhorn VolumeAttachment｜Longhorn 的 VolumeAttachment

### VolumeAttachment CR｜VolumeAttachment 自定义资源

<div class="bilingual-unit">

<div lang="en">

To retrieve a Longhorn `VolumeAttachment`, use the following command:

</div>

<div lang="zh-CN">

使用以下命令获取 Longhorn 的 `VolumeAttachment`。

</div>

</div>

```bash
kubectl -n longhorn-system get volumeattachment.longhorn.io <volume-name> -o yaml
```

<div class="bilingual-unit">

<div lang="en">

Example output:

</div>

<div lang="zh-CN">

示例输出如下。

</div>

</div>

```yaml
apiVersion: v1
...
  spec:
    attachmentTickets:
      csi-f0471a334f0b249f964cd1dec461a5eb94c8d268cbbc904c1a8e9a37e2045208:
        generation: 0
        id: csi-f0471a334f0b249f964cd1dec461a5eb94c8d268cbbc904c1a8e9a37e2045208
        nodeID: rancher60-master
        parameters:
          disableFrontend: "false"
          lastAttachedBy: ""
        type: csi-attacher
    volume: pvc-b26e9514-aafd-46e0-b70c-4e3f187c7977
  status:
    attachmentTicketStatuses:
      csi-f0471a334f0b249f964cd1dec461a5eb94c8d268cbbc904c1a8e9a37e2045208:
        conditions:
        - lastProbeTime: ""
          lastTransitionTime: "2025-07-05T09:17:27Z"
          message: ""
          reason: ""
          status: "True"
          type: Satisfied
        generation: 0
        id: csi-f0471a334f0b249f964cd1dec461a5eb94c8d268cbbc904c1a8e9a37e2045208
        satisfied: true
...
```

- <div class="bilingual-unit">

  <div lang="en">

  `spec.attachmentTickets`: A map containing all active attachment requests (also known as **tickets**). Each ticket includes:

  </div>

  <div lang="zh-CN">

  `spec.attachmentTickets` 是一个映射，包含所有活跃的挂接请求，也称为**票据（ticket）**。每张票据包含以下字段。

  </div>

  </div>

  - <div class="bilingual-unit">

    <div lang="en">

    `id`: A unique identifier for each attachment ticket.

    </div>

    <div lang="zh-CN">

    `id` 是每张挂接票据的唯一标识符。

    </div>

    </div>

  - <div class="bilingual-unit">

    <div lang="en">

    `nodeID`: The ID of the node where the volume should be attached.

    </div>

    <div lang="zh-CN">

    `nodeID` 是卷应当挂接到的节点的 ID。

    </div>

    </div>

  - <div class="bilingual-unit">

    <div lang="en">

    `parameters`: Optional parameters for the attachment, such as `disableFrontend` and `lastAttachedBy`.

    </div>

    <div lang="zh-CN">

    `parameters` 是挂接时可选的参数，例如 `disableFrontend` 和 `lastAttachedBy`。

    </div>

    </div>

  - <div class="bilingual-unit">

    <div lang="en">

    `type`: The attacher type, indicating the source of the attachment request.

    </div>

    <div lang="zh-CN">

    `type` 是挂接发起方的类型，表明挂接请求来自何处。

    </div>

    </div>

- <div class="bilingual-unit">

  <div lang="en">

  `status.attachmentTicketStatuses`: A map containing the current status of each active attachment ticket or request. Each entry includes:

  </div>

  <div lang="zh-CN">

  `status.attachmentTicketStatuses` 是一个映射，记录每张活跃的挂接票据或每个活跃请求的当前状态。每个条目包含以下字段。

  </div>

  </div>

  - <div class="bilingual-unit">

    <div lang="en">

    `conditions`: The current condition(s) of the ticket, including whether the request is satisfied or not.

    </div>

    <div lang="zh-CN">

    `conditions` 记录票据当前的状况，包括请求是否已经得到满足。

    </div>

    </div>

  - <div class="bilingual-unit">

    <div lang="en">

    `satisfied`: A boolean value indicating whether the attachment request has been fulfilled or not.

    </div>

    <div lang="zh-CN">

    `satisfied` 是一个布尔值，表示挂接请求是否已经得到满足。

    </div>

    </div>

  - <div class="bilingual-unit">

    <div lang="en">

    `generation`: The generation number of the ticket, used to track updates.

    </div>

    <div lang="zh-CN">

    `generation` 是票据的代次编号，用于跟踪更新。

    </div>

    </div>

### Understanding Attachment Tickets｜理解挂接票据

<div class="bilingual-unit">

<div lang="en">

The Longhorn `VolumeAttachment` custom resource (CR) is designed to manage attachment requests from various internal Longhorn system controllers. Each request is represented as an **attachment ticket** within the CR.

</div>

<div lang="zh-CN">

Longhorn 的 `VolumeAttachment` 自定义资源（CR）用于管理来自 Longhorn 系统内部各个控制器的挂接请求。每个请求在这个 CR 中都表现为一张**挂接票据（attachment ticket）**。

</div>

</div>

<div class="bilingual-unit">

<div lang="en">

All active tickets are stored in the `spec.attachmentTickets` map. The `type` field in each ticket (referred to as the **AttacherType**) identifies the source of the request. The common `AttacherType` values include:

</div>

<div lang="zh-CN">

所有活跃票据都存放在 `spec.attachmentTickets` 映射中。每张票据的 `type` 字段（称为 **AttacherType**）标识请求的来源。`AttacherType` 的常见取值如下。

</div>

</div>

- <div class="bilingual-unit">

  <div lang="en">

  `csi-attacher`: The most common type which handles standard attachment requests from the Kubernetes CSI plugin, typically when mounting a volume to a pod.

  </div>

  <div lang="zh-CN">

  `csi-attacher` 是最常见的类型，处理来自 Kubernetes CSI 插件的常规挂接请求，通常发生在为 Pod 挂载卷时。

  </div>

  </div>

- <div class="bilingual-unit">

  <div lang="en">

  `longhorn-api`: Represents a manual attachment request initiated by a user, either through the Longhorn UI or the Longhorn API.

  </div>

  <div lang="zh-CN">

  `longhorn-api` 表示用户通过 Longhorn UI 或 Longhorn API 手动发起的挂接请求。

  </div>

  </div>

- <div class="bilingual-unit">

  <div lang="en">

  `snapshot-controller`: Used when attaching a volume to create or restore a snapshot.

  </div>

  <div lang="zh-CN">

  `snapshot-controller` 用于为创建或恢复快照而挂接卷。

  </div>

  </div>

- <div class="bilingual-unit">

  <div lang="en">

  `backup-controller`: Used when attaching a volume to perform a backup.

  </div>

  <div lang="zh-CN">

  `backup-controller` 用于为执行备份而挂接卷。

  </div>

  </div>

- <div class="bilingual-unit">

  <div lang="en">

  `volume-restore-controller`: Used when attaching a volume during a restore operation.

  </div>

  <div lang="zh-CN">

  `volume-restore-controller` 用于在恢复操作期间挂接卷。

  </div>

  </div>

- <div class="bilingual-unit">

  <div lang="en">

  `volume-clone-controller`: Used when attaching a volume for cloning from an existing volume.

  </div>

  <div lang="zh-CN">

  `volume-clone-controller` 用于挂接卷，以便从已有卷克隆。

  </div>

  </div>

- <div class="bilingual-unit">

  <div lang="en">

  `share-manager-controller`: Manages backend volume attachments for ReadWriteMany (RWX) volumes by attaching them to the share-manager pod.

  </div>

  <div lang="zh-CN">

  `share-manager-controller` 负责管理 ReadWriteMany（RWX）卷的后端卷挂接，将后端卷挂接到 share-manager Pod。

  </div>

  </div>

- <div class="bilingual-unit">

  <div lang="en">

  `volume-expansion-controller`: Handles attachments needed for online volume expansion.

  </div>

  <div lang="zh-CN">

  `volume-expansion-controller` 处理在线扩容所需的卷挂接。

  </div>

  </div>

- <div class="bilingual-unit">

  <div lang="en">

  `volume-rebuilding-controller`: Used when attaching a volume to rebuild a degraded or missing replica.

  </div>

  <div lang="zh-CN">

  `volume-rebuilding-controller` 用于挂接卷，以便重建降级或缺失的副本。

  </div>

  </div>

- <div class="bilingual-unit">

  <div lang="en">

  `salvage-controller`: Used during the salvage process when Longhorn attempts to recover and reattach a problematic volume.

  </div>

  <div lang="zh-CN">

  `salvage-controller` 用于抢救卷的过程。此时 Longhorn 会尝试恢复有问题的卷并重新挂接。

  </div>

  </div>

- <div class="bilingual-unit">

  <div lang="en">

  `volume-eviction-controller`: Handles attachments involved in evicting a replica from a node.

  </div>

  <div lang="zh-CN">

  `volume-eviction-controller` 处理从节点上驱逐副本时所涉及的卷挂接。

  </div>

  </div>

- <div class="bilingual-unit">

  <div lang="en">

  `bim-ds-controller`: Used by the Backing Image Data Source controller when creating a volume from a backing image.

  </div>

  <div lang="zh-CN">

  `bim-ds-controller` 由 Backing Image Data Source 控制器在从基础镜像创建卷时使用。

  </div>

  </div>

## The CSI Attachment and Detachment Workflow｜CSI 挂接与解除挂接流程

<div class="bilingual-unit">

<div lang="en">

To understand how Longhorn integrates with Kubernetes, it is important to examine how the native Kubernetes `VolumeAttachment` resource and Longhorn’s custom `VolumeAttachment` CR interact through the CSI interface.

</div>

<div lang="zh-CN">

要理解 Longhorn 如何与 Kubernetes 集成，需要了解 Kubernetes 原生的 `VolumeAttachment` 资源和 Longhorn 自定义的 `VolumeAttachment` CR 如何通过 CSI 接口交互。

</div>

</div>

### Core Components in the Workflow｜流程中的核心组件

<div class="bilingual-unit">

<div lang="en">

In addition to the Kubernetes and Longhorn `VolumeAttachment` objects, several key components work together to manage volume attachment and detachment:

</div>

<div lang="zh-CN">

除了 Kubernetes 和 Longhorn 的 `VolumeAttachment` 对象，还有几个关键组件共同管理卷的挂接和解除挂接。

</div>

</div>

- <div class="bilingual-unit">

  <div lang="en">

  `external-attacher`: A CSI sidecar container that monitors Kubernetes `VolumeAttachment` objects and triggers `ControllerPublishVolume` or `ControllerUnpublishVolume` gRPC calls to the Longhorn CSI driver.

  </div>

  <div lang="zh-CN">

  `external-attacher` 是一个 CSI 边车容器，负责监视 Kubernetes 的 `VolumeAttachment` 对象，并向 Longhorn CSI 驱动发起 `ControllerPublishVolume` 或 `ControllerUnpublishVolume` gRPC 调用。

  </div>

  </div>

- <div class="bilingual-unit">

  <div lang="en">

  `longhorn-csi-plugin`: The Longhorn CSI driver that implements the required CSI gRPC services.

  </div>

  <div lang="zh-CN">

  `longhorn-csi-plugin` 是 Longhorn 的 CSI 驱动，实现了所需的 CSI gRPC 服务。

  </div>

  </div>

- <div class="bilingual-unit">

  <div lang="en">

  `longhorn-manager`: The central controller in Longhorn that manages the full lifecycle of Longhorn volumes. It includes various sub-controllers, including the volume attachment logic.

  </div>

  <div lang="zh-CN">

  `longhorn-manager` 是 Longhorn 的核心控制器，负责管理 Longhorn 卷的整个生命周期。它包含多个子控制器，其中就有负责卷挂接逻辑的控制器。

  </div>

  </div>

- <div class="bilingual-unit">

  <div lang="en">

  `longhorn-volume-attachment-controller`: A sub-controller within `longhorn-manager` that monitors the Longhorn `VolumeAttachment` CR and performs attach or detach operations based on its spec.

  </div>

  <div lang="zh-CN">

  `longhorn-volume-attachment-controller` 是 `longhorn-manager` 内部的一个子控制器。它监视 Longhorn 的 `VolumeAttachment` CR，并根据其规约执行挂接或解除挂接操作。

  </div>

  </div>

### The CSI Volume Attachment Flow｜CSI 卷挂接流程

<div class="bilingual-unit">

<div lang="en">

When a pod that uses a Longhorn PersistentVolumeClaim (PVC) is scheduled onto a node, the CSI volume attachment workflow is triggered.

</div>

<div lang="zh-CN">

当使用 Longhorn 持久卷申领（PVC）的 Pod 被调度到某个节点上时，就会触发 CSI 卷挂接流程。

</div>

</div>

1. <div class="bilingual-unit">

   <div lang="en">

   **kubelet Request**: The kubelet on the target node detects that a Longhorn volume needs to be mounted and notifies the Kubernetes `attach-detach-controller`.

   </div>

   <div lang="zh-CN">

   **kubelet 发出请求**。目标节点上的 kubelet 检测到需要挂载 Longhorn 卷，便通知 Kubernetes 的 `attach-detach-controller`。

   </div>

   </div>

2. <div class="bilingual-unit">

   <div lang="en">

   **Kubernetes `VolumeAttachment` Creation**: The `attach-detach-controller` creates a Kubernetes `VolumeAttachment` object, specifying the Longhorn CSI driver (`driver.longhorn.io`), the target node name, and the persistent volume name.

   </div>

   <div lang="zh-CN">

   **创建 Kubernetes `VolumeAttachment`**。`attach-detach-controller` 创建一个 Kubernetes `VolumeAttachment` 对象，指定 Longhorn CSI 驱动（`driver.longhorn.io`）、目标节点名称和持久卷名称。

   </div>

   </div>

3. <div class="bilingual-unit">

   <div lang="en">

   **`external-attacher` Triggers CSI Call**: The `external-attacher` sidecar container observes the new Kubernetes `VolumeAttachment` object and issues a `ControllerPublishVolume` gRPC call to the `longhorn-csi-plugin`.

   </div>

   <div lang="zh-CN">

   **`external-attacher` 触发 CSI 调用**。`external-attacher` 边车容器观测到新的 Kubernetes `VolumeAttachment` 对象，随即向 `longhorn-csi-plugin` 发起 `ControllerPublishVolume` gRPC 调用。

   </div>

   </div>

4. <div class="bilingual-unit">

   <div lang="en">

   **Longhorn `VolumeAttachment` CR Creation**: Rather than attaching the volume directly, the `longhorn-csi-plugin` creates a Longhorn `VolumeAttachment` custom resource (CR). It adds an **attachment ticket** to the CR’s spec to represent the attachment request.

   </div>

   <div lang="zh-CN">

   **创建 Longhorn `VolumeAttachment` CR**。`longhorn-csi-plugin` 会先创建一个 Longhorn `VolumeAttachment` 自定义资源（CR），在其规约中添加一张**挂接票据**来表示本次挂接请求。插件本身不直接挂接卷。

   </div>

   </div>

5. <div class="bilingual-unit">

   <div lang="en">

   **Longhorn Controller Reconciliation**: The `longhorn-volume-attachment-controller`, a sub-controller within `longhorn-manager`, detects the new ticket and begins reconciliation. It verifies that the volume is available and updates the corresponding Volume CR’s `spec.nodeID` with the target node name.

   </div>

   <div lang="zh-CN">

   **Longhorn 控制器进行调谐**。`longhorn-volume-attachment-controller` 是 `longhorn-manager` 内部的子控制器。它检测到新票据后开始调谐，确认卷可用，并将相应 Volume CR 的 `spec.nodeID` 更新为目标节点名称。

   </div>

   </div>

6. <div class="bilingual-unit">

   <div lang="en">

   **`longhorn-manager` Executes Attachment**: After detecting that `spec.nodeID` is set, `longhorn-manager` starts the Longhorn Engine on the specified node to complete the attachment.

   </div>

   <div lang="zh-CN">

   **`longhorn-manager` 执行挂接**。检测到 `spec.nodeID` 已设置后，`longhorn-manager` 在指定节点上启动 Longhorn Engine，完成挂接操作。

   </div>

   </div>

7. <div class="bilingual-unit">

   <div lang="en">

   **Volume Attachment Completion**:

   </div>

   <div lang="zh-CN">

   **完成卷挂接**。

   </div>

   </div>

   - <div class="bilingual-unit">

     <div lang="en">

     `longhorn-manager` updates the Volume CR’s status to reflect that the volume is attached.

     </div>

     <div lang="zh-CN">

     `longhorn-manager` 更新 Volume CR 的状态，表明卷已挂接。

     </div>

     </div>

   - <div class="bilingual-unit">

     <div lang="en">

     The `longhorn-volume-attachment-controller` updates the Longhorn `VolumeAttachment` CR’s status to indicate success.

     </div>

     <div lang="zh-CN">

     `longhorn-volume-attachment-controller` 更新 Longhorn `VolumeAttachment` CR 的状态，表明操作成功。

     </div>

     </div>

   - <div class="bilingual-unit">

     <div lang="en">

     The `longhorn-csi-plugin` receives the successful status and responds to the `external-attacher`.

     </div>

     <div lang="zh-CN">

     `longhorn-csi-plugin` 收到成功状态，并向 `external-attacher` 返回响应。

     </div>

     </div>

   - <div class="bilingual-unit">

     <div lang="en">

     Finally, the `external-attacher` marks the Kubernetes `VolumeAttachment` object’s `status.attached` field as `true`.

     </div>

     <div lang="zh-CN">

     最后，`external-attacher` 将 Kubernetes `VolumeAttachment` 对象的 `status.attached` 字段设为 `true`。

     </div>

     </div>

8. <div class="bilingual-unit">

   <div lang="en">

   **kubelet Mounts the Volume**: Once the volume is marked as attached, the kubelet proceeds with the `NodeStageVolume` and `NodePublishVolume` CSI calls to mount the volume into the pod’s container.

   </div>

   <div lang="zh-CN">

   **kubelet 挂载卷**。卷标记为已挂接后，kubelet 接着调用 CSI 的 `NodeStageVolume` 和 `NodePublishVolume`，将卷挂载到 Pod 的容器中。

   </div>

   </div>

### The CSI Volume Detachment Flow｜CSI 解除卷挂接的流程

<div class="bilingual-unit">

<div lang="en">

When a pod using a Longhorn volume is deleted or rescheduled, the CSI detachment workflow is triggered.

</div>

<div lang="zh-CN">

使用 Longhorn 卷的 Pod 被删除或重新调度时，就会触发 CSI 解除卷挂接的流程。

</div>

</div>

1. <div class="bilingual-unit">

   <div lang="en">

   **kubelet Request**: The kubelet signals to the Kubernetes `attach-detach-controller` that the volume is no longer needed on the node.

   </div>

   <div lang="zh-CN">

   **kubelet 发出请求**。kubelet 通知 Kubernetes 的 `attach-detach-controller`，该节点不再需要这个卷。

   </div>

   </div>

2. <div class="bilingual-unit">

   <div lang="en">

   **Kubernetes `VolumeAttachment` Deletion**: The `attach-detach-controller` deletes the corresponding Kubernetes `VolumeAttachment` object.

   </div>

   <div lang="zh-CN">

   **删除 Kubernetes `VolumeAttachment`**。`attach-detach-controller` 删除相应的 Kubernetes `VolumeAttachment` 对象。

   </div>

   </div>

3. <div class="bilingual-unit">

   <div lang="en">

   **`external-attacher` Triggers CSI Call**: The `external-attacher` observes the deletion and initiates a `ControllerUnpublishVolume` gRPC call to the `longhorn-csi-plugin`.

   </div>

   <div lang="zh-CN">

   **`external-attacher` 触发 CSI 调用**。`external-attacher` 观测到删除操作，向 `longhorn-csi-plugin` 发起 `ControllerUnpublishVolume` gRPC 调用。

   </div>

   </div>

4. <div class="bilingual-unit">

   <div lang="en">

   **Attachment Ticket Removal**: The `longhorn-csi-plugin` processes the request by updating the Longhorn `VolumeAttachment` CR to remove the relevant attachment ticket.

   </div>

   <div lang="zh-CN">

   **移除挂接票据**。`longhorn-csi-plugin` 处理该请求，更新 Longhorn `VolumeAttachment` CR，从中移除相关挂接票据。

   </div>

   </div>

5. <div class="bilingual-unit">

   <div lang="en">

   **Longhorn Controller Reconciliation**: The `longhorn-volume-attachment-controller` detects that the ticket has been removed. If no other tickets exist for the volume, it clears the `spec.nodeID` field in the Longhorn Volume CR.

   </div>

   <div lang="zh-CN">

   **Longhorn 控制器进行调谐**。`longhorn-volume-attachment-controller` 检测到票据已被移除。如果该卷没有其他票据，控制器就会清空 Longhorn Volume CR 的 `spec.nodeID` 字段。

   </div>

   </div>

6. <div class="bilingual-unit">

   <div lang="en">

   **`longhorn-manager` Executes Detachment**: With the `spec.nodeID` cleared, `longhorn-manager` initiates the detachment process by stopping the Longhorn Engine on the node.

   </div>

   <div lang="zh-CN">

   **`longhorn-manager` 执行解除挂接**。`spec.nodeID` 清空后，`longhorn-manager` 通过停止该节点上的 Longhorn Engine 来启动解除挂接流程。

   </div>

   </div>

7. <div class="bilingual-unit">

   <div lang="en">

   **Volume Detachment Completion**:

   </div>

   <div lang="zh-CN">

   **完成解除挂接**。

   </div>

   </div>

   - <div class="bilingual-unit">

     <div lang="en">

     `longhorn-manager` updates the Volume CR’s status to indicate that the volume is detached.

     </div>

     <div lang="zh-CN">

     `longhorn-manager` 更新 Volume CR 的状态，表明卷已解除挂接。

     </div>

     </div>

   - <div class="bilingual-unit">

     <div lang="en">

     The `longhorn-csi-plugin` receives confirmation and responds with success to the `external-attacher`.

     </div>

     <div lang="zh-CN">

     `longhorn-csi-plugin` 收到确认后，向 `external-attacher` 返回成功响应。

     </div>

     </div>

   - <div class="bilingual-unit">

     <div lang="en">

     The `external-attacher` removes the finalizer from the Kubernetes `VolumeAttachment` object, allowing the API server to fully delete it.

     </div>

     <div lang="zh-CN">

     `external-attacher` 从 Kubernetes 的 `VolumeAttachment` 对象中移除终结器（finalizer），让 API 服务器可以彻底删除这个对象。

     </div>

     </div>

### Summary of the Workflow｜流程小结

<div class="bilingual-unit">

<div lang="en">

Longhorn extends the native volume attachment mechanism of Kubernetes by introducing a custom `VolumeAttachment` CR. This design provides several advantages:

</div>

<div lang="zh-CN">

Longhorn 通过引入自定义的 `VolumeAttachment` CR 扩展了 Kubernetes 原生的卷挂接机制。这种设计有以下几个优点。

</div>

</div>

- <div class="bilingual-unit">

  <div lang="en">

  **Decoupling and Abstraction**: The custom resource encapsulates complex attach or detach logic within Longhorn, reducing the responsibilities of the `longhorn-csi-plugin`.

  </div>

  <div lang="zh-CN">

  **解耦与抽象**。自定义资源将复杂的挂接或解除挂接逻辑封装在 Longhorn 内部，让 `longhorn-csi-plugin` 需要承担的职责更少。

  </div>

  </div>

- <div class="bilingual-unit">

  <div lang="en">

  **Fine-Grained Control**: The attachment ticket system enables Longhorn to handle requests from multiple sources (for example, pods, snapshots, backups) while ensuring only one valid attachment per volume at any time.

  </div>

  <div lang="zh-CN">

  **细粒度控制**。挂接票据机制使 Longhorn 可以处理来自多个源头（例如 Pod、快照、备份）的请求，同时确保任意时刻每个卷都只有一个有效的挂接。

  </div>

  </div>

- <div class="bilingual-unit">

  <div lang="en">

  **Observability and Troubleshooting**: The CR gives clear visibility into attachment state and history of the volume, simplifying monitoring and troubleshooting.

  </div>

  <div lang="zh-CN">

  **可观测性与故障排查**。通过 CR 可以清楚地看到卷的挂接状态和历史记录，便于监控和排障。

  </div>

  </div>

<div class="bilingual-unit">

<div lang="en">

In summary, the Kubernetes `VolumeAttachment` object initiates the attachment or detachment process, while Longhorn’s custom `VolumeAttachment` CR orchestrates and manages the actual operations internally.

</div>

<div lang="zh-CN">

总的来说，Kubernetes 的 `VolumeAttachment` 对象发起挂接或解除挂接流程，Longhorn 自定义的 `VolumeAttachment` CR 则在内部编排和管理实际操作。

</div>

</div>

<aside class="translator-note edition-note" id="lh-note-90">

<div class="bilingual-unit">

<div lang="en">

**Editor’s note · Older clusters**　This document covers 1.13.1. On an older cluster such as 1.6.1, trace binding, attachment and mounting in sequence. Check the controllers, fields and request sources against the resources and logs for the installed version.

</div>

<div lang="zh-CN">

**译注 · 排查较早版本的集群**　本篇描述的是 1.13.1。排查 1.6.1 等旧版集群时，可以沿着“绑定 → 挂接 → 挂载”定位停在哪一步。具体控制器、字段和请求来源仍需结合所用版本的资源与日志核实。

</div>

</div>

</aside>

## Troubleshooting Volume Attachment Issues｜排查卷挂接问题

<div class="bilingual-unit">

<div lang="en">

This section outlines common issues related to volume attachment and provides recommended resolution steps. Before making any changes, carefully inspect system logs and the relevant custom resources to avoid disrupting active workloads.

</div>

<div lang="zh-CN">

本节列出卷挂接时的常见问题和建议的解决步骤。在做出任何改动之前，请仔细检查系统日志和相关自定义资源，以免影响正在运行的工作负载。

</div>

</div>

### Volume is Stuck in `Attaching` or `Detaching` State｜卷长时间停留在 `Attaching` 或 `Detaching` 状态

<div class="bilingual-unit">

<div lang="en">

When a volume remains in the `Attaching` or `Detaching` state for an extended period, the cause is often related to stale or conflicting attachment tickets in the Longhorn `VolumeAttachment` CR.

</div>

<div lang="zh-CN">

卷长时间停留在 `Attaching` 或 `Detaching` 状态时，原因往往是 Longhorn `VolumeAttachment` CR 中存在过时或相互冲突的挂接票据。

</div>

</div>

#### Possible Causes｜可能的原因

- <div class="bilingual-unit">

  <div lang="en">

  **Stale or Orphaned Tickets**: A ticket from a previous workload (for example, a deleted pod or completed backup job) was not properly removed and still exists under `spec.attachmentTickets`.

  </div>

  <div lang="zh-CN">

  **过时或孤立的票据**。之前的工作负载（例如已删除的 Pod 或已完成的备份任务）留下的票据没有正确移除，仍然存在于 `spec.attachmentTickets` 中。

  </div>

  </div>

- <div class="bilingual-unit">

  <div lang="en">

  **Conflicting Tickets**: An existing ticket (for example, from the CSI attacher) blocks a new request (for example, a manual detach or move to a different node).

  </div>

  <div lang="zh-CN">

  **相互冲突的票据**。已有票据（例如 CSI 挂接组件发出的票据）阻塞了新的请求（例如手动解除挂接，或迁移到另一节点）。

  </div>

  </div>

#### Resolution Steps｜解决步骤

1. <div class="bilingual-unit">

   <div lang="en">

   **Inspect the Longhorn `VolumeAttachment` CR**: Use the following command to view the attachment tickets:

   </div>

   <div lang="zh-CN">

   **检查 Longhorn `VolumeAttachment` CR**。使用以下命令查看挂接票据。

   </div>

   </div>

   ```bash
   kubectl -n longhorn-system get volumeattachment.longhorn.io <volume-name> -o yaml
   ```

2. <div class="bilingual-unit">

   <div lang="en">

   **Analyze Ticket Sources**: Look under `spec.attachmentTickets` and check the `type` field for each ticket to identify its source (for example, `csi-attacher`, `backup-controller`, etc.).

   </div>

   <div lang="zh-CN">

   **分析票据来源**。查看 `spec.attachmentTickets`，检查每张票据的 `type` 字段以确定来源，例如 `csi-attacher`、`backup-controller` 等。

   </div>

   </div>

3. <div class="bilingual-unit">

   <div lang="en">

   **Remove Invalid Tickets with Caution**: If you confirm a ticket is no longer needed (for example, its corresponding pod has been deleted), you may remove it by editing the CR.

   </div>

   <div lang="zh-CN">

   **谨慎移除无效票据**。如果确认某张票据已不再需要（例如对应的 Pod 已经删除），可以编辑 CR 将其移除。

   </div>

   </div>

<blockquote style="quotes: none">

<div class="bilingual-unit">

<div lang="en">

**Warning:**

</div>

<div lang="zh-CN">

**警告**

</div>

</div>

<div class="bilingual-unit">

<div lang="en">

Deleting an active ticket can cause serious disruptions. If you remove a ticket still required by a running workload, Longhorn interprets this as a detach request:

</div>

<div lang="zh-CN">

删除仍在使用的票据可能对服务造成严重影响。如果移除运行中的工作负载仍然需要的票据，Longhorn 会把它视为解除挂接请求。

</div>

</div>

- <div class="bilingual-unit">

  <div lang="en">

  The volume engine will stop on the node, causing the pod to lose storage access and encounter I/O errors, likely crashing the pod.

  </div>

  <div lang="zh-CN">

  节点上的卷引擎将停止运行，导致 Pod 失去存储访问权限并遇到 I/O 错误，Pod 很可能因此崩溃。

  </div>

  </div>

- <div class="bilingual-unit">

  <div lang="en">

  Kubernetes CSI will eventually detect the issue and re-attach the volume, recreating the ticket, but this causes downtime and may require manual pod restart.

  </div>

  <div lang="zh-CN">

  Kubernetes CSI 最终会检测到问题，重新挂接卷并重新创建票据，但这一过程会造成停机，还可能需要手动重启 Pod。

  </div>

  </div>

<div class="bilingual-unit">

<div lang="en">

Always verify that the workload related to the ticket is inactive before removing it.

</div>

<div lang="zh-CN">

移除票据之前，务必确认与该票据关联的工作负载已经停止运行。

</div>

</div>

</blockquote>

4. <div class="bilingual-unit">

   <div lang="en">

   **Verify the State**: After removing invalid tickets, Longhorn should be able to complete the attach or detach operation successfully.

   </div>

   <div lang="zh-CN">

   **验证状态**。移除无效票据后，Longhorn 应当能顺利完成挂接或解除挂接操作。

   </div>

   </div>

### Case Study｜案例分析

<aside class="translator-note edition-note" id="lh-note-108">

<div class="bilingual-unit">

<div lang="en">

**Editor’s note · Check the request source**　Each case below involves a particular stale request or failed job. Check which workloads and nodes are using the volume before making a change. A ticket’s name alone cannot tell you whether it is stale.

</div>

<div lang="zh-CN">

**译注 · 先核实请求来源**　以下两例分别涉及遗留请求和失败任务。操作前要核实卷、节点与工作负载的实际使用关系。仅凭票据名称无法判定它已失效。

</div>

</div>

</aside>

#### Case 1: Failure to Attach Volume Due to Unexpected `longhorn-ui` Attachment Ticket｜案例一　意外出现的 `longhorn-ui` 挂接票据导致卷无法挂接

- <div class="bilingual-unit">

  <div lang="en">

  **Issue**: Longhorn [#8339](https://github.com/longhorn/longhorn/issues/8339)

  </div>

  <div lang="zh-CN">

  **相关问题**　Longhorn [#8339](https://github.com/longhorn/longhorn/issues/8339)

  </div>

  </div>

- <div class="bilingual-unit">

  <div lang="en">

  **Symptom**:

  </div>

  <div lang="zh-CN">

  **症状**

  </div>

  </div>

  - <div class="bilingual-unit">

    <div lang="en">

    Workloads using the affected volume remain stuck in `Pending` state.

    </div>

    <div lang="zh-CN">

    使用受影响卷的工作负载一直停留在 `Pending` 状态。

    </div>

    </div>

  - <div class="bilingual-unit">

    <div lang="en">

    The Longhorn `VolumeAttachment` CR contains an unexpected ticket from `longhorn-ui`.

    </div>

    <div lang="zh-CN">

    Longhorn `VolumeAttachment` CR 中有一张意外出现的、来自 `longhorn-ui` 的票据。

    </div>

    </div>

- <div class="bilingual-unit">

  <div lang="en">

  **Workaround**:

  </div>

  <div lang="zh-CN">

  **临时解决方法**

  </div>

  </div>

  - <div class="bilingual-unit">

    <div lang="en">

    Inspect the `VolumeAttachment` CR:

    </div>

    <div lang="zh-CN">

    检查 `VolumeAttachment` CR。

    </div>

    </div>

    ```bash
    kubectl -n longhorn-system get volumeattachment.longhorn.io <volume-name> -o yaml
    ```

  - <div class="bilingual-unit">

    <div lang="en">

    If you find a `longhorn-ui` attachment ticket, remove the entire ticket block from the CR.

    </div>

    <div lang="zh-CN">

    如果发现来自 `longhorn-ui` 的挂接票据，请从 CR 中移除这张票据对应的整个配置块。

    </div>

    </div>

#### Case 2: Volume Fails to Attach to New Node Due to Backup Job Stuck in Pending State｜案例二　备份任务卡在 Pending 状态，卷无法挂接到新节点

- <div class="bilingual-unit">

  <div lang="en">

  **Issue**: Longhorn [#10090](https://github.com/longhorn/longhorn/issues/10090)

  </div>

  <div lang="zh-CN">

  **相关问题**　Longhorn [#10090](https://github.com/longhorn/longhorn/issues/10090)

  </div>

  </div>

- <div class="bilingual-unit">

  <div lang="en">

  **Symptom**:

  </div>

  <div lang="zh-CN">

  **症状**

  </div>

  </div>

  - <div class="bilingual-unit">

    <div lang="en">

    When a workload is rescheduled to a different node, the volume fails to follow.

    </div>

    <div lang="zh-CN">

    工作负载被重新调度到另一个节点后，卷未能随之迁移。

    </div>

    </div>

  - <div class="bilingual-unit">

    <div lang="en">

    Backup jobs referencing non-existent snapshots remain stuck in `Pending` state, with `status.message` containing `failed to get the snapshot ... not found`.

    </div>

    <div lang="zh-CN">

    引用了不存在的快照的备份任务一直停留在 `Pending` 状态，且 `status.message` 中包含 `failed to get the snapshot ... not found`。

    </div>

    </div>

  - <div class="bilingual-unit">

    <div lang="en">

    These stuck backup jobs hold onto the volume, blocking detach/reattach.

    </div>

    <div lang="zh-CN">

    这些卡住的备份任务一直占用着卷，阻碍了解除挂接和重新挂接。

    </div>

    </div>

- <div class="bilingual-unit">

  <div lang="en">

  **Workaround**:

  </div>

  <div lang="zh-CN">

  **临时解决方法**

  </div>

  </div>

  1. <div class="bilingual-unit">

     <div lang="en">

     Check the Longhorn `VolumeAttachment` CR for any tickets locking the volume:

     </div>

     <div lang="zh-CN">

     检查 Longhorn `VolumeAttachment` CR 中有没有票据锁住该卷。

     </div>

     </div>

     ```bash
     kubectl -n longhorn-system get volumeattachment.longhorn.io <volume-name> -o yaml
     ```

  2. <div class="bilingual-unit">

     <div lang="en">

     If you see a ticket from the backup controller, a backup job is locking the volume.

     </div>

     <div lang="zh-CN">

     如果看到一张来自备份控制器的票据，说明有备份任务锁住了这个卷。

     </div>

     </div>

  3. <div class="bilingual-unit">

     <div lang="en">

     **Do not delete the `backup-*` attachment ticket directly**, as Longhorn will recreate it.

     </div>

     <div lang="zh-CN">

     **不要直接删除 `backup-*` 挂接票据**，因为 Longhorn 会重新创建它。

     </div>

     </div>

  4. <div class="bilingual-unit">

     <div lang="en">

     Instead, resolve the stuck backup job by removing any `Backup` CRs with:

     </div>

     <div lang="zh-CN">

     应当移除满足以下条件的 `Backup` CR，解决备份任务卡住的问题。

     </div>

     </div>

     - `status.state = pending`

     - <div class="bilingual-unit">

       <div lang="en">

       `status.message` containing `Failed to get the Snapshot...`

       </div>

       <div lang="zh-CN">

       `status.message` 中包含 `Failed to get the Snapshot...`

       </div>

       </div>

     <div class="bilingual-unit">

     <div lang="en">

     This releases the volume and allows it to be reattached.

     </div>

     <div lang="zh-CN">

     这样就能释放该卷，让它可以重新挂接。

     </div>

     </div>
