# **Linux Device Drivers (3rd Ed.)**

## Inside the `scull` Character Device

### Registration Makes Callbacks Reachable
- Initialize state and locks before `cdev_add` makes the device reachable
- `open` locates the instance and keeps it in `private_data` for later calls

### Chunked Storage and Offset Arithmetic
- A `quantum` stores bytes and a `qset` groups pointers to quanta
- Split a file position into list node, quantum index, and byte offset
- Allocate missing blocks on demand and report partial progress at a block boundary

### Two Concurrent Opens
- Independent opens have separate positions but share the backing storage
- Serialize lookup and allocation so two writers cannot replace the same pointer

## Several Ways to Access One Buffer

### Waiting in the Pipe Variant
- Readers wait for data when empty and writers for space when full
- **Release the lock before sleeping** so producers can run, then recheck on wakeup

### Readiness and Notification
- `poll` registers wait queues and returns current readiness flags
- Asynchronous notifications and blocking operations must agree on buffer state

### Exclusion or Completion
- Process context permits semaphores while spinlock holders cannot sleep
- A `completion` signals the end of a particular operation

## Constraints on Hardware Access

### Registers and Interrupts
- Reserve ports or mapped regions before accessing registers at device width
- Check device status to identify the source on a shared interrupt line
- A `tasklet` cannot block while workqueue callbacks may sleep

### Which Agent Interprets the Address?
- Large physically contiguous allocations leave fewer choices than virtual contiguity
- `mmap` establishes user mappings and `DMA` mappings provide device-visible addresses

### Work Units Across Subsystems
- Block drivers complete disk requests while `snull` transfers socket buffers
- `TTY` callbacks also handle line settings and control operations

## From Bus Matching to Teardown

### Enumeration and Binding
- `sysfs` exposes bindings between buses, devices, and drivers
- `PCI` drivers claim resources after matching and `USB` drivers target interface endpoints

### Unwinding and Hot Unplug
- Unwind acquired resources in reverse order after partial initialization
- Stop new transfers on disconnect and account for outstanding `URB` requests
- Release retained driver state only after the **last reference** disappears
