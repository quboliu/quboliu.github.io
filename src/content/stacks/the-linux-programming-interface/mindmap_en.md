# **The Linux Programming Interface**

## Objects Behind Descriptors

### Who Moves the File Offset?
- `dup` gives two descriptors a single **open file description**
- An `lseek` through either descriptor changes the other’s next read position
- Separate `open` calls on one path ordinarily maintain independent offsets

### Buffering on the Write Path
- `fflush` passes buffered library output to the underlying write function
- `fsync` requests that the kernel flush file updates to storage

### Names and File Lifetimes
- Hard links let several directory entries name one `inode`
- An open file remains usable after `unlink` removes its last name

## Process Boundaries and Inheritance

### Creation, Execution, and Exit
- `fork` copies the descriptor table while preserving references to underlying objects
- `exec` retains the PID, replaces the image, and closes descriptors marked `FD_CLOEXEC`
- The parent calls `waitpid` to collect status and reap a child

### Why a Pipe Reader Keeps Waiting
- The parent may still hold a writer after the child exits
- `read` reports **end of file** once the pipe drains and all writers close

### Sessions and Job Control
- A shell organizes a pipeline into a **process group**
- The terminal directs keyboard interrupt signals to the foreground group

## Asynchronous Events and Concurrent Access

### Signal Timeline
- Masking can defer signal delivery until the mask changes
- Repeated pending standard signals can coalesce, defeating event counts
- Signal handlers may call only **async-signal-safe** functions

### Threads and Shared State
- A mutex protects updates while a condition variable prompts waiters to recheck state
- `pthread_join` waits for termination and retrieves the thread’s result

## Communication and Waiting

### Messages and Shared Bytes
- Both `POSIX` and `System V` queues preserve message boundaries
- `MAP_SHARED` exposes updates across processes while semaphores coordinate readers

### Sockets and Stale Readiness
- `poll` can watch listening and connected sockets together
- If another reader drains input, a nonblocking read can return `EAGAIN`

### Portability of System Interfaces
- Check `POSIX` guarantees before probing Linux extensions with small programs
- Check each call’s failure indicator before interpreting `errno`
