# **Learning Go (2nd Ed.)**

## Value Semantics from the Caller’s Perspective

### What Can Change After Assignment
- Array assignment copies elements while a slice copy can reach the original array
- Copies of a map still share the same key-value data
- Pass a **pointer** when a function should replace the caller’s entire value

### Declarations and Function Boundaries
- Check whether an inner `:=` creates a new variable that shadows an outer error
- Return results alongside errors and use `defer` to schedule cleanup

## What a Greeting Service Needs

### Deriving an Interface from Its Consumer
- The greeting logic declares a **small interface** for looking up a name by ID
- Keep the lookup contract intact when replacing a map with a database
- Pass storage and logging separately to the constructor for easy substitution

### Receivers and Implicit Implementation
- Choose a value or pointer receiver according to the intended mutation
- Inject a concrete type once its methods satisfy the interface implicitly

### When Generics Fit
- Use interfaces for varying behavior and type parameters for one algorithm across element types
- A **constraint** determines which operations the algorithm may apply
- `First[T any](xs []T) T` returns the slice’s element type without a type assertion

## Request Lifetime and Error Contracts

### Letting Callers Inspect Failure
- `errors.Is` checks a target error and `errors.As` extracts a matching type
- Wrapping with `%w` exposes a cause that callers may come to depend on

### From Web Request to Data Access
- Pass the `HTTP` request’s `context` into lookup so cancellation reaches storage
- A **deadline** bounds waiting and logs link a request to downstream errors

### When Concurrency Helps
- Identify independent work before weighing the cost of coordination
- Use `select` to wait on channels and a mutex to guard shared state

## Testing, Building, and Type Boundaries

### Substituting Greeting Dependencies
- Stub the name lookup and check greetings and errors with table-driven cases
- Check status and body with `httptest` and measure costs in a separate benchmark

### What the Toolchain Checks
- Record module dependencies in `go.mod` and run generation separately from builds
- Reflection defers type checks, while `unsafe` and `cgo` introduce layout assumptions or external dependencies
