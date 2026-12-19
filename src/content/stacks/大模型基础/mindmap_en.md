# **Foundations of Large Language Models**

## What the Model Can See

### From Sequence Probability to the Next Token
- Autoregressive models multiply conditional token probabilities to obtain sequence probability
- Recurrent networks carry history in hidden states and attention combines visible positions

### Information Flow in Three Architectures
- An **encoder-only** model lets each position use context on both sides
- An **encoder–decoder** model reads encoded inputs through cross-attention during generation
- A **decoder-only** model uses a causal mask to restrict access to the prefix

### Different Outputs with Fixed Weights
- Higher sampling temperature flattens the probability distribution over tokens
- `top-k` retains a fixed count while `top-p` cuts off by cumulative probability

## Where Task Instructions Persist

### Changing the Current Context
- Supply a researcher’s new affiliation in the prompt for use in this answer
- Demonstrations specify format but leave less room for questions and evidence

### Reusing an Adaptation across Requests
- Train selected weights or freeze the backbone and add an `Adapter`
- Tasks share base weights while the server selects and loads task modules

### The Cost of Low-Rank Updates
- `LoRA` expresses a weight update as `ΔW = BA`
- A smaller inner dimension `r` saves parameters and bounds the update’s rank

## The Reach of a Factual Edit

### Patches and Existing Weights
- `T-Patcher` adds parameters to correct a mistaken fact
- `ROME` localizes the fact before modifying existing weights

### Testing the New Affiliation
- **Efficacy** checks whether the original question returns the new affiliation
- **Generalization** tests whether paraphrases recover the same correction
- **Locality** checks that other researchers’ affiliations remain unchanged

## How Documentary Evidence Reaches an Answer

### Updating External Knowledge
- `RAG` keeps affiliation changes in replaceable documents and indexes
- Check whether the index includes the update and ranks it above older sources

### Evaluating Retrieval and Generation Separately
- Inspect top passages to see whether retrieval surfaced the new affiliation
- Compare claims with retrieved passages to spot evidence the model ignored
