# **Network Programming with Go Language (2nd Ed.)**

## Turning Directory Browsing into a Conversation

### Splitting a Local Call
- The client handles input and display while the server accesses directories
- Paths and errors once held in local variables need corresponding message fields

### Who Remembers the Current Directory?
- A server retaining the current directory can accept a listing without a path
- A client sending the path each time can resume browsing after reconnection
- List again after a **failed change** to verify both peers retain the old directory

### Legal Message Sequences
- A state diagram specifies valid replies and subsequent commands for each request
- Define error replies for unknown commands and incompatible versions

## Agreeing on the Bytes

### Transport and Serialization
- Applications frame `TCP` streams while `UDP` delivers individual datagrams
- `JSON` exchanges named fields as text and `Gob` encodes Go values
- `Protobuf` shares message definitions while the protocol specifies command semantics

### Characters, Pronunciation, and Length
- `len` counts string bytes while `range` decodes successive code points
- A byte slice can split a Chinese character’s `UTF-8` sequence
- Dictionary entries supply both Chinese characters and tone-marked readings to templates

### Two Ways to Read Structured Documents
- Map a predictable `XML` document directly into a struct
- Read tokens incrementally to process a large document as it arrives

## Several Interfaces to One Flashcard Set

### The Browser View
- `HTTP` routes select handlers and template pipelines format pronunciations
- `Gorilla` combines request matching, middleware, and form mapping

### Methods and Resources
- An `RPC` client knows the remote method, arguments, and result shape
- `REST` identifies cards by URL, selects operations by method, and negotiates representations
- **Stateless requests** supply their own context while cards remain persistent resources

### Persistent Channels and Identity
- `WebSocket` lets either peer initiate messages over one connection
- `TLS` uses `X.509` certificates for peer authentication and protects data in transit

## Testing the Protocol

### At the Handler Boundary
- Build flashcard requests and capture response status and body with `httptest`
- Vary representation preferences and check the returned content type

### At Connection and Session Boundaries
- Split one command across writes and check reconstruction at the receiver
- Reconnect and list the directory to test which peer retained state
