---
title: "Distributed Algorithms"
oneLiner: "Vary the assumptions about delays and failures to identify exactly where proofs of election, mutual exclusion, and consensus depend on them."
prerequisites: "Discrete mathematics, graph theory, asymptotic analysis, and experience proving invariants by induction."
readingApproach: "Practice with ring election in Chapter 3, then mark the timing assumptions in the consensus arguments in Chapters 6, 21, and 25."
sourceDigest: "8e2f97e12d3806ecdd83a8109b235a224868225d4aaeb3f030752bd7dffcc70c"
---

## Extended Abstract

Each processor in a ring has a distinct identifier and can communicate only with its neighbors. How can exactly one declare itself leader? In Chapter 3 the LCR algorithm sends identifiers around the ring in one direction. Each stops when it meets a larger one. Only the maximum returns home. Counting the edges traversed by all candidates takes more work because it depends on their arrangement.

Lynch begins with rounds in synchronous networks. She then removes the common rhythm and uses input/output automata to describe asynchronous systems. A shared memory access and a message delivery each have precise rules. The final part restores timing constraints selectively to determine which ones suffice for progress despite failures.

Consensus connects all three parts. A synchronous algorithm can take stock of incoming messages at the end of a round. An asynchronous process cannot tell from elapsed time alone whether a silent peer has crashed. Lynch narrows the view to one process, constructs two executions it cannot distinguish, and asks whether the same decision could be correct in both.

## Key Pillars

- **Message complexity** depends on when candidates drop out. With identifiers decreasing in the direction of travel, many cross much of the ring before elimination. The message count can grow quadratically.
- **Fairness** limits what a scheduler can postpone indefinitely. Proving eventual entry into a critical section requires spelling out which processes get opportunities to act.
- **Bivalence** means that continuations leading to either decision value remain possible. The asynchronous consensus impossibility proof shows how a schedule can preserve that choice indefinitely.
- **Partial synchrony** can allow timing bounds to hold only after an unknown interval. A protocol must prevent conflicting decisions throughout that interval and can exploit the bounds later to make progress.

## Distinctive Value & Scope

Presenting algorithms and lower bounds in the same model helps separate the costs of one design from those inherent in a problem. The book counts rounds, steps, and messages. Tail latency on a physical network requires separate measurement.
