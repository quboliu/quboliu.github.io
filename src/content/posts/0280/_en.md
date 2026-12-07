---
sourceDigest: "57aa8e67c3977b80346d6307e2a20c7306e1dd209a86c718a2a4bfa2af7a8ec9"
title: "Go Channels: Compile-Time Errors, Runtime Panics, and Indefinite Blocking"
tags: ["Go", "channel", "concurrency"]
description: "Four compile-time errors, four runtime panics, and two ways Go channels block forever, with the rationale behind directional channels, closing rules, and CSP-style communication."
---

A Go program has two distinct phases. At compile time, the compiler checks syntax and static semantics. At run time, the code the compiler generated and the Go runtime enforce the program's dynamic semantics.

This article covers four common compile-time errors involving channels, four runtime panics, and two ways a channel operation can block forever and leak memory. That makes 4 + 4 + 2 = 10 behaviors to watch for.

Goroutines and channels are how Go puts Communicating Sequential Processes (CSP) into practice. A channel combines value passing, notification, and synchronization in a single `chan` object. The implementation uses a lock to coordinate concurrent access, while callers can use channels without managing that lock themselves. [2, 6, 7]

Beyond ordinary sends, receives, and blocking, channels have two behaviors worth particular attention: panics and indefinite blocking. When the runtime detects concurrent map reads and writes, it can terminate the process with a fatal error. A channel panic, by comparison, can be caught by calling `recover()` directly inside a deferred function in the same goroutine. A **direct send to or receive from** a `nil` channel always blocks forever. In a `select`, a case that communicates on a `nil` channel can never become ready. If no communication case can ever become ready and there is no `default`, the entire `select` blocks indefinitely. If the goroutine was meant to exit and the Go process keeps running, the blocked goroutine leaks and may keep memory alive. [1, 2, 3, 5]

## 1. Four runtime panics

The panic rules are easy to remember. After creation, the state of a channel can cause a panic only on a send or close. A receiver that holds a bidirectional channel can close it. In typical code, however, the sender controls the channel's lifecycle and is therefore responsible for closing it. If a sender closes the same channel twice or tries to close a `nil` channel, something has gone badly wrong. The panic is a cue to stop and sort out the logic.

Closing a closed channel, sending on a closed channel, and closing a `nil` channel all panic. Creation has its own panic condition. When `make(chan T, n)` runs, the runtime panics if `n` is negative or cannot be represented as an `int`, or if the buffer-size calculation overflows or exceeds the runtime's allocation size limit. This limit is distinct from actually running out of memory. In this case, the creator got the parameters wrong at the start of the channel's lifecycle. The first three panics fit the Go community's Channel Closing Principle. Avoid closing a channel from the receiving side or closing it without coordination when it has multiple senders. The responsibility for closing the channel generally belongs to the sender or to a coordinator. Panics expose violations of the runtime's send and close rules. [1, 2, 4, 5]

## 2. Two ways to block forever

Can you rescue a goroutine that is already blocked on a direct operation on a `nil` channel? No. A `nil` channel has no underlying `hchan` object and is represented by a null pointer in the runtime. The runtime parks the goroutine on a separate path from the one it uses for an open channel that cannot complete communication immediately, as when a receive finds an empty buffer or a send finds a full one. [2]

Reassigning the channel variable to a newly created channel does nothing for the parked goroutine. The operation uses the channel value it already evaluated and never reads the variable again. Creating another channel also cannot help. The goroutine took a separate runtime path with no mechanism for waking it up through that channel operation. [1, 2]

Once a direct send to or receive from a `nil` channel has leaked a goroutine, the garbage collector will not collect it. The goroutine remains until the Go process exits. [5] Go's choice to block on a `nil` channel can be understood in two ways. First, it gives `select` a simple way to turn cases on and off. Assigning `nil` to the channel variable disables that case when the next `select` evaluates it. Second, the behavior fits blocking communication in CSP. When communication cannot proceed, the operation waits for it to become possible. Using the zero value to disable a `select` case also fits Go's principle of making the zero value useful. [1, 3, 6, 7]

## 3. Four compile-time errors and directional channels

The compiler can catch four kinds of channel errors when it checks the program's static semantics:

1. Receiving from a `chan<- T`.
2. Sending on a `<-chan T`.
3. Closing a `<-chan T`.
4. Calling `make(chan T, n)` with a constant `n` that is negative or cannot be represented as an `int`, as in `make(chan int, -1)`. [1]

With access to a channel through just one directional type, either `chan<- T` or `<-chan T`, code can perform only one side of a send–receive exchange. A bidirectional `chan T` can be assigned to either directional type, but the send-only and receive-only types cannot be assigned to each other. That is how directional channels constrain access. These three types embody the principle of least privilege and the idea of shifting errors left. Shifting left means catching bugs, security flaws, and contract violations as early as possible in the software lifecycle. Directional values derived from the same bidirectional channel still refer to the same underlying `hchan`. Narrowing their types lets the compiler enforce who can send, close, or receive, with no runtime cost for checking direction. That makes the direction constraint a zero-cost abstraction and catches this class of concurrency bugs at compile time. [1, 2]

## Appendix: The 4 + 4 + 2 rules at a glance

| Phase and behavior | Operations (10 total) | Design principles and constraints |
| --- | --- | --- |
| **Compile-time errors (4)** | 1. Receive from `chan<- T`. 2. Send on `<-chan T`. 3. Close `<-chan T`. 4. Use a constant capacity in `make(chan T, n)` that is negative or cannot be represented as an `int`. | Least privilege, shifting errors left, zero-cost abstraction |
| **Runtime panics (4)** | 1. Close an already closed channel. 2. Send on a closed channel. 3. Close a `nil` channel. 4. Call `make(chan T, n)` at run time with a negative or unrepresentable capacity, or a buffer size that overflows or exceeds the runtime limit. | Lifecycle management, the Channel Closing Principle, validation at creation |
| **Indefinite blocking (2)** | 1. Receive directly from a `nil` channel. 2. Send directly on a `nil` channel. | Dynamic control of `select` cases, CSP blocking communication, a useful zero value |

## References

1. The Go Authors. [The Go Programming Language Specification](https://go.dev/ref/spec). The sections on Channel types, Assignability, Send statements, Receive operator, Select statements, Making slices, maps and channels, Close, and Handling panics define the static and dynamic semantics discussed here.
2. The Go Authors. [Go Runtime Source Code — chan.go](https://go.dev/src/runtime/chan.go). See `hchan`, `makechan64()`, `makechan()`, `chansend()`, `chanrecv()`, and `closechan()` for the underlying data structure, runtime panics, capacity checks, and the separate blocking path for `nil` channels.
3. The Go Authors. [Go Runtime Source Code — select.go](https://go.dev/src/runtime/select.go). The treatment of `nil` channels in `selectgo()` shows how cases are evaluated for readiness and disabled dynamically.
4. Tapir Liu. [How to Gracefully Close Channels](https://go101.org/article/channel-closing.html). Go 101. The section on the Channel Closing Principle gives the rule cited here and describes its limits and more general conditions for safe closure.
5. Sameer Ajmani. [Go Concurrency Patterns: Pipelines and cancellation](https://go.dev/blog/pipelines). The Go Blog, March 13, 2014. The discussion here of closing responsibility, coordination among senders, and goroutine leaks and their memory costs draws on this article.
6. The Go Authors. [Effective Go](https://go.dev/doc/effective_go). See Allocation with new and Concurrency for the useful zero value and the use of communication to synchronize concurrent code.
7. C. A. R. Hoare. [Communicating Sequential Processes](https://doi.org/10.1145/359576.359585). Communications of the ACM, 21(8), 666–677, August 1978. DOI 10.1145/359576.359585. The foundational CSP paper describes the theory behind message passing and blocking communication between processes.
