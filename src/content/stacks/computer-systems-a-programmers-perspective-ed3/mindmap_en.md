# **Computer Systems: A Programmer’s Perspective (3rd Ed.)**

## From C Expressions to an Executable

### Bit Patterns and Types
- Signed and unsigned interpretations of identical bits can reverse a comparison
- Unsigned addition with a width of `w` bits wraps modulo `2^w`
- **Floating-point rounding** can change a sum when additions are regrouped

### Reading Source Constructs in Assembly
- Identify base, scaled index and displacement in an `x86-64` address
- Follow argument registers and stack frames through a procedure call

### Symbols and Relocation
- Compilation and assembly turn `hello` into an object with unresolved references
- The linker resolves symbols and patches references using relocation entries

## How Much Work the Processor Can Overlap

### Pipeline Dependencies
- The `Y86-64` pipeline fetches, decodes and executes different instructions concurrently
- **Forwarding** bypasses writeback delays while immediate load dependencies may still stall
- A mispredicted branch discards instructions from the wrong path

### Critical Paths in Reductions
- Unrolling reduces loop control overhead while a lone accumulator preserves serial dependence
- Independent accumulators shorten dependency chains when regrouping is valid
- Compare disassembly and cycles per element `CPE` across loop variants

## Address Spaces and Memory Costs

### Cache Locality
- Row traversal of a `C` matrix consumes neighboring elements from each cache block
- Column traversal increases the stride and may use only one element per block
- The **memory mountain** plots read throughput against stride and working set size

### Virtual Pages and Heap Blocks
- Page tables map virtual pages to frames while preserving offsets
- The processor retries the instruction after servicing a recoverable page fault
- `malloc` splits free blocks and reclamation can coalesce adjacent blocks

## How Processes Serve Concurrent Requests

### Exceptional Control Flow
- `fork` creates a child and `execve` loads a new program image
- `SIGCHLD` signals child state changes and `waitpid` reaps terminated children

### Descriptors and Network Streams
- `dup2` redirects a stream by replacing a descriptor reference
- The `Tiny` server uses `RIO` to assemble request lines across short reads

### Sharing in Concurrent Servers
- Processes isolate address spaces, event loops multiplex descriptors and threads share the heap
- Protect the counter’s read-modify-write with a semaphore to prevent lost increments
