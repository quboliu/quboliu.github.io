# **Understanding the Linux Kernel (3rd Ed.)**

## Two Paths through a File Read

### From Descriptor to Cached Page
- Follow the file table in `task_struct` to the open `file` object
- A `dentry` associates a pathname component with an `inode`
- The file mapping and page index locate data in the **page cache**

### Cache Hits and Device Waits
- A valid cached page supplies bytes without disk activity
- On a cache miss, the block layer schedules a read for the device driver
- A reader may sleep until a device completion interrupt triggers wakeup

### When Updates Reach Storage
- Buffered writes dirty pages that background writeback later sends to storage
- `Ext3` adds a transaction journal to the `Ext2` layout

## Execution Context and Scheduling

### Kernel Entry and Return
- System calls dispatch by number while faults lead back to a triggering instruction
- Asynchronous interrupts preserve the interrupted context and can defer work

### Between Wakeup and Execution
- **Wakeup** restores run queue eligibility while the CPU may remain busy
- Linux 2.6.11 rotates tasks through active and expired priority arrays
- Load balancing moves tasks between per-CPU run queues

### Protecting Shared Pointers
- Masking local interrupts leaves other CPUs free to modify the same list
- Spinlocks serialize cross-CPU updates and forbid sleeping while held

## From Virtual Addresses to Reclaimable Frames

### Translation and Access Rights
- `x86` segmentation yields a linear address and paging selects a physical frame
- A `TLB` miss can still lead to a valid page table entry

### Why a Valid Access Can Fault
- An accessible region described by a `VMA` may lack resident pages
- **Copy-on-write** separates a shared page on a write fault before retrying

### Allocation and Reclaim
- The **buddy allocator** splits power-of-two blocks while `SLAB` reuses small objects
- Reverse mapping locates affected page table entries before frame reclamation
