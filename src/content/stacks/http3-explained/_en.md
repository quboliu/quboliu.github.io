---
title: "HTTP/3 Explained"
oneLiner: "A lost packet reveals how QUIC changes the scope of ordered delivery and why HTTP/3 had to revisit header compression."
prerequisites: "Familiarity with TCP/IP, HTTP requests and responses, and HTTP/2 streams and frames."
readingApproach: "Draw two concurrent streams and mark the effects of a loss before reading about migration and header compression."
sourceDigest: "758623a0aa21f6beafa84dd4e4e8e8275b64f536c5aab7807f4d6e30b996b1ca"
---

## Extended Abstract

Two responses occupy different streams. Why should a few missing bytes in one delay the other? Daniel Stenberg starts by revisiting multiplexing in HTTP/2. The browser understands which frames belong to which response. TCP underneath sees one ordered sequence of bytes. A gap in that sequence keeps later bytes out of the browser’s hands until the missing data arrives.

That tension motivates the introduction to QUIC. Using UDP datagrams that existing networks can forward lets endpoints implement connection management, loss recovery, and congestion control in user space. Each stream has its own byte offsets. The receiver can deliver contiguous bytes on one stream while another waits for retransmission. The handshake also brings together transport parameters and the establishment of encrypted communication.

The change creates a new problem at the application layer. HTTP/2 header compression relies on a common delivery order to maintain a table of entries. What happens when a stream refers to an entry whose update is still traveling on another stream? Stenberg uses this dependency to explain why QPACK dedicates unidirectional streams to table instructions and feedback from the decoder.

## Key Pillars

- **Deployment constraints** help explain the choice of UDP. Devices along a path can make fixed assumptions about familiar transport headers that frustrate attempts to extend them.
- **Connection identifiers** allow endpoints to recognize a connection across changes of address or port, as when a phone switches networks.
- **Early data** uses information retained from a previous connection. A returning client may send application data before the new handshake finishes.
- **Service discovery** can begin with an ordinary web visit. A response advertises an alternative service through Alt-Svc, giving the client a transport to try later.

## Distinctive Value & Scope

This short guide connects transport ordering to application compression state particularly well. Its implementation reports include draft versions, and some features appear as predictions. Packet formats and version behavior need checking against the corresponding published specifications.
