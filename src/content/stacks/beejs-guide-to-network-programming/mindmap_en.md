# **Beej's Guide to Network Programming**

## Turning Names into Endpoints

### Address Candidates
- `getaddrinfo` resolves a host and service into a list of candidates
- `AF_UNSPEC` allows both `IPv4` and `IPv6` address candidates
- Take family, type, protocol and address length from the same record

### Text and Network Byte Order
- `inet_pton` parses a textual address and `inet_ntop` formats it for display
- `htons` converts a port number to network byte order

## Choosing Transport Semantics

### Two Ends of a Stream
- The server uses `bind` for its local address and `listen` for incoming connections
- The client tries `connect` on each candidate and closes failed sockets
- `accept` returns a **connected descriptor** while the listener remains available

### Datagram Boundaries
- `sendto` selects a destination per datagram and `recvfrom` reports the source
- `UDP` preserves message boundaries without guaranteeing delivery or ordering

## Recovering Messages from a Byte Stream

### Portable Wire Format
- Agree on nickname length, field order and character encoding
- Serialize fields individually to avoid platform-dependent `C` struct padding

### Length-Prefixed Framing
- One `TCP` read can yield a partial frame or several complete ones
- Read the full **length prefix** before collecting the indicated payload bytes
- Deliver complete frames and retain surplus bytes for the next one

### Partial Sends and Progress
- `send` can accept fewer bytes than the application requested
- Advance the **send offset** by the actual count to avoid duplicating bytes

## An Event Loop for Group Chat

### Readiness and Disconnects
- `poll` or `select` identifies ready listeners and connected peers
- A zero return from a positive-length stream `recv` signals end of input
- On `EAGAIN` from a nonblocking read, return to the event loop and await readiness

### Per-Client State
- Keep a separate partial frame and unsent suffix for each connection
- Skip the listener during broadcast and remove disconnected peers from the watch set
