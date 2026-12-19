# **Computer Networking: A Top-Down Approach (8th Ed.)**

## Choosing Services for Applications

### Costs of Loss and Delay
- File transfers need every byte while real-time calls are more sensitive to delay
- Sockets connect process reads and writes to transport services

### Where Content Comes From
- `DNS` resolves names hierarchically and caches shorten later lookups
- Persistent `HTTP` connections spread setup costs across multiple objects
- A `CDN` places video nearby while peer distribution pools participant upload capacity

## End-to-End Delivery over Unreliable Channels

### Demultiplexing and Reliability
- `TCP` distinguishes concurrent connections by both endpoint addresses and ports
- `UDP` preserves datagram boundaries and leaves loss recovery to applications
- **Sequence numbers** identify duplicate data retransmitted after a lost acknowledgment

### Two Limits on Flight Size
- `rwnd` reflects receive capacity and `cwnd` limits load on the path
- Outstanding data is bounded by `min(rwnd, cwnd)`
- Slow start probes capacity quickly before congestion avoidance slows growth

## Per-Hop Costs and End-to-End Performance

### Transmission and Propagation
- **Transmission delay** `L/R` increases with packet length and decreases with link rate
- **Propagation delay** `d/s` depends on distance and signal speed

### Queues and Bottlenecks
- Packets queue at busy outputs and may drop when buffers fill
- The lowest available rate along a path limits sustained throughput

## Building and Using Forwarding Tables

### Data Plane
- **Longest-prefix matching** selects an output for a destination `IP` address
- Generalized forwarding matches multiple header fields before applying actions

### Control Plane
- `OSPF` floods link states so routers can run `Dijkstra` locally
- Distance vectors refine path costs through repeated neighbor advertisements
- `BGP` selects and advertises paths under autonomous system policy

## Reconstructing a Campus Web Request

### From Address Configuration to Hop-by-Hop Delivery
- `DHCP` supplies an address, default gateway and name server information
- `ARP` resolves the next hop’s `IPv4` address to a link address
- Switches learn ports from source addresses and forward frames by destination

### From Browser to Origin
- After name resolution, a three-way `TCP` handshake establishes the connection for subsequent requests
- Separate page delays by timing `DNS`, connection setup and first-byte arrival

### Wireless Access and Protection Boundaries
- Radio errors reflect link conditions while mobility can require a new access point
- `Wi-Fi` link protection and `TLS` session protection cover different portions of the path
