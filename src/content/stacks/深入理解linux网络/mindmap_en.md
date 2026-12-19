# **Understanding Linux Networking in Depth**

## After a Packet Reaches the NIC

### From Device to CPU
- The `igb` driver in `Linux 3.10` posts descriptors and the NIC writes packets via `DMA`
- A hardware interrupt schedules `NAPI` polling and a softirq processes a bounded batch

### From Packet to Socket
- An `sk_buff` carries the packet through link, `IP`, and transport processing
- `TCP` matches endpoints to a connection and queues readable data

### The Gap Between Wakeup and Execution
- With no data ready, a blocking `recv` puts its caller on the socket wait queue
- **Wakeup** makes the process runnable and the scheduler decides when it reads

## Application and Kernel Coordination

### The Readiness Path
- `epoll_ctl` registers event interest and links a wait callback
- The callback queues the ready item and wakes an `epoll_wait` caller
- **Readiness** signals an opportunity and the application still calls `read`

### Three Transmission Milestones
- `send` can return once the kernel accepts the data
- Routing chooses an interface and neighbor lookup resolves the next link address
- The driver reclaims completed descriptors while `TCP` separately awaits peer acknowledgment

## Connection Capacity on One Host

### The Two Handshake Queues
- The half-open queue tracks requests awaiting acknowledgment after a `SYN` reply
- Completed connections await `accept` and accumulate when consumers lag

### Active and Listening Endpoints
- The **four-tuple** distinguishes many peers sharing one server port
- One source address dialing a fixed destination can exhaust ephemeral ports

### Memory for a Million Connections
- Measure idle socket and control block costs and multiply by connection count
- Budget separately for unacknowledged sends, unread receives, and file descriptors

## Isolating Costs by Comparing Paths

### Local Loopback
- A local route returns packets to receive processing without a physical NIC
- Loopback retains protocol work, queueing, and scheduling delays

### Crossing Container Boundaries
- Network namespaces isolate interfaces and routes while a `veth` pair connects them
- Follow the host bridge to egress and inspect each queue for backlog
