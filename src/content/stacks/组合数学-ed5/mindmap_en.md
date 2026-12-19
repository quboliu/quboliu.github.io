# **Introductory Combinatorics (5th Ed.)**

## Defining the Objects to Count

### Order, Repetition, and Labels
- Choosing `k` distinct items from `n` without order divides ordered counts by `k!`
- Divide by factorials of multiplicities to avoid overcounting multiset permutations

### Two Ways to Partition a Count
- Split subsets by inclusion of one distinguished element to derive Pascal’s recurrence
- Coefficients of `(1+x)⁴` count labeled colorings by number of red vertices

### Existence and Capacity
- The **pigeonhole principle** forces a shared box among `n+1` items in `n` boxes
- Ramsey’s theorem forces a monochromatic clique of prescribed size given fixed colors and enough vertices

## Overlaps and Changes of Size

### Correcting Overlap by Inclusion–Exclusion
- Add individual sizes, subtract pairwise intersections, and alternate for higher intersections
- For **derangements**, exclude the union of events fixing individual positions

### Encoding Choices as Polynomials
- Read the count of size `n` from `[xⁿ]F(x)` in an ordinary generating function
- Multiplication adds exponents and convolution enumerates every split of the total size
- Exponential generating functions encode labeled structures with `xⁿ/n!`

### Decomposing Counting Sequences
- Split Catalan lattice paths at their first return to the diagonal
- The Stirling recurrence splits on whether the new element stands alone or joins an existing block

## Representing Arrangements as Relations

### Distinct Representatives and Matching
- Put sets on the left, elements on the right, and draw membership edges
- **Hall’s condition** requires every subfamily to cover at least as many elements as sets
- Integral flow through unit capacities selects representatives without conflicts

### Constraints on Designs and Traversals
- A Steiner triple system places each pair together in exactly one triple
- A Latin square uses each symbol once per row and column
- Euler circuits use every edge once and Hamilton cycles visit every vertex once

## Tetrahedron Colorings up to Rotation

### From Rotation Axes to Cycles
- A **fixed coloring** assigns one color throughout each permutation cycle
- The identity has four singleton cycles and fixes `2⁴ = 16` assignments
- Eight vertex-axis rotations have cycle type `1+3` and fix four assignments each
- Three half-turns about opposite edge midpoints have type `2+2` and also fix four each

### Averaging Fixed Colorings
- Burnside’s lemma gives `(16 + 8×4 + 3×4)/12 = 5` orbits
- The `Pólya` cycle index retains cycle lengths to count by color inventory
