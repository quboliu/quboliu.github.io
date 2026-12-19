# **The Linux Process Journey**

## Tracing Tasks to Their Creators

### The Missing Task Zero
- On the Ubuntu VM, `ps` lists zero as the parent of processes 1 and 2
- When nothing else can run, each CPU runs its **idle task**, `swapper`

### Two Lines of Descent
- As the first user process, `init` starts and manages services
- Process 2, `kthreadd`, handles requests to create kernel threads

### Queues and Workers
- Timers can defer work to a `kworker` in a shared pool
- Find the queue’s purpose at allocation and the active callback on a live stack

## Background Work on Each CPU

### CPU Numbers and State Changes
- Match each `migration` thread to the CPU it assists
- `cpuhp` handles state transitions as CPUs come online or go offline
- `idle_inject` forces idle intervals to limit heat

### Two Signs of a Stall
- `khungtaskd` looks for tasks stuck in uninterruptible sleep
- A **watchdog** relies on periodic signals to detect an unresponsive system

## Free Pages and Physical Layout

### Reclaim and Compaction
- `kswapd` reclaims pages when free memory runs low
- `kcompactd` moves pages to make room for contiguous allocations
- **Fragmentation** can defeat large allocations even with ample free memory

### Two Reasons to Merge Pages
- `ksmd` finds identical pages that can share one physical copy
- `khugepaged` collapses groups of base pages into transparent huge pages

## Device Requests and Data Flow

### Dirty Pages and Journal Transactions
- `writeback` sends dirty page cache data to storage asynchronously
- `jbd2` advances journal transactions for the device identified by its suffix

### Why Block Requests Wait
- `kthrotld` defers block requests to enforce bandwidth limits
- The host number on `scsi_eh` identifies the adapter handling recovery

### From Packet Arrival to Message Boundaries
- `NAPI` polls for batches of packets to reduce interrupts
- `kstrp` identifies complete messages in a continuous byte stream
