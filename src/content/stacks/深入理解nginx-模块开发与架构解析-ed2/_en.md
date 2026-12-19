---
title: "Understanding Nginx"
subtitle: "Modules Development and Architecture Resolving"
oneLiner: "Following an HTTP module that contacts an upstream server reveals how Nginx preserves request state across callbacks."
prerequisites: "Comfort with C pointers and function pointers, Linux sockets, and HTTP."
readingApproach: "Build a module that returns a fixed response. Pair Chapters 5 and 12 and record what triggers each callback."
sourceDigest: "7a5484b8c1032d2ca11c02e01451094f085ced63114208c326a5f17c6fc4c3b1"
---

## Book Abstract

An HTTP module needs to query another server. Its handler returns control to Nginx before the connection is even ready. By the time a response arrives, the original function has long since returned. What connects the answer to the right client? Tao Hui uses practical questions like this to connect configuration files, request objects, and the event loop.

The opening chapters get a server running through compilation and configuration. Readers then declare module directives, retrieve settings, read a request, and produce a response. To contact an external service, a module supplies callbacks that construct the outgoing request and parse the reply. The second half explores the framework that starts processes, dispatches events, and moves an HTTP request through successive processing phases.

Chapters 5 and 12 reward reading in tandem. The first identifies the fields a module author fills in to use the upstream machinery. The second follows the framework through connection establishment, transmission, response handling, and finalization. With both sets of code open, readers can find the caller of each function pointer and the conditions under which it runs. The second edition devotes separate chapters to variable evaluation and shared allocation, clarifying which data can outlive a request.

## Mental Models

- **Map object lifetimes**: Mark when configurations, connections and requests begin and end. Which objects survive until the callback?
- **Identify the next event**: At each return to the loop, identify the read, write or timer event that can resume work.
- **Pair registration with invocation**: Match function pointers with callers to separate startup configuration merging from request processing.

## Core Theses

- **Blocking delays unrelated clients**: A worker serves many connections. A long synchronous wait delays dispatch of other ready events.
- **Callbacks need surviving state**: Stack locals expire on return. Later callbacks recover progress from the live request context.
- **Buffering moves the backlog**: Reading ahead can release a fast upstream sooner while a slow client drains memory buffers or temporary files.
- **Allocation and synchronization differ**: A shared slab pool provides common storage. Modules still need to coordinate multistep updates.

## Chapter Guide

1. **Chapter 1 — Preparing to Study Nginx**: Inspect build options and the configure script, then start, reload and stop the server.
2. **Chapter 2 — Configuring Nginx**: Apply process roles and directive scopes to static serving and reverse proxying.
3. **Chapter 3 — Developing a Simple HTTP Module**: Compile a module, register its handler and send a body from memory or disk.
4. **Chapter 4 — Configuration, Error Logging and Request Context**: Follow configuration creation and merging, then use logs and context to track one request.
5. **Chapter 5 — Accessing Third-Party Services**: Compare building protocol messages with upstream callbacks to reusing handlers through subrequests.
6. **Chapter 6 — Developing a Simple HTTP Filter Module**: Follow header and body filters to see when each passes output onward.
7. **Chapter 7 — Advanced Data Structures in Nginx**: Match lookup needs to queues, arrays, lists, red-black trees, radix trees and wildcard hashes.
8. **Chapter 8 — Nginx Architecture**: Trace startup through ngx_cycle_t, distinguish master and worker duties and examine memory pools.
9. **Chapter 9 — Event Modules**: Follow connection events into the epoll loop alongside timers and asynchronous file operations.
10. **Chapter 10 — Initializing the HTTP Framework**: Build lookup structures for ports, servers and locations and assemble the eleven processing phases.
11. **Chapter 11 — HTTP Request Processing**: Trace the first readable event through request parsing, body handling, subrequests, output and finalization.
12. **Chapter 12 — Design and Implementation of Upstream**: Follow connection and header parsing into three paths that consume locally, follow downstream speed or read ahead.
13. **Chapter 13 — Mail Proxy Modules**: Trace client commands, authentication and upstream login through to bidirectional relay.
14. **Chapter 14 — Interprocess Communication**: Compare channel and signal notifications with atomics, semaphores and locks for shared state.
15. **Chapter 15 — Variables**: Follow internal variable access and definition into script evaluation.
16. **Chapter 16 — Slab Shared Memory**: Trace shared allocation and release to page management by size class.
