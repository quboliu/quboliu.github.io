# **Kubernetes Deep Dive**

## What can a process see?

### Visibility and resources

- Namespaces limit which processes and devices are visible
- Cgroups constrain resource consumption and track usage

### Sources of files

- Read-only image layers provide a shared starting point
- Mounts change which directories a process accesses

### Cooperation inside a Pod

- Containers share a network and port space
- Init containers can populate a shared volume first

## Who restores a replica?

### Objects and control loops

- spec declares intent and status records observations
- Controllers choose actions based on observed differences

### Deployment responsibilities

- A Deployment coordinates old and new ReplicaSets
- Each ReplicaSet maintains its target Pod count

### Stateful instances

- StatefulSets preserve an instance’s ordinal and identity
- The database handles data replication and role assignment

## Where do data and traffic go?

### Storage binding

- A PVC requests capacity and access modes
- Local volume placement constrains where Pods can run

### Communication between nodes

- Tunnels wrap the original packet inside another packet
- Routes tell nodes how to reach remote subnets

### Service entry points

- A Service provides a stable address for changing backends
- Ingress selects services by host and path
- NetworkPolicy combines selectors within a source with AND and separate sources with OR

## Who chooses a node and starts containers?

### Scheduling decisions

- Filtering eliminates nodes that violate placement constraints
- Scoring compares the suitability of the remaining nodes

### Runtime boundaries

- The kubelet asks a runtime to start containers through CRI
- Kata and gVisor use different mechanisms for isolation

### Operational feedback

- Resource and custom metrics can drive autoscaling
- Logs help reconstruct how a request was handled

## How does a platform support applications?

### Extending the API

- A CRD defines the structure of domain objects
- Operators encode operational knowledge in control loops

### Modeling applications

- OAM separates application components from operational traits
- KubeVela translates an application description into cluster resources

### Community collaboration

- Special interest groups coordinate design and maintenance
- Proposals let contributors discuss goals and implementation tradeoffs
