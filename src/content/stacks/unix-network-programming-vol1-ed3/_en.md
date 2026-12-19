---
title: "UNIX Network Programming, Volume 1"
subtitle: "The Sockets Networking API"
oneLiner: "Successive revisions of an echo program reveal how shutdown, signals, and concurrency affect socket calls."
prerequisites: "Ability to compile C programs and familiarity with file descriptors, processes, and signals."
readingApproach: "Run both programs, terminate a child process in one experiment and close standard input in another, and record the results of each read and write."
sourceDigest: "f58bfa8464c54d5339c5629aa30d6ed8b154ac211fd13229406b61e486b1ae46"
---

## Book Abstract

An echo client sends its last line and reaches the end of standard input. If it exits immediately, the reply may still be in flight. The client needs to signal that it has finished writing while continuing to read until the server closes its end of the stream. This small example poses a recurring question throughout the book. What can a program infer about a connection from the results of a handful of system calls?

The third edition starts with working clients and servers and changes one condition at a time. A child exits early, several descriptors become ready together, or an operation runs in nonblocking mode. Signals, errors, and partial transfers change the control flow. Moving to UDP and SCTP gives the same family of calls new responsibilities for datagrams, associations, and streams.

Later chapters broaden the inquiry to address conversion, kernel notifications, and concurrent server design. Running comparable workloads under several process and thread arrangements reveals where startup costs and contention enter the picture. The measurements and platform support tables describe the systems on which the authors ran their examples.

## Mental Models

- **Draw two directions**: Mark each peer’s final write, half-close, and end-of-file indication to see who still expects data.
- **Inventory descriptors**: List owners before and after a fork to find the reference keeping a connection open.
- **Change one condition**: Keep the echo protocol fixed while varying transport, exit order, or waiting strategy to isolate an effect.

## Core Theses

- **Streams need framing**: Reads can split or combine writes. Lengths or delimiters let the receiver reconstruct records.
- **Readiness includes EOF**: An orderly shutdown makes a stream readable. Once queued bytes drain, a further read returns zero.
- **Connection completion needs verification**: Success and failure can both signal readiness. The pending socket error distinguishes them.
- **Concurrency moves waiting costs**: Preforking removes process creation from connection handling. Sharing a listener among workers introduces scheduling choices.

## Chapter Guide

1. **Chapter 1 — Introduction**: Uses a daytime client and server to introduce building, running, and handling errors.
2. **Chapter 2 — The Transport Layer: TCP, UDP, and SCTP**: Compares setup, delivery, and termination across connections, datagrams, and associations.
3. **Chapter 3 — Sockets Introduction**: Covers address structures, byte order, presentation formats, and transfer counts.
4. **Chapter 4 — Elementary TCP Sockets**: Distinguishes listening and connected descriptors as a client connects and a server accepts.
5. **Chapter 5 — TCP Client/Server Example**: Varies echo program termination to expose child exits and peer shutdown.
6. **Chapter 6 — I/O Multiplexing: The select and poll Functions**: Waits on input and a socket together and uses a half-close to collect final replies.
7. **Chapter 7 — Socket Options**: Examines buffer sizing, address reuse, and keepalive at their respective protocol levels.
8. **Chapter 8 — Elementary UDP Sockets**: Uses echo datagrams to examine source addresses, loss, and connected UDP.
9. **Chapter 9 — Elementary SCTP Sockets**: Compares how one-to-one and one-to-many interfaces represent associations and streams.
10. **Chapter 10 — SCTP Client/Server Example**: Selects streams in an echo program and examines delivery order across streams.
11. **Chapter 11 — Name and Address Conversions**: Resolves host and service names into candidate socket addresses.
12. **Chapter 12 — IPv4 and IPv6 Interoperability**: Explains mapped addresses through mixed client and server address families.
13. **Chapter 13 — Daemon Processes and the inetd Superserver**: Compares independent daemon startup with resources inherited from inetd.
14. **Chapter 14 — Advanced I/O Functions**: Uses scatter reads, gather writes, and ancillary data to transfer buffers and metadata.
15. **Chapter 15 — Unix Domain Protocols**: Transfers data, descriptors, and credentials between local processes.
16. **Chapter 16 — Nonblocking I/O**: Tracks independent transfer progress, partial writes, and pending connections.
17. **Chapter 17 — ioctl Operations**: Queries interfaces for addresses, flags, and device information.
18. **Chapter 18 — Routing Sockets**: Decodes address sequences and interface notifications in kernel routing messages.
19. **Chapter 19 — Key Management Sockets**: Relates PF_KEY message formats to the kernel security association database.
20. **Chapter 20 — Broadcasting**: Examines how long to wait when a subnet broadcast elicits multiple replies.
21. **Chapter 21 — Multicasting**: Connects group membership with interface selection and delivery scope.
22. **Chapter 22 — Advanced UDP Sockets**: Adds sequence numbers and timeout estimates to recognize duplicate or delayed replies.
23. **Chapter 23 — Advanced SCTP Sockets**: Uses notifications and multiple addresses to track association and path changes.
24. **Chapter 24 — Out-of-Band Data**: Distinguishes urgent notification from reaching the urgent mark in the stream.
25. **Chapter 25 — Signal-Driven I/O**: Examines signal delivery for socket events and subsequent data collection.
26. **Chapter 26 — Threads**: Reworks clients and servers with threads and examines shared state and thread safety.
27. **Chapter 27 — IP Options**: Shows how applications set options and retrieve header details on reception.
28. **Chapter 28 — Raw Sockets**: Uses ping echo exchanges to divide header processing between application and kernel.
29. **Chapter 29 — Datalink Access**: Compares platform interfaces for delivering link-layer frames to applications.
30. **Chapter 30 — Client/Server Design Alternatives**: Measures per-connection creation, preforked processes, and thread pools under comparable requests.
31. **Chapter 31 — Streams**: Shows how STREAMS messages, modules, and the stream head form an I/O path.
