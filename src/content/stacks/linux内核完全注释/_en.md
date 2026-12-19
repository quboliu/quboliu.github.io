---
title: "A Heavily Commented Linux Kernel Source Code"
subtitle: "Linux Version 0.11"
oneLiner: "Page table updates in Linux 0.11 connect process creation, write protection faults, and physical page reclamation."
prerequisites: "C pointers, bit operations, paging, and enough assembly to follow a function call."
readingApproach: "Jump from process creation in Chapter 8 to Chapter 13. Track two mappings and one write to a single physical page."
sourceDigest: "da4ed9425d01378aa6226931ebd3444c320b0e0797d3da361d7bf6a59f9e3398"
---

## Extended Abstract

Copying every byte of a parent process would waste considerable work if the child immediately loaded a different program. The Linux 0.11 code annotated by Zhao Jiong offers a way to defer that expense. Parent and child can read the same physical page while the kernel withholds permission to write. Only an attempted modification forces a decision about allocating a second page.

The path crosses process management, memory management, and the exception entry code. Copying page tables increments the reference count of an ordinary shared page and restricts writes through both mappings. When a write violates protection, the processor saves state and the exception handler examines an error code. If another user still needs the page, the kernel allocates a new one and copies the contents. With just one user left, restoring write permission suffices.

The commentary follows source files, but an event provides a useful alternative reading order. Draw two timelines. In one, the parent exits first. In the other, the child writes first. Record the physical address, writable bit, and reference count after each step. Both sequences can leave the child with a private page at different copying costs.

## Key Pillars

- **Address translation** starts with a segment base and offset. The page directory and page table then translate the linear address into physical memory.
- **Shared mappings** require protecting the original mapping too. Otherwise the parent could still alter the child's data directly.
- **Fault dispatch** distinguishes a missing page from a protection violation on a present page.
- **Reclamation** drops a reference when a mapping disappears. An ordinary managed page becomes reusable when its last reference goes away.

## Distinctive Value & Scope

The line commentary lets readers account for the actual bytes moved during process creation. This early kernel tracks physical pages in a compact array of counts. Modern kernels handle more page types and concurrent users, so the accounting rules require a fresh look on newer systems.
