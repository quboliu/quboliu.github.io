# **A Beginner’s Operating System Dream**

## Which Kernel Is Running

### From Build Rules to Virtual Disk
- Check object link order and entry point against the `Makefile`
- `objcopy` converts the kernel image and `WinImage` updates the virtual disk
- Check the image selected by `GRUB` in `Bochs` against the latest build

### Boot Code and Address Assumptions
- A mismatched **load address** can shift references away from their intended data
- Print a character from the boot code to confirm execution reached the intended point

### Entering Protected Mode
- Prepare `GDT` descriptors for code, data, and video memory
- A selector identifies the descriptor that sets bounds and access rights

## How Two Characters Take Turns

### Timer-Driven Rotation
- Assign each task a distinctive character to make the schedule visible
- A timer interrupt triggers selection from the table of eligible tasks

### Suspension and Resumption
- A **task state segment** retains the processor state needed for resumption
- A keystroke removes a `TSS` pointer so scheduling skips that task
- Restore the pointer and watch for the missing character to reappear

## From Assembly to Mixed-Language Code

### Stack Layout on Interrupt Entry
- Compare both timer entries and mark the return state pushed by hardware
- Separate saved registers, arguments, and return address before entering `C`

### Two Return Instructions
- `ret` ends the function call and returns to the assembly wrapper
- Assembly restores saved registers before `iret` restores the interrupted context

### Checking the Calling Convention Through Output
- `myprintf` follows the format string to retrieve arguments of varying types
- Trace numeric conversion and character output to check argument offsets

## Limits of the Scheduling Experiment

### Checks Across Both Implementations
- Replay the same keystrokes on both `SnailOS` versions and compare their output
- Normal rotation validates only the interrupt ordering actually observed

### Unresolved General Protection Faults
- Repeated keystrokes and suspending task zero each triggered a general protection fault `#GP`
- The **cause remains open**, so record each trigger separately from the captured CPU state
