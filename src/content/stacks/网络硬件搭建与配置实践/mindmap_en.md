# **Network Hardware Installation and Configuration in Practice (4th Ed.)**

## From Desk to Equipment Room

### Turning a Floor Plan into Cable Routes
- Count outlets from the distribution of classroom and office devices
- Horizontal runs reach floor panels and the building backbone continues to the equipment room
- Mark terminations along ducts and trays and distinguish indoor and interbuilding media

### Termination and Performance Tests
- Verify copper wire maps, fiber splices, and labels at both ends
- After **continuity testing**, check attenuation and crosstalk against the target link rate

## Where Each Link Terminates

### Access, Distribution, and Core
- Size access ports by outlet count and uplinks by concurrent demand
- Distribution aggregates floor links and the core connects buildings with central services

### Mapping Links to Interfaces
- A **port map** records both devices, interfaces, patch cords, and services per link
- After connecting servers and storage, verify port status and negotiated speed

### End-to-End Redundancy
- Two core switches sharing an uplink can still lose all downstream access
- Remove each link in the diagram and trace the remaining path to egress

## From Port Configuration to Service Reachability

### Switching Boundaries
- Assign access ports by `VLAN` and check permitted tags on uplinks
- Compare `Cisco` and `H3C` configurations by the intended role of each port

### Routing Between Networks
- Check outbound and return routes for each remote LAN
- `NAT` rewrites addresses and published services also require correct port mappings
- Check `ACL` direction and test both permitted and denied traffic

### Wireless Coverage and Capacity
- Place access points for dense classroom sessions and dispersed dormitory use
- Verify `AP` connectivity to the controller, then test peak load and coverage gaps

## Keeping a Verifiable Baseline

### Layered Acceptance and Monitoring
- Keep cabling reports, interface state, and service tests as separate records
- Compare traffic peaks and error counters across uplinks to localize problems

### Two Inputs to Device Recovery
- The **configuration file** restores port assignments, routes, and access rules
- The **system image** restores the runtime for retesting against the original baseline
