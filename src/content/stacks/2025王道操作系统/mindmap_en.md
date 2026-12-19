# **Operating Systems Review Guide for the 2025 Graduate Entrance Examination**

## From Events to CPU Ownership

### Entering the Kernel
- A program invokes a **system call** while a timer interrupt can arrive asynchronously
- The same process may resume after the kernel returns

### Process States and the Ready Queue
- A disk read blocks the caller until completion makes it ready
- **Wakeup** restores eligibility and preemption rules determine who runs next

### Scheduling Timelines
- For `RR`, resolve ties between arrivals and quantum expiration before enqueueing
- Turnaround equals completion time minus arrival time
- Divide turnaround by service time to obtain normalized turnaround

## Reasoning About Resource Constraints

### Exclusion and Precedence
- Initialize a mutex semaphore to one and an event semaphore to zero
- Producers wait for space before locking so consumers can make progress

### Safe Sequences
- The **banker’s algorithm** computes remaining claims as `Need = Max - Allocation`
- Simulate a feasible process finishing and returning its allocation
- Smaller actual requests may allow completion even without a safe sequence

## From Virtual Address to Access Cost

### Address Decomposition
- With `2^k` bytes per page, the low `k` bits give the offset
- Check segment bounds before adding the offset to the base

### Translation Misses and Page Faults
- After a `TLB` miss, a present entry avoids disk transfer
- Charge separately for translation lookup, page table levels and data access

### Replacement Traces
- `FIFO` tracks arrival order while `LRU` updates recency on hits
- Replay the references with more frames to test for Belady’s anomaly under `FIFO`

## From File Offset to Device

### Locating a File Block
- Divide offset by block size for the logical block and displacement
- **Space usage** includes indirect blocks and slack in the final block

### Transfers and Buffers
- A `DMA` controller transfers blocks and can interrupt the CPU on completion
- Double buffering overlaps input into one buffer with processing the other

### Disk Head Scheduling
- Set the initial `SCAN` direction and account for endpoint travel
- Sum absolute cylinder changes and separately identify the longest wait
