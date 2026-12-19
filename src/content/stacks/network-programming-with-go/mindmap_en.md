# **Network Programming with Go**

## Locating Peers and Bounding Waits

### Service Addresses and Routes
- `DNS` resolves names, routing selects a next hop, and ports identify services
- Local processes can use filesystem permissions to control access to `Unix` domain sockets

### Who Ends a Blocked Operation?
- `DialContext` bounds connection setup and established connections need separate I/O deadlines
- `SetDeadline` sets an absolute time that also affects subsequent operations
- An **idle timeout** requires renewing the deadline after each sign of progress

## The Boundary of a Complete Message

### Receiving Bytes Alongside an Error
- Process `buf[:n]` before deciding whether `err` should end the loop
- Test short reads and final bytes arriving with `EOF` to catch lost data

### Framing a Byte Stream
- `TCP` preserves byte order while a single write may span several reads
- Use `io.ReadFull` for fixed sizes or prefix a variable payload with its length
- If both peers await closure, even a complete payload can leave them blocked

### Testing Codecs Through Interfaces
- Build codecs around `io.Reader` and `io.Writer` interfaces
- Verify round trips in memory and split input to simulate network reads

## Reconstructing Files over Datagrams

### From Echo to Download
- `UDP` preserves message boundaries and leaves loss and duplication to applications
- A `TFTP` read request starts a sequence of numbered data blocks

### Acknowledgment, Retry, and Termination
- Match `ACK` by block number and avoid duplicate writes after retransmission
- A **short block** signals completion, so exact multiples require a final empty block

## From Handling Requests to Diagnosing Services

### Client and Server Responsibilities
- Reading and closing the `HTTP` response body promotes connection reuse
- Test routes and middleware with `httptest` and bound time spent on slow clients

### Proxying and Structured Calls
- `Caddy` proxies requests to backends and can manage `HTTPS` automatically
- `Protobuf` defines messages and `gRPC` can authenticate both peers over `TLS`

### From Distribution to a Single Request
- Counters track request totals and gauges report current concurrency
- A **latency histogram** shows the slow fraction and structured logs reconstruct individual requests
- Compare three cloud function entry points to isolate platform adapters from handler logic
