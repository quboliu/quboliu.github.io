---
author: "Longhorn"
pubDatetime: 2026-12-19T16:17:59+00:00
modDatetime: 2026-12-19T16:59:20+00:00
timezone: "UTC"
title: "Node Failure Handling with Longhorn｜Longhorn 如何处理节点故障"
contentType: "docs-translation"
area: "storage-systems"
lang: "zh-CN"
draft: false
featured: false
tags: ["Longhorn", "Kubernetes", "StatefulSet", "VolumeAttachment"]
description: "节点失联后，Pod 和卷会经历哪些状态？本文介绍 Longhorn 的 Pod 删除策略，以及节点在不同时间重新上线时，挂接和挂载如何恢复。"
bilingual: true
---

<aside class="source-note">

- Longhorn 1.13.1 · [Node Failure Handling with Longhorn](https://longhorn.io/docs/1.13.1/high-availability/node-failure/)
- © 2019–2026 Longhorn, a Series of LF Projects, LLC · [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/) · 中文翻译与网页重排

</aside>

<aside class="translator-note reading-guide">

<div class="bilingual-unit">

<div lang="en">

**Reading guide**　Why can the old pod remain in Terminating and the new one in ContainerCreating even when healthy replicas are available?

</div>

<div lang="zh-CN">

**导读**　还有健康副本，为什么旧 Pod 仍可能卡在 Terminating，新 Pod 仍可能卡在 ContainerCreating？

</div>

</div>

</aside>

## What to expect when a Kubernetes Node fails｜Kubernetes 节点发生故障时会怎样

<div class="bilingual-unit">

<div lang="en">

This section is aimed to inform users of what happens during a node failure and what is expected during the recovery.

</div>

<div lang="zh-CN">

本节介绍节点发生故障时会出现的情况，以及恢复过程中可能发生的事情。

</div>

</div>

<aside class="translator-note edition-note" id="lh-note-2">

<div class="bilingual-unit">

<div lang="en">

**Editor’s note · Timing assumptions**　These times describe one scenario. Kubernetes adds 300-second tolerations for `node.kubernetes.io/not-ready` and `node.kubernetes.io/unreachable` by default. A pod or controller can specify other values. Compare the [tolerations](https://kubernetes.io/docs/concepts/scheduling-eviction/taint-and-toleration/) with the event timeline.

</div>

<div lang="zh-CN">

**译注 · 示例时间**　下文的分钟数沿用官网场景。Kubernetes 对 `node.kubernetes.io/not-ready` 和 `node.kubernetes.io/unreachable` 默认添加 300 秒的容忍时间，Pod 或控制器可以显式指定其他值。排查时应核对[污点与容忍度](https://kubernetes.io/docs/concepts/scheduling-eviction/taint-and-toleration/)和事件时间线。

</div>

</div>

</aside>

<div class="bilingual-unit">

<div lang="en">

After **one minute**, `kubectl get nodes` will report `NotReady` for the failure node.

</div>

<div lang="zh-CN">

**1 分钟**后，运行 `kubectl get nodes` 会看到故障节点的状态为 `NotReady`。

</div>

</div>

<div class="bilingual-unit">

<div lang="en">

After about **five minutes**, the states of all the pods on the `NotReady` node will change to either `Unknown` or `NodeLost`.

</div>

<div lang="zh-CN">

约 **5 分钟**后，`NotReady` 节点上的所有 Pod 都会转为 `Unknown` 或 `NodeLost` 状态。

</div>

</div>

<div class="bilingual-unit">

<div lang="en">

StatefulSets have a stable identity, so Kubernetes won’t force delete the pod for the user. See the [official Kubernetes documentation about forcing the deletion of a StatefulSet](https://kubernetes.io/docs/tasks/run-application/force-delete-stateful-set-pod/).

</div>

<div lang="zh-CN">

StatefulSet 中的 Pod 具有稳定的标识，因此 Kubernetes 不会替用户强制删除这些 Pod。请参阅 [Kubernetes 官方文档中关于强制删除 StatefulSet 的说明](https://kubernetes.io/docs/tasks/run-application/force-delete-stateful-set-pod/)。

</div>

</div>

<div class="bilingual-unit">

<div lang="en">

Deployments don’t have a stable identity, but for the Read-Write-Once type of storage, since it cannot be attached to two nodes at the same time, the new pod created by Kubernetes won’t be able to start due to the RWO volume still attached to the old pod, on the lost node.

</div>

<div lang="zh-CN">

Deployment 中的 Pod 没有稳定的标识。不过，对于 Read-Write-Once（RWO）类型的存储，同一个卷无法同时挂接到两个节点。由于 RWO 卷仍然挂接在失联节点上的旧 Pod 上，Kubernetes 创建的新 Pod 将无法启动。

</div>

</div>

<div class="bilingual-unit">

<div lang="en">

In both cases, Kubernetes will automatically evict the pod (set deletion timestamp for the pod) on the lost node, then try to **recreate a new one with old volumes**. Because the evicted pod gets stuck in `Terminating` state and the attached volumes cannot be released/reused, the new pod will get stuck in `ContainerCreating` state, if there is no intervene from admin or storage software.

</div>

<div lang="zh-CN">

在这两种情况下，Kubernetes 都会自动驱逐失联节点上的 Pod（为 Pod 设置删除时间戳），然后尝试**用原来的卷重新创建一个 Pod**。被驱逐的 Pod 会一直停留在 `Terminating` 状态，挂接的卷也无法释放或复用。如果管理员或存储软件不介入，新 Pod 就会一直停留在 `ContainerCreating` 状态。

</div>

</div>

## Longhorn Pod Deletion Policy When Node is Down｜节点宕机时 Longhorn 的 Pod 删除策略

<div class="bilingual-unit">

<div lang="en">

Longhorn provides an option to help users automatically force delete terminating pods of StatefulSet/Deployment on the node that is down. After force deleting, Kubernetes will detach the Longhorn volume and spin up replacement pods on a new node.

</div>

<div lang="zh-CN">

Longhorn 提供了一个选项，可以自动强制删除宕机节点上由 StatefulSet 或 Deployment 管理、正在终止的 Pod。强制删除后，Kubernetes 会解除 Longhorn 卷的挂接，并在新节点上启动替代 Pod。

</div>

</div>

<aside class="translator-note edition-note" id="lh-note-9">

<div class="bilingual-unit">

<div lang="en">

**Editor’s note · Before force deletion**　An unreachable node may still be running. Confirm that the old instance has stopped writing or has been isolated. Force deletion can leave two instances with the same identity. See [the Kubernetes guidance on StatefulSet pods](https://kubernetes.io/docs/tasks/run-application/force-delete-stateful-set-pod/).

</div>

<div lang="zh-CN">

**译注 · 强制删除之前**　即使控制面看不到节点，仍需确认旧实例已停止写入或已被隔离。强制删除 StatefulSet Pod 可能让两个具有相同身份的实例同时存在。见 [Kubernetes 强制删除说明](https://kubernetes.io/docs/tasks/run-application/force-delete-stateful-set-pod/)。

</div>

</div>

</aside>

<div class="bilingual-unit">

<div lang="en">

You can find more detail about the setting options in the `Pod Deletion Policy When Node is Down` in the **Settings** tab in the Longhorn UI or [Settings reference](https://longhorn.io/docs/1.13.1/references/settings/#pod-deletion-policy-when-node-is-down)

</div>

<div lang="zh-CN">

关于各选项的详情，请查看 Longhorn UI **Settings** 选项卡中的 `Pod Deletion Policy When Node is Down`，或查阅[设置参考](https://longhorn.io/docs/1.13.1/references/settings/#pod-deletion-policy-when-node-is-down)。

</div>

</div>

## What to expect when a failed Kubernetes Node recovers｜发生故障的 Kubernetes 节点恢复时会怎样

<div class="bilingual-unit">

<div lang="en">

If the node is back online within 5 - 6 minutes of the failure, Kubernetes will restart pods, unmount, and re-mount volumes without volume re-attaching and VolumeAttachment cleanup.

</div>

<div lang="zh-CN">

如果节点在发生故障后的 5 至 6 分钟内重新上线，Kubernetes 会重启 Pod，卸载卷并重新挂载，期间不会重新挂接卷，也不会清理 VolumeAttachment。

</div>

</div>

<div class="bilingual-unit">

<div lang="en">

Because the volume engines would be down after the node is down, this direct remount won’t work since the device no longer exists on the node.

</div>

<div lang="zh-CN">

由于节点宕机后卷引擎也会停止运行，节点上的设备已不存在，因此这样直接重新挂载无法成功。

</div>

</div>

<div class="bilingual-unit">

<div lang="en">

In this case, Longhorn will detach and re-attach the volumes to recover the volume engines, so that the pods can remount/reuse the volumes safely.

</div>

<div lang="zh-CN">

此时，Longhorn 会先解除卷的挂接，再重新挂接，以恢复卷引擎。这样，Pod 就能安全地重新挂载并复用这些卷。

</div>

</div>

<div class="bilingual-unit">

<div lang="en">

If the node is not back online within 5 - 6 minutes of the failure, Kubernetes will try to delete all unreachable pods based on the pod eviction mechanism and these pods will be in a `Terminating` state. See [pod eviction timeout](https://kubernetes.io/docs/concepts/architecture/nodes/#node-controller) for details.

</div>

<div lang="zh-CN">

如果节点在发生故障后的 5 至 6 分钟内没有重新上线，Kubernetes 会依据 Pod 驱逐机制尝试删除所有不可达的 Pod，这些 Pod 将进入 `Terminating` 状态。详情参见 [Pod 驱逐超时](https://kubernetes.io/docs/concepts/architecture/nodes/#node-controller)。

</div>

</div>

<div class="bilingual-unit">

<div lang="en">

Then if the failed node is recovered later, Kubernetes will restart those terminating pods, detach the volumes, wait for the old VolumeAttachment cleanup, and reuse(re-attach & re-mount) the volumes. Typically these steps may take 1 ~ 7 minutes.

</div>

<div lang="zh-CN">

如果故障节点随后恢复，Kubernetes 会重启那些正在终止的 Pod，解除卷的挂接，等待旧的 VolumeAttachment 清理完毕，然后复用这些卷（重新挂接并重新挂载）。这一过程通常需要 1 至 7 分钟。

</div>

</div>

<div class="bilingual-unit">

<div lang="en">

In this case, detaching and re-attaching operations are already included in the Kubernetes recovery procedures. Hence no extra operation is needed and the Longhorn volumes will be available after the above steps.

</div>

<div lang="zh-CN">

此时，Kubernetes 恢复流程本身已包含解除挂接和重新挂接的操作，因此无须额外操作。完成上述步骤后，Longhorn 卷即可使用。

</div>

</div>

<div class="bilingual-unit">

<div lang="en">

For all above recovery scenarios, Longhorn will handle those steps automatically with the association of Kubernetes.

</div>

<div lang="zh-CN">

在上述所有恢复场景中，Longhorn 都会与 Kubernetes 配合，自动完成这些步骤。

</div>

</div>
