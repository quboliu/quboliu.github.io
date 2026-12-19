---
title: "Generic Data Structures and Algorithms in Go"
subtitle: "An Applied Approach Using Concurrency, Genericity and Heuristics"
oneLiner: "Wiener builds generic Go containers and uses traveling salesperson tours to compare the guarantees of exact search and heuristic optimization."
prerequisites: "Familiarity with Go structs, methods, slices, recursion, and elementary probability."
readingApproach: "Run the Game of Life, then use exhaustive search on a fixed set of cities to check the algorithms in Chapters 18–20."
sourceDigest: "524da91ff55e9a44da258cea2bbfc64a804e91c44dc178324f1b8ccaf3e2027c"
---

## Book Abstract

Would the rules for pushing and popping change if a stack held partial routes instead of integers? If the keys in a search tree changed, who would tell the tree how to compare them? Richard Wiener uses implementation questions like these to separate what a generic container can do on its own from the operations it needs its elements to support.

The opening chapters introduce generics and concurrency together, then use structs and methods to encapsulate abstract data types. The Game of Life puts those interfaces to work in a complete simulation. Stacks, queues, hash tables, and several families of trees require attention both to internal organization and to the callers that use them. An ecological simulation brings concurrency back into the picture.

Starting with Chapter 17, four chapters ask how a salesperson can visit every city and return home. Enumerating the tours of a small instance establishes a reference optimum. As the number of cities grows, one strategy proves that whole families of routes cannot improve the answer. Another spends a limited budget exploring promising alternatives. The guarantees differ considerably. A final example follows a neural network from its construction in code through the interpretation of its output.

## Mental Models

- **Swap element types**: Replace integers with tours and identify methods that need a comparator.
- **Benchmark one interface**: Replay identical pushes and pops on slice and linked stacks.
- **Calibrate on small instances**: Enumerate small tours to measure the gap left by heuristics.

## Core Theses

- **Ordering requires a comparison rule**: A generic stack can store arbitrary values while a search tree needs a direction at each node.
- **Bounds justify pruning**: A branch cannot improve the incumbent when its lower bound reaches the cost of that tour.
- **Annealing permits setbacks**: Temperature and extra distance govern the chance of accepting a longer tour and escaping a local minimum.
- **Crossover must preserve feasibility**: Each offspring must visit every city exactly once before returning home.

## Chapter Guide

1. **Chapter 1 — A Tour of Generics and Concurrency in Go**: Introduce type parameters and benchmark concurrent programs.
2. **Chapter 2 — Algorithm Efficiency: Sorting and Searching**: Compare sorting and searching costs on slices.
3. **Chapter 3 — Abstract Data Types: OOP Without Classes in Go**: Organize a simplified blackjack game with methods and polymorphism.
4. **Chapter 4 — ADT in Action: Game of Life**: Share grid operations between console and graphical displays.
5. **Chapter 5 — Stacks**: Compare slice and node implementations and track maze paths.
6. **Chapter 6 — Queues and Lists**: Explore queue disciplines through waiting lines and card shuffling.
7. **Chapter 7 — Hash Tables**: Move from Go maps to custom hash tables and generic sets.
8. **Chapter 8 — Binary Trees**: Organize recursive traversals around left and right subtrees.
9. **Chapter 9 — Binary Search Tree**: Use key order to direct searches and insertions.
10. **Chapter 10 — AVL Trees**: Maintain height balance and compare set implementations.
11. **Chapter 11 — Heap Trees**: Derive heapsort and priority queues from heap construction and deletion.
12. **Chapter 12 — Red-Black Trees**: Trace recoloring and restructuring after insertion.
13. **Chapter 13 — Expression Trees**: Build and display trees of operators and operands.
14. **Chapter 14 — Ecological Simulation with Concurrency**: Translate ecological simulation rules into concurrent code.
15. **Chapter 15 — Dynamic Programming**: Progress from Fibonacci numbers to knapsack and DNA subsequences.
16. **Chapter 16 — Graph Structures**: Implement graph traversals, single-source paths and Kruskal’s algorithm.
17. **Chapter 17 — Travelling Salesperson Problem**: Enumerate tours and display the exact solution.
18. **Chapter 18 — Branch-and-Bound Solution to TSP**: Skip families of partial tours using cost bounds.
19. **Chapter 19 — Simulated Annealing Heuristic Solution to TSP**: Vary the acceptance of worse tours as temperature falls.
20. **Chapter 20 — Genetic Algorithm for TSP**: Evolve populations of tours through selection and recombination.
21. **Chapter 21 — Neural Networks and Machine Learning**: Construct a sample network and inspect its output.
