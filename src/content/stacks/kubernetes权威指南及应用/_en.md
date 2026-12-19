---
title: "Kubernetes权威指南及应用（共7册）"
oneLiner: "Read the seven volumes through a single release, from tenant quotas and staged updates to packet forwarding and scheduler internals."
prerequisites: "Basic Linux processes, containers, and networking. The source code volume also assumes familiarity with Go structs, interfaces, and function calls."
readingApproach: "Deploy a service with the Chinese edition of Kubernetes in Action. Keep the manifest handy as you consult the platform, networking, and source code volumes."
sourceDigest: "c76fdd4fcedd36fc36b31cd535dcb4ea3267d8d3f585a3d398e451e067136485"
---

## Book Abstract

An enterprise platform permits a team to release a new version. The cluster accepts the deployment manifest. Why can users still not reach the new service? This seven-volume collection brings together several jobs behind that release. A platform allocates resources to tenants, a delivery process turns code into images, and a cluster finds nodes for new instances and routes requests to processes ready to serve them.

The enterprise container cloud volume moves from planning to quotas, staged releases, and migration of existing applications. Read the Chinese edition of Kubernetes in Action alongside the guide to moving from Docker to Kubernetes. One demonstrates object behavior with a small application. The other organizes installation, configuration, and troubleshooting around cluster components. The DevOps and enterprise application volumes extend the discussion to continuous delivery, production operations, and hybrid clouds.

The last two volumes help explain different symptoms. If an instance is running but requests across nodes fail, follow the networking guide from the container’s virtual interface to the host and compare Flannel backends. If the instance is still waiting for placement, turn to the source code volume to examine how the scheduler learns about resource changes and chooses a node. Each volume has its own contents and historical context. A shared troubleshooting question makes a useful reading guide. Some chapters still demonstrate rolling updates with replication controllers. The changing balance of old and new replicas is worth observing. Check the resources and commands supported by the target cluster before repeating those exercises.

## Mental Models

- **Follow one release**: Use the artifact version, cluster objects and request destination to connect the volumes.
- **Start with symptoms**: Check resources and scheduling for pending instances, then networking for unreachable running instances.
- **Separate mechanism from version**: Sketch the controller’s actions before checking which API version the commands assume.

## Core Theses

- **Rollout capacity**: Tenant quotas bound the resources available to a team. Capacity planning needs to account for the brief overlap between old and new instances during a rolling update.
- **Deployment checks**: Software delivery separates integration, image construction, and deployment. After a successful build, check which version the cluster actually runs.
- **Cross-host delivery**: Packet paths break down into segments. A virtual Ethernet pair links two network environments. Delivery across hosts also depends on the network plugin.
- **Local cache updates**: State synchronization connects clients to the control plane. Following the Informer in client-go shows how changes reach a local cache and trigger event handlers.

## Chapter Guide

1. **Volume 1 (Chapters 1–8) — Enterprise Container Cloud Practice**: Connect tenant planning and microservice management to migration and platform rollout.
2. **Volume 2 (Chapters 1–18) — Kubernetes in Action, Chinese Edition**: Configure a sample application before exploring internals, scheduling and extensions.
3. **Volume 3 (Chapters 1–12) — Kubernetes from Docker to Practice**: Consult component guides for installation, networking, shared storage and troubleshooting.
4. **Volume 4 (Chapters 1–11) — DevOps with Kubernetes**: Connect monitoring and continuous delivery to cluster operations on AWS and GCP.
5. **Volume 5 (Chapters 1–9) — Enterprise Kubernetes Applications**: Follow production delivery and operations into hybrid clouds and contributor workflows.
6. **Volume 6 (Chapters 1–6) — Kubernetes Networking**: Trace Linux network virtualization through Docker and cluster plugins to Istio.
7. **Volume 7 (Chapters 1–8) — Kubernetes Source Code Analysis**: Trace commands and client libraries through to etcd, the API server and scheduler.
