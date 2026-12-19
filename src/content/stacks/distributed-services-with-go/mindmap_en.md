# **Distributed Services with Go**

## Reading an Append by Offset

### From Slice to Persistent Storage
- The `HTTP` prototype returns an offset for the client’s next read
- File storage preserves records across restarts that erase an in-memory slice

### Variable Records and Fixed Index Entries
- A **user offset** identifies a record whose byte position depends on earlier lengths
- Compute the segment-relative offset as `offset - baseOffset`
- Multiply the relative offset by the **entry width** to find the stored byte position

### Segment Rollover
- Each segment pairs a record store with its index file
- A full segment yields a new base offset while older segments remain readable

## Exposing Local Operations Remotely

### Messages and Call Shapes
- `Protobuf` defines records and requests and generates shared `Go` types
- Unary `gRPC` handles one operation while streaming calls carry successive records

### Who May Append or Read
- `mTLS` authenticates both peers and supplies the caller’s certificate identity
- The service checks read and write permissions against identity and operation

### Locating Slow Calls
- Metrics capture call counts and latency distributions while logs preserve individual failures
- Trace spans separate network waits from server processing time

## From Peer Discovery to Shared Ordering

### Membership and Replication
- `Serf` announces **membership changes** so peers can connect and pull records
- Membership alone cannot order independent appends accepted by two nodes

### Two Logs and a State Machine
- `Raft` replicates and commits a command before the state machine appends the application record
- The **consensus index** orders commands while user offsets address application records

## The Cluster Seen by Clients

### Role-Aware Routing
- The resolver refreshes addresses and roles while the picker chooses each destination
- Writes target the leader while reads distributed to followers can encounter replication lag

### Deployment and Regression Tests
- Verify node startup, storage attachment and discovery in `Kubernetes`
- After a leadership change, rerun append and read tests from outside the cluster
