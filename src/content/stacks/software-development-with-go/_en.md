---
title: "Software Development with Go"
subtitle: "Cloud-Native Programming using Golang with Linux and Docker"
oneLiner: "Use Go to explore what Linux processes can see inside containers and how monitoring programs collect data about them."
prerequisites: "You can read Go and a little C and understand Linux commands, processes, and network ports."
readingApproach: "Compare process information with the container examples in an isolated Linux environment, then revisit data collection in cAdvisor."
sourceDigest: "2bb5b845665a3d0cfbc73fe6fa03d87cd09e7b3683fba330683b98609922c7b3"
---

## Extended Abstract

Where does a program get the memory figures it reports? Inside a container, how can we tell which processes it sees and how many resources it can use? Nanik Tolaram starts with system calls and turns these questions into files readers can open, functions they can call, and kernel behavior they can observe. The perspective shifts from an application process to a monitor watching the same machine.

The opening chapters compare the ways C and Go request system services before exploring the process filesystem. Readers retrieve memory information and see how a library turns file contents into structured data. Building a small container brings namespaces, control groups, and a root filesystem into the picture. The next problem is getting the isolated program onto a network.

Later chapters alternate small implementations with readings of open source projects. Networking moves from exchanging data to parsing packets and waiting for descriptors to become ready. Terminal examples progress from escape sequences to interactive interfaces. The familiar system directories reappear in the final study of cAdvisor, where initialization and management code reveal how a collector keeps gathering information about containers.

## Key Pillars

- **System calls** provide a path from library arguments to kernel operations. Following return values back up that path clarifies which conversions happen in the program.
- **Resource isolation** combines namespaces that change visibility, control groups that regulate consumption, and a root filesystem that supplies directories and files.
- **Event handling** uses epoll to wait on multiple descriptors. Readers can examine notification of readiness separately from the subsequent data read.
- **Monitoring data** can be traced from a displayed number to a system file. The location of the read helps identify exactly which resources the figure describes.

## Distinctive Value & Scope

Readers who already run containers can use this book to understand tools on the host. Individual chapters follow distinct system interfaces and projects, making selective reading practical. The experiments depend on Linux facilities. Recompiling the Go code on another operating system alone will not reproduce those conditions.
