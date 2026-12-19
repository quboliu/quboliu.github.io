# **Dive into Deep Learning (PyTorch)**

## How One Batch Changes the Weights

### Cross-Checking Two Training Loops
- Fix the first batch and initial weights to compare both linear regression predictions
- Label batch and feature axes to check how bias broadcasting works
- Regression predicts continuous values while multiclass classification produces one score per class

### Loss Reduction and Gradients
- Summing per-example losses over a batch of `B` multiplies mean gradients by `B`
- `backward()` accumulates gradients, so call `zero_grad()` before each independent batch
- Compare weights around `step()` to catch accidental double averaging

## Structural Assumptions in Tensor Shapes

### Spatial Dimensions of Images
- `NCHW` names the batch, channel, height, and width axes
- Shared kernels detect recurring patterns while padding and stride determine output size
- **Residual addition** needs matching shapes while dense connections concatenate channels

### Unrolling through Time
- A character model predicts the next character from its current hidden state
- Backpropagation through time accumulates each step’s contribution to shared parameters
- `GRU` and `LSTM` gates select which information survives across steps

### Two Masks for Translation
- Multiple attention heads compare queries and keys in different projections
- A **padding mask** excludes positions added to equalize sequence lengths
- A **causal mask** hides future answers from the decoder

## Time to a Common Accuracy

### Optimization and Generalization
- Momentum accumulates past directions and adaptive methods scale steps per parameter
- Compare weight decay and dropout using validation curves to detect overfitting

### Timing Multiple Devices
- Synchronize devices before stopping the timer for asynchronous work
- Data parallelism cuts per-device work, but loading data and combining gradients limit speedup
- Record both epoch duration and epochs needed to reach target accuracy

## Transferring Pretrained Representations

### From Classification to Localization
- Augmentation varies training inputs and fine-tuning adapts features to new classes
- Detection predicts classes and boxes while semantic segmentation labels each pixel

### From Word Vectors to Sentence Pairs
- Static vectors stay fixed while `BERT` varies a word’s representation with context
- Sentiment analysis labels one passage while natural language inference relates two sentences
