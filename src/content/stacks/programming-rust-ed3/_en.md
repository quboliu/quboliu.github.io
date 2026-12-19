---
title: "Programming Rust"
subtitle: "Fast, Safe Systems Development"
oneLiner: "From parallel rendering to foreign calls, Rust uses ownership and borrowing to constrain access to memory."
prerequisites: "Experience with one programming language and a basic understanding of pointers, heap allocation, and threads."
readingApproach: "Run the renderer in Chapter 2. After the chapters on ownership and references, try lending the same region to two workers and read the diagnostic."
sourceDigest: "c226733fd719f526d387df3958b3658a691b506c22ecc7d9f6659941ec477633"
---

## Extended Abstract

Each pixel in a picture of the Mandelbrot set can be computed independently. The difficulty comes when all the workers write their answers into one array. Hand each worker a pair of indices and a programmer can prove on paper that the ranges are disjoint. What evidence does the compiler have that two workers will never write to the same byte?

The program in Chapter 2 divides the pixel buffer into horizontal bands first. Each worker gets exclusive access to a mutable slice. By the time the thread scope ends, every worker has finished and the main thread can write the whole image to a file. The chapters on ownership, moves, and borrowing explain who frees the buffer, who may change it, and when the main thread regains access.

A function for computing the greatest common divisor appears in a unit test, a command-line program, and a web application. Each caller can handle its own input, parsing, and error reporting outside the algorithm. The later chapters carry this division of responsibilities into generic libraries, concurrent programs, and interfaces to foreign code.

## Key Pillars

- **Moves** transfer ownership of a vector to a function while leaving the elements on the heap where they are. The caller loses access through the old variable.
- **Shared borrows** allow several readers. A reference to an element still in use prevents the vector from growing in a way that could relocate that element.
- **Trait bounds** express the operations a generic function needs. Callers can substitute any concrete type that provides the required implementations.
- **Unsafe code** leaves some proof obligations to the author. A safe interface must rule out undefined behavior for callers that respect its public contract.

## Distinctive Value & Scope

A compiler diagnostic makes a good starting point for revisiting a design here. The renderer shows how a change in parameter types lets a library guarantee what was once an agreement about indices. This early release of the third edition retains second-edition material in the preface. Check version-sensitive details against the toolchain in use.
