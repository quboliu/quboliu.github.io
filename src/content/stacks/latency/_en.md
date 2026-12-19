---
title: "Latency"
subtitle: "Reduce delay in software systems"
oneLiner: "Enberg follows the delay between an action and its visible effect to distinguish eliminating work, reducing waits, and showing results early."
prerequisites: "Familiarity with threads, memory hierarchies, network requests, and simple distributions."
readingApproach: "Analyze request times with Chapter 2, then compare Chapters 7 and 11 to separate completion time from perceived delay."
sourceDigest: "5378a749b32052b132ad9e9a1885ec73c4cf04caee0f05aa735203951f7aad31"
---

## Extended Abstract

A user presses a button and immediately sees a successful save. The data reaches a remote machine later. How long did the operation take? Enberg defines latency through the interval between a cause and an observable effect. Choosing the observer and the endpoint makes it possible to tell whether a change sped up processing or gave someone earlier feedback.

After establishing how to measure and model delay, Enberg examines data and computation separately. The distance between data and its consumer determines how many storage layers and network links an access might cross. Once the data arrives, redundant computation, synchronization, and sequential dependencies consume more time. The last two chapters explore asynchronous processing and prediction to see which waits can move off the path a user experiences.

The book’s rough estimates offer a starting point for experiments. Estimate how much of a time budget one remote access consumes, then plot the distribution of request times. Most requests might finish quickly while a few wait for the last of several downstream services. Speeding up the typical execution path further may do little for those users.

## Key Pillars

- **Little’s law** relates the average number of operations in flight to throughput and average time in a stable system. It provides a useful check on measurements.
- **Colocation** brings data used together closer to its consumers, reducing the number of expensive boundaries an operation must cross.
- **Parallel speedup** has a limit set by sequential work. Identify which steps must run in order before assigning more threads.
- **Optimistic updates** change the display before remote confirmation arrives. Designers must plan how to roll back a failed prediction and explain the outcome to the user.

## Distinctive Value & Scope

Putting processors, storage, networks, and interfaces on one timeline helps readers compare how much waiting an optimization at each layer can save. The latency constants support rough estimates. Measuring the tail on the intended hardware under a representative load remains essential.
