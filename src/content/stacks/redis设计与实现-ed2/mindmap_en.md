# **The Design and Implementation of Redis (2nd Ed.)**

## Encodings Behind a Single Command

### Adding Text to an Integer Set
- Inspect a set with `OBJECT ENCODING` in the book’s `Redis 2.9` implementation
- An `intset` stores sorted integers and may widen all entries for a larger value
- Text or excess members can trigger a hash table conversion without changing `SISMEMBER` usage

### Costs of Compact Storage
- An `SDS` tracks length and spare space so appends can reuse capacity
- A `ziplist` stores predecessor lengths whose expansion can cascade through later entries

### Ordering and Rank
- A **skip list** jumps over ordered nodes using multiple levels of forward links
- Accumulated spans yield ranks and a dictionary maps members to scores

## Intermediate States of a Database

### A Dictionary Halfway Through Migration
- **Incremental rehashing** keeps two tables and tracks migration with `rehashidx`
- Lookups and deletions may check both tables, while new keys enter the new table

### Lifetime of a Key
- The keyspace maps keys to values and a separate dictionary records expiration times
- Lazy expiration removes keys on access and periodic sampling catches untouched expired keys

## How the Server Handles a Request

### File Events and Client Buffers
- Read readiness triggers input parsing and dispatch by command name
- Pending replies stay in client state until the socket becomes writable

### Command Groups and Message Delivery
- Commands after `MULTI` queue until `EXEC` runs them in sequence
- `Lua` scripts combine several operations on the server
- The server uses **channel subscriptions** to route messages to the right clients

### Bit Operations and Command Monitoring
- `GETBIT` splits an offset into a byte index and a bit position
- `SLOWLOG` filters by duration while `MONITOR` streams command details

## State After Restarts and Disconnections

### Snapshots and Command Replay
- `RDB` snapshots capture key-value state for loading at restart
- `AOF` appends write commands with separate file writes and disk synchronization
- Recovery replays commands and log rewriting can compact redundant history

### Replication Gaps and Node Roles
- `PSYNC` uses primary identity and replication offset to locate a restart point
- A **replication backlog** covering the gap allows resending just the missing bytes
- `Sentinel` monitors primaries and cluster slot ownership routes keys to nodes
