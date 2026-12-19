# **Data Structures & Algorithms in Go (1st Ed.)**

## Three Costs of Finding a Pair

### Specifying the Result
- An existence test needs a boolean while index queries must preserve positions
- Test an empty slice, a singleton and two equal values

### From Enumeration to Two Pointers
- Fixing one position and testing later partners examines `n(n-1)/2` candidate pairs
- If the sorted extremes sum too low, discard the minimum and all its pairs
- An `O(n log n)` sort leaves a single linear scan

### Trading Space for History
- Look up the complement `target - x` before inserting `x` to prevent self-pairing
- A hash table trades `O(n)` extra space for expected linear time

## Which Candidates a Structure Retains

### Lists, Queues and Heaps
- Removing a list head changes the entry point while interior deletion reconnects neighbors
- Ordinary queues preserve arrival order while priority queues retrieve an extreme key
- Binary heaps sift up after insertion and down after root removal

### Stock Spans and a Monotonic Stack
- Pop prices at or below today’s to expose the nearest higher price
- Subtract that index from today’s or count all days if none remains
- Each index enters once and leaves at most once, giving `O(n)` total work

### Ordered and Unordered Lookup
- Balanced search trees prune entire subtrees outside a requested range
- Hash collisions require key comparisons to identify the matching entry

## Narrowing the Search Space

### Divide-and-Conquer and Greedy Choice
- `Merge sort` orders each half before merging both runs in linear time
- A **greedy** choice needs a proof that an optimal completion remains possible

### Dynamic Programming and Backtracking
- A reusable **state** captures both remaining choices and the objective
- Dynamic programming follows dependencies while backtracking undoes choices that violate constraints

### Different Objectives on Graphs
- `BFS` discovers paths with the fewest edges in an unweighted graph
- Topological order respects prerequisites while a minimum spanning tree minimizes total connection cost

## From Problem Analysis to System Design

### Constraints and Scale
- Weigh preprocessing, query volume and extra storage before choosing an algorithm
- Separate solving from verifying candidates and compare difficulty through reductions
- Every yes instance of an `NP` problem has a certificate verifiable in polynomial time

### Access Patterns in Services
- Estimate short-link storage from mapping counts and lookup load from traffic
- Define the candidate neighborhood before estimating work for friend suggestions
