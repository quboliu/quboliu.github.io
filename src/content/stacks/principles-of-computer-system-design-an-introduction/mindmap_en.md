# **Principles of Computer System Design: An Introduction**

## Contracts Between Modules

### Components and Abstraction
- Memories hold state, interpreters perform operations and links carry messages
- **Layering** lets callers rely on contracts while lower layers change implementations

### Names and Bindings
- Namespace, starting context and binding time determine what a name denotes
- Changing a `DNS` record can move a service while clients still cache its old address

### Enforcing Modularity
- Clients invoke services by `RPC`, and `NFS` maps file operations to messages
- The kernel isolates memory with address spaces and multiplexes processors through scheduling
- **Access control** connects authentication, authorization decisions and enforcement on operations

## The Time Cost of Sharing

### Locality and Scheduling
- A **cache** exploits repeated access but misses still pay lower-layer costs
- Disk scheduling can shorten seeks while redistributing individual waits

### Saturation and Queues
- Response time includes both queueing delay and service time
- With variable arrivals and service, waits climb sharply near saturation

### Packet Networks
- Routing chooses each hop while endpoints must establish delivery outcomes
- Flows share bottlenecks and congestion feedback prompts senders to slow down

## How Failures Cross Boundaries

### From Fault to Failure
- A fault can create an internal error that becomes a failure at the interface
- **Redundancy** masks some failures, but shared power can disable several replicas together

### The Missing Reply
- A request may take effect even though the client sees a timeout
- Use stable request IDs for duplicate detection or make retries idempotent

## What State Observers Should See

### Two Questions About Atomicity
- Recovery logs can give interrupted updates **all-or-nothing** effects
- **Before-or-after atomicity** makes interleaved operations appear serial

### Caches and Remote Copies
- Invalidate obsolete copies or propagate new values to maintain cache coherence
- Independent writes during disconnection require conflict detection and reconciliation on reunion
