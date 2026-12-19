# **Network Hardware Illustrated**

## Where a Frame Can Queue

### From Ports to the Backplane
- Port speed limits one link and **switching capacity** limits total internal traffic
- Several inputs converging on one uplink can fill its output queue first

### Bandwidth and Packet Rate
- Shorter frames at a fixed bit rate require more lookups per second
- Compare `Gbps` and `Mpps` to see whether small frames exhaust forwarding capacity first
- Check test frame sizes and bidirectional accounting before comparing devices

## Which Table Guides Forwarding?

### Inside a Broadcast Domain
- A switch learns ports from source `MAC` addresses and forwards by destination `MAC`
- A `VLAN` defines a broadcast domain and a spanning tree prevents forwarding loops
- Aggregation raises total capacity while a single flow may use just one member link

### Crossing a Subnet Boundary
- Traffic between `VLAN` subnets needs a gateway even inside one chassis
- Routers and layer-three switches both use **longest prefix matching**

### What a Firewall Remembers
- Zones and policies govern which new sessions may start
- Long connections occupy **session table** entries while short bursts tax session setup rates
- With `NAT` enabled, also check translation table capacity

## Sharing Wireless Airtime

### Coverage and Capacity
- **Coverage** indicates where stations can connect to an access point
- Stations share a channel’s airtime, reducing throughput available to each

### Access Point Placement
- Overlay station density on the coverage map to locate busy areas
- Check neighboring channel assignments so interference does not erase added capacity

## Matching Specifications to the Site

### From Cable to Rack
- Use link distance to select copper, fiber, and compatible transceivers
- Verify rack space, redundant power, and available cooling

### Purchase and Maintenance Costs
- Test representative traffic and verify interoperability with deployed equipment
- Include maintenance duration, spare parts, and support in cost comparisons
