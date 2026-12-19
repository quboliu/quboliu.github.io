# **Introduction to Algorithms (3rd Ed.)**

## Proving Correctness and Efficiency

### Loop Invariants
- Each insertion sort iteration starts with a sorted permutation of the processed prefix
- **Initialization, maintenance, and termination** extend that promise to the entire array

### Divide and Conquer
- Merge sort satisfies the recurrence `T(n) = 2T(n/2) + Θ(n)`
- Linear work per recursion level gives `Θ(n log n)` overall
- Randomized quicksort averages over pivot choices and retains a quadratic worst case

### Model-Dependent Lower Bounds
- A comparison tree needs `n!` leaves and worst-case depth `Ω(n log n)`
- Counting sort indexes by key and takes `Θ(n+k)` time for range size `k`

## Maintaining Extra Information

### Keys, Ranks, and Intervals
- Hashing locates keys while rotations and recoloring keep red-black height logarithmic
- Subtree sizes support ranks and maximum endpoints prune disjoint interval subtrees
- `B-tree` splits and merges bound the height of a tree with wide, page-sized nodes

### Spreading Occasional Costs Across Operations
- The **potential method** stores credit in the structure for later operations
- Doubling copies the whole table occasionally but keeps appends amortized `O(1)` from empty
- Fibonacci heaps defer consolidation and use cascading cuts for decrease-key

## Building Optimal Solutions from Parts

### Optimal Substructure in Rod Cutting
- A **replacement argument** proves that an optimal plan must cut its remainder optimally
- Try each first length `1 ≤ i ≤ n` and take `r[n] = max(p[i] + r[n−i])`
- Fill lengths upward from `r[0] = 0` in `Θ(n²)` time

### Values and Reconstruction
- Memoization solves on demand while tabulation follows dependency order
- Record the first cut per length and subtract until nothing remains
- Matrix chains retain split points and longest common subsequences follow table paths backward

### Justifying Greedy Choices
- Replace the first activity of an optimum with the earliest finishing activity
- `Huffman` pairs the two least frequent symbols as siblings before recursing

## Reachability and Optimization on Graphs

### Search and Safe Edges
- `BFS` counts edges while `DFS` finish times reveal topological order in a DAG
- `Prim` and `Kruskal` justify light crossing edges by the cut property
- Union by rank and path compression make connectivity queries efficient

### Valid Relaxation Orders
- `Dijkstra` needs nonnegative edges while `Bellman–Ford` detects reachable negative cycles
- `Floyd–Warshall` expands the set of permitted intermediate vertices

### Flow and Residual Networks
- Reverse residual edges allow part of an earlier flow decision to be undone
- **Max-flow min-cut** certifies optimality when a cut matches the flow value

## Reformulation and Limits

### Representation and Parallelism
- The `FFT` switches between coefficients and values to accelerate polynomial multiplication
- Work and span give a parallel time lower bound of `max(T₁/P, T∞)`

### Exact Solutions and Approximation
- Proving `NP`-completeness requires membership and a polynomial reduction from a known hard problem
- Each matched edge needs one endpoint, so both ends of a maximal matching give a `2`-approximation
