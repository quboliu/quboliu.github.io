---
title: "TCP/IP Illustrated, Volume 2"
subtitle: "The Implementation"
oneLiner: "Follow a chain of buffers through BSD to see how sockets, protocol control blocks, and network interfaces exchange data."
prerequisites: "Ability to follow C pointers, structures, function pointers, and linked lists, plus familiarity with TCP states."
readingApproach: "Trace a UDP datagram using the structure index, then mark the data TCP must retain on its output path."
sourceDigest: "a40eb6f965b65c3ddae9aad911a7a06b9e246255e440bdbb42e3bf95ec7a0889"
---

## Extended Abstract

When can a socket hand data to a network device, and when must the protocol stack retain it for retransmission? The same bytes may appear twice in a packet trace. To determine whether the kernel also kept two copies, a reader has to follow pointers, identify the structures that still reference the data, and find out who eventually releases it.

Wright and Stevens use Berkeley’s 4.4BSD-Lite release, beginning with the units of memory that hold network data. An interface receives a frame and the network layer examines its destination to decide between local delivery and forwarding. Approaching from the application side, sockets provide a common entry point and a protocol switch table dispatches operations to specific functions. Protocol control blocks connect these paths by tying endpoint addresses to sequence space and timer state.

Numbered source listings alternate with drawings of memory layouts. Sketch the unacknowledged bytes in the send buffer, then add the headers that the output routine builds for transmission. When an acknowledgment arrives, follow the input routine as it removes the corresponding bytes from the front of the buffer. One diagram now connects two distant stretches of code.

## Key Pillars

- **Buffer chains** let headers and payload occupy separate blocks of memory. Adjusting a pointer can change where the next layer starts reading.
- **Interface queues** separate arrival at the driver from processing by higher layers. The data must remain accessible while it waits.
- **Protocol dispatch** maps socket operations to protocol entry points. Following the function pointer reveals which code actually runs.
- **Connection state** survives individual calls. Incoming segments and timer expirations can both affect subsequent output on the same connection.

## Distinctive Value & Scope

This volume excels at showing where code writes a field and where another routine consumes it. Appendices and indexes make repeated trips across function boundaries practical. The queues and synchronization mechanisms belong to a particular Berkeley kernel. Investigating a contemporary multicore stack requires checking its own rules for concurrent access.
