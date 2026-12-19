---
title: "TCP/IP Illustrated, Volume 1"
subtitle: "The Protocols"
oneLiner: "Packet traces reveal how hosts and routers cooperate to deliver data through changes in addresses, sequence numbers, and timing."
prerequisites: "Familiarity with binary and hexadecimal notation and the roles of clients and servers."
readingApproach: "Map the addresses on a trip across subnets, then annotate a trace with byte ranges as you read about retransmission."
sourceDigest: "153d4dc95a6556d9823500d728eb6a1c3134abcb116a99c89d8825f4eb31b68c"
---

## Book Abstract

The same range of TCP bytes appears twice in a packet trace. Where did the first transmission disappear? Could the data have arrived while its acknowledgment failed to return in time? Fall and Stevens arrange packets in time order. Sequence numbers, acknowledgment numbers, advertised windows, and elapsed time reveal what each endpoint could know and what remains uncertain from a single observation point.

The second edition explains how a host obtains an address, finds a next hop, and places data in a frame. Forwarding, error reporting, fragmentation, and name resolution prepare the ground for TCP. Separate chapters cover connection management, retransmission timers, window management, congestion control, and keepalives. A pause in transmission can reflect a receiver running out of space or a sender waiting to recover from loss.

Protocol diagrams give each field a meaning. Captured exchanges show how implementations choose timing and acknowledgment policies in practice. Reproducing an experiment requires recording system versions and capture locations to distinguish protocol requirements from decisions made by a particular host under the conditions of the original trace, including the traffic and delays along the path.

## Mental Models

- **Fix the observation point**: Locate the capture at the sender, receiver, or an intermediate link before interpreting an absent packet.
- **Plot byte ranges**: Place segments on a common axis and mark overlaps, gaps, and advances in cumulative acknowledgment.
- **Measure silence**: Time the interval from the last acknowledgment to the next send and compare the triggers for retransmission, window probes, and keepalives.

## Core Theses

- **The next hop and destination play distinct roles**: For remote delivery a host typically resolves the gateway’s link address while the IP destination identifies the remote host.
- **Fragmentation couples delivery to every piece**: A missing fragment prevents reassembly. The receiver eventually discards the incomplete datagram when its timer expires.
- **Retransmission cannot establish original loss**: A delayed or missing acknowledgment can also cause a timeout. Establishing arrival requires evidence from the receiving side.
- **Either window can bind**: The receiver advertises acceptable data space. The sender estimates network capacity through its congestion window. Either can limit transmission.
- **Keepalive evidence has limits**: A peer stack can answer probes while its application stalls. Application progress needs separate observation.

## Chapter Guide

1. **Chapter 1 — Introduction**: Use layering, encapsulation, and demultiplexing to compare host and router views of the same data.
2. **Chapter 2 — The Internet Address Architecture**: Connect IPv4 and IPv6 addresses, prefixes, and scope to subnetting and route aggregation.
3. **Chapter 3 — Link Layer**: Compare frame formats and maximum transmission units on Ethernet and other links carrying IP datagrams.
4. **Chapter 4 — ARP: Address Resolution Protocol**: Trace requests, replies, and cache updates that map an IPv4 next hop to a hardware address.
5. **Chapter 5 — The Internet Protocol (IP)**: Compare both IP header formats and follow forwarding decisions that determine where a datagram goes.
6. **Chapter 6 — System Configuration: DHCP and Autoconfiguration**: Follow host startup and compare leased network configuration with IPv6 autoconfiguration.
7. **Chapter 7 — Firewalls and Network Address Translation (NAT)**: Examine how filtering rules and address and port mappings shape traffic on each side.
8. **Chapter 8 — ICMPv4 and ICMPv6: Internet Control Message Protocol**: Interpret errors and echoes for evidence of reachability, forwarding failures, and path MTU limits.
9. **Chapter 9 — Broadcasting and Local Multicasting (IGMP and MLD)**: Distinguish broadcast scope from multicast membership and compare IGMP and MLD reports.
10. **Chapter 10 — User Datagram Protocol (UDP) and IP Fragmentation**: Read UDP ports and checksums and follow fragmentation and reassembly of large datagrams.
11. **Chapter 11 — Name Resolution and the Domain Name System (DNS)**: Follow queries and replies among resolvers, authoritative servers, and caches.
12. **Chapter 12 — TCP: The Transmission Control Protocol (Preliminaries)**: Learn to read a connection trace through header fields, byte numbering, and acknowledgments.
13. **Chapter 13 — TCP Connection Management**: Map handshakes, closes, and resets to state transitions and examine why TIME_WAIT persists.
14. **Chapter 14 — TCP Timeout and Retransmission**: Relate round-trip samples to retransmission timing and compare timeout recovery with duplicate acknowledgment signals.
15. **Chapter 15 — TCP Data Flow and Window Management**: Track window advertisements and updates to explain pauses and probes when a receiver drains slowly.
16. **Chapter 16 — TCP Congestion Control**: Compare slow start, congestion avoidance, and recovery algorithms and examine delay from excessive buffering.
17. **Chapter 17 — TCP Keepalive**: Read probe traces on idle connections to see how hosts detect an unresponsive peer.
18. **Chapter 18 — Security: EAP, IPsec, TLS, DNSSEC, and DKIM**: Compare authentication and integrity protections for network access, IP traffic, transport, DNS records, and email.
