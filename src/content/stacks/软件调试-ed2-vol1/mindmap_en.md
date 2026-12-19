# **Software Debugging (2nd Ed.), Volume 1: Hardware Foundations**

## How a Source Line Stops a Processor

### From Source Location to Exception Entry
- Debug information maps a source line to one or more instruction addresses
- Compare `Intel` and `ARM` exception entry by marking return locations and saved state

### The Software Breakpoint Cycle
- Save the first byte of the target instruction before replacing it with `INT 3`
- After the trap, restore the byte and return the instruction pointer to the target
- Use `TF` to step the original instruction before restoring a persistent breakpoint

### Finding the Instruction Behind a Write
- A **hardware watchpoint** triggers on address and access type to reveal unexpected writes
- Comparator count and supported access widths limit simultaneous watches

## How Much History Survives a Stop

### Registers and Branch History
- Registers show current state while branch records preserve recent control transfers
- `CpuWhere` uses recorded branches to reconstruct part of the execution path
- **Buffer wraparound** can erase earlier branches, so gaps cannot rule out a path

### Counters, Machine Checks, and External Observation
- Performance counters total events while branch traces preserve their order
- `MCA` exposes processor records of hardware errors to system software
- `JTAG` supplies an external observation path within the target chip’s capabilities

## Which GPU Threads Have Stopped

### Instructions and Execution Groups
- Trace `CUDA` through `PTX` to the machine instruction carrying the breakpoint
- Threads share execution resources within `NVIDIA` warps and `AMD GCN` wavefronts
- Check the active mask and selected thread before interpreting a single step

### From Submission to Device Execution
- The `Intel GPU` command ring carries work and execution units hold thread state
- Compare graphics debugger, `Gator`, and `Kbase` views of `Mali` execution
- Compare offline `PowerVR` compilation with breakpoint positions in `PVR-GDB`

## Designing Software for Diagnosis

### Call History and Data Origins
- A **stack trace** reveals active calls while completed calls may leave no frame
- Record the producer at thread handoff to preserve data provenance

### Evidence for Intermittent Failures
- Self-checks flag broken invariants early and automated reports preserve context
- Choose record detail by reproduction needs, runtime overhead, and confidentiality
