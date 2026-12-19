# **Domain-Driven Design with Golang**

## Giving Business Terms a Scope

### Where Modeling Pays
- Identify **subdomains** by business activity and ask experts how decisions are made
- Weigh the upkeep of abstractions for modules that mainly store records

### Ubiquitous Language and Bounded Contexts
- A **bounded context** defines where a model and its vocabulary apply
- Hotels quote nightly rates while travelers compare the entire stay with a budget
- Concrete units and dates reveal when identically named fields mean different things

## Enforcing Business Rules with Go Types

### Identity and Value Equality
- An **entity** retains its identity and history as attributes change
- A **value object** compares by content and can be replaced as a whole

### Consistency Within an Aggregate
- Group invariants that must hold together after a change
- The **aggregate root** checks rules spanning members before accepting a change

### Creation, Retrieval and Calculation
- Factories construct valid objects and repositories retrieve them in domain terms
- Domain services compute across objects and application services coordinate the workflow

## Model Collaboration in Two Projects

### Purchases in the CoffeeCo Monolith
- Purchases obtain prices through a product repository that hides database details
- Exercise store discounts, `CoffeeBux` and payment in the same purchase scenario
- One process can host separate modules for distinct business rules

### Travel Recommendations and Translation
- Let recommendation needs define the offer interface before adapting partner protocols
- An **anti-corruption layer** translates supplier rates and nights into a stay cost

## Distributed Consistency and Acceptance

### When a Multi-Step Operation Fails
- `2PC` coordinates prepare and commit while participants may wait for a decision
- A `Saga` chains local transactions and compensates completed steps after failure
- `CQRS` separates writes from reads and event-fed views can lag

### Executable Examples of Business Rules
- `TDD` moves from a failing test to minimal code and model refactoring
- `BDD` specifies acceptance with a store, purchase amount and expected discount
