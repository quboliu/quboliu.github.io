---
title: "Linux Command Line and Shell Scripting Bible"
oneLiner: "A scheduled archive job brings together command arguments, input and output streams, and exit status."
prerequisites: "Access to Linux and a basic understanding of files, directories, and paths."
readingApproach: "Read Chapters 11 through 16, then test the Chapter 24 archive script with an empty list, a name containing spaces, and a missing file."
sourceDigest: "ae162aa448c9c0fe8f6f1d3e7ebbf531fcd0e34f363b747a065301212ea5135c"
---

## Extended Abstract

Typing an archive command at a terminal is straightforward. Running it unattended every day raises several questions. Where does the file list come from? What happens if a file disappears? Who sees the error message? Richard Blum and Christine Bresnahan start with everyday commands and gradually put decisions that a human operator would make into a script.

The first part covers directories, permissions, environment variables, and processes to establish what a running command can see. Basic scripting turns exit status into a way to control branches and loops. Redirection determines where data comes from and where it goes. Functions isolate repeated steps for testing, while stream editing and field processing turn raw text into useful records. The final chapters combine these techniques in archiving, monitoring disk space, and sending messages.

In Chapter 24 the archive script connects standard input to a configuration file, reads paths line by line, checks their existence, and passes the collected list to an archive command. Change one entry to a name containing spaces. Count how many arguments that single line of input becomes when the command runs.

## Key Pillars

- **Argument boundaries** survive whitespace in a filename when the shell expands a properly quoted variable.
- **Exit status** from a read can control a loop. An extra debugging command can replace the very status the script meant to inspect.
- **Output streams** carry different kinds of information. Standard error can go to a log while standard output continues down a pipeline.
- **Execution environment** matters for scheduled jobs. A different working directory or search path can change which files and commands the script finds.

## Distinctive Value & Scope

The book puts individual command options into complete tasks for readers moving from interactive work to independent scripting. Some examples suppress diagnostic output for simplicity. Before relying on the archive job for backups, check its results and actually restore files from an archive.
