---
title: "Harley Hahn’s Guide to Unix and Linux"
oneLiner: "A command at the terminal reveals how shells, filters, and the filesystem work together."
prerequisites: "Basic experience creating and editing text files."
readingApproach: "Make a list with duplicate lines and rearrange the commands in a pipeline as you read Chapters 15 through 20."
sourceDigest: "e1386e69965b8193fabaef8497ce76ca55da19740102140b95df2cb069dff88f"
---

## Extended Abstract

You type a command and a list of names appears. Which characters did the terminal handle? Which did the shell expand? What arguments did the program actually receive? Harley Hahn takes apart the events that follow a login so that beginners can use what they see on screen to identify the component responsible.

The relationship between a host and a terminal comes first. Readers learn to start a session and ask the system for help before exploring several families of shells. Once standard input, standard output, and standard error have distinct roles, small utilities can work together. Later chapters on directories, permissions, and process control explain how the same command can behave differently with a change of working directory, user identity, or foreground status.

The chapters on filters invite a simple experiment. Put two identical names far apart in a list and run it through `uniq`. Both survive. Sort whole lines first and the two entries collapse into one. Reversing the order of just two programs exposes an assumption about the input and raises a useful question about whether the original order matters.

## Key Pillars

- **Terminal sessions** connect a keyboard and display to a host. Distinguishing local input from remote execution helps explain the prompt that appears after login.
- **Shell expansion** takes place before a program receives its arguments. Quoting a wildcard can leave the matching to the program.
- **Pipelines** connect one program’s standard output to the next program’s standard input. Diagnostics normally travel separately and remain visible on screen.
- **Permissions** have different meanings for directories and regular files. Being able to list names in a directory does not guarantee permission to traverse it.

## Distinctive Value & Scope

A manual is handy for looking up options. Hahn spends time on the origins of names and the relationships between conventions. Because the examples cover several shells, identify the one running your session before adapting the configuration examples.
