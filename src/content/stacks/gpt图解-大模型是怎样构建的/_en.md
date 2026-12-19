---
title: "GPT Illustrated"
subtitle: "How Large Models Are Built"
oneLiner: "Follow a translation model as it becomes a text generator and see how an attention mask limits what each prediction can use."
prerequisites: "Basic Python loops and indexing, vector dot products, and probability distributions."
readingApproach: "Read Lessons 4–7 together. Draw the inputs available for translation and continuation, then compare the two generation experiments in Lesson 7."
sourceDigest: "181b07c0a0c0be78e0c351c3b9723ecd659aac3246fa5d560c2d48ab3d17e671"
---

## Extended Abstract

Xiaobing watches a model she helped train produce a few plausible lines. With a larger corpus, the opening still sounds reasonable but the output soon gets stuck repeating itself. Huang Jia puts this disappointment near the end of Lesson 7. Just as readers learn to predict another word, they have to ask how well the pattern will hold up on unfamiliar text.

The early lessons distinguish two questions about text. A bag of words counts which words occur in a passage. A language model assigns probabilities to ordered sequences. Vectors allow a network to share experience across similar contexts. A recurrent network compresses what it has read into a state, and translation exposes the difficulty of passing an entire sentence through a single vector.

A conversation about Morse code leads Xiaobing and her mentor to build an encoder and a decoder. Attention lets the decoder consult the source sentence at each step. In the continuation experiment there is no separate source sentence. Comparing the programs reveals which connections disappear and which positions need masking.

## Key Pillars

- **Local counts** estimate conditional probabilities from neighboring words. Longer windows make it harder to find another occurrence of the same prefix.
- **Embeddings** turn discrete indices into trainable representations. Updates from similar contexts can influence predictions for many words.
- **Causal masking** hides future words so parallel training on whole sentences respects the order in which information becomes available during generation.
- **Human feedback** brings preferences over candidate responses into training, adding a criterion for a useful answer beyond likely word order.

## Distinctive Value & Scope

A model with tens of thousands of parameters can train on an ordinary CPU. Its repetitions on WikiText show how far a small experiment can go in demonstrating generation and where scale starts to matter. The last lesson calls an existing model through an API. Keep track of which capabilities come from that service and which ones the earlier code actually reproduces.
