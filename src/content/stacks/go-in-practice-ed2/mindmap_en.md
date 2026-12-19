# **Go in Practice (2nd Ed.)**

## Configuration and Type Boundaries

### From Flags to Runtime Settings
- Command-line flags override server configuration defaults
- Validate the listening address and timeout limits at startup
- Set `http.Client.Timeout` to cover the entire request, including reading the response body

### Behavior and Data Types
- Structs hold settings and **interfaces** describe the behavior callers require
- Type parameters let different data types share an algorithm

### When Field Checks Happen
- Direct field access lets the compiler catch misspelled names
- `reflect` inspects fields and struct tags at runtime
- `go generate` can produce code for subsequent compiler checks

## Waiting and Failure During Writes

### Backpressure from Network Logging
- Files and sockets implement `io.Writer` with different blocking costs
- A **synchronous write** makes the request goroutine wait for a slow receiver
- Concurrent logging needs a policy for a full channel

### Partial Template Output
- Parse a template once and execute it with different data
- Rendering directly to `ResponseWriter` can send a partial page before failure
- Stage output in `bytes.Buffer` and send it after successful execution

## Uploads and Resource Budgets

### Two Ways to Read a Form
- `ParseMultipartForm` can spill file data beyond its memory budget to disk
- `MultipartReader` exposes successive parts for incremental storage

### The Cost of Concurrent Uploads
- Chunked copies bound buffer use, while total upload size needs a separate limit
- Validate file types separately and measure peak temporary storage under concurrency

## Contracts Across Service Boundaries

### From Local Errors to Remote Responses
- Wrap an `error` with operation context and preserve its cause
- Check `Client.Do` errors separately from responses carrying an `HTTP 500` status
- Return status codes and error bodies that guide the caller’s next action

### Version Negotiation and Service Operation
- Routers match path versions while headers negotiate media type versions
- Compare `REST` data mapping with explicit `gRPC` service definitions
- Monitor local service and downstream availability separately in containers
