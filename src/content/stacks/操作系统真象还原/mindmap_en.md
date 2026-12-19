# **Uncovering How Operating Systems Work**

## From Boot Sector to Kernel Entry

### First Output in Real Mode
- The `BIOS` loads the boot sector at `0x7C00`
- Trace a video memory write in `Bochs` to its character on screen
- The `MBR` reads more sectors and jumps to the loader

### Entering Protected Mode
- Load the `GDT` with descriptors for code and data
- Set `CR0.PE` and reload the code segment with a far jump

### Continuity Across the Paging Switch
- **Dual mappings** let low and high kernel addresses reach the same frames
- Check that instructions, stack, and kernel entry remain reachable

## Allocating Kernel Resources

### Frames and Virtual Pages
- Separate **bitmaps** track virtual slots and physical frames
- A page table entry binds the two allocations

### Timer-Driven Preemption
- The `8259A` delivers timer interrupts through an `IDT` entry
- An expired time slice triggers selection from the ready list

### Two Ways to Obtain a Thread Stack
- Save registers on suspension and restore the next thread’s context from its own stack
- A synthetic frame takes the **first dispatch** into the thread function

## Crossing the User Boundary

### Privilege Transitions
- The `TSS` supplies a kernel stack pointer on entry from user mode
- Build a return frame so `iret` can start user code

### Producers and Consumers at the Terminal
- Keyboard interrupts enqueue characters in a ring where readers wait for input
- System calls carry print requests into the kernel, where a lock serializes output

## From Disk to Command Line

### Sectors and Pathnames
- A disk completion interrupt wakes the thread awaiting a command
- The superblock describes the disk layout and each directory entry maps a name to an `inode`

### The Life of a Command
- `fork` creates a child and `exec` loads the requested program
- A **pipe** carries one command’s output to the next command’s input
- The parent calls `wait` to collect status and reap the child
