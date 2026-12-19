# **MUD Game Programming**

## From Socket to Command

### Connection Management and Multiplexing
- Wrap `Winsock` and `Berkeley Sockets` behind common connection operations
- `select` waits on multiple connections so one silent player cannot stall everyone

### Framing Lines in a Byte Stream
- One `TCP` read can contain half a line or several commands
- **Each connection** retains its unfinished suffix and dispatches only complete lines
- Separate `Telnet` processing from chat broadcasts so game commands can replace chat

## Who Sees a Move North?

### From Chat to a Room Graph
- `SimpleChat` relays text while `SimpleMUD` interprets a command as an action
- Rooms are nodes and directed exits need not offer a reverse path

### State Changes During a Move
- Look up the north exit and leave the player in place if absent
- Update the character location and both room membership lists
- The **old room** sees a departure and the new room sees an arrival

### Location Determines Available Actions
- Shops enable trading and training rooms let characters develop
- Equipment changes combat attributes and classes constrain available abilities

## A World Clock Independent of Input

### Keeping Combat Moving
- Instantiate enemies from templates and keep combat state per opponent
- The **game loop** checks attack intervals even when nobody enters commands

### Connection and Character Lifetimes
- Disconnecting releases the socket while character levels and equipment persist
- A new login binds a fresh connection to the existing character

## The Rules of BetterMUD

### Entities, Actions, and Scripts
- Generic databases hold entities and accessors resolve their identifiers
- Commands express player intent and actions dispatch events to responding entities
- The engine schedules timers and scripts define what happens at expiry

### Adding a Weapon Effect
- Trace the combat code that changes character attributes in `SimpleMUD`
- In `BetterMUD`, check whether the script can access its target and timers
- Scripted rules depend on maintaining calls between `C++` and `Python` in both directions
