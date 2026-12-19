---
title: "Dive into Deep Learning"
oneLiner: "Trace a batch from examples to gradients and updated weights by comparing a handwritten training loop with its compact PyTorch counterpart."
prerequisites: "Python classes and iterators, matrix shapes, partial derivatives, and the basic idea of stochastic gradient descent."
readingApproach: "Run Sections 3.2 and 3.3 side by side with identical initial weights and a fixed first batch. Check loss scaling before the timing experiments in Chapter 12."
sourceDigest: "84ceac76dbc6468e9cb7077d667090a3c1b35f908e516224fb16358cb30e00ea"
---

## Extended Abstract

Two programs train a linear regression model on the same batch. One divides by batch size when updating parameters. The other simply calls the optimizer. Where did the division go? Comparing adjacent sections of Chapter 3 reveals that the built-in mean squared error already averages its inputs. Look again and there is also a factor of one half in the handwritten loss. Matching batch sizes alone can still leave gradients on different scales.

The authors first represent weights and bias as tensors, shuffle examples, slice batches, and compute prediction errors by hand. A second pass distributes these jobs among a data loader, a linear layer, a loss function, and an optimizer. For each step in the shorter loop, readers can return to the previous section to identify the variables it reads and changes.

Synthetic data provides a direct check. The coefficients that generated the labels are known, so each estimate can be compared with its target after training. If the programs diverge, start with the first batch. Check label shapes, the scalar loss before backpropagation, and the change in weights after one update.

## Key Pillars

- **Broadcasting** can pair every prediction with every label. Reshaping labels to match predictions preserves the intended pairing of examples.
- **Gradient accumulation** adds contributions from successive backward passes. Ordinary minibatch training clears old values before computing the next gradient.
- **Parameter updates** in the handwritten loop temporarily disable gradient recording. The subtraction that adjusts the weights stays outside the graph being differentiated.
- **Asynchronous execution** separates the time a host issues instructions from the time a device finishes them. GPU benchmarks need explicit decisions about where to wait.

## Distinctive Value & Scope

The paired implementations make framework defaults easier to recognize. Linear regression offers known coefficients for verification. In a multilayer network several parameter settings can represent the same function, so the useful checks shift toward outputs, gradients, and errors on held-out examples.
