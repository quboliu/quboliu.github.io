# **Let's Go (2nd Ed.)**

## A Request Through Snippetbox

### Routing and Dependencies
- `ServeMux` matches the request method and path to a handler
- Parse the snippet ID from `PathValue` before calling the model
- An application struct supplies a logger and models to handlers

### Middleware Order
- Outer wrappers receive requests first and regain control last
- Set security headers before writing the response body
- An outer recovery handler logs the stack after a downstream `panic`

### From Query to Page
- `sql.DB` pools connections while models encapsulate parameterized queries
- Invalid IDs and missing snippets can both yield `404`
- Log query failures and show visitors a generic `500` page

## Forms and Page Rendering

### Preserving Invalid Submissions
- Decode and validate the title, content, and expiry option
- Return **field errors** alongside the original values for selective correction

### Rendering Before Committing
- Cache parsed layouts, partials, and page templates at startup
- `html/template` escapes user text according to its output context
- **Buffered rendering** leaves room to send a complete error page on failure

### Two Requests Around a Save
- The `POST` handler builds a detail URL from the new row ID
- A `303` redirects the browser to fetch the detail page with `GET`
- Reading the **flash message** consumes it, so refreshing shows only the snippet

## Identity and State Lifetimes

### From Account to Session
- Store a `bcrypt` password hash when creating the account
- Renew the session token at login and remove identity on logout

### Identity Within One Request
- Middleware verifies the session user ID and records authentication in the request context
- Write routes restrict access and templates adjust navigation using the same result

### Protecting Forms and Connections
- Check `CSRF` tokens on forms that change application state
- Exercise secure sessions over local `HTTPS` and set read and write timeouts

## Testing at Each Boundary

### Handler Behavior
- Substitute models simulate successful lookups, missing records, and query failures
- Inspect status codes, headers, and repopulated forms with `httptest`

### Cross-Request and Database Tests
- Keep the session across a redirect and refresh to verify one-time confirmation
- Use real `MySQL` queries to check expiry filters and multirow reads
