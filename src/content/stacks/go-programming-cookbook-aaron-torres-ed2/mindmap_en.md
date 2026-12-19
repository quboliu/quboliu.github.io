# **Go Programming Cookbook (Aaron Torres, 2nd Ed.)**

## State Ownership and Data Boundaries

### How Configuration Enters a Program
- Define precedence among flags, environment variables, and configuration files
- Pass parsed settings into components so tests can supply them directly

### Preserving Meaning During Conversion
- Choose precision and rounding points before calculating **monetary amounts**
- `sql.NullInt64` distinguishes database nulls from a valid zero
- Struct tags map internal fields to external names

### Connection and Request Lifetimes
- Reuse the connection pool across requests and time individual queries separately
- `context.Context` carries cancellation down the call chain

## Replaceable Network Components

### Clients and Decorators
- Inject an existing `http.Client` to share connection management policy
- A **decorator** separates token handling from sending the request

### Stateful Handlers
- Hold request handling dependencies in a struct or closure
- Middleware runs shared checks and handlers encode the negotiated response

### Tests Built Around Failure
- Reproduce downstream failures with manual doubles or `Mockgen`
- Table-driven cases check call order, error causes, and results

## Bounded Concurrent Pipelines

### Active Work and Backlog
- The **worker pool** size limits how many jobs run concurrently
- Channel capacity separately bounds the jobs waiting in that queue

### Waiting Between Stages
- A slow consumer fills the channel and blocks upstream sends
- Let senders observe cancellation when downstream stages exit early

## Cross-Process Coordination and Measurement

### Service Location and Agreement
- `Consul` lets callers discover available instances by service name
- `Raft` brings replicas into agreement on log entry order

### Messages and On-Demand Execution
- Read asynchronous `Kafka` delivery results to identify failed sends
- `Goflow` connects processing stages and `Lambda` runs functions on events

### Testing Performance Hypotheses
- Use `pprof` to distinguish CPU hotspots from allocation sites
- Benchmark alternatives on the same workload and rerun the original contract tests
