# **Software Debugging (2nd Ed.), Volume 2: Debugging on Windows**

## Which Context Owns an Address

### Process Resources and Thread State
- `EPROCESS` and `PEB` describe a process from kernel and user perspectives
- `ETHREAD` and `TEB` identify thread state, but unwinding also needs the correct register context
- Check system generation, target bitness, and `WoW64` before interpreting structure offsets

### Layers Behind a Call
- `NTDLL` links user code to kernel services while compatibility shims can alter interface behavior
- `APC` and `DPC` execution contexts impose different waiting constraints
- Managed calls need `CLR` method tables and `SOS` to interpret objects and frames

## Dispatching an Access Violation

### When the Debugger Receives Events
- Launching under a debugger exposes early events while attachment inherits existing state
- The debugger receives **first chance** before the application tries its own handlers

### Can the Application Resume
- When the debugger passes an exception on, the system tries application handlers
- `VEH` invokes registered vectored handlers while `SEH` follows protected stack frames
- An attached debugger gets a last chance if application handling fails

### Where Unhandled Errors Go
- Top-level filters, just-in-time debugging, and `WER` depend on session state and configuration
- A user dump focuses on one process while a bug-check dump can preserve kernel state

## Reconstructing a Trustworthy Call Stack

### Starting at the Faulting Instruction
- The reporting thread may already be executing error handling code
- In `WinDbg`, use `.ecxr` for the dump’s exception context and `k` for its stack

### Evidence Left by the Compiler
- `CALL` saves the return address while calling conventions govern arguments and cleanup
- Omitting frame pointers makes unwinding more dependent on metadata and target architecture

### Matching Builds and Sources
- **Symbol matching** checks build identifiers in the image and `PDB`
- Relinking can move functions and line numbers require the matching source revision

## Detecting Errors Closer to Their Origin

### Why Heap Corruption Surfaces Late
- An overwrite can go unnoticed until the heap manager checks the block during deallocation
- **Page heap** places guard pages at allocation boundaries to catch some overruns immediately

### From Parameter Contracts to Runtime Checks
- `SAL` annotations expose constraints such as buffer sizes to static analysis
- Application and driver verifiers monitor violations in their respective environments

### Recovering the Timeline Before Failure
- An `ETW` controller enables providers and consumers decode session events
- Event logs document system changes and `WHEA` identifies hardware error sources
- Align event times with dumped thread state to check the order of events
