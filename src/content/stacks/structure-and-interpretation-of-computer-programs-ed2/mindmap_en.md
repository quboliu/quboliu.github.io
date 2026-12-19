# **Structure and Interpretation of Computer Programs (2nd Ed.)**

## Procedure Definitions and the Processes They Generate

### Two Factorial Processes
- Expand applications with the **substitution model** and mark work pending on return
- Recursive factorial defers multiplications and uses control space linear in `n`
- Iterative factorial passes product and counter through **tail calls** using constant control space

### Procedures as Arguments
- Use `lambda` to express how to compute a term and advance to the next
- **Higher-order procedures** capture reusable accumulation and fixed-point iteration patterns

## Abstraction Barriers for Data

### Rational Numbers and Pairs
- Rational arithmetic uses constructors and selectors to access numerators and denominators
- Reduction can move between construction and selection without changing addition
- `cons`, `car` and `cdr` build lists and trees from pairs

### From Symbolic Differentiation to Generic Arithmetic
- Decompose sums and products recursively and apply their differentiation rules
- **Data-directed dispatch** uses tags to select rectangular or polar complex number operations

## State, Identity and Time

### Two Accounts with Equal Balances
- A **closure** retains code and its defining environment, which application extends
- Two withdrawal procedures capture balances in separate frames
- `set!` changes one binding and affects the next withdrawal

### Shared Mutation and Streams
- Shared mutation makes results order-sensitive and serializers restrict interleavings
- **Streams** model change as sequences and use `delay` and `force` to compute tails on demand

## Writing Evaluation Rules as Programs

### The Metacircular Evaluator
- `eval` dispatches on expression form and looks up variables in the environment
- `apply` binds arguments to parameters before evaluating a compound procedure body

### Changing Language Semantics
- Lazy evaluation delays arguments and can skip expressions that remain unused
- `amb` backtracks to a choice point after failure and tries alternatives
- Logic queries use pattern matching and rules to derive satisfying bindings

## From Interpreter to Register Machine

### Making Control Explicit
- Registers hold the expression, environment, result and continuation
- `save` and `restore` expose the state retained at each recursive factorial step
- Compare maximum stack depth for both factorials in the simulator

### Compilation and Storage Management
- The compiler combines instruction sequences using the target register and linkage
- **Garbage collection** traces from roots such as registers to retain reachable pairs
