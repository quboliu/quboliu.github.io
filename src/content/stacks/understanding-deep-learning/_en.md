---
title: "Understanding Deep Learning"
oneLiner: "Which functions can a network represent, which solutions does training find, and how can a model that memorizes its training set still predict unseen examples?"
prerequisites: "Introductory linear algebra, calculus, and probability. Appendices B and C review matrix calculus and probability distributions for the later chapters on generation and reinforcement learning."
readingApproach: "Read Chapters 2–9 in order. Use Notebooks 4.1 and 8.3 to reproduce the experiments on function composition and double descent. Derive the variational bound in Chapter 17 before tackling diffusion."
sourceDigest: "7b77dd68266224db94745bb834d149d8165bdbd402ec50a756a04b40703ec5f0"
---

## Book Abstract

Once a network classifies every training example correctly, what can extra parameters improve? In the experiment in Figure 8.10, Simon Prince randomizes 15% of the training labels in MNIST-1D. As the network widens, test error falls, rises to a local peak near the point where the network can just memorize the data, then falls again. Explaining this double descent requires looking at the function the network learns between training points.

Prince moves from linear regression to shallow and deep networks. Specifying a probability distribution for the output yields a loss function. Backpropagation computes its gradients, and stochastic gradient descent updates the parameters. Test error and regularization shift attention from fitting to generalization. Four chapters explore convolutional networks, residual networks, transformers, and graph neural networks. The objectives change again with generative modeling and reinforcement learning, where the goals are to capture a data distribution and maximize expected return, respectively.

Prince describes the book as a successor to Deep Learning by Goodfellow and colleagues. Chapter 20 returns to double descent, treating smoother interpolation between training points as a hypothesis that still needs testing. Low-dimensional examples let readers draw the functions, and companion notebooks let them test how predictions change as parameters vary. The emphasis is on principles. Reinforcement learning gets an introductory treatment, and the final chapter asks what responsibility researchers bear for the consequences of their work.

## Mental Models

- **Draw the function**: Locate the bend introduced by one neuron, then combine bends. In Figure 4.1 three intervals map onto the same range, repeating the next network’s three segments three times.
- **Separate representation, fitting, and generalization**: Ask whether the model can express the target, whether training can find suitable parameters, and how the fitted function behaves between examples. Each question needs different evidence.
- **Locate the randomness**: Mark which variables are observed and which require inference. Write down the conditional distributions to see whether the objective can be evaluated directly.
- **Test an architecture by transforming its input**: Shift an image or relabel graph nodes. Decide whether the output should transform in step or stay fixed before choosing how to share weights.

## Core Theses

- **Depth reuses local computations**: Earlier layers can map several input intervals onto overlapping ranges. A single bend in a later layer can then produce several bends in the original domain.
- **Likelihood links losses to distributions**: Maximizing likelihood under a fixed-variance Gaussian yields squared error. A Bernoulli observation model yields binary cross-entropy.
- **Differentiation and optimization have distinct roles**: Backpropagation reuses intermediate derivatives in the chain rule. The optimizer uses the learning rate and, in some methods, past gradients to choose a step.
- **Equal training error allows unequal generalization**: Many solutions interpolate the same data but disagree elsewhere. Parameter count alone cannot determine test error.
- **Sample quality and likelihood require separate evaluation**: GANs can generate convincing samples without evaluating a density. Flows compute densities exactly, while variational autoencoders typically optimize a lower bound on log likelihood.

## Chapter Guide

1. **Chapter 1 — Introduction**: Prediction, generation, and sequential decisions illustrate the signals available in supervised, unsupervised, and reinforcement learning.
2. **Chapter 2 — Supervised learning**: Fitting a line in one dimension separates model, loss, and training algorithm by turning line selection into a search over slopes and intercepts.
3. **Chapter 3 — Shallow neural networks**: Plotting rectified hidden units shows how their weighted sum assembles a piecewise linear function.
4. **Chapter 4 — Deep neural networks**: Composing shallow networks reveals how depth and width affect the number of linear regions obtainable with a given parameter budget.
5. **Chapter 5 — Loss functions**: A network predicts distribution parameters. Negative log likelihood supplies losses for regression, binary classification, and multiclass classification.
6. **Chapter 6 — Fitting models**: Following steps across a loss surface illustrates minibatch noise, momentum accumulation, and per-parameter scaling in Adam.
7. **Chapter 7 — Gradients and initialization**: Propagate derivatives backward through a computation graph and examine how initial weight scales amplify or attenuate signals across layers.
8. **Chapter 8 — Measuring performance**: Held-out examples estimate prediction error. Noise, bias, and variance provide a starting point for examining double descent near interpolation.
9. **Chapter 9 — Regularization**: Weight penalties, early stopping, dropout, and data augmentation influence which function emerges from training.
10. **Chapter 10 — Convolutional networks**: Local connections and shared weights exploit regular grids. Stride, padding, and downsampling shape feature maps and receptive fields.
11. **Chapter 11 — Residual networks**: Branches learn corrections to their inputs. Shortcuts and batch normalization change how signals propagate through deep networks.
12. **Chapter 12 — Transformers**: Query–key similarities weight the value vectors. Positional information and attention masks tell the model about order and restrict which tokens it can use.
13. **Chapter 13 — Graph neural networks**: Neighborhood aggregation updates node representations. Node and graph classification require different responses to node relabeling.
14. **Chapter 14 — Unsupervised learning**: Classify models by their sampling and density evaluation capabilities, then ask how to measure both realism and diversity.
15. **Chapter 15 — Generative adversarial networks**: A discriminator supplies feedback to a generator. Instability and mode collapse motivate training refinements before applications to conditional generation and image translation.
16. **Chapter 16 — Normalizing flows**: Extend a one-dimensional change of variables to invertible layers whose Jacobian determinants account for volume changes in exact density evaluation.
17. **Chapter 17 — Variational autoencoders**: An approximate posterior yields an evidence lower bound when marginalization is intractable. Reparameterization lets gradients pass through sampling.
18. **Chapter 18 — Diffusion models**: Fix a forward noising process and learn reverse denoising distributions. Rewriting the objective turns training into regression on the added noise.
19. **Chapter 19 — Reinforcement learning**: Markov decision processes define expected return. Compare learning action values, optimizing policies directly, and combining the two in actor-critic methods.
20. **Chapter 20 — Why does deep learning work?**: Revisit evidence on fitting and generalization in overparameterized networks. How much do depth and redundant parameters explain, and which observations remain open?
21. **Chapter 21 — Deep learning and ethics**: LaCroix and Prince examine value alignment and intentional misuse, then ask why responsible research poses a collective action problem.
