---
title: "The Go Programming Language"
oneLiner: "Repeated revisions of small programs show how values, interfaces, and concurrency primitives shape a Go program."
prerequisites: "Experience with one programming language and a command line."
readingApproach: "Run the concurrent fetcher in Chapter 1, then diagram the senders and receivers in the crawler in Chapter 8."
sourceDigest: "f030b20a870499617b11ffe0616fb0fd07acadf1dc3b81bae317ffcbdf42663d"
---

## Book Abstract

The first chapter launches a goroutine for each URL and collects a known number of results. By Chapter 8 the crawler can discover new links every time it fetches a page. Who remembers which URLs have already been visited? How many requests may be in flight? How can the program tell when all work is done? A small change in the original problem turns a lesson in syntax into a question of program structure.

Donovan and Kernighan begin with complete command-line tools and network servers. They return to scope, copying, and function calls to explain what made those programs work. Methods attach operations to types, while interfaces let a sorter or server ask for just the behavior it needs. Two chapters organize concurrent work through channels and shared variables. Tests, benchmarks, and profiles give readers ways to check the results. Reflection and low-level programming expose checks that the type system usually performs for the programmer. The package chapter uses the workspace conventions of its day. Its discussion of import dependencies remains useful even when the directory layout changes. The examples also give readers small experiments to repeat with their own tools.

## Mental Models

- **Extend a working program**: Identify the assumption each new requirement breaks, such as a known task count.
- **Draw the copies**: Separate slice descriptors from backing arrays to predict who observes a mutation.
- **Read interfaces from callers**: Inspect the operations a sorting algorithm invokes to derive the container’s obligations.

## Core Theses

- **Slice copies can share elements**: A function receives a copied slice and can still modify the caller’s underlying array.
- **Satisfaction is implicit**: An existing type can satisfy a later interface through its method set alone.
- **Cancellation must reach blocked senders**: A producer waiting only to send can outlive a consumer that quits early.
- **Cache clients can wait per key**: Publishing a pending entry before unlocking lets callers share its result while unrelated keys proceed.

## Chapter Guide

1. **Chapter 1 — Tutorial**: Move from arguments and duplicate lines to concurrent fetching and a web server.
2. **Chapter 2 — Program Structure**: Trace variable lifetime and visibility through declarations, assignments, and scopes.
3. **Chapter 3 — Basic Data Types**: Compare numeric representations and distinguish bytes from characters in Unicode strings.
4. **Chapter 4 — Composite Types**: Combine arrays, slices, maps, and structs, then present data with JSON and templates.
5. **Chapter 5 — Functions**: Walk a page recursively, pass visitor functions, and defer cleanup.
6. **Chapter 6 — Methods**: Compare value and pointer receivers and reuse methods through embedding.
7. **Chapter 7 — Interfaces**: Explore interface values and dispatch in sorting, HTTP handlers, and an expression evaluator.
8. **Chapter 8 — Goroutines and Channels**: Coordinate work and cancellation in clock servers, crawlers, and chat services.
9. **Chapter 9 — Concurrency with Shared Variables**: Study mutexes and one-time initialization before building a concurrent nonblocking cache.
10. **Chapter 10 — Packages and the Go Tool**: Follow import paths through package discovery, builds, and documentation.
11. **Chapter 11 — Testing**: Check behavior and cost with tests, coverage, benchmarks, and executable examples.
12. **Chapter 12 — Reflection**: Display values recursively and explore settability through an S-expression codec.
13. **Chapter 13 — Low-Level Programming**: Inspect layout, alignment, and pointer conversions before calling C through cgo.
