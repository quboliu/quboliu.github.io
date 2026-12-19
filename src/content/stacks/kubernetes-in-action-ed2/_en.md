---
title: "Kubernetes in Action"
oneLiner: "Use two releases of Kiada to separate request weights from replica counts and follow changes from gateway routing to workload updates."
prerequisites: "Familiarity with HTTP, container images, the command line, and simple YAML. Chapters 2 and 3 introduce image builds and cluster deployment."
readingApproach: "Compare Services, Ingress, and the Gateway API in Chapters 11–13. Run the rolling update in Chapter 15 and record traffic weights and replica counts separately."
sourceDigest: "8cada71dc4be7d52e8a4e7f68a0b539d0604a61d398fd04a117e75eabd4da347"
---

## Book Abstract

Must a new release have a tenth of the replicas to receive a tenth of the requests? In Chapter 13, Marko Lukša gives the stable and new versions of Kiada separate Services. One HTTPRoute rule assigns their backends weights of nine and one. Changing the route shifts the distribution of requests while leaving the number of instances running each version a separate decision.

Lukša begins with images and Pods. Readers observe startup, health checks, and termination before adding configuration and storage. Once an instance can run independently, the book introduces stable Service addresses, shared entry points, and routing rules. The later chapters return to replica management and explain how controllers replace missing instances, roll out versions, and preserve identity for stateful applications.

A cross-namespace example shows how object status can explain why a configuration failed to take effect. A Kiada route refers to a Service in another namespace. The status message points to missing permission. Creating a ReferenceGrant in the Service’s namespace puts the decision about which outside routes may refer to it in the hands of the Service owner. The second edition makes ingress traffic and replica management independently observable. Lukša tested the examples on Kubernetes 1.35. Chapter 13 also covers installing a Gateway API implementation. Check which routing features the chosen implementation supports, particularly those classified as extended.

## Mental Models

- **Read both sides**: Compare the desired specification with reported conditions to locate unfinished work.
- **Follow references**: Trace a route to its Service and backends, checking namespaces and selectors.
- **Reason about lifetimes**: Replace a pod on paper and list the addresses, data and identities that must survive.

## Core Theses

- **Probe responsibilities**: Lifecycle probes answer questions at different times. Startup probes allow time for initialization, readiness probes govern traffic eligibility, and liveness probes help identify containers that need restarting.
- **Gateway administration**: Gateway ownership can be divided between teams. A platform team can manage the gateway and its listeners while application teams specify which requests go to which Services in their routes.
- **Request distribution**: Traffic weights describe an expected distribution across many matching requests. A nine-to-one split gives no guarantee of exactly one hit on the new release in every ten requests.
- **Rollout progress**: Rollouts involve a Deployment adjusting old and new ReplicaSets. Watching both desired counts reveals how an update progresses and what changes during rollback.

## Chapter Guide

1. **Chapter 1 — Introducing Kubernetes**: Routine deployment across machines motivates clusters and a control plane.
2. **Chapter 2 — Understanding containers and containerized applications**: Follow an image from build to execution in an isolated environment.
3. **Chapter 3 — Deploying your first application on Kubernetes**: Launch the example, inspect its status and reach it through the cluster.
4. **Chapter 4 — Navigating the Kubernetes API and object model**: Explore metadata, specifications and status through API resources.
5. **Chapter 5 — Running applications with pods**: Decide which containers need shared networking and placement.
6. **Chapter 6 — Managing the pod life cycle and container health**: Trace startup, probes and termination to explain container restarts.
7. **Chapter 7 — Organizing pods and other resources using namespaces and labels**: Namespaces scope resources while labels select groups of objects.
8. **Chapter 8 — Configuring applications with ConfigMaps and Secrets**: Compare configuration delivery through environment variables and mounted files.
9. **Chapter 9 — Adding volumes for storage, configuration, and metadata**: Expose shared files and pod metadata through volume mounts.
10. **Chapter 10 — Persisting data with PersistentVolumes**: Follow a claim through volume binding and pod replacement.
11. **Chapter 11 — Exposing pods with services**: Give a changing set of backends a stable address.
12. **Chapter 12 — Using Ingress to route traffic to services**: Select a destination Service by host and request path.
13. **Chapter 13 — Routing traffic using the Gateway API**: Combine listeners and routes to test cross-namespace references and weighted traffic.
14. **Chapter 14 — Scaling and maintaining pods with ReplicaSets**: Watch the controller restore the requested replica count after a deletion.
15. **Chapter 15 — Automating application updates with Deployments**: Track old and new ReplicaSets through rollout and rollback.
16. **Chapter 16 — Handling stateful applications with StatefulSets**: Preserve network identity and dedicated storage across replacements.
17. **Chapter 17 — Deploying per-node workloads with DaemonSets**: Run one daemon on each eligible node as cluster membership changes.
18. **Chapter 18 — Batch processing with Jobs and CronJobs**: Define completion for finite work and schedule recurring runs.
