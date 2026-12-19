---
title: "Linux Internals"
oneLiner: "Follow a C program from compilation to execution to see how Linux represents processes, address spaces, and files."
prerequisites: "Familiarity with C pointers, basic assembly, processor registers, and paging."
readingApproach: "Compare a small executable with its process mappings, then revisit the file system chapters from the point where the program opens a file."
sourceDigest: "fc46dc08ea9f4482a3f4ab794d4906f1795f8f5c38d9cc5b194dbcd4b9668d56"
---

## Extended Abstract

Start two copies of a program and each can change its global variables independently, even though there is only one executable on disk. Luo Qiuming starts with a small C program and asks what the compiler put in the file, what addresses the kernel arranged at load time, and which memory the processor ultimately accesses.

A picture of the address space helps explain what the kernel must save across a context switch and where the scheduler finds tasks ready to resume. A request to read a file raises a second question. How does the kernel locate the data? The second half follows directories, files, and open instances through the virtual file system into a concrete disk layout, then examines caching, memory reclaim, and block devices.

Try attaching a question to each diagram. Two processes independently open the same path and each reads ten bytes. Where does the second read begin? Follow each descriptor to the object holding the offset, then locate the object holding the file attributes. The distinction predicts exactly which state changes during the first read.

## Key Pillars

- **Loading** translates segment requirements into memory mappings. Uninitialized globals need space at run time without occupying an equivalent stretch of zeros in the executable.
- **Context switching** preserves the state needed to resume execution. Waking a task that slept waiting for data makes it eligible for scheduling again.
- **Path resolution** walks directory entries and associates names with inodes. Several names can ultimately lead to the same file contents.
- **Block addressing** converts a position within a file to a logical block number. In ext2, small files can use direct pointers while larger files require indirect indexing.

## Distinctive Value & Scope

This is a useful bridge from an operating systems course to reading kernel source, particularly where file access meets memory management. The structures and device request paths belong to the kernel under study. Check the call relationships again before using them to navigate another release.
