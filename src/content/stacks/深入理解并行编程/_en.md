---
title: "Is Parallel Programming Hard, And, If So, What Can You Do About It?"
oneLiner: "A removable device counter reveals how long an updater must wait for readers that may still be using old state."
prerequisites: "Ability to read C pointers and familiarity with threads, reader-writer locks, and I/O."
readingApproach: "Compare the device removal code in Chapters 4 and 9. Mark when new requests are refused and when old requests finish."
sourceDigest: "3952d0e8b4c0a8ae9f832774062c46a7f12141857cdcb86d3abba2513ad4d7e2"
---

## Extended Abstract

A device is about to be removed. The number of outstanding I/O operations reads zero. Is it safe to detach the device? Another thread might have just checked that the device is available and be about to increment the counter. That small interval turns an apparently simple statistics problem into a question about object lifetime.

This Chinese translation starts with the cost of moving data between processors and uses successive counters to distinguish the purposes of a reading. Threads can accumulate event statistics independently. Enforcing a resource limit requires coordination over allocation. For a removable device, the program must also prevent a dangerous interleaving between checking the removal flag and registering a request.

Chapter 4 protects that sequence with a reader-writer lock. Chapter 9 revisits the code using an RCU read-side critical section and a grace period. The remover first tells newcomers to stay out, then waits for threads that might have seen the old flag to leave their critical sections. Registered operations may still be in flight, so the count still matters. Each wait rules out a different hazard.

## Key Pillars

- **Local counters** distribute frequent writes across threads. Aggregation must account for who keeps the accumulated statistics when a thread exits.
- **Existence guarantees** let a program continue using an object after obtaining a reference. A successful lookup alone establishes its presence at one instant.
- **Read-side protection** covers the window from checking the flag to registering the request. That interval can be shorter than the full device operation.
- **Grace periods** give the remover a point after which earlier readers have finished the protected part of their access.

## Distinctive Value & Scope

The title page of the translation by Xie Baoyou, Lu Yang, and Chen Yu bears the date February 12, 2011. Repeated revisions of one example expose the cost of synchronization in both time and code complexity. Check versions separately for newer chapters and current kernel interfaces.
