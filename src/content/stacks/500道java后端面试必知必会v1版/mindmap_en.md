# **500 Essential Java Backend Interview Questions**

## Testing Language Rules with Counterexamples

### References and Objects
- A `final` reference still permits appends to its `StringBuffer`
- Mutate a nested object after a shallow copy to reveal shared references

### Hash Table Lookup and Growth
- When `get` returns `null`, `containsKey` distinguishes a stored null from a missing key
- The **equality contract** requires equal keys to share a hash code
- A `JDK 8` `HashMap` splits each bucket on one additional bit when capacity doubles

### Type Information and Reflection
- Different parameterizations typically share one runtime class after erasure
- Reflection can recover generic signatures retained on field declarations

## Runtime Behavior Under Load

### Thread Pool Admission
- At core size the pool tries to queue each task before adding another worker
- An unbounded queue can turn traffic bursts into long waits

### Visibility and Atomicity
- `volatile` provides visibility while increment still involves a read, modification and write
- Use `AtomicInteger.incrementAndGet` to prevent lost counter updates

### Object Liveness
- Trace strong references from `GC Roots` to identify live objects
- A static collection can keep obsolete entries reachable indefinitely

## Tracing a Request Through the Stack

### Connection and Dispatch
- One `TCP` connection can carry several `HTTP` requests
- `DispatcherServlet` consults handler mappings to locate the controller

### Container and Proxy Boundaries
- **Singletons** share instance fields, so keep request data local
- Direct self-invocation can bypass a `Spring` transaction proxy

### From Method to Result Set
- `MyBatis` resolves a mapper method and parameters into executable `SQL`
- A `resultMap` associates result columns with object properties

## Failure Boundaries in Data Systems

### Access Paths and Isolation
- Use `EXPLAIN` to inspect which composite index columns participate in lookup
- Interleave two transactions to distinguish snapshot reads from locking reads

### Cache Failure Modes
- Briefly cache negative results to limit **cache penetration** from requests for absent keys
- Stagger `TTL` values to soften a **cache avalanche** from synchronized expiry

### Acknowledgments and Redelivery
- A crash between database commit and acknowledgment can trigger duplicate processing
- Commit a unique business key with the update to detect redelivery
- Route related messages to one partition by business key to share a local order

### Notifications and Writes in a Coordination Service
- After a one-shot watch fires, reread current state and register another watch
- `ZooKeeper` cannot commit new writes without a majority
