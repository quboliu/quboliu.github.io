---
title: "Mastering Go"
subtitle: "Leverage Go’s expertise for advanced utilities, empowering you to develop professional software"
oneLiner: "Command-line utilities and network services provide experiments in Go design, benchmarking, profiling, and operational metrics."
prerequisites: "You can write Go functions and tests and are comfortable with a terminal and basic networking."
readingApproach: "Pick a file example, count allocations, and try buffered I/O. Use Chapter 14 to check whether the comparison is fair."
sourceDigest: "d7eacc387ef6b41a3342cb02905c5c49da69d84c420358e98690f94bd4f2ebfa"
---

## Book Abstract

A small statistics program starts with a modest job. Read some numbers and print the results. What can we keep when the program has to accept several types of data, read records from files, process inputs concurrently or answer requests from remote clients? Mihalis Tsoukalos returns to this utility throughout the fourth edition, using changes in its requirements to test the merits of different language features.

The first half moves from representation to package design. A calculation that works across numeric types invites an experiment with type constraints. Objects that offer a common operation invite a different design using interfaces. The book then connects command arguments, configuration files and standard streams to the program. Work moves into concurrent tasks and the statistics service eventually gets a separate network client.

Separate networking examples compare transports. The closing chapters ask what evidence would support a performance claim. A benchmark might accidentally include setup costs. Profiles and service metrics help locate the bottleneck under real work. The version survey reaches Go 1.22, so the language version matters when reasoning about a loop variable captured by a closure in an example.

## Mental Models

- **Keep the calculation visible**: Swap terminal, file and network inputs and identify calculations that remain independently callable.
- **Ask what is known when**: Separate compile-time operations, promised methods and structures discoverable only at runtime.
- **Account for elapsed time**: Separate preparation, input waits and computation when explaining a timing difference.

## Core Theses

- **Constraints determine operations**: An operation in generic code must work for every type admitted by its constraint.
- **Concurrency needs bounds**: Worker pools limit active work and cancellation lets abandoned tasks exit.
- **Timing boundaries affect conclusions**: Rebuilding fixtures inside a loop can hide the difference between two implementations.
- **Measurements answer distinct questions**: Profiles locate concentrations of work while metrics reveal when trouble emerges under changing load.

## Chapter Guide

1. **Chapter 1 — A Quick Introduction to Go**: Recreate which and start a statistics utility while exploring builds and logging.
2. **Chapter 2 — Basic Go Data Types**: Handle inputs with numbers, errors, slices and pointers.
3. **Chapter 3 — Composite Data Types**: Organize records with maps and structs and recognize patterns with regular expressions.
4. **Chapter 4 — Go Generics**: Derive operations from constraints and explore cmp, slices and maps.
5. **Chapter 5 — Reflection and Interfaces**: Compare method dispatch, runtime inspection and generics in the statistics example.
6. **Chapter 6 — Go Packages and Functions**: Package SQLite operations and manage reuse through modules, workspaces and documentation.
7. **Chapter 7 — Telling a UNIX System What to Do**: Combine files, JSON, Viper and Cobra to build a statistics command.
8. **Chapter 8 — Go Concurrency**: Explore scheduling, channels, locks and cancellation before parallelizing statistics work.
9. **Chapter 9 — Building Web Services**: Expose statistics over HTTP and build a client with timeouts.
10. **Chapter 10 — Working with TCP/IP and WebSocket**: Compare TCP, UDP and WebSocket peers and explore RabbitMQ messaging.
11. **Chapter 11 — Working with REST APIs**: Implement matching REST clients and servers around resource operations.
12. **Chapter 12 — Code Testing and Profiling**: Refactor main for testing, collect profiles and write executable examples.
13. **Chapter 13 — Fuzz Testing and Observability**: Explore failures with generated inputs and export metrics to Prometheus.
14. **Chapter 14 — Efficiency and Performance**: Compare buffered I/O, investigate flawed benchmarks and memory leaks, and explore eBPF.
15. **Chapter 15 — Changes in Recent Go Versions**: Review random seeding and changes introduced in Go 1.21 and 1.22.
