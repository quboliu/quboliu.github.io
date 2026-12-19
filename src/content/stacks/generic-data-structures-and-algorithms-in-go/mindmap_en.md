# **Generic Data Structures and Algorithms in Go**

## Reusable Abstract Data Types

### Operations Required of Elements
- `Stack[T]` can store integers or routes without inspecting their contents
- A **search tree** needs a comparison rule to choose a subtree

### Interfaces in Simulations
- Both Game of Life interfaces share a grid and evolution rules
- Define which generation each concurrent update reads in the ecological simulation
- Hold work constant to measure whether concurrency pays for coordination

### Search Costs and Input Order
- A linear search through an unsorted slice may need `n` comparisons
- After sorting, binary search roughly halves the candidate range at each step

## Access Order and Structural Invariants

### Linear Containers
- **Last in, first out** returns a maze search to its latest fork
- Replay identical pushes and pops on slice and linked stacks
- A FIFO queue serves simulated customers in arrival order

### Sets and Ordered Lookup
- Hash tables select a bucket and compare keys to resolve collisions
- `AVL` rotations use height differences to bound search paths
- Red-black trees restore invariants by recoloring and rotating after insertion

### Trees for Different Tasks
- **Heap order** puts an extreme at the root for repeated extraction in heapsort
- Postorder traversal evaluates operands before applying their operator

## Subproblems and Path Selection

### Dynamic Programming
- Memoize Fibonacci subproblems to avoid repeated recursive calls
- Knapsack states track the best value for an item range and remaining capacity

### Distinct Graph Objectives
- `DFS` follows a path deeply while `BFS` groups vertices by hop count
- Single-source shortest paths minimize distances from one chosen vertex
- `Kruskal` takes edges by weight, skipping cycles to form a minimum spanning tree

## Traveling Salesperson Tours and Guarantees

### Enumeration and Branch and Bound
- Fix the start and enumerate small tours to establish an optimum
- Prune when a **lower bound** reaches the best known feasible tour length

### Simulated Annealing
- Accepting longer tours can help escape a local optimum
- Lower temperatures reduce acceptance for a given distance increase

### Genetic Search and Evaluation
- **Crossover** must preserve exactly one visit per city in each offspring
- Measure excess distance against exact optima on small instances
