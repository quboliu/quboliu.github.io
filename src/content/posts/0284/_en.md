---
sourceDigest: "1f4eb2fb29b12c577398d9c7072eaa7fc7896a6a238ee9d88ba241509f8e2ad9"
title: "Go Memory Allocation, Part 1 — Building Intuition for Pages, Size Classes, and Spans"
tags: ["Go", "memory allocation", "runtime"]
description: "How Go’s allocator uses pages, fixed-size slots, and spans to allocate small objects."
---

## **Building an intuition for Go’s memory allocator**

### **Memory layout — pages on the supply side**

A running Go program is a process. The Go runtime and allocator work within that process’s user-space virtual address space.

On Linux and macOS, Go uses memory mappings to request memory from the operating system instead of growing a traditional heap with `brk`. It uses this memory for heap objects and ordinary goroutine stacks.

Go organizes the virtual memory it requests around two sizes. On mainstream 64-bit Linux and macOS systems, an arena is 64 MB and a page is 8 KB, so an arena contains 8,192 Go pages. Go and the OS kernel divide memory into pages at different layers. The runtime still relies on the kernel’s pages underneath, and their size varies by platform and can differ from 4 KB.

That gives us the two basic units for dividing up virtual memory managed by the Go runtime, the arena and the page. There’s only so much we can do by subdividing the address space further.

### **Allocation demand — size classes on the demand side**

Now consider the programmer’s side. Go programs create objects of many sizes, and the ones that need heap storage can be hard to group. A natural approach is to bin them into discrete sizes. One goal of memory management is to reduce fragmentation, which matters especially when programs frequently allocate and reclaim small objects of different sizes.

Go’s largest slot is 32 KB, the size of a `[4096]int64` array. That’s enough to accommodate many common small objects.

Go defines 67 nonzero size classes up to 32 KB for small heap objects. What distinguishes each class is the size it allocates. Every object assigned to a class gets the same allocation size, which may leave some space unused. The small-object allocation path has a size limit of 32 KB minus the 8-byte malloc header. Think of buying clothes. If a small won’t fit and a large is a bit loose, you buy the large off the rack. To keep the terms clear, the object is what the program needs to store, and the slot is the fixed-size unit of memory that holds it. A size class groups slots by size. From the programmer’s side, then, we get slots and the classes that organize them.

How does Go choose those 67 classes? The aim is again to reduce fragmentation. Designing the classes means deciding how many slot sizes to offer and how large each should be, so allocations waste as little space as possible. Some space goes unused when an object’s size is rounded up to the slot size. There can also be leftover space when memory comes in units of 8 KB and the total is not an exact multiple of the slot size. We can skip the calculations here. They yield 67 slot sizes at or below 32 KB.

For an ordinary small-object allocation, set aside the special cases of zero-size objects and the tiny allocator. The runtime starts with the object’s size, adds the malloc header when needed, and rounds up to a size class. Conceptually, it then allocates one slot of that size. This tells us where the object gets its memory. How does the allocator hand out slots and reclaim them? That’s where spans come in.

### **Putting it into practice — spans**

At the bottom, the allocator provides memory in pages, in units of 8 KB. For an object of size x, we’ve chosen the smallest slot X that fits it and its malloc header when one is needed. How do we turn those 8 KB units into slots of size X? The allocator needs to give memory out and take it back, allocate concurrently with little locking, support garbage collector sweeping, and locate memory quickly.

One simple idea is to make each size class a long linked list with a slot at each node. That makes it hard to meet all of those needs efficiently at the same time.

Go introduces another unit called a span. To span is to stretch across something, like the distance across an outstretched hand. In Go, a span is a region of one or more pages that are consecutive in virtual address space. The underlying physical pages need not be contiguous.

Go computes the slot sizes when generating its size class table and hard-codes them. Each nonzero class has one span specification, with a fixed number of pages that is also hard-coded. The 67 classes therefore have 67 corresponding span specifications. A small-object span can be described by the pair (slot size, page count). Different slot sizes can have the same page count.

How is the page count for each class chosen? The guiding concern is wasted space. When generating size classes, Go first chooses the smallest page count that keeps the unused space at the end to at most one-eighth of the span. It then merges classes and adjusts slot sizes.

A span with a given slot size and page count can also be one of two kinds, depending on whether the garbage collector needs to scan the objects it contains for pointers. That gives us the triple (slot size, page count, whether the objects need pointer scanning). Go calls this classification `spanClass`. It makes scanning easier for the garbage collector.

That’s how pages, slots, size classes, and spans fit together and why Go uses each one.
