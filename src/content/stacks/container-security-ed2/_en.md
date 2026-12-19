---
title: "Container Security"
oneLiner: "Use Linux process permissions and resource limits to evaluate what safeguards can establish during image builds, deployment, and execution."
prerequisites: "Familiarity with the Linux shell, processes, file permissions, and starting a container with Docker."
readingApproach: "Start with the memory limit experiment in Chapter 3. Compare Chapters 6, 7, and 15 to distinguish evidence about image contents, build provenance, and runtime behavior."
sourceDigest: "3708d1c89c5789eca846be48a674077aedf2620e878da684c78abd63b507d442"
---

## Extended Abstract

Who enforces a container’s memory limit? In Chapter 3, Liz Rice starts an Alpine container running a sleep command with a memory limit of 100 MiB. She finds its control group and reads the value 104857600 from `memory.max`. A single argument to the container runtime has become a budget in bytes that the kernel enforces across a group of processes.

The experiment helps separate three questions about isolation. Which resources can a process see? What may it do with them? How much may it consume? Namespaces, permissions, and control groups address different parts of that picture. Comparing containers with virtual machines then gives readers a way to identify the system components that two tenants on one host share.

Following an image from build to execution changes the evidence available at each step. A software bill of materials lists components. Build attestations describe how an artifact came into existence. Deployment configuration determines which privileges a container receives at startup. Once processes are running, deciding what warrants investigation requires comparing observed activity with the behavior expected of that application.

## Key Pillars

- **Threat modeling** starts with trust between tenants. Two services owned by one team may call for different isolation guarantees from those required by unrelated customers sharing a machine.
- **Resource accounting** distinguishes limits from usage. Comparing `memory.max` with `memory.current` reveals the budget the kernel enforces and how much the group currently consumes.
- **Supply chain evidence** serves several purposes. A signature helps verify an artifact and its signer. A component inventory supplies a basis for checking known vulnerabilities.
- **Runtime observation** addresses a gap in image inventories. The presence of a program in an image tells us little about whether the application should execute it in production.

## Distinctive Value & Scope

Rice shows how to test assumptions about a deployment against observable kernel state. The focus is on application containers in Docker and Kubernetes. System containers running a full distribution provide a point of comparison. Choosing safeguards for a particular deployment still depends on the workload and the relationships among its tenants.
