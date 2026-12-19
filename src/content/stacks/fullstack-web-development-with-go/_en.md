---
title: "Full-Stack Web Development with Go"
subtitle: "Build your web applications quickly using the Go programming language and Vue.js"
oneLiner: "Follow a browser request through Vue, a Go API, and a database, then take the application through an automated release."
prerequisites: "Basic Go and JavaScript programming and familiarity with SQL and HTTP."
readingApproach: "Run a database query and its API first. Connect a Vue page and compare a normal response with an expired session."
sourceDigest: "8e54a0101286bea0ba7cd5da4fbab1a6e8983fb9f79345f5e714bc22dd768c6f"
---

## Book Abstract

A browser displays a single error after a form submission. Did validation intercept the input, did the browser restrict cross-origin access, or did the server reject the request? Nanik Tolaram and Nick Glynn build a web application in stages so that readers can follow one interaction through the page, the network API, and the database.

The work begins with database design and Go code generated from queries. Logging, metrics, and tracing come early, before the server renders pages, authenticates users, and exposes a structured API. In the browser, readers organize Vue components and routes, add form validation, and handle cross-origin requests and expiring sessions. Building views first on the server and then in the browser reveals which parts of application state move to the client.

The last part asks when a new feature actually becomes visible to users. Feature flags, continuous integration, container images, and cloud resource definitions break that question into separate decisions. The chosen frameworks and cloud platform give readers a concrete route through deployment. Adapting it to another project requires checking individual tool versions and the assumptions of the target environment.

## Mental Models

- **Follow a submission**: Check fields and errors across the form, request, handler, and query.
- **Locate rendering**: Compare server templates with browser components to locate data fetching and navigation decisions.
- **Separate release steps**: Verify image creation, service startup, and feature exposure independently.

## Core Theses

- **Queries can constrain code**: Generating typed calls with sqlc can expose schema changes at compile time.
- **Errors are API data**: A consistent error representation lets the frontend choose feedback from the response.
- **Route guards govern navigation**: The browser can redirect users to login. The server must still authenticate protected requests.
- **Exposure can follow deployment**: A flag lets a team deploy an image containing new code before changing who can use it.

## Chapter Guide

1. **Chapter 1 — Building the Database and Model**: Prepare a database in a container and generate CRUD operations with sqlc.
2. **Chapter 2 — Application Logging**: Compare standard logging with golog and forward local messages to a log server.
3. **Chapter 3 — Application Metrics and Tracing**: Integrate Jaeger and Prometheus to inspect traces and aggregate metrics.
4. **Chapter 4 — Serving and Embedding HTML Content**: Route static and dynamic content and embed assets in the executable.
5. **Chapter 5 — Securing the Backend and Middleware**: Integrate authentication, cookies, and sessions into request handling.
6. **Chapter 6 — Moving to API-First**: Organize REST endpoints and define JSON representations for data and errors.
7. **Chapter 7 — Frontend Frameworks**: Compare server rendering with single-page apps and build views with Vue Router.
8. **Chapter 8 — Frontend Libraries**: Try Vuetify and Bulma and add input formatting and form validation.
9. **Chapter 9 — Tailwind, Middleware, and CORS**: Style the page, call Go APIs from Vue, and handle cross-origin restrictions.
10. **Chapter 10 — Session Management**: Combine tokens and navigation guards with redirects and error pages.
11. **Chapter 11 — Feature Flags**: Design flag configuration and integrate switchable behavior into the application.
12. **Chapter 12 — Building Continuous Integration**: Use GitHub Actions to automate container image builds and publication.
13. **Chapter 13 — Dockerizing an Application**: Build images, run containers, and coordinate services with Docker Compose.
14. **Chapter 14 — Cloud Deployment**: Describe AWS resources with Terraform and practice deployment commands.
