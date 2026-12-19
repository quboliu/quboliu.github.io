# **Kubernetes in Action (2nd Ed.)**

## Life of an Application Instance

### Desired and Observed State
- `spec` states the goal and conditions in `status` report observed progress
- Namespaces scope resource names and labels select groups of objects

### Placement and Probes
- Containers in a `Pod` share placement and a network namespace
- A **startup probe** allows initialization time and readiness determines traffic eligibility
- Repeated **liveness probe** failures can trigger a container restart

### What Survives Replacement
- Expose `ConfigMap` and `Secret` values through environment variables or mounted files
- Request persistent storage with a `PVC` and trace the volume mounted by the replacement

## How Requests Reach Kiada

### Stable Address, Changing Backends
- A `Service` provides a stable entry point for changing ready backends
- Match selectors to version labels to identify eligible instances

### Ownership of Listeners and Routes
- `Ingress` matches hosts and paths to destination services
- Platform teams manage `Gateway` listeners and application teams define `HTTPRoute` rules
- Verify extended routing features against the chosen gateway implementation

### Cross-Namespace Service References
- Inspect the route’s `ResolvedRefs` condition for a disallowed backend reference
- The Service owner grants permission with a `ReferenceGrant` in the target namespace

## Traffic Shares and Rollout Progress

### Request Share by Version
- Give each version its own Service under one weighted route rule
- **Weights** of `9:1` target 10% over many requests, with variation across individual groups of ten
- Hold replica counts fixed, change weights, and count many matching requests

### Running Instances by Version
- A `ReplicaSet` replaces missing instances to maintain its desired count
- Track how a `Deployment` resizes both replica sets during a **rolling update** and rollback

## Controllers for Identity, Placement, and Completion

### Identity and Node Coverage
- A `StatefulSet` preserves network identity and dedicated storage through replacement
- A `DaemonSet` runs a daemon on each eligible node

### Work with a Finish Line
- A `Job` measures progress by successful completions
- A `CronJob` creates scheduled jobs whose runs can be tracked individually
