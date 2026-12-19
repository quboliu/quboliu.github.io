# **Data Structures in C++ (3rd Ed.)**

## What an Operation Costs

### Ranks and Node References
- A **vector** supports direct indexing but can shift `O(n)` items after binary search
- A **list** splices locally given a node, but finding a rank takes traversal

### The Total Cost of Growth
- Doubling capacity makes successive copy counts a geometric series
- Appends from an empty vector cost amortized `O(1)` each

### Ordering Pending Work
- A stack saves return points and unwinds the search path
- A queue expands tree levels in discovery order

## Order and Search Paths

### Search Tree Shape
- A **rotation** rewires parent links while preserving inorder key order
- `AVL` limits height differences while splaying moves the accessed node to the root
- Wide `B-tree` nodes reduce the number of external memory accesses

### Two Dictionary Indexes
- Sparse upper levels let a skip list jump across sorted ranges
- Hashing locates a bucket and collisions require key comparisons

### Extremes and Merging
- A binary heap restores parent-child order by sinking the replacement root
- Leftist heaps merge along short right spines and swap children as needed
- `Huffman` repeatedly joins the two lightest subtrees

## A Shared Graph Search Loop

### Representing and Visiting Edges
- Matrices test adjacency directly while lists enumerate existing outgoing edges
- `BFS` expands layers while `DFS` follows branches and backtracks

### How Priorities Change the Tree
- Both searches **select the minimum** candidate and update its neighbors
- `Prim` keeps the lightest crossing edge for each candidate
- `Dijkstra` compares path costs `d[u] + w(u,v)` on nonnegative graphs

## Reusing Comparisons

### Safe Shifts in String Matching
- `KMP` falls back to a border of the matched prefix
- `BM` scans backward and shifts using bad characters and good suffixes
- `Karp–Rabin` rolls a fingerprint and verifies matching windows directly

### Sorting and Selection
- Quicksort partitions around a pivot and recurses on both sides
- Median selection continues only on the side containing the desired rank
