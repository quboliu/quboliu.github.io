---
title: "The Chinese Book for Large Language Models"
oneLiner: "Trace a response through training data, alignment, and decoding to judge how much evidence a benchmark score provides about model capabilities."
prerequisites: "Probability and deep learning fundamentals, including self-attention, cross-entropy, and gradient descent."
readingApproach: "Pair deduplication in Chapter 4 with evaluation in Chapter 12. Then follow one response through the training and generation decisions in Chapters 6–9."
sourceDigest: "eb60acefccf64d4035ad85a0c0f4b33599c7fe2673dac28d3f4c9a72d551f66c"
---

## Book Abstract

A model selects the right option on a multiple choice test but gives an irrelevant answer when asked the same question in an open format. The discrepancy might reflect the pretraining corpus, the format of instruction examples, demonstrations supplied with the question or even the way an evaluator extracts an answer from prose. Separating these influences connects the construction of language models to their use.

The first half follows a passage through training. Its source, cleaning, tokenization and frequency in the training mixture determine what the model has an opportunity to learn. Architectural decisions and parallel training strategies affect how much data a given compute budget can accommodate. Demonstrations and comparisons between candidate answers then provide two distinct forms of feedback during adaptation.

The later chapters move to the user’s side and examine how decoding, prompting and planning alter the outcome of a task. Public benchmarks and professional applications raise a practical question. Which capability does a score on a particular set of questions actually measure, and what additional checks would establish that the result is useful in the intended setting?

## Mental Models

- **Trace exposure**: Follow documents into batches and track how filtering, segmentation and resampling change exposure.
- **Separate learning signals**: Identify the observations needed for text prediction, imitation and preference learning.
- **Reconstruct evaluation**: Hold questions fixed and inspect prompts, decoding, answer extraction and scoring.

## Core Theses

- **Mixtures shape learning**: A source’s share of stored text can differ substantially from its share of sampled tokens.
- **Scaling requires allocation**: Larger models and additional training tokens compete for a fixed compute budget.
- **Demonstrations and comparisons differ**: An example supplies a response to imitate while a preference ranks two candidates.
- **Scores depend on protocol**: Fair comparisons control demonstrations, output formats and grading methods because each can change the score.

## Chapter Guide

1. **Chapter 1 — Introduction**: The history of language modeling introduces emerging capabilities and enabling techniques.
2. **Chapter 2 — Background**: Scaling laws and the GPT family illustrate the relationship between size and capability.
3. **Chapter 3 — Resources for Large Language Models**: Checkpoints, hosted APIs, datasets and repositories support different experiments.
4. **Chapter 4 — Data Preparation**: Source selection, preprocessing, tokenization and scheduling shape training examples.
5. **Chapter 5 — Model Architectures**: Transformer configurations lead to long context models and alternative architectures.
6. **Chapter 6 — Model Pretraining**: Training objectives and optimizer settings meet parallel execution and efficiency analysis.
7. **Chapter 7 — Instruction Tuning**: Instruction data construction informs training strategies and efficient adaptation.
8. **Chapter 8 — Human Alignment**: Reinforcement learning from human feedback provides a reference for alternative alignment methods.
9. **Chapter 9 — Decoding and Deployment**: Generation strategies, acceleration and compression address deployment constraints.
10. **Chapter 10 — Prompting**: In-context examples and reasoning prompts convey task requirements.
11. **Chapter 11 — Planning and Agents**: Task decomposition leads to agents that act on environmental feedback.
12. **Chapter 12 — Evaluation**: Metrics and public suites cover different basic and advanced capabilities.
13. **Chapter 13 — Applications**: Research and professional settings impose distinct requirements on model outputs.
14. **Chapter 14 — Conclusion**: The closing chapter revisits construction and use and considers directions for further research.
