---
title: "Programming Rust"
subtitle: "Fast, Safe Systems Development"
oneLiner: "From parallel rendering to foreign calls, Rust uses ownership and borrowing to constrain access to memory."
prerequisites: "Experience with one programming language and a basic understanding of pointers, heap allocation, and threads."
readingApproach: "Run the renderer in Chapter 2. After the chapters on ownership and references, try lending the same region to two workers and read the diagnostic."
sourceDigest: "a163332ff245b3679509f94403e206394aff26e3ffd53effcd7132121aecf986"
---

## Book Abstract

Each pixel in a picture of the Mandelbrot set can be computed independently. The difficulty comes when all the workers write their answers into one array. Hand each worker a pair of indices and a programmer can prove on paper that the ranges are disjoint. What evidence does the compiler have that two workers will never write to the same byte?

The program in Chapter 2 divides the pixel buffer into horizontal bands first. Each worker gets exclusive access to a mutable slice. By the time the thread scope ends, every worker has finished and the main thread can write the whole image to a file. The chapters on ownership, moves, and borrowing explain who frees the buffer, who may change it, and when the main thread regains access.

A function for computing the greatest common divisor appears in a unit test, a command-line program, and a web application. Each caller can handle its own input, parsing, and error reporting outside the algorithm. The later chapters carry this division of responsibilities into generic libraries, concurrent programs, and interfaces to foreign code. The renderer shows how a change in parameter types lets a library guarantee what was once an agreement about indices. This early release of the third edition retains second-edition material in the preface. Check version-sensitive details against the toolchain in use.

## Mental Models

- **Express responsibility in types**: Replace index ranges with disjoint slices and ask whether the signature rules out two writers touching the same bytes.
- **Trace ownership**: Label each argument and return as a move, copy, or borrow, then locate the eventual destructor.
- **Review from the caller’s side**: Try every operation a safe interface permits and check the assumptions that keep its internal pointers valid.

## Core Theses

- **Ownership moves without copying elements**: Moves transfer ownership of a vector to a function while leaving the elements on the heap where they are. The caller loses access through the old variable.
- **Borrowing limits relocation**: Shared borrows allow several readers. A reference to an element still in use prevents the vector from growing in a way that could relocate that element.
- **Generic code declares its requirements**: Trait bounds express the operations a generic function needs. Callers can substitute any concrete type that provides the required implementations.
- **Safe interfaces carry proof obligations**: Unsafe code leaves some proof obligations to the author. A safe interface must rule out undefined behavior for callers that respect its public contract.

## Chapter Guide

1. **Chapter 1 — Systems Programmers Can Have Nice Things**: Memory errors and parallel access illustrate how static checks protect programs while keeping execution efficient.
2. **Chapter 2 — A Tour of Rust**: Follow a greatest common divisor function through tests and a web form, then render the Mandelbrot set in parallel.
3. **Chapter 3 — Fundamental Types**: Examine integer overflow, tuple and array layouts, and how slices borrow vector elements.
4. **Chapter 4 — Ownership and Moves**: Track access to heap data after assignment and compare moves with copies and reference counting.
5. **Chapter 5 — References**: Dangling references and aliasing motivate borrowing rules. Lifetimes tie returned references to inputs.
6. **Chapter 6 — Expressions**: Trace values through blocks, branches, and loops and see how a semicolon changes a result.
7. **Chapter 7 — Error Handling**: Distinguish panics from recoverable failures and propagate errors up the call chain with the question mark operator.
8. **Chapter 8 — Crates and Modules**: Map crate boundaries and module trees, then use paths and visibility to control the public interface.
9. **Chapter 9 — Structs**: Group fields into records and compare methods that consume their receiver with methods that borrow it.
10. **Chapter 10 — Enums and Patterns**: Attach different payloads to variants and unpack them with exhaustive matches.
11. **Chapter 11 — Traits and Generics**: Compare type parameters and trait objects as ways to call multiple implementations through one interface.
12. **Chapter 12 — Operator Overloading**: Translate arithmetic, comparison, and indexing into trait calls and inspect operand and result types.
13. **Chapter 13 — Utility Traits**: Locate user implementations invoked during destruction, dereferencing, and type conversion.
14. **Chapter 14 — Closures**: How a closure uses captured variables determines what it stores and whether callers can invoke it repeatedly.
15. **Chapter 15 — Iterators**: Compose lazy adapters over successive items and see how a consumer drives evaluation.
16. **Chapter 16 — Collections**: Compare vectors, deques, maps, and sets by traversal order, lookup, and insertion costs.
17. **Chapter 17 — Strings and Text**: Relate Unicode scalar values to UTF-8 bytes to explain where string slices can begin and end.
18. **Chapter 18 — Input and Output**: Connect files to buffers through reader and writer traits, then read lines and seek within a file.
19. **Chapter 19 — Threads**: Compare task distribution and result collection with fork-join threads, Rayon, channels, and shared state.
20. **Chapter 20 — Asynchronous Programming**: Follow control across await points and check how long data borrowed by asynchronous tasks must live.
21. **Chapter 21 — Futures**: Implement polling and wakeups to see when an executor schedules a pending task again.
22. **Chapter 22 — Macros**: A JSON macro demonstrates pattern matching, repeated expansion, and debugging.
23. **Chapter 23 — Unsafe Code**: An ASCII string type illustrates the invariants behind raw pointer access and unchecked operations.
24. **Chapter 24 — Foreign Functions**: Check data representations, declarations, and linking across languages before wrapping raw calls in a safe interface.
