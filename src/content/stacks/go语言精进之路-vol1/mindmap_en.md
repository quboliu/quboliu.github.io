# **Go Programming from Beginners to Masters, Volume 1**

## Designing for First Use

### Shared Conventions in Review
- Consistent layouts and names help readers locate entry points and dependencies
- Delegate layout to `gofmt` and focus review on semantics and scope

### Zero Values and Initialization
- Fields with **useful zero values** simplify construction of enclosing structs
- Append to a `nil` slice directly but initialize a `nil` map before writing

### Evaluation Time
- A short declaration with `:=` can shadow an outer variable
- `defer` evaluates arguments at registration and invokes the function on return

## What Remains Shared After Assignment

### Slice Descriptors
- Arguments copy the pointer, length, and capacity while sharing the same elements
- Reslicing a parameter leaves the caller’s slice length unchanged

### Appending and Reallocation
- With spare capacity `append` reuses the array and may overwrite neighboring elements
- When capacity runs out, later writes through the returned slice target a new array
- The **growth factor** is an implementation choice that can vary across releases

## Method Calls and Interface Assignment

### Receivers and Method Sets
- A pointer method call can implicitly take an addressable variable’s address
- Interface assignment checks the assigned type’s own **method set**

### Typed Nil Pointers
- A typed nil pointer in an `error` retains its type and compares unequal to `nil`
- Return `nil` directly on success to avoid a false error signal

### Small Interfaces in Composition
- Size the interface around methods its consumer actually calls
- A test double needs only those behaviors to replace the dependency

## Responsibility for Coordination and Failure

### Communication and Shared State
- Let the party that knows sending has finished close the channel
- Mutexes protect related updates and atomic operations suit independent state

### Errors That Guide Caller Decisions
- Propagate errors directly unless a decision needs a value, type, or behavior
- Return `error` for expected failures and reserve `panic` for exceptional conditions
