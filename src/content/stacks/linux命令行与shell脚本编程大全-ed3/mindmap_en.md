# **Linux Command Line and Shell Scripting Bible (3rd Ed.)**

## A Command’s Environment

### Command Lookup and Scope
- The `cd` builtin changes the working directory of the current shell
- `PATH` orders the search for external programs
- Children inherit exported variables but changes stay in the child

### Names and Access
- A directory’s execute bit governs traversal during path lookup
- Check owner, group, and other permissions for the archive job

### Counting Arguments After Expansion
- Quoting `"$name"` prevents word splitting and pathname expansion
- `"$@"` preserves every positional argument, including empty strings

## Control Flow and Data Flow

### Commands as Conditions
- `if` selects a branch by **exit status**, with zero indicating success
- `case` matches options and `while` repeats while its test succeeds
- Functions use `local` for scope and separate status from printed data

### Descriptor Destinations
- A pipeline connects one command’s standard output to the next command’s input
- `2>&1` sends standard error to the current destination of standard output
- Redirecting output after duplication leaves errors at the original destination

### Signals and Background Jobs
- Use `wait` to retrieve the exit status of a background job
- `trap` arranges cleanup of temporary resources on selected signals

## From Text to Reports

### Matching and Stream Editing
- Regular expression anchors constrain position and character classes constrain matches
- `sed` edits pattern space and carries text across lines in hold space

### Fields and Groups
- `gawk` splits fields and accumulates group totals in associative arrays
- Format disk totals in `END` and flag entries above the threshold

## An Unattended Archive Job

### From Manifest to Archive Arguments
- `IFS= read -r` preserves surrounding whitespace and literal backslashes
- Check each file and pass each name separately to `tar`
- Exercise an empty list, names containing spaces, and missing files

### Making Scheduled Runs Observable
- Rehearse the minimal `cron` environment and verify the shell and working directory
- Check whether the target shell supports the script’s `bash` arrays
- Include diagnostics in **failure notifications** and preserve the archive command’s status
