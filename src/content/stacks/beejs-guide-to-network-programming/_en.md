---
title: "Beej's Guide to Network Programming"
subtitle: "Using Internet Sockets"
oneLiner: "A working C chat server reveals which parts of a conversation the socket interface leaves to the application."
prerequisites: "Ability to compile C programs and read code involving pointers, structures, and arrays."
readingApproach: "Run the client and server in Chapter 6, then connect two clients to the Chapter 7 chat server and log byte counts."
sourceDigest: "85f4bbac215900081f43c5861abde1a8d329efaf64eaf10fdedf1af0f73e51c2"
---

## Book Abstract

A chat server can relay text to everyone in the room. Why does one participant receive half a sentence while another gets two messages together? Hall begins with the file descriptor a C program gets from the operating system. The kernel can establish a reliable byte stream between processes. It has no way to tell how many bytes encode a nickname or where a chat message ends.

The first programs resolve a host and service into a list of addresses and try candidates in turn. Reading the client alongside the server reveals how their calls fit together. Switching to datagrams makes individual message boundaries visible. Back in the chat room, the program must find ready descriptors, retain incomplete messages separately for each participant, and remember how far each outgoing write progressed.

The guide rewards compiling and changing the examples. Shrink a receive buffer and watch how the count returned by one call determines where the next read belongs. The short manual pages at the back help check arguments and errors. Platform details still warrant a look at the local system manuals.

## Mental Models

- **Follow descriptor ownership**: Mark the listener and each connected peer in the server loop. Which conversation would closing each descriptor affect?
- **Treat addresses as candidates**: Keep the family, socket type, and address length of each result together when tracing the next call.
- **Design from the receiving end**: Feed the decoder one byte at a time. When does it know the length, and when can it deliver the message?

## Core Theses

- **Listening survives acceptance**: Each successful accept returns a connected descriptor and leaves the listener available to other clients.
- **Readiness includes EOF**: A readable stream may have reached the end of input. A read requesting a positive number of bytes then returns zero.
- **Short writes require bookkeeping**: A send may accept only part of a buffer. Resume at the returned byte offset to avoid duplicating the prefix.
- **Memory layouts vary**: Padding and integer byte order can differ across machines. Peers need a common field order, width, and encoding.

## Chapter Guide

1. **Chapter 1 — Intro**: Identify the C prerequisites, compiler assumptions, and extra setup for platforms such as Windows.
2. **Chapter 2 — What is a socket?**: Compare stream and datagram services through the descriptor an application uses.
3. **Chapter 3 — IP Addresses, structs, and Data Munging**: Convert between printable addresses and socket structures and put port numbers into network byte order.
4. **Chapter 4 — Jumping from IPv4 to IPv6**: Replace family-specific assumptions in address lookup and display so the code handles both versions.
5. **Chapter 5 — System Calls or Bust**: Follow both peers from address preparation through connection setup, data exchange, and shutdown.
6. **Chapter 6 — Client-Server Background**: Run paired stream and datagram examples to see when the kernel learns the destination.
7. **Chapter 7 — Slightly Advanced Techniques**: Manage clients with poll and select, then handle partial sends, serialization, framing, and broadcast.
8. **Chapter 8 — Common Questions**: Investigate address reuse errors during binding and learn how to inspect open sockets.
9. **Chapter 9 — Man Pages**: Look up prototypes, return values, and error conditions behind the examples.
10. **Chapter 10 — More References**: Find books, web references, and RFCs for checking interface and protocol details.
