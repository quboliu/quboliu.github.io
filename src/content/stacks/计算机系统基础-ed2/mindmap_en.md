# **Introduction to Computer Systems (2nd Ed.)**

## From Source Expressions to Bits

### Interpreting the Same Bits
- At fixed width the high bit contributes differently to unsigned and two’s-complement values
- Floating-point exponents constrain range and significand precision shapes rounding error

### Layout and Addressing
- Little-endian `IA-32` places the least significant byte at the lowest address
- Array subscripts often use scaled indexing and structure fields use fixed offsets

### Control Flow in Machine Code
- Comparisons update condition codes and conditional jumps determine whether loops continue
- `call` saves a return address and `ret` retrieves it from the stack

## Resolving a Call Across Files

### Addresses Left Open
- `gcc -c` produces a relocatable object for each source file
- The assembler emits a call and records the field that still needs relocation

### Symbol Resolution and Relocation
- **Symbol resolution** identifies the definition satisfying an external reference
- **Relocation** patches the displacement relative to the next instruction for a relative call
- Dynamic linking can defer shared library symbol binding until runtime

## Executing the Target Code

### Datapath and Pipeline
- A load reads registers, computes an address, accesses memory, and writes back
- A **data hazard** arises when a consumer reads too early, requiring forwarding or a stall
- Compare CPU times using `instruction count × CPI × cycle time`

### Tracing the Fetch Address Again
- Linking fixes the call displacement and runtime page tables map virtual pages to frames
- The `TLB` caches translations and the instruction cache holds code bytes

### Two Kinds of Missing Data
- Hardware normally fills a cache miss from the next memory level
- A valid nonresident page can fault and retry after `Linux` installs a mapping

## When the Kernel Takes Control

### Synchronous Exceptions and Asynchronous Interrupts
- An exception follows an instruction while an interrupt originates in an independent device event
- The kernel saves return state and restores another context if it switches processes

### Participants in an I/O Request
- A user system call leads the driver to submit a controller request
- Device completion notifies the kernel so the waiting process can run again
