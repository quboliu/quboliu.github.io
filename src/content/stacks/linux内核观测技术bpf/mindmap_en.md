# **Linux Observability with BPF**

## Choosing Events for a Question

### Short-Lived Processes
- A short command may start and finish between process snapshots
- Counting `execve` entries captures these attempts as they occur

### Attempts, Outcomes, and Durations
- Entry probes capture arguments and return probes supply outcomes
- Compare a valid command with a missing file to verify the **success count**
- Pair timestamps and group their differences into a latency distribution

### Where the Function Runs
- `kprobe` observes kernel paths while `uprobe` observes user functions
- Tracepoints reduce dependence on the layout of internal functions

## How Programs Enter the Kernel

### Loading and Verification
- Compilation produces `BPF` instructions whose program type constrains context and helpers
- The **verifier** checks access bounds while experiments validate measurement semantics

### Types and Running Objects
- `BTF` describes types so tools can interpret data layouts
- Inspect loaded programs and their associated maps with `bpftool`

## State Across Events

### Keys Define Granularity
- Local variables expire on return while maps retain counts and timestamps
- Process keys aggregate counts while concurrent call pairs need thread identity
- Delete the start record after matching its return event

### Kernel Aggregation and User-Space Views
- **Keyed aggregation** reduces transfers at the cost of individual event order
- Test a hypothesis with `bpftrace` and collect ongoing summaries with an exporter
- Check filters, keys, and time windows before interpreting charts

## Attachment Points and Available Actions

### Order Along the Receive Path
- `XDP` can pass, drop, or redirect packets early on receive
- `TC` classifies traffic while socket filters select packets for delivery

### Observation and Policy Boundaries
- Capabilities divide privileges and `seccomp` filters system calls
- Security modules apply access checks at designated kernel hooks

### From Events to Operational Metrics
- `Sysdig` reconstructs process activity from system events
- `Flowmill` groups communication between endpoints into network flows
