---
title: "Understanding the Design of Android Internals"
oneLiner: "Follow a touch through Android applications, system services, and drivers until the screen changes."
prerequisites: "Ability to read Java and C++ and familiarity with processes, threads, and callbacks."
readingApproach: "Read Chapter 6 on Binder, then follow one tap through Chapters 12, 10, 11, and 9."
sourceDigest: "19df5b5733d605ed1d7dc3267c3fee45ecfbdeeaffadf8dc1303268265563b9b"
---

## Extended Abstract

A finger taps a button, the application receives a touch event, and the button changes color. Several processes contribute to what feels like one continuous action. Lin Xuesen takes a familiar interaction apart to identify who reads the device event, selects a window, runs the application callback, and composes the image.

The first step is to locate process boundaries. After introducing the source build environment, the book reviews processes, threads, and memory management. Binder explains how applications request system services. The startup sequence shows where those services come from. Separate chapters cover component state, windows, views, and input before the discussion branches into audio, resource selection, and the virtual machine.

Flow diagrams make it possible to read source excerpts across chapters. For a touch, first determine which window the input system selected. Then examine how the application dispatches the event through its view hierarchy. If the callback has already run and the screen still looks unchanged, follow drawing and composition to account for the remaining delay.

## Key Pillars

- **Remote calls** let a client submit a request through a proxy. For a synchronous call, identify the thread handling it in the service and the point where the caller waits.
- **Component management** connects the lifetime of an application process to the state of its activities. Leaving a screen can leave the process alive.
- **Window management** tracks window positions and stacking order, supplying information for input targeting. The application maintains the hierarchy of controls inside its window.
- **Composition** brings together image buffers submitted by different layers. A display update still separates the end of application drawing from the moment the user sees the result.

## Distinctive Value & Scope

The two volumes help narrow a problem by matching visible behavior to the responsibilities of system services. The second edition describes framework implementations from its publication period. An investigation on a particular device still needs to account for its software release and vendor changes.
