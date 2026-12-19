# **System Design Interview: An Insider’s Guide (Vol. 1, 2nd Ed.)**

## Scoping the System in an Interview

### From User Actions to Trade-offs
- Agree on essential actions, acceptable latency and features to defer
- Sketch the main flow, examine one bottleneck and revisit alternatives at the end

### Keeping Units in Capacity Estimates
- Divide daily requests by `86,400` for average requests per second, then estimate peak demand
- Multiply peak request rate by bytes per request to estimate bandwidth
- Multiply daily bytes by retention days and replica count for storage

## Ownership as the System Scales

### Traffic Distribution and Rate Limits
- Stateless services scale horizontally and shared caches absorb repeated reads
- A **token bucket** absorbs bursts with stored tokens and limits sustained throughput by refill rate
- Shared window counters need atomic updates to avoid losing concurrent increments

### From Hash Rings to Key-Value Storage
- **Consistent hashing** moves affected ranges and virtual nodes improve balance
- With `N` fixed replicas, `R + W > N` ensures read and write quorums overlap
- Version metadata helps identify divergent values from concurrent writes

### From Unique IDs to Short URLs
- `Snowflake` packs time, node identity and a sequence into one identifier
- `Base62` compactly represents unique IDs and truncated hashes require collision handling
- Resolve short codes on redirect and cache popular mappings

## Choosing Work to Do in Advance

### Scheduling a Web Crawler
- A crawl frontier balances page priority against per-host request limits
- Deduplicate URLs before fetching and detect duplicate content afterward

### Hybrid News Feed Fan-Out
- **Fan-out on write** prefills follower feeds for quick retrieval
- Merge celebrity posts at read time to avoid massive write bursts

### Freshness of Search Suggestions
- Aggregate query frequencies and cache the `Top K` suggestions at each `Trie` node
- Prefix lookups skip sorting, while refresh frequency limits how soon new terms appear

## Delivering Messages and Large Files

### Notifications and Chat
- Separate queues deliver push, text and email according to user preferences
- A lost acknowledgment can cause duplicates, so use **event IDs** to recognize retries
- Persistent connections carry live chat and returning devices resume from saved sync positions

### Playback and Device Synchronization
- Transcode uploads asynchronously and serve different bitrates through a nearby `CDN` edge
- File sync transfers changed blocks and uses metadata versions to detect device conflicts
