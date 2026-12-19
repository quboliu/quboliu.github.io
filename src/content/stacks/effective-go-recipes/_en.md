---
title: "Effective Go Recipes"
subtitle: "Fast Solutions to Common Tasks"
oneLiner: "Short tasks in log processing, decoding, and testing show how to choose a Go interface for the job."
prerequisites: "Ability to read and write small Go programs and understand methods and interfaces."
readingApproach: "Combine recipes 1, 4, and 5. Test plain and compressed inputs with the same underlying data."
sourceDigest: "32ff9b3f533cdd5cee9ef4f9f2db9f5675cedaada5d630e0ad3a452ca8865fdf"
---

## Extended Abstract

An access log may arrive as plain text or as a compressed file. If the function that counts redirects opens the file, detects its format, and decompresses it, every new source of input means editing the counter. Tebeka moves the choice of reader outside the function. The counter can concentrate on recognizing records in the bytes it receives.

The opening recipes explore both sides of this boundary. Bytes in memory can stand in for a file, and a frequency counter can accept writes. Serialization and HTTP requests then raise questions about missing fields and how failures reach callers. Function options, interfaces, and contexts offer different places to supply configuration or information tied to a particular request.

A short solution often contains a detail worth testing on its own. When substituting a decompressor for the original reader, change an assignment to a short variable declaration. The inner scope can now contain a second variable with the same name. Once the branch ends, the counter still gets compressed bytes. This small edit explains why the calling code belongs in the experiment.

## Key Pillars

- **In-memory input** A reader over fixed text lets a test exercise the real parser repeatedly without setting up temporary files.
- **The writer contract** Implementing the write method lets a counter update frequencies as data flows through it without storing the entire input.
- **Optional fields** Zero can be a legitimate input. Choose a decoding target that can represent an absent field separately when that distinction matters.
- **Test doubles** Giving a client a controlled response makes the local consequences of a remote failure reproducible in a test.

## Distinctive Value & Scope

The collection supplies small reusable programs all the way from basic I/O to building and shipping an application. Combining several recipes into a service still leaves decisions about ownership of resources and how the application will handle failures consistently.
