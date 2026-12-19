---
title: "AI Systems Performance Engineering"
oneLiner: "Follow a request across GPU kernels and network links to find which optimization will get the next token to the user sooner."
prerequisites: "Familiarity with PyTorch training loops, matrix multiplication, GPU threads, and enough CUDA C++ to read a kernel."
readingApproach: "Sketch a request timeline while reading Chapters 16–18. Return to Chapters 7–9 for memory bottlenecks and use the appendix to check for omissions."
sourceDigest: "249d9b2a4744c2e3d62037492109ff06530f563f9cc2a94ac91cd7c3428c5e7f"
---

## Extended Abstract

A long prompt entering a batch can interrupt a conversation that has already started streaming. Separate pools of GPUs for prompt processing and generation could protect the conversation. But now the second pool has to wait for attention keys and values from the first. Chris Fregly uses tradeoffs like this to ask which part of the wait matters to the user.

The book starts with connections within and between racks and works through operating systems, containers, networks, and storage to a single GPU. Inside a kernel, the questions become how much work a memory access supports and how many registers a thread block occupies. Back in PyTorch, a compiler that fuses operators changes how often intermediate results travel to memory and which counters deserve attention next.

Try drawing two timelines for the same request in Chapter 17. Measure the interval from queue entry to the first token on one and gaps between successive tokens on the other. Mark the cache transfer on both. Which parts can overlap with computation? The answer helps specify the interconnect a split deployment would require.

## Key Pillars

- **Arithmetic intensity** measures work per byte moved. It helps distinguish a kernel that needs more bandwidth from one approaching its compute limit.
- **Occupancy** depends on registers and shared memory. Forcing down the register count can cause spills that introduce additional memory traffic.
- **Pipelining** lets one group of threads fetch the next tile while another processes a ready tile. Synchronization makes the handoff safe.
- **Cache scheduling** accounts for both capacity and location. Reusing a shared prefix saves computation, but retrieving remote state takes time.

## Distinctive Value & Scope

Fregly follows local kernel changes all the way to serving latency. The appendix provides a useful checklist of things to investigate. Gains from individual entries rarely add up independently. A change in hardware, interconnect, or the distribution of prompt lengths calls for a fresh measurement of the case for separate pools.
