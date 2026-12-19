---
title: "Go in Practice"
oneLiner: "A progression from command-line tools to cloud services shows when a convenient library call needs finer control."
prerequisites: "Basic Go syntax and the ability to read HTTP requests and responses."
readingApproach: "Compare temporary disk use during concurrent uploads with the two approaches in Chapter 10. Then study client failures in Chapter 11."
sourceDigest: "4a3bf4a791aa7f7f2495f1521934b206cb43ae7ed623c16698e00af2580be0b5"
---

## Book Abstract

Sending logs to a network destination instead of a local file leaves the writing interface looking familiar. Once the receiver slows down, though, how long should the caller wait? The second edition of Go in Practice often starts from a change like this. The standard library makes a first working version short. The next task is to identify defaults that affect real users and decide where the application needs more control.

The authors move from configuring a command-line application to structs, interfaces, and generics. Error propagation, concurrency, and automated tests support the examples that follow. Readers work on both sides of a network connection. On the server they handle routing, templates, and multiple file uploads. As clients they interpret remote failures and negotiate different API versions.

The last two chapters take in service communication and monitoring in cloud environments, then reflection and code generation. Individual techniques are easy to consult by task. Following one data path across chapters is particularly useful for seeing which details an error inside a function needs to acquire before a caller in another process can act on it.

## Mental Models

- **Inspect defaults**: List decisions a convenience function makes and identify waiting and failure conditions that need explicit settings.
- **Switch ends**: Write client decisions using only the status and body produced by the server.
- **Locate the check**: Compare when direct field access, reflection, and generated code expose mistakes.

## Core Theses

- **Network writes propagate pressure**: A slow log receiver can make a request goroutine wait during a synchronous write.
- **Templates can fail partway**: Direct rendering can send a partial page before an error occurs. Buffering preserves the option of sending an error page.
- **Uploads can be incremental**: Copying chunks bounds the data held at once. Allowed file types still require a separate check.
- **Version placement affects negotiation**: Paths let routers distinguish versions directly. Media type versioning requires header inspection.

## Chapter Guide

1. **Chapter 1 — Getting started with Go**: Explore language features, set up the environment, and run a first program.
2. **Chapter 2 — A solid foundation: Building a command-line application**: Handle command-line configuration and apply settings to a web server.
3. **Chapter 3 — Structs, interfaces, and generics**: Model data with structs, extend behavior through interfaces, and reduce repetition with type parameters.
4. **Chapter 4 — Handling errors and panics**: Compare the control flow of returned errors, wrapping, and panics.
5. **Chapter 5 — Concurrency in Go**: Divide work among goroutines and coordinate execution with channels.
6. **Chapter 6 — Formatting, testing, debugging, and benchmarking**: Integrate formatting, logging, unit tests, and performance tuning into development.
7. **Chapter 7 — File access and basic networking**: Move from files to network logging pressure, real-time chat, and server-sent events.
8. **Chapter 8 — Building an HTTP server**: Route by method and path, read forms and cookies, and handle authentication.
9. **Chapter 9 — HTML and email template patterns**: Limit repeated parsing, handle execution failures, and compose email content.
10. **Chapter 10 — Sending and receiving data**: Serve embedded files, parse multivalued forms, and save uploads incrementally.
11. **Chapter 11 — Working with external services**: Handle REST errors, JSON mapping, and API versions before exploring gRPC.
12. **Chapter 12 — Cloud-ready applications and communications**: Examine microservice availability, container environments, and runtime monitoring.
13. **Chapter 13 — Reflection, code generation, and advanced Go**: Inspect fields and tags, generate Go code, and explore language interoperability.
