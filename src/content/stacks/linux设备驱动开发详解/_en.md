---
title: "Linux Device Driver Development in Detail"
oneLiner: "From lighting an LED to handling a button interrupt, hardware timing becomes a set of operations that applications can use."
prerequisites: "Ability to read C structures, function pointers, and register descriptions, plus basic digital electronics."
readingApproach: "Reproduce the virtual devices in Chapters 6 through 9, then check the waiting and wakeup logic against the button driver in Chapter 12."
sourceDigest: "11609cf7c12388e016ca9d64e3e02fcbdf2eee7e23713c9e006cd52a4662ef4d"
---

## Book Abstract

A mechanical button connects to a processor pin. Its contacts can bounce and generate several interrupts for what the application expects to read as a single press. A driver must decide when to sample the pin again, where to record the confirmed state, and how to wake a waiting reader. One button connects electrical timing to the meaning of a read.

Song Baohua isolates these questions with virtual character devices. Reading a memory array calls for an offset and a bounds check. Turn that array into a FIFO and a reader can find it empty while a writer can run out of room. User programs exercise successive versions as the examples introduce mutual exclusion, wait queues, polling, and asynchronous notification.

The later chapters move between serial ports, sound cards, displays, and flash chips. In each example, readers can identify the work a kernel framework already performs and the operations that depend on the chip. The closing discussion of porting between older kernels illustrates how interfaces change and which assumptions deserve another look before reusing the code. The examples cover both processor changes and kernel upgrades.

## Mental Models

- **Follow a pin to its reader**: Trace a transition through interrupt delivery, state update, and wakeup to locate a missing event.
- **Isolate behavior with a virtual device**: Reproduce contention and waiting in memory before introducing electrical timing.
- **Separate bus and chip duties**: Distinguish sending a bus message from interpreting a peripheral register to place each operation in its driver.

## Core Theses

- **Wakeups require a recheck**: The first reader to run can drain the FIFO before the other awakened readers get there.
- **Readiness differs from completion**: A readiness signal invites a read. An asynchronous completion reports the outcome of a submitted operation.
- **Interrupt context constrains work**: Hard interrupt handlers cannot sleep. Work queues can run blocking operations in process context.
- **Ports depend on data layout**: Word size, alignment, and byte order affect register interpretation even when a driver compiles cleanly.

## Chapter Guide

1. **Chapter 1 — Device Driver Overview**: Compare device access on bare hardware and under an operating system.
2. **Chapter 2 — Hardware Foundations of Driver Design**: Relate processor, memory, and bus timing to peripheral wiring.
3. **Chapter 3 — The Linux Kernel and Kernel Programming**: Connect kernel organization and build steps to the programming environment.
4. **Chapter 4 — Linux Kernel Modules**: Follow entry points, parameters, and exported symbols through loading and unloading.
5. **Chapter 5 — Linux Filesystems and Device Filesystems**: Trace the path from a device node to driver callbacks.
6. **Chapter 6 — Character Device Drivers**: Register globalmem and implement bounded reads and writes.
7. **Chapter 7 — Concurrency Control in Linux Drivers**: Identify critical sections and compare spinlocks with semaphores.
8. **Chapter 8 — Blocking and Nonblocking I/O in Linux Drivers**: Test waiting and polling against empty and full states in globalfifo.
9. **Chapter 9 — Asynchronous Notification and I/O in Linux Drivers**: Add readiness signals to the FIFO and examine asynchronous completion.
10. **Chapter 10 — Interrupts and Clocks**: Divide interrupt work into immediate and deferred steps and schedule timer callbacks.
11. **Chapter 11 — Memory and I/O Access**: Distinguish allocation, register mapping, and DMA.
12. **Chapter 12 — Linux Character Driver Case Studies**: Compare buttons, touchscreens, a host parallel interface, NVRAM, and a watchdog.
13. **Chapter 13 — Linux Block Device Drivers**: Follow queued disk operations to an IDE controller.
14. **Chapter 14 — Linux Terminal Drivers**: Consider how a terminal presents input and output to applications and what the driver transfers.
15. **Chapter 15 — Linux I2C Core, Bus, and Device Drivers**: Divide a transaction among the core, adapter, and peripheral driver.
16. **Chapter 16 — Linux Network Device Drivers**: Follow interface registration through packet transmission and reception.
17. **Chapter 17 — Linux Audio Drivers**: Compare how OSS and ALSA connect controls, streams, and codecs.
18. **Chapter 18 — LCD Drivers**: Translate timing and pixel layout into framebuffer and controller settings.
19. **Chapter 19 — Flash Drivers**: Compare NOR and NAND access constraints behind the MTD interface.
20. **Chapter 20 — USB Host and Device Drivers**: Examine USB transfers from the host and peripheral sides.
21. **Chapter 21 — PCI Device Drivers**: Follow identification, configuration space access, and resource acquisition.
22. **Chapter 22 — Debugging Linux Drivers**: Use serial output and debuggers to investigate hardware interactions.
23. **Chapter 23 — Porting Linux Drivers**: Plan a port around architectural differences and API changes from Linux 2.4 to 2.6.
