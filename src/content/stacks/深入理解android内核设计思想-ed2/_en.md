---
title: "Understanding the Design of Android Internals"
oneLiner: "Follow a touch through Android applications, system services, and drivers until the screen changes."
prerequisites: "Ability to read Java and C++ and familiarity with processes, threads, and callbacks."
readingApproach: "Read Chapter 6 on Binder, then follow one tap through Chapters 12, 10, 11, and 9."
sourceDigest: "dbd84bba7afa6324033403bbe41d895d7284ce30761c1b98748a5fd48d81b2dd"
---

## Book Abstract

A finger lands on a button, the application receives a touch event, and the button changes color. What feels like a single action involves several decisions. The input system identifies a window, the application dispatches the event to a view, and the display system composites the updated content with other visible layers before the user can see it.

The second edition starts with obtaining and building the source tree. Processes, threads, and memory lead into Binder. Following system startup reveals how the services responsible for components, windows, and display become available. Revisiting the tap now lets a reader distinguish work performed on the application’s main thread from requests crossing process boundaries and image data passed through graphics buffers.

The application chapters extend this inquiry to resource selection, home screen widgets, and the runtime. The closing chapters provide tools for building and debugging the system. Build files and service implementations belong to particular platform releases. When tracing the same behavior in another release, identify the recipient of each event and the order in which participants exchange buffers before matching individual method names.

## Mental Models

- **Map process boundaries**: Label callers and service processes to locate synchronous waits.
- **Trace input and output separately**: Find the view handling a touch, then follow rendering to the layer being composited.
- **Read the package backward**: Separate code, resources, and the manifest and identify the tool producing each.

## Core Theses

- **Remote work can block input**: A synchronous Binder call on the main thread can delay later events until the service replies.
- **Touch targeting has two stages**: After the system chooses a window, the application resolves the event within its view tree.
- **Submission precedes presentation**: After buffer submission the compositor still has to assemble layers for display.
- **Resource IDs can stay stable**: One identifier can resolve to different assets as locale and display configuration change.

## Chapter Guide

1. **Chapter 1 — Introduction to Android**: Locate the application framework and native services in the evolving platform.
2. **Chapter 2 — Downloading and Building Android**: Prepare the source tree, choose a target, and inspect build outputs.
3. **Chapter 3 — The Android Build System**: Follow Makefile dependencies from modules to system images.
4. **Chapter 4 — Operating System Fundamentals**: Connect hardware and memory access to operating system support for execution.
5. **Chapter 5 — Processes, Threads, and Memory Optimization**: Separate process memory from thread state and examine application memory use.
6. **Chapter 6 — Interprocess Communication with Binder**: Trace a transaction through a proxy, the driver, and a service.
7. **Chapter 7 — Android Startup**: Follow init into Zygote and system service startup.
8. **Chapter 8 — Managing Component State with ActivityManagerService**: Follow the state records and lifecycle decisions behind an Activity launch.
9. **Chapter 9 — The GUI System and SurfaceFlinger**: Trace buffer submission and consumption through layer composition.
10. **Chapter 10 — Window Management with WMS**: Examine how the service coordinates window addition, layout, and stacking.
11. **Chapter 11 — The View Hierarchy**: Separate measurement, layout, and drawing passes over a view tree.
12. **Chapter 12 — InputManagerService and Input Events**: Follow device input through target selection and event dispatch.
13. **Chapter 13 — The Audio System**: Trace playback requests through audio services, mixing, and output.
14. **Chapter 14 — Intent Matching Rules**: Test action, category, and data against filters for implicit intents.
15. **Chapter 15 — Adapting APK Resources**: Examine how resource qualifiers resolve across device configurations.
16. **Chapter 16 — Character Encodings in Android**: Locate garbled text by following string encoding and decoding.
17. **Chapter 17 — Android and OpenGL ES**: Relate graphics contexts and surfaces to rendering operations.
18. **Chapter 18 — The System UI**: Use the status bar to examine the organization of shared interface elements.
19. **Chapter 19 — The Widget Mechanism**: Follow updates from a widget provider to its home screen host.
20. **Chapter 20 — Building and Packaging Applications**: Trace code and resource processing into the finished APK.
21. **Chapter 21 — The Android Virtual Machine**: Move from Java VM concepts to execution in Dalvik and ART.
22. **Chapter 22 — Android Security Mechanisms**: Examine how application identity, isolation, and permissions govern access.
23. **Chapter 23 — IDEs and Gradle**: Examine how Android Studio uses Gradle to organize build tasks.
24. **Chapter 24 — Software Version Management**: Explore revision tracking and coordination across a large source tree.
25. **Chapter 25 — System Debugging Tools**: Use the emulator and ADB to inspect device behavior and diagnose problems.
