---
title: "Is Parallel Programming Hard, And, If So, What Can You Do About It?"
oneLiner: "Counters and shared data structures put the correctness and scalability of parallel algorithms to the test."
prerequisites: "Ability to read multithreaded C and reason about pointers, mutexes, and scheduling."
readingApproach: "Try the counting quizzes, then impose a hard limit on one implementation and identify the operations that require coordination."
sourceDigest: "1fa4521e93eaca049e6cdb0665d611f8f063fadd5d23a97522ea70080cc91668"
---

## Extended Abstract

How many cores can a single counter keep busy? If every increment competes for the same cache line, adding cores can simply add waiting time. This volume edited by Paul McKenney first asks what the count will be used for. Occasionally inspecting traffic statistics places very different demands on a reading from deciding whether to allocate another unit of a scarce resource.

Starting with the hardware cost of communication, the book progressively gives individual threads more independent work. Local counters make updates cheap and transfer effort to the thread collecting totals. A strict global limit introduces another problem. Who distributes unused allowances and who can reclaim them? The chapters on locking, ownership, and deferred processing keep asking which parties need to agree immediately and which can wait.

Quick Quizzes interrupt the code to change an assumption. Suppose a thread holding local state exits. Which objects can the remaining threads still reach? Chapters on testing examine ways to expose rare interleavings, while formal verification lets readers examine the possible orders of execution in a simplified model.

## Key Pillars

- **Partitioning** gives threads their own data to modify repeatedly, cutting the number of times a cache line must travel between processors.
- **Lock granularity** affects both available parallelism and the difficulty of reasoning about it. Operations spanning partitions also need an order for acquiring locks.
- **Deferred reclamation** separates removal of a shared reference from freeing memory, giving readers who already hold the old pointer time to finish.
- **Memory ordering** constrains the combinations of updates other processors can observe. Publishing a pointer requires making initialization visible to readers as well.

## Distinctive Value & Scope

This revision is particularly useful for examining assumptions in shared memory algorithms. Many examples rely on kernel facilities and low-level synchronization primitives. Moving them into an application calls for another check against the target language’s memory model and measurements under a representative workload.
