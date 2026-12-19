# **Linux System Programming (2nd Ed.)**

## Where Output Bytes Go

### Terminal and Redirected Output
- With **line buffering** on a terminal, a newline usually flushes pending output
- With **full buffering** after redirection, the same line may stay in memory

### Short Writes and Errors
- A positive `write` result counts only the bytes actually written
- After a **short write**, advance the pointer and retry the remaining length
- Use `ferror` and `feof` to distinguish stream errors from end of file

### Two Levels of Flushing
- `fflush` passes buffered library output to the kernel
- After flushing successfully, request file synchronization with `fsync` and check its result

## What Survives a Fork?

### Why One Message Appears Twice
- `fork` gives parent and child separate copies of pending buffered output
- Both flush on normal exit, so flushing before the fork prevents duplication

### Descriptors and Shared Offsets
- Separate descriptor tables can reference the same open file description
- Another caller can move the shared position between `lseek` and `read`
- `pread` takes an explicit offset and leaves the shared position unchanged

### Program and Process Lifetimes
- `exec` replaces the program and `waitpid` collects child status
- Process groups organize jobs and sessions relate them to a controlling terminal

## Matching Interfaces to Access Patterns

### Batching and Readiness
- `readv` and `writev` transfer multiple buffers in one call
- `epoll` reports ready descriptors and the application performs the transfers

### Address and Name Lifetimes
- `mmap` exposes a file range through memory addresses
- Choose stack, heap, or anonymous mappings by allocation size and lifetime
- An open file remains usable after `unlink` removes its last name

## Concurrency, Interruptions, and Time

### Two Risks to Shared State
- `pthread_mutex_lock` protects compound updates shared by threads
- Signals can interrupt lock holders, so handlers need async-signal-safe operations

### Timestamps and Intervals
- Wall time suits log timestamps but clock adjustments can move it backward
- Measure elapsed time by subtracting two `CLOCK_MONOTONIC` readings
