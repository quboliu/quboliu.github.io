---
title: "Computer Networking"
subtitle: "A Top-Down Approach"
oneLiner: "A newly connected laptop reveals how hosts discover the next hop, routers forward packets, and networks choose paths."
prerequisites: "Comfort with simple pseudocode, binary prefixes, and paths through a graph."
readingApproach: "Use the web request at the end of Chapter 6 to revisit forwarding in Chapter 4 and routing in Chapter 5. Redraw the switched segment."
sourceDigest: "3f041fb8426329fcebbd372ce553d63e49aa04b57864565cdf8661eb23cfec1a"
---

## Extended Abstract

A laptop has just joined a campus network. Its user knows the website’s name, but the machine lacks even its own network address. In Chen Ming’s Chinese translation of the eighth edition, the closing example of Chapter 6 turns this situation into an ordered series of questions. Where does the resolver’s address come from? Whose Ethernet address will carry the query toward another network?

The earlier chapters work down from applications through names, ports, and reliable byte streams. Two chapters then divide the work of the network layer. The data plane examines fields in the packet at hand and consults a table. The control plane addresses a wider question. When a link cost changes, which routers need to update the next hop for a particular prefix?

At the link layer, switches and routers appear along the same path. A switch learns which ports lead to hosts by observing source addresses on incoming frames. A router extracts the datagram, selects an exit, and encapsulates it again. The chapters on wireless networks and mobility explore what happens when users change where they attach to the network.

## Key Pillars

- **Dynamic configuration** supplies an address, a default gateway, and a DNS server. A host can send its initial discovery message before it knows where the configuration server lives.
- **Longest prefix matching** resolves overlapping entries. A more specific destination can use a different exit from the aggregate route.
- **Link state** gives routers topology and cost information for computing paths. Distance vector algorithms update estimates using distances advertised by neighbors.
- **Address resolution** connects adjacent layers. Once a host selects the next hop’s network address, it still needs a hardware address for local delivery.

## Distinctive Value & Scope

The translation gives readers a concrete way to distinguish the Chinese terms for forwarding and routing. Representing one topology as switch tables, forwarding entries, and exchanges of control messages reveals what each device knows. Configuration syntax and diagnostic logs remain specific to the equipment.
