---
title: "The Linux Process Journey"
oneLiner: "A fresh Ubuntu desktop provides a field guide to the names and jobs of Linux background tasks."
prerequisites: "Know what process and parent process IDs mean and how to list processes with ps."
readingApproach: "Start with the first three IDs, pick an unfamiliar name on your own machine, and follow the source references to its creation site."
sourceDigest: "edd4e78ab5d9a96f4f279626170b0160f5c4381afc6540c990d6350ffe04e52a"
---

## Book Abstract

A freshly installed desktop already has a long list of unfamiliar processes before anyone opens an application. Shlomi Boutnaru runs ps on a clean Ubuntu 22.10 desktop virtual machine and sets out to identify the entries in process ID order. He begins with a task the listing leaves out. The parent IDs of processes one and two both point to task zero.

Version 6.0 gives each name a short article that takes a few minutes to read. Terminal screenshots show naming patterns. Source excerpts and links identify the creator and the function that runs. Some names recur with a number for each processor. Others carry a device name. Still others identify a queue of work that workers from a shared pool can perform.

Reading across entries reveals a division of labor. Reclaim increases the supply of free pages while compaction tries to bring free space together into contiguous regions. Different hardware, kernel options, and services change the list on another machine. Explaining who consumed CPU time at a particular instant still requires a stack sample or a trace from that machine.

## Mental Models

- **Start with parentage**: Check parent IDs before distinguishing user services from kernel threads.
- **Read the suffix**: Match recurring numbers and names to CPUs, host adapters, and block devices.
- **Find the creation site**: Follow references to thread entry points or queue allocation and check what enables the work.

## Core Theses

- **Idle CPUs have a task**: A CPU runs its idle task when nothing else is runnable, even if ps omits it.
- **Queues can share workers**: Several queues can use one pool. The running callback helps identify a busy worker’s assignment.
- **Free space can be fragmented**: Enough free pages in total may still leave a large contiguous allocation unsatisfied.
- **Writeback and journals coexist**: Writeback sends dirty pages toward storage while journal threads advance filesystem transactions.

## Chapter Guide

1. **p. 4 Introduction**: Introduce the virtual machine and the plan to follow process IDs.
2. **p. 5 swapper (PID 0)**: Trace the historical name to today’s idle task.
3. **p. 6 init (PID 1)**: Identify the first user process and its service management role.
4. **p. 7 Kernel Threads**: Recognize kernel threads in process listings.
5. **p. 8 kthreadd (PID 2)**: Follow a kernel thread creation request.
6. **p. 10 migration**: Identify per-CPU helpers for task migration.
7. **p. 12 charger_manager**: Connect charger management to a freezable work queue.
8. **p. 13 idle_inject**: See how forced idle periods limit CPU heating.
9. **p. 14 kworker**: Follow deferred interrupt or timer work to a worker.
10. **p. 15 kdevtmpfs**: Trace device node creation during boot.
11. **p. 17 cpuhp**: Track hotplug state for each CPU.
12. **p. 18 khungtaskd**: Detect prolonged uninterruptible sleep.
13. **pp. 18–19 kswapd**: Follow background reclaim triggered by low free memory.
14. **p. 20 kcompactd**: Trace page migration for contiguous free space.
15. **p. 22 md**: Examine how software RAID combines block devices.
16. **p. 24 mld**: See how IPv6 routers discover multicast listeners.
17. **p. 25 ksmd**: Identify identical pages eligible for sharing.
18. **p. 26 ttm_swap**: Examine eviction of graphics memory.
19. **p. 27 watchdogd**: Connect periodic watchdog servicing to failure detection.
20. **p. 29 zswap-shrink**: Examine shrinking the compressed swap cache.
21. **p. 30 khugepaged**: Follow the collapse of base pages into transparent huge pages.
22. **p. 31 krfcommd**: Locate the thread managing Bluetooth serial emulation.
23. **p. 32 ksgxd**: Identify background management of SGX enclave memory.
24. **p. 33 jbd2**: Connect a device suffix to filesystem journal transactions.
25. **p. 34 netns**: Locate work for network namespace cleanup.
26. **p. 35 oom_reaper**: See how memory is reclaimed early from an OOM victim.
27. **p. 36 kpsmoused**: Trace ordered work in the PS/2 mouse driver.
28. **p. 37 slub_flushwq**: Locate the SLUB allocator’s flush queue.
29. **p. 38 pgdatinit**: Examine deferred page metadata initialization during boot.
30. **p. 39 kblockd**: Identify the block layer’s high-priority work queue.
31. **p. 40 writeback**: Follow dirty cache pages through asynchronous writeback.
32. **p. 41 kdamond**: Explore how DAMON monitors access to memory regions.
33. **p. 42 kintegrityd**: Locate block I/O integrity checks.
34. **p. 43 kthrotld**: See how bandwidth limits defer block requests.
35. **p. 44 scsi_eh**: Match SCSI recovery threads to host numbers.
36. **p. 45 blkcg_punt_bio**: Examine why a worker hands off I/O for a particular cgroup.
37. **p. 46 napi**: See how polling batches arrivals to reduce interrupts.
38. **p. 47 kauditd**: Follow kernel audit records to user space.
39. **p. 48 tpm_dev_wq**: Locate asynchronous work for the TPM device interface.
40. **p. 49 ipv6_addrconf**: Identify IPv6 address autoconfiguration work.
41. **p. 51 mm_percpu_wq**: Follow per-CPU virtual memory statistics.
42. **p. 52 inet_frag_wq**: Examine IP fragment management.
43. **p. 53 kstrp**: See how a stream parser frames messages from bytes.
44. **p. 54 devfreq_wq**: Explore dynamic frequency scaling for non-CPU devices.
45. **p. 55 dmcrypt_write**: Match a thread name to an encrypted block device’s write path.
46. **p. 56 ModemManager**: Meet the user service providing a common mobile broadband modem interface.
47. **p. 57 kerneloops**: See how a user program gathers kernel fault reports.
