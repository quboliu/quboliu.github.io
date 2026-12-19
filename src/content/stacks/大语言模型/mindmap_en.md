# **The Chinese Book for Large Language Models**

## How Often a Passage Reaches Training

### From Raw Documents to Batches
- Filtering selects documents and deduplication limits repeated exposure to identical text
- Tokenization affects length and segment boundaries determine which tokens appear together
- The **sampling mixture** determines exposure and can differ from corpus storage proportions

### Scaling under Fixed Compute
- Additional parameters and training tokens compete for the same compute budget
- Use **scaling laws** to plan experiments and then measure losses at each scale

### Long Sequences and Parallel Training
- Token pairs in full attention grow as `O(n²)` with sequence length
- Data parallelism divides batches while model parallelism partitions weights and computation
- Communication and waiting between devices reduce effective tokens per second

## Text, Demonstrations, and Preferences

### Predicting Text and Following Instructions
- Autoregressive pretraining measures next-token prediction error with cross-entropy
- Supervised fine-tuning (`SFT`) teaches response patterns through instruction–answer pairs
- Parameter-efficient adaptation limits trainable weights to reduce tuning costs

### Comparing Candidate Answers
- **Preference data** identifies which answer people prefer for the same question
- A typical `RLHF` pipeline fits a reward model before optimizing the generation policy

## Decisions at Inference Time

### From Scores to Generated Text
- Greedy decoding chooses each top token while sampling admits alternatives
- Measure first-token latency, generation throughput, and quality changes after compression

### From Demonstrations to Actions
- In-context examples set answer format and stepwise prompts decompose complex tasks
- An **agent** uses feedback after each action to revise its plan

## What One Question Can Establish

### Turning Multiple Choice into Free Response
- Keep the question and remove options to test independent answer generation
- Check training overlap to assess possible contributions from memorization and transfer

### Reconstructing the Score
- Hold demonstrations, decoding settings, and output format constant across models
- Compare raw replies with extracted answers to catch grading errors

### From Benchmarks to Applications
- Public weights support replication while hosted interfaces limit what experimenters can inspect
- Map benchmark capabilities to the acceptance criteria of the intended professional task
