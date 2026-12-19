---
title: "Let's Go"
subtitle: "A Step-by-Step Guide to Creating Fast, Secure and Maintainable Web Applications with Go"
oneLiner: "Follow a Snippetbox form submission through the handlers, database, session store, and HTML templates."
prerequisites: "You can write a small Go package and understand HTML forms and basic SQL."
readingApproach: "Build the site in sequence. Watch a redirect and a refresh in the browser, then reproduce the requests in a test."
sourceDigest: "f78553e22aa09076da67fb8528cea35e1940ec5238cab33992b14852cb5062a0"
---

## Book Abstract

A visitor submits a snippet of text. The browser opens a page showing the saved text and a message confirming that the operation succeeded. Refresh the page and the text remains while the message disappears. Alex Edwards builds a site called Snippetbox to explain how a database record, a session entry and the data for a single request can have such different lifetimes.

The first server returns a fixed string. Once MySQL enters the picture, a handler has to distinguish an invalid identifier from a missing record or a failed query. It passes successful results to an HTML template. Forms add a return trip. A visitor who supplies an invalid title needs the original input back with an explanation beside the field. Login introduces two more questions. Who may submit a snippet, and how does the template know who signed in?

The book stays with server-rendered pages. Tests use substitute models for handlers and a real database for queries. The closing exercises ask readers to build an account page and a change of password flow, putting the division of responsibilities to work on a new feature.

## Mental Models

- **Choose lifetimes**: Ask what should survive a refresh, a redirect and a logout.
- **Trace both directions**: Follow routing and middleware into the handler, then identify when the response leaves it.
- **Sketch the failure page**: Separate what a visitor should see from what an operator needs in the log.

## Core Theses

- **Rendering can fail late**: Rendering into a buffer preserves the option to send a complete error page with the appropriate status.
- **Validation needs context**: Returning submitted values alongside field errors lets visitors correct just the invalid entries.
- **Flash messages cross redirects**: The destination reads and removes the confirmation so a refresh cannot display it twice.
- **Authentication can be shared**: Middleware verifies the session user ID and passes the result through request context to handlers and templates.

## Chapter Guide

1. **Chapter 1 — Introduction**: Preview the sharing workflow and the knowledge needed to build it.
2. **Chapter 2 — Foundations**: Connect routes to handlers, inherited templates and static assets in a new module.
3. **Chapter 3 — Configuration and error handling**: Supply configuration and logging through an application struct and centralize error responses.
4. **Chapter 4 — Database-driven responses**: Open a MySQL pool and implement inserts, single lookups and row iteration in a model.
5. **Chapter 5 — Dynamic HTML templates**: Cache parsed templates, register formatting functions and handle execution failures.
6. **Chapter 6 — Middleware**: Order wrappers for security headers, access logs and panic recovery.
7. **Chapter 7 — Advanced routing**: Dispatch by method and extract snippet IDs from clean paths.
8. **Chapter 8 — Processing forms**: Decode submissions, extract validation helpers and repopulate invalid forms.
9. **Chapter 9 — Stateful HTTP**: Carry a confirmation through a redirect using a session manager.
10. **Chapter 10 — Security improvements**: Run HTTPS locally with a self-signed certificate and set connection timeouts.
11. **Chapter 11 — User authentication**: Implement signup, password hashing, login and logout, then protect writes and forms.
12. **Chapter 12 — Using request context**: Pass verified identity downstream for authorization decisions.
13. **Chapter 13 — Optional Go features**: Embed assets in the binary and generalize repeated operations with type parameters.
14. **Chapter 14 — Testing**: Exercise middleware, forms and database models and inspect coverage.
15. **Chapter 15 — Conclusion**: Review the completed application and the next steps in service development.
16. **Chapter 16 — Further reading and useful links**: Locate style guidance, tutorials and lists of third-party packages.
17. **Chapter 17 — Guided exercises**: Six exercises progress from an About page to changing a password.
