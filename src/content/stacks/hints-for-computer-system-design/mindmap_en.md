# **Hints for Computer System Design**

## Functionality and Interface Promises

### Which Behaviors Must Last
- A **minimal contract** leaves room to replace an implementation later
- Client reliance on incidental behavior can turn convenience into a compatibility burden

### Hiding Mechanisms and Preserving Choice
- Hiding implementation details reduces the state a caller must understand
- Let callers express choices when they know something the implementation cannot infer

### When Hints Seem to Conflict
- Recover the workload and failure assumptions behind each hint
- Evaluate one change against functionality, speed, and fault tolerance

## Speed Through Avoided Work

### Common and General Paths
- Give the **common case** a specialized path that keeps frequent operations cheap
- Keep a general implementation for inputs the fast path cannot handle
- Recount how often each path runs when the workload changes

### When a Hint Pays
- A stale **hint** needs a reliable way to recompute the answer after a failed check
- With hit rate `p` and recomputation cost `C`, expected savings are `p × C` per lookup
- Average validation and maintenance costs should stay below that saving

### Line Layout in the Bravo Editor
- Record the last character displayed and the furthest character examined
- Editing the next line’s opening can change the preceding line break
- Invalidate by **actual input dependencies** to recompute only affected lines

## Failure Scope and Recovery Cost

### Containing Failure
- List the state a failing component can change to estimate the damage
- Limit shared state so unrelated work can continue during a local failure

### A Trustworthy Recovery Point
- Preserve a usable **checkpoint** as a known state for recovery
- Replay subsequent logged updates in order to recover intervening work

### How Long Copies May Disagree
- Mailing list replicas can disagree on membership while updates propagate
- Judge tolerable delay by the consequences of missed or unwanted mail
