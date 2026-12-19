---
title: "AI Systems Performance Engineering"
oneLiner: "Follow a request across GPU kernels and network links to find which optimization will get the next token to the user sooner."
prerequisites: "Familiarity with PyTorch training loops, matrix multiplication, GPU threads, and enough CUDA C++ to read a kernel."
readingApproach: "Sketch a request timeline while reading Chapters 16–18. Return to Chapters 7–9 for memory bottlenecks and use the appendix to check for omissions."
sourceDigest: "7fa00052217b5d2fa2acb42cf7e52fc05e66fedee7daee870a7c37bcebbea4ce"
---

## Book Abstract

A server gets faster GPUs, yet users still wait almost as long for the first word. A request spends time in a queue before the server processes the prompt and begins to generate tokens. If a handful of long prompts occupy the workers, how much can a faster matrix multiplication actually save?

The book follows data from storage through the operating system and network into GPU memory and on to the execution units. Inside a kernel, the first estimate is how many operations each byte of traffic buys. Profiling then reveals stalled loads, divergent branches and synchronization costs. A distributed training trace puts the savings back into context by showing which operations already overlapped a transfer.

For inference the same reasoning applies to separating prefill from decode. Two pools of workers can choose their own batch sizes, but they must exchange attention state. Prompt lengths, arrival rates and the bandwidth between pools determine whether the exchange pays off. Testing the proposed configurations means replaying a representative mix of requests and measuring both the first token and the gaps between subsequent tokens.

## Mental Models

- **Follow the critical path**: Align host launches, device execution and transfers to find the dependency holding up completion.
- **Budget bytes**: Combine arithmetic intensity with available bandwidth to estimate attainable throughput.
- **Separate latency measures**: Time to first token includes queuing and prompt processing, while intertoken gaps capture streaming behavior.

## Core Theses

- **Occupancy has a cost**: A smaller register budget can admit more warps while causing spills and extra memory traffic.
- **Fusion saves round trips**: Fused operators can keep intermediates on chip and eliminate launches.
- **Dependencies limit overlap**: Transfers can overlap independent work, but consumers must wait for their inputs.
- **Disaggregation adds traffic**: Moving decode to another machine requires bandwidth and destination memory for cached keys and values.

## Chapter Guide

1. **Chapter 1 — Introduction and AI System Overview**: Training costs motivate a baseline for measuring system improvements.
2. **Chapter 2 — AI System Hardware Overview**: Hardware topology determines the path between processors, accelerators and memory.
3. **Chapter 3 — OS, Docker, and Kubernetes Tuning for GPU-Based Environments**: CPU affinity and container limits affect how quickly hosts feed GPUs.
4. **Chapter 4 — Tuning Distributed Networking Communication**: Collective operations expose contention along shared network paths.
5. **Chapter 5 — GPU-Based Storage I/O Optimizations**: Direct storage access removes staging copies through host memory.
6. **Chapter 6 — GPU Architecture, CUDA Programming, and Maximizing Occupancy**: Block resource requirements bound the number of resident warps.
7. **Chapter 7 — Profiling and Tuning GPU Memory Access Patterns**: Address traces reveal when neighboring loads can coalesce.
8. **Chapter 8 — Occupancy Tuning, Warp Efficiency, and Instruction-Level Parallelism**: Independent instructions and additional warps offer complementary ways to hide latency.
9. **Chapter 9 — Increasing CUDA Kernel Efficiency and Arithmetic Intensity**: Tiling reuses operands to perform more work per byte.
10. **Chapter 10 — Intra-Kernel Pipelining, Warp Specialization, and Cooperative Thread Block Clusters**: Specialized warps stage inputs and compute results while clusters coordinate blocks.
11. **Chapter 11 — Inter-Kernel Pipelining, Synchronization, and CUDA Stream-Ordered Memory Allocations**: Streams and events order work and defer deallocation until the last use.
12. **Chapter 12 — Dynamic Scheduling, CUDA Graphs, and Device-Initiated Kernel Orchestration**: Graph replay and device launches reduce host involvement in different workloads.
13. **Chapter 13 — Profiling, Tuning, and Scaling PyTorch**: Training traces expose gaps between loading, operator execution and gradient synchronization.
14. **Chapter 14 — PyTorch Compiler, OpenAI Triton, and XLA Backends**: Graph capture and operator fusion shape the resulting device code.
15. **Chapter 15 — Multinode Inference, Parallelism, Decoding, and Routing Optimizations**: Model partitioning and request placement jointly determine communication costs.
16. **Chapter 16 — Profiling, Debugging, and Tuning Inference at Scale**: A slow request reveals where queuing, execution and network waits accumulate.
17. **Chapter 17 — Scaling Disaggregated Prefill and Decode for Inference**: Sizing separate worker pools requires accounting for state transfers.
18. **Chapter 18 — Advanced Prefill-Decode and KV Cache Tuning**: Prefix reuse trades cache capacity for less repeated prompt computation.
19. **Chapter 19 — Dynamic and Adaptive Inference Engine Optimizations**: Changing demand calls for adjustments to batching and scheduling.
20. **Chapter 20 — AI-Assisted Performance Optimizations and Scaling Toward Multimillion GPU Clusters**: Automated tuning meets the coordination limits of prospective multimillion GPU installations.
