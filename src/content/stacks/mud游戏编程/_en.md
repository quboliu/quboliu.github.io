---
title: "MUD Game Programming"
oneLiner: "Two text games grow out of a chat server and show how network connections, persistent world state, and editable rules fit together."
prerequisites: "Ability to read C++ classes, templates, and pointers and to compile a server for testing with several terminals."
readingApproach: "Connect two clients to the chat server. Follow one move through each game and locate the code that parses the command and updates rooms."
sourceDigest: "a172d094d232e03e75a7d56a28734848e4175e7f5977420156a233164cc0ca24"
---

## Book Abstract

Type “north” in a chat room and everyone else might see the word. Type it in a multiplayer dungeon and the command can change who hears you next. The server must locate the player, check for an exit and tell the occupants of two rooms about a departure and an arrival. Ron Penton builds up the machinery that lets people at separate text terminals inhabit one changing world.

The first working destination is a chat server for several simultaneous users, built on libraries for sockets, timing and logging. SimpleMUD adds players, items, shops and enemies. Its game loop can advance combat even when nobody types. BetterMUD revisits the division of labor. The engine locates entities, dispatches actions and schedules work, while scripts define what individual commands and objects do.

To compare the designs, follow a weapon effect from the command to the code that changes a character’s attributes. The comparison makes both the flexibility of scripts and the cost of maintaining a language boundary concrete. Rebuilding the examples today calls for attention to the compiler and Python embedding interfaces used in the book.

## Mental Models

- **Follow one line**: Trace incoming bytes to a complete command and identify the connections that should receive its effects.
- **Map the rooms**: Draw directed exits between rooms to distinguish possible movement from current visibility.
- **Compare implementations**: Locate the data, timing and decision code for one combat rule in both games.

## Core Theses

- **Streams need framing**: One read can contain half a command or several. Each connection needs to retain the unfinished suffix.
- **Characters outlive connections**: Disconnecting releases communication resources while levels and equipment must survive the next login.
- **The world keeps time**: Enemy actions and combat intervals depend on the loop. Waiting on one player stalls everyone else.
- **Engine interfaces constrain scripts**: The entities, actions and timers exposed by the engine determine which rules a script can change.

## Chapter Guide

1. **Chapter 1 — Introduction to Network Programming**: Network layers and transport protocols account for the cost of communication.
2. **Chapter 2 — Winsock/Berkeley Sockets Programming**: Two iterations of a time service illustrate socket calls and multiplexing with select.
3. **Chapter 3 — Multithreading**: Shared data examples motivate the thread library and its mutexes.
4. **Chapter 4 — The Basic Library**: Build reusable facilities for large numbers, time, strings and logging.
5. **Chapter 5 — The Socket Library**: Wrap low-level calls in connections, managers and policies.
6. **Chapter 6 — The Telnet Protocol and a Simple Chat Server**: Combine connection handlers and a Telnet protocol class in SimpleChat.
7. **Chapter 7 — Designing SimpleMUD**: Define how classes, equipment, combat and commands fit together.
8. **Chapter 8 — Items and Players**: Build on the library to implement items, players and login handling.
9. **Chapter 9 — Mapping, Shops and Training Rooms**: Connect rooms and attach trading and training to particular locations.
10. **Chapter 10 — Enemies, Combat and the Game Loop**: Instantiate enemies from templates and advance combat over time.
11. **Chapter 11 — BetterMUD**: Separate the physical structure of the world from its behavioral rules.
12. **Chapter 12 — Entities, Accessors and Databases**: Define base entities and generic databases for storing objects.
13. **Chapter 13 — Entities, Accessors and Databases, Continued**: Implement storage and accessors for concrete entity types.
14. **Chapter 14 — Scripts, Actions, Logic and Commands**: Distinguish player commands from actions that trigger entity behavior.
15. **Chapter 15 — Game Logic**: Connect modules, timed processing and world content to the main program.
16. **Chapter 16 — The Network System**: Adapt Telnet and connection handlers to the new game.
17. **Chapter 17 — The Python Language**: Introduce Python and establish calls in both directions across the C++ boundary.
18. **Chapter 18 — Making the Game**: Implement commands and behavior scripts to assemble a playable set of rules.
