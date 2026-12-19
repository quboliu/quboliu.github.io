---
title: "UNIX Systems for Modern Architectures"
subtitle: "SMP and Caching for Kernel Programmers"
oneLiner: "How cache hardware identifies copies of data determines what a UNIX kernel must do to keep shared memory usable across processors."
prerequisites: "Familiarity with virtual addresses, page tables, cache lines, and kernel critical sections."
readingApproach: "Draw two virtual mappings of a single physical page and compare the cache designs in Chapters 3 through 6."
sourceDigest: "2b34f8124ec861cdda18ab33022b0c67474f79dd446235307cfa03f4de2752ab"
---

## Extended Abstract

Two processes map a shared page at different addresses. One writes a new value. What will the other read through its own mapping? A page table gives only part of the answer. Curt Schimmel asks which address bits select a cache location and which tag establishes a hit. Those choices determine the kernel’s responsibilities when managing mappings.

The first half varies the organization of the cache one feature at a time. Adding an address space identifier can distinguish identical virtual addresses in different processes. It may still leave several aliases for the same physical page. Separating these problems clarifies what can safely remain cached across a context switch, an unmap operation, or the reuse of a frame.

The second half introduces multiple processors. Schimmel examines a kernel that concentrates work on one processor before exploring designs that protect shared structures with separate locks. Even if each processor sees an up-to-date copy of a variable, another processor can intervene between testing a queue and removing its first element.

## Key Pillars

- **Address aliases** can give one piece of data multiple cache locations. Taking cache indexing into account when selecting mappings can reduce the number of copies requiring maintenance.
- **Address space identifiers** distinguish equal virtual addresses. The kernel must account for entries bearing an old identifier before reassigning it.
- **Spin locks** keep a processor checking for release. If the holder cannot run soon, waiting processors spend cycles without making progress.
- **Cache coherence** protocols coordinate copies of a line. Reasoning about the order of accesses to different locations also requires the memory model.

## Distinctive Value & Scope

The book sets the software work required by a mapping change alongside the guarantees supplied by hardware. This makes it particularly useful for uncovering assumptions during a kernel port. The machines in the 1994 original serve as comparative examples. Consult the target processor manual for specific maintenance instructions.
