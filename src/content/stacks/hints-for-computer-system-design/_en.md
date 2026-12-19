---
title: "Hints for Computer System Design"
oneLiner: "Lampson draws on Xerox systems to explain how interface promises, execution costs, and recovery constrain one another."
prerequisites: "Basic familiarity with file systems, caches, and procedure calls."
readingApproach: "Read the summary table first, then find the conditions behind two apparently conflicting hints."
sourceDigest: "e5c187c56fc5386064bc32aaac0880a014809cc3ec373317acdfb16bafc99083"
---

## Book Abstract

One small convenience in an interface can impose an expensive obligation on every future implementation. Hide too many details, though, and a client may lose the opportunity to use information it already has. Lampson draws on systems he helped build and designs he encountered elsewhere. He organizes his observations around functionality, speed, and fault tolerance, leaving apparently conflicting advice side by side in a single table.

When the Bravo editor lays out a line of text, it often has to look beyond the last character it displays to decide where to break the line. It records both the last character shown and the last one examined. Editing the beginning of the next line can therefore invalidate the cached image of the previous one. Keeping recomputation local requires knowing which inputs a cached result actually depends on. Other examples ask how far a failure should be allowed to spread.

The examples come from early time-sharing systems, personal workstations, and network services. Recovering the workload and failure assumptions behind each maxim helps a reader decide which advice carries over to a different system. Figure 1 serves as an index to the cases behind the advice.

## Mental Models

- **Separate promises from conveniences**: Ask which interface behaviors must last and which choices can stay with the client.
- **Plan for a wrong guess**: Specify a check for each hint and rehearse the path to a reliable answer when it fails.
- **Cross-check design goals**: Evaluate a change separately for functionality, speed, and recovery from failure.

## Core Theses

- **Promises accumulate**: Once clients depend on incidental behavior, later implementations have little freedom to remove it.
- **Common cases merit special treatment**: A cheap frequent path is viable when a general path still covers the remaining inputs.
- **Hints depend on cheap checks**: Keeping a previous result pays when validation costs less than recomputation and guesses usually succeed.
- **Recovery needs a trustworthy starting point**: A usable earlier state and a record of subsequent operations limit the work lost after failure.

## Chapter Guide

1. **Section 1 — Introduction**: A summary table connects design goals with interface and implementation issues while acknowledging the limits of advice.
2. **Section 2 — Functionality**: Examine the scope of interface promises, continuity, implementation choices, and exceptional cases.
3. **Section 3 — Speed**: Caching, hints, and scheduling illustrate the costs of retaining results, recomputing them, and allocating resources.
4. **Section 4 — Fault-tolerance**: Explore failure containment, update logs, and tolerable periods of disagreement among copies. A temporary disagreement about membership in a mailing list illustrates how the purpose of a service determines what users can tolerate.
5. **Section 5 — Conclusion**: Lampson recalls ignoring his own advice and points back to the table and fuller accounts in the references.
