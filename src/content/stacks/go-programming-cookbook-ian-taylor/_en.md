---
title: "Go Programming Cookbook"
oneLiner: "Short recipes connect Go data processing to network services, from the first database query to a cached read."
prerequisites: "Basic Go functions, HTTP requests, and relational databases."
readingApproach: "Run the query in Chapter 8, add caching, and count database requests across repeated reads of the same record."
sourceDigest: "2c03f81e4d120c4e879784c7b6c7a83694b788751bae9ba275913cd4139408cd"
---

## Book Abstract

A library application called LibraGo has to deliver a catalog record to a reader. The record might live in a file or a database. The reader might open a web page or ask another service to look it up. At each boundary the programmer has to choose a representation for the fields, a way to report failure, and a point at which to release resources. Ian Taylor breaks those decisions into recipes small enough to try in isolation.

The opening chapters set up a workspace and introduce structs, interfaces, and tests. The same data can then travel through a file, an HTTP response, or a message shared by two processes. Sessions and scheduled jobs introduce state that outlives a single request. Later recipes package services in containers, explore transactions and caching, and investigate performance and network protocols. Combining recipes calls for a separate check of their assumptions. Once repeated reads hit the cache, change the underlying record and check which version the next reader sees. That experiment tests a property that neither a successful query nor a fast cache hit can establish alone. A stale result can survive many successful reads.

## Mental Models

- **Follow one record**: Map file fields to struct members and response fields to spot information lost in translation.
- **Change one condition**: Count database calls for the same query with a cold and a warm cache.
- **Compare lifetimes**: Distinguish a result set scoped to one request from a shared pool and a recurring job.

## Core Theses

- **Encoding governs interoperability**: Similar structs still need agreed field names and representations on the wire.
- **Middleware order matters**: An outer logger can record requests that authentication rejects before the handler runs.
- **Transactions define a unit of work**: Related updates must participate in the transaction for rollback to undo them together.
- **A cache adds state**: Cheaper repeat reads come with a decision about when writes invalidate earlier results.

## Chapter Guide

1. **Chapter 1 — Setting up and Exploring Go**: Set up Go on Linux, create a module, and step through loops and calls in a first program.
2. **Chapter 2 — Advanced Go Features and Techniques**: Explore state through pointers and closures, then test reusable operations built with interfaces and generics.
3. **Chapter 3 — File Handling and Data Processing in Go**: Transform records across JSON, XML, and CSV and manage temporary files.
4. **Chapter 4 — Building and Managing Go APIs**: Add middleware and authentication to HTTP handlers, test endpoints, and document API versions.
5. **Chapter 5 — Implementing RPC and gRPC Services in Go**: Build both ends of a Protobuf contract and handle streams, errors, and logging.
6. **Chapter 6 — Web Services and Automation Using Go**: Combine templates and sessions for interactive pages and use scheduled jobs and CLI tools for recurring work.
7. **Chapter 7 — Building Microservices Architecture Using Go**: Explore discovery and monitoring after splitting services, then deploy with Docker and Kubernetes.
8. **Chapter 8 — Strengthening Database Interactions**: Compare SQL, ORM, and MongoDB access and try transactions, migrations, and query caching.
9. **Chapter 9 — Enhancing Performance and Best Practices in Go**: Profile memory costs and examine database connection management and module dependencies.
10. **Chapter 10 — Networking and Protocol Handling**: Write HTTP, FTP, and SSH clients and explore custom protocols and WebSocket communication.
