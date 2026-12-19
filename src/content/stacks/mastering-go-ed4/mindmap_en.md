# **Mastering Go (4th Ed.)**

## A Reusable Statistics Core

### Representing Data and Errors
- Slices hold ordered samples and maps group statistics by key
- Report parse errors at the boundary so calculations receive valid data

### Generics, Interfaces, and Reflection
- Every admitted type must support the operations allowed by a **type constraint**
- Interfaces express interchangeable behavior while reflection inspects structure at runtime
- `cmp` and `slices` supply reusable operations for ordered data

### Extracting Packages from main
- File, terminal, and network entry points call the same calculation
- Isolate `SQLite` operations in a package and test modules together in a workspace

## From Utility to Remote Service

### Command Line and Data Streams
- `Cobra` parses subcommands and `Viper` combines configuration sources
- Exchange structured records with `JSON` and batch small transfers with buffering

### Transport Guarantees
- `TCP` streams require framing while `UDP` preserves datagram boundaries
- `WebSocket` supports persistent two-way sessions while `RabbitMQ` queues messages

### Designing Both Ends of an API
- `REST` routes map resource operations to request methods
- Set `HTTP` client timeouts and distinguish transport errors from response status

## Bounded Concurrency

### Dispatch and Collection
- A **worker pool** bounds the number of inputs processed concurrently
- Channels transfer results and mutexes protect shared statistics

### Cancellation and Variable Capture
- Use `context` to let blocked tasks abandon their waits
- Under `Go 1.22` semantics, loop variables declared with `:=` are fresh each iteration

## Testing Design Decisions with Measurements

### Correctness and Timing Boundaries
- Test statistics independently and exercise parser boundaries with generated inputs
- Keep fixture preparation outside timing so algorithm differences remain visible
- Compare time and allocations with identical inputs before and after buffering

### Hotspots and Trends
- Use `pprof` to locate call paths dominating CPU samples or heap allocations
- `Prometheus` metrics reveal when problems emerge as workload changes
