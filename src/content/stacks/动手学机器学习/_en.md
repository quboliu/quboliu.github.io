---
title: "Hands-on Machine Learning"
oneLiner: "Draw a boundary between two clouds of points and investigate how model assumptions, implementation choices, and generalization interact."
prerequisites: "Python functions and arrays, matrix multiplication, conditional probability, and elementary differentiation."
readingApproach: "Start with the grid experiment in Chapter 3. After Chapter 5, select the neighbor count by cross-validation and compare logistic regression with a decision tree."
sourceDigest: "62f0a7978f9f0285befa876d898a237ee4e1595667146d825681c022a688b205"
---

## Extended Abstract

Plot two hundred points from two classes on a plane. The clouds overlap. Now cover the plane with a fine grid and have a classifier color every grid point. The picture in Chapter 3 brings out a question an accuracy score can hide. Where training examples are sparse, what makes a model draw its boundary in one place rather than another?

Nearest neighbors delegates a decision to nearby samples. Linear regression summarizes data in a set of coefficients. Once readers have tried both, the authors introduce underfitting, overfitting, and data splits. A validation set separates choosing a neighbor count from estimating final error. Repeatedly consulting the test set could turn a chance advantage into an apparent pattern.

Each chapter takes the form of a notebook. Writing the classifier means computing distances, sorting them, and tallying labels. Switching to a library frees up space to plot how the boundary moves with the neighbor count. Changing the color representation of an image then shows how the choice of features affects similarity.

## Key Pillars

- **Feature scale** determines how strongly each dimension contributes to distance. A different representation can change who gets a vote under the same voting rule.
- **Parameter estimation** under squared error allows a comparison between solving the normal equations and taking successive gradient steps. The implementations provide a check on each other.
- **Tree splits** group examples through successive questions about individual features. The split criterion determines which distinctions the tree makes first.
- **Latent variables** allow estimation without class labels. A mixture model alternates between estimating membership probabilities and updating the parameters of each component.

## Distinctive Value & Scope

The book preserves the intermediate steps between a formula and a working program. A two-dimensional plot reveals how a parameter moves a boundary, but choosing a distance in high dimensions takes further evidence. Transferring the comparison to a new dataset means revisiting both the features and the validation procedure.
