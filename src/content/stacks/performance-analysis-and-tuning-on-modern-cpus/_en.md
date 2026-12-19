---
title: "Performance Analysis and Tuning on Modern CPUs"
oneLiner: "Use repeatable measurements and processor events to explain hot code and test whether a change helps."
prerequisites: "Ability to compile C or C++ and read simple assembly loops."
readingApproach: "Time a fixed input repeatedly, collect counters for one hotspot, and change one factor per experiment."
sourceDigest: "986cafb5f447d66867d47c9f9326928ed85631c181fc4eb9f74a71bc73cb38df"
---

## Extended Abstract

A loop accounts for most of a program’s running time. Does it execute too often, or does each iteration spend much of its time waiting for data? Denis Bakhvalov starts with experimental design. Judging a change requires representative input, a measure of completed work, and an estimate of how much results vary between runs of the same binary.

With a credible baseline, sampling can narrow the search to a few hotspots. Hardware events help explain where the time goes. The author classifies opportunities for work in the processor by distinguishing inadequate instruction supply, constraints in the back end, work lost to bad speculation, and operations that retire. The second half follows these clues back to source code, exploring changes to function layout, data access, and branch conditions.

For an unpredictable branch, consider whether the compiler can substitute a conditional move. The change might reduce mispredictions while forcing the processor to compute both candidate values on every iteration or extending a dependency chain. Inspecting generated instructions alongside event counts and elapsed time reveals which cost dominates.

## Key Pillars

- **Measurement noise** can obscure small improvements. Hold execution conditions steady and examine the distribution of repeated measurements to distinguish variation from a real effect.
- **Sampling** identifies frequently observed paths with modest overhead. Calling context helps explain why an expensive routine appears so often.
- **Arithmetic intensity** relates operations to bytes transferred, helping estimate separate performance ceilings imposed by bandwidth and computational capacity.
- **False sharing** makes threads modifying different variables compete for the same cache line. A layout change offers a way to test that diagnosis.

## Distinctive Value & Scope

The book works through the entire experiment from observation through modification and measurement again. Some event names and analysis techniques depend on a particular microarchitecture. Before reproducing a result on another processor, check the event definitions and the conditions under which each counter advances.
