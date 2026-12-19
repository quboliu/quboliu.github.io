# **Linux Device Driver Development in Detail**

## Defining I/O with Virtual Devices

### Device Nodes and Callbacks
- Module initialization registers device numbers and connects file operations to the driver
- Follow the node to `open` to identify the selected device instance

### Bounded Memory Access
- `globalmem` computes transferable bytes from the current offset and capacity
- Advance by the actual transfer and test short reads and boundary cases

### From Array to Queue
- Reading `globalfifo` frees space and writing increases the available data
- Mutual exclusion keeps buffer contents and length consistent during updates

## What Waiting Applications Observe

### Empty and Full Queues
- Readers await data and writers await space, releasing locks needed by their peers
- A nonblocking operation reports `EAGAIN` when progress must wait
- **Recheck after waking** because another reader may have drained the queue

### Readiness and Completion
- `poll` and `SIGIO` report readiness, leaving the application to perform the transfer
- A **completion notification** reports the outcome of a specific asynchronous request

## Turning a Button Press into One Event

### Contact Bounce and Resampling
- One mechanical press can produce several pin transitions
- A **debounce timer** delays resampling until the pin level can settle
- Record the event and wake readers only after confirming a state change

### Execution Context Limits
- Hard interrupts cannot sleep and can protect shared state with spinlocks
- Delegate blocking follow-up work to a workqueue thread

### Hardware Data Paths
- Read mapped status registers at the width required by the chip
- `DMA` lets the controller transfer buffer contents directly

## Buses, Chips, and Subsystems

### Splitting a Peripheral Transaction
- The `I2C` adapter transfers messages and the peripheral driver interprets registers
- `PCI` matching precedes resource discovery through configuration space

### Device Classes and Data Units
- Block devices handle queued requests while network interfaces exchange packets
- An `LCD` couples pixel layout to scan timing while `ALSA` manages audio streams
- `MTD` exposes common operations while respecting `NOR` and `NAND` erase constraints

### Porting and Diagnosis
- Use serial logs to compare interrupt, state update, and wakeup order
- Check endianness, alignment, and interface changes between Linux `2.4` and `2.6`
