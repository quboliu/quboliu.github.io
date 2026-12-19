# **Pro Go**

## How Values Cross Function Boundaries

### Copies That Share Storage
- Structs pass by value while copied pointer fields still refer to the same object
- Copying a **slice** preserves a shared array, so element changes may appear in both views
- When `append` exceeds capacity, a new array separates the two views

### Methods and Interfaces
- An interface checks a type’s **method set** for the required behavior
- A pointer receiver can make only the pointer satisfy an interface
- Embedded fields can promote methods and combine behaviors from several types

### Returning Results from Concurrent Tasks
- A `goroutine` sends results through a channel and the receiver checks `error`
- A `WaitGroup` tracks completion and a mutex guards shared updates

## Building a Request with the Standard Library

### The RSVP Page
- A `net/http` handler validates each form before adding a guest
- `html/template` renders the guest list or validation feedback from page data

### Streams and Persistent Data
- `io.Reader` lets files and request bodies share decoding logic
- `encoding/json` maps struct fields to and from documents
- A `database/sql` transaction groups several writes into one commit

## How the Framework Finds and Calls Services

### Runtime Reflection
- Inspect fields and methods with `reflect.Type`
- Use `reflect.Value` to access a particular value
- Check `CanSet` before assigning fields and verify argument types before dynamic calls

### Dependency Injection and Middleware
- **Dependency injection** resolves parameters by type, so missing registrations can surface at runtime
- Middleware handles session loading and authorization across page handlers

## Testing Reuse in SportsStore

### Catalogue and Cart
- Category and page travel in the `URL` and the repository fetches matching products
- The **session** keeps cart selections available through category changes and checkout

### Orders and Administration
- Checkout persists the cart as an order for authorized administrators to review
- Test state across pages and use benchmarks and logs to isolate slow steps
