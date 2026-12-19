---
title: "Pro Go"
subtitle: "The Complete Guide to Programming Reliable and Efficient Software Using Golang"
oneLiner: "Build a web framework from Go types and standard library packages, then put its design to work in a sporting goods store."
prerequisites: "Experience programming in another language and familiarity with functions, objects, and basic web interactions."
readingApproach: "Work through the language and library examples in order. Trace the shopping cart back to the session service and repositories."
sourceDigest: "bcca674ff266fe890121b2cc7ccc753212471f82ae438bd55ec8d910e18b3d33"
---

## Book Abstract

An invitation to a New Year’s Eve party needs a form, a way to validate replies and a list of people who will attend. A sporting goods store needs pages of products, category filters, a cart that remembers selections and an area where administrators can manage orders. Adam Freeman uses these two applications to frame a question that runs through the book. Which jobs can all those pages share?

After the first application, Part I takes the program apart into values, pointers, functions and interfaces. Part II assembles them again through the standard library, moving from strings and streams to templates, network requests and database transactions. Three consecutive chapters on reflection show how a program can inspect unfamiliar struct fields, prepare arguments and call methods whose concrete types become known only at runtime.

Part III builds the platform before opening the shop. Following a cart action through a handler, a session and a repository reveals the repetition the platform removes. It also shows how resolving dependencies automatically can defer errors until runtime. The educational advantage of this homegrown platform is that every layer remains open to inspection.

## Mental Models

- **Work backward from a running page**: Submit an RSVP and identify the contributions of templates, types and handlers.
- **Trace copies**: Diagram structs, slices and pointers after a call to predict which changes the caller sees. Change the capacity of a slice and check whether that prediction survives an append.
- **Test reuse with a second feature**: Compare catalogue and administration pages to identify shared processing steps.

## Core Theses

- **Copies can share data**: Copying a slice copies its descriptor while both slices may still refer to the same array. Updating an existing element through one slice can change what the other reads.
- **Method sets govern assignment**: A pointer receiver can make a pointer satisfy an interface that its value type cannot satisfy.
- **Reflection needs runtime checks**: Verify field settability or argument types before a dynamic assignment or call.
- **State has different lifetimes**: Filters can travel in the URL while cart selections must survive multiple requests. When a shopper switches categories, an item added on the previous page still needs to appear at checkout.

## Chapter Guide

1. **Part I (Chapters 1–15) — Understanding the Go Language**: The RSVP site introduces the tools. Values, collections, functions and composition lead into communicating results through channels and handling errors.
2. **Part II (Chapters 16–31) — Using the Go Standard Library**: Text, time, sorting and streams lead to JSON, files, templates, HTTP and databases. Three chapters on reflection precede coordination, tests, benchmarks and logging.
3. **Part III (Chapters 32–38) — Applying Go**: Build dependency injection, middleware, sessions and authorization. Exercise the platform through SportsStore pagination, cart management, checkout, administration and deployment.
