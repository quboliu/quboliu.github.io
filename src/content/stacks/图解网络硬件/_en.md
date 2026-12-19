---
title: "Network Hardware Illustrated"
oneLiner: "Tracing frames inside a device gives practical meaning to port speeds, switching capacity, and forwarding specifications."
prerequisites: "Familiarity with local networks, Ethernet frames, and IP addresses."
readingApproach: "Keep a switch data sheet nearby and mark which operation each port speed, capacity figure, and packet rate constrains."
sourceDigest: "50c9ef347d7a2d344ed6a290feb6870be9163ed5e6a9078ed1f045132269d5ce"
---

## Extended Abstract

Two switches have the same number of gigabit ports. Can they carry the same traffic when every port is busy? Kenichi Miwa takes the question inside the chassis. Signals pass through an interface, frames require lookups and queue space, and the selected output port must eventually transmit them. The rate printed on the front panel describes only part of that journey.

The book connects cabling and Ethernet standards to the components that process traffic. Following frames through those components helps distinguish a Layer 2 switch, a router, and a Layer 3 switch. A single device may use hardware addresses within a VLAN and consult a routing table between subnets. Firewalls and wireless access points introduce further questions about the number of sessions a device can track and the number of stations sharing a channel.

Internal diagrams, wiring examples, and specification tables support a useful thought experiment. Divide the same volume of traffic into more short frames. Which components now have to perform more operations? By the chapter on equipment selection, it becomes clear why manufacturers list packets per second separately from bits per second.

## Key Pillars

- **Address learning** associates incoming source addresses with ports. An unknown unicast destination causes flooding within the relevant broadcast domain.
- **Loop prevention** keeps active forwarding paths free of cycles even with redundant wiring. Port states can change after a link fails.
- **Routing between subnets** requires a next hop for the destination network and a fresh frame header appropriate for the outgoing link.
- **Wireless access** divides available airtime among stations. Coverage planning also has to account for channel overlap and interference from nearby equipment.

## Distinctive Value & Scope

The book turns purchasing figures into testable questions, such as which limit a workload of small packets will reach first. Its examples reflect the interfaces and wireless standards of their time. For a current purchase, check the conditions under which the exact model was tested with the intended features enabled.
