# **gRPC Microservices in Go**

## The Order and Payment Boundary

### Coordination After Decomposition
- Services scale independently while a single order can span multiple stores
- A `Saga` coordinates local transactions and compensating actions across services

### Designing Outward from Domain Ports
- A **payment port** declares the capability that order rules require
- Inject separate storage and remote call adapters when wiring the application

## Message Contracts Across Processes

### From Definitions to Calls
- Define messages and services in `Protobuf` and generate code for both peers
- Use a unary call for one payment or streaming for a sequence of messages

### Mixed Versions
- **Field numbers** carry wire meaning, so reserve retired numbers
- Reverse the upgrade order and check defaults when a new field is absent
- Check how older peers interpret new `oneof` alternatives

## Failure Semantics of a Payment Call

### Selecting a Destination
- Discovery supplies instance addresses and balancing chooses among them
- Compare the load visible to a client with that visible to a proxy

### Uncertain Outcomes After Timeout
- A **deadline** bounds caller waiting even if the charge already succeeded
- Record payment completion separately from receipt of the reply
- The application must recognize repeated payment attempts before retrying a charge

### Containing Failures
- Use `gRPC` status and operation semantics to decide whether to retry
- A **circuit breaker** pauses calls to a persistently failing dependency

## From Test Doubles to Cluster Traces

### Expanding Test Scope
- Isolate order rules with doubles and exercise real adapters in integration tests
- Delay payment replies in an end-to-end test and observe order handling

### Rollouts and Observation
- Package with `Docker` and check certificates and versions during `Kubernetes` rollouts
- Propagate `OpenTelemetry` context to link payment spans to the originating order
