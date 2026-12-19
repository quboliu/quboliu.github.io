# **Linux Kernel Development (3rd Ed.)**

## Tasks and Scheduling in Linux 2.6

### Tasks and Shared Resources
- `task_struct` records task state and references memory and file tables
- Sharing flags on `clone` determine which resources a child shares with its parent

### Fair CPU Shares
- `CFS` scales elapsed execution by weight and charges it to `vruntime`
- The leftmost red-black tree node identifies the queued task with least virtual runtime

### Two Paths into the Kernel
- A system call validates arguments and runs on behalf of the caller
- A **hardware interrupt** can arrive during any task, so its handler cannot sleep

## Dividing Interrupt Work

### Acknowledgment and Bottom Halves
- The top half acknowledges the device and preserves data for deferred processing
- The same `softirq` type can run concurrently on several processors
- One `tasklet` instance runs serially and still cannot block

### Workqueues and Object Lifetime
- **Workqueues** move sleepable operations into kernel threads
- Keep referenced objects alive from submission through callback completion

### Time and Waiting
- Clock ticks advance `jiffies` and timers schedule callbacks on expiry
- Busy waits consume CPU time while timed sleep lets other tasks run

## Concurrency and Memory Constraints

### Who Enters a Critical Section
- Masking local interrupts leaves other processors free to access shared data
- `spin_lock_irqsave` combines mutual exclusion with protection against local interrupt reentry
- Use mutexes where blocking is legal and order acquisitions to prevent cycles

### Can the Allocator Wait?
- `GFP_KERNEL` allows the caller to sleep during memory reclaim
- `GFP_ATOMIC` cannot wait, so callers need a failure path

### Contiguity and Object Reuse
- `kmalloc` provides physical contiguity while `vmalloc` guarantees virtual contiguity
- A `slab` cache reuses objects of the same type across allocations
- An `mm_struct` groups `VMA` ranges describing process mappings and permissions

## From Filename to Device

### Virtual Filesystem
- A `dentry` caches a name relationship and an `inode` describes the file
- An open `file` tracks its position and available operations

### Caching and Block Requests
- **Buffered writes** dirty cached pages before writeback submits them to storage
- A `bio` describes a transfer and the queue can merge adjacent requests

### Device Model and Diagnostics
- `kobject` organizes the hierarchy that exposes device attributes through `sysfs`
- Pair a stack trace with interrupt state to pinpoint illegal sleeping
