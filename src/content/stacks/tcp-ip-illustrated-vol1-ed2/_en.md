---
title: "TCP/IP Illustrated, Volume 1"
subtitle: "The Protocols"
oneLiner: "Packet traces reveal how hosts and routers cooperate to deliver data through changes in addresses, sequence numbers, and timing."
prerequisites: "Familiarity with binary and hexadecimal notation and the roles of clients and servers."
readingApproach: "Map the addresses on a trip across subnets, then annotate a trace with byte ranges as you read about retransmission."
sourceDigest: "d5ed0e60f336b0d4f379f358956dc5ba96025c3621b2bf3c7f6840c6bb46870c"
---

## Extended Abstract

A host sends data to a distant server. Why does the destination address in the local Ethernet frame belong to a nearby router? Reading the two destinations in a single capture requires knowing who takes responsibility for each part of the journey. The second edition looks at frames on the wire to identify the work each protocol performs.

Once a host has an address and a prefix, it consults a routing table to choose a next hop and resolves the neighbor’s link address. If a link along the way cannot accommodate the datagram, an error message can help the sender adjust packet size. At the transport layer the unit of interest shifts from a packet to a sequence of bytes. The sender must determine which bytes have arrived and estimate how much more traffic both the receiver and the network can handle.

The book pairs header diagrams with output from packet analysis tools. When several acknowledgments carry the same number, mark the byte the receiver still expects on a timeline. Then examine the selective acknowledgment blocks in subsequent packets. Even while the cumulative acknowledgment stands still, the sender may know which later ranges have arrived.

## Key Pillars

- **Next hop** selection depends on the route matching the destination. Forwarding through a router can replace both hardware addresses in the link layer header.
- **Path MTU** reflects the tightest constraint along the route. The local interface limit alone cannot tell a sender how large a packet will fit throughout the journey.
- **Round-trip estimates** track both typical delay and variation among samples. Both influence the retransmission timer.
- **Window limits** come from receiver advertisements and congestion control. Check each separately when investigating throughput.

## Distinctive Value & Scope

Traces bring scattered rules from protocol specifications together in a single exchange. They are especially useful for comparing how two versions of a protocol handle similar problems. A capture reveals only traffic visible at its observation point. Explaining a particular retransmission decision may also require kernel source and host state.
