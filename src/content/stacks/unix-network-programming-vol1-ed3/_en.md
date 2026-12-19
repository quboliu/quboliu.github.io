---
title: "UNIX Network Programming, Volume 1"
subtitle: "The Sockets Networking API"
oneLiner: "Successive revisions of an echo program reveal how shutdown, signals, and concurrency affect socket calls."
prerequisites: "Ability to compile C programs and familiarity with file descriptors, processes, and signals."
readingApproach: "Run both programs, terminate a child process in one experiment and close standard input in another, and record the results of each read and write."
sourceDigest: "98f1d61c9cdf38dfc50edcf0d260d2989e7a08c51736bf770c0c9510f666fa77"
---

## Extended Abstract

Why is the client still waiting for a keystroke after the server has closed the connection? The echo client reads a line from standard input, sends it to the server, and reads the line back. While it blocks in the first step, the kernel can receive notice that the peer has finished sending without the user learning anything about it.

The authors change how the client waits for events and how the server assigns work. The client can monitor both the keyboard and the socket. The server can fork a child to handle a connection. Replace interactive input with a file, however, and some echoes may still be in flight when the client reaches the end of local input. To collect the last few lines, it must finish writing while continuing to read.

The same programs experience orderly shutdown, termination of a server process, a host crash, and a reboot. Writing the sequence of packets alongside the system calls helps distinguish when a read will indicate end of file, when a connection reset may surface, and when a timeout may provide the first clue.

## Key Pillars

- **Byte streams** preserve order. A single write can take several reads to consume, so a line protocol must find its own newline characters.
- **Readiness notification** helps the client respond promptly to socket events. A readable socket may indicate that the peer has finished sending.
- **Half-close** lets the client declare that all requests have gone out while keeping the return path open for outstanding replies.
- **Descriptor references** multiply across a fork. If the parent keeps its copy of the connected descriptor, the connection can outlive the child.

## Distinctive Value & Scope

A manual gives the arguments to each call. This book shows how far each of two processes has to progress for a particular error to occur. The later comparison of server designs offers an experimental framework readers can reuse to measure costs on their own machines.
