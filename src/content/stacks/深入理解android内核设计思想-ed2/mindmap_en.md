# **Understanding the Design of Android Internals (2nd Ed.)**

## How Applications Start

### Boot and Process Boundaries
- `init` launches `Zygote`, which forks the system server
- App processes inherit preloaded state and threads share each process’s address space

### Component Selection and Dispatch
- Implicit `Intent` resolution matches actions, categories, and data against filters
- `AMS` tracks component state and the app’s main thread runs lifecycle callbacks

### Cross-Process Calls
- A `Binder` proxy packages arguments and the driver dispatches to a service thread
- A **synchronous call** on the main thread queues later touches behind the reply
- Services check caller identity and permissions before granting access

## Who Receives a Touch

### From Device to Window
- `InputReader` translates device reports into input events
- `WMS` manages stacking and layout to supply window bounds for hit testing
- `InputDispatcher` sends the event through the target window’s input channel

### From Window to Button
- The **view tree** uses coordinates and interception rules to route events to children
- The button handles the press and marks the affected area for redraw

## When a Frame Becomes Visible

### View Traversal and Rendering
- `measure` determines size, `layout` sets positions, and `draw` renders content
- `OpenGL ES` rendering binds a context to a drawing surface

### Buffer Handoff
- The app queues its finished buffer in a `BufferQueue`
- `SurfaceFlinger` acquires ready layers and schedules composition and presentation
- **Buffer submission** signals a finished frame that still awaits composition for display

### System UI and Media Output
- `SystemUI` supplies a status bar layered over application content
- A widget provider sends updates for the home screen host to display
- The audio service mixes playback streams before sending them to the output device

## From Build Outputs to Device Behavior

### System Images and App Packages
- Follow `Makefile` module dependencies into the system image
- `Gradle` coordinates code, resource, and manifest processing for packaging

### Device Configuration and Runtime
- One resource ID resolves to different assets by locale and display qualifiers
- Compare how `Dalvik` and `ART` execute the same bytecode
- Use `ADB` logs to check the expected order of service calls
