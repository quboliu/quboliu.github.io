# **Go Programming from Beginners to Masters, Volume 2**

## Checking Behavior After Refactoring

### Where Tests Observe Behavior
- Internal tests inspect private state and external tests exercise the public API
- **Table-driven tests** name each input and expected result pair

### Stable Fixtures and New Counterexamples
- Keep approved outputs in `testdata` and compare them across refactorings
- Replay inputs that triggered failures under `go-fuzz` after the fix

### Roles of Test Doubles
- A `fake` simplifies an implementation and a `stub` supplies canned results
- A `mock` checks call arguments and ordering between components

## Explaining a Performance Change

### Comparable Benchmarks
- Keep one-time setup outside the timed loop to isolate the target operation
- Repeat a fixed workload and compare serial and parallel results separately

### From a Difference to Its Cause
- Follow the `pprof` call graph to paths with high cumulative cost
- Check actual work in both runs against `expvar` request counts
- Inspect live goroutines or a crash dump with `Delve`

## Service Behavior at Boundaries

### Connection Setup and Shutdown
- Follow a `TCP` connection through setup, I/O deadlines, and closure
- Distinguish server and client certificate checks during an `HTTPS` handshake
- A **termination signal** stops new work and gives active requests time to finish

### Byte Streams and Structured Values
- Distinguish the character repertoire from its encoding when decoding bytes
- Compose `io.Reader` wrappers to transform data as it flows

### Beyond Static Checks
- Check whether a `reflect` value is settable before writing
- A `uintptr` holds an integer address and cannot keep an object alive
- `cgo` adds cross-language call overhead and external linking dependencies

## Reproducing a Build from Scratch

### Dependencies and Generation
- Record module versions, proxy settings, and toolchains to isolate version effects
- Rerun `go generate` explicitly when generator inputs change

### Minimal Runtime Environment
- A **multistage build** keeps the toolchain in the build stage
- Copy the executable and required assets, then rerun the same fixtures
