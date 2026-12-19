# **HTTP/3 Explained**

## What a Lost Image Packet Delays

### Connection Order and Stream Order
- `HTTP/2` distinguishes responses while `TCP` orders bytes across the entire connection
- **Head-of-line blocking** lets a gap in image bytes delay an otherwise complete stylesheet
- `QUIC` orders bytes per stream so a complete independent stream can proceed

### Who Provides Reliability
- `UDP` carries datagrams while `QUIC` endpoints handle acknowledgments and loss detection
- Stream data still needed can travel again in new packets
- **Independent delivery** still leaves streams sharing bandwidth and congestion control

## Establishing and Moving a Connection

### Counting Handshake Round Trips
- A first connection integrates `TLS 1.3` negotiation into the transport handshake
- Sending `0-RTT` data requires **session resumption** state from an earlier connection
- Sketch initial and resumed handshakes to locate the earliest possible request

### Connection Identity After Address Changes
- A **connection ID** links packets from a new address to an existing connection
- Validate reachability on the new path to continue a transfer across migration

## Mapping Web Semantics onto Streams

### Service Discovery and Requests
- `Alt-Svc` advertises an alternative endpoint while preserving the original URL
- Each request and response share a bidirectional stream, with separate streams for control

### Dependencies in Header Compression
- `HPACK` dynamic table updates depend on ordered header block processing
- `QPACK` sends table instructions separately so request streams can arrive out of order
- A header block referencing an unavailable entry must still wait

## Deploying a New Transport

### Middleboxes and User Space
- Constraints in existing middleboxes motivated the choice of `UDP` encapsulation
- User-space implementations ease iteration while system processing costs still affect throughput
- Filtering or rate limits along the path can interfere even when both endpoints support the protocol

### Drafts and Deferred Ideas
- Consult separate specifications for transport, loss recovery, application mapping, and compression
- The booklet treats multipath and forward error correction as ideas deferred at the time
