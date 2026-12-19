# **The Garbage Collection Handbook: The Art of Automatic Memory Management**

## How Two Writes Can Hide a Live Object

### Progress in Tricolor Marking
- **White** objects remain undiscovered and **gray** objects await scanning
- **Black** objects have been scanned and ordinarily receive no further visits

### Moving a Reference from Gray to Black
- Black `A` has been scanned while gray `B` still points to white `C`
- The application adds `A → C` and then deletes `B → C`
- Scanning `B` now misses the old edge and may leave reachable `C` unmarked

### Two Moments for a Write Barrier
- **Incremental update** records tracing work created by the new edge
- Snapshot-at-the-beginning (`SATB`) preserves the old target before deletion

## How Reclamation Constrains Allocation

### Where Tracing and Counting Spend Time
- Tracing concentrates work in traversals of the reachable graph
- Reference counts track pointer changes, with deferral and coalescing reducing repeated updates
- Zero-count reclamation alone misses cycles whose members keep one another alive

### Holes and Contiguous Free Space
- Sweeping leaves varied holes and segregated free lists reduce search costs
- `Lisp 2` computes destinations, repairs references, and then moves objects
- Semispace copying supports bump allocation and traversal order affects locality

### Roots for Partial Collections
- Promotion policies change survival patterns across age-based partitions
- A **remembered set** tracks incoming references from outside the collection region
- Card tables save space by marking written regions for later rescanning

## Cooperation between Compiler and Runtime

### Precise Root Enumeration
- At **safepoints**, compiler metadata identifies registers and stack slots holding references
- Relocation must account for references held by foreign code

### Access during Concurrent Relocation
- A `Baker` read barrier checks whether an accessed object needs copying
- `Brooks` indirection routes accesses to the current copy

### After Strong Reachability Ends
- Weak references let programs observe whether a target has been cleared
- A finalizer can make an object reachable again, delaying reclamation

## Processor Budgets and Pause Deadlines

### Parallel Work and Termination
- **Work stealing** balances tracing when object graph branches differ in size
- An empty local queue does not preclude new tracing tasks from other workers

### Completing Concurrent Marking
- Fresh allocations need a color policy to prevent premature reclamation
- Drain pending barrier updates before declaring marking complete

### Costs of Real-Time Scheduling
- Schedule collection by allocation work, available slack, or time slices
- Measure throughput, worst pauses, and space pressure from fragmentation together
