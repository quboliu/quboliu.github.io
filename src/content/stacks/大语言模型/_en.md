---
title: "The Chinese Book for Large Language Models"
oneLiner: "Trace a response through training data, alignment, and decoding to judge how much evidence a benchmark score provides about model capabilities."
prerequisites: "Probability and deep learning fundamentals, including self-attention, cross-entropy, and gradient descent."
readingApproach: "Pair deduplication in Chapter 4 with evaluation in Chapter 12. Then follow one response through the training and generation decisions in Chapters 6–9."
sourceDigest: "a1f1e7312934e4247bd5294a4456a6b8ae1588705f785374d2787e5f3df725c2"
---

## Extended Abstract

When a model scores well on a public exam, how can we tell whether it has seen the questions before? Chapter 4 moves this evaluation problem back to corpus preparation. If test items or close paraphrases entered the training set, administering the exam separately at the end offers little help in determining how many answers came from memory.

Zhao Xin and colleagues trace the progression from statistical language models to pretrained networks, then follow development through data cleaning, architecture selection, and training. Once a base model can continue text, instruction tuning supplies demonstrations of tasks and responses. Alignment introduces human judgments about competing answers. Even at deployment, the rule for choosing tokens from probabilities affects what a reader sees.

One example asks whether cheaper rural land makes the countryside a better location for heavily polluting industries. Comparing responses before and after alignment reveals the difference between elaborating on the questioner’s reasoning and identifying a gap in the inference. Fluency alone would miss how the model handles the premise embedded in the question.

## Key Pillars

- **Corpus deduplication** addresses repetition within training material. Checking that material against test questions requires a separate comparison aimed at a different risk.
- **Preference modeling** turns rankings of responses to the same prompt into a training signal. The criteria annotators use influence the behavior the model learns.
- **Decoding strategies** act on the output distribution. Taking the most probable token at every step and sampling from a candidate set allow different degrees of variation.
- **Agent planning** breaks goals into actions. Observations returned by tools inform subsequent decisions, giving mistakes opportunities to accumulate along the way.

## Distinctive Value & Scope

The preface describes how training costs limit opportunities for repeated experiments. Bringing decisions scattered across research papers into a single account makes the book useful for designing controlled comparisons. Scores for individual models still need to be interpreted in light of the corpora, prompts, and decoding conditions used at the time.
