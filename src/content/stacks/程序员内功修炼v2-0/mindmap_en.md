# **Core Skills for Programmers (2nd Ed.)**

## Making Repeated Work Visible

### The Fibonacci Recursion Tree
- Expand `F(n) = F(n−1) + F(n−2)` and mark repeated arguments
- **Memoization** shares repeated subproblem results and reduces computation to `O(n)`
- An iterative solution needs only two recent terms for the final answer

### Update Order in Dynamic Programming
- Define `dp[i]` before choosing base cases and dependency order
- Mark each old value’s last use before compressing storage

### Choosing Search Branches
- `BFS` expands levels while `DFS` explores one path at a time
- Backtracking undoes choices while greedy selection requires a proof of safety

## Accounting for Constant-Time Operations

### The Full Cost of an LRU Hit
- An `LRU` hash index locates a key in expected `O(1)` time
- A **doubly linked list** detaches a known node and moves it to the front
- Evict the tail at capacity and remove its index entry too

### Reversing a List Segment
- Save the successor before rewiring to retain the rest of the list
- Connect the old head to the suffix and the prefix to the new head

### Minimum Stacks and Prefix Counts
- An auxiliary stack tracks minima and balances pops even for duplicate minima
- A trie counts visits along each path and answers at the prefix’s final node

## Choosing Algorithms as Constraints Change

### When the Input Exceeds Memory
- A bitmap spends one bit per candidate for integer membership
- Keep a min-heap of size `1000` for the largest thousand items
- External sorting produces sorted runs for a multiway merge

### Order and Boundaries
- Fix interval conventions before deciding how binary search discards the midpoint
- After sorting by secondary key, a **stable primary sort** preserves secondary order within ties
- `KMP` reuses prefix information while `BM` compares from the pattern’s right end

## Practicing Systems Follow-Ups

### Both Ends of a Connection
- `DNS` resolves addresses and the `TCP` handshake acknowledges initial sequence numbers
- Flow control protects receiver capacity and congestion control responds to the network

### From Interfaces to Actual Work
- Compare `MySQL` plans and count rows examined per query
- Choose communication for separate processes and explain synchronization for shared thread data
