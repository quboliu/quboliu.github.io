# **Modern Operating Systems: Principle and Implementation**

## Choosing a Protection Domain for File Service

### Two Paths Behind One Read
- A **monolithic kernel** resolves paths and calls drivers within the system call
- A **microkernel** can isolate file service in a separate process to contain faults
- Each additional crossing requires argument transfer and an execution handoff

### Hardware Enforcement
- An `ARM64` application enters the `EL1` kernel from `EL0` through a synchronous exception
- Exception entry preserves return state so execution can resume after handling

### Translation as Permission Checking
- The physical allocator supplies frames and page tables map them into processes
- One frame can be writable by the service and read-only for its client

## Resource Ownership and CPU Time

### Processes, Threads, and Fibers
- Processes hold mappings and resources while threads carry registers and stacks
- Fibers transfer execution in user space at points chosen by the runtime

### Blocking and Multicore Scheduling
- When a service waits for disk, the scheduler picks another runnable task
- Migration can balance work at the cost of cache locality

## A Cross-Process Round Trip

### Two IPC Designs
- A `Binder` proxy sends requests through the driver to a service thread
- Follow a `ChCore` connection to its shared argument area and server entry point
- Compare where each caller suspends and resumes along the two paths

### Buffer Ownership
- **Shared memory** gives both parties direct access and requires a writer protocol
- Atomics and locks guard state while completion notifications release waiters

### Files and Devices
- Directory lookup identifies the file and its offset selects data blocks
- The driver submits a read and device completion wakes the waiting service thread
- After a crash, check agreement among directories, allocation records, and data

## Combining Isolation Mechanisms

### A Virtual Machine’s Resource View
- `KVM` runs virtual CPUs with hardware support and `QEMU` supplies device models
- Guest memory maps onto host frames and device access remains controlled
- Lightweight virtualization can share a kernel and shift the isolation boundary

### Testing Dependencies in the Labs
- The first user process needs boot, allocation, mapping, and exception entry
- Multicore labs exercise shared state and `shell` commands exercise file services
- **Formal verification** states a system property and proves the implementation satisfies it
