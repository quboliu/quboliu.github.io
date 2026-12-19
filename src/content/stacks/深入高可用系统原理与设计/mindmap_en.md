# **High Availability in Depth: Principles and System Design**

## Round-Trip Costs of a Request

### Waiting on a Cold Connection
- Break first-byte latency into `DNS`, connection setup, `TLS` negotiation, and processing
- Connection reuse avoids fresh setup round trips

### What a Balancer Can See
- Layer four selects by endpoints while layer seven can route by `HTTP` path
- Locate kernel queue backlogs and identify the work removed by kernel bypass

### Return Paths for Large Downloads
- `DR` rewrites the destination `MAC` address and backends reply directly from the service address
- `TUN` carries packets across subnets and lets backends reply directly after decapsulation
- Bidirectional `NAT` sends large replies back through the balancer and can saturate egress

## Guarantees After Failover

### Reachability and Freshness
- **Health checks** exclude unreachable instances while reachable replicas can still lag
- The read protocol and replication progress determine visibility of recent commits

### From Append to Commit
- `Paxos` carries accepted proposal history through intersecting quorums
- If a `Raft` leader fails after local append, its uncommitted suffix may be overwritten
- Fail over after replication and after commitment to check which prefix must survive

### Undo Across Services
- `TCC` reserves resources before confirming or cancelling them
- A `Saga` compensates for the business effects of completed steps
- **Idempotent compensation** restores stock once even if a cancellation reply is lost

## Adapting to Instance Turnover

### Placement and Traffic Policy
- An orchestrator matches resource requests with available node capacity
- The mesh control plane distributes rules and data plane proxies apply them per request

### Configuration and Reconciliation
- `Kustomize` layers patches while `Helm` reuses deployment templates
- An `Operator` repeatedly reconciles observed state with declared intent

## Designing Telemetry Around Questions

### Locating a Slow Hop
- **Metrics** locate the affected interval and trace spans break down service latency
- `OpenTelemetry` propagates context to connect spans from one request
- Profiles reveal CPU hotspots and dumps preserve thread state at one instant

### The Cost of Searching Logs
- Full-text indexes accelerate word searches and increase ingestion cost
- Label-only indexing saves writes but scans more records for message content
