# **Principles of Eventual Consistency**

## What Makes a Read Correct

### Two Disconnected Counter Replicas
- Starting at zero, both replicas perform `inc` once and each reads one
- If both settle on one, **replica convergence** still hides a lost increment
- A counter read that sees both increments must return two

### Client History and Abstract Execution
- A **history** records operations, return values and order within each session
- Extend a fixed history with relations that explain every observed result

## Visibility, Arbitration and Propagation

### Which Updates Are Visible
- `vis` determines the set of events available to each operation
- Two readers can see different subsets of one history

### How Conflicts Are Resolved
- `ar` supplies a common arbitration order for concurrent updates
- A register can select the last visible write, while a counter sums every visible increment

### How Dependencies Propagate
- **Causal consistency** requires readers who see a write to see its dependencies too
- **Eventual visibility** permits only finitely many later operations to miss a given update
- A delay estimate in seconds requires network and workload measurements

## From Local Operations to a Global Count

### Shipping Operations or Exchanging State
- Centralized registers contact a server per operation, while local replicas can reply before propagation
- Broadcasting increments requires protection against loss and duplicate counting
- Repeated state exchanges can deliver one update along several paths

### A Vector of Per-Replica Counts
- Each replica increments only its own component `v[i]`
- Componentwise `max` makes merging the same vector twice harmless
- Merging `[1,0]` and `[0,1]` yields `[1,1]`, whose components sum to two

## From Protocols to Proofs

### Constructing a Witness
- Compose role automata with transport rules to obtain concrete transitions
- Extract a history from the trace and map message delivery to visibility
- Check each return value and test propagation properties over infinite executions

### Limits of Implementability
- Fix data types and progress conditions before testing sequential consistency under partitions
- Prove the required guarantees separately for broadcast, epidemic dissemination and global sequencing
