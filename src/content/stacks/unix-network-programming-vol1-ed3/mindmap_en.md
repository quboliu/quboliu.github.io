# **UNIX Network Programming, Volume 1: The Sockets Networking API (3rd Ed.)**

## Endpoints and Transport Semantics

### From Names to Connections
- `getaddrinfo` turns host and service names into candidate addresses
- Match each `IPv4` or `IPv6` address family and try candidates in turn
- `accept` returns a connected descriptor and leaves the original socket listening

### Recognizing Records
- One `TCP` read can span several writes, requiring lengths or delimiters
- `UDP` preserves datagrams while applications handle loss and duplication
- `SCTP` supports multiple independently ordered streams within one association

## Where Did the Last Echo Go?

### Closing Each Direction
- The final reply may still be traveling when standard input ends
- A **half-close** with `shutdown(fd, SHUT_WR)` keeps the read side open
- A stream read returns zero after orderly shutdown and draining queued data

### Connection Lifetime after Fork
- After `fork`, parent and child each hold a connected descriptor
- A lingering parent reference can delay `FIN` beyond child exit
- On `SIGCHLD`, reap exited children in a loop

## Readiness and Transfer Progress

### Waiting on Multiple Sources
- `select` or `poll` monitors standard input alongside the socket
- **Readability** can indicate end of stream, so inspect the read result

### Nonblocking Connect and Short Writes
- Wait for completion after `connect` reports `EINPROGRESS`
- Read `SO_ERROR` because readiness can also signal failure
- Preserve the unsent suffix and advance receive and send offsets independently

## Multiple Peers and Workers

### Matching Datagram Replies
- Check source addresses and sequence numbers to reject stale or duplicate echoes
- One broadcast can elicit multiple replies, requiring a collection deadline

### Local Coordination and Handoff
- `sendmsg` can carry ancillary information alongside ordinary data
- A `UNIX` domain socket can pass an accepted connection to another process

### Concurrency Costs under Equal Load
- **Preforking** saves per-connection startup while requiring coordination among listeners
- Thread pools reuse workers, so include shared-state contention in measurements
