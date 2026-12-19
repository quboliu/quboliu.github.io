---
title: "Let's Go"
subtitle: "A Step-by-Step Guide to Creating Fast, Secure and Maintainable Web Applications with Go"
oneLiner: "Follow a Snippetbox form submission through the handlers, database, session store, and HTML templates."
prerequisites: "You can write a small Go package and understand HTML forms and basic SQL."
readingApproach: "Build the site in sequence. Watch a redirect and a refresh in the browser, then reproduce the requests in a test."
sourceDigest: "bacc71edd20aaeca5c8a63c43a1686d099035c34de8091e4cdfc28344ed5253d"
---

## Extended Abstract

Save a piece of text in Snippetbox and the browser takes you to a page with a confirmation above your new snippet. Refresh the page and the snippet remains, while the confirmation disappears. Other visitors should never see that message. Alex Edwards uses this small publishing site to show how much work goes into giving two pieces of information on one page different lifetimes.

The first handler writes a fixed string to the browser. Routing gives the handler an identifier from the URL, a model looks up an unexpired snippet in the database, and a template turns the result into HTML. Accepting submissions introduces a fork. Invalid input needs to survive another rendering of the form. A successful insert should lead the browser to make a separate read request.

Edwards revises both handlers in the same running application. The submission handler puts a message in the current session and builds a redirect URL from the new identifier. On the way back, PopString retrieves the message and removes its key in one operation. Try an ordinary read instead and refresh the page to see exactly what that deletion accomplishes.

## Key Pillars

- **Request routing** uses both method and path. One address can serve an empty form and accept its contents through separate handlers.
- **Dependency management** puts the logger and models on an application struct. Handler methods reach them through the receiver, so tests can substitute a different model.
- **Template buffering** lets execution finish in memory. If rendering fails, the handler can still send an appropriate status code without having delivered half a page.
- **Session middleware** loads state before the application looks up the signed-in user and decides whether to grant access to the creation form.

## Distinctive Value & Scope

The standard library documents the arguments to a redirect. This book connects the code on either side of it and shows how to check the response with a test server. The finished example serves HTML. The sequel takes up a different problem, designing a paginated movie API for independent clients.
