---
title: "UNIX Network Programming, Volume 2"
subtitle: "Interprocess Communications"
oneLiner: "Message boundaries, object lifetime, and access order offer a way to compare UNIX mechanisms for communication between processes."
prerequisites: "Familiarity with C, process creation, file descriptors, and basic thread operations."
readingApproach: "Implement a handoff with a pipe and again with shared memory. Mark where each participant can block before reading the performance appendix."
sourceDigest: "3e26f663257bb076bbabedd35544c8fcbde02feeeee8285a07af33d5b6c45566"
---

## Extended Abstract

Two processes each add one to a shared counter, yet the total may rise by only one. Giving both processes a view of the same memory settles where to find the data. A successful exchange also requires agreement on who can make a change, who must wait, and when the result is ready for someone else to use.

Stevens first asks which objects survive process exit and how a newcomer can find them. Clients and servers then exchange requests through pipes, FIFOs, and message queues. With shared memory, some responsibilities previously handled by kernel queues fall to the application. The earlier treatment of locks, condition variables, and semaphores becomes immediately useful. Remote procedure calls introduce another complication when a request executes but its reply never arrives.

Producer and consumer examples recur throughout. Draw a buffer with just two slots and keep separate counts of empty slots and finished items. Then let two producers compete for the last vacancy. Stepping through the program reveals why reserving capacity and protecting the position of the next write are separate concerns.

## Key Pillars

- **Object lifetime** determines what remains after an unexpected exit. A restarted program may encounter a queue left over from its previous run.
- **Message boundaries** shape the receiving code. A pipe supplies a stream of bytes while a queue lets the receiver remove one complete message at a time.
- **Condition waits** require a fresh check of shared state on waking. Another consumer may take the item before the thread reacquires the mutex.
- **Call semantics** determine whether a retry is safe after a timeout. A server may already have changed the data when the reply disappears.

## Distinctive Value & Scope

Watching similar tasks unfold under POSIX and System V makes differences in naming, permissions, and cleanup easy to see. The performance appendix distinguishes latency for one round trip from throughput during sustained transfers. Facilities such as Solaris doors depend on platform support that readers should check before porting a program.
