# **Garbage Collection Algorithms and Implementation**

## Can Two Objects in a Cycle Be Reclaimed?

### Removing the Last External Reference
- Draw `A → B → A` and remove the sole path from a root to `A`
- Both **reference counts** remain one, so neither object triggers reclamation
- Tracing again from the roots reaches neither object

### Trial Counts for Python Containers
- Copy candidate container counts and subtract references internal to the candidate set
- A positive remainder indicates a reference from outside the set
- Trace from those containers to retain reachable objects with temporary zero counts

## Will the Next Allocation Fit?

### Marking and Sweeping
- Mark live objects from roots and sweep holes into **free lists**
- Two eight-byte holes may fail to fit one twelve-byte object
- Size classes narrow the search while lazy sweeping defers work until allocation

### Contiguous Space after Copying
- `Cheney` uses the destination semispace as a queue while copying reachable objects
- Scanning ends when the scan pointer catches the allocation pointer
- Copying enables bump allocation at the cost of reserved evacuation space

### Compaction and Block Reuse
- Two-finger compaction moves live objects from the tail into earlier holes
- `RC Immix` coalesces count updates and reuses space in blocks and lines

## Repairing References after Relocation

### Moving a Shared Object Once
- Leave a **forwarding pointer** at the original location after the first copy
- Redirect the second reference to preserve sharing between both paths

### Precise and Conservative Identification
- Conservative scanning can retain objects when integers resemble addresses
- To avoid corrupting integers that resemble pointers, collectors may pin their possible targets

### Three Runtime Case Studies
- The `Dalvik` case follows heap layout through marking and sweeping
- `Rubinius` identifies exactly which pointers need repair after copying
- Object representations in `V8` guide pointer identification and repair during compaction

## The Cost of Tracing Less at Once

### External Roots for Young Collections
- Young objects surviving repeated collections may move to the old generation
- A **write barrier** records clues to references from old objects into young space

### Pointer Changes between Increments
- A `Steele` barrier can arrange to rescan a modified source object
- A `Yuasa` barrier preserves the old target before the reference changes
