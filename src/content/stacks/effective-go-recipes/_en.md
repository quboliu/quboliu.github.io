---
title: "Effective Go Recipes"
subtitle: "Fast Solutions to Common Tasks"
oneLiner: "Short tasks in log processing, decoding, and testing show how to choose a Go interface for the job."
prerequisites: "Ability to read and write small Go programs and understand methods and interfaces."
readingApproach: "Combine recipes 1, 4, and 5. Test plain and compressed inputs with the same underlying data."
sourceDigest: "cee883aa5b4d0df7bf18de519b4ca4e33dd79478ca71976cdd0f728f7c53aee8"
---

## Book Abstract

Can you count how often each byte appears in a stream without changing the code that produces it? Miki Tebeka turns a frequency counter into an object that accepts writes. A producer that takes a writer can send the same output to a file, a memory buffer, or the counter. This small exercise captures how the book chooses an abstraction.

The opening recipes follow data through readers and writers, serialization, network requests, and text processing. Functions then take on several roles, from operations in a registry to options carrying configuration values. Small interfaces give existing structs new uses, while generics let distinct types share an implementation. Separate concurrency recipes demonstrate how to limit active jobs, wait for completion, and propagate a timeout. Keeping those decisions separate makes it easier to see exactly what each tool contributes.

Later chapters connect applications to sockets, external processes, and code written in other languages. Testing, building, and shipping complete the journey to a running program. Each example deliberately isolates a small problem. Combining recipes in an application calls for another look at input sizes, error handling, and assumptions about the target environment.

## Mental Models

- **Start with an operation**: Reduce a task to reading, writing, or notification and find a library function that accepts it.
- **Treat options as behavior**: Express each setting as a function and identify what its closure must remember.
- **Separate concurrency decisions**: Specify how many jobs may run, who waits, and when to give up.

## Core Theses

- **Writers can analyze output**: A counting writer can process bytes on arrival and avoid storing and rescanning the output.
- **Streaming changes memory demand**: Decoding successive JSON values individually lets processed objects become collectible earlier.
- **Waiting and limiting serve different purposes**: A wait group tracks outstanding tasks. Buffered channel slots can bound admission.
- **Recovery is local**: Recovering from a panic in a background task requires a deferred recovery function in that goroutine.

## Chapter Guide

1. **Chapter 1 — Reading and Writing (I/O)**: Generate SQL in a buffer and implement a frequency counter as a writer.
2. **Chapter 2 — Serializing Data**: Compare gob events, streaming JSON, and custom type encodings.
3. **Chapter 3 — Utilizing HTTP**: Move from streaming POST requests to server timeouts, monitoring middleware, and API versions.
4. **Chapter 4 — Working with Text**: Detect encodings, transform identifiers with regular expressions, and fold case for comparisons.
5. **Chapter 5 — Working with Functions**: Select operations from a registry and supply option arguments through closures.
6. **Chapter 6 — Working with Basic Types**: Build a stack with slices, index maps with composite keys, and serialize time values.
7. **Chapter 7 — Working with Structs, Methods, and Interfaces**: Wrap a response writer and use generics to build type-safe containers.
8. **Chapter 8 — Working with Errors**: Inspect wrapped errors and recover from panics inside goroutines.
9. **Chapter 9 — Using Goroutines, Channels, and Context for Concurrency**: Turn sequential work into a worker pool and carry deadlines and request IDs.
10. **Chapter 10 — Lower-Level Concurrency**: Compare one-time initialization, read locks, and atomic operations under the race detector.
11. **Chapter 11 — Working with Sockets**: Transfer files over TCP and query a time server over UDP.
12. **Chapter 12 — Communicating with Non-Go Code**: Redirect subprocess streams and call a C library for stemming.
13. **Chapter 13 — Testing Your Code**: Run integration tests conditionally and use fuzzing to find surprising inputs.
14. **Chapter 14 — Building Applications**: Embed assets and version information and select code by build tag and platform.
15. **Chapter 15 — Shipping Your Code**: Follow configuration and container packaging through to logging and debugging live services.
