---
title: "Go Project Development in Practice"
oneLiner: "Follow IAM from team conventions to a running authorization service as a policy is stored, consulted, and recorded in use."
prerequisites: "You can read Go server code and understand the roles of HTTP, relational databases, and caches."
readingApproach: "Read the overview, then trace policy changes and authorization records through lessons 28 to 32. Revisit earlier lessons for shared components."
sourceDigest: "37f72b8b05711fc69857f64ea80de7eb1156cab4755662fd74d940faa0019dca"
---

## Book Abstract

An administrator edits an access policy. A business service then asks whether a particular user may perform an operation on a resource. Both requests concern permissions, yet their traffic patterns and timing requirements differ. Kong Lingfei builds the course around an identity and access management system called IAM. Readers first run it on one machine, then trace who maintains policies, how the authorization service obtains them and where records of requests eventually go.

The early lessons examine how people work together. Commit messages support release management, the directory layout accommodates several services and build scripts make checks and documentation repeatable. Conventions for error codes, logging and configuration acquire a concrete purpose when the services take shape. The management and authorization servers share much of their code. Frequent policy decisions give the authorization server a particular reason to cache data.

Testing and deployment use the same system. Readers apply load to an endpoint, investigate costs and compare releases on conventional hosts and a Kubernetes cluster. The opening and closing talks frame the learning path. The six practical modules follow a service from its first development environment to a repeatable process for delivering new versions.

## Mental Models

- **Follow a policy twice**: Trace a policy from an administrative write to a decision on a business request, marking stores and caches.
- **Read conventions as a teammate**: Walk through a first build, check and release and identify steps that still need verbal instructions.
- **Separate deadlines**: Distinguish the decision a caller awaits from records that can be collected later.

## Core Theses

- **Identity is one input**: A decision also depends on the resource, action, policy and surrounding conditions.
- **Traffic patterns justify different designs**: Management maintains policies while authorization caches them for frequent decisions and must account for policy changes.
- **Asynchronous collection moves risk**: Requests can return sooner while collectors must handle backlogs and records pending at shutdown.
- **Conventions need executable steps**: Build targets let developers and continuous integration repeat the same checks and documentation tasks.

## Chapter Guide

1. **Preparation (Lessons 01–03)**: Map the components to access management tasks, prepare a development environment and verify a single-host deployment.
2. **Stage 1 (Lessons 04–11) — Conventions**: Connect commit formats, directories and branching practices to the development lifecycle and common design patterns.
3. **Stage 2 (Lessons 12–23) — Shared Foundations**: Compare REST and RPC, automate checks and documentation with Make, then build error handling, logging and an application framework.
4. **Stage 3 (Lessons 24–35) — Service Development**: Follow authentication and permission models through the management API, GORM, authorization and asynchronous collection. Build an SDK and command-line client.
5. **Stage 4 (Lessons 36–39) — Service Testing**: Write unit tests and benchmarks, profile the API under load and check the effect of tuning.
6. **Stage 5 (Lessons 40–51) — Deployment**: Configure availability and scaling on hosts before building images, defining Kubernetes resources, packaging with Helm and introducing continuous integration.
