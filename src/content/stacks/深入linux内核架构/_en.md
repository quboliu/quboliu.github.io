---
title: "Professional Linux Kernel Architecture"
oneLiner: "Trace references among kernel structures to see how tasks, physical memory, and file mappings interact."
prerequisites: "Familiarity with C structures, linked lists, bit operations, and operating system fundamentals."
readingApproach: "Read Chapters 3 and 4 alongside the chapter on reclaim. Draw both lookup directions for one file-backed page."
sourceDigest: "75cce800932a964ae07cba6423e099ebd60496db09957451fbd26a428c209174"
---

## Extended Abstract

A process starts with a virtual address and accesses a page of a file. The kernel may start with a physical frame and need to discover which processes still use it. These questions concern the same data but run in opposite directions. Wolfgang Mauerer uses relationships like these to explain why the kernel maintains several indexes for one object.

Process management introduces task descriptors and scheduling entities. The discussion of physical memory organizes frames into nodes and zones. Virtual memory shifts attention to what a process may do within a range of addresses. By the time filesystems and page reclaim enter the picture, readers can connect a file, several address spaces, and a limited supply of physical memory.

Mauerer often follows a structure definition with a diagram of pointers and selected code showing who modifies the fields and when. For copy on write, mark the pages a parent and child share and the page tables each owns. The diagram then reveals which relationships a write protection fault can change.

## Key Pillars

- **Fair scheduling** uses weighted virtual runtime to account for the processor time a task receives. The run queue uses it to order scheduling entities.
- **Buddy allocation** groups contiguous frames into blocks whose sizes are powers of two. Large blocks split on demand and eligible buddies merge on release.
- **Virtual memory areas** describe permissions and backing objects for address ranges even when some addresses have no resident page.
- **Reverse mapping** helps reclaim code work from a physical page to candidate address spaces and then inspect the relevant page table entries.

## Distinctive Value & Scope

The book is especially useful when a structure field raises two questions. Why does it exist, and who maintains it? The account centers on Linux 2.6.24 with selected changes from the next two releases. The method of tracing relationships travels well, though field definitions and locking boundaries need checking in other versions.
