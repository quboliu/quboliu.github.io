---
title: "Linux Device Drivers"
oneLiner: "A memory-backed character device reveals how a driver keeps state consistent across concurrent calls and hardware events."
prerequisites: "Familiarity with C pointers, dynamic allocation, and Unix file operations, plus an isolated environment for building modules."
readingApproach: "Sketch the storage layout of scull, trace two concurrent writes, then inspect where its pipe variant sleeps and wakes callers."
sourceDigest: "9e90c552c9eaf33cccb7a3f564f5727023afc8c2aba7ea5089e20a50178a4908"
---

## Extended Abstract

Some of the hardest driver problems require no special hardware. The book’s scull device keeps data in memory so another process can open it and read the bytes back. If two callers write to the same location for the first time, both may discover that storage has yet to be allocated. The race is visible before anyone consults a register manual.

The authors establish module loading and unloading, device numbers, and file operations, then introduce debugging and concurrency control on working code. A pipe variant bounds the storage and forces the driver to arrange for readers and writers to wait. Interrupt handling changes the execution context. Code that could once sleep may now have to return promptly.

The later chapters move into physical hardware and specialized subsystems. Follow a device from discovery through driver binding to removal and the connections among allocation, data transfer, and object management become apparent. If an application still holds an open file after unplugging the device, the order of cleanup matters to the safety of the next access.

## Key Pillars

- **Mechanism and policy** guide the choice of capabilities to expose. Leaving decisions about use to applications lets one device serve several purposes.
- **Segmented storage** lets scull allocate space on demand. Several calculations translate a file offset into a particular block and byte within it.
- **Sleeping and locking** interact closely. A reader must release any lock the producer needs before waiting and check the condition again after reacquiring it.
- **Deferred execution** lets an interrupt handler finish urgent device operations first. Whether the remaining work needs to sleep helps determine where to run it.

## Distinctive Value & Scope

The third edition is particularly useful for learning to design a test device that repeatedly exposes edge cases. It targets early Linux 2.6. Device models and bus interfaces have evolved, so consult comparable drivers in the target source tree when porting examples.
