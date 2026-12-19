# **Programming Rust (3rd Ed., Early Release)**

## Who Can Access the Pixel Buffer?

### Ownership and Destruction
- Moving a `Vec` transfers ownership while its heap elements stay in place
- A `Copy` value remains usable after assignment, while reference counting shares ownership
- Follow the current owner to see when **destruction** releases resources at scope exit

### Borrows and Lifetimes
- Shared references permit multiple readers and mutable borrows require exclusive access
- A live element borrow prevents vector growth that could relocate the element
- **Lifetimes** tie the validity of returned references to input borrows

### Rendering the Mandelbrot Set
- Use `chunks_mut` to split the image into disjoint horizontal bands
- Each worker gets one exclusive band, and the main thread writes the image after all workers finish

## Encoding Contracts in Types

### Algorithms and Input Boundaries
- Tests, a command line and a web form reuse one `gcd` function
- Callers parse inputs and propagate recoverable errors with `Result` and `?`
- Module visibility limits the entry points available to outside code

### Structs, Variants and Matching
- Structs combine fields and methods borrow or consume the receiver as needed
- Enum variants carry distinct payloads and `match` checks for exhaustive handling

### Two Ways to Dispatch Shared Behavior
- **Trait bounds** state required operations and the compiler specializes generic code for concrete types
- `dyn Trait` supports different implementations through runtime dispatch
- Addition and indexing expressions call `Add` and `Index` methods respectively

## From Data Transformation to Task Scheduling

### Closures and Lazy Iteration
- How a closure uses captured values determines whether it can run repeatedly
- `map` and `filter` compose lazily until `collect` drives iteration
- Byte offsets for slicing `UTF-8` strings must land on character boundaries

### Parallel and Asynchronous Work
- `Rayon` divides data-parallel work and channels transfer results between threads
- `await` can suspend a task, so borrows spanning suspension must remain valid
- After a `Future` returns `Pending`, a `Waker` signals the executor to poll again

## Proof Obligations Behind Safe Interfaces

### Encapsulating Unchecked Operations
- A custom `ASCII` string validates every byte during construction
- Every public operation must preserve the invariants required by internal `unsafe` code

### Foreign Calls
- Check calling conventions, data layout and linked symbols at the `FFI` boundary
- Safe wrappers constrain pointer lifetimes and specify which side releases resources
