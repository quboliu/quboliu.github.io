---
title: "Distributed Algorithms"
oneLiner: "Vary the assumptions about delays and failures to identify exactly where proofs of election, mutual exclusion, and consensus depend on them."
prerequisites: "Discrete mathematics, graph theory, asymptotic analysis, and experience proving invariants by induction."
readingApproach: "Practice with ring election in Chapter 3, then mark the timing assumptions in the consensus arguments in Chapters 6, 21, and 25."
sourceDigest: "cedb11d07937ebca9bfd3f11fe52e4d4f08704d0b3d3251f81b27d96423b6632"
---

## Book Abstract

Each processor in a ring has a distinct identifier and can communicate only with its neighbors. How can exactly one declare itself leader? In Chapter 3 the LCR algorithm sends identifiers around the ring in one direction. Each stops when it meets a larger one. Only the maximum returns home. Counting the edges traversed by all candidates takes more work because it depends on their arrangement.

Lynch begins with rounds in synchronous networks. She then removes the common rhythm and uses input/output automata to describe asynchronous systems. A shared memory access and a message delivery each have precise rules. The final part restores timing constraints selectively to determine which ones suffice for progress despite failures.

Consensus connects all three parts. A synchronous algorithm can take stock of incoming messages at the end of a round. An asynchronous process cannot tell from elapsed time alone whether a silent peer has crashed. Lynch narrows the view to one process, constructs two executions it cannot distinguish, and asks whether the same decision could be correct in both. Presenting algorithms and lower bounds in the same model helps separate the costs of one design from those inherent in a problem. The book counts rounds, steps, and messages. Tail latency on a physical network requires separate measurement.

## Mental Models

- **Restrict the observer**: Hide other processes and seek two locally identical histories requiring different decisions.
- **Split the proof**: Look for a finite prefix violating safety and an infinite execution postponing progress.
- **Compare by simulation**: Translate actions between models and count the extra time and messages separately.

## Core Theses

- **Ring election costs**: Message complexity depends on when candidates drop out. With identifiers decreasing in the direction of travel, many cross much of the ring before elimination. The message count can grow quadratically.
- **Conditions for progress**: Fairness limits what a scheduler can postpone indefinitely. Proving eventual entry into a critical section requires spelling out which processes get opportunities to act.
- **Delaying a decision**: Bivalence means that continuations leading to either decision value remain possible. The asynchronous consensus impossibility proof shows how a schedule can preserve that choice indefinitely.
- **Timing bounds**: Partial synchrony can allow timing bounds to hold only after an unknown interval. A protocol must prevent conflicting decisions throughout that interval and can exploit the bounds later to make progress.

## Chapter Guide

1. **Chapter 1 — Introduction**: Frame distributed tasks as constraints on allowed executions.
2. **Chapter 2 — Modelling I: Synchronous Network Model**: Rounds order message transmission, reception and state changes.
3. **Chapter 3 — Leader Election in a Synchronous Ring**: Compare identifier propagation strategies with lower bounds on election messages.
4. **Chapter 4 — Algorithms in General Synchronous Networks**: Construct breadth-first trees, shortest paths and minimum spanning trees on general graphs.
5. **Chapter 5 — Distributed Consensus with Link Failures**: The coordinated attack problem exposes uncertainty when the last message disappears.
6. **Chapter 6 — Distributed Consensus with Process Failures**: Compare agreement and round complexity under different process failures.
7. **Chapter 7 — More Consensus Problems**: Vary decision requirements across k-agreement, approximate agreement and database commit.
8. **Chapter 8 — Modelling II: Asynchronous System Model**: Define composition, traces and fairness with input/output automata.
9. **Chapter 9 — Modelling III: Asynchronous Shared Memory Model**: Specify atomic steps for processes interacting through shared objects.
10. **Chapter 10 — Mutual Exclusion**: Prove exclusive access and progress for waiting processes separately.
11. **Chapter 11 — Resource Allocation**: Generalize a single critical section to competing requests for sets of resources.
12. **Chapter 12 — Consensus**: Ask whether shared reads and writes suffice for agreement despite process stops.
13. **Chapter 13 — Atomic Objects**: Relate overlapping operations to atomic actions satisfying a sequential specification.
14. **Chapter 14 — Modelling IV: Asynchronous Network Model**: Model processes and channels independently without common rounds.
15. **Chapter 15 — Basic Asynchronous Network Algorithms**: Study how variable delivery order affects distributed graph computations.
16. **Chapter 16 — Synchronizers**: Exchange control messages to determine when another simulated round can begin.
17. **Chapter 17 — Shared Memory versus Networks**: Measure the cost of simulating each communication model in the other.
18. **Chapter 18 — Logical Time**: Derive a partial order from local actions and message delivery.
19. **Chapter 19 — Consistent Global Snapshots and Stable Property Detection**: Combine process and channel states to detect properties that persist once true.
20. **Chapter 20 — Network Resource Allocation**: Coordinate conflicting resource requests through message exchange.
21. **Chapter 21 — Asynchronous Network Computing with Process Failures**: Indistinguishable executions expose obstacles to terminating consensus.
22. **Chapter 22 — Data Link Protocols**: Build reliable delivery over unreliable communication channels.
23. **Chapter 23 — Modelling V: Partially Synchronous System Models**: Introduce bounds on process speeds and communication delays.
24. **Chapter 24 — Mutual Exclusion with Partial Synchrony**: Explore how timing information affects entry into a contested critical section.
25. **Chapter 25 — Consensus with Partial Synchrony**: Separate requirements for agreement from timing assumptions needed for eventual decisions.
