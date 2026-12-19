# **TCP/IP Illustrated, Volume 1: The Protocols (2nd Ed.)**

## Addresses Across Subnets

### Host Configuration and Resolution
- `DHCP` leases network configuration and `IPv6` also supports stateless address autoconfiguration
- Address prefixes define networks and route aggregation reduces forwarding entries
- A `DNS` resolver can reuse cached answers until their lifetimes expire

### Next Hop and Final Destination
- For remote `IPv4` delivery, select a gateway and resolve its Ethernet address with `ARP`
- Each hop replaces the **link frame** while the destination `IP` usually identifies the remote host
- `NAT` can change addresses or ports, making the observation point essential

### One-to-Many Delivery
- Broadcast has local scope and multicast delivery depends on group membership
- `IGMP` reports `IPv4` group membership and `MLD` reports `IPv6` membership

## What Datagram Delivery Requires

### Ports and Fragments
- `UDP` ports demultiplex datagrams and the checksum can detect corruption
- Packets exceeding a link’s `MTU` require fragmentation where permitted or a smaller size
- One missing fragment prevents reassembly and incomplete data expires on timeout

### Evidence from Control Messages
- `ICMP` errors quote original packet details to identify failed transmissions
- An `ICMPv6` Packet Too Big message helps the sender reduce packet size

## Reading `TCP` on a Byte Axis

### Opening and Closing a Connection
- `SYN` exchanges establish initial sequence numbers for each direction
- `FIN` ends one direction of data flow and `RST` can reset the connection
- `TIME_WAIT` allows final acknowledgment retries and old segments to expire

### Explaining Repeated Bytes
- With all earlier bytes present, receiving `[100,200)` can advance the cumulative acknowledgment to `200`
- Duplicate acknowledgments can trigger fast retransmit, while round-trip samples tune the `RTO`
- **Retransmission** may reflect a delayed acknowledgment, so check the receiver’s trace for original delivery

## Why a Sender Falls Silent

### Two Window Limits
- `rwnd` reflects receiver capacity and `cwnd` reflects the sender’s estimate of network capacity
- `min(rwnd, cwnd)` limits outstanding data and a slow reader can close the receive window
- **Slow start** and congestion avoidance govern growth, while queues increase round-trip time

### What Triggers Probes
- Zero-window probes solicit space updates and keepalives test idle connections
- A peer stack may answer keepalives while its application stalls

## What a Packet Trace Can Establish

### Observation Points and Implementation Choices
- Compare endpoint traces to distinguish packet loss from gaps in a single capture
- Record host versions and round-trip times before comparing acknowledgment policies

### Protection at Different Layers
- `EAP` supports access authentication, `IPsec` protects IP traffic and `TLS` protects sessions
- `DNSSEC` authenticates DNS data and `DKIM` verifies signed portions of email
