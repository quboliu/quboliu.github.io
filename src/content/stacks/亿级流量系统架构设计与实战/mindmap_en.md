# **System Architecture Design and Practice for Hundreds of Millions of Users**

## Services behind a Feed Refresh

### From Ingress to Storage
- `DNS` directs clients to ingress and service discovery supplies endpoints for `RPC`
- Replicas and cache tiers absorb reads while keys distribute writes across shards

### When a Dependency Slows Down
- Retries at several layers multiply requests to a struggling dependency
- **Circuit breakers** suspend failing calls while isolation reserves capacity for other requests
- A feed can show text and authors while counters time out

## Delivering One Article to Ten Thousand Readers

### Moderation and Follower Lookup
- After moderation, distribution tasks look up followers by author
- List a user’s follows by page or check whether one user follows another

### What Goes in an Inbox?
- Copying full articles costs `100 KB × 10,000 ≈ 1 GB` per post
- Store IDs and timestamps in inboxes to select one screen of entries
- Batch reads for bodies, avatars, and counts trade extra calls for storage savings

### Choosing Push or Pull
- Push IDs to **active followers** to reduce outbox lookups during refresh
- Occasional readers pull on demand to avoid writes nobody reads

## Hot Keys and Tolerable Error

### Write Pressure on Like Counts
- A popular post’s counter still hits one key after sharding
- Combine increments by key to turn dozens of likes into one write
- Keep active counters in `Redis` and move rarely read history to disk

### Two Levels of Ranking Precision
- A `ZSET` keeps exact scores and positions for top users
- A **segment tree** aggregates score buckets to estimate remaining ranks

## Ordering Interactions

### Structuring Comments
- Flat lists group by content ID while nested replies retain their targets
- Two-level threads fetch top comments separately from their replies

### Repairing Gaps in Conversations
- The push service locates the node holding the recipient’s connection
- Conversation streams order messages while user streams collect an individual’s deliveries
- Clients detect sequence gaps and fetch missing messages to restore context
