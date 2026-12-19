---
title: "Foundations of Large Language Models"
oneLiner: "Compare prompting, low-rank adaptation, model editing, and retrieval by asking where a new fact enters a language model’s answer."
prerequisites: "Conditional probability, matrix multiplication, gradient descent, and the tensor operations in an attention layer."
readingApproach: "Distinguish the three architectures in Chapter 2. Use the editing criteria in Chapter 5 to examine how Chapters 3, 4, and 6 might handle the same correction."
sourceDigest: "1c57d53d704760bb651d7835c93ca235a487d7b77733f4f42984529dd87127b6"
---

## Extended Abstract

Suppose a model gets someone’s birthplace wrong. If you supply the answer in the question, will you have to repeat it in the next conversation? If you change the weights, will other people with the same name acquire a new birthplace too? The last four chapters offer several places to intervene and a way to compare the effects that persist.

The first two chapters move from probabilities over word sequences to neural networks and compare encoder-only, decoder-only, and encoder-decoder architectures. Knowing what information each position can read helps separate two effects. Examples change the evidence available on a particular call. Training additional parameters can preserve experience with a task for subsequent calls.

Chapter 5 turns a factual correction into tests that can fail independently. Does the answer survive a paraphrase? Do conclusions that depend on the new fact change accordingly? Do unrelated answers stay intact? Apply the same questions to a retrieval system and the documents it returns provide another clue to where an error arose.

## Key Pillars

- **Prompt examples** put task instructions and output conventions into context. Their selection and order can influence the rule a model infers.
- **Low-rank adaptation** freezes the original weights and represents an update as a product of two smaller matrices, reducing trainable parameters and optimizer state.
- **Localized editing** identifies internal computations associated with a fact before changing weights. Even a concentrated update needs independent tests for effects on unrelated knowledge.
- **Reranking** scores retrieved passages again. A relevant document missing from the candidate set cannot be rescued by a better ordering.

## Distinctive Value & Scope

These six chapters are especially useful for deciding whether knowledge belongs in the context, the parameters, or an external collection. The authors restrict their discussion of large models to language models. Editing tests cover selected questions and offer no guarantee that every implication of a corrected fact will propagate.
