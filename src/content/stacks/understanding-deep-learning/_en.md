---
title: "Understanding Deep Learning"
oneLiner: "Which functions can a network represent, which solutions does training find, and how can a model that memorizes its training set still predict unseen examples?"
prerequisites: "Introductory linear algebra, calculus, and probability. Appendices B and C review matrix calculus and probability distributions for the later chapters on generation and reinforcement learning."
readingApproach: "Read Chapters 2–9 in order. Use Notebooks 4.1 and 8.3 to reproduce the experiments on function composition and double descent. Derive the variational bound in Chapter 17 before tackling diffusion."
sourceDigest: "a4f6bcd40ef5ecdcbe0d0932e46186b3d16d689ab772bbb8e5e05af72c518997"
---

## Extended Abstract

Once a network classifies every training example correctly, what can extra parameters improve? In the experiment in Figure 8.10, Simon Prince randomizes 15% of the training labels in MNIST-1D. As the network widens, test error falls, rises to a local peak near the point where the network can just memorize the data, then falls again. Explaining this double descent requires looking at the function the network learns between training points.

Prince moves from linear regression to shallow and deep networks. Specifying a probability distribution for the output yields a loss function. Backpropagation computes its gradients, and stochastic gradient descent updates the parameters. Test error and regularization shift attention from fitting to generalization. Four chapters explore convolutional networks, residual networks, transformers, and graph neural networks. The objectives change again with generative modeling and reinforcement learning, where the goals are to capture a data distribution and maximize expected return, respectively.

To show what depth changes, Prince diagrams the composition of two shallow ReLU networks in Figure 4.1. The first maps three input intervals onto the same range. The second network’s three linear segments therefore appear three times in the composite function. The resulting nine linear regions illustrate how the same parameters can be reused across different parts of the input space.

## Key Pillars

- **Maximum likelihood estimation** connects output distributions to loss functions. Gaussian regression with fixed variance yields squared error, and a Bernoulli model yields binary cross-entropy.
- **Architectural constraints** shape information flow. Convolution shares weights across positions, self-attention assigns weights according to input content, and graph convolution aggregates information from neighboring nodes.
- **Generative models** draw on different training signals. Adversarial networks learn from a discriminator, normalizing flows use invertible transformations to evaluate likelihood exactly, and variational autoencoders optimize a lower bound on log likelihood.
- **Diffusion models** prescribe a sequence of steps that add noise. Training the reverse process to predict the added noise brings the problem back to least squares regression.

## Distinctive Value & Scope

Prince describes the book as a successor to Deep Learning by Goodfellow and colleagues. Chapter 20 returns to double descent, treating smoother interpolation between training points as a hypothesis that still needs testing. The emphasis is on principles. Reinforcement learning gets an introductory treatment, and the final chapter asks what responsibility researchers bear for the consequences of their work.
