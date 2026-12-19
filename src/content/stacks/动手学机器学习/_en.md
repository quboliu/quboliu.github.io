---
title: "Hands-on Machine Learning"
oneLiner: "Draw a boundary between two clouds of points and investigate how model assumptions, implementation choices, and generalization interact."
prerequisites: "Python functions and arrays, matrix multiplication, conditional probability, and elementary differentiation."
readingApproach: "Start with the grid experiment in Chapter 3. After Chapter 5, select the neighbor count by cross-validation and compare logistic regression with a decision tree."
sourceDigest: "19bdffd02519820d76000631dd82bb66d5b0fb1ea9b0448882982bce68f702a5"
---

## Book Abstract

How can one transfer the colors of a photograph to another picture? One approach looks for neighbors in a color space. Another uses a pretrained network to compare images at several levels of representation. The same task appears twice, with regression, classification and neural networks in between. By the second encounter readers can specify which properties of the original picture each method tries to preserve.

Vectors, matrices and gradients supply the mathematical tools for the first experiments with neighbors and linear regression. Readers write down a prediction rule, choose a measure of error, implement a solver and compare its output with a library routine. A fall in training error raises a further question. How much of that improvement survives on a separate set of examples that played no role in fitting the parameters?

Later chapters revisit these decisions through feature interactions, tree splits and ensembles. Once labels disappear, clustering, projection and reconstruction supply different criteria for finding structure. Even on identical observations these criteria can favor different representations. Their usefulness depends on what information the next task needs to retain about each observation.

## Mental Models

- **Define similarity**: Change color coordinates and inspect which pixels remain neighbors.
- **Separate model and solver**: Hold squared error fixed and compare an analytic solution with gradient descent.
- **Reserve independent evidence**: Choose hyperparameters on validation examples and assess the result on a separate test set.

## Core Theses

- **Scale affects neighbors**: Changing feature units can reorder Euclidean distances and alter predictions.
- **Constraints affect generalization**: Restricting weights can trade some training fit for less sensitivity to sample variation.
- **Interactions can share parameters**: Latent dot products let rare feature pairs draw evidence from other combinations.
- **Projection has a goal**: Principal components preserve variance and can discard a low variance direction that separates classes.

## Chapter Guide

1. **Chapter 1 — A First Look at Machine Learning**: Generalization and inductive bias explain learning beyond observed examples.
2. **Chapter 2 — Mathematical Foundations of Machine Learning**: Matrix operations, gradients and convexity prepare the ground for optimization.
3. **Chapter 3 — k-Nearest Neighbors**: Replacing votes with numeric predictions enables color transfer.
4. **Chapter 4 — Linear Regression**: An analytic solution provides a reference for experiments with step size.
5. **Chapter 5 — Basic Ideas of Machine Learning**: Cross validation helps detect overfitting and select regularization strength.
6. **Chapter 6 — Logistic Regression**: Maximum likelihood yields a classification loss distinct from evaluation metrics.
7. **Chapter 7 — Bilinear Models**: Matrix factorization leads to factorization machines for feature interactions.
8. **Chapter 8 — Neural Networks and Multilayer Perceptrons**: A manual backward pass provides a check on the framework implementation.
9. **Chapter 9 — Convolutional Neural Networks**: Pretrained image features separate content from style after classification experiments.
10. **Chapter 10 — Recurrent Neural Networks**: Implementing a gated recurrent unit exposes its state updates.
11. **Chapter 11 — Support Vector Machines**: Margin optimization and kernels enable nonlinear decision boundaries.
12. **Chapter 12 — Decision Trees**: Alternative splitting criteria lead to an implementation of C4.5.
13. **Chapter 13 — Ensemble Learning and Gradient Boosted Decision Trees**: Forest averaging contrasts with sequential error correction in boosting.
14. **Chapter 14 — k-Means Clustering**: Alternating assignments and centroid updates reveal sensitivity to initialization.
15. **Chapter 15 — Principal Component Analysis**: A maximum variance projection gives a reference for checking reduced coordinates.
16. **Chapter 16 — Probabilistic Graphical Models**: Bayesian and Markov networks illustrate text classification and image denoising.
17. **Chapter 17 — The EM Algorithm**: Hidden mixture memberships motivate alternating expectation and maximization.
18. **Chapter 18 — Autoencoders**: Reconstructing inputs reveals what the internal representation retains.
