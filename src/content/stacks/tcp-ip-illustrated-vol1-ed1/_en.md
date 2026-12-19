---
title: "TCP/IP Illustrated, Volume 1"
subtitle: "The Protocols"
oneLiner: "A keystroke and its echo show how sequence numbers, acknowledgments, and timing reveal TCP/IP behavior on the wire."
prerequisites: "Familiarity with hosts, routers, ports, and simple command output."
readingApproach: "Sketch the four possible segments for a keystroke in Chapter 19. Compare the trace, then revisit retransmission timing in Chapter 21."
sourceDigest: "034015863a504afcd7a05fa5dcffbfb7c2925c6bea4d95195e5eaee79689ded3"
---

## Extended Abstract

Type a letter at a remote terminal and the same letter appears on screen. If the remote host echoes the character, how many segments travel across the network? W. Richard Stevens identifies four possible actions. The client sends the keystroke, the server acknowledges it, the server echoes the character, and the client acknowledges the echo. In a trace the server often combines the two middle actions. The missing segment raises a question about acknowledgment timing.

Earlier experiments supply the clues needed to read this diagram. A host finds the hardware address of its next hop. A datagram passes through routers that change some of its fields. At the transport layer Stevens examines connection establishment, interactive input, bulk transfers, and retransmission timeouts separately. Changing the pace of writes between the same hosts changes the pattern of data and acknowledgments.

A recurring set of named hosts and a map of the test network make predictions possible. Readers can decide what should be visible at one interface before examining addresses, sequence numbers, and the time between adjacent lines of tcpdump output. The sock program described in the appendix lets an experimenter vary the amount written at once while keeping other conditions stable.

## Key Pillars

- **Address caches** change the opening of a trace. A host that remembers the next hop’s hardware address can send again without a visible ARP exchange.
- **Time to live** lets routers report where a datagram expires. Raising the initial value in successive probes reveals a path through the returning ICMP messages.
- **Cumulative acknowledgments** name the next expected byte. Comparing that number with the ranges already sent gives the amount still awaiting acknowledgment.
- **Delayed acknowledgments** leave an opportunity to piggyback an acknowledgment on returning data. A prompt echo lets one segment do both jobs.

## Distinctive Value & Scope

The lasting exercise in this first volume is distinguishing plausible explanations from a handful of observations. Terminal sessions, slow links, and timer settings reflect the systems of the period. Repeating the experiments calls for fresh timing measurements while preserving the reasoning about sequence numbers and event order.
