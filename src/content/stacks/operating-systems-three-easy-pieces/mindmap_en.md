# **Operating Systems: Three Easy Pieces (OSTEP)**

## Virtualization: CPU

### Process Abstraction & Lifecycle
- Machine state defined by register context plus private address space
- `fork()`, `exec()`, and `wait()` decouple process creation from program loading

### Limited Direct Execution (`LDE`)
- User vs. kernel privilege modes trap sensitive instructions safely
- System call trap tables and timer interrupts guarantee preemptive control

### Scheduling Policies & Trade-offs
- **Core metrics**: turnaround (`SJF` / `STCF`) vs. response time (`RR`)
- **Multi-Level Feedback Queue (`MLFQ`)**: learns from history, accounts per-level to prevent gaming, boosts against starvation
- **Proportional & multicore**: lottery, stride, `CFS`, cache affinity, and work stealing

## Virtualization: Memory

### Address Spaces & Base Mechanisms
- Virtual memory delivers transparency, isolation, and efficiency
- Base-and-bounds relocation, `malloc` free-list splitting/coalescing, and segmentation

### Paging & Hardware Translation
- Fixed-size pages eliminate external fragmentation via page-table mapping
- **`TLB` caching**: exploits locality; distinguish a `TLB` miss from a page fault
- **Multi-level page tables**: allocate table pages on demand to stay compact

### Swapping & Replacement Policies
- Page faults fetch evicted pages from swap space over blocking disk `I/O`
- Approximating `OPT`: `LRU`, clock hand sweeps, and avoiding dirty-page eviction
- Working-set overload triggers **thrashing**, requiring admission control

## Concurrency: Sharing & Sync

### Threads & Race Conditions
- Shared address space turns non-atomic read-modify-write sequences into races
- Hardware atomics (`Test-and-Set`, `Compare-and-Swap`, `LL/SC`) anchor mutual exclusion

### Locks & Concurrent Structures
- Spinlocks waste cycles under contention; sleep queues (`futex`) avoid busy-waiting
- Approximate counters, hand-over-hand lists, and two-lock queues balance scaling

### Condition Sync & Concurrency Bugs
- **Condition variables**: always re-check predicates inside a `while` loop under lock
- **Semaphores**: unify mutual exclusion and ordering across producer-consumer and readers-writers
- **Bug taxonomy**: order violations, atomicity violations, and breaking the four deadlock conditions
- **Event-based concurrency**: single-threaded event loops with async `I/O` avoid lock complexity

## Persistence: Devices & File Systems

### I/O Devices & Storage Stack
- Polling, interrupts, and `DMA` minimize CPU overhead for device transfers
- Disk seek/rotation costs shape scheduling; `RAID` trades capacity, throughput, and redundancy
- Flash `SSD`s rely on erase-before-program, wear leveling, and `FTL` remapping

### File System Organization
- Superblock, allocation bitmaps, `inode`s, and data blocks structure on-disk state
- Path traversal resolves directory entries and `inode` permissions step by step
- `FFS` cylinder groups colocate related metadata and data for locality

### Crash Consistency & Integrity
- **Journaling** replaces slow `fsck` scans with write-ahead redo logging
- Ordered mode flushes data before committing metadata: structure safety vs. durability
- **Log-Structured File System (`LFS`)**: sequential buffering paired with segment cleaning
- Checksums detect silent bit rot and misdirected writes

## Distributed & Security Extensions

### Distributed File Systems
- `RPC` retries and idempotency handle packet loss and server crashes
- Stateless `NFS` simplifies recovery; `AFS` callbacks scale read-heavy caching

### OS Security Foundations
- Authentication, access control (`ACL` / capabilities), and least privilege
- Cryptography and integrity checks protect data across untrusted networks
