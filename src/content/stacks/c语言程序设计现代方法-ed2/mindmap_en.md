# **C Programming: A Modern Approach (2nd Ed., Revised)**

## Predicting Behavior from Input

### Conversions and Stream State
- Match each `scanf` conversion to the pointer type of its destination
- Check the assignment count before treating input as fresh data
- Check whether `fgets` captured the newline when reading a line

### Expressions and Control Flow
- **Precedence** determines grouping while sequencing rules govern side effects
- Integer promotions and signedness conversions can change comparison results
- An empty table can skip `while` but a `do` loop executes once

## Object Size and Lifetime

### Pointers and Array Bounds
- Array parameters become pointers, so pass a count or agree on a sentinel
- A one-past pointer marks the end but cannot be dereferenced

### Strings and Terminators
- Storing `n` nonzero characters requires one more slot for `'\0'`
- `strlen` counts bytes before the terminator, so check destination capacity separately

### Scope and Storage Duration
- Scope controls name visibility and storage duration governs object lifetime
- Returning an automatic local object’s address cannot extend its lifetime
- A `static` local object retains its value across calls

## Changing the Inventory Representation

### Arrays of Structures and Linked Lists
- Group part number, name and quantity in a `struct`
- Array insertion checks capacity while linked insertion checks the `malloc` result
- Reconnect the successor before releasing the removed node with `free`

### Keeping Change Inside a Module
- Declare stack creation, push, pop and destruction in a header
- **Information hiding** lets array and linked stacks serve the same client code
- Compile source files separately and resolve cross-module references during linking

## Language and Implementation Boundaries

### Macro Expansion and Error Handling
- Repeated macro argument expansion can repeat an increment’s side effects
- Use `assert` for internal assumptions and handle invalid external input explicitly

### Bit Patterns and Memory Layout
- Alignment can make a structure larger than the sum of its members
- Masks isolate selected bits while bit-field layout depends on the implementation

### Access from Multiple Threads
- Retest the shared predicate under lock after a **condition variable** wait
- Mutexes guard compound updates while memory orders govern visibility across atomic operations
- Check language mode and thread library support before running concurrency examples
