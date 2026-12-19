---
title: "Principles of Eventual Consistency"
oneLiner: "Separate visibility, conflict resolution, and propagation to prove which guarantees a replication protocol provides."
prerequisites: "Familiarity with sets, binary relations, first-order logic, and message passing between processes."
readingApproach: "Draw a concurrent history for the register in Chapter 1, then check the counter in Figure 6.5 against the specifications in Chapter 4."
sourceDigest: "bc0ca8d59fba864fc3d5311020856dc4f6726044ec94242777c03bce8ece384d"
---

## Extended Abstract

Two disconnected replicas each increment a counter from zero and read one. If both settle permanently on one after reconnecting, they agree but have lost an update. Burckhardt asks what each operation may return. A read that sees both increments must return two under the specification of a counter.

Chapter 1 compares two registers. One contacts a central server for every read and write. The other completes operations locally and propagates updates later. To describe the outcomes that the second design permits, Burckhardt extends a history of client observations into an event graph. Visibility and arbitration relations supply the context in which the data type’s rules determine each return value.

Chapter 6 develops several counter protocols. Reliable broadcast can carry individual increment notifications. Peers that repeatedly exchange state need a way to avoid double counting. In Figure 6.5 each replica increments only its own component of a vector. Recipients merge vectors by taking the maximum in each position and sum the components on a read. The same information can arrive along two paths and still count once.

## Key Pillars

- **Visibility** determines which updates contribute to a read. Two reads can draw on different subsets of the same history.
- **Arbitration** supplies a common order for resolving conflicting writes. A register can choose the last visible write in that order.
- **Causal consistency** preserves dependencies between operations. When a write depends on an earlier update observed by its author, propagating the result must account for that update too.
- **Eventual visibility** limits how many later operations can miss an update. It gives no deadline in seconds for replicas to catch up.

## Distinctive Value & Scope

Chapter 9 establishes limits on sequential consistency during partitions under explicit assumptions about data types and availability. Chapter 10 returns to the protocols to prove their guarantees. The same definitions support both kinds of argument. Estimating replication lag in a deployment requires additional evidence about the network and workload.
