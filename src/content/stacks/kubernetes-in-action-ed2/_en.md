---
title: "Kubernetes in Action"
oneLiner: "Use two releases of Kiada to separate request weights from replica counts and follow changes from gateway routing to workload updates."
prerequisites: "Familiarity with HTTP, container images, the command line, and simple YAML. Chapters 2 and 3 introduce image builds and cluster deployment."
readingApproach: "Compare Services, Ingress, and the Gateway API in Chapters 11–13. Run the rolling update in Chapter 15 and record traffic weights and replica counts separately."
sourceDigest: "beeb585027307621c31480506613899c754b8b3a6014da3e881ba2609577cde6"
---

## Extended Abstract

Must a new release have a tenth of the replicas to receive a tenth of the requests? In Chapter 13, Marko Lukša gives the stable and new versions of Kiada separate Services. One HTTPRoute rule assigns their backends weights of nine and one. Changing the route shifts the distribution of requests while leaving the number of instances running each version a separate decision.

Lukša begins with images and Pods. Readers observe startup, health checks, and termination before adding configuration and storage. Once an instance can run independently, the book introduces stable Service addresses, shared entry points, and routing rules. The later chapters return to replica management and explain how controllers replace missing instances, roll out versions, and preserve identity for stateful applications.

A cross-namespace example shows how object status can explain why a configuration failed to take effect. A Kiada route refers to a Service in another namespace. The status message points to missing permission. Creating a ReferenceGrant in the Service’s namespace puts the decision about which outside routes may refer to it in the hands of the Service owner.

## Key Pillars

- **Lifecycle probes** answer questions at different times. Startup probes allow time for initialization, readiness probes govern traffic eligibility, and liveness probes help identify containers that need restarting.
- **Gateway ownership** can be divided between teams. A platform team can manage the gateway and its listeners while application teams specify which requests go to which Services in their routes.
- **Traffic weights** describe an expected distribution across many matching requests. A nine-to-one split gives no guarantee of exactly one hit on the new release in every ten requests.
- **Rollouts** involve a Deployment adjusting old and new ReplicaSets. Watching both desired counts reveals how an update progresses and what changes during rollback.

## Distinctive Value & Scope

The second edition makes ingress traffic and replica management independently observable. Lukša tested the examples on Kubernetes 1.35. Chapter 13 also covers installing a Gateway API implementation. Check which routing features the chosen implementation supports, particularly those classified as extended.
