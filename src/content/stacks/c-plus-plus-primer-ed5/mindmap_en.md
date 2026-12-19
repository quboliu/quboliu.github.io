# **C++ Primer (5th Ed.)**

## Designing a Type from Bookstore Sales

### Expressions at the Call Site
- Loop on successful input and print the previous total when the book number changes
- Flush the final group of sales when input ends

### Construction and Invariants
- The default `Sales_data` constructor establishes initial units and revenue
- The **initializer list** binds reference members before the constructor body runs
- Require matching book numbers before combining sales records

### Parameters and Mutability
- Value parameters copy objects while reference parameters access the originals
- A `const` member function can read a constant object’s book number

## Separating Storage from Algorithms

### Containers and Valid Ranges
- Reallocation invalidates iterators and references into a contiguous `vector`
- A `map` locates words and a `set` records distinct line numbers

### Iterator Contracts
- `sort` needs random access and a predicate defining the ordering
- A `copy` into an existing range needs enough destination elements
- `back_inserter` turns output assignments into appends

### Requirements of Generic Code
- Pass `find_if` a `lambda` capturing the length threshold to find the first long word
- Template deduction determines types and instantiation checks required operations

## Resources and Object Lifetimes

### Copy Control
- Memberwise copying a raw pointer leaves two objects holding the same address
- **Value semantics** require independent copies and consistent assignment and destruction

### Moving and Releasing Resources
- `std::move` enables move selection while the type implements resource transfer
- A `unique_ptr` releases its exclusively owned resource on scope exit

### Lifetime of a Query Result
- A `QueryResult` needs both the source text and matching line numbers
- `shared_ptr` keeps text accessible after the query object disappears

## Composing Word Queries into Expressions

### Interfaces and Dynamic Binding
- `Query` wraps a base pointer behind one evaluation interface
- **Virtual dispatch** selects evaluation rules for word and compound nodes

### Composition and Recursive Evaluation
- Overloaded operators build trees whose children retain distinct behavior
- **Intersection** keeps lines containing both words and union keeps lines containing either word
- Negation excludes the child query’s matches from the full set of line numbers
