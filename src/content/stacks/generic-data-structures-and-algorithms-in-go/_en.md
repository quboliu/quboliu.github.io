---
title: "Generic Data Structures and Algorithms in Go"
subtitle: "An Applied Approach Using Concurrency, Genericity and Heuristics"
oneLiner: "Wiener builds generic Go containers and uses traveling salesperson tours to compare the guarantees of exact search and heuristic optimization."
prerequisites: "Familiarity with Go structs, methods, slices, recursion, and elementary probability."
readingApproach: "Run the Game of Life, then use exhaustive search on a fixed set of cities to check the algorithms in Chapters 18–20."
sourceDigest: "4c2da656d8ab22e3526fb14c80c8de4924920f2d1e22974c9925a25fb4bfe0b6"
---

## Extended Abstract

Would the rules for pushing and popping change if a stack held partial routes instead of integers? If the keys in a search tree changed, who would tell the tree how to compare them? Richard Wiener uses implementation questions like these to separate what a generic container can do on its own from the operations it needs its elements to support.

The opening chapters introduce generics and concurrency together, then use structs and methods to encapsulate abstract data types. The Game of Life puts those interfaces to work in a complete simulation. Stacks, queues, hash tables, and several families of trees require attention both to internal organization and to the callers that use them. An ecological simulation brings concurrency back into the picture.

Starting with Chapter 17, four chapters ask how a salesperson can visit every city and return home. Enumerating the tours of a small instance establishes a reference optimum. As the number of cities grows, one strategy proves that whole families of routes cannot improve the answer. Another spends a limited budget exploring promising alternatives. The guarantees differ considerably.

## Key Pillars

- **Type constraints** express what an algorithm needs from its elements. Storing a value preserves its type, while maintaining search order also requires a comparison rule.
- **Branch and bound** estimates the minimum cost of completing a partial tour. A lower bound on total cost that cannot beat the incumbent eliminates the entire branch.
- **Simulated annealing** uses temperature and the increase in cost to decide whether to accept a worse move, allowing escape from local minima.
- **Genetic algorithms** evolve a population of routes. Combining information from parents must still produce tours in which each city occurs exactly once before the return home.

## Distinctive Value & Scope

A common instance lets readers examine tour length, computational effort, and proof of optimality separately. The book reaches neural networks in its final chapter while keeping implementation central. Several successful runs describe performance on those trials. A guarantee for every input requires a separate argument.
