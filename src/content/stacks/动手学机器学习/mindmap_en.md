# **Hands-on Machine Learning**

## Testing Assumptions on a Scatterplot

### Who Counts as a Neighbor?
- Apply `k-NN` voting across a grid to draw the boundary between two clusters
- Rescaling one feature can reverse the ranking by Euclidean distance
- Increasing `k` smooths local boundaries but can obscure small groups

### Choosing a Model
- Rotate validation folds to compare neighbor counts and regularization strengths
- Reserve the **test set** until selection ends to estimate generalization error

## Objectives and Solvers

### Two Ways to Fit a Line
- Hold squared error fixed and check gradient descent against an analytic solution
- Vary the learning rate to observe convergence speed and oscillation
- Constraining weights can trade training fit for lower sensitivity to sample variation

### What Determines a Decision Boundary?
- Logistic regression derives its classification loss from maximum likelihood
- An `SVM` maximizes margin and kernels allow curved boundaries
- `C4.5` recursively partitions the sample space using feature tests

### How Trees Work Together
- A **random forest** aggregates randomized trees to reduce prediction variance
- `GBDT` fits negative loss gradients to correct earlier predictions

## Learning Feature Representations

### From Interactions to Hidden States
- Factorization machines let rare feature pairs share parameters through vector dot products
- Check handwritten multilayer perceptron gradients against the framework layer by layer
- A `GRU` gates which past information enters its new state

### Two Approaches to Photo Style Transfer
- Replace neighbor votes with numeric estimates to transfer colors from similar pixels
- Pretrained convolutional networks compare content and style features at different depths

## What Survives without Labels?

### Hard Assignments and Latent Classes
- `k-means` alternates assignments and centroid updates, making initialization consequential
- For Gaussian mixtures, `EM` estimates class probabilities and then updates component parameters

### Projection and Reconstruction
- `PCA` preserves high variance and can discard low-variance signals that separate classes
- Reconstruction error reveals what an **autoencoder** preserves in its hidden representation

### Dependencies between Variables
- A Bayesian network uses directed edges to relate document classes to words
- Markov networks exploit neighboring pixel relationships for image denoising
