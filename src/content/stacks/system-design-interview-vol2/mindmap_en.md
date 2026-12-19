# **System Design Interview: An Insider’s Guide (Vol. 2)**

## Indexing by Update Frequency

### Stationary Businesses and Moving Friends
- `Geohash` or a quadtree narrows candidates, with adjacent cells included near boundaries
- Check actual distances to exclude businesses beyond the radius
- Friends send locations over persistent connections and pub/sub distributes updates to interested users

### Maps and Leaderboards
- Map tiles can be cached while routing and arrival estimates use separate computations
- A `Redis` sorted set locates ranks and neighboring players by score
- Global ranks require score information from other shards alongside local ranks

## How Time Enters a Report

### Partition Logs and Consumer Progress
- Producers append to partition logs and replicas copy records per partition
- After reassignment, consumers resume from an `offset` and may see records again

### Late Ad Clicks
- Assign windows by **event time** and use arrival time to detect late clicks
- Keeping windows open captures more clicks and delays reporting
- Event IDs remove duplicates and later discrepancies require recalculation or reconciliation

### Metrics and Alerts
- Choose push or pull by target reachability and sampling cadence
- Aggregate time series before evaluating thresholds, as window width affects alert delay

## Separating Retries from Competing Requests

### The Last Available Room
- Track inventory by room type and date with a separate cap for ten percent overbooking
- An **idempotency key** makes a double click yield one reservation
- Two distinct buyers require an atomic inventory check and decrement

### Unknown Outcomes After Payment Timeouts
- The provider may have charged already, so check status using the original payment ID
- Reuse that identity on retries and reconcile provider records with internal orders

### Conserving Value in Wallet Transfers
- A debit and its matching credit must succeed or roll back together
- Compare cross-account transactions with **event sourcing** by reconstructing balances from history

## Which State Must Be Reconstructible?

### Email and Object Storage
- Track delivery, mailbox storage and full-text indexing as separate stages
- Store attachments as objects and map their metadata to data parts
- Complete multipart uploads to assemble objects and reclaim abandoned parts

### Deterministic Exchange Replay
- A **sequencer** orders incoming requests before the matching engine updates the order book
- Reordering equal-price orders can change which participant receives a fill
- Replay logged inputs in order under identical rules and verify fills and market data
