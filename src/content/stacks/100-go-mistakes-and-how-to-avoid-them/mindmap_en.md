# **100 Go Mistakes and How to Avoid Them**

## Copies and Shared Storage

### Where a Slice Can Write
- **Length** bounds visible elements and **capacity** determines whether appends can reuse storage
- Even a discarded `append` can change elements visible through another slice
- Limit capacity with `s[:n:n]` so appending another element forces allocation

### Copies in Loops
- Assigning a field on the struct copy from `range` leaves the slice element unchanged
- Check the declaration and language version before predicting what a loop closure captures

### Units of Text
- `len` counts bytes while `range` yields byte offsets and code points
- Truncating by bytes can split a `UTF-8` sequence

## Contracts at the Call Site

### Short Declarations and Shadowing
- An inner `:=` can introduce a local name and leave the outer value unchanged
- Assigning a shadowed `err` inside a branch can leave the function reporting success

### Interfaces and Receivers
- A **small interface** names the operations its consumer actually calls
- A value receiver copies the struct but its pointers can still reach shared objects

### Nil Values and Error Chains
- An `error` holding a typed nil pointer has a dynamic type and compares unequal to `nil`
- Wrapping with `%w` lets callers depend on matching underlying errors through `errors.Is`
- `errors.As` searches the chain for a matching type

### Finishing Library Calls
- Close `Rows` even on early return to release the connection
- After `Next` returns false, check `Rows.Err` for iteration failures

## Ordering Concurrent Work

### Sharing and Handoff
- Hold the **mutex** across the entire read-modify-write operation
- Sending a slice through a channel leaves its backing array shared

### Blocking and Exit
- Buffering postpones blocking when a downstream consumer disappears
- Use `select` to wait for either a send or `ctx.Done()`

### Repeatable Tests
- Wait for completion explicitly instead of guessing a `time.Sleep` duration
- `go test -race` can only detect races on exercised paths

## Testing Performance Assumptions

### Allocation and Retention
- A small subslice can keep a large array alive
- Copy a small long-lived result to release the original array sooner

### Measurements and the Compiler
- Use `-benchmem` to compare allocations and bytes per operation
- Compare escape analysis with benchmarks to test predictions about heap allocation
