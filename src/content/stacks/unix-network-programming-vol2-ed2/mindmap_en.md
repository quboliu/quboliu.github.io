# **UNIX Network Programming, Volume 2: Interprocess Communications (2nd Ed.)**

## Finding the Same Object

### Inheritance and Naming
- A child inherits both ends of an anonymous pipe through `fork`
- A named `FIFO` lets unrelated processes open a common channel

### Two Shared Memory Interfaces
- Use `shm_open` for a descriptor, `ftruncate` for size, and `mmap` for access
- `System V` resolves a key to a segment identifier for `shmat`

### Removing Names and Destroying Objects
- Existing mappings survive name removal through `shm_unlink`
- `IPC_RMID` marks a shared segment for destruction after the final detach

## Boundaries between Bytes and Records

### Multiple Pipe Writers
- A write within `PIPE_BUF` prevents interleaving with other writers
- Even with **atomic writes**, readers must identify record boundaries
- A blocking writer waits for space when the pipe fills

### Message Selection Rules
- `POSIX` queues deliver by priority and can notify readers when an empty queue receives data
- `System V` message types let clients select their own replies

## Handing Off a Bounded Buffer

### Slot Ownership
- A producer reserves space and publishes a readable slot only after filling it
- A consumer returns the slot only after removing the entire record
- Two **counting semaphores** track free space and available records

### Conditions and Exclusion
- A mutex protects indices while a condition wait releases the lock and sleeps
- Recheck with `while` after reacquiring the lock because another reader may have won

### Scope of Locking
- Read-write locks admit concurrent readers and require exclusive writers
- `fcntl` record locks confine conflicts to byte ranges within a file

## Procedure Calls and Communication Costs

### Where Arguments Travel
- Solaris **doors** pass arguments to a procedure in another local process
- `Sun RPC` uses client stubs and `XDR` encoding across machines

### Two Performance Experiments
- Small-message round trips expose the latency of a handoff
- Vary message size and measure sustained bandwidth to compare copying and synchronization costs
