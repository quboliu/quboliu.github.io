# **Fenix Architecture**

## The Boundaries of a Book Purchase

### Can Three Updates Commit Together?
- One **local transaction** can debit the buyer, credit the seller, and reduce stock
- With separate services, inventory can time out after payment succeeds

### Two Outcomes behind a Timeout
- A request may never arrive or may commit before the reply disappears
- **Idempotency** requires the payment service to recognize retries by purchase ID
- Consult the payment record to establish whether a debit occurred

### What Compensation Changes
- A **refund** creates another visible entry in the ledger
- A database rollback cannot recall a purchase notification already sent

## Where a Request Gets an Answer

### Caching and Traffic Distribution
- Browsers and `CDN` nodes can answer directly, with freshness governed by refresh rules
- `DNS` directs requests to the site and a load balancer selects a backend

### Operation Semantics and Identity
- `RPC` exposes procedures while `REST` expresses operations through resources and methods
- Authentication identifies the caller and authorization checks access to this order

### Discovery and Distributed Decisions
- Service discovery resolves a dependency name to a changing set of instances
- `Gossip` spreads information among nodes while `Paxos` establishes agreement on a value

## Overload Protection and Diagnosis

### Who Multiplies the Load?
- Independent retries across layers can exhaust spare downstream capacity
- Rate limits curb new demand and **circuit breakers** allow recovery time

### From Metrics to a Single Order
- Aggregate metrics reveal rising latency and traces isolate the slow call
- Correlate service logs to reconstruct the sequence of a purchase

## Where Reliability Responsibilities Live

### Containers and Scheduling
- Images package dependencies and virtual networking connects isolated processes
- `Kubernetes` schedules by resource requests and matches storage claims to persistent volumes

### From Libraries to a Service Mesh
- The **control plane** distributes routing rules for proxies to enforce
- Compare deployment diagrams to see which components must change when retry policies evolve

### Testing Release Independence
- Identify the delivery problem that justifies splitting a service
- An interface that forces all callers to upgrade still couples releases
