# **Go Project Development in Practice**

## Writing and Reading an Access Policy

### Defining the Decision
- **Authentication** establishes the identity of the requesting principal
- **Authorization** checks the principal, resource, action, and conditions against policy

### An Administrator Changes a Policy
- The management service accepts policy creations and changes through its `REST` API
- Follow `GORM` operations to verify the policy stored in the database

### A Business Service Requests Authorization
- A `Redis` cache reduces repeated database reads for frequent authorization checks
- Replay a request after an edit to see when authorization reflects the change
- Compare decisions for the same resource through the `SDK` and command-line client

## Decisions and Request Records

### Two Completion Times
- The caller needs an allow or deny decision before proceeding
- **Asynchronous collection** lets the service return decisions before storing request records

### Failure at the Collector
- A backlog grows when records arrive faster than the collector persists them
- Account for pending records during shutdown to verify the final flush

## Coordinating Several Go Services

### Shared Code and Interface Contracts
- Separate service entry points from shared packages and centralize configuration loading
- Error codes guide callers while logs preserve context for diagnosis
- Compare the interfaces exposed by `REST` resources and `RPC` methods

### Making Team Conventions Executable
- Commit formats and branch conventions help trace changes across releases
- A `Makefile` standardizes checks and documentation builds for developers and continuous integration

## From Local Verification to Continuous Delivery

### Verifying a Performance Change
- Unit tests cover both decisions and benchmarks quantify individual call costs
- Profile the API with `pprof` under load and retest under identical conditions

### From Hosts to a Container Cluster
- Verify policy reads and writes locally before testing scaling and failover
- Images package binaries and `Kubernetes` resources describe the desired deployment
- `Helm` packages deployment settings and continuous integration links checks, builds, and delivery
