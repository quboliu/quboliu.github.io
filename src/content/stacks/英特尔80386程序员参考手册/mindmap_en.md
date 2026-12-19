# **Intel 80386 Programmer’s Reference Manual**

## Decoding Starts with the Execution Mode

### Compatibility and Protection
- Real-address mode normally forms addresses as `segment × 16 + offset`
- In protected mode, selectors name descriptors and privilege levels govern access
- `EFLAGS.VM` marks virtual `8086` mode, where system software supervises sensitive operations

### Two Independent Size Attributes
- The code segment’s `D` bit selects default operand and address sizes
- `66H` overrides operand size and `67H` overrides address size
- Check each instruction entry for results, flag changes, and exception conditions

## From Logical Address to Physical Byte

### Loading a Segment Register
- The selector’s `TI` bit chooses between the `GDT` and `LDT`
- A **hidden cache** retains base, limit, and attributes after a table edit

### Segment Checks
- Loading an ordinary data segment requires `max(CPL,RPL) ≤ DPL`
- Check access type and operand bounds, then add base and offset for the linear address

### Two-Level Paging
- `CR0.PG` enables paging and `CR3` locates the page directory
- Split linear addresses into `10 + 10 + 12` bits for directory, table, and offset
- Directory and page table entries jointly constrain user access

## How System Software Takes Control

### Vectors and Handler Entry
- In protected mode a vector indexes the `IDT` to select a handler gate
- A transition to higher privilege takes a new stack from the `TSS`

### Where Execution Resumes
- A **fault** normally saves the offending instruction for a possible retry
- A **trap** saves the continuation point while an abort may prevent reliable restart
- On a page fault `CR2` records the linear address and software decides how to respond

## Task, Device, and Debug State

### Hardware Task Switching
- The task register `TR` identifies the current task state segment
- A hardware switch saves outgoing state and loads the new `TSS` context

### Port Access and Execution Monitoring
- Privilege levels and the I/O permission bitmap govern `IN` and `OUT`
- `DR0` through `DR3` hold breakpoint addresses and `DR7` selects conditions
- Setting `TF` enables a debug trap after a single step
