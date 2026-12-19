# **IPC in PostgreSQL**

## What a Signal Interrupts

### Inside the Handler
- **Reentry** can expose a data structure halfway through an update
- A handler can deadlock on a lock held by the interrupted code
- Save and restore `errno` to preserve the interrupted call’s error

### Limits of a Flag
- `volatile` keeps the compiler from eliding flag reads
- Even atomic flag access leaves a gap between checking and blocking

### A Lost Wakeup
- The consumer observes an empty queue before starting its wait
- The producer queues work and signals, and the handler returns
- The consumer now falls asleep with work pending

## Making a Wakeup Persist

### Latch State and Queued Work
- Publish work before calling `SetLatch` to wake the consumer
- A **latch** coalesces notifications while the queue preserves individual jobs

### Reset, Check, Wait
- Call `ResetLatch` before checking for work already in the queue
- A later notification leaves the latch set so `WaitLatch` returns promptly
- Recheck the queue every time the wait returns

### Multiplexed Waiting
- `WaitEventSet` monitors latches alongside socket readiness
- Watch for postmaster death so children can leave the wait

## When a Request Takes Effect

### Routing Requests
- Children use `PMSignal` to report events to the postmaster
- `ProcSignal` distinguishes request reasons for a target backend

### Safe Points During Computation
- Long loops call `CHECK_FOR_INTERRUPTS` to service pending requests
- Work between checks contributes to cancellation latency

### Barriers Across Backends
- A **barrier** can ask every backend to close storage manager file descriptors
- Completion waits for the last participating backend to acknowledge

### Proposals from the Talk
- Finer checks could admit selected requests during error cleanup
- Shared flags and direct wakeups could reduce signal emulation
