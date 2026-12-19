# **Modern Operating Systems (4th Ed.)**

## Sharing One Processor

### Processes, Threads, and Switching
- Processes isolate address spaces while threads keep separate stacks and registers
- A disk wait blocks the caller and lets a ready thread run

### Choosing a Time Slice
- **Interactive work** needs prompt responses while short quanta increase switching frequency
- Batch scheduling also accounts for throughput and turnaround time

### Two Constraints on a Bounded Buffer
- Exclusion protects queue indexes while free and filled counts regulate access
- A producer waiting for space under lock can keep the consumer out forever

## Progress with Limited Resources

### Address Spaces and Working Sets
- Paging maps fixed units while segmentation preserves logical program boundaries
- Compare faults under `FIFO`, `LRU`, and Clock with identical traces and frame counts
- **Thrashing** occurs when working sets exceed memory and paging crowds out computation

### Reading a Resource Graph
- Draw request and assignment edges to find who can release resources first
- A cycle of waits for single-instance resources prevents all participants from progressing

### When to Intervene
- **Prevention** breaks circular wait through a common acquisition order
- The `banker’s algorithm` tests a tentative grant for a safe completion sequence
- Detection permits deadlock and restores progress by termination or preemption

## From File Names to Devices

### Layers of a File Read
- Resolve directory components and translate the file offset into a disk block
- A **cache hit** avoids device access while a miss can queue a disk request

### Device Coordination and Protection
- Drivers issue commands, `DMA` moves data, and completion interrupts notify the kernel
- Authentication identifies callers and protection domains constrain operations on objects

## Changing the Machine Boundary

### Several Systems on One Host
- Type 1 hypervisors control hardware directly and Type 2 hypervisors use a host OS
- The `VMware` case maps guest memory and device access onto host resources

### One Workload on Many CPUs
- Shared-memory processors synchronize access while separate machines exchange messages
- Serialized critical sections limit throughput gains from extra processors

### Interface Choices in Real Systems
- Trace the `UNIX` process model into application isolation on `Android`
- Follow the same read through `Windows 8.1` cache management and device handling
