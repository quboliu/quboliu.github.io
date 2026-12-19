---
title: "Linux Command Line and Shell Scripting Bible"
oneLiner: "A scheduled archive job brings together command arguments, input and output streams, and exit status."
prerequisites: "Access to Linux and a basic understanding of files, directories, and paths."
readingApproach: "Read Chapters 11 through 16, then test the Chapter 24 archive script with an empty list, a name containing spaces, and a missing file."
sourceDigest: "e9be25cb74f97137be10443eb2e321d064786d1014a210ca21224964cb5b4b3b"
---

## Book Abstract

Typing an archive command at a terminal is straightforward. Running it unattended every day raises several questions. Where does the file list come from? What happens if a file disappears? Who sees the error message? Richard Blum and Christine Bresnahan start with everyday commands and gradually put decisions that a human operator would make into a script.

The first part covers directories, permissions, environment variables, and processes to establish what a running command can see. Basic scripting turns exit status into a way to control branches and loops. Redirection determines where data comes from and where it goes. Functions isolate repeated steps for testing, while stream editing and field processing turn raw text into useful records. The final chapters combine these techniques in archiving, monitoring disk space, and sending messages.

In Chapter 24 the archive script connects standard input to a configuration file, reads paths line by line, checks their existence, and passes the collected list to an archive command. Change one entry to a name containing spaces. Count how many arguments that single line of input becomes when the command runs. Moving the script to a different shell also requires checking which syntax that interpreter supports.

## Mental Models

- **Inspect expansion**: Add spaces and wildcards to paths and record the arguments received.
- **Map descriptors**: Record the destinations of standard input, output, and error after each redirection.
- **Rehearse unattended runs**: Test away from the terminal with a minimal environment and a different working directory.

## Core Theses

- **Status controls branching**: Zero status selects the success branch even when a command prints nothing.
- **Quotes preserve arguments**: Double quotes around a scalar expansion prevent splitting and pathname expansion.
- **Redirection order matters**: Duplication captures the current destination. Later changes to stdout leave an earlier duplicate alone.
- **Variable changes have scope**: Children inherit exported variables. Reassignment in a child leaves the parent’s environment intact.

## Chapter Guide

1. **Chapter 1 — Getting Started with the Linux Shell**: Locate the shell among the kernel, utilities, and desktop environments.
2. **Chapter 2 — Getting to the Shell**: Compare virtual consoles and graphical terminal emulators for reaching a prompt.
3. **Chapter 3 — Basic Bash Shell Commands**: Explore the directory tree by navigating and manipulating files and links.
4. **Chapter 4 — More Bash Shell Commands**: Inspect processes and disk usage, then sort, compress, and archive data.
5. **Chapter 5 — Understanding the Shell**: Compare builtins and external programs and examine parent and child shell state.
6. **Chapter 6 — Working with Linux Environment Variables**: Trace assignment, export, and startup files to explain command lookup.
7. **Chapter 7 — Understanding Linux File Permissions**: Use users, groups, and mode bits to determine access to shared files.
8. **Chapter 8 — Managing File Systems**: Create and check filesystems, then organize and resize logical volumes.
9. **Chapter 9 — Installing Software**: Compare Debian and Red Hat package tools with installation from source.
10. **Chapter 10 — Working with Editors**: Compare editing and saving in vim, nano, Emacs, and desktop editors.
11. **Chapter 11 — Building Basic Scripts**: Combine variables, pipelines, redirection, and arithmetic and report exit status.
12. **Chapter 12 — Using Structured Commands**: Use tests and case statements to branch on numbers, strings, and file properties.
13. **Chapter 13 — More Structured Commands**: Compare termination in for, while, and until loops and control nesting.
14. **Chapter 14 — Handling User Input**: Parse positional parameters and options and collect responses with read.
15. **Chapter 15 — Presenting Data**: Use descriptors, temporary files, and logs to separate results from diagnostics.
16. **Chapter 16 — Script Control**: Move from signals and background jobs to priorities and scheduling.
17. **Chapter 17 — Creating Functions**: Examine returns, variable scope, and array arguments before assembling a library.
18. **Chapter 18 — Scripting for Graphical Desktops**: Collect choices through text menus, windows, and graphical dialogs.
19. **Chapter 19 — Introducing sed and gawk**: Compare line editing with field processing through substitution and output.
20. **Chapter 20 — Regular Expressions**: Compare basic and extended syntax for classes, anchors, and repetition.
21. **Chapter 21 — Advanced sed**: Combine pattern space, hold space, and branches for multiline edits.
22. **Chapter 22 — Advanced gawk**: Build reports with arrays, patterns, functions, and formatted output.
23. **Chapter 23 — Working with Other Shells**: Compare variables, commands, and scripting syntax in dash and zsh.
24. **Chapter 24 — Building Simple Script Utilities**: Develop and test archiving, account management, and disk monitoring utilities.
25. **Chapter 25 — Scripting for Databases, the Web, and Email**: Integrate MySQL queries, web extraction with Lynx, and email delivery.
26. **Chapter 26 — Some Fun Scripts**: Practice text selection and composition by sending messages, fetching quotations, and generating excuses.
