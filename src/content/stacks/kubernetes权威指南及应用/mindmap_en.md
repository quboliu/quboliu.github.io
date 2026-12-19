# **Kubernetes: The Definitive Guide and Applications (7 Volumes)**

## A Release on an Enterprise Platform

### Tenant Quotas and Rollout Headroom
- **Tenant quotas** bound the resources a team can request at once
- Budget for peak overlap while old and new instances coexist during rollout

### From Existing Application to Image
- Inventory configuration, addresses, and local files before migrating a process
- Move files that must survive replacement to shared or persistent storage

### From Integration to Production Version
- Match the source revision to its `Docker` image and deployment manifest
- A **staged rollout** checks running versions and service metrics on a small subset first
- Compare resource settings and operational responsibility across hybrid cloud environments

## An Accepted Manifest with Pending Instances

### How the Control Plane Stores Changes
- `kubectl` uses a client to submit object changes to the `API Server`
- Trace object validation and persistence through to the state in `etcd`

### How Controllers See Changes
- The `Informer` in `client-go` maintains a **local cache** through list and watch operations
- Cache updates notify handlers so controllers can reconcile desired and observed state

### From Pending Work to Node Binding
- Inspect `Pod` events to distinguish pending placement from startup failure after scheduling
- The scheduler filters unsuitable nodes by resources and constraints before scoring candidates

## A Running Process That Requests Cannot Reach

### Mapping Services to Backends
- Check that the `Service` selector matches new instances
- Compare service and target ports with the actual process listener

### From Container to Host
- Network namespaces isolate the interfaces and routes a container sees
- A `veth` pair links two network environments

### Forwarding Across Nodes
- Compare same-node and cross-node requests to narrow the failure scope
- Compare **encapsulation** and **direct routing** across hosts with different `Flannel` backends
- Include proxy hops in the request path when using `Istio`

## Verifying Each Layer Against One Change

### From Historical Examples to a Live Cluster
- Extract the replica transition sequence from older `ReplicationController` examples
- Check supported resource versions and commands before repeating the experiment

### When Delivery Is Complete
- Cross-check the artifact version, object status, and instance answering the request
- Align request failures during rollout with scheduling and forwarding events
