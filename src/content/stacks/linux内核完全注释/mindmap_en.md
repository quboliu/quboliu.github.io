# **A Heavily Commented Linux Kernel Source Code (Linux 0.11)**

## From Disk Image to First Task

### Boot Stages
- `build` joins image sections in the order expected by the loader
- `bootsect` loads later stages and `setup` gathers hardware parameters
- Prepare descriptors for protected mode before `head` builds initial page tables

### Two Stages of Address Translation
- Adding the segment base to the offset yields a linear address
- Directory and table entries select a frame while preserving the page offset

### Crossing into C
- Map the executing code before enabling paging
- `main` initializes devices and scheduling before entering user mode

## Process Creation and Write Protection

### Two Entries, One Frame
- `copy_process` prepares the child’s task descriptor and execution state
- `copy_page_tables` shares ordinary memory pages between parent and child
- Clear both writable bits and increment the reference count in `mem_map`

### Page Fault Dispatch
- Read the faulting linear address from `CR2` and inspect the error code
- `do_no_page` supplies a mapping for an absent page
- `do_wp_page` handles write protection and decides whether to separate mappings

### Two Event Orderings
- If the **child writes first**, it receives a new frame containing the copied data
- If the **parent exits first**, the sole remaining mapping can regain write permission directly
- Compare frame numbers, permissions, and counts in `Bochs` and `GDB`

## From Call Entry to Device Transfer

### System Calls and Saved State
- Match assembly pushes with arguments seen by the `C` function
- Trace scheduling and signal delivery along the return path

### Paths and Disk Blocks
- Resolve directory entries and use the `inode` to locate file blocks
- Bitmaps track allocation of inodes and data zones

### Three Independent Buffer States
- References track use while the lock bit marks transfers in progress
- The **dirty bit** can persist after the final reference is released

### Block Requests and Character Streams
- The common request queue routes block operations to disk drivers
- Keyboard and serial input reach readers through terminal queues
