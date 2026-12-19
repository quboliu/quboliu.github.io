# **Composing Programs (Version 2)**

## Patterns of Computation and Environment Diagrams

### Functions as Arguments
- **Higher-order functions** separate traversal from the calculation of each term
- Pass different term functions to sum squares and cubes with one loop

### Recursion and Subproblems
- A base case returns directly and each recursive step reduces the problem
- Repeated subproblems multiply the number of calls in tree recursion

### Bindings Retained by Closures
- Each call creates a frame linked to the function’s defining environment
- Two calls to the withdrawal factory retain separate balance bindings
- `nonlocal` updates the enclosing balance for the next withdrawal

## Data Representation and State

### Abstraction Barriers
- A constructor builds rationals and selectors retrieve numerators and denominators
- Operations using only selectors survive a change of representation

### Aliases and Objects
- **Aliases** share a list, so either name reveals changes from `append`
- Rebinding changes which object one name denotes
- Attribute lookup can continue through the class and its bases

### The Shape of Recursive Data
- A tree combines a root label with branches that are themselves trees
- A leaf contributes one and an internal node sums its children’s leaf counts

## Turning Evaluation Rules into a Program

### Expression Trees and Environments
- Read nested `Scheme` combinations into a recursively traversable structure
- Numbers evaluate directly and names resolve to the nearest enclosing binding

### Evaluation and Application
- `eval` computes operator and operand values for `apply` to combine
- Applying a user procedure binds parameters before evaluating its body
- **Special forms** control evaluation, so `if` evaluates only the chosen branch

## From One Value to Many Answers

### Lazy Sequences
- `yield` produces a value and suspends execution until the next request
- An infinite sequence supports finite prefixes but never finishes materializing

### Relational Queries and Parallel Processing
- Declarative queries specify conditions for the evaluator to match against rows
- **Unification** finds bindings that make two logical expressions agree
- Distributed reduction combines local work by grouping results under shared keys
