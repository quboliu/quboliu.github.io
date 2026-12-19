---
title: "Computer Networking Illustrated"
oneLiner: "Hand-drawn timelines show what a browser, an operating system, and a remote peer can observe from page load to cable failure."
prerequisites: "A basic understanding of how browsers request resources and servers respond."
readingApproach: "Read the walkthrough of a page load, then cover the bottom half of each timeline and predict what happens after packet loss or a power failure."
sourceDigest: "602c64a1306ce2da60de25a0e48f7bde8b1e96a4d168a4d7dd35cbdf92174a6b"
---

## Extended Abstract

Does an established connection survive when someone unplugs the network cable? A person at the computer can see the loose plug. The remote host has only incoming packets and elapsed time to go on. Xiaolin breaks this familiar interview question into smaller ones. Does either end have data to send? Has either end enabled probes to check an idle connection?

The opening articles follow a web request from name resolution to transmission by the network card. How a browser reuses connections and requests several resources at once provides a way into successive versions of HTTP. At the transport layer the same visit breaks down into a handshake, data transfer, and shutdown. By the time the collection returns to IP, readers can explain why a ping to the loopback address still works with the cable unplugged.

Diagrams show ordinary exchanges as arrows in both directions. Take one arrow away and watch the remaining messages change the state at each end. During shutdown, suppose the last acknowledgment disappears. Following the timeline to see which side retransmits its FIN gives a concrete reason for the active closer to wait.

## Key Pillars

- **Connection reuse** saves later HTTP requests the cost of establishing another connection. TCP keepalive probes serve a separate purpose by checking an idle peer.
- **Byte numbering** places successive application writes in a continuous sequence. The acknowledgment number identifies the next byte the receiver expects.
- **Receive windows** reflect available space. An application that delays reading can slow down the sender even on an uncongested network.
- **Failure modes** determine what evidence reaches the peer. A kernel can handle open sockets after a process exits. A machine that loses power cannot send a final notification.

## Distinctive Value & Scope

These articles reward readers who supply the missing assumptions in a question and test predictions against captures. Individual pieces stand alone, so concepts recur in different settings. Record system parameters when reproducing an example, especially before treating an observed waiting time as a general rule.
