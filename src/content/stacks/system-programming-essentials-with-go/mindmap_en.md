# **System Programming Essentials with Go**

## Where a Log Line Can Stall

### Pipes Between Processes
- Anonymous pipes use shared descriptors, while processes can open a named pipe by name
- When readers stop, blocking writes stall once the kernel buffer fills
- The reader sees `EOF` after all writers close and buffered bytes drain

### Channels Between Goroutines
- An unbuffered `channel` synchronizes handoff, while processing completion requires a separate acknowledgment
- Buffered channels absorb bursts but eventually fill under sustained overload
- **Backpressure** can propagate from a worker to the process writing the pipe

## System Interfaces and Resource Lifetimes

### From Filenames to System Calls
- Compare `os` and `x/sys` to locate platform differences and system errors
- Decide whether to follow symlinks during traversal and report permission errors separately
- Release operating system resources when file watchers and child processes finish

### Sockets and Application Protocols
- Local chat accepts connections over `Unix` domain sockets and handles disconnects
- `HTTP` can run over a local socket, separating protocol choice from transport
- Raw `TCP` requires clients and servers to agree on message framing

## Where Runtime Costs Arise

### Allocation and Collection
- **Escape analysis** explains which values need to outlive their stack frames
- A tight `GOMEMLIMIT` soft target can increase CPU time spent on garbage collection
- Track retained memory when comparing object reuse with fresh allocation

### Two Profiles of One Path
- Run `go test -bench` on fixed input and record time per operation
- A `CPU` profile finds execution hotspots and an allocation profile finds paths creating many objects
- Rerun the same path after each change to control for input variation

## Putting It Together in a Distributed Cache

### Service Contracts and Releases
- Compare `TCP` and `HTTP` client overhead when reading the same key
- Pin the program under test with module versions, continuous integration and release records

### Investigating a Slow Read
- Use **metrics** to establish the scope and timing of slow reads
- Use `OpenTelemetry` traces to locate the slow step, then inspect matching logs
