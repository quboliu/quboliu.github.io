---
title: "Computer Networking Illustrated"
oneLiner: "Hand-drawn timelines show what a browser, an operating system, and a remote peer can observe from page load to cable failure."
prerequisites: "A basic understanding of how browsers request resources and servers respond."
readingApproach: "Read the walkthrough of a page load, then cover the bottom half of each timeline and predict what happens after packet loss or a power failure."
sourceDigest: "bccae5ec961d96cd29e4b5dbb1535e8ac888da0b8de733c73536ba3593977c86"
---

## Book Abstract

A server stops responding. Does the client see the same thing after a process crash, a power failure, and a disconnected cable? When a process exits, a running kernel can still close its sockets. After a power failure the peer may have only a missing acknowledgment or an unanswered probe to go on. An idle connection can retain its old state for a surprisingly long time.

Xiaolin starts with a URL and draws the route from the browser through the protocol stack to the network card. A page needs multiple resources, which makes connection reuse and concurrent requests useful ways to compare HTTP versions. In the transport chapters the arrows acquire sequence and acknowledgment numbers. Take away one arrow and the reader has to work out what happens next to a window, a queue, or a timer.

Version 4.0 pairs interview questions with packet traces and returns to the loopback address to explain what remains reachable offline. Reading the diagrams requires separating behavior a protocol allows from a choice made by the system in one experiment. Queue limits and probe intervals can change what the observer sees.

## Mental Models

- **Draw each peer separately**: Update the receiver when an arrow arrives. Leave facts the sender has yet to learn on the far side.
- **Remove one packet**: Delete an acknowledgment from a normal exchange and identify the first timer to expire and the peer retaining the data.
- **Locate the wait**: Separate time spent queueing requests, filling transport gaps, and processing application data during a page stall.

## Core Theses

- **Reuse and probing serve different ends**: HTTP persistence lets requests share a connection. TCP keepalive probes an idle peer for a response.
- **Delivery order constrains multiplexing**: HTTP/2 streams share a TCP byte sequence. Loss can delay later bytes belonging to other streams.
- **Establishment can precede acceptance**: The kernel can queue an established connection before the server calls accept to take it.
- **Acknowledgments have a boundary**: A TCP acknowledgment covers bytes at the receiving stack. The application may still have to read and process them.

## Chapter Guide

1. **Preface**: Introduces the intended audience, suggested reading order, and ways to report corrections.
2. **Foundations (2.1–2.3)**: Connects the layered model, name resolution, and Linux packet handling through a page load.
3. **HTTP (3.1–3.9)**: Compares reuse, handshake costs, and concurrency across HTTP versions before considering RPC and WebSocket.
4. **TCP (4.1–4.18, 4.20–4.24)**: Moves from handshake queues, retransmission, and flow control to outages and reordered shutdowns, then tests assumptions with QUIC and listener experiments.
5. **IP (5.1–5.3)**: Follows addressing and routing decisions to explain why loopback echo requests succeed offline.
6. **Learning Notes (6.1–6.2)**: Offers a study sequence and advice on illustrating exchanges.
7. **Acknowledgments and Support**: Discusses the drawings, credits contributing authors, and describes reader support.
