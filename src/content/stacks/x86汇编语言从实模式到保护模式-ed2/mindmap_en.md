# **x86 Assembly Language: From Real Mode to Protected Mode (2nd Ed.)**

## From Machine Code to Screen Characters

### The First Boot Sector Instruction
- `NASM` translates labels and mnemonics into a binary for the virtual machine
- Compare registers, flags, and video memory bytes across a single step

### Turning Numbers into Text
- A loop sums one through a hundred, leaving `5050` in a register
- Repeated division by ten yields digits to display in reverse extraction order

### Relocating a Program from Disk
- The loader reads the program header for its size and entry point
- Compare file offsets, assembled labels, and load addresses to locate relocation entries

## Changing Segment Semantics

### Bases and Selectors
- Real mode computes an address as `segment × 16 + offset`
- In protected mode a **selector** locates a descriptor with base, limit, and privileges

### Entering 32-Bit Protected Mode
- Build the `GDT` and load its location and limit with `LGDT`
- Set `CR0.PE` and use a far jump to load the new code selector

### Two Independent Widths
- Operand size determines the number of bytes transferred
- A 32-bit effective address can select a single byte

## Isolation between User Tasks

### Segment Protection and Privilege
- Loading a segment register requires type and privilege checks
- A later access must still respect the segment limit

### Flat Segments and Paging
- The **flat model** gives code and data segments a common zero base
- Separate page tables can map identical linear addresses to different frames

## How Interrupts Enable Task Switching

### Cooperative Hardware Switching
- A running task voluntarily yields control through a far jump
- Hardware uses the `TSS` to save outgoing state and load incoming state

### Timer Preemption and Software Restore
- A timer interrupt can preempt a task at an eligible instruction boundary
- The processor stacks return state and software saves registers before switching stacks
- Restore registers from the selected stack and resume execution with `IRET`
