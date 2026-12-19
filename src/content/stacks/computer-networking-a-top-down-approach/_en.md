---
title: "Computer Networking"
subtitle: "A Top-Down Approach"
oneLiner: "A web request exposes what applications need from transport and how loss, queues, and forwarding shape the wait users experience."
prerequisites: "Basic programming, elementary probability, and familiarity with units of transmission rate."
readingApproach: "Draw the Chapter 2 request timeline, add a loss after Chapter 3, and compare it with the account at the end of Chapter 6."
sourceDigest: "e2bb701e4633269c586a4f4411ce45e629556fff8abec8c81e06750f2a9ff1c8"
---

## Book Abstract

A laptop joins a campus network and opens a web page. Before the browser sends its first request, how does the machine learn its address, find a name server, and locate the next hop off campus? Kurose and Ross put the reader in the position of an application developer choosing a transport service. Each step down the stack raises a question about how the network can provide that service.

The eighth edition devotes separate chapters to the two planes of the network layer. The data plane looks up an arriving packet, queues it, and sends it out. The control plane determines table entries as topology changes and providers apply routing policies. At the end of the link layer chapter the reader can reconstruct the original page request from address configuration, name resolution, connection establishment, and Ethernet frames.

Delay calculations estimate how long a transfer might take. State machines predict what each peer will do after a loss. Wireshark exercises then reveal which of those events a single host can observe directly and which depend on information elsewhere in the network.

## Mental Models

- **Start with application needs**: Compare the tolerance of file transfers and live calls for loss and delay before choosing a transport.
- **Account for each hop**: Separate processing, queuing, transmission, and propagation to predict what a faster link would change.
- **Draw both state machines**: Lose a packet and then an acknowledgment in separate trials. Could the receiver deliver a duplicate?

## Core Theses

- **Distance and rate act separately**: Link rate determines serialization time. Distance and propagation speed determine how long a signal travels.
- **Reliable delivery requires duplicate detection**: A lost acknowledgment can trigger retransmission of delivered data. Sequence numbers let the receiver recognize it.
- **Two windows protect different resources**: The receive window reflects endpoint capacity. The congestion window limits load on the path. Both bound outstanding data.
- **Interdomain routing reflects policy**: An autonomous system selects routes to accept and advertise. A short path may remain invisible to a neighbor.

## Chapter Guide

1. **Chapter 1 — Computer Networks and the Internet**: Move from edge hosts into the packet-switched core to quantify delay, loss, and throughput and introduce layered services.
2. **Chapter 2 — Application Layer**: Compare web, mail, DNS, peer distribution, and video systems, then implement application exchanges with sockets.
3. **Chapter 3 — Transport Layer**: Build reliable transfer over an unreliable channel, compare UDP and TCP demultiplexing, and examine TCP congestion control.
4. **Chapter 4 — The Network Layer: Data Plane**: Trace a packet through ports, switching fabric, and queues. Compare IP prefix lookup with generalized forwarding.
5. **Chapter 5 — The Network Layer: Control Plane**: Connect link-state and distance-vector algorithms to the wider study of OSPF, BGP, SDN controllers, and network management.
6. **Chapter 6 — The Link Layer and LANs**: Examine error detection, shared access, and Ethernet switching before reconstructing a web request across layers.
7. **Chapter 7 — Wireless and Mobile Networks**: Compare Wi-Fi and cellular systems to separate radio errors from the handovers required by mobility.
8. **Chapter 8 — Security in Computer Networks**: Map authentication and integrity requirements to the protections offered by email systems, TLS, IPsec, and wireless networks.
