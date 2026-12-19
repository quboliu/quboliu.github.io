---
title: "Modern Operating Systems"
oneLiner: "Processes, address spaces, and files provide a common vocabulary for comparing resource management across operating systems."
prerequisites: "Basic knowledge of processors, memory, and disks and the ability to read simple C programs."
readingApproach: "Trace the producer and consumer example in Chapter 2, then use Chapter 6 to decide whether a wait can resolve itself."
sourceDigest: "7f33dd610cd93a3927766223d00be5d5b71a6a48226163c98b98817f1a8cf468"
---

## Extended Abstract

A print service keeps filenames in a table. Two processes find the same free slot and each enters a name. Only one job survives. Andrew Tanenbaum and Herbert Bos use this small example to show how two pieces of code that each make sense in isolation can lose data when their operations interleave.

The book repeatedly moves from what a user expects to what an implementation must arrange. Processes take turns on a processor, address spaces accommodate pages that cannot all fit in memory, and files need space on devices. Once a process can hold one resource while waiting for another, these separate questions meet in the chapter on deadlocks.

Virtualization and multiprocessing change the assumptions. One machine can host several operating systems, and one operating system may have to coordinate many processors. Later case studies examine the UNIX family and Windows 8. Readers can take the same questions to both accounts and compare who schedules threads and how each system organizes address spaces.

## Key Pillars

- **Critical sections** must cover the sequence from selecting a slot to updating the position. An atomic integer store alone can still leave a print job missing.
- **Page replacement** uses limited evidence about past references to estimate future demand. Keeping a recent working set resident can reduce repeated paging.
- **Device abstraction** separates common tasks such as naming and buffering from controller operations, allowing applications to keep familiar read and write interfaces.
- **Deadlock analysis** follows ownership and waiting relationships to find cycles. Whether a cycle proves deadlock depends on the number of instances of each resource type.

## Distinctive Value & Scope

The case studies show how many implementations can fit the same abstraction. The fourth edition captures particular desktop and mobile systems of its time. It teaches readers to compare designs, while tracing execution through a newer kernel requires the corresponding source.
