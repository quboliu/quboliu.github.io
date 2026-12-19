---
title: "Software Development with Go"
subtitle: "Cloud-Native Programming using Golang with Linux and Docker"
oneLiner: "Use Go to explore what Linux processes can see inside containers and how monitoring programs collect data about them."
prerequisites: "You can read Go and a little C and understand Linux commands, processes, and network ports."
readingApproach: "Compare process information with the container examples in an isolated Linux environment, then revisit data collection in cAdvisor."
sourceDigest: "6bccd02745b2cb4446dcfbe0702246ba940a3036c82a536c06be6b0a430984fc"
---

## Book Abstract

Where does the memory figure on a container dashboard come from? An answer depends on how the kernel exposes state, which resources a process can see and how the collector associates readings with a particular container. Nanik Tolaram breaks the problem into small experiments. Readers start with a working program and follow its system calls and reads from files supplied by the Linux kernel.

The early chapters compare system calls in C and Go. A small container makes it possible to examine process isolation, resource limits, the root filesystem and network configuration separately. The networking chapters follow application traffic from sockets to packets and then to readiness notifications for many waiting connections. Interspersed readings of open source projects show how tools organize the results of static checks and project assessments.

The final chapters bring those readings back to users. Terminal interfaces refresh a display, a service manager looks after processes and cAdvisor collects container statistics. The examples reward reading source alongside experiments on a Linux system where the relevant features are available. Kernel configuration and the privileges of the running process can both affect what the reader observes.

## Mental Models

- **Trace a metric**: Work backward from a displayed number to its collector, kernel file and subject.
- **Vary one isolation property**: Change visibility, quotas or networking separately and compare observations.
- **Read at two scales**: Identify the operation in a small example and locate initialization and management around it in a larger project.

## Core Theses

- **Containers combine mechanisms**: Namespaces govern visibility while control groups account for and limit resources.
- **Connectivity requires configuration**: An isolated network needs interfaces and routes for applications to reach outside peers.
- **Readiness leaves work to the application**: epoll reports descriptor events, leaving data transfer and interpretation to application code.
- **Scope determines meaning**: Interpreting memory use requires knowing whether a sample covers a host, a process or a constrained group.

## Chapter Guide

1. **Chapter 1 — System Calls**: Compare kernel calls from C and Go using the unix package.
2. **Chapter 2 — System Calls Using Go**: Explore syscall, ELF and system files as interfaces to Linux.
3. **Chapter 3 — Accessing proc File System**: Compare memory readings from proc files with results from the procfs library.
4. **Chapter 4 — Simple Containers**: Identify namespaces, cgroups and the root filesystem in Gontainer.
5. **Chapter 5 — Containers with Networking**: Examine interfaces connecting a network namespace to the host.
6. **Chapter 6 — Docker Security**: Examine the protections offered by syscall restrictions and a Docker proxy.
7. **Chapter 7 — Gosec and AST**: Study syntax trees as the source representation used by a static checker.
8. **Chapter 8 — Scorecard**: Relate repository maintenance practices to project assessment scores.
9. **Chapter 9 — Simple Networking**: Compare TCP and UDP communication under load.
10. **Chapter 10 — System Networking**: Explore diagnostics and name resolution through ping and a DNS server.
11. **Chapter 11 — Google gopacket**: Interpret decoded packets in terms of protocol layers.
12. **Chapter 12 — Epoll Library**: Connect Linux readiness notifications to a Go event library.
13. **Chapter 13 — Vulnerability Scanner**: Read the Vuls architecture to relate software inventories to risk reports.
14. **Chapter 14 — CrowdSec**: Examine event processing and defensive decisions in CrowdSec.
15. **Chapter 15 — ANSI and UI**: Control terminal colors and cursor position with escape sequences.
16. **Chapter 16 — TUI Framework**: Compare progress indicators with interactive updates in Bubble Tea.
17. **Chapter 17 — systemd**: Compare service management and journal access through commands and go-systemd.
18. **Chapter 18 — cadvisor**: Follow initialization and the manager through filesystem monitoring, kernel readings and client queries.
