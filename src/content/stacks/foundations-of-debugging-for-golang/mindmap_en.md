# **Foundations of Debugging for Golang**

## From Symptoms to Testable Hypotheses

### The First Divergence
- Write down **expected values** before running the code
- Trace the first mismatch back to its cause before chasing later errors

### Reading Control Flow
- Follow each `err` branch to see whether execution continues after failure
- Check the interface’s dynamic type and value when testing for `nil`
- List possible read and write orders to expose timing assumptions

### Reasoning in Pairs
- The **driver** operates the editor and predicts the next observation
- The **navigator** looks for counterexamples, then swaps roles to reinterpret the evidence

## Reproducible Investigations

### A Test as a Starting Point
- Capture the trigger in a test and isolate it with `go test -run`
- Reproduce the failure in a test and keep it as a regression check

### Logs as Execution History
- Inspect local values with prints and query **structured logs** across runs
- Record the request ID, operation, and error for key events

### Breakpoints and Goroutine Stacks
- A **conditional breakpoint** stops at the iteration whose locals matter
- Follow the `panic` stack to callers and switch goroutines to inspect waiters

## Choosing Evidence in Production

### Changes Across Requests
- Compare latency distributions before and during the incident in `Prometheus`
- **Alerts** identify abnormal periods, while aggregation loses individual call paths

### One Slow Request
- `OpenTelemetry` links spans across services into a single trace
- Compare span timing, attributes, and errors to locate the delay

### Resources Inside One Process
- `pprof` CPU samples identify code that consumes processor time
- **Heap profiles** locate live allocations and goroutine stacks reveal clusters of waiters
- Weigh continuous collection costs against how often the detail proves useful
