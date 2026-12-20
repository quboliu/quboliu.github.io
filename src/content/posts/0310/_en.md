---
author: "Longhorn"
pubDatetime: 2026-12-19T16:17:59+00:00
modDatetime: 2026-12-19T16:59:20+00:00
timezone: "UTC"
title: "Node Failure Handling with Longhorn"
contentType: "docs-translation"
area: "storage-systems"
lang: "en"
draft: false
featured: false
tags: ["Longhorn", "Kubernetes", "StatefulSet", "VolumeAttachment"]
description: "What happens to pods and volumes when a node fails, how Longhorn handles terminating pods, and how recovery depends on when the node comes back online."
sourceDigest: "7afe6c6cf76e2738bdd7e7846c90ccc39ddc287321f8ea22168995fa0a58829b"
---

<aside class="source-note">

- Longhorn 1.13.1 · [Node Failure Handling with Longhorn](https://longhorn.io/docs/1.13.1/high-availability/node-failure/)
- © 2019–2026 Longhorn, a Series of LF Projects, LLC · [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/) · Web edition

</aside>

<aside class="translator-note reading-guide">

**Reading guide**　Why can the old pod remain in Terminating and the new one in ContainerCreating even when healthy replicas are available?

</aside>

## What to expect when a Kubernetes Node fails

This section is aimed to inform users of what happens during a node failure and what is expected during the recovery.

<aside class="translator-note edition-note" id="lh-note-2">

**Editor’s note · Timing assumptions**　These times describe one scenario. Kubernetes adds 300-second tolerations for `node.kubernetes.io/not-ready` and `node.kubernetes.io/unreachable` by default. A pod or controller can specify other values. Compare the [tolerations](https://kubernetes.io/docs/concepts/scheduling-eviction/taint-and-toleration/) with the event timeline.

</aside>

After **one minute**, `kubectl get nodes` will report `NotReady` for the failure node.

After about **five minutes**, the states of all the pods on the `NotReady` node will change to either `Unknown` or `NodeLost`.

StatefulSets have a stable identity, so Kubernetes won’t force delete the pod for the user. See the [official Kubernetes documentation about forcing the deletion of a StatefulSet](https://kubernetes.io/docs/tasks/run-application/force-delete-stateful-set-pod/).

Deployments don’t have a stable identity, but for the Read-Write-Once type of storage, since it cannot be attached to two nodes at the same time, the new pod created by Kubernetes won’t be able to start due to the RWO volume still attached to the old pod, on the lost node.

In both cases, Kubernetes will automatically evict the pod (set deletion timestamp for the pod) on the lost node, then try to **recreate a new one with old volumes**. Because the evicted pod gets stuck in `Terminating` state and the attached volumes cannot be released/reused, the new pod will get stuck in `ContainerCreating` state, if there is no intervene from admin or storage software.

## Longhorn Pod Deletion Policy When Node is Down

Longhorn provides an option to help users automatically force delete terminating pods of StatefulSet/Deployment on the node that is down. After force deleting, Kubernetes will detach the Longhorn volume and spin up replacement pods on a new node.

<aside class="translator-note edition-note" id="lh-note-9">

**Editor’s note · Before force deletion**　An unreachable node may still be running. Confirm that the old instance has stopped writing or has been isolated. Force deletion can leave two instances with the same identity. See [the Kubernetes guidance on StatefulSet pods](https://kubernetes.io/docs/tasks/run-application/force-delete-stateful-set-pod/).

</aside>

You can find more detail about the setting options in the `Pod Deletion Policy When Node is Down` in the **Settings** tab in the Longhorn UI or [Settings reference](https://longhorn.io/docs/1.13.1/references/settings/#pod-deletion-policy-when-node-is-down)

## What to expect when a failed Kubernetes Node recovers

If the node is back online within 5 - 6 minutes of the failure, Kubernetes will restart pods, unmount, and re-mount volumes without volume re-attaching and VolumeAttachment cleanup.

Because the volume engines would be down after the node is down, this direct remount won’t work since the device no longer exists on the node.

In this case, Longhorn will detach and re-attach the volumes to recover the volume engines, so that the pods can remount/reuse the volumes safely.

If the node is not back online within 5 - 6 minutes of the failure, Kubernetes will try to delete all unreachable pods based on the pod eviction mechanism and these pods will be in a `Terminating` state. See [pod eviction timeout](https://kubernetes.io/docs/concepts/architecture/nodes/#node-controller) for details.

Then if the failed node is recovered later, Kubernetes will restart those terminating pods, detach the volumes, wait for the old VolumeAttachment cleanup, and reuse(re-attach & re-mount) the volumes. Typically these steps may take 1 ~ 7 minutes.

In this case, detaching and re-attaching operations are already included in the Kubernetes recovery procedures. Hence no extra operation is needed and the Longhorn volumes will be available after the above steps.

For all above recovery scenarios, Longhorn will handle those steps automatically with the association of Kubernetes.
