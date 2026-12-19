---
title: "Let's Go Further"
subtitle: "Advanced Patterns for Building, Managing and Deploying RESTful JSON APIs and Web Applications in Go"
oneLiner: "Greenlight, a movie catalog API, makes concurrent edits, permissions, and operational constraints visible in HTTP responses."
prerequisites: "Familiarity with Go HTTP handlers, middleware, interfaces, and relational databases."
readingApproach: "Exercise the movie endpoints from the command line, then run overlapping updates and record the versions and response codes."
sourceDigest: "6781c54f08326a4643d81b8a070d60d2ba13dd2af74d65559ac9d4adc7887c61"
---

## Extended Abstract

Two editors change a movie at almost the same time. One corrects the title and the other fixes the running time. If both handlers load the entire record, change one field, and write the whole row back, the last writer can erase the first correction. Greenlight illustrates how a server can lose an update even when each client submits only the field it changed.

Alex Edwards establishes resource URLs, response envelopes, and a common error format before limiting request sizes and validating fields. PostgreSQL brings relationships between requests into play. A list needs a predictable order. An update needs a way to detect conflicts. Account activation, authentication, and permissions determine who can read and change those records.

A single update statement checks both the identifier and the version previously read by the handler. It increments the version as it writes. If another request commits first, the old predicate matches no row. Following the resulting error from the model to the response helper reveals how the client learns that it needs to retry.

## Key Pillars

- **Partial updates** use pointer fields to distinguish omission from an explicit zero. Missing fields retain their previous values while supplied values undergo validation.
- **Pagination** adds a unique identifier after a potentially ambiguous sort key, giving movies with identical titles a predictable relative order.
- **Permission checks** identify the user behind a token, verify activation, and check access to the operation. Read and write access can be granted separately.
- **Graceful shutdown** gives active requests time to finish after a termination signal. Waiting for background work also keeps the process alive while mail is going out.

## Distinctive Value & Scope

Readers can follow a command-line request to the database, deploy the same service, and inspect its metrics. The sequel assumes familiarity with the handler structure developed in the first book. Its version check covers the interval between the server’s read and write. Long offline edits would require a version agreement with the client as well.
