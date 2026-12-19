# **Understanding Nginx: Module Development and Architecture (2nd Ed.)**

## From Configuration to Modules

### Processes and Configuration Cycles
- `ngx_cycle_t` groups configuration, logs, and listeners for one cycle
- The `master` manages reloads and process replacement while each `worker` handles connections

### Directives and Scope
- Modules declare valid directive scopes and parsing functions
- Configuration merging fills unset child options from parent settings
- Requests select configuration by listener, host name, and path

### Registration and Invocation
- The **phase engine** organizes module handlers across eleven processing phases
- Request-time variable evaluation supplies scripts with forwarding parameters

## How One Worker Serves Many Connections

### The Event Loop
- `epoll` reports readiness and the connection’s event handler takes over
- A red-black tree orders timers and the earliest deadline bounds the wait
- A long blocking call delays other connections in the same worker

### State Between Callbacks
- Request lines and headers can arrive piecemeal, so parsing progress must survive events
- The **request context** preserves progress after handler stack variables expire

## An Upstream Round Trip

### Reusing Handlers or Building Protocols
- A subrequest reuses an `HTTP` path and notifies its parent on completion
- `upstream` lets a module supply request builders and response parsers

### From Function Pointers to Network Events
- `create_request` builds output for transmission when the connection becomes writable
- `process_header` can return `NGX_AGAIN` for incomplete response headers
- `finalize_request` lets the module clean up when the query ends

### Where Slow Clients Create Backlog
- With buffering off, downstream speed limits further upstream reads
- **Reading ahead** releases the upstream sooner at the cost of memory or temporary files
- Headers and bodies travel through separate output filter chains

## Ownership and Shared Updates

### Memory Lifetimes
- Releasing a request pool leaves a persistent connection available for the next request
- A shared `slab` pool allocates storage by size across processes

### Notification and Synchronization
- Signals and process channels carry shutdown and reload notifications
- Atomics cover individual changes and locks coordinate multi-step updates
