---
title: "Hands-on Computer Vision"
oneLiner: "Follow checkerboard corners through calibration and stereo matching to see what pixels can reveal about objects and scene geometry."
prerequisites: "Python arrays, matrix multiplication, and elementary calculus. Familiarity with convolutional networks helps with the recognition chapters."
readingApproach: "Look at the checkerboard and stereo illustrations first. After corner detection, jump to Chapters 16 and 18, then return to instance segmentation."
sourceDigest: "9b2e1b6db7905e29bbb223846b108c7a113f00aa7957e8fc6aadf7826f528a2c"
---

## Extended Abstract

Photograph a checkerboard from several angles and its squares become quadrilaterals of different sizes. Identify the physical intersection behind each image point and the distortions become evidence for estimating camera parameters. The calibration photographs in the opening plates pose a question that recurs throughout the book. How can a change in brightness yield a point that can be recognized and measured repeatedly?

The first part examines relationships among pixels. Filtering suppresses noise, edge and corner detectors locate pronounced changes, and local features give two photographs candidates for matching. Recognition changes the desired output from a description of a neighborhood to a class, a box, an outline, or a set of human joints. Each change calls for different annotations.

Scene reconstruction brings correspondence back to geometry. In the parallel stereo chapter, mark the same point in the left and right views and measure the horizontal displacement. Hold the focal length and camera separation constant and move the object farther away. Disparity shrinks, so a one-pixel matching error has a larger effect on estimated distance.

## Key Pillars

- **Corner detection** looks for windows that change significantly when shifted in several directions. A straight edge leaves the location along its length ambiguous.
- **Instance segmentation** predicts separate masks for objects of the same class. Two people standing together need separate pixel assignments.
- **Optical flow** uses approximate brightness constancy over short intervals to combine motion constraints from multiple pixels in a local window.
- **Triangulation** estimates spatial coordinates from matched image points using the projections and relative positions of two cameras.

## Distinctive Value & Scope

The chapter notebooks expose the outputs of geometric algorithms and deep networks alike. Recognizing an object can help select what to measure. Recovering reliable distances from its outline still requires camera parameters and correspondences. Occlusion and repeated textures are good reasons to inspect those matches closely.
