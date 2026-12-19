# **Cloud Native Go (2nd Ed.)**

## A Write Within One Process

### From Request to Key-Value Operation
- The `HTTP` handler extracts a key and value before invoking the store
- An interface separates transport details from storage logic so backends can change

### Concurrency and Operation Logs
- An `RWMutex` admits concurrent readers and gives writers exclusive map access
- A channel feeds operations to a logger in receive order

### Conditions for Accepting a Command
- **Authentication** identifies the caller and **authorization** checks permission to modify a resource
- Validate input for its destination and bind query values separately from instructions

## Service Coordination Under Failure

### Timeouts, Retries and Circuit Breakers
- A **timeout** ends local waiting even if the remote write already took effect
- Check whether replaying an operation can repeat its effects
- Open the circuit after repeated failures and probe recovery with limited requests

### Configuration and Instance Replacement
- Externalize configuration and dependencies so instances can be replaced
- Service discovery resolves stable names to changing instances
- Before scaling out, determine how new instances obtain existing state

### Evidence Behind a Slow Request
- Health checks assess readiness while metrics expose the latency distribution
- Correlate logs with traces by request ID to locate the slowest dependency

## Write Ordering Across Replicas

### The Reach of a Local Lock
- Opposite local write orders can leave two locked maps with different values
- Synchronous replication delays acknowledgment while asynchronous replicas can serve stale values

### From Command Commit to Application
- Handlers encode commands and delegate log ordering to `Raft`
- After commit, the state machine’s `Apply` decodes the command and updates the map
- **Deterministic execution** turns identical starting states and command sequences into matching results

### What the Example Demonstrates
- Compare direct writes with log submission to locate the actual state change
- Joining an existing cluster, persisting state and restoring it remain unfinished
