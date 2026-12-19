# **Professional Linux Kernel Architecture**

## Execution Contexts in Linux

### From Task to Run Queue
- `task_struct` links scheduling state to a process address space
- Wakeup restores eligibility while dispatch determines when execution resumes
- `CFS` compares virtual runtimes while real-time tasks preempt by priority

### System Calls and Waiting
- A system call number selects the kernel service routine
- A **wait queue** lets a process yield until its condition may hold
- Sleeping is forbidden while holding a spinlock, so context dictates lock choice

### Deferred Work and Time
- Hard interrupts acknowledge device events and softirqs handle deferred work
- A `tasklet` runs in softirq context and cannot block
- High-resolution timers can expire between periodic ticks

## Mappings Behind a Page Fault

### Valid Regions and Resident Pages
- Follow `mm_struct` to the `VMA` covering the fault address
- A permitted access may still lack a present page table entry

### Physical Allocation Units
- Nodes and zones constrain the eligible physical frames
- The **buddy allocator** splits and coalesces contiguous page blocks
- `slab` divides pages into reusable kernel objects

### File Offsets and Reverse Mapping
- Displacement within the mapping determines the corresponding file offset
- A fault checks the page cache before requesting a device read
- **Reverse mapping** finds process page tables affected by reclaiming a page

## File Objects and Devices

### Object Roles in the VFS
- A `dentry` links a name to an `inode` while the open file tracks position
- The `VFS` dispatches requests through filesystem-specific operation tables
- `Ext3` adds a recovery journal to the `Ext2` layout

### Drivers and Kernel Interfaces
- Device numbers lead from special files to character or block drivers
- Hotplug can trigger module loading and `sysfs` exposes device relationships

### Packet State Across Layers
- `sk_buff` records packet data locations and protocol header offsets
- The receive path decodes each layer and delivers data to a socket

## How Dirty Pages Leave Memory

### Buffered Writes and Writeback
- A buffered write can return after dirtying a page, before device updates
- `pdflush` handles background writeback in `Linux 2.6.24`

### Reclaim and Refault
- A **clean file page** can be dropped and reread on a later fault
- Live anonymous pages need swap backing before eviction
