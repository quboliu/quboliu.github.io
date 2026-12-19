# **The Art of Design Patterns: Building Core Skills for Software Developers**

## Finding Independent Changes

### Reading a Class Diagram from the Client
- Mark concrete classes the client depends on directly in the `UML` diagram
- Add a format and a platform separately and count existing classes touched each time

### How Bridge Reduces Combinations
- **Bridge** lets an image parser delegate drawing through a stable platform interface
- Extend `m` formats and `n` platforms independently to avoid `m×n` subclasses
- In a conversion tool, locate the boundary between sources and output formats

## Who Selects and Creates Objects

### From One Product to a Family
- A simple factory centralizes chart selection and adds a branch per new type
- **Factory Method** gives each logger a creator selected by configuration
- **Abstract Factory** favors new skins while a new widget category affects every skin

### Creation Time and Assembly
- A lazy Singleton load balancer must coordinate concurrent first access
- A Builder supplies character parts and the director sequences assembly

### Independence of Report Copies
- **Prototype** copies initial state from an existing report
- Shallow copies share mutable attachments that require separate copies for independent editing

## Similar Structures with Different Purposes

### Three Reasons to Wrap an Object
- An **Adapter** translates client calls into the legacy library’s interface
- A **Decorator** layers features such as scrolling onto a component
- A **Proxy** keeps the query interface and surrounds execution with permission checks and billing

### Reducing What Clients Need to Know
- Composite gives files and folders a common scan operation for recursive traversal
- Facade exposes one entry point for a file processing sequence
- Flyweight shares stone color and leaves board coordinates to the caller

## Routing Requests and Notifications

### How a Request Finds Its Receiver
- Chain of Responsibility routes purchases to a level with sufficient authority
- Command binds a key to a receiver and allows rebinding when behavior changes
- Interpreter decomposes compound robot instructions into expressions using grammar rules

### How Objects Learn of Changes
- **Observer** lets teammates subscribe to or leave distress notifications
- **Mediator** centralizes interactions among controls in a window

## Separating Changes in State and Operations

### Who Owns History and Position
- Memento captures state before a move and undo tests the scope of restoration
- Iterator keeps traversal position so independent passes can coexist

### Who Switches Business Rules
- With **Strategy**, clients select a cinema discount algorithm
- With **State**, the account balance selects a state that governs permitted operations
- **Template Method** fixes the interest calculation sequence and delegates variable steps to subclasses

### The Extension Cost of Visitor
- Stable employee types let a new visitor implement an additional report
- Adding an employee type requires every visitor to handle it
