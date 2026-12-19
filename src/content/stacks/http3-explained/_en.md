---
title: "HTTP/3 Explained"
oneLiner: "A lost packet reveals how QUIC changes the scope of ordered delivery and why HTTP/3 had to revisit header compression."
prerequisites: "Familiarity with TCP/IP, HTTP requests and responses, and HTTP/2 streams and frames."
readingApproach: "Draw two concurrent streams and mark the effects of a loss before reading about migration and header compression."
sourceDigest: "63fa0aece19f9a4b5f60ad3ba6130132d0c265d931aa6509894c8994b8cf018e"
---

## Book Abstract

An image is missing a chunk, yet every byte of a style sheet has arrived on the same connection. When can the browser use the styles? Stenberg explains the head-of-line blocking that remains with HTTP/2. The application protocol can distinguish the responses, but TCP delivers one ordered sequence of bytes. Anything beyond a gap has to wait.

The booklet first examines the difficulty of changing an established transport. It then takes QUIC apart into connections, streams, and handshakes. UDP provides a way through existing networks. QUIC supplies reliable delivery, orders bytes within individual streams, and integrates security negotiation into connection establishment. Returning to a web visit, the reader sees how a client can learn of an alternative service from a site it already knows.

This edition captures standardization in progress. It records arguments about network equipment, kernel performance, and the ability to evolve a deployed protocol. The final section considers ideas deferred during work on the first version. Its predictions about later versions should be read as proposals under discussion at the time, with no guarantee that any particular feature would ship.

## Mental Models

- **Locate the gap**: Mark the missing bytes on their stream and check each other stream for a contiguous run ready to deliver.
- **Count round trips**: Sketch first contact and resumption separately. Mark the earliest opportunity to send application data.
- **Inspect the path**: Consider how intermediaries handle unfamiliar transports and UDP even when both endpoints support QUIC.

## Core Theses

- **Ordering confines stalls**: A gap alone cannot block delivery on an independent complete stream. Streams still compete for connection bandwidth.
- **Reliability can run over UDP**: QUIC endpoints acknowledge packets, detect loss, and resend needed data to provide reliable streams.
- **Connection IDs support path changes**: Identifiers let endpoints associate packets with an existing connection after an address or port changes.
- **Early data depends on prior state**: Zero round-trip data draws on a previous session. A first visit lacks that starting point.

## Chapter Guide

1. **1.1 Introduction**: Introduce the project and its assumptions about familiarity with TCP/IP, HTTP, and the web.
2. **1.2 Why QUIC**: Connect HTTP/2 stalls and transport ossification to the practical choice of UDP.
3. **1.3 Process**: Review IETF collaboration, lessons from HTTP/2, and the state of the drafts at publication.
4. **1.4 Protocol features**: Survey reliable streams, fast handshakes, and TLS 1.3 and distinguish transport duties from application duties.
5. **1.5 How QUIC works**: Follow streams and early data through a connection, then examine the spin bit, user space, and APIs.
6. **1.6 HTTP/3**: Follow HTTPS URLs and Alt-Svc discovery into request streams, prioritization, and server push.
7. **1.7 Common criticism**: Examine concerns about UDP filtering, rate limits, and kernel performance in deployment.
8. **1.8 The specifications**: Locate drafts covering invariants, transport, recovery, TLS, HTTP, and QPACK.
9. **1.9 QUIC v2**: Consider deferred ideas such as forward error correction and multipath while acknowledging uncertainty about later versions.
