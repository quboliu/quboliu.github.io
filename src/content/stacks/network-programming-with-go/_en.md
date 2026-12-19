---
title: "Network Programming with Go"
subtitle: "Code Secure and Reliable Network Services from Scratch"
oneLiner: "Go interfaces, tests, and operational metrics connect the work of reading one complete message to diagnosing a stalled service."
prerequisites: "Ability to write Go interfaces and tests, with familiarity with goroutines, channels, and error handling."
readingApproach: "Test the Chapter 4 encoding, trace one file transfer in Chapter 6, then add logs and metrics to a service."
sourceDigest: "8765d269b3ee005e7a8ab5bede9b9da542f86b362b07087054d75c2ef2bcef18"
---

## Book Abstract

A Go program writes a message to a connection. Its peer reads a few bytes and then waits indefinitely. The two programs may disagree about message length, or each may be waiting for the other to finish first. Woodbeck starts with the byte count and error returned by an individual operation. At what point does progress depend on an event the other side will never produce?

After locating peers through addressing and routing, the book uses the standard library to connect, set deadlines, and frame a byte stream. With datagrams the reader builds a small file transfer service that needs blocks, acknowledgments, and retries. At the application layer, tests extend from individual I/O functions to request handlers, reverse proxies, and remote services that exchange structured messages.

The closing chapters shift attention to running services. Logs can reconstruct a single request while latency distributions show how widespread a delay is. Deploying functions on three cloud platforms illustrates how similar handler logic fits different runtime environments and deployment procedures. The comparison makes it easier to spot which parts of a program depend on its host.

## Mental Models

- **Record each I/O result**: Track valid bytes, the error, and remaining demand after each read. Check whether the final bytes reach the caller.
- **Bound each wait**: Identify who can cancel a dial, a connection operation, or an HTTP request and when the blocked code resumes.
- **Change observational scale**: Start with a latency distribution over an interval and inspect structured events from an individual slow request.

## Core Theses

- **Data can accompany an error**: Process the bytes covered by the returned count before deciding whether an error ends the loop.
- **Deadlines persist**: An absolute deadline remains in force on a connection. An idle timeout requires renewing it after progress.
- **Datagram boundaries cannot guarantee a complete file**: Block numbers tie acknowledgments to data. Peers must handle loss and duplication and recognize the final block.
- **Response bodies affect reuse**: Reading an HTTP response body to completion and closing it helps the transport reuse persistent connections.

## Chapter Guide

1. **Chapter 1 — An Overview of Networked Systems**: Compare topologies, bandwidth, and latency and follow encapsulation through the OSI and TCP/IP models.
2. **Chapter 2 — Resource Location and Traffic Routing**: Follow subnets, ports, translation, routing, and DNS on the way to a service.
3. **Chapter 3 — Reliable TCP Data Streams**: Connect handshakes, acknowledgments, and shutdown to listening, dialing, and deadlines in Go.
4. **Chapter 4 — Sending TCP Data**: Compare fixed buffers, delimiters, and dynamic allocation and use I/O interfaces to proxy and monitor traffic.
5. **Chapter 5 — Unreliable UDP Communication**: Use an echo service to relate datagrams to peer addresses and consider how to avoid fragmentation.
6. **Chapter 6 — Ensuring UDP Reliability**: Implement TFTP downloads through read requests, data blocks, acknowledgments, and error handling.
7. **Chapter 7 — Unix Domain Sockets**: Control local service access through socket file permissions and peer credentials.
8. **Chapter 8 — Writing HTTP Clients**: Extend page retrieval to JSON submissions and multipart uploads while managing cancellation, timeouts, and response bodies.
9. **Chapter 9 — Building HTTP Services**: Compose routes, handlers, and middleware, test responses, and bound time spent serving slow clients.
10. **Chapter 10 — Caddy: A Contemporary Web Server**: Write a configuration adapter and middleware module and provide reverse proxying and automatic HTTPS for a backend.
11. **Chapter 11 — Securing Communications with TLS**: Trace certificate trust into client and server configuration and implement mutual authentication.
12. **Chapter 12 — Data Serialization**: Compare JSON, Gob, and Protocol Buffers and call a TLS-enabled service with a gRPC client.
13. **Chapter 13 — Logging and Metrics**: Structure events and instrument an HTTP server with counters, gauges, and histograms.
14. **Chapter 14 — Moving to the Cloud**: Deploy and test functions on AWS Lambda, Google Cloud Functions, and Azure Functions.
