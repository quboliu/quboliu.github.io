# **LeetCode Hot 100 Bilingual Workbook (7th Ed.)**

## Deriving State from the Required Answer

### Bilingual Prompts and Scratch Work
- Compare both statements for index bounds, duplicate rules, and return type
- Justify each update on paper before testing the `Go` solution on examples

### Two Sum and Subarray Counts
- **Two Sum** stores indices and checks `target - x` before inserting the current item
- **Subarray Sum Equals K** adds the frequency of earlier prefix sums equal to `s - k`
- Seed `freq[0] = 1` to count intervals beginning at the first element

### How Much History to Keep
- Group anagrams by character frequencies to ignore their original order
- Start a consecutive run at `x` only when `x - 1` is absent

### In-Place Updates in Arrays and Matrices
- Multiply left prefix and right suffix products to exclude the current element
- Before using the first row and column as markers, record whether each originally contained a zero

## Ruling Out Candidates

### Two Pointers and Binary Search
- Keeping the shorter wall while narrowing the container cannot increase its area
- After sorting, move the two inner pointers according to the triplet sum
- In a rotated array, `binary search` identifies the sorted half before testing target bounds

### Growing and Shrinking Windows
- For a unique substring, move the left edge past the previous in-window occurrence
- Once all required counts are met, shrink the covering window until coverage breaks

### Sliding Window Maximum
- A **monotonic deque** stores indices and drops expired ones from the front
- Discard smaller or equal tail values because the newcomer lasts longer
- The front gives the maximum and each index enters and leaves once for `O(n)` work

### What the Stack or Heap Top Means
- Daily Temperatures keeps unresolved days on a monotonic stack
- Keep the largest `k` values in a min-heap with the kth largest at its root

## Preserving Reachability as Structures Change

### Rewiring Links and Preserving Identity
- Save `next` before reversing a link so the remaining suffix stays reachable
- An `LRU` cache maps keys to nodes and maintains recency in a doubly linked list

### Two Lengths in a Tree
- Return only the longest downward branch to the parent
- A **diameter candidate** combines both subtree depths through the current node

### Graph Search and Backtracking
- Mark land as water before `DFS` visits its four neighbors
- Run `BFS` from all rotten oranges and count layers as elapsed minutes
- Word Search marks cells only on the current path and restores them on backtracking

## From Local Decisions to Global Answers

### Greedy Boundaries
- Track the farthest reachable index and stop when the next index lies beyond it
- Extend a partition through the last occurrence of every character seen inside it

### Dynamic Programming States and Transitions
- Compare skipping the current house with taking it plus the best nonadjacent prefix
- Start coin change at `dp[0] = 0` and return `-1` for unreachable targets
- Index edit distance by two prefix lengths and compare insertion, deletion, and substitution
