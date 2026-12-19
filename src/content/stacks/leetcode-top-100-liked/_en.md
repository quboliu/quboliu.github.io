---
title: "LeetCode Hot 100 Bilingual Workbook"
oneLiner: "One hundred bilingual problems separate statements, scratch work, and Go solutions so readers can derive the state each answer requires."
prerequisites: "Read Go slices, maps, and recursive functions, and know the basics of linked lists and binary trees."
readingApproach: "Solve Problems 1 and 560 independently, then compare what the values in their hash tables represent."
sourceDigest: "88dd0bb3c92a3032f4e5cf112cb9664f897a27a622987061d2ec21eae8f491de"
---

## Extended Abstract

Two Sum asks for two indices. Subarray Sum Equals K asks how many contiguous intervals reach a target. Both solutions look up a difference during a scan. One can store a position for each number, while the other needs the frequency of every previous prefix sum. Solving them together shows how much the last sentence of a problem can change a program.

Compiled by quboliu, this workbook groups a hundred LeetCode problems by technique. Each English passage sits beside its Chinese translation in reading order, with a single set of examples and diagrams. Readers can check the conventions for indices, duplicate values, and outputs in both languages, trace pointers or queues on the scratch page, and then consult the Chinese explanation and Go implementation.

Consider Sliding Window Maximum. The deque stores indices. When a new number arrives, smaller or equal values at the back can go because the newcomer is at least as large and will remain in the window longer. At the front, an index expires when it falls outside the window. Giving a separate reason for each deletion explains why the front always identifies a maximum.

## Key Pillars

- **Lookup order** prevents an element from pairing with itself. Two Sum checks for the complement before recording the current index.
- **The empty prefix** contributes one occurrence of zero before scanning starts. This includes valid intervals that begin at the first element.
- **Connected regions** can be marked in a single traversal. Number of Islands turns visited land into water and explores four neighboring cells recursively.
- **Unreachable states** need a distinct representation. Coin Change tries each possible final coin and returns negative one if the target remains unreachable.

## Distinctive Value & Scope

Paper preserves the first attempt, making it easier to locate a missed condition. The solutions present a selected implementation, with shared tree and list types defined in the front matter. Comparing performance or checking a new implementation requires separate test cases and a runtime.
