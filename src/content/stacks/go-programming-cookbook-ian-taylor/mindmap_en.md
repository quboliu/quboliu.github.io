# **Go Programming Cookbook (Ian Taylor)**

## Representing a LibraGo Catalog Record

### Records in Memory
- Model catalog fields in a struct and lookup operations in an interface
- After a pointer update, test what other references observe

### Files and Field Mappings
- Match `CSV` columns to `JSON` keys and `XML` elements
- Read the encoded record back to check missing fields and empty strings

### Messages Between Processes
- `Protobuf` specifies shared field numbers and types for both peers
- Return one message per lookup or stream batches with `gRPC`

## Following a Reader’s Request

### Handler Order
- Put **logging middleware** around authentication to capture rejected requests
- Test `HTTP` endpoints for success, missing books, and denied access

### State Beyond One Request
- Templates render current results while sessions preserve reader state
- Scheduled jobs manage startup and shutdown independently of page requests
- Define which peer closes a long-lived `WebSocket` connection

## Database and Cache Consistency

### Queries and Resource Release
- Compare record shapes returned by `SQL`, an `ORM`, and document queries
- Close result sets within the request and reuse the pool across requests

### Scope of an Update
- Run related updates through the same `sql.Tx`
- Fail the second step and verify rollback undoes the first

### Cache Hits and Freshness
- Start with a **cold cache** and count database calls across repeated reads of one key
- Update the catalog and check how long readers see the old value
- Invalidate on write or explicitly tolerate stale values until expiry

## Operating Separate Services

### Instance Location and Deployment
- **Service discovery** tracks changing instance addresses for callers
- `Docker` packages the service and `Kubernetes` manages running replicas

### Checking Costs with Profiles
- Compare memory profiles with cache size during repeated lookups
- Measure connection waits separately from query time to locate bottlenecks
