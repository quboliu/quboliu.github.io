---
title: "The Linux Programming Interface"
subtitle: "A Linux and UNIX System Programming Handbook"
oneLiner: "Small C programs reveal how Linux and UNIX interfaces interact when processes share and inherit file descriptors."
prerequisites: "Familiarity with C pointers, structures, compilation, and linking, plus the ability to run several processes from a shell."
readingApproach: "Read Chapters 4 and 5, then connect process creation to pipes by drawing the references left after each duplication and close."
sourceDigest: "e782e903627ad7d6336045d9a483fb5414d251c826e16be084e9260f5bc3d524"
---

## Extended Abstract

A child reads from a pipe. Its parent writes the last message and closes the write end, yet the child waits indefinitely for end-of-file. Michael Kerrisk’s approach is to account for every descriptor. The child inherited a copy of the write end when it was created. As long as that reference exists, the kernel must allow for more data to arrive.

This explains the extensive treatment of file I/O in a handbook that also covers signals, threads, interprocess communication, and networking. A descriptor is a number local to a process. Following it to an open file description reveals which flags remain independent after duplication, which state is shared, and why some descriptors need explicit arrangements for closure when a new program runs.

Short programs often work in pairs, one establishing a condition and another reporting the result. Try blocking a standard signal, sending it repeatedly, then unblocking it and counting handler invocations. Kerrisk distinguishes requirements imposed by standards from implementation choices, helping readers decide how far an experimental result generalizes.

## Key Pillars

- **Shared offsets** arise when descriptors refer to the same open file description. Opening the same path independently normally produces separate positions.
- **Program replacement** preserves process identity while installing a new image. Descriptors marked close-on-exec are closed when the replacement succeeds.
- **Pending signals** await delivery. Multiple occurrences of a standard signal can coalesce, making handler invocations an unreliable count of events.
- **Pipe lifetime** depends on every reference. A reader sees zero for end-of-file once the buffered bytes are consumed and all write ends have closed.

## Distinctive Value & Scope

The handbook excels at explaining behavior that emerges across several interfaces. Exercises at the ends of chapters offer a way to test predictions. Its coverage of standards and system versions has a historical cutoff, so consult manual pages for interfaces introduced later.
