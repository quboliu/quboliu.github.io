---
title: "TCP/IP Illustrated, Volumes 1–3"
oneLiner: "Packet traces, Berkeley kernel code, and short transactions give three views of the cost of a network exchange."
prerequisites: "Basic TCP/IP and the ability to read C code using pointers, structures, and function pointers."
readingApproach: "Pair UDP in Volume 1 with the daytime example opening Volume 2. Align the three transaction diagrams from Volume 3 on one time axis."
sourceDigest: "f516d2a8135613d391535531732d325a6372f20a2e9303e535521ddf2af09530"
---

## Extended Abstract

A client asks a remote machine for the time. A trace shows a small request and a reply. How did those bytes travel from the process to the interface? How long would another choice of transport have taken? Read together, the three volumes let a short exchange lead into observations on the wire, work inside the kernel, and time spent waiting in the application.

Volume 1 builds the vocabulary for interpreting traces, moving from link addressing, IP, and control messages to acknowledgments and retransmissions. Volume 2 opens with a daytime service that leads into the Berkeley networking code. Following one outgoing datagram gives sockets, protocol routines, data buffers, and network interfaces a concrete place in a chain of calls.

Volume 3 returns to short exchanges and runs a transaction over UDP, ordinary TCP, and T/TCP. Aligning the diagrams at the start of each exchange separates time spent establishing a connection from time carrying the request and result. The volume also examines HTTP, network news transfer over NNTP, and communication between processes on the same machine through UNIX domain protocols.

## Key Pillars

- **Observation points** limit what a trace can establish. Arrival at an interface and consumption by a process reading a socket are separate events.
- **Buffer chains** of `mbuf` structures let protocol routines organize headers and payload together. Tracking ownership of each piece helps explain the output path.
- **Transaction costs** stand out when replies are small. Opening a fresh connection for each exchange can make the handshake as expensive as the request and reply.
- **Closing state** can outlive the application’s wait for a result. The active closer retains connection information for a period that affects how soon a port can be reused.

## Distinctive Value & Scope

Readers can carry a timing diagram into the code and bring an explanation back to the trace. Volume 2 examines a particular generation of Berkeley code. T/TCP in Volume 3 documents a historical design experiment. Current data structures, timer values, and protocol support require fresh verification.
