---
title: "Harley Hahn’s Guide to Unix and Linux"
oneLiner: "A command at the terminal reveals how shells, filters, and the filesystem work together."
prerequisites: "Basic experience creating and editing text files."
readingApproach: "Make a list with duplicate lines and rearrange the commands in a pipeline as you read Chapters 15 through 20."
sourceDigest: "84ae4da99783f44e9a13fbdaa97709d8ea30f4c80d602d1c1d50987e31028749"
---

## Book Abstract

Which names appear more than once in a list? Running uniq alone can miss duplicates separated by several lines. Let sort put identical names together first and pass its output to uniq. The original question becomes two smaller jobs with explicit conditions. Hahn uses experiments that readers can repeat at a terminal with a few sample lines to explain why Unix utilities work so well together.

Beginning with login, the book distinguishes the input handled by a terminal, a graphical desktop, and a shell. After learning to consult the manual, readers can check command syntax and investigate how quoting, variables, and search paths affect the program that runs and the arguments it receives. Redirection and pipes connect commands. Several consecutive chapters then demonstrate comparison, extraction, counting, and substitution on text.

The closing chapters look behind the displayed text at files, directories, and running processes. The book covers several shell families and desktop environments, so configuration details depend on the system at hand. Even with an unfamiliar utility, readers can still inspect each stage to determine what input it received and where its output went.

## Mental Models

- **Identify the keystroke recipient**: Determine whether the terminal driver, shell, or foreground program interprets a control key.
- **Inspect intermediate streams**: Add filters one at a time and watch where row order or fields change.
- **Test the synopsis**: Predict behavior from the manual’s synopsis and check it against a small known input.

## Core Theses

- **Quoting shapes arguments**: Different quoting of the same text with spaces can change the argument count.
- **Diagnostics travel separately**: An ordinary pipe carries standard output while diagnostics can remain on the terminal.
- **Filters have preconditions**: The order of input determines which repeated lines uniq can detect in adjacent runs.
- **Names and files have distinct lifetimes**: Removing one hard link leaves the data accessible through other names.

## Chapter Guide

1. **Chapter 1 — Introduction to Unix**: Connect everyday uses of Unix to ways of practicing the material.
2. **Chapter 2 — What Is Linux? What Is Unix?**: Separate kernel and utilities and trace the relationships among GNU, BSD, and Linux distributions.
3. **Chapter 3 — Unix Connections**: Use the history of hosts and terminals to explain consoles, emulation, and remote sessions.
4. **Chapter 4 — Starting to Use Unix**: Walk through login, prompts, password changes, and logout.
5. **Chapter 5 — The Graphical User Interface**: Distinguish the X Window System, window managers, and desktop environments.
6. **Chapter 6 — The Unix Working Environment**: Move between desktops, terminal windows, and virtual consoles and inspect boot messages.
7. **Chapter 7 — Using the Unix Keyboard**: Inspect erase, interrupt, suspend, and end-of-file settings with stty.
8. **Chapter 8 — Programs to Use Right Away**: Locate programs, inspect dates and logged-in users, and calculate with bc.
9. **Chapter 9 — Documentation — The Unix Manual and Info**: Find manual pages by name or keyword and navigate Info nodes.
10. **Chapter 10 — Command Syntax**: Decode options, operands, and repetitions in command descriptions.
11. **Chapter 11 — The Shell**: Compare Bourne and C shell families and distinguish temporary from login shell changes.
12. **Chapter 12 — Using the Shell — Variables and Options**: Test which settings a child inherits when variables are exported.
13. **Chapter 13 — Using the Shell — Commands and Customization**: Explore quoting, lookup, and substitution alongside history, completion, and aliases.
14. **Chapter 14 — Using the Shell — Initialization Files**: Determine when login and nonlogin shells read configuration files.
15. **Chapter 15 — Standard I/O — Redirection and Pipes**: Route the three standard streams and retain a copy with tee.
16. **Chapter 16 — Filters — Introduction and Basic Operations**: Combine, divide, and sample text with cat, split, head, and tail.
17. **Chapter 17 — Filters — Comparison and Extraction**: Compare versions with diff, extract fields with cut, and combine columns with paste.
18. **Chapter 18 — Filters — Counting and Formatting**: Count with wc and adjust tabs, line widths, and pagination.
19. **Chapter 19 — Filters — Selection, Sorting, Combination, and Transformation**: Combine grep, sort, uniq, and join and compare transformations in tr and sed.
20. **Chapter 20 — Regular Expressions**: Build patterns from character classes, anchors, and repetition.
21. **Chapter 21 — Displaying Files**: Browse with less, follow growing files with tail, and inspect byte values.
22. **Chapter 22 — The vi Text Editor**: Switch modes to combine motion, search, editing, and saving.
23. **Chapter 23 — The Unix File System**: Locate ordinary files, devices, and virtual file systems in a mounted tree.
24. **Chapter 24 — Working with Directories**: Practice pathname resolution, directory stacks, listings, and disk usage checks.
25. **Chapter 25 — Working with Files**: Explore permissions through copying, moving, and linking and process files with find and xargs.
26. **Chapter 26 — Processes and Job Control**: Trace parent and child processes into foreground and background jobs, signals, and priorities.
