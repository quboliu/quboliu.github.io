---
title: "HTTP/2 in Action"
oneLiner: "Browser waterfalls and frame traces reveal which delays disappear when a site moves to HTTP/2."
prerequisites: "Familiarity with browser requests, response headers, TCP connections, and developer tools."
readingApproach: "Record waterfalls for one page under both protocols. Compare them with the frames in Chapter 4 and compression examples in Chapter 8."
sourceDigest: "cf592786236bbfb54c0e4d80c983fc148bef4c5b7e177817da5f7d7d390492b6"
---

## Extended Abstract

An icon is ready to fetch, yet the browser has to wait for a large image to finish before sending the request. Developers once combined icons into sprites or spread resources across domains to get more connections. Barry Pollard starts with the waiting that motivated those practices and asks which ones still pay off when a connection can carry many requests concurrently.

Upgrading the server is the first step. Reading the browser timeline also requires looking inside binary frames. One response can occupy several data frames with pieces of other responses interleaved between them. Stream identifiers let the browser put each piece in its place. With resources sharing transmission opportunities, both the server’s scheduling choices and the amount of data the receiver will accept can affect when the page appears.

Pollard uses waterfalls to locate delays, shows how to inspect frames, and works through HPACK headers byte by byte. Send two similar requests in succession and an index in the second can stand for a field stored after the first. Someone handed just the second encoding may lack the connection history needed to reconstruct the request.

## Key Pillars

- **Negotiation** determines which version the browser and server actually use. Checking the protocol on individual requests confirms whether the upgrade took effect.
- **Multiplexing** allows frames from different streams to alternate. A gap in the underlying TCP byte stream can still hold up later data.
- **Cache granularity** changes the economics of bundling. Editing a small script can invalidate a whole bundle, while separate files allow unchanged pieces to stay cached.
- **Server push** bets on what the browser will need soon. Pushing an object already in cache consumes bandwidth that another resource could use.

## Distinctive Value & Scope

The book puts front-end packaging decisions and protocol details on one timeline, making performance advice testable. Its push and priority experiments reflect implementations of the period. Reproducing them requires checking what the chosen browser and server support.
