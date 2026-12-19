# **HTTP/2 in Action**

## Reading the Gaps in a Waterfall

### Discovery of Critical Resources
- Trace a render-critical stylesheet back to the document or script that revealed it
- Mark discovery, dispatch, first byte, and actual use separately

### Concurrency Limits Under HTTP/1.1
- Small `HTTP/1.1` requests may queue for a free connection
- Bundling reduces request counts and domain sharding historically opened more parallel connections

### Verifying Negotiation
- Peers can negotiate `h2` through `ALPN` during the `TLS` handshake
- Check protocols independently between browser and proxy and between proxy and origin

## Many Streams on One Connection

### Reassembling Responses from Frames
- **Stream IDs** associate interleaved `HEADERS` and `DATA` frames with requests
- **Multiplexing** lets a stylesheet finish first by interleaving its frames with a large image

### Flow Control and Scheduling
- Both stream and connection windows must allow a data transfer
- `WINDOW_UPDATE` restores credit and priorities inform scheduling among ready streams
- Compare frame timings to distinguish exhausted windows from bandwidth scheduling

### Head-of-Line Blocking in Transport
- `TCP` delivers one ordered byte sequence across the connection
- Missing image bytes can hold up subsequent stylesheet frames

## State Reused Across Requests

### Header Compression
- `HPACK` indexes common fields in a static table
- A **dynamic table** retains indexed fields for one direction of a connection
- Body compression is separate, so measure savings on repeated headers independently

### Reconsidering Domain Sharding
- Extra connections require their own handshakes, warm-up, and compression state
- Hold page and cache conditions fixed to compare critical resource completion times

## Costs of Fetching Ahead

### Server Push and Preload
- In the book’s experiments `PUSH_PROMISE` announces a resource the server intends to send
- `preload` signals a resource early and lets the browser consult its cache

### First and Repeat Visits
- Compare first render with a **cold cache** and duplicate transfers with a **warm cache**
- Retest target browsers and count how many early transfers the page actually uses
