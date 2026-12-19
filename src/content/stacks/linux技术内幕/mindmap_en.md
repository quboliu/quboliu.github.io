# **Linux Internals**

## One Executable, Two Process Images

### From Source Variable to Memory
- `ELF` load segments place file contents at specified virtual addresses
- Uninitialized globals can receive zero-filled storage at load time
- Two processes can share code pages and update private data independently

### Virtual Regions and Physical Frames
- A **virtual region** defines bounds and permissions before first access faults in memory
- The buddy allocator supplies frames by order and page tables establish mappings

### Walking Mappings Backward
- Walk page tables forward to translate a process address
- During reclaim, **reverse mapping** locates page table entries referencing a frame

## How Processors Pass Work Along

### Switching and Balancing
- Saving registers and the stack pointer lets a suspended task resume
- Fair and real-time classes select local tasks under different policies
- Migration can balance load at the cost of cache locality

### Events and Synchronization
- Clock sources supply readings and clock event devices trigger expiry processing
- Interrupts acknowledge events and defer work to softirqs or workqueues
- `RCU` defers reclamation until preexisting readers finish their critical sections

## Opening One Path Twice

### Which Object Owns the Offset?
- A descriptor references an open `file` that owns the current offset
- Two independent opens can each read the same first ten bytes
- Both opens can share `inode` metadata and cached file pages

### From Name to Block
- `VFS` resolves path components and crosses mounts into concrete filesystems
- An `ext2` directory gives the inode number and the block group locates its table
- Separate block and inode bitmaps record allocation of each resource

## Where Cached Pages Go

### Writeback and Synchronization
- A **buffered write** can return after dirtying pages, before device transfer begins
- Background writeback submits dirty pages while explicit synchronization can wait for completion

### Reclaim and Backing Storage
- Discarded clean file pages can be read again from the file
- Evicting live anonymous data requires backing in swap space

### Block Device Completion
- A `BIO` describes the transfer and queues organize merging and scheduling
- The driver submits work and completion interrupts notify waiting tasks
