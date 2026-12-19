# **AI Systems Performance Engineering**

## Measuring Critical-Path Gains

### From User Waits to Device Traces
- **Time to first token** includes queueing behind long prompts and processing the prompt itself
- **Intertoken gaps** reveal pauses users experience during streaming decode
- Align host launches, device work and transfers to find the last dependency to finish

### Arithmetic Intensity and Throughput Bounds
- Estimate useful work per byte moved in `FLOPs/byte`
- Bound throughput by the lower of peak compute and bandwidth times arithmetic intensity

## Using Hardware Within a Kernel

### Coalescing and Tiling
- Adjacent threads accessing aligned consecutive addresses can coalesce memory transactions
- **Tiling** reuses on-chip operands across multiple multiply-add operations

### Residency and Useful Work
- Lower register limits can raise occupancy while generating costly spills
- Divergent warps execute paths with fewer active lanes
- Schedule independent instructions to fill gaps left by memory stalls

### Pipelines Within a Kernel
- Specialized warps fetch the next tile while others compute on the current tile
- Wait for the final reader before recycling a staging buffer

## From Host Input to Multi-GPU Training

### Feeding the Device
- Check whether CPU affinity or container limits explain `GPU` idle periods
- Count staging copies on host-mediated and direct storage paths

### Compilation and Launch Costs
- Operator fusion in `PyTorch` can eliminate intermediate writes and kernel launches
- `CUDA Graphs` capture recurring work to reduce host submission overhead

### How Much Communication Can Overlap
- `CUDA` streams and events overlap independent transfers and computation
- Map competing gradient reductions onto shared links in the network topology
- Count only communication still exposed after overlapping computation finishes

## Allocating Inference Capacity

### Disaggregating Prefill and Decode
- **Prefill** processes prompts in bulk while **decode** repeatedly reads accumulated state
- Separate pools can tune batches independently but must transfer and accommodate the `KV` cache

### Prefix Reuse and Adaptive Scheduling
- Caching common prefixes saves recomputation but competes with new requests for memory
- Replay realistic prompt lengths and arrivals to compare throughput and tail latency
