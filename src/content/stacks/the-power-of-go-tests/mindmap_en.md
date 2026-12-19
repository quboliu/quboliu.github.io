# **The Power of Go: Tests**

## Failures That Explain Behavior

### The Adventure Game’s Inventory
- Write down what the player should see after picking up an item
- Deliberately omit an item to check that the **assertion** catches it

### Diagnostics at the Call Site
- Name the triggering condition and the result visible to the player
- `t.Helper` points failures back to the case calling the helper
- Show actual and expected output together to pinpoint a missing inventory line

### Errors as Part of the Contract
- `errors.Is` checks for an expected error through wrapping
- `errors.As` extracts a matching error for field checks

## Examples and Counterexamples

### Organizing Edge Cases
- Give each input a table row and replay it individually with `t.Run`
- Compare long outputs against **golden files** and review changes line by line

### Varying Inputs
- Seed inputs with `f.Add` and test a property across generated cases with `f.Fuzz`
- Save failing inputs in the corpus for replay by `go test`

### Varying Implementations
- **Coverage** records execution even when assertions miss the result
- Change `>=` to `>` and see whether an equality case detects the mutation
- If a behavior-changing mutant survives, inspect both inputs and assertions

## Reproducible Environments

### Executable Bug Reports
- `testscript` sets the environment, runs commands, and checks resulting files
- Preserve interaction order to reproduce failures invisible in single calls

### Isolating State and Concurrency
- `t.TempDir` isolates files and `t.Cleanup` registers resource cleanup
- Wait for a completion signal to avoid guessing how long work takes

### Narrowing Dependencies
- Pass a timestamp to test the exact instant of expiry
- An adapter queries the database and passes rows to the calculation
