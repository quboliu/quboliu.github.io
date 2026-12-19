---
title: "Full-Stack Web Development with Go"
subtitle: "Build your web applications quickly using the Go programming language and Vue.js"
oneLiner: "Follow a browser request through Vue, a Go API, and a database, then take the application through an automated release."
prerequisites: "Basic Go and JavaScript programming and familiarity with SQL and HTTP."
readingApproach: "Run a database query and its API first. Connect a Vue page and compare a normal response with an expired session."
sourceDigest: "50638beb17f68578b89cc617d07c8d5e3a6ec8c1c33c6530fc78b62192e86535"
---

## Extended Abstract

When a user opens a page that requires a login, the browser first decides whether to enter the route. When the subsequent request reaches the server, the backend decides whether to release the data. The checks look repetitive, yet removing either can change what the user sees or what the API allows. Such divisions of responsibility run throughout the book.

Tolaram and Glynn start with database tables and queries, generating code that Go can call. They introduce logs, metrics, and tracing while the request path is still short. Server templates deliver pages before separate endpoints expose structured data. Once a single-page application takes over rendering and navigation, cross-origin requests, session state, and error pages all have a concrete setting.

Follow one request to check the agreements between layers. Change a field in a query result, regenerate the types, and see whether the component can still read the serialized name. The closing chapters take changes through continuous integration, package applications in containers, explore cloud deployment, and use feature flags to control when users see new behavior.

## Key Pillars

- **Query generation** The schema and query together determine method parameters and result types. Regeneration after a schema change lets the compiler identify some affected calls.
- **Tracing** Logs capture individual events, metrics show aggregate changes, and traces connect the time spent in successive parts of a request.
- **Navigation guards** The frontend can direct users to sign in before entering a page. The server must still check permission for each data access.
- **Feature flags** A team can deploy new logic and enable it later. The old path also needs testing while the flag is off.

## Distinctive Value & Scope

The book is particularly useful wherever two layers meet. Its coverage of component libraries and cloud tools is selective. Check configuration and commands against the versions in your environment when repeating the exercises.
