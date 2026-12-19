---
title: "Pro Go"
subtitle: "The Complete Guide to Programming Reliable and Efficient Software Using Golang"
oneLiner: "Build a web framework from Go types and standard library packages, then put its design to work in a sporting goods store."
prerequisites: "Experience programming in another language and familiarity with functions, objects, and basic web interactions."
readingApproach: "Work through the language and library examples in order. Trace the shopping cart back to the session service and repositories."
sourceDigest: "860d97bacc53c2808399a5bfb63c7497f98d9fb2b55d1a6375f32e9153357eda"
---

## Extended Abstract

A shopper adds an item to a cart and opens another page. The header still needs to show the correct count. Which data should survive the first request, and how will the next request find it? Adam Freeman takes apart the work a web framework typically handles, starting with methods on a struct and ending with a store responding to its customers.

Three parts build the foundations for that store. The first moves from copying values, pointers, and method sets to interface composition and concurrency. The second uses the standard library to handle streams, templates, HTTP requests, and databases. Three consecutive chapters explore how programs can inspect and manipulate types at runtime. The third part builds a general web platform and puts it to work in SportsStore.

The store starts with a temporary product repository. Once the catalog and shopping interactions take shape, Freeman introduces a database. Comparing the listings before and after the change reveals which calls still work and which objects need new configuration. The platform’s dependency injection machinery now has a specific job to do.

## Key Pillars

- **Method sets** determine whether a value or a pointer satisfies an interface. Check the receivers before passing a concrete object to a function that knows only the interface.
- **Data streams** reduce reading and writing to small sets of methods so the same processing code can accept different sources.
- **Runtime inspection** supplies type and parameter information through reflection. This helps explain how a framework prepares the services a handler needs before invoking it.
- **Session middleware** connects the current visit to existing state. The cart handler and the summary widget can then work with the same contents across requests.

## Distinctive Value & Scope

The continuous path from language rules to application code makes this a useful guide for anyone curious about what happens when a framework supplies services automatically. Freeman builds the platform chapter by chapter for teaching. A project using another framework will have its own lifecycle and configuration conventions to check.
