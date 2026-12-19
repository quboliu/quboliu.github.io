# **Distributed Algorithms**

## Defining Admissible Executions

### What Counts as a Step
- Synchronous rounds delimit sending, receiving and local state updates
- **I/O automata** compose through shared actions and expose behavior through external traces
- Asynchronous models specify atomic steps for object accesses and message deliveries

### Safety and Liveness
- A finite execution prefix can violate **safety** and inductive invariants can rule out violations
- **Liveness** rules out indefinite delay under explicit scheduling fairness assumptions

## Propagating Local Information

### Election on a Ring
- `LCR` sends distinct identifiers one way and larger identifiers eliminate smaller candidates
- Only the maximum identifier returns home, yielding exactly one leader
- Decreasing identifiers in the travel direction can cost `Θ(n²)` messages

### Synchronous Graph Algorithms
- Round-by-round expansion reveals unweighted distance through first arrival
- Count rounds and messages separately against lower bounds in the same model

### Simulating Rounds Asynchronously
- A **synchronizer** uses control traffic to establish safe delivery before advancing rounds
- Account separately for extra steps and messages when simulating memory or networks

## Shared State and Global Observation

### Mutual Exclusion and Resource Allocation
- Prove mutual exclusion first and then examine progress for waiting processes
- Identify conflicting requests by the resources their demand sets share

### Atomic Objects and Logical Time
- Order overlapping operations consistently with real-time precedence and the sequential specification
- Local order and message delivery induce a causal partial order on events

### Consistent Global Snapshots
- A **consistent cut** includes the matching send for every included receive
- Combine process states and in-flight messages to detect **stable properties** that persist once true

## Limits of Consensus Under Failures

### Requirements on Decisions
- Correct processes must eventually agree on a decision satisfying the input constraints
- `k`-set agreement bounds distinct decisions while approximate agreement bounds numerical spread

### Link Loss and Process Crashes
- In coordinated attack, even the last acknowledgment can vanish, so another round leaves uncertainty
- Synchronous rounds give processes a boundary for counting messages received

### Indistinguishability and Bivalence
- **Indistinguishable** local histories can hide whether a silent process crashed or merely lagged
- A bivalent state admits both outcomes and scheduling can keep the choice open
- `FLP` rules out guaranteed deterministic consensus termination under full asynchrony with one possible crash

### Restoring Timing Bounds
- **Partial synchrony** may impose timing bounds only after an unknown stabilization time
- Prevent conflicting decisions throughout and exploit eventual bounds to make progress
