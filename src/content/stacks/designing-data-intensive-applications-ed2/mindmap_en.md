# **Designing Data-Intensive Applications (2nd Ed.)**

## Foundations & Single-Node Engines

### Trade-offs & Nonfunctional Goals
- Separate `OLTP` transaction paths from `OLAP` analytical workloads
- Measure tail latency percentiles (`p99`) instead of averages
- Anchor design choices in reliability, scalability, and maintainability

### Data Models & Query Languages
- **Relational**: normalized schemas, many-to-many joins, declarative queries
- **Document**: locality-first hierarchies and schema-on-read flexibility
- **Graph**: dense relationships and multi-hop path traversal

### Storage & Indexing Engines
- **Log-structured (`LSM-Tree`)**: append-only writes, `SSTable`s, background compaction
- **Update-in-place (`B-Tree`)**: fixed pages plus `WAL` for predictable reads
- **Column-oriented**: compression and vectorized scans for analytics

### Encoding & Schema Evolution
- Forward and backward compatibility enable zero-downtime rolling upgrades
- `Protobuf` / `Avro` decouple wire layout via field tags or schema resolution
- Data outlives code across databases, RPC services, and message queues

## Distributed Data & Replication

### Replication Topologies
- **Single-leader**: sync vs. async durability, failover, and split-brain hazards
- **Multi-leader**: local write latency vs. conflict resolution (`CRDT` / `LWW`)
- **Leaderless**: quorum reads/writes (`w + r > n`), read repair, anti-entropy

### Replication Lag Anomalies
- Read-your-writes and monotonic reads
- Consistent prefix reads to preserve causal order

### Sharding & Rebalancing
- Key-range sharding enables range scans; hash sharding spreads hotspots
- Local vs. global secondary indexes trade write amplification for scatter-gather
- Fixed shard counts and consistent hashing curb rebalancing churn

## Transactions, Faults & Consensus

### Isolation Levels & Anomalies
- **Read Committed** & **Snapshot Isolation (`MVCC`)**: prevent dirty reads/writes
- **Write skew & phantoms**: multi-row invariants escape single-row write locks
- **Serializability**: actual serial execution, `2PL`, and `SSI`

### Partial Failures in Asynchronous Networks
- Unbounded packet delay makes timeout indistinguishable from node crash
- Clock drift and `GC` pauses invalidate local leases silently
- Monotonic **fencing tokens** let storage reject stale leaders

### Consistency & Consensus
- **Linearizability**: recency guarantee for single-object operations
- **Causal consistency**: strongest order achievable without coordination
- **Total order broadcast & consensus**: `Raft` / `Paxos` trade minority availability for safety

## Derived Data & End-to-End Philosophy

### Batch Processing & Object Storage
- Immutable inputs and deterministic recomputation enable safe backfills
- Partitioned shuffles, join strategies, and fault-tolerant task retries

### Stream Processing & Event Logs
- Change Data Capture (`CDC`) turns authoritative writes into ordered streams
- Event-time windows, watermarks, and late-arriving records
- Stream-table joins, checkpoints, and the limits of exactly-once semantics

### End-to-End Integrity & Ethics
- Derive search indexes, caches, and views from a single **system of record**
- Client request IDs plus unique constraints enforce end-to-end idempotency
- Guard against biased feedback loops and protect user agency and privacy
