# **The Power of Go: Tools**

## Designing from the Caller’s Side

### Two Callers for a Greeting
- Call the `hello` package from a test to specify inputs and results
- `main` handles terminal interaction while other programs reuse the package function

### Line Counter Defaults
- Read **standard input** by default so the counter works in pipelines
- Positional arguments identify files and `flag` options modify counting behavior

### Package Tests and Terminal Checks
- Check counts at package level to isolate calculation errors
- Use a script to connect arguments, visible output, and file changes

## How Much Structure Does Input Carry?

### Byte Streams and Directory Trees
- `io.Reader` gives files, pipes, and in-memory strings one reading interface
- Accept an `fs.FS` so the finder can traverse directory trees

### Writing and Persistence
- Check the result of `Close` even after successful writes
- Encode one record in `JSON` and `YAML` to compare representations

## Command Composition and State

### External Programs
- `os/exec` starts the command while the parser consumes its output bytes
- Replay recorded output for parser tests and verify invocation separately

### Pipeline Stages
- Divide an operations task into reading, filtering, and transformation
- Connect stages with `script` and inspect the data between them

### Interactive Shells
- Read one command and return to the prompt after execution
- **Session state** carries settings forward to subsequent commands

## The Weather Client’s Protocol

### Requests and Responses
- Encode the city as a query parameter in the request URL
- Extract the temperature and distinguish request errors from decoding errors

### Configurable Endpoints
- Store the service address on the **client object** so methods can share it
- Use `httptest.NewServer` to check the city and return a known temperature
