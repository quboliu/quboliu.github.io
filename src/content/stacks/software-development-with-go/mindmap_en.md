# **Software Development with Go**

## Tracing a Memory Reading to the Kernel

### How a Program Reads System State
- Compare C calls with Go’s `unix` wrappers by arguments, return values and errors
- `ELF` describes the loadable image and system calls request kernel services at runtime

### What a Sample Measures
- Compare kernel memory fields with the values parsed by the `procfs` library
- A **measurement scope** may cover the host, one process or a constrained group
- Check sample time, units and visibility before comparing values

## Separating Container Mechanisms

### What a Process Can See
- Vary only the `PID` namespace in `Gontainer` and compare process IDs
- The root filesystem determines where path resolution begins inside the container

### How Resource Use Is Counted
- **Namespaces** define resource views and `cgroups` account for usage and enforce limits
- Keep the process view fixed while varying quotas and comparing memory readings

### Connectivity and Privilege Boundaries
- An isolated network namespace needs interfaces and routes to reach external peers
- System call restrictions constrain processes and a proxy can limit access to container management

## How Applications Receive Network Data

### Streams, Datagrams and Protocol Layers
- `TCP` delivers an ordered byte stream and `UDP` preserves datagram boundaries
- `DNS` resolves names to records and `gopacket` decodes packets by protocol layer

### Readiness Across Many Connections
- `epoll` reports ready descriptors and their event types to the application
- After **readiness**, application code transfers bytes and assembles complete protocol messages

## From Open Source Projects to a Monitoring Display

### How Projects Organize Evidence
- Syntax trees organize source into nodes so checks can refer to individual expressions
- `Scorecard` summarizes repository maintenance practices across separate checks

### Service and Collector Lifecycles
- `systemd` manages services and `go-systemd` exposes journal access to Go programs
- The `cAdvisor` manager tracks container changes and associates kernel samples with each container
- Trace a client query to its sample time and distinguish collection frequency from display refresh

### Updating the Terminal
- `ANSI` escape sequences control colors and cursor position
- `Bubble Tea` updates a model on each message and renders a view from it
