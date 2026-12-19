# **Harley Hahn’s Guide to Unix and Linux**

## Who Receives a Keystroke?

### Desktop, Terminal, and Shell
- The window manager arranges windows and the terminal emulator hosts a text session
- Inspect `stty` settings to identify interrupt and suspend keys
- In `vi`, the same key behaves differently in command and insert modes

### From Prompt to Program
- Read the `man` synopsis and test options and operands on a small example
- Directory order in `PATH` helps select among programs sharing a name

## How a Command Becomes Arguments

### Quoting and Expansion
- Quote a name containing spaces to pass one argument
- In Bourne shells, single quotes preserve literals and double quotes allow variable expansion

### Sessions and Inheritance
- `export` passes a variable’s value to subsequently launched programs
- Identify login and nonlogin sessions before comparing initialization files

## Solving the Name List Puzzle

### Three Standard Streams
- A pipe feeds one program’s standard output into another’s standard input
- **Standard error** can stay on screen while `tee` saves intermediate output

### Adjacency and Duplicate Counts
- Feed `uniq` the lines A, B, A and both copies of A survive
- Group identical names with `sort` before counting runs with `uniq -c`
- Use `uniq -d` on the sorted list to isolate repeated names

### Fields and Patterns
- Extract names with `cut` and align result columns with `paste`
- Anchors constrain `grep` matches while `sed` substitutes text by pattern

## Files and Running Jobs

### Names in a Directory Tree
- Mount points join separate filesystems into one directory tree
- Removing one **hard link** leaves the data accessible through other names

### Foreground and Background
- `ps` shows process relationships and `jobs` lists work managed by the shell
- Resume a suspended job with `bg` and bring it back with `fg`
