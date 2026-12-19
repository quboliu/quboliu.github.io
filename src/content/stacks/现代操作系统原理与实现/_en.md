---
title: "Modern Operating Systems: Principle and Implementation"
oneLiner: "Compare service calls in monolithic kernels and microkernels, then explore isolation costs through ARM64 and ChCore exercises."
prerequisites: "Knowledge of C, computer organization, and basic data structures."
readingApproach: "Read Chapter 3 on system structure, then diagram a round trip in the Binder and ChCore examples in Chapter 7."
sourceDigest: "3576158ff2472e4487943d02314c1aafb0e02b937f0ff7834e6e7d2095c7dad6"
---

## Extended Abstract

What happens to a function call when a filesystem moves out of the kernel into a separate user process? The caller must locate a service, supply arguments, wait for someone else to do the work, and collect a result. Chen Haibo, Xia Yubin, and their collaborators introduce kernel organization early so readers can weigh fault isolation against communication costs.

The hardware chapter explains how processors distinguish privilege levels. Memory management shows how address spaces restrict access. Processes, threads, and scheduling determine who gets to execute. These concepts make it possible to break down a request across processes and account separately for moving data, switching address spaces, and getting the receiver onto a processor.

Chapter 7 puts several approaches side by side. For a large transfer on Android, two parties can use anonymous shared memory to access the same pages and pass a file descriptor through Binder. The client and server code for the teaching kernel then invites readers to mark which steps occur once at connection setup and which recur on every request.

## Key Pillars

- **Privilege transitions** provide controlled entry to the kernel. Record changes in processor privilege separately from changes of the running thread.
- **Address mappings** let two processes reach the same physical page through different virtual addresses. Pointers stored in shared memory therefore require special care.
- **Scheduling decisions** affect communication latency. A request may have arrived while the receiving thread still waits in a ready queue for processor time.
- **Synchronization** governs access to shared buffers. Eliminating a large copy still leaves the parties responsible for deciding when a buffer can be read or reused.

## Distinctive Value & Scope

The book connects industrial case studies with a teaching kernel readers can modify. The print portion covers fundamentals and selected code. Advanced topics and six course experiments appear separately in electronic form, and the full exercises require the accompanying lab framework.
