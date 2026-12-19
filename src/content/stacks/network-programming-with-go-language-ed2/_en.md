---
title: "Network Programming with Go Language"
subtitle: "Essential Skills for Programming, Using and Securing Networks with Open Source Google Golang"
oneLiner: "Turning local directory operations into a conversation between Go programs exposes the design of message formats, session state, and application protocols."
prerequisites: "Ability to read Go functions, structs, and interfaces, plus familiarity with directories and network connections."
readingApproach: "Write out the directory exchanges in Chapter 5, compare them with the state diagrams, then apply the testing ideas in Chapter 17."
sourceDigest: "2eecc36e1500182259f421fffb3ed35f0349b6d8563e91324a2df6352110dca9"
---

## Book Abstract

A user changes directories on a remote machine and asks for a file listing. The second command contains no path. Which directory should the server list? Newmarch and Petty split a local directory browser into two programs. Assumptions once hidden in arguments, variables, and the order of function calls now need an explicit agreement between the peers.

The second edition begins with layered architecture and Go. It considers how sockets carry data, how to encode a structure, and how messages form a conversation. A Chinese flashcard site brings those questions into the browser. Dictionary entries must preserve characters and pronunciation, templates produce pages, and the same cards later become resources that clients can address individually.

Reading the examples side by side reveals what a client needs to know to invoke a remote procedure, operate on a resource, or maintain a two-way conversation. The final chapter returns to testing. Supplying inputs at the HTTP handler boundary and below it lets the reader check how each part of a protocol agreement translates into observable program behavior, from the returned status code to the bytes exchanged.

## Mental Models

- **Split a local call**: Assign input, file access, and display to the two peers and list the information that must cross the network.
- **Assign ownership of state**: Compare a server remembering a directory with a client carrying a path. What information survives reconnection?
- **Change the interface around the data**: Follow a flashcard set from a rendered template to a resource representation and identify the required addresses and operations.

## Core Theses

- **Serialization covers only part of the agreement**: Decoding the same structure leaves command order, reply semantics, and version differences to the protocol.
- **Text length depends on units**: A Chinese character can occupy several UTF-8 bytes. Slicing a string by byte position can split the encoded sequence.
- **Statelessness constrains requests**: Each request supplies the context needed to interpret the operation. The server can still persist resources such as cards.
- **Test boundaries determine visibility**: Calling a handler directly exposes status and body. Connection behavior needs separate checks at a lower level.

## Chapter Guide

1. **Chapter 1 — Architectural Layers**: Move from encapsulation to the distribution of client, server, and middleware duties and locate possible failures.
2. **Chapter 2 — Overview of the Go Language**: Review types, concurrency, packages, modules, and error values used in network programs.
3. **Chapter 3 — Socket-Level Programming**: Compare TCP, UDP, and raw IP interfaces for listening, connected I/O, and packet exchange.
4. **Chapter 4 — Data Serialization**: Compare how ASN.1, JSON, Gob, and Protocol Buffers describe structures and what peers must agree on.
5. **Chapter 5 — Application-Level Protocols**: Design directory browsing commands and replies and address formatting, versioning, and current directory state.
6. **Chapter 6 — Managing Character Sets and Encodings**: Separate characters, code points, and bytes in Go’s handling of UTF-8, UTF-16, and legacy encodings.
7. **Chapter 7 — Security**: Relate integrity and confidentiality requirements to public keys, X.509 certificates, and TLS connections.
8. **Chapter 8 — HTTP**: Configure client requests, proxies, and HTTPS around resource URLs and implement server responses.
9. **Chapter 9 — Templates**: Use variables, functions, pipelines, and conditionals to insert object values into HTML templates.
10. **Chapter 10 — A Complete Web Server**: Combine a Chinese dictionary, tone marks, and flashcard sets into a browser study session.
11. **Chapter 11 — HTML**: Move from rendering pages to tokenizing HTML and compare HTML and XHTML processing.
12. **Chapter 12 — XML**: Compare structure mapping with incremental parsing for XML documents and related markup.
13. **Chapter 13 — Remote Procedure Call**: Expose Go methods to remote clients and examine JSON as an encoding for calls.
14. **Chapter 14 — REST**: Redesign flashcards as resources and build a client and server around links, methods, and content negotiation.
15. **Chapter 15 — WebSockets**: Compare two Go packages for opening and using bidirectional message channels.
16. **Chapter 16 — Gorilla**: Extend standard routing with middleware, request matching, form mapping, and secure cookies.
17. **Chapter 17 — Testing**: Exercise HTTP behavior with httptest and extend checks to network interfaces below HTTP.
