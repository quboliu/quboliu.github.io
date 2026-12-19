# **Let's Go Further**

## Greenlight’s API Contract

### Message Boundaries
- Bound request bodies with `MaxBytesReader` and reject unknown fields during decoding
- Check for end of input after decoding one `JSON` value
- Separate syntax errors from invalid runtimes or release years

### Predictable Responses
- Wrap a movie and a collection in distinct named envelopes
- Custom marshaling renders a running time as text with a minutes suffix
- A shared error structure lets clients display validation results by field

### Search and Pagination
- Combine `PostgreSQL` full-text title search with array filters on genres
- Allow only known sort keys and break ties with the unique ID
- **Stable pagination** needs a total order, though edits can still shift boundaries

## Two Editors, One Movie

### Interpreting Partial Updates
- Pointer fields distinguish omission from explicit zero in a `PATCH`
- Apply supplied fields to the stored movie before validating the full record

### Optimistic Concurrency Control
- Two handlers read version `v` and edit the title and runtime independently
- Match ID and old version in one `UPDATE` that also increments the version
- **Zero rows updated** can signal a possible conflict and prompt a `409` response

### Database Resource Limits
- Pool size and idle limits bound database connection use
- Use `context.WithTimeout` to impose a deadline on slow queries

## Access and Request Budgets

### From Registration to Authorization
- Expiring activation tokens link email confirmation to an account
- Authentication tokens identify callers while permissions separate movie reads from writes

### Browser and Traffic Policies
- `CORS` preflights check origins, methods, and requested headers
- A **token bucket** absorbs bursts and separate buckets isolate clients by address

## Releases and Process Lifetime

### Observable Releases
- Automate checks and embed the release version with `Make`
- Pair forward and reverse migrations and route public traffic through `Caddy`
- Publish runtime metrics and response counts by status through `expvar`

### Work Beyond the Response
- Send welcome mail asynchronously so registration can return promptly
- `Shutdown` closes listeners and gives active requests time to finish
- A separate `WaitGroup` tracks mail jobs until delivery attempts finish
