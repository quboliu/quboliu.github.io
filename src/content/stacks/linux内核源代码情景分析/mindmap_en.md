# **Linux Kernel Source Code Analysis by Scenario**

## How a Read Finds Its Implementation

### From Call Number to File Object
- System call entry saves state and dispatches `read` by number
- The process descriptor table maps an integer to an open file

### Resolving Indirect Calls
- Walk permissions along the path and cross filesystems at mount points
- Trace where `file_operations` was installed to identify the concrete reader
- A device node directs ordinary file operations into a driver

## Three Outcomes for an Empty Pipe

### How Endpoints Meet
- A child inherits both anonymous pipe ends through `fork`
- A named pipe joins peers by pathname and opening can wait for a partner

### Writers and Blocking Mode
- With a writer present, a blocking reader queues for data
- With writers present, `O_NONBLOCK` makes reads on an empty pipe report `EAGAIN`
- After the **last writer closes**, an empty read returns `0` for EOF

### After Wakeup
- The writer supplies data and wakes the reader, making it runnable
- Once scheduled, the reader resumes and checks the condition again

## Different Events in One Process

### Faults on Valid Addresses
- `brk` and `mmap` change regions before their physical mappings necessarily exist
- Repair a permitted mapping and retry, or signal an invalid access

### Creation, Replacement, and Reaping
- `fork` creates a task and `exec` replaces its program image
- A child leaves exit status for its parent to collect with `wait`

### Interleavings on Multiple Processors
- **Local interrupt masking** leaves other processors able to enter shared paths
- Cache coherence alone cannot make a multistep queue update atomic

## Coordination Between Processes

### Data and Notification
- Message queues retain payloads while signals announce asynchronous events
- Shared memory exposes common data and semaphores coordinate access

### Interleaving Socket Calls
- The server calls `bind` and `listen` before the client initiates `connect`
- `accept` returns a session descriptor while the listener remains available
