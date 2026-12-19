# **GPT Illustrated: How Large Models Are Built**

## What to Retain from the Past

### Swapping Subject and Object
- A **bag of words** preserves counts even when word order reverses
- An `N-gram` model estimates next-word probabilities from local counts
- Longer histories leave fewer observations for many possible combinations

### From Counts to Shared Representations
- `Word2Vec` learns word vectors by predicting words from their neighbors or vice versa
- Words in similar contexts can share learned statistical patterns

### Updating History over Time
- A fixed window directly exposes only the most recent words
- An `RNN` updates its summary using the current input and previous hidden state

## From Translation Alignment to Self-Attention

### Encoder and Decoder
- `Seq2Seq` separates reading and generation so sequence lengths can differ
- A fixed-size summary can lose details of long sentences

### Fresh Alignment at Each Step
- **Attention** lets the decoder reweight source words for each prediction
- A weighted sum of source representations supplies the current context

### Inside a `Transformer` Block
- **Self-attention** matches queries to keys and combines values within one sequence
- Multiple heads compute distinct associations in parallel and positions encode order
- A feedforward layer transforms each position’s combined representation

## Training a Small Text Generator

### Shifted Targets and Visibility
- Pair inputs `A B C` with targets `B C D` to predict the next token at each position
- A **causal mask** hides future positions while allowing parallel training across the sequence

### One Generation Loop
- Sample the final position’s distribution and append the token to the prefix
- Repeat a prompt to see how early sampling differences alter the later context

## From Continuation to Instruction Following

### Sources of Supervision
- Pretraining uses text continuations and supervised fine-tuning imitates demonstrations
- `RLHF` trains a reward model on human rankings and uses scores to guide policy updates

### What an API Experiment Can Show
- Hold request settings fixed and compare responses to different prompt wording
- Samples from the `GPT-4 API` cannot reconstruct the full training process
