---
title: "HTTP/2 in Action"
oneLiner: "Browser waterfalls and frame traces reveal which delays disappear when a site moves to HTTP/2."
prerequisites: "Familiarity with browser requests, response headers, TCP connections, and developer tools."
readingApproach: "Record waterfalls for one page under both protocols. Compare them with the frames in Chapter 4 and compression examples in Chapter 8."
sourceDigest: "6726c10ee0b01b51fb2ecc6ad9c60c58490c950e7f894ab9e7e91f6e90fdb286"
---

## Book Abstract

A browser discovers a large image and several small style sheets. The waterfall shows a long wait for the styles. Were the requests waiting for a free connection, or had the server received them and given the image all the bandwidth? Pollard separates resource discovery, request scheduling, transfer, and eventual use to find where a page loses time.

The book reconstructs the reasons sites bundled scripts and spread images across hostnames. It then shows how to enable HTTP/2 and verify which protocol the peers negotiated. Inside a connection, frames carrying different stream identifiers take turns, receive windows limit data, and compression tables retain header history across requests. These mechanisms give the reader several explanations to test against the same gap in a waterfall.

Server push and preload illustrate the tradeoffs of fetching a resource early. A warm cache can turn an apparently useful head start into wasted bandwidth. The browser experiments describe implementations at publication time. Repeating them with the intended clients and cache conditions is essential before adopting the same deployment choices for a site serving a different mix of visitors.

## Mental Models

- **Align two timelines**: Match a waterfall stall to the arrival of header and data frames on the underlying connection.
- **Trace critical resources**: Work backward from a style sheet needed for rendering to the document or script that reveals it.
- **Separate cold and warm caches**: Compare first and repeat visits and count how many early transfers the page actually uses.

## Core Theses

- **Multiplexing allows overtaking**: A server can interleave another stream’s data with a large response so a smaller one finishes first.
- **Sharding divides connection state**: Extra connections incur setup and warm-up costs and maintain separate dynamic header tables.
- **Push and preload assign control differently**: Push initiates delivery at the server. Preload lets the browser act on a hint with knowledge of its cache.
- **Streams share transport ordering**: A gap in TCP delivery holds up later frames even when they belong to unrelated requests.

## Chapter Guide

1. **Chapter 1 — Web technologies and HTTP**: Follow a page visit through HTTP messages, HTTPS, and tools for inspecting requests and responses.
2. **Chapter 2 — The road to HTTP/2**: Relate connection limits to bundling and domain sharding and examine the costs on real sites.
3. **Chapter 3 — Upgrading to HTTP/2**: Compare direct upgrades with intermediary support and diagnose failed negotiation.
4. **Chapter 4 — HTTP/2 protocol basics**: Follow connection setup and frame exchange to see how stream identifiers separate interleaved responses.
5. **Chapter 5 — Implementing HTTP/2 push**: Trace browser handling of pushed resources and compare conditional push with preload.
6. **Chapter 6 — Optimizing for HTTP/2**: Reassess older optimizations and plan asset delivery for clients using either protocol version.
7. **Chapter 7 — Advanced HTTP/2 concepts**: Explore stream states, flow control, scheduling priorities, and protocol conformance tests.
8. **Chapter 8 — HPACK header compression**: Compare body compression with indexed representations of repeated fields across requests.
9. **Chapter 9 — TCP, QUIC, and HTTP/3**: Examine the effects of TCP loss across requests and QUIC’s approach to ordering.
10. **Chapter 10 — Where HTTP goes from here**: Review deployment controversies, remaining performance problems, and prospects for HTTP as a general transport.
