---
title: "图解分布式系统原理"
oneLiner: "Trace sends and receives in sequence diagrams to see what snapshots, replication, and partition migration must preserve."
prerequisites: "Basic knowledge of network requests and database operations, including the distinction between local state and messages in transit."
readingApproach: "Hide the final snapshot diagram in Chapter 3 and list the messages in transit. Then add concurrent writes to the migration sequence in Figure 6.15."
sourceDigest: "47eb869616178c602ca6dab851e7fdc28b81615200514f0d152161712d17047a"
---

## Book Abstract

Node A records x as 1 and node B records y as 2. Would those two values suffice to restore the system? The diagram in Chapter 3 includes a message from B instructing A to set x to 10. B has already sent it when it records its state. A has yet to receive it when it records its own. Restoring only the two values would silently discard an update.

The series begins with assumptions about networks, nodes, and time. Readers follow message arrows to order events and then consider what clients observe when replicas lag. The consensus chapter shifts attention to how Paxos chooses a proposal and how Raft replicates a log. The final chapters examine where data resides and how participants coordinate a transaction across machines.

The diagrams reward comparing apparently similar procedures step by step. Both leader-based replication and partition migration can start with a full snapshot and catch up on subsequent changes. Figure 6.15 adds a routing switch for migration. Even after the destination catches up, clients with stale routing information may still send writes to the source. Covering part of a diagram and predicting the next step exposes assumptions about which messages have arrived. This entry covers the author’s public blog draft. The introductory note explains that the separately typeset column edition adds a preface, a table of contents, and references.

## Mental Models

- **Read the arrows**: Separate sends from receives and mark messages in transit at each cut.
- **Change observers**: Draw client results beside replica progress to explain gaps between them.
- **Interrupt migration**: Insert writes between copying, catch-up and rerouting. Which node accepts each one?

## Core Theses

- **Timestamp limits**: Logical clocks advance with local steps and message exchanges. Comparing two Lamport timestamps alone cannot establish a causal link between the events.
- **Messages in transit**: Snapshot markers delimit messages in FIFO channels. After saving local state, a node records ordinary messages arriving on each incoming channel until that channel’s marker arrives.
- **Session progress**: Monotonic reads constrain successive observations by one client. Switching replicas should preserve the progress that client has already seen.
- **Hot ranges**: Range partitioning keeps neighboring keys together for scans. Steadily increasing keys can also concentrate writes in the last partition.

## Chapter Guide

1. **Chapter 1 — Introduction to Distributed Systems**: Scaling and fault tolerance motivate coordination across machines.
2. **Chapter 2 — Distributed System Models**: Specify node, link and timing assumptions to bound possible failures.
3. **Chapter 3 — Time and Order in Distributed Systems**: Order events with logical clocks and capture processes and channels in snapshots.
4. **Chapter 4 — Replication**: Trace write propagation to explain lag and read guarantees.
5. **Chapter 5 — Consensus Algorithms**: Compare proposal selection in Paxos with log replication in Raft.
6. **Chapter 6 — Partitioning**: Compare key placement strategies and follow data movement through cutover.
7. **Chapter 7 — Transactions**: Examine isolation under concurrency and atomicity across participants.
