---
title: "100 Go Mistakes and How to Avoid Them"
oneLiner: "A hundred plausible mistakes expose assumptions worth questioning during a Go code review."
prerequisites: "Familiarity with slices, interfaces, error returns, and goroutines."
readingApproach: "Read mistakes 20 through 26 together. Draw the backing arrays before changing the capacity and checking your predictions."
sourceDigest: "54b9c09525c7a44d17f5c087d51b396d1cc31c34632f392dbc642bec6e04813d"
---

## Extended Abstract

Converting a collection from one type to another should produce exactly one output per input. Knowing the size in advance, you create a slice of that length with make and append each converted value. Why does the first half of the result consist entirely of zero values? The space you meant to reserve already contains elements that callers can read.

Harsanyi groups a hundred such gaps between intention and behavior by cause. The slice examples lead from length and capacity to copying, appending, and memory retention. Later examples ask what survives an operation when a loop supplies a copy, an interface holds a concrete value, or a function wraps an error. Concurrency adds another question to the review. Which accesses can happen at the same time?

Each entry invites a prediction. Take overlapping slices of an array, append to one, and read from the other. Run the experiment again, changing only the third index in the slice expression to limit capacity. The second read can now yield a different value. Comparing the runs reveals when an append has to allocate fresh storage.

## Key Pillars

- **Length and capacity** Indexed assignment needs sufficient length. Appending can start with zero length and enough capacity for the expected result.
- **Memory retention** Keeping a tiny window into a large array can keep the entire allocation alive. Copying those few elements can save memory.
- **Error chains** The choice to preserve an underlying error when wrapping it determines whether a caller can still recognize it and respond.
- **Benchmark design** Define the timed region and check how the result is consumed. Setup costs and eliminated computations can both distort a conclusion.

## Distinctive Value & Scope

A numbered entry gives reviewers a small experiment to settle a disagreement. Record the project’s language version when reproducing the closure examples in particular. The book assumes the loop variable semantics of its time.
