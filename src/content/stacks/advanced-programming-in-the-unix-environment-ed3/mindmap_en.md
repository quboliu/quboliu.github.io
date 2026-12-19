# **Advanced Programming in the UNIX Environment (3rd Ed.)**

## Where File State Lives

### Names, Attributes and Lifetime
- A **hard link** adds another directory entry for the same `inode`
- Open descriptors can outlive the last name removed by `unlink`

### Descriptors and Open File Descriptions
- Descriptors from `dup` share an offset that either can move with `lseek`
- Separate `open` calls on the same file maintain independent offsets
- `O_APPEND` atomically positions each write at the end of the file

### User-Space Buffering
- A newline flushes line-buffered terminal output while redirected output often uses full buffering
- `fflush` drains library buffers to the kernel and `fsync` requests durable storage

### Transfer Progress and Readiness
- After a **short write**, resume at the first unwritten byte
- `poll` reports readiness while the actual call tells how many bytes moved

## Inheritance Across Process Boundaries

### Creation, Replacement and Reaping
- `fork` copies pending output that both parent and child may flush on `exit`
- A successful `exec` replaces the program and closes descriptors marked `FD_CLOEXEC`
- `_exit` skips stream flushing and the parent collects status with `waitpid`

### Process Environment and System Limits
- A program receives arguments and environment entries and queries resource limits with `getrlimit`
- Use `sysconf` for system limits and `pathconf` for path-specific limits

### Sessions and Job Control
- The controlling terminal sends keyboard interrupts to the foreground process group
- A daemon can use `setsid` to leave its controlling terminal behind

### The Terminal Interface
- Canonical mode delivers lines while `VMIN` and `VTIME` govern noncanonical reads
- A pseudoterminal master can record output from programs on the slave side

## Asynchronous Notifications and Synchronization

### Checking and Waiting for Signals
- Block the target signal before testing the flag its handler updates
- `sigsuspend` atomically replaces the signal mask and waits

### Sharing an Address Space
- Recheck the predicate under the mutex after a **condition variable** wakes a thread
- Thread-specific data lets one key identify a different value per thread

## Data and Capabilities Between Processes

### Pipes and Shared Memory
- A drained pipe reaches `EOF` only after every writer closes
- Shared memory avoids copying messages but still requires coordinated access

### Sockets and Service Boundaries
- Stream sockets carry bytes while datagram sockets preserve message boundaries
- A `UNIX` domain socket can pass an open descriptor to a client

### Concurrent Updates in Applications
- Record locks coordinate changes to database indexes and data files
- A spool queue separates job submission from waiting for printer replies
