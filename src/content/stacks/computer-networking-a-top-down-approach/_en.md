---
title: "Computer Networking"
subtitle: "A Top-Down Approach"
oneLiner: "A web request exposes what applications need from transport and how loss, queues, and forwarding shape the wait users experience."
prerequisites: "Basic programming, elementary probability, and familiarity with units of transmission rate."
readingApproach: "Draw the Chapter 2 request timeline, add a loss after Chapter 3, and compare it with the account at the end of Chapter 6."
sourceDigest: "823d07aaaaa9bccf96d9a7397741a98aa39e400a3afa2c4326f99b7385722a46"
---

## Extended Abstract

Why might doubling the link rate barely change how quickly a small page appears? Dividing the size of the page by the rate accounts for only part of the wait. The browser may need to resolve a name, establish a connection, send a request, and wait for the first data to travel back. Counting round trips separately makes these costs visible from the user’s end.

Application requirements for delay and reliability give the transport chapter a design test. Kurose and Ross introduce bit errors into an ideal channel and eventually allow packets to disappear. An acknowledgment can itself arrive damaged. A sender that retransmits then gives the receiver a new problem, recognizing duplicate data. With several packets in flight, the sender also needs rules for deciding which acknowledgments let it advance.

The network layer shifts attention from the endpoints to routers along the path. A forwarding table determines where a packet goes next. Routing protocols explain how entries get there. At the end of Chapter 6 a computer joins a campus network, and the authors reconstruct configuration, name resolution, and a web request in chronological order.

## Key Pillars

- **Delay components** separate the time to transmit a packet of a given length from the time a signal takes to travel a given distance. A queue adds a variable wait.
- **Pipelining** lets a sender keep working before the first acknowledgment returns. A small window can leave capacity idle on a long path.
- **Congestion control** ties connections together. Each sender adjusts its rate using feedback and in turn changes the length of a shared queue.
- **Hop delivery** requires a local destination. The first frame carrying traffic to a distant website usually addresses the default gateway’s network interface.

## Distinctive Value & Scope

The textbook is particularly useful for estimating the cost of a request. Explicit assumptions let readers relax the model one condition at a time. Explaining a particular browser trace also requires evidence about connection reuse, cached objects, and packet timestamps.
