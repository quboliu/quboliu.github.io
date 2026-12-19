# **Systems Performance: Enterprise and the Cloud (2nd Ed.)**

## Building Hypotheses from User Latency

### Characterizing the Slowdown
- Record request mix, arrival rate, data size and concurrency
- Compare the median, `p99` and histogram to reveal secondary peaks and long tails
- For suspected disk contention, predict how queues and request latency should rise together

### Accounting for Critical Path Time
- **Running** threads consume CPU time while runnable threads may wait for scheduling
- Break blocked time down by locks, input/output and runtime pauses
- Count only critical path contributions when accounting for overlapping work

## Applying the `USE` Method Resource by Resource

### Utilization, Saturation and Errors
- **Utilization** measures busy time and **saturation** reveals work waiting for service
- Check error counters per resource and mark missing measurements

### Processors and Memory
- Run queues show scheduling pressure, while `IPC` and cache misses help explain execution efficiency
- Correlate faults, reclaim and paging to test whether memory pressure explains stalls

### File Systems, Disks and Networks
- Page cache hits can separate application read counts from physical device requests
- Relate disk throughput and latency to request size, access pattern and queue depth
- Compare interface drops, `TCP` retransmissions and transfer rates to isolate network bottlenecks

## Choosing Tools That Expose Waiting

### Counting and Sampling Stacks
- `perf stat` counts cycles and instructions to quantify work per cycle
- `perf record` samples running stacks to identify CPU hotspots
- **Off-CPU analysis** separates blocking and scheduling delays using switch, wakeup and rescheduling events

### Tracing and In-Kernel Aggregation
- `Ftrace` reconstructs short stalls from function and scheduling events
- `BPF` filters and aggregates at event sites to reduce data sent to user space
- Measure tracing overhead as event detail increases

## When Benchmarks Predict Production

### Virtualization and Resource Limits
- Distinguish the guest’s visible CPU count from its effective quota
- **Neighboring workloads** change CPU contention and available shared cache capacity

### Explaining a Three- to Fourfold Speedup
- The original virtual machine faced CPU contention while the new container had a dedicated host
- Compare context switches and cache metrics, then retest under comparable competing loads
