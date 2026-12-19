# **Architectural Styles and the Design of Network-based Software Architectures**

## Recognizing Architecture at Runtime

### Elements and Configurations
- **Components** process data and **connectors** govern how components exchange it
- A configuration describes relationships and interactions at a particular instant

### How Styles Induce Properties
- An **architectural style** constrains the family of admissible configurations
- Pipes and filters support recomposition while layers limit the spread of changes
- Replication brings data closer while introducing consistency concerns

### Criteria for an Open Network
- Old and new components must coexist for organizations to deploy independently
- Compare latency, scalability, modifiability and visibility of interactions

## Deriving REST One Constraint at a Time

### Client–Server Separation
- Start from the null style and separate presentation from data storage
- A shared interface lets browsers and origin servers evolve independently

### Session State and Caching
- **Statelessness** puts context in each request and application progress on the client
- Servers retain resource state while repeated request context adds traffic
- Reusing fresh responses removes round trips while stale reuse can compromise reliability

### Layers and Code on Demand
- Knowing only adjacent layers permits proxies and gateways between endpoints
- Optional **code on demand** extends client behavior at the cost of visibility

## Four Constraints of the Uniform Interface

### Identification and Manipulation
- One forecast `URI` can identify today’s weather even as the forecast changes
- Clients exchange **representations** to retrieve or modify resource state

### Self-Description and Hypermedia
- Methods, metadata and media types describe how to interpret a message
- **Hypermedia** exposes possible application transitions through links and forms

## Testing the Model Against Web Protocols

### HTTP from an Intermediary
- A proxy can infer intent from `HTTP` method semantics
- Caches use freshness and validators to decide when to contact the origin

### When Uniformity Pays
- Common message semantics let unfamiliar participants share infrastructure
- Weigh cross-organization interoperability against efficiency lost by foregoing specialized interfaces
