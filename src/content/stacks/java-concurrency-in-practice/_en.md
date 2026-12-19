---
title: "Java Concurrency in Practice"
oneLiner: "An integer factoring service exposes the rules for protecting shared state and leads into decisions about task submission, cancellation, and shutdown."
prerequisites: "Familiarity with Java classes, exceptions, collections, basic thread operations, and generic code."
readingApproach: "Compare the caches in Chapter 5. Draw two requests missing the same key, then inspect failure paths using the cancellation rules in Chapter 7."
sourceDigest: "467ac8dc3b296e04784c46821221c094074ad04b37fc58b00078c6c686187acf"
---

## Extended Abstract

An integer factoring service wants to cache the last number it received and the corresponding factors. Giving each field its own atomic reference makes individual reads and writes atomic. The service can still send one number’s factors to a caller who submitted a different number. The two fields describe a single computation, and that relationship determines how much state an update must protect.

The authors begin inside objects. Which data can stay within one thread, which objects can be shared after construction, and which operations must hold the same lock? At application scale the focus shifts to dependencies among tasks. Who runs a task, how long it waits, and how it cleans up after interruption all affect whether a service can shut down promptly. Later chapters examine deadlock, throughput, testing, and the Java memory model.

Chapter 5 repeatedly revises a cache for expensive computations. Locking the entire computation forces unrelated requests to queue. A concurrent map allows two requests to discover the same missing key. Storing a handle to the computation itself and using conditional insertion to select the worker lets subsequent callers wait for a result already in progress.

## Key Pillars

- **Safe publication** ensures that a thread receiving a reference can see the initialized state. Letting the reference escape during construction can undermine that guarantee.
- **Compound actions** require a common coordination policy. Another thread can invalidate a check in the gap before insertion.
- **Cooperative cancellation** depends on tasks responding to interruption. Code catching an interruption must decide whether to propagate the exception or restore interrupt status for its caller.
- **Thread starvation** can stall a bounded pool. If every worker waits for a subtask queued in that same pool, no worker can run those subtasks.

## Distinctive Value & Scope

Several flawed versions of one service expose the extra constraints needed when combining thread-safe components. The book’s treatment of executors and synchronizers supports reviews of shared state and task dependencies. Scheduling and diagnosing virtual threads requires more recent material.
