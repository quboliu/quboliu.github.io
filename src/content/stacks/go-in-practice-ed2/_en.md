---
title: "Go in Practice"
oneLiner: "A progression from command-line tools to cloud services shows when a convenient library call needs finer control."
prerequisites: "Basic Go syntax and the ability to read HTTP requests and responses."
readingApproach: "Compare temporary disk use during concurrent uploads with the two approaches in Chapter 10. Then study client failures in Chapter 11."
sourceDigest: "bdf9e946fd8d8f9fe5754db0cf074bfcec500dce86504e7d00821b324c6b1ba9"
---

## Extended Abstract

An upload endpoint forwards files to a storage service. Its own machine should have little to do beyond relaying bytes. Yet a few simultaneous large uploads almost fill its temporary disk. The explanation lies in the convenience of the form parser. To make files readily available to the handler later, it can put file data beyond its memory allowance on disk.

The second edition begins with a command-line application and uses structs, interfaces, and generics to organize data and behavior. Error handling, concurrency, and testing follow. In the networking chapters a single program can play both the server receiving a form and the client calling an external service. The closing chapters extend the discussion to cloud environments, reflection, and code generation.

A technique often begins where an otherwise useful approach reaches a limit. The upload examples cover repeated fields, multiple files, and file types before moving to incremental reads. Processing successive parts of the request body lets the handler forward data as it arrives. It also raises a useful follow-up question. If storage fails halfway through, which layer knows how much has already arrived?

## Key Pillars

- **Interfaces** Expressing the behavior a caller needs as a set of methods lets files and network connections participate in the same processing routine.
- **Incremental storage** Reading one part at a time reduces local staging requirements. The handler assumes responsibility for progress and errors along the way.
- **Version negotiation** Putting a version in a URL or a media type changes how clients express a choice and how servers dispatch requests.
- **Struct tags** Annotations beside fields encode conventions. Reflection lets one routine interpret those conventions across many different struct types.

## Distinctive Value & Scope

Bring a working program and check its assumptions as files grow, calls cross process boundaries, or APIs evolve. Individual techniques can guide local changes. Capacity planning for a complete service still requires load tests of your own.
