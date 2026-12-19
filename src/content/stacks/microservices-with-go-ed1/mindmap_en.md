# **Microservices with Go (1st Ed.)**

## The Boundaries of a Movie Lookup

### Movie, Metadata, and Rating Services
- The movie service fetches metadata and ratings by ID and combines the replies
- **Independent deployment** allows separate scaling and introduces network dependencies

### Responsibilities Within a Service
- Handlers translate protocol data and controllers coordinate business steps
- Gateways encapsulate downstream calls and repositories isolate `MySQL` access

### Finding a Live Instance
- Instances register with `Consul` and callers resolve addresses by service name
- Record lookup and connection failures separately to isolate the failing stage

## Which Results Must Arrive Now?

### Synchronous Query Contracts
- Define `Protobuf` messages and generate `Go` types for both peers
- The `gRPC` gateway requests current ratings, so a slow reply delays the lookup

### Asynchronous Rating Ingestion
- `Kafka` retains incoming rating events as a consumer updates storage
- Consumer offsets track progress and a backlog delays visibility of new ratings

### Messages Across Releases
- New consumers can read older events and need defined meanings for missing fields
- Preserve field number meanings and check decoding against historical samples

## Checking Deployment Assumptions

### Doubles and Real Dependencies
- Substitute the rating gateway to test result assembly and error handling
- Integration tests check rating writes and queries against a live database

### Instances and Capacity
- `Kubernetes` starts containers from deployment specifications and exposes instances through services
- **Rate limiting** bounds arrivals and bursts to protect downstream capacity

## Diagnosing a Slow Rating

### One Request Timeline
- Trace spans time discovery, remote calls, and database work separately
- Correlate logs by request ID to identify the instance and returned error

### From Metrics to On-Call Action
- Stop one rating instance and compare lookup latency and error rates
- Use duration conditions in `Prometheus` alerts to filter brief fluctuations
- Include user impact, service ownership, and concrete response steps in notifications
