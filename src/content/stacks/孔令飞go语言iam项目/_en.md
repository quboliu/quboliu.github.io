---
title: "Go Project Development in Practice"
oneLiner: "Follow IAM from team conventions to a running authorization service as a policy is stored, consulted, and recorded in use."
prerequisites: "You can read Go server code and understand the roles of HTTP, relational databases, and caches."
readingApproach: "Read the overview, then trace policy changes and authorization records through lessons 28 to 32. Revisit earlier lessons for shared components."
sourceDigest: "18de2e3c8bc172b6d5e2299e9101d777fb20e5ad2577227fd27bdf866c6ea5f0"
---

## Extended Abstract

An administrator changes a policy just before a business service asks for an authorization decision. Who saves the change, which version informs the decision, and who keeps the record? In this Geek Time course, Kong Lingfei follows a policy across the processes of an identity and access management system called IAM to show how an application divides those responsibilities.

Readers deploy the project before examining the agreements that help a team work on it. Directory layout, commit messages, and checks run through build scripts all have concrete examples in the same project. When the lessons turn to service implementations, components previously studied in isolation appear together along a request path, including error codes, logging, and configuration.

The lessons on managing policies and enforcing them reward a side-by-side reading. The management service accepts changes. The authorization service holds keys and policies in memory and synchronizes them in response to change notifications. Connecting the two implementations reveals a cache refresh between a successful management response and the point when a decision can reflect the new policy.

## Key Pillars

- **Team conventions** become repeatable when checks and documentation generation are build tasks that every contributor can run before committing.
- **Control flow** takes management request parameters through business logic to a data access layer that writes changes to the database.
- **Authorization decisions** use the subject, resource, and action to evaluate candidate policies through a library. Establishing identity and granting permission are separate steps.
- **Asynchronous recording** buffers decisions and sends them to Redis. A separate process, iam-pump, reads and persists the records so callers can return before the entire sequence completes.

## Distinctive Value & Scope

The course connects development practices with runtime behavior, making it useful practice for reading an unfamiliar project with several components. The lessons document IAM in 2021. Reproducing the examples requires checking dependencies and configuration from that period and distinguishing the implementation described in the course from a current checkout.
