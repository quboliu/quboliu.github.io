---
title: "Principles of Eventual Consistency"
oneLiner: "Separate visibility, conflict resolution, and propagation to prove which guarantees a replication protocol provides."
prerequisites: "Familiarity with sets, binary relations, first-order logic, and message passing between processes."
readingApproach: "Draw a concurrent history for the register in Chapter 1, then check the counter in Figure 6.5 against the specifications in Chapter 4."
sourceDigest: "d6f976e980936af747d516f01aadfd79dbb5545bf05b28592bba452007703d3c"
---

## Book Abstract

Two disconnected replicas each increment a counter from zero and read one. If both settle permanently on one after reconnecting, they agree but have lost an update. Burckhardt asks what each operation may return. A read that sees both increments must return two under the specification of a counter.

Chapter 1 compares two registers. One contacts a central server for every read and write. The other completes operations locally and propagates updates later. To describe the outcomes that the second design permits, Burckhardt extends a history of client observations into an event graph. Visibility and arbitration relations supply the context in which the data type’s rules determine each return value.

Chapter 6 develops several counter protocols. Reliable broadcast can carry individual increment notifications. Peers that repeatedly exchange state need a way to avoid double counting. In Figure 6.5 each replica increments only its own component of a vector. Recipients merge vectors by taking the maximum in each position and sum the components on a read. The same information can arrive along two paths and still count once. Chapter 9 establishes limits on sequential consistency during partitions under explicit assumptions about data types and availability. Chapter 10 returns to the protocols to prove their guarantees. The same definitions support both kinds of argument. Estimating replication lag in a deployment requires additional evidence about the network and workload.

## Mental Models

- **Reason backward**: Start with a read result and seek a set of visible events that explains it.
- **Vary the explanation**: Hold the history fixed while trying different visibility relations and arbitration orders.
- **Extract a witness**: Map message propagation and local transitions to an abstract execution and check each obligation.

## Core Theses

- **Read context**: Visibility determines which updates contribute to a read. Two reads can draw on different subsets of the same history.
- **Conflict resolution**: Arbitration supplies a common order for resolving conflicting writes. A register can choose the last visible write in that order.
- **Propagating dependencies**: Causal consistency preserves dependencies between operations. When a write depends on an earlier update observed by its author, propagating the result must account for that update too.
- **Convergence deadlines**: Eventual visibility limits how many later operations can miss an update. It gives no deadline in seconds for replicas to catch up.

## Chapter Guide

1. **Chapter 1 — Introduction**: Compare response and visibility in centralized and local registers.
2. **Chapter 2 — Preliminaries**: Represent operations and relations with sets, functions and event graphs.
3. **Chapter 3 — Consistency Specifications**: Extend histories into abstract executions to define specification satisfaction.
4. **Chapter 4 — Replicated Data Types**: Extend sequential semantics to compute results from visible operations.
5. **Chapter 5 — Consistency**: Compare eventual, causal and stronger guarantees by their dependency and ordering constraints.
6. **Chapter 6 — Implementations**: Counters and stores illustrate operation propagation and state exchange.
7. **Chapter 7 — Concrete Executions**: Extract observable histories from transitions and trajectories, including infinite runs.
8. **Chapter 8 — Protocols**: Role automata and transport guarantees give protocol pseudocode operational meaning.
9. **Chapter 9 — Implementability**: Specify progress conditions and examine consistency limits under partitions.
10. **Chapter 10 — Correctness**: Develop proofs for epidemic, broadcast and global-sequence protocols.
11. **Chapter 11 — Related Work**: Compare consistency terminology across databases, shared memory and distributed algorithms.
12. **Chapter 12 — Conclusion**: Revisit the argument connecting data type specifications to protocol verification.
