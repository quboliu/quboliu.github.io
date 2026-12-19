---
title: "Linux Device Drivers"
oneLiner: "A memory-backed character device reveals how a driver keeps state consistent across concurrent calls and hardware events."
prerequisites: "Familiarity with C pointers, dynamic allocation, and Unix file operations, plus an isolated environment for building modules."
readingApproach: "Sketch the storage layout of scull, trace two concurrent writes, then inspect where its pipe variant sleeps and wakes callers."
sourceDigest: "6d1eff5bde806ac4d593d655e122dd97cb9502986406c7760b3bed4ebb6fcc12"
---

## Book Abstract

How much of a device driver can you write without the hardware? The third edition starts with scull, a character device backed by memory. When a write reaches a block boundary, the driver has to locate the next block, arrange storage if necessary, and report how many bytes it accepted. Let a second process open the device and even a pointer update can become a race.

The authors change the device’s behavior in stages. The pipe variant can fill up, leaving writers waiting for readers to free space. Polling and asynchronous notification give applications other ways to learn about the same underlying condition. How much room remains for a write? Readers can settle what an application should observe before dealing with ports, interrupts, and direct memory access.

Later examples change the unit of work. Network interfaces exchange packets, block devices serve requests, and terminals accept line settings. The code targets an early Linux 2.6 kernel. A useful way to read it today is to annotate each callback with its execution context, the state it shares, and the point at which it can safely release resources.

## Mental Models

- **Assign state to objects**: Map device storage, per-open private data, and file position before tracing a second open.
- **Audit call contexts**: Reach a helper from both interrupt and process paths and ask whether it can block.
- **Walk initialization backward**: Assume failure after each registration and list the resources still held.

## Core Theses

- **Registration exposes the device**: Initialize locks and data before registration makes callbacks reachable.
- **Waiters must let producers run**: A sleeping reader holding the writer’s mutex can prevent the data it needs from ever arriving.
- **Physical contiguity costs flexibility**: Consecutive virtual addresses can span scattered frames. Large physically contiguous allocations have fewer options.
- **Removal and destruction differ**: Disconnect must stop new hardware access while existing references may still need driver state.

## Chapter Guide

1. **Chapter 1 — An Introduction to Device Drivers**: Separate mechanism from policy and classify devices.
2. **Chapter 2 — Building and Running Modules**: Build and load a small module, following symbol resolution, parameters, and cleanup.
3. **Chapter 3 — Char Drivers**: Use device numbers to reach scull and trace open, read, write, and release across its storage layout.
4. **Chapter 4 — Debugging Techniques**: Investigate scull through logging, queries, monitoring, and failure reports.
5. **Chapter 5 — Concurrency and Race Conditions**: Compare semaphores, spinlocks, and completions for exclusion and coordination.
6. **Chapter 6 — Advanced Char Driver Operations**: Add control commands, blocking operations, polling, and asynchronous notification.
7. **Chapter 7 — Time, Delays, and Deferred Work**: Compare spinning with sleeping and defer work with timers, tasklets, or work queues.
8. **Chapter 8 — Allocating Memory**: Choose allocators by context, object size, and contiguity.
9. **Chapter 9 — Communicating with Hardware**: Compare resource reservation and access for ports and memory-mapped registers.
10. **Chapter 10 — Interrupt Handling**: Use a parallel port to split interrupt work and identify the source on a shared line.
11. **Chapter 11 — Data Types in the Kernel**: Check width, byte order, and alignment in portable code.
12. **Chapter 12 — PCI Drivers**: Follow PCI matching, configuration space, and resource assignment across bus designs.
13. **Chapter 13 — USB Drivers**: Build transfers around interfaces and endpoints and follow submission, completion, and disconnect.
14. **Chapter 14 — The Linux Device Model**: Connect buses, devices, drivers, and hotplug through kernel objects and sysfs.
15. **Chapter 15 — Memory Mapping and DMA**: Compare address handling for user mappings, direct I/O, and DMA.
16. **Chapter 16 — Block Drivers**: Trace disk registration, request handling, and completion.
17. **Chapter 17 — Network Drivers**: Follow socket buffers through transmit and receive paths in snull.
18. **Chapter 18 — TTY Drivers**: Use a small terminal driver to connect callbacks, line settings, and control operations.
