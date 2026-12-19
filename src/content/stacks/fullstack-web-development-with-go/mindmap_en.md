# **Full-Stack Web Development with Go**

## From Queries to API Contracts

### Data Models and Types
- Exercise database operations against sample rows in a container
- `sqlc` derives typed arguments and result structures from queries
- Regenerate after schema changes so the compiler checks affected callers

### Requests and Errors
- Trace each field through the form, `JSON`, handler, and query
- A consistent **error response** lets the page choose the right feedback

## Where the Page Takes Shape

### Server Templates
- Go routes distinguish static assets from dynamic pages
- Ship templates and assets inside the executable with `embed`

### Browser Components
- A **single-page app** moves navigation and some state into the browser
- `Vue Router` selects components by URL, and components fetch API data

### Form Submission
- Formatting and validation flag input mistakes before submission
- Check network activity to distinguish local validation from server rejection

## Cross-Origin Requests and Login State

### Browser Access Rules
- Scheme, host, and port together identify an origin
- `CORS` headers tell the browser whether scripts may read a cross-origin response

### Session Expiry
- **Middleware** reads the `Cookie` and authenticates protected requests
- A **navigation guard** redirects signed-out users to login
- Handle API errors when a token expires on an already open page

## Runtime Evidence and Rollout

### From Trends to Individual Calls
- `Prometheus` aggregates request metrics and `Jaeger` follows an individual trace
- Centralize logs to find handler errors for a given request

### Builds and Runtime Environments
- `GitHub Actions` builds and publishes container images automatically
- `Docker Compose` coordinates the application and database containers
- Describe the required `AWS` infrastructure in `Terraform`

### Deployment and Exposure
- Verify the new image starts and reaches its dependencies
- **Feature flags** independently control who sees the new behavior
