---
title: "Linux Kernel Development"
oneLiner: "Execution context determines which kernel work can wait, when code can sleep, and how developers protect shared data."
prerequisites: "Comfort with C structures and function pointers, processes, interrupts, and virtual memory."
readingApproach: "Read Chapters 7 through 10 together. Mark where each path may sleep before revisiting scheduling and allocation."
sourceDigest: "dd27f8c2732d58af95561ad0da616fc2215f8bdf92af852dd9d17d3be75599a7"
---

## Extended Abstract

A device raises an interrupt. The driver needs to acknowledge it promptly, yet processing the event could take considerable time. Which steps must happen immediately, and who can take over the rest? Robert Love approaches the kernel through decisions like this one. Two functions handling the very same device data may run under different rules about whether they can sleep.

Early chapters introduce task descriptors, scheduling, and system calls to show how the kernel works on behalf of a process. An interrupt can catch an arbitrary process running. Its handler cannot use that process to wait for resources. This distinction motivates the chapters on deferred work and the discussion of concurrent access from other processors and local interrupts. Even a memory allocation requires asking whether the caller can afford to wait for reclaim.

Love explains designs through structures and short kernel functions. When reading about workqueues, mark submission and execution separately on a timeline. Identify the kernel thread that takes over. Now consider moving the same job into a softirq. Any step that could block needs a new home.

## Key Pillars

- **Fair scheduling** accounts for processor service through weighted virtual runtime and uses that accounting to select a runnable task.
- **Interrupt handling** acknowledges the device and deals with urgent work before leaving slower operations for later.
- **Lock selection** depends on the work inside the critical section. Code holding a spinlock cannot sleep.
- **Page writeback** separates the moment a write dirties a cached page from the later transfer to storage.

## Distinctive Value & Scope

The third edition takes Linux 2.6.34 as its reference. Its lasting contribution is the habit of checking execution conditions before reading a function in isolation. Workqueues and scheduling have evolved considerably, so code for a current kernel needs the interfaces and locking rules of the target release.
