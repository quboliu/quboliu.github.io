---
title: "The Power of Go: Tools"
subtitle: "Building Delightful Software in Go"
oneLiner: "Start with an importable package and build testable tools for files, command pipelines, and network services."
prerequisites: "You can write simple Go functions and tests and have used command arguments, redirection, and pipes."
readingApproach: "Call each package from a test before connecting the command entry point. Direct the weather client to a local test server."
sourceDigest: "78dd1aab76368e19b0dddf0b7ce969b94f841e6c9b957372fc6b4b3a20ee959f"
---

## Book Abstract

Where should a line counter read its data? At a terminal a user might name a file or pipe in the output of another command. In a test a few lines of text in memory will do. John Arundel starts with a greeting program and a line counter. He asks readers to design a package another programmer would want to call and then decide how the command should convey the choices a user makes.

Options, file writes and directory traversal gradually change the shape of the input. Some functions need only a stream of bytes. Others need a directory hierarchy or the ability to run another program and interpret its output. Readers repeatedly describe the desired behavior from the caller’s side. Package tests exercise computations and scripts check what actually appears when someone runs a command.

Later chapters connect commands into pipelines, give data a persistent representation and build a weather client. Pointing the client at a local test server lets a test check both the requested URL and the interpretation of the reply. This final exercise carries the design of the early utilities across a network boundary and shows when a dedicated object for shared configuration earns its place.

## Mental Models

- **Write the call first**: Derive the package API from the arguments callers have and the results they need.
- **Identify the information needed**: Distinguish byte streams, named files and directory trees before choosing an interface.
- **Check the terminal experience**: Record input, visible output and file changes in a script that preserves their sequence.

## Core Theses

- **Packages enable reuse**: A command interprets arguments while other programs call the same counting logic directly.
- **Readers accommodate multiple sources**: One reader-based function can consume files, pipelines and test strings in memory.
- **Execution and parsing separate cleanly**: Recorded output exercises a parser repeatedly while integration tests check real invocations.
- **Configurable endpoints make protocols testable**: A local server can inspect query parameters and reply with a known forecast.

## Chapter Guide

1. **Chapter 1 — Packages**: Develop a greeting program from tests for a hello package.
2. **Chapter 2 — Paperwork**: Explore defaults and optional configuration through a line counter.
3. **Chapter 3 — Arguments**: Connect file arguments to reading logic and verify the command with fixtures.
4. **Chapter 4 — Flags**: Distinguish choices expressed by commands and flags.
5. **Chapter 5 — Files**: Implement file output and handle the results of writing and finishing.
6. **Chapter 6 — Filesystems**: Extend a finder to walk trees using a filesystem interface.
7. **Chapter 7 — Commands**: Wrap an external program with exec, parse its output and test the integration.
8. **Chapter 8 — Shells**: Grow a small prototype into an interactive session that retains state.
9. **Chapter 9 — Pipelines**: Break an operations task into processing and filtering steps with the script package.
10. **Chapter 10 — Data**: Compare JSON and YAML representations for a file-backed store.
11. **Chapter 11 — Clients**: Build weather URLs, parse temperatures and exercise client methods against a local server.
