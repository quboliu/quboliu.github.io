# **Debugging Wars: A Collection of Software Debugging Cases**

## What Remains of a Lost Post

### Lifetime of the Evidence
- A **live browser** can retain heap copies after the editor clears
- Use the process memory map to estimate the search area

### From a Phrase to a Draft
- A distinctive sentence identifies candidate fragments
- Compare beginnings, endings, and the latest edit across copies
- Decode the bytes with the original encoding and check paragraph continuity

## Choosing Evidence by Symptom

### Power Service Crashes
- Recover the faulting instruction and caller from the **exception context**
- Compare successive crashes for a recurring call path

### Unresponsive Windows
- Trace a frozen `PowerPoint` window to its message dispatcher
- Follow a reader thread’s lock wait to the owner
- Confirm **deadlock** by checking that no participant in the cycle can advance

### Busy Loops and System Stalls
- A single dump places execution at one instant
- Sample repeatedly and inspect branch conditions for a way out
- A stalled system may have a long-running deferred procedure call (`DPC`)

## How Debuggers Interpret State

### Layouts and Versions
- Match symbols to the target `Windows` build first
- Separate heap metadata from text by locating the block header and payload

### Runtime Visibility
- `SOS` uses `CLR` metadata to interpret managed objects
- Trace the startup stack from runtime initialization to managed entry
- Compare which execution units `Android` and `Windows` debuggers can suspend

## Testing Explanations with Controls

### A Baseline for Sleep and Resume
- Record a normal power transition with an `ACPI` trace
- Align the failed resume with its last completed stage

### Timing Changes Under Observation
- A **breakpoint** can erase the thread interleaving behind a failure
- Compare event order during free execution and single stepping
