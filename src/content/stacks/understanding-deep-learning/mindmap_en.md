# **Understanding Deep Learning**

## From Bends to Predictive Distributions

### How Depth Reuses Bends
- `ReLU` changes slope at zero and weighted sums assemble piecewise linear functions
- Folding three intervals onto one range repeats the next layer’s bends three times

### Losses from Likelihood
- A fixed-variance Gaussian observation model yields **squared error**
- Bernoulli negative log likelihood gives binary cross-entropy

## Fitting and Generalization

### From Derivatives to Updates
- **Backpropagation** reuses intermediate derivatives along the computation graph
- Initial weight scales determine how signal variance changes across layers
- `SGD` estimates gradients from minibatches while `Adam` adapts individual step sizes

### Double Descent near Interpolation
- Randomize 15% of `MNIST-1D` training labels and gradually widen the network
- Test error peaks locally near memorization and falls again beyond it
- Smoother interpolation remains a hypothesis for the second descent

### Different Predictions between Training Points
- Several functions can fit every observation and disagree between them
- Weight penalties and early stopping influence which solution training selects

## Input Structure and Weight Sharing

### Grids and Residual Paths
- Convolution shares weights across positions and stride controls feature resolution
- In a residual block `x + f(x)`, the branch learns a correction

### Order in Sequences and Graphs
- Attention weights values by similarities between queries and keys
- Position encodings convey order and causal masks hide future tokens
- Relabeling nodes should permute node predictions and preserve graph classification

## Learning Data Distributions

### Sample Quality and Exact Density
- A discriminator guides the `GAN` generator, but mode collapse reduces diversity
- **Normalizing flows** use Jacobian determinants to account for volume changes

### Latent Variables and Denoising
- A `VAE` uses an approximate posterior to derive a lower bound on log likelihood, the `ELBO`
- Reparameterization lets gradients pass through a sampling step
- **Diffusion models** fix the forward process and learn to predict added noise

## Decision Objectives and Research Responsibility

### From Prediction to Action
- An `MDP` evaluates policies by their expected cumulative reward
- `Actor-Critic` uses value estimates to guide policy updates

### Who Defines the Objective?
- Compare optimization targets with the interests of people affected
- Potential misuse makes research responsibility a collective action problem
