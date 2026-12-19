---
title: "Container Security"
oneLiner: "Use Linux process permissions and resource limits to evaluate what safeguards can establish during image builds, deployment, and execution."
prerequisites: "Familiarity with the Linux shell, processes, file permissions, and starting a container with Docker."
readingApproach: "Start with the memory limit experiment in Chapter 3. Compare Chapters 6, 7, and 15 to distinguish evidence about image contents, build provenance, and runtime behavior."
sourceDigest: "b0de9b68bed4456f4248158bba350745588474b5f9267232fb7a12eb29c64536"
---

## Book Abstract

Who enforces a container’s memory limit? In Chapter 3, Liz Rice starts an Alpine container running a sleep command with a memory limit of 100 MiB. She finds its control group and reads the value 104857600 from `memory.max`. A single argument to the container runtime has become a budget in bytes that the kernel enforces across a group of processes.

The experiment helps separate three questions about isolation. Which resources can a process see? What may it do with them? How much may it consume? Namespaces, permissions, and control groups address different parts of that picture. Comparing containers with virtual machines then gives readers a way to identify the system components that two tenants on one host share.

Following an image from build to execution changes the evidence available at each step. A software bill of materials lists components. Build attestations describe how an artifact came into existence. Deployment configuration determines which privileges a container receives at startup. Once processes are running, deciding what warrants investigation requires comparing observed activity with the behavior expected of that application. Rice shows how to test assumptions about a deployment against observable kernel state. The focus is on application containers in Docker and Kubernetes. System containers running a full distribution provide a point of comparison. Choosing safeguards for a particular deployment still depends on the workload and the relationships among its tenants.

## Mental Models

- **Take two views**: Compare the resources visible to one process from the host and inside its container.
- **Date the evidence**: Place inventories, build records, deployment declarations and runtime events on one timeline.
- **Identify shared components**: Trace two workloads to the kernel and mark the mechanisms both rely on for isolation.

## Core Theses

- **Isolation requirements**: Threat modeling starts with trust between tenants. Two services owned by one team may call for different isolation guarantees from those required by unrelated customers sharing a machine.
- **Limits and usage**: Resource accounting distinguishes limits from usage. Comparing `memory.max` with `memory.current` reveals the budget the kernel enforces and how much the group currently consumes.
- **Verifying artifacts**: Supply chain evidence serves several purposes. A signature helps verify an artifact and its signer. A component inventory supplies a basis for checking known vulnerabilities.
- **Expected behavior**: Runtime observation addresses a gap in image inventories. The presence of a program in an image tells us little about whether the application should execute it in production.

## Chapter Guide

1. **Chapter 1 — Container Security Threats**: Identify assets and tenants exposed to risks during builds, distribution and execution.
2. **Chapter 2 — Linux System Calls, Permissions, and Capabilities**: Follow a system call through kernel permission and capability checks.
3. **Chapter 3 — Control Groups**: A memory limit experiment exposes the budget shared by a process group.
4. **Chapter 4 — Container Isolation**: Namespaces give processes distinct views of system resources.
5. **Chapter 5 — Virtual Machines**: Compare isolation with separate guest kernels and a shared host kernel.
6. **Chapter 6 — Container Images**: Inspect image layers to account for packaged software and metadata.
7. **Chapter 7 — Supply Chain Security**: Signatures and attestations connect artifacts to their origins.
8. **Chapter 8 — Software Vulnerabilities in Images**: Component inventories inform vulnerability scanning and remediation priorities.
9. **Chapter 9 — Infrastructure as Code and GitOps**: Bring deployment settings under version review and automated reconciliation.
10. **Chapter 10 — Strengthening Container Isolation**: Compare kernel controls over system calls and resource access.
11. **Chapter 11 — Breaking Container Isolation**: Excessive privileges illustrate the limits of isolation guarantees.
12. **Chapter 12 — Container Network Security**: Map connectivity between containers to the scope of network policies.
13. **Chapter 13 — Securely Connecting Components**: Distinguish transport confidentiality from endpoint authentication.
14. **Chapter 14 — Passing Secrets to Containers**: Compare runtime delivery methods by who can see sensitive settings.
15. **Chapter 15 — Container Runtime Protection**: Compare observed events with expected behavior to prioritize investigation.
16. **Chapter 16 — Containers and the OWASP Top 10**: Assess where container controls help with application risks and where gaps remain.
