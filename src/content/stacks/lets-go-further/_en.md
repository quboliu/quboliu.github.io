---
title: "Let's Go Further"
subtitle: "Advanced Patterns for Building, Managing and Deploying RESTful JSON APIs and Web Applications in Go"
oneLiner: "Greenlight, a movie catalog API, makes concurrent edits, permissions, and operational constraints visible in HTTP responses."
prerequisites: "Familiarity with Go HTTP handlers, middleware, interfaces, and relational databases."
readingApproach: "Exercise the movie endpoints from the command line, then run overlapping updates and record the versions and response codes."
sourceDigest: "b88a4fe3a9d5bfd625a696c73a42b7e7ea7635be5a994c83df70b4ca1abf3bee"
---

## Book Abstract

Two editors read the same movie record. One corrects the title and the other changes the running time. Both requests can pass validation while the second write still erases the first correction. In Greenlight, a JSON API for a movie catalogue, Alex Edwards separates two questions. Which fields did the client supply? Does the database still hold the version that the handler read before applying those changes?

A health check grows into a set of conventions clients can rely on. The server limits request bodies, rejects unknown fields and returns errors in a predictable form. Migrations keep the PostgreSQL schema in step with the application. Listing movies brings together full-text search, ordering and pagination. Registration introduces work that outlives the HTTP request. A welcome email may still be on its way when the process receives a shutdown signal.

Permissions, browser access across origins and runtime metrics all come together in the same service. The book closes with a versioned binary running behind a reverse proxy on a virtual machine. Following that release makes it possible to identify which steps, from schema changes to restarting the process, need their own place in the deployment procedure.

## Mental Models

- **Read intent from JSON**: Compare omitted fields, explicit zeroes and invalid values after decoding.
- **Interleave writes**: Insert a competing commit between a read and an update and inspect the predicate that detects it.
- **Inventory outstanding work**: Count active connections, queries and background mail jobs when shutdown begins.

## Core Theses

- **Omission carries information**: Pointer fields distinguish an absent ordinary value from an explicit zero in a partial update.
- **Version checks belong in the write**: Matching the old version in the update makes a zero row count a signal of possible contention.
- **Pages need a total order**: A unique ID breaks sorting ties and stabilizes page boundaries on an unchanged dataset.
- **Background jobs need their own wait**: Mail delivery can outlive the response, so the process must track it separately during shutdown.

## Chapter Guide

1. **Chapter 1 — Introduction**: Map movie endpoints to the operations they support.
2. **Chapter 2 — Getting Started**: Build the project skeleton and register routes on a working HTTP server.
3. **Chapter 3 — Sending JSON Responses**: Customize struct encoding, response envelopes and error messages.
4. **Chapter 4 — Parsing JSON Requests**: Limit bodies and distinguish decoding failures from validation errors.
5. **Chapter 5 — Database Setup and Configuration**: Connect to PostgreSQL and tune pool capacity and idle time.
6. **Chapter 6 — SQL Migrations**: Pair schema changes with migrations that reverse them.
7. **Chapter 7 — CRUD Operations**: Wire movie model operations into HTTP handlers.
8. **Chapter 8 — Advanced CRUD Operations**: Combine partial updates and optimistic concurrency checks with query deadlines.
9. **Chapter 9 — Filtering, Sorting, and Pagination**: Turn query parameters into search and ordering criteria and return page metadata.
10. **Chapter 10 — Rate Limiting**: Compare a shared allowance with separate limits per IP address.
11. **Chapter 11 — Graceful Shutdown**: Catch termination signals and allow active requests to finish.
12. **Chapter 12 — User Model Setup and Registration**: Create a users table, validate registrations and store password hashes.
13. **Chapter 13 — Sending Emails**: Render welcome messages and account for asynchronous delivery during shutdown.
14. **Chapter 14 — User Activation**: Issue expiring tokens to confirm accounts by email.
15. **Chapter 15 — Authentication**: Issue authentication tokens and identify callers on later requests.
16. **Chapter 16 — Permission-based Authorization**: Gate movie operations on activation and assigned permissions.
17. **Chapter 17 — Cross Origin Requests**: Compare simple and preflighted cross-origin requests in a browser.
18. **Chapter 18 — Metrics**: Publish runtime metrics with expvar and count responses by status.
19. **Chapter 19 — Building, Versioning and Quality Control**: Automate checks, dependency handling and build versioning with Make.
20. **Chapter 20 — Deployment and Hosting**: Run migrations on a cloud host and configure a background service behind Caddy.
21. **Chapter 21 — Appendices**: Explore password resets, token alternatives, JSON subtleties and request deadlines.
22. **Chapter 22 — Feedback**: Explain how readers can report problems encountered while working through the book.
