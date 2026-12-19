---
title: "Network Hardware Illustrated"
oneLiner: "Tracing frames inside a device gives practical meaning to port speeds, switching capacity, and forwarding specifications."
prerequisites: "Familiarity with local networks, Ethernet frames, and IP addresses."
readingApproach: "Keep a switch data sheet nearby and mark which operation each port speed, capacity figure, and packet rate constrains."
sourceDigest: "59d3aa4ecc946a4333996badb0c4e98cd963b13b3ba4b864a2cd3ec3c060489c"
---

## Book Abstract

Two switches have the same number of gigabit ports. Will they carry the same traffic when every port is active? Small frames force the hardware to make many more forwarding decisions per second. If traffic converges on one uplink, frames can queue at the exit while capacity inside the chassis goes unused. Kenichi Miwa uses distinctions like these to teach readers how to interpret a data sheet.

The book opens up a chassis to examine interfaces, chips, memory, and power supplies. It then follows a frame through a layer two switch and considers what changes at a subnet boundary. Routers and layer three switches both consult routes, but their interfaces and workloads differ. Firewalls need room to remember sessions. On a wireless link, stations take turns using a shared channel.

The final chapter brings those observations into purchasing decisions. Traffic patterns and installation constraints narrow the field before buyers compare test conditions, interoperability, maintenance, and support costs. The products and radio standards reflect the time of writing. The sequence of questions remains useful when comparing a new generation of equipment.

## Mental Models

- **Read specifications along the path**: Mark rates and contention at ingress, across the fabric, and at egress to locate the first limit.
- **Identify the lookup**: Destination hardware addresses, network prefixes, and session records reveal what a device must remember.
- **Bring the site into selection**: Match cable reach, transceivers, racks, power, and cooling to the installation site.

## Core Theses

- **Bandwidth and packet rate both matter**: Shorter frames at a fixed bit rate require more lookups per second and can exhaust forwarding capacity first.
- **Inter-VLAN traffic needs routing**: One chassis can switch and route. Hosts on separate VLAN subnets still exchange traffic through a gateway.
- **Session count and creation rate differ**: Long connections occupy table entries while bursts of short connections test the rate of session creation.
- **Coverage alone cannot predict capacity**: Even within range, interference and contention for airtime can reduce usable throughput.

## Chapter Guide

1. **Chapter 1 — Network Hardware Fundamentals**: Connects Ethernet signaling, copper, and fiber to chips, interfaces, power supplies, and racks.
2. **Chapter 2 — Understanding Layer 2 Switches**: Relates address learning and frame forwarding to capacity, spanning trees, link aggregation, and VLANs.
3. **Chapter 3 — Routers and Their Many Functions**: Moves from longest prefix matching to access links, redundancy, startup, and management.
4. **Chapter 4 — Layer 3 Switch Performance and Features**: Compares traffic within and between VLANs to locate the routing step.
5. **Chapter 5 — Firewall Functions and Threat Prevention**: Connects zones, policies, and session handling to concurrency and address translation table limits.
6. **Chapter 6 — The Spread and Fundamentals of Wireless LANs**: Covers contention, association, radio standards, access point management, interference, and coverage.
7. **Chapter 7 — Selecting Network Hardware**: Takes a purchase from proposals to quotations, weighing test results, physical constraints, availability, and support.
