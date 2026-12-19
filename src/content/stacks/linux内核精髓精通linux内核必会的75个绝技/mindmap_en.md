# **Linux Kernel Hacks**

## When Resource Controls Take Effect

### Reproducible Comparisons
- Record kernel configuration and module versions to reproduce an experiment
- Change one control while holding work and observation time constant

### The CPU Share Experiment
- A low-weight group running alone can consume an entire processor
- **Relative weights** divide CPU time when groups compete on the same processor
- `cpuset` separately restricts which processors can run a task

### Isolation and Accounting
- Namespaces bound resource visibility and `cgroups` account for task groups
- Apply memory and block controls separately to observe reclaim and queueing

## Tracing the Cost of Virtual Resources

### Filesystems and Workload Shape
- Hold `fio` block size and concurrency fixed when comparing `ext4` settings
- Separate sequential reads from mixed random traffic and record latency and throughput
- `FUSE` delegates filesystem operations to a user-space process

### Virtual Network Paths
- Trace frames across virtual interfaces, bridges, and `VLAN` boundaries
- Compare bandwidth limits and per-interface drops to locate congestion

### Guest and Host
- Separate virtual CPU wait time from execution under `Xen` or `KVM`
- Measure the effects of translation, page sharing, and device emulation separately

## Explaining Power Use Through Wakeups

### Active Frequency and Idle Depth
- A `P-state` sets active performance and a `C-state` describes idle depth
- Short **idle intervals** may leave too little time to recover transition costs

### Comparing Wakeup Sources
- Use `PowerTOP` to identify timers and devices causing frequent wakeups
- Repeat the same work after reducing wakeups and compare deep idle residency

## Evidence from Stalls and Crashes

### Hotspots and Event Order
- `perf` samples identify functions consuming the most CPU time
- `ftrace` reconstructs scheduling order and `SystemTap` records selected events

### After the Machine Stops Responding
- Watchdogs flag stalls and lock dependency checks reveal potential cycles
- Reserve memory for `kdump` and verify the dump destination in advance
- Use matching kernel symbols to reconstruct task stacks at failure
