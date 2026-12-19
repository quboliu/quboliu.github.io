---
title: "TCP/IP Illustrated, Volume 2"
subtitle: "The Implementation"
oneLiner: "Follow a chain of buffers through BSD to see how sockets, protocol control blocks, and network interfaces exchange data."
prerequisites: "Ability to follow C pointers, structures, function pointers, and linked lists, plus familiarity with TCP states."
readingApproach: "Trace a UDP datagram using the structure index, then mark the data TCP must retain on its output path."
sourceDigest: "9ded7f1748e5f243e8bf593dcd4949308af4bac03d5c70935d16de7ec9709102"
---

## Book Abstract

An application hands bytes to a socket. Once the interface has sent the packet, which buffers can the kernel release? UDP can pass a whole datagram down the stack and forget it. TCP needs access to outstanding bytes until the peer acknowledges them. Both protocols use the same buffer machinery, yet their delivery obligations give the bytes different lifetimes.

Wright and Stevens work through Berkeley’s Net/3 source a function at a time. They follow chains of memory buffers into interface queues, then examine how IP picks routes, fragments packets, and reports errors. The socket chapters turn the question around. What puts a process to sleep when it runs out of space or data, and how does a protocol find the socket whose owner should wake up?

The threads come together in the two chapters on TCP input. A single acknowledgment can retire bytes, change the retransmission timer, and let a blocked writer proceed. The structure and function indexes let readers retrace each effect through the pointers in the code. The fields and scheduling conventions belong to this particular Berkeley kernel.

## Mental Models

- **Buffer ownership**: Mark who takes a packet, who keeps a copy, and who frees it on each error return.
- **Trace both directions**: Follow system calls down to protocol entry points and received packets up to processes. The paths meet at socket buffers.
- **Read by event**: Compare changes to one connection’s control block after a user request, an arriving segment, and a timer expiration.

## Core Theses

- **Chains simplify encapsulation**: A protocol can prepend a header buffer or use spare room before the data without moving the payload.
- **Endpoint specificity matters**: Local addresses and remote endpoints distinguish sockets sharing a port. Wildcards broaden the set of possible matches.
- **Sending and acknowledgment advance separately**: The send sequence can advance while bytes remain buffered until a new acknowledgment covers them.
- **Timers restore progress**: A lost window update can leave both sides waiting. The persist timer prompts a probe that elicits fresh window information.

## Chapter Guide

1. **Chapter 1 — Introduction**: Places the source in Berkeley’s release history and introduces the programming interfaces and listing conventions.
2. **Chapter 2 — Mbufs: Memory Buffers**: Traces allocation and release through mbufs, external storage, and chains.
3. **Chapter 3 — Interface Layer**: Examines how interface records and output queues give devices a common representation.
4. **Chapter 4 — Interfaces: Ethernet**: Locates the handoff between driver and protocol during framing and input dispatch.
5. **Chapter 5 — Interfaces: SLIP and Loopback**: Contrasts delimiting packets on a serial line with returning them directly to a local input queue.
6. **Chapter 6 — IP Addressing**: Relates interface addresses, subnet masks, and broadcast addresses to local delivery decisions.
7. **Chapter 7 — Domains and Protocols**: Uses the protocol switch to locate initialization, input, and user request handlers.
8. **Chapter 8 — IP: Internet Protocol**: Follows header validation, local delivery, forwarding, and output route selection.
9. **Chapter 9 — IP Option Processing**: Shows how record route, source routing, and timestamps affect the header.
10. **Chapter 10 — IP Fragmentation and Reassembly**: Splits datagrams to fit the outgoing link and uses offsets and timeouts to manage reassembly.
11. **Chapter 11 — ICMP: Internet Control Message Protocol**: Traces error generation and the use of the quoted header to notify the right protocol.
12. **Chapter 12 — IP Multicasting**: Examines group membership, outgoing interface selection, and local loopback.
13. **Chapter 13 — IGMP: Internet Group Management Protocol**: Connects membership queries to delayed reports and host timers.
14. **Chapter 14 — IP Multicast Routing**: Follows multicast fan-out through virtual interfaces and tunnels.
15. **Chapter 15 — Socket Layer**: Explains socket creation, connection queues, and acceptance.
16. **Chapter 16 — Socket I/O**: Follows buffer space checks, sleeps, and wakeups during reads and writes.
17. **Chapter 17 — Socket Options**: Separates options handled by the socket layer from those delegated to protocols.
18. **Chapter 18 — Radix Tree Routing Tables**: Shows how address bits and masks guide prefix matching in the tree.
19. **Chapter 19 — Routing Requests and Routing Messages**: Traces route insertion, deletion, references, and message representation.
20. **Chapter 20 — Routing Sockets**: Shows how processes request route changes and receive notifications.
21. **Chapter 21 — ARP: Address Resolution Protocol**: Follows a held datagram until the next hop’s link address becomes available.
22. **Chapter 22 — Protocol Control Blocks**: Links endpoints to sockets through binding, connection, and lookup.
23. **Chapter 23 — UDP: User Datagram Protocol**: Follows checksum validation to the receive queue and examines encapsulation on output.
24. **Chapter 24 — TCP: Transmission Control Protocol**: Maps connection states, sequence space, and windows onto the TCP control block.
25. **Chapter 25 — TCP Timers**: Compares expiration handling for retransmission, persistence, keepalive, and connection teardown.
26. **Chapter 26 — TCP Output**: Derives when to send and how much data fits from available windows and queued bytes.
27. **Chapter 27 — TCP Functions**: Examines helper routines for aborting connections, closing them, and constructing responses.
28. **Chapter 28 — TCP Input**: Moves from control block lookup and header prediction to state-specific segment checks.
29. **Chapter 29 — TCP Input**: Continues with acknowledgments, window updates, urgent pointers, data, and FIN before deciding whether to respond.
30. **Chapter 30 — TCP User Requests**: Maps connect, send, and close requests to state transitions and output calls.
31. **Chapter 31 — BPF: BSD Packet Filter**: Explains how the kernel selects interface traffic and buffers matching records.
32. **Chapter 32 — Raw IP**: Examines raw socket input matching and responsibility for headers on output.
