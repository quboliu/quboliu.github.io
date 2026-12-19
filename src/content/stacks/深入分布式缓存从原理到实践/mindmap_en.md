# **Distributed Caching in Depth: From Principles to Practice**

## The Path of a Product Request

### Work Saved by a Hit
- Browser hits save round trips and server hits save database queries
- `Guava Cache` serves local reads with a separate copy in each process

### Bandwidth Limits on Hot Products
- One **hot key** can saturate a `Redis` node even at low average utilization
- Multiply each product’s read rate by its response size
- Preload sale items on multiple `Nginx` servers to spread traffic

### The Cost of a Miss
- Origin requests per tier approximate `requests × (1 − hit rate)`
- Remove a tier and compare peak downstream demand with database headroom

## Storing and Locating Entries

### Storage and Eviction
- `Memcached` size classes can leave unused space inside allocated chunks
- `Redis` sets test membership and sorted sets return rankings by score
- **Eviction** frees capacity while expiry limits how long old values remain usable

### From Key to Node
- `Twemproxy` routes requests behind a single client-facing interface
- `Tair` clients consult configuration to locate the serving data node
- **Consistent hashing** limits key remapping when a node leaves

## Replica Freshness and Ordering

### Freshness by Field
- Product descriptions can tolerate brief staleness and reload after `TTL` expiry
- Displayed stock may lag, so checkout must verify availability

### Ordering Concurrent Updates
- An older query finishing late can overwrite a newer cache entry
- Route updates for each key to one consumer to preserve enqueue order
- **Invalidation messages** tell each web node to discard its local copy

## Workloads and Platform Operations

### Social Graphs and Feeds
- Sets support membership tests and atomic increments track popularity
- **Fan-out on write** scales publication work with follower count
- Merging sources on demand shifts sorting work to feed readers

### Operating the Phoenix Cache
- Manage `Redis` shards and clients centrally and monitor skew per instance
- Track retries, misses, and peak origin load together during failover
