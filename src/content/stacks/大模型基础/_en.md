---
title: "Foundations of Large Language Models"
oneLiner: "Compare prompting, low-rank adaptation, model editing, and retrieval by asking where a new fact enters a language model’s answer."
prerequisites: "Conditional probability, matrix multiplication, gradient descent, and the tensor operations in an attention layer."
readingApproach: "Distinguish the three architectures in Chapter 2. Use the editing criteria in Chapter 5 to examine how Chapters 3, 4, and 6 might handle the same correction."
sourceDigest: "f150f2008db89d6e7ac1d9a977d017598419872f3f21432902aef2082c9affdc"
---

## Book Abstract

A language model gives the wrong affiliation for a researcher. Supplying the current information in the question, changing weights associated with the fact or retrieving a recent document before answering might all fix this particular response. The differences emerge when someone paraphrases the question, asks about another researcher or returns after the affiliation changes again.

The opening chapters begin with probabilities over sequences of words. They examine how a model uses context, how a decoding procedure samples from alternatives and what a particular evaluation score measures. Comparing architectures means asking which positions can exchange information and where the work of interpreting an input and generating an output takes place in the network.

The remaining four chapters examine prompts, efficient adaptation, model editing and retrieval. Examples can specify a format for one conversation. A small set of trainable parameters can preserve an adaptation for repeated use. Editing a fact calls for tests of neighboring knowledge as well. Keeping facts in documents introduces two separate evaluation questions. Did the system retrieve the right passage, and did the answer faithfully reflect the evidence it contained?

## Mental Models

- **Locate the change**: Inspect context, trainable weights and external indexes to see how long an update persists.
- **Map visibility**: Mark accessible tokens at each position to compare bidirectional encoding with causal generation.
- **Probe neighboring facts**: Test paraphrases of an edit alongside unrelated facts about related entities.
- **Audit the evidence**: Read the highest ranked passages before tracing each claim back to its source. This separates a missing document from a ranking error or an unsupported inference.

## Core Theses

- **Sampling shapes behavior**: Temperature and candidate selection change output diversity with fixed weights.
- **Low rank constrains updates**: Two small factors reduce trainable parameters while bounding the rank of the update.
- **Edits need controls**: Successful edits transfer to paraphrases while preserving unrelated answers.
- **Retrieval and generation fail separately**: A relevant passage may be missing from the results or ignored after retrieval.
- **Examples consume context**: Pairing an input with a desired output demonstrates the requested format. Longer demonstrations leave less room in a fixed context window for the question and its supporting evidence.
- **Adapters shift costs**: Training additional modules lets several tasks share the same base weights, but serving a request still requires selecting and loading the appropriate module.

## Chapter Guide

1. **Chapter 1 — Language Model Foundations**: Statistical counts, recurrence and attention lead to sampling and evaluation.
2. **Chapter 2 — Large Language Model Architectures**: Information flow distinguishes encoder, encoder–decoder, decoder and alternative designs.
3. **Chapter 3 — Prompt Engineering**: Examples and intermediate reasoning steps guide task completion.
4. **Chapter 4 — Parameter-Efficient Fine-Tuning**: Adaptation can add modules, select existing parameters or learn low rank updates.
5. **Chapter 5 — Model Editing**: T-Patcher adds parameters while ROME localizes and changes existing weights.
6. **Chapter 6 — Retrieval-Augmented Generation**: The retrieval pipeline traces documentary evidence into the generated answer.
