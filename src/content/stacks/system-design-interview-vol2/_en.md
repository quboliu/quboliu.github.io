---
title: "System Design Interview"
subtitle: "An Insider’s Guide (Volume 2)"
oneLiner: "Reservations, payments, and order matching reveal how duplicate requests, unknown outcomes, and conflicting order affect correctness."
prerequisites: "Working knowledge of database transactions, message queues, and distributed systems."
readingApproach: "Read Chapters 7, 11, and 12 together. Diagram recovery from duplicate bookings, payment timeouts, and interrupted wallet transfers."
sourceDigest: "0e3c9041bcddbc7ec1cf9f3b6c5a8d8b536885965e69e39e3233ced30830e683"
---

## Extended Abstract

A customer sees no confirmation after paying. What happens if they press the button again? The original request may never have arrived, or the charge may have succeeded and the response disappeared in transit. Both look identical to the client. Volume 2 asks designers how a service can recognize the same operation and where it can turn to establish the outcome.

Early location services contrast nearby businesses with friends on the move, showing how update frequency shapes indexing and communication. Message queues, monitoring, and ad click aggregation introduce questions of event order and time. Hotel reservations, payments, digital wallets, and a stock exchange demand increasingly precise accounts of how concurrent operations take effect.

Hotel bookings expose two easily confused problems. One person double-clicks and submits the same reservation twice. Two people compete for the last room with distinct reservations. A reservation identifier can catch the first case. The second still requires concurrency control when inventory changes. Running both scenarios through the same sequence diagram reveals exactly how far each guarantee extends.

## Key Pillars

- **Spatial indexes** narrow the candidate area before distance calculations. A query near the edge of a grid cell also needs to examine neighboring cells.
- **Idempotency keys** preserve business identity across retries. The recipient needs a record of previous processing to recognize an operation that has already taken effect.
- **Reconciliation** compares internal transactions with a payment provider’s records to uncover missing notifications and disagreements about status.
- **A sequencer** establishes an order for commands entering the matching system. Processing and replay after a failure can then follow the same ordering decisions.

## Distinctive Value & Scope

The volume turns abstract consistency requirements into business records that a reader can inspect. Trace a failure and ask what evidence each participant holds. The financial examples explore system design. An actual integration also depends on the institution’s interface agreements, settlement procedures, and compliance requirements.
