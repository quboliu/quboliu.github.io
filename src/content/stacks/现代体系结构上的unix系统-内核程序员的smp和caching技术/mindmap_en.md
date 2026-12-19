# **UNIX Systems for Modern Architectures: SMP and Caching for Kernel Programmers**

## How a Cache Identifies Data

### Lookup and Verification
- The **index** selects a set and tag comparison identifies the matching line
- Write-back caches retain dirty lines that may require flushing before replacement

### Two Ambiguities in Virtual Addresses
- **Homonyms** give the same virtual address different physical meanings across processes
- **Synonyms** let several virtual addresses cache the same shared file page

### Address Translation and Cache Lookup
- `VIVT` uses virtual indexes and tags and must distinguish address spaces
- `VIPT` overlaps indexing with translation and must account for aliases in different sets
- `PIPT` gives each physical page one identity across virtual mappings

## Kernel Duties When Mappings Change

### Context Switches and Key Reuse
- **Address space keys** let virtual cache entries survive process switches
- Handle stale entries before reassigning a key to another process

### Shared Mappings and Device I/O
- Choose virtual mappings with compatible cache indexes to reduce duplicate copies
- Before noncoherent `DMA` reads, the CPU must make dirty data visible to the device
- After device writes, prevent CPU reads from hitting stale copies

## Multiprocessor Kernel Entry

### Serialized Entry and Critical Sections
- A single master processor queues kernel requests at one entry point
- Separate critical sections by shared structure to let independent operations overlap

### The Cost of Waiting
- A **spinlock** spends CPU time for quick handoff across short critical sections
- A semaphore permits blocking at the cost of wakeup and rescheduling
- Reader-writer synchronization admits concurrent readers and requires exclusive writers

## Coherence and Cross-Address Ordering

### Cache Line Ownership
- Write invalidation revokes copies while write update distributes new values
- `MESI` states govern write permission and directories track sharers
- **False sharing** makes independent field updates compete for the same line

### Testing Memory Models with Mutual Exclusion
- `Dekker` requires each participant to publish intent before testing the other flag
- Under `TSO`, buffered stores can let both processors read the old flags
- `PSO` also allows other processors to observe stores to different addresses out of order
