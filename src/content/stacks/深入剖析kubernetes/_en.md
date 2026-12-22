---
title: "Kubernetes Deep Dive"
oneLiner: "Follow a MySQL replica through failure and recovery to see who replaces the process, preserves its identity, and restores its data."
prerequisites: "Familiarity with Linux processes, file systems, basic networking, and simple YAML manifests."
readingApproach: "Start with the MySQL example in Sections 5.6–5.8, then revisit volume binding in Chapter 6. In the companion Geek Time course, Lesson 09 covers Sections 3.1 and 3.2. Question 5 in Lesson 52 asks when a replica needs its original volume."
sourceDigest: "e293284a980497dc558169a8aa6d365064e03ac522392d591605430d79a0b8d1"
---

## Book Abstract

A machine hosting a MySQL replica fails. Soon the cluster reports three running replicas again. Does the new process know its position in the replication chain? Did it open its old data directory or an empty disk? Where will the next read request go? A replica count leaves all three questions open.

Zhang Lei starts with the files and network devices visible to a Linux process. He introduces Pods, controllers, and the declarative API, then devotes the longest chapter to orchestration. Chapter 5 follows a MySQL replica as it selects a configuration based on its ordinal, retrieves a backup from a peer, and sets up replication. Revisit the same manifest in the storage, networking, and scheduling chapters to see which steps the cluster handles and which depend on the database and its startup scripts.

The final part turns to platform engineers. If developers want to specify the application they intend to run and the operational capabilities it needs, which details should their platform handle? That question motivates the discussion of the Open Application Model and KubeVela. The examples target Kubernetes v1.18. Check the APIs and container runtime available on your cluster before trying them.

## Mental Models

- **Take the process’s perspective.** List the directories, devices, and other processes it can see. Then ask how much of each resource it can consume. These questions lead to namespaces and control groups, respectively.
- **Derive the next action from the gap.** Compare what a controller can observe with the declared goal and identify the first step it can take in this reconciliation cycle.
- **Test state by replacing an instance.** Track its name, network address, data directory, and replication position separately. Decide which must survive the replacement.
- **Trace a request for evidence.** Put DNS resolution, backend selection, forwarding between nodes, and the application listener on one diagram. Check each hop to narrow down the failure.

## Core Theses

- **Scheduling containers together has a cost.** Containers in a Pod can share networking and volumes, but a single node must accommodate all of them.
- **A replica count describes only part of the goal.** A StatefulSet gives each position a stable ordinal. The database still needs to synchronize its data and configure replication roles.
- **Volume location can constrain scheduling.** A local volume ties the Pod using it to a particular node. Delayed binding lets the scheduler consider compute requirements and storage location together.
- **A service address can outlive its backends.** Clients use a stable entry point. The control plane tracks eligible backends using labels and readiness, and forwarding rules send traffic to an instance.
- **Custom resources need control logic.** A CRD defines the objects a client can submit. A controller observes the system, takes action, and reports the resulting state.

## Chapter Guide

1. **Chapter 1 — A History of Cloud Native Computing.** Follow application packaging from early PaaS offerings to Docker and see why orchestration projects competed for the attention of platform developers.
2. **Chapter 2 — Container Fundamentals.** Process experiments isolate the effects of namespaces, cgroups, image layers, and bind mounts.
3. **Chapter 3 — Kubernetes Design and Architecture.** Follow a deployment request to identify the responsibilities of the control plane, node components, and API objects.
4. **Chapter 4 — Setting Up a Kubernetes Cluster.** Use kubeadm to initialize a cluster, join worker nodes, and deploy and update a first application.
5. **Chapter 5 — Orchestration in Kubernetes.** Move from composing Pods to comparing control loops. Follow a custom resource through an informer, a work queue, and an operator.
6. **Chapter 6 — Storage in Kubernetes.** Trace a claim to a persistent volume, then study local volume placement and the division of CSI responsibilities between controllers and nodes.
7. **Chapter 7 — Networking in Kubernetes.** Follow packets across bridges and hosts. Examine how NetworkPolicy, Service, and Ingress govern reachability and entry points. In the two [NetworkPolicy examples](https://kubernetes.io/docs/concepts/services-networking/network-policies/#behavior-of-to-and-from-selectors), count the dashes under `from`. A namespace selector and a Pod selector in one item must both match. With two items, either match suffices.
8. **Chapter 8 — Scheduling and Resource Management.** Trace a resource request through node filtering and scoring, then consider priority, preemption, and GPU allocation.
9. **Chapter 9 — Container Runtimes.** Follow the kubelet’s CRI calls and compare how Kata Containers and gVisor isolate applications.
10. **Chapter 10 — Monitoring and Logging.** Follow metrics from collection to autoscaling decisions. Compare the costs of node agents and logging sidecars.
11. **Chapter 11 — Advanced Application Management.** Read an application definition from a developer’s perspective and see how OAM and KubeVela express components and operational traits.
12. **Chapter 12 — The Kubernetes Open Source Community.** Learn how special interest groups, proposals, and project governance connect a design to its reviewers and maintainers.
