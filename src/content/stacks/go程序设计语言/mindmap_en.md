# **The Go Programming Language**

## Names, Values, and Shared Storage

### Scope and Lifetime
- **Scope** determines where code can refer to a name
- A captured variable can outlive the call that created it

### Strings and Characters
- `len` counts string bytes and indexing retrieves one byte
- `range` decodes code points and reports their starting byte offsets

### Assignment and Arguments
- Array assignment copies elements while slice assignment copies a descriptor
- A shared **backing array** makes element updates visible to the caller

## Composing Programs Through Behavior

### Function Values and Recursion
- Recursion walks a page tree and a visitor decides how to handle each node
- `defer` schedules cleanup for when the current function exits

### Methods and Implicit Interfaces
- Pointer receivers can change the original value and embedding can promote methods
- A matching **method set** satisfies an interface without an explicit declaration

### Deriving Interfaces from Call Sites
- `sort.Interface` asks for length, comparison, and swapping
- `http.Handler` gives the server one way to invoke diverse handlers

## From a Fixed Fetch List to a Crawler

### Detecting Completion
- With a fixed URL list the main goroutine counts incoming results
- A crawler discovers new links and tracks both pending and in-flight work

### Bounding Work and Propagating Cancellation
- Centralize the visited set and bound active requests with a buffered channel
- Senders use `select` to observe cancellation when consumers leave early

### Per-Key Waiting in a Concurrent Cache
- Publish a **pending entry** under lock and release the lock before slow computation
- Calls for the same key wait together while other keys proceed independently

## What the Tools Can Verify

### Packages and Behavior Tests
- Imports establish dependencies and `go test` groups tests by package
- Executable examples check output, benchmarks measure cost, and profiles locate it

### Limits of Static Types
- Check `CanSet` before decoding into a reflected value
- `unsafe` operations depend on layout and alignment, and `cgo` connects Go to C
