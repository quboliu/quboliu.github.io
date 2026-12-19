---
title: "C++ Concurrency in Action"
oneLiner: "A contested stack operation connects the design of concurrent interfaces to memory ordering, object lifetime, and the division of work among threads."
prerequisites: "Ability to read C++ templates, references, smart pointers, destructors, and exception handlers."
readingApproach: "Draw the interleaving in Chapter 3, then mark who can still access a removed node in the implementations in Chapters 6 and 7."
sourceDigest: "5670725edbb3b377797b62456f36e62e86730c04cdbc849595c2f9c2109fe729"
---

## Extended Abstract

Every member function of a stack takes a lock, yet two threads can still retrieve the same value. Both read the top element and save a copy before either calls the function that removes it. Each then removes one element. The second value disappears without reaching either caller. Anthony Williams uses this failure to ask which steps the caller considers a single operation before deciding what a lock should protect.

From starting a thread to joining it, the program must keep track of who still uses a piece of data. A mutex restricts simultaneous access, a condition variable lets a thread wait for data, and a future delivers a result or exception to the requester. The memory model then gives precise conditions under which one thread can observe another’s writes. Those conditions guide the design of both locked and lock-free structures.

The book revisits stacks and queues several times. Even after combining retrieval and removal, a copy that throws can cost the caller an element. A lock-free implementation must also account for readers still examining the old node. Following these failures explains why a successful pointer update leaves a separate reclamation problem.

## Key Pillars

- **Thread lifetime** places a deadline on borrowed access. A local object passed by reference must survive until the worker finishes using it.
- **Conditional waiting** separates waking from checking. After reacquiring the lock, the thread tests a predicate to establish that an element is still available.
- **Release and acquire** can make earlier writes visible. The argument depends on identifying which published value the acquiring operation observed.
- **Work stealing** lets idle workers take tasks from other queues, spreading the load when subtasks take uneven amounts of time.

## Distinctive Value & Scope

Readers experienced in sequential programming can examine interface races and memory visibility in the same implementation. The second edition reaches the parallel algorithms of C++17. Later facilities such as automatically joining threads with stop tokens need a separate reference.
