---
title: "The Go Programming Language"
oneLiner: "Repeated revisions of small programs show how values, interfaces, and concurrency primitives shape a Go program."
prerequisites: "Experience with one programming language and a command line."
readingApproach: "Run the concurrent fetcher in Chapter 1, then diagram the senders and receivers in the crawler in Chapter 8."
sourceDigest: "5c64e147b7cf1a2c216555315b4d18051988066dff0a24831198b556d2756850"
---

## Extended Abstract

Fetching several URLs concurrently takes a task per address and a loop that receives one result for each task. What happens when each downloaded page contains more links? The number of tasks depends on pages the program has yet to parse. When can the loop stop waiting? Donovan and Kernighan revisit familiar problems throughout the book, adding a complication each time.

The introductory programs already use slices, maps, functions, and channels. Subsequent chapters explain what assignment copies, how methods belong to types, and how an existing method set can satisfy an interface. By the time the concurrent crawler appears, readers can separate extracting links from keeping a history of visits and assigning work. They can also identify which data needs controlled access.

One version of the crawler keeps launching tasks as it discovers links and can quickly exhaust the available file descriptors. The authors use a buffered channel to limit simultaneous extractions, then show how to distribute work among a fixed number of workers. Both designs bound network activity. Looking for the tasks waiting to run reveals an important difference between them.

## Key Pillars

- **Value copying** – Array assignment copies elements. Two copies of a slice can still share an underlying array, a distinction that becomes visible when one copy changes an element.
- **Implicit interfaces** – A buffer and a file can receive output from the same function because both provide the required method. The function need know nothing about the destination.
- **Work accounting** – Count each batch of work sent out and subtract each result received to determine when no more links can arrive.
- **Shared state** – Giving one goroutine custody of the visited set lets it check and register an address in one uninterrupted operation.

## Distinctive Value & Scope

Exercises often change a single condition in the preceding example and force a fresh look at the reasoning behind it. The interface and concurrency examples still repay close study. Projects using generics or modules will need the language and tooling documentation for later releases.
