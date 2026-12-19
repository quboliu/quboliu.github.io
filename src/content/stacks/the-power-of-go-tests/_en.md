---
title: "The Power of Go: Tests"
subtitle: "Programming with Confidence in Go"
oneLiner: "A text adventure shows how to prove a test can detect a mistake and make its failure explain the intended behavior."
prerequisites: "You can read Go functions, slices, and error returns and run programs from a terminal."
readingApproach: "Write the item-list test first. Break the implementation, read the diagnostic, then explore omissions with fuzzing and mutation testing."
sourceDigest: "754da53e0edd5d998cadb4e9b52d337667b202bd5205568a6319aff5cf862743"
---

## Book Abstract

A text adventure prints the expected description and its first test passes. What happens if we deliberately change the output to something wrong? John Arundel puts this experiment near the beginning of the book. Test authors make mistakes too. Watching a test fail gives us evidence that the assertion examines the behavior we care about and that the message will explain a discrepancy to someone else.

The search for counterexamples gradually widens. Give each behavior a readable name, separate unexpected errors from errors the caller is supposed to receive, then organize edge cases into tables, files and subtests. Fuzzing puts the machine to work looking for inputs the author overlooked. Mutation testing turns the experiment around by changing the implementation and asking whether the existing suite notices.

The closing chapters tackle command lines, concurrent tasks, databases and time. A script can double as a reproducible issue report. A timestamp can become an ordinary input to a calculation. The practical measure of each change is what happens the next time somebody breaks the program. Can the suite reproduce the problem reliably and explain which promise to a caller was broken?

## Mental Models

- **Rehearse failure**: Supply a wrong result and inspect where and why the test fails.
- **Read names as sentences**: Names alone should describe the circumstances and the observable response.
- **Vary one side at a time**: Change inputs against fixed code, then change code against fixed cases to locate gaps.

## Core Theses

- **Coverage establishes execution**: A test can execute a line without checking anything affected by an error on that line.
- **Errors belong to the API**: Check meaningful error identities or types to avoid coupling tests to incidental wording.
- **Keep failing inputs**: Saving a fuzz discovery as a regression case lets ordinary test runs replay the defect.
- **Narrow dependencies simplify tests**: Passing timestamps and query results into calculations removes the need to simulate clocks or databases.

## Chapter Guide

1. **Chapter 1 — Programming with confidence**: Grow a text adventure one behavior at a time and verify that its tests can fail.
2. **Chapter 2 — Tools for testing**: Use helpers, temporary directories, cleanup callbacks and comparisons to diagnose failures.
3. **Chapter 3 — Communicating with tests**: Describe behavior through names, failure messages and executable examples.
4. **Chapter 4 — Errors expected**: Simulate failures and examine wrapped errors using errors.Is and errors.As.
5. **Chapter 5 — Users shouldn’t do that**: Organize surprising inputs into subtests and compare complex output with golden files.
6. **Chapter 6 — Fuzzy thinking**: Move from random inputs to properties, seeded fuzz targets and saved counterexamples.
7. **Chapter 7 — Wandering mutants**: Combine coverage reports with mutations to identify errors that escape assertions.
8. **Chapter 8 — Testing the untestable**: Build a minimal working path before tackling concurrency, long tasks and interaction.
9. **Chapter 9 — Flipping the script**: Use testscript to turn inputs, environments and file changes into executable reports.
10. **Chapter 10 — Dependence day**: Isolate calculations, contain database access in an adapter and pass time as data.
11. **Chapter 11 — Suite smells**: Diagnose maintenance costs from overprecise comparisons, shared state and flaky tests.
