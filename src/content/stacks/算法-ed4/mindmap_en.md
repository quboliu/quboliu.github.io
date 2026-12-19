# **Algorithms (4th Ed.)**

## Testing Growth Rates Experimentally

### A Doubling Prediction for ThreeSum
- `ThreeSum` checks `C(n,3)` triples by requiring `i < j < k`
- With a fixed input distribution, cubic work takes roughly eight times longer when input doubles

### Pricing Connectivity in Array Accesses
- `Quick-Find` compares component IDs directly but may scan the array on union
- `Quick-Union` links roots and moves lookup cost to climbing parent pointers
- **Weighted union** at least doubles component size for every node gaining depth

## Competing Implementations of an Interface

### Removal Order
- Bags support collection and iteration while stacks and queues specify removal order
- A priority queue extracts extremes using a binary heap’s local parent-child order

### Comparisons and Exchanges in Sorting
- Insertion sort makes one adjacent exchange per inversion
- Mergesort uses extra space to combine two runs in linear time
- Quicksort depth depends on partitions and three-way partitioning groups equal keys

### Questions a Symbol Table Can Answer
- Sorted insertions skew a plain search tree while red-black rotations help bound height
- An **ordered symbol table** enumerates ranges from a lower bound while hashing suits exact lookup

## Reusing Basic Structures in Graphs

### From Names to Paths
- A symbol table maps station names to integers and adjacency lists store connections
- Queue-based `BFS` minimizes edge count but weighted cost may be higher
- Reverse `DFS` postorder gives a topological order for a directed acyclic graph

### Growing a Tree with a Priority Queue
- `Prim` selects the lightest edge crossing the growing tree’s cut
- `Dijkstra` removes the nearest tentative vertex in a nonnegative graph

## Exploiting String Structure

### Prefixes and Character Sorting
- `MSD` groups by current character and skips the established prefix during recursion
- A trie shares a path among keys with a common prefix

### From Matching to Compression
- `KMP` tracks match state without backing up the text pointer
- A nondeterministic automaton tracks several possible regular expression paths at once
- `Huffman` assigns shorter prefix codes to frequent symbols

## Applications and Model Changes

### Event-Driven Collision Simulation
- A **priority queue** selects the next pair of particles predicted to collide
- Discard an old prediction if either particle has since collided

### Changing the Computational Model
- `B-trees` organize nodes by disk page and count page accesses
- Reduce bipartite matching to network flow to reuse an augmenting-path algorithm
