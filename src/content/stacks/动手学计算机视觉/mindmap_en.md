# **Hands-on Computer Vision**

## Finding the Same Window Corner Again

### Localization after Filtering
- Wider Gaussian kernels suppress noise but can erase narrow edges
- Bilateral filtering weighs distance and intensity differences to reduce mixing across edges
- `Canny` thins responses along the gradient direction and links reliable edges

### From Edges to Repeatable Corners
- Shifting along an edge changes little while corners vary in multiple directions
- `Harris` uses local gradient variation to distinguish flat regions, edges, and corners
- `SIFT` finds scale-space extrema and aligns descriptors to dominant orientations

### Repeated Windows and Panoramas
- Locally similar corners can belong to different windows
- `RANSAC` tests a transformation against many matches to reject inconsistent pairs
- Warp the photos into alignment before blending their overlap

## Choosing the Output of a Recognition Task

### From Whole Images to Pixels
- Visual word histograms count patterns and convolutional networks learn feature hierarchies
- Fully convolutional networks upsample features to recover pixel-level labels

### Separating Two Pedestrians
- Detection proposes and filters boxes to locate each pedestrian
- Both share a semantic label but **instance segmentation** predicts separate masks
- Region alignment preserves spatial correspondence between objects and local features

### From Pose to Action
- `DeepPose` refines joint coordinates through cascaded regression
- Three-dimensional `C3D` filters span spatial neighborhoods and adjacent frames

## Recovering a Scene from Pixels

### Checkerboards and Calibration
- Known checkerboard points and their projections constrain intrinsics, pose, and distortion
- Back-projecting a single pixel yields a ray with unknown depth

### Displacement between Frames
- A **motion field** projects physical motion onto the image plane
- **Optical flow** infers motion from brightness patterns, so lighting changes can mislead it

### Stereo Disparity and Triangulation
- Epipolar constraints narrow the search to corresponding scanlines in rectified stereo
- Focal length `f`, baseline `B`, and disparity `d` give depth `Z = fB/d`
- Small disparities make distant depth estimates more sensitive to pixel errors
