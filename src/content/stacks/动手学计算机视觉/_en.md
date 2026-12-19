---
title: "Hands-on Computer Vision"
oneLiner: "Follow checkerboard corners through calibration and stereo matching to see what pixels can reveal about objects and scene geometry."
prerequisites: "Python arrays, matrix multiplication, and elementary calculus. Familiarity with convolutional networks helps with the recognition chapters."
readingApproach: "Look at the checkerboard and stereo illustrations first. After corner detection, jump to Chapters 16 and 18, then return to instance segmentation."
sourceDigest: "57c3d3743eb82882d9b191533a6d49d76ca47b44c7a1aba7c427eaa37aed9ab6"
---

## Book Abstract

Two street photographs overlap. To assemble a panorama, a program must find corresponding window corners, reject plausible matches on the wrong windows and estimate a transformation that brings one view into the other. Asking how far away the windows are gives those same matches another role. Now they must be interpreted through the geometry of the cameras that produced the images.

The book develops image processing, visual recognition and scene reconstruction in turn. Convolution leads to filters, edges and local features. Experiments ask which points a detector can find again after changes in lighting, rotation or scale. Recognition moves from assigning a class to a complete picture to labeling pixels, locating individual objects and predicting joint coordinates. Video adds time to the evidence available for recognizing an action.

The final part begins with calibration. Changes between frames give clues to motion, and differences between viewpoints provide evidence of depth. Intermediate results matter particularly here. Plotting matches, flow vectors and disparities separately helps distinguish a bad correspondence from an error in camera parameters when the reconstructed scene looks distorted or objects appear at the wrong depth.

## Mental Models

- **Test repeatability**: Change scale and orientation and check whether the detector selects the same physical location.
- **Sketch the output**: Annotate two people with classes, masks and joints to identify the supervision each task needs.
- **Reverse the projection**: Trace a pixel to a ray and identify the second view needed to estimate depth.

## Core Theses

- **Smoothing removes detail**: Wider filters suppress noise but can erase narrow edges needed for localization.
- **Local matches need geometric support**: Repeated textures create false matches that a transformation supported by many correspondences can reject.
- **Classes leave identity unresolved**: Adjacent pedestrians share a semantic label and need separate instance masks.
- **Distant depth is sensitive**: Inverse dependence on disparity amplifies the same disparity error at greater distances.

## Chapter Guide

1. **Chapter 1 — A First Look at Computer Vision**: Variation in image formation makes scene interpretation ambiguous.
2. **Chapter 2 — Convolution**: Impulses and square waves illustrate the move from signals to images.
3. **Chapter 3 — Image Filtering**: Gaussian, bilateral and median filters handle noise and edges differently.
4. **Chapter 4 — Template Matching**: Sliding comparisons produce a response map for locating multiple targets.
5. **Chapter 5 — Edge Detection**: Gradient responses lead to connected edges through Canny processing.
6. **Chapter 6 — Corner Detection**: Intensity changes under window shifts motivate the Harris response.
7. **Chapter 7 — SIFT Feature Detection**: Scale extrema and dominant orientations support local descriptors.
8. **Chapter 8 — Image Stitching**: RANSAC rejects outliers before warping and blending overlapping regions.
9. **Chapter 9 — Image Segmentation**: Clustering and graph cuts provide different criteria for dividing regions.
10. **Chapter 10 — Image Classification**: Visual word histograms and convolutional networks aggregate local evidence differently.
11. **Chapter 11 — Semantic Segmentation**: Upsampling restores pixel predictions in a fully convolutional network.
12. **Chapter 12 — Object Detection**: The evolution of region detectors explains proposal generation and filtering.
13. **Chapter 13 — Instance Segmentation**: Region alignment supports a distinct mask for each detected object.
14. **Chapter 14 — Human Pose Estimation**: Cascaded regression refines joint locations in DeepPose.
15. **Chapter 15 — Action Recognition**: C3D extracts patterns across space and time with three dimensional filters.
16. **Chapter 16 — Camera Calibration**: Coordinate transforms and lens distortion inform intrinsic and extrinsic estimation.
17. **Chapter 17 — Motion Fields and Optical Flow**: Projected motion and displacement inferred from brightness obey different assumptions.
18. **Chapter 18 — Parallel Stereo Vision**: Matches along corresponding scanlines yield disparity and depth.
19. **Chapter 19 — 3D Reconstruction**: Epipolar constraints guide correspondence before triangulation recovers spatial positions.
