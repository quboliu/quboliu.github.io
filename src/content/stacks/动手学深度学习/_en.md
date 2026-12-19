---
title: "Dive into Deep Learning"
oneLiner: "Use data, models, losses, and validation to explain why architectures change as the tasks move from house prices to images and text."
prerequisites: "Basic Python. Chapter 2 reviews tensor operations, differentiation, and probability."
readingApproach: "Read Chapters 2–4 and save the errors for each fold of the housing experiment. Then trace which input relationships a convolution or attention layer uses."
sourceDigest: "be77aba96be0f4675cc1f658b73f34522c4b1262347dfc7d3953b3db4b4dd8cc"
---

## Extended Abstract

What does a prediction error of ten thousand mean for a home worth a hundred thousand and one worth a million? The housing competition in Chapter 4 measures error on a logarithmic scale. Readers have barely met linear regression and multilayer perceptrons when they have to decide how serious a missed prediction is. That choice can change how models rank.

The authors start with synthetic observations and try to recover known weights in the presence of noise. Switching the output to clothing categories raises the question of how to allocate probability among mutually exclusive choices. Images and sequences bring relationships within the input into architectural decisions. Neighboring pixels have spatial ties, while words far apart in a sentence can constrain each other.

The housing competition puts the steps together. Floor area already admits arithmetic, neighborhood names need encoding, and some entries are missing. Readers take turns holding out subsets of the labeled examples and compare training and validation errors across folds. Only then do they fit the model for submission on all available training examples.

## Key Pillars

- **Loss functions** specify which mistakes carry a penalty. Squared loss measures numerical distance. Cross-entropy rewards probability assigned to the correct class.
- **Capacity control** becomes visible in polynomial regression. Higher powers give the curve flexibility and room to follow noise in the sample.
- **Convolution kernels** reuse weights across locations. A local feature learned in one corner of an image can be detected elsewhere.
- **Attention** combines values according to how closely their keys match a query. Each read can change with the current input.

## Distinctive Value & Scope

Equations, working programs, and validation results sit close enough together to change one assumption at a time. Rotating the holdout in the housing competition tests how a model handles other examples from the same pool. Forecasting prices in another city or next year calls for a geographical or chronological split.
