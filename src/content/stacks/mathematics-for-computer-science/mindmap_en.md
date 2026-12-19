# **Mathematics for Computer Science**

## From Propositions to Program Proofs

### Quantifiers and Least Counterexamples
- Swapping `∀` and `∃` can change what a statement asserts
- **Well-ordering** gives every nonempty set of natural counterexamples a least member
- Deriving a smaller counterexample contradicts that minimal choice

### Objects of Induction
- Strong induction makes all smaller cases available as hypotheses
- Structural induction follows the construction rules of a recursive object
- An **invariant** true initially and preserved by each step covers every reachable state

### Three Proofs for Stable Matching
- **Termination** follows because every unfinished round removes at least one remaining choice
- **Completeness** follows with equal sides and complete lists because every recipient keeps one suitor once approached
- **Stability** follows because anyone rejecting a proposal retains an equally good or better partner

## Discrete Structures for Constraints

### Correspondence and Equivalence
- Bijections compare infinite sizes and diagonalization constructs an omitted object
- Congruence groups integers by their remainder modulo `m`

### Dependencies and Communication
- Reachability in a directed acyclic graph constrains task order
- Topological order gives a schedule while the longest dependency chain limits speedup
- Evaluate communication networks by path length and contention on shared links

### Global Graph Constraints
- Each undirected edge contributes twice to the degree sum `Σdeg(v) = 2E`
- Connected plane graphs satisfy `V − E + F = 2`, including the outer face

## From Counting to Running Time

### Counting Exactly Once
- Add disjoint cases and multiply successive fixed choice counts
- Correct overcounting by determining the multiplicity of each object

### Generating Functions and Sums
- The coefficient of `xⁿ` counts configurations of total size `n`
- Power series multiplication combines choices by their summed sizes

### Costs of Recursion
- Hanoi moves the smaller tower twice, giving `T(n) = 2T(n−1) + 1`
- Linear merging at every level gives mergesort `Θ(n log n)` work

## Random Processes and Deviations

### Conditioning on Evidence
- Define outcomes first and use count ratios only for equally likely outcomes
- For `P(B)>0`, compare `P(A∣B)` with `P(A)` to test independence

### Counting with Indicators
- The indicator of event `A` satisfies `E[I_A] = P(A)`
- **Linearity of expectation** permits summing contributions even for dependent events

### Tails and Random Walks
- Markov’s inequality bounds the upper tail of a nonnegative variable using its mean
- Chebyshev’s inequality uses variance to bound deviations from the mean
- Gambler’s ruin splits the probability of reaching zero by the first win or loss
