# **Computer Networking Illustrated (4.0)**

## From URL to Network Card

### Following a Page Request
- The browser extracts the hostname and uses `DNS` to find a server address
- The kernel looks up the destination `IP` to select a next hop and interface
- Follow application bytes into transport segments and link frames at the network card

### A Destination That Survives Disconnection
- `ping` tests reachability through `ICMP` echo requests and replies
- **Loopback** traffic returns through the local stack without crossing a physical interface

## Sharing Connections across Page Resources

### Reuse and Keepalive
- **Persistent connections** in `HTTP/1.1` save later requests another handshake
- `TCP` keepalive probes an idle peer for signs of life

### Waiting under Multiplexing
- `HTTP/2` interleaves frames from multiple streams over one ordered byte sequence
- **Head-of-line blocking** lets one missing segment delay later data on other streams
- `HTTP/3` uses independent `QUIC` stream delivery to limit cross-stream blocking

## What Each Peer Knows

### Handshake and Acceptance
- The server tracks incomplete handshakes after receiving a `SYN`
- Established connections can queue until the process calls `accept`

### Acknowledgments and Windows
- A cumulative `ACK` identifies the next expected byte, even if the application has read nothing
- The receive window advertises capacity while the congestion window constrains data in flight

### Removing an Acknowledgment
- A later cumulative acknowledgment can cover a lost `ACK` before retransmission
- The sender retains unacknowledged bytes and retransmits on timeout

## Why a Connection Goes Silent

### Process Crash and Host Power Loss
- A surviving kernel can close sockets when a process exits
- Abrupt power loss can leave the peer without any shutdown packet

### After Unplugging the Cable
- With data outstanding, missing acknowledgments can lead to retransmission timeout
- An idle connection without probes can retain its state for a long time
- Compare traces with configuration to separate protocol rules from local timer settings
