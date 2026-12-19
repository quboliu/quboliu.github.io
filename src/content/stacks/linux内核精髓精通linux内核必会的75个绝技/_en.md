---
title: "Linux Kernel Hacks"
subtitle: "75 Techniques for Mastering the Linux Kernel"
oneLiner: "Use Linux tools to test explanations for resource contention, power consumption, and system stalls."
prerequisites: "Comfort inspecting processes and command output on Linux, with basic knowledge of processors and memory."
readingApproach: "Choose a resource experiment in Chapter 2. Compare idle and competing workloads before studying the scheduler behind the result."
sourceDigest: "0f1b9559809304d4f753020ce81163665b17c6e4e41dfd754ba72ace967cfa56"
---

## Book Abstract

Give two groups of processes different CPU weights and run just one group. Why might it still consume the entire processor? Linux Kernel Hacks puts that observation back into its experimental setting. A weight governs the division of processor time when groups compete. Restricting which processors a task can use or how much memory a group can consume requires a different control.

The editors organize the material around seventy-five practical questions. Opening recipes cover obtaining and building a kernel, preparing modules, and checking patch formatting. Resource management follows. The chapter on power management distinguishes the frequency of a busy processor from the state it enters while idle, then asks whether peripheral activity keeps waking the machine. The debugging chapter examines what evidence survives when the system stops responding.

Individual recipes stand alone, but adjacent techniques often make useful pairs. Study processor idle states, then examine power analysis output for activities that wake the machine frequently. Change one condition and repeat the same workload. Otherwise a reduction in total work could easily masquerade as a gain from longer idle intervals. Check kernel configuration and tool versions before repeating a recipe on another machine.

## Mental Models

- **Introduce contention**: Compare one active group with two competing groups to test CPU weights.
- **Split virtualization costs**: Separate guest translation, device access, and host scheduling.
- **Match evidence to questions**: Sample for hotspots, trace for order, and inspect dumps after crashes.

## Core Theses

- **Visibility differs from allocation**: Namespaces shape visibility. Control groups account for and allocate resources.
- **Storage tests depend on workload**: Hold block size, read mix, and concurrency fixed when comparing fio results.
- **Idle duration matters**: Frequent wakeups can leave too little time to benefit from deeper idle states.
- **Dumps require preparation**: Saving memory after failure requires a prepared capture environment and working destination.

## Chapter Guide

1. **Chapter 1 — Getting Started with the Kernel**: Hacks 1–6 cover sources, builds, modules, Git, patch checks, and trimming configurations.
2. **Chapter 2 — Resource Management**: Hacks 7–16 compare scheduling groups, CPU sets, memory and block controls, and out-of-memory victim selection.
3. **Chapter 3 — File Systems**: Hacks 17–21 explore ext4 migration and tuning, fio measurements, and FUSE.
4. **Chapter 4 — Networking**: Hacks 22–27 connect bandwidth control to virtual interfaces, bridges, VLANs, bonding, and drop monitoring.
5. **Chapter 5 — Virtualization**: Hacks 28–39 examine Xen, KVM, CPU placement, translation, device virtualization, and page sharing.
6. **Chapter 6 — Power Saving**: Hacks 40–51 distinguish system, CPU, and peripheral states and examine wakeups with PowerTOP.
7. **Chapter 7 — Debugging**: Hacks 52–63 connect watchdogs and crash dumps to postmortem analysis, lock dependencies, and leaks.
8. **Chapter 8 — Profiling and Tracing**: Hacks 64–75 compare questions answered by perf samples, ftrace events, and SystemTap scripts.
