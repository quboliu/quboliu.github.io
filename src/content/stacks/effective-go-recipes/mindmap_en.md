# **Effective Go Recipes**

## Giving One Data Stream Several Uses

### A Counter That Accepts Writes
- Implement `io.Writer` so existing output code can drive a byte counter
- **Counting on arrival** avoids storing and rescanning the complete output

### Composing Readers and Decoders
- Feed plain and decompressed input to the same `io.Reader` consumer
- Decode successive values with `json.Decoder` and release each reference after processing
- `gob` carries structured events and custom encoders define specialized representations

### Text and Field Boundaries
- Confirm the text encoding before transforming identifiers with regular expressions
- `strings.EqualFold` compares text directly under case folding

## Capturing Variation in Functions and Types

### Selecting Behavior at Runtime
- A function registry maps operation names to their implementations
- **Functional options** capture configuration values in closures and apply them later

### Minimal Operations for Data Structures
- A slice implements stack operations while generics preserve element types
- A comparable struct combines multiple fields into one `map` key

### Wrappers and Adapters
- Wrap `http.ResponseWriter` to record status codes while forwarding responses
- Connect subprocess streams to existing readers and writers to reuse processing logic

## Three Independent Decisions About Concurrency

### How Many Jobs May Enter
- A fixed **worker pool** draws jobs from a shared queue
- Buffered channel slots act as permits returned after each job

### Who Waits and When to Stop
- A `WaitGroup` releases waiters when its outstanding count reaches zero
- A `context` carries deadlines and blocking operations must observe cancellation

### Where Failures Belong
- Add context with `%w` while preserving the underlying error for inspection
- Call `recover` directly from a deferred function in the goroutine that called `panic`

## From Test Inputs to Shipped Binaries

### Testing Combined Recipes
- Compare frequency counts for plain and compressed versions of the same data
- Fuzzing explores unexpected inputs and `go test -race` checks concurrent access

### Build and Runtime Evidence
- Build tags and target platform determine which source files compile
- Embed assets and version metadata to relate runtime logs to a specific build
