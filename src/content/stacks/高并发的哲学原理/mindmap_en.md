# **Philosophical Principles of High Concurrency**

## Where Requests Converge

### Jingshan’s Throughput Target
- Split a million `HTTPS` requests per second into static assets, product views, and orders
- Estimate how often each request class reaches gateways, applications, and databases

### Resources Still Shared After Scaling
- More replicas spread computation while all requests may still cross one gateway
- A **hot inventory row** makes many independent requests compete at one write location

## Scaling Computation and Forwarding

### From Machines to Concurrent Tasks
- VMs isolate operating systems, containers share a kernel, and `Kubernetes` places workloads
- Concurrent `goroutine` fetches separate time waiting on the network from CPU work

### Managing Idle Connections
- Compare connection costs in `Apache` process models and the `Nginx` event loop
- `epoll` reports ready connections and saves individual checks on idle ones

### The Gateway’s Own Throughput Limit
- Layer four distributes connections while layer seven can inspect `HTTP` requests
- Measure one `Kong` instance to estimate the fleet needed for target demand
- `LVS` distributes forwarding and `Keepalived` coordinates takeover after node failure

## Why Databases Resist Partitioning

### How Many Trees a Lookup Traverses
- An `InnoDB` secondary lookup can fetch a primary key before visiting the clustered index
- A **covering index** holds the requested columns and can avoid a second lookup
- Measure `B+` tree height, buffer pool hits, and insertion cost before splitting tables

### How Many Participants a Transaction Needs
- Read replicas share reads while updates to one inventory item still need coordination
- The shard key determines whether one shard can complete an order transaction
- Map computation and data placement when comparing `TiDB` and `OceanBase`

## Flash-Sale Peaks and Regional Boundaries

### Reusing Product Reads
- Concentrated demand lets a cached product replace many repeated queries
- **Cache expiry** can concentrate reads at the backend again, so estimate peak origin demand

### Translating Order Bursts into Waiting Time
- Zhufaner queues orders to defer writes until backend capacity is available
- With steady overload, backlog grows by roughly `(arrival rate − service rate) × duration`
- With spare capacity after the peak, drain time is about `backlog / spare rate`

### Conditions for Regional Partitioning
- Place services and data near user activity to keep common requests local
- Measure hotspots and cross-region transactions before assuming regions can scale independently
