# **Formal Reasoning**

## From Sentences to Testable Inferences

### Truth Tables and Countermodels
- **Logical equivalence** requires matching truth values under every assignment
- To test `Γ ⊨ φ`, consider only rows satisfying every premise
- One row with true premises and a false conclusion refutes entailment

### Dictionaries and Domains
- A **model** specifies a domain, constant denotations and tuples satisfying each predicate
- Let `K(x,y)` mean that person `x` knows person `y`, possibly themselves

### Quantifiers and Choice of Witness
- `∀x ∃y K(x,y)` lets each person supply a different name
- `∃y ∀x K(x,y)` requires one person known to everybody
- Two people knowing only themselves satisfy the first formula and refute the second

## From Finite Examples to General Proofs

### Graph Structure and Invariants
- An **isomorphism** renames vertices while preserving adjacency in both directions
- A proper coloring assigns different colors to adjacent vertices

### Induction Along a Construction
- For binary trees, check leaves first and derive each parent case from its subtrees
- Move the upper tower aside, transfer the largest disk and rebuild the upper tower
- Two smaller transfers and one disk move give `T(n) = 2T(n-1) + 1`
- Starting at `T(0) = 0`, induction gives `2^n - 1` moves

## Generating and Recognizing the Same Language

### Expressions and Grammars
- Regular expressions build languages by union, concatenation and closure
- A context-free grammar rewrites nonterminals starting from its start symbol
- A **right-linear grammar** permits at most one nonterminal, at the right end

### Deterministic and Nondeterministic Runs
- A `DFA` chooses one next state for the current state and symbol
- An `NFA` needs one run that consumes the word and ends in an accepting state

### Replacing Branches with State Sets
- The **subset construction** makes one deterministic state from all currently reachable states
- A subset accepts whenever it contains an original accepting state

## How Truth Depends on the Point of Evaluation

### Kripke Models
- Each world has a valuation and accessibility determines which worlds to inspect
- `□p` requires `p` to hold in every accessible world
- `◇p` needs just one accessible world satisfying `p`

### From Worlds to Time
- Without accessible successors, `□p` holds vacuously and `◇p` fails
- Reading accessibility as temporal order distinguishes always holding from eventually holding
