---
title: "The Power of Go: Tools"
subtitle: "Building Delightful Software in Go"
oneLiner: "Start with an importable package and build testable tools for files, command pipelines, and network services."
prerequisites: "You can write simple Go functions and tests and have used command arguments, redirection, and pipes."
readingApproach: "Call each package from a test before connecting the command entry point. Direct the weather client to a local test server."
sourceDigest: "8d02938e485a5c42eb9563f8a53bf03caefb71290f96b1a8243d8b836a1deeaf"
---

## Extended Abstract

Counting log lines that contain a word takes a few commands at a terminal. Where should the code divide if a colleague wants to reuse it on another machine and another program needs just the filtering step? John Arundel suggests starting with the call that the author of another package would like to write.

Even the opening greeting program has two audiences. Someone at a terminal cares about passing arguments and seeing output in the right place. Someone importing a package wants to hand a function some input and receive a result. That distinction guides the treatment of flags, files, and directory trees. The examples grow to launch external commands, maintain an interactive session, and connect processing stages into pipelines.

A weather query brings the same design question to the network. Arundel parses weather data from a response, constructs a request URL, and gathers configuration into a client object. A local server can return a prepared response repeatedly. Testing a particular forecast no longer depends on waiting for a city to experience the right weather.

## Key Pillars

- **Entry points** translate command arguments into values a package accepts. A test can exercise the function with several inputs without starting a process each time.
- **Filesystem parameters** let callers supply the tree a directory walker explores. A test controls the layout, names, and expected matches.
- **Pipeline composition** separates reading a log, selecting lines, and counting them. A few known lines can establish the filtering rule before a real file enters the picture.
- **Data representation** allows the same values to travel as different text formats. The next person or program reading the data helps determine which encoding to choose.

## Distinctive Value & Scope

The exercises suit readers with a collection of scripts whose useful parts deserve a wider audience. Each small tool illustrates a specific interface decision. The shell project develops the basics of an interactive session, leaving the finer points of terminal job control for further study.
