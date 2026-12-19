# **Learning Software Architecture from Scratch**

## Constraints That Change the Decision

### Sizing Qianlang Weibo
- Ten million daily writes accompany a hundred million reads, a tenfold difference
- Divide by `86,400` for about 116 writes and 1,157 reads per second
- After estimating peaks at triple the average, the team prioritizes reliable delivery

### Sources of Complexity
- Identify which performance, availability, or extensibility constraint affects the business
- Compare staffing, cost, and security requirements across every candidate

### Suitability, Simplicity, and Evolution
- **Suitability** depends on the team’s ability to diagnose and repair failures
- **Simplicity** includes the cost of development, validation, and recovery
- **Evolution** needs a plan for adding a storage group when capacity runs out

## Bottlenecks and Failure Propagation

### Storage and Computation
- Read replicas share queries while sharding distributes writes and storage demands
- Simultaneous cache expiry can flood the backing database
- `Reactor` reports readiness and `Proactor` delivers asynchronous completion

### Tracing Failure to the User
- Use `FMEA` to connect failure modes with affected operations and detection methods
- During partitions, `CAP` illustrates the cost of rejecting requests or allowing stale reads
- Failover needs an authority to declare failure and a node to take writes

### What Can the Interface Still Deliver?
- Rate limits and queues control admission under load
- Circuit breakers pause failing calls and reduced service preserves critical operations

## How Changes Propagate

### Boundaries of Responsibility
- Layer dependencies reveal how far a change can travel
- A **microkernel** accommodates replaceable rules through a stable extension interface

### Service Boundaries and Restructuring
- `SOA` addresses enterprise integration while finer services add operational responsibilities
- Plan the technical migration sequence alongside responsibilities across teams

## The Six-Person Team’s Queue Decision

### Three Candidates under Common Criteria
- `Kafka` requires operational expertise and custom storage adds recovery testing
- Existing `MySQL` expertise and sufficient capacity favor the database option

### Turning the Choice into a Design
- Specify message and log tables and trace delivery state through failover
- Define how to add groups and expand when demand warrants it
