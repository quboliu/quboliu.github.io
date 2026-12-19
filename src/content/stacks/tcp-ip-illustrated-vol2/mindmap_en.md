# **TCP/IP Illustrated, Volume 2: The Implementation**

## Data Paths in Berkeley `Net/3`

### Buffer Chains and Ownership
- An `mbuf` chain joins packet segments and can reference larger external buffers
- Use available headroom for a header or prepend another buffer
- At each error return, identify who must release the **buffer chain**

### Interface Handoffs
- `ifnet` represents an interface, its output queue and driver entry points
- Ethernet dispatches by frame type and `SLIP` delimits packets on a serial line
- Loopback delivers local traffic directly to an input queue

### Choosing Protocol Entry Points
- Protocol domains and `protosw` map protocol numbers to handlers
- Incoming packets and user requests enter separately and update the same connection

## Finding an Exit for a Datagram

### From Address to Next Hop
- `ip_input` checks headers and destinations to choose local delivery or forwarding
- The **radix tree** matches routing prefixes using address bits and masks
- `ARP` may hold a datagram until it resolves the link address

### Fragmentation and Error Delivery
- `ip_output` considers the outgoing link size and fragmentation permission before splitting packets
- Reassembly queues order fragments by offset and release incomplete datagrams on timeout
- `ICMP` uses the quoted header to direct errors to the affected protocol

### Multicast Across Interfaces
- `IGMP` schedules a delayed membership report after a query
- Multicast routing distributes packets across virtual interfaces and tunnels

## How Sockets Reach Processes

### Binding and Control Block Lookup
- An `inpcb` holds local and remote endpoints and links to its socket
- Addresses and peers distinguish same-port candidates, while wildcard bindings broaden matches
- A listening socket queues connections for `accept` to collect when ready

### Buffer Waits and Wakeups
- A reader may sleep on an empty receive buffer until new data arrives
- A writer short of send space waits until capacity becomes available

### Following One `UDP` Datagram
- `udp_input` checks the checksum, finds the control block and queues the datagram for delivery
- `udp_output` passes the encapsulated datagram down without retaining a copy for retransmission

## How One Acknowledgment Changes `TCP`

### Tracking Sent and Acknowledged Bytes
- The `tcpcb` tracks connection state, sequence numbers, windows and timers
- `tcp_output` sizes segments by window and queued data while retaining unacknowledged bytes
- `snd_nxt` can advance before a new acknowledgment moves `snd_una`

### Consequences of Input Processing
- `tcp_input` locates the control block and applies header prediction to common cases
- A **new acknowledgment** retires bytes, adjusts retransmission timing and can wake a writer
- Data and `FIN` can affect the receive queue, connection state and reply

### How Timers Restore Progress
- Retransmission timers cover outstanding data and persist timers probe for lost window updates
- Keepalive and `2MSL` timers govern idle probes and connection teardown respectively
