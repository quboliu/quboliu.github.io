# **Event-Driven Architecture in Golang**

## Finding Event Boundaries in MallBots

### Discovering Responsibilities Through Facts
- **EventStorming** orders marketplace facts in time to reveal handoffs between modules
- Set module boundaries in a `Go` monolith before deciding on independent deployment

### Three Message Intents
- A **command** requests an action and a **reply** reports its outcome to the initiator
- An **event** records a fact and subscribers choose their own responses
- Domain event handlers move side effects such as notifications out of business methods

## Turning Event History into Queryable State

### The Aggregate’s Source of Truth
- **Event sourcing** persists the ordered changes to an aggregate
- Apply historical events in order to reconstruct current state

### A Local Copy for the Basket
- Store Management publishes state-carrying events through `NATS JetStream`
- The basket reads store data locally, saving a callback at the risk of staleness

### Order Search Projections
- `CQRS` keeps business rules on the write side and shapes reads around queries
- Search projections combine streams whose sources can advance at different rates

## Where Order Processing Resumes After Failure

### Progress Across Modules
- The order `Saga` records its step and selects the next command from replies
- Committed steps require business-defined compensation to counter their effects

### The Gap Between Commit and Publication
- Publishing late risks omission while publishing early can expose an order that rolls back
- The **outbox** commits pending messages and business updates in one transaction
- Restarting after forwarding but before recording progress can repeat a message

### Inbox and Idempotent Handling
- An **inbox** commits the message identifier together with its business effect
- After a lost acknowledgment, a repeated identifier lets consumers skip the completed change

## Verification After Splitting Services

### What Each Test Establishes
- Unit tests check aggregate transitions while integration tests exercise storage and delivery
- Contract tests verify message formats and end-to-end tests follow orders through search

### Cloud Deployment and Tracing
- After splitting modules into services, describe `AWS` resources in `Terraform`
- Correlate workflow steps with `OpenTelemetry` and monitor backlogs with `Prometheus`
