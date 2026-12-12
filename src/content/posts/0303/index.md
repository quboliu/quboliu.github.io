---
author: "Nancy Lynch"
pubDatetime: 2026-12-12T14:06:58+00:00
timezone: "UTC"
title: "Distributed Algorithms — Summary｜《分布式算法》内容提要"
contentType: "book"
area: "distributed-systems"
lang: "zh-CN"
draft: false
featured: false
tags: ["转载", "分布式系统", "分布式算法"]
description: "Nancy Lynch 介绍《分布式算法》的读者、先修知识与学习目标，以及全书如何按时序模型和进程间通信机制组织算法与不可能性结果。"
bilingual: true
---

<aside class="source-note">

- Nancy Lynch · [Distributed Algorithms — Summary](https://groups.csail.mit.edu/tds/distalgs.html) · MIT CSAIL
- Morgan Kaufmann / Elsevier · 网页更新于 2010 年 3 月 15 日

</aside>

<div class="bilingual-unit">
  <div lang="en"><p>This book contains a comprehensive introduction to the field of distributed algorithms -- a collection of the most significant algorithms and impossibility results, all presented in a simple automata-theoretic setting. It has been written with several audiences in mind. First, it is organized as a textbook for a first-year graduate computer science course, especially for students interested in computer systems, theory or both. It can also be used as a text for a short course for designers of distributed systems. Finally, it is intended as a reference manual for designers, students, and anyone interested in the field.</p></div>
  <div lang="zh-CN"><p>本书全面介绍分布式算法这一领域，汇集了其中最重要的一批算法和不可能性结果，全部在一个简单的自动机理论框架下阐述。写作本书时，我们考虑了几类读者。首先，本书的编排适合用作计算机科学专业研究生一年级的课程教材，尤其适合对计算机系统、理论或两者都感兴趣的学生。本书也可以用作面向分布式系统设计者的短期课程教材。最后，我们还希望本书能作为一本参考手册，供设计者、学生以及所有对这一领域感兴趣的人查阅。</p></div>
</div>

<div class="bilingual-unit">
  <div lang="en"><p>We consider algorithms for many typical abstract problems -- consensus, communication, resource allocation, synchronization, etc. -- in several different system settings. The algorithms and results are organized according to basic assumptions about the system. The first level of organization is according to the <em>timing model</em> -- synchronous, asynchronous, or partially synchronous, and the second level is according to the <em>interprocess communication mechanism</em> -- shared memory or message passing. Several chapters are devoted to each type of system model; the first chapter in each group presents a formal model for that type of system, while the rest of the chapters contain the algorithms and impossibility results. Throughout, the presentation is rigorous, yet intuitive. Proofs are given (or at least sketched) for all of the results. Algorithms are analyzed according to precisely-defined complexity measures.</p></div>
  <div lang="zh-CN"><p>我们在几种不同的系统环境中，考察了求解许多典型抽象问题的算法。这些问题包括共识、通信、资源分配、同步等。全书依照对系统所作的基本假设来组织这些算法和结果。第一层按<strong>时序模型</strong>划分，分为同步、异步和部分同步。第二层按<strong>进程间通信机制</strong>划分，分为共享内存和消息传递。每一类系统模型都用若干章来阐述。每组的第一章给出这类系统的形式化模型，其余各章介绍算法和不可能性结果。全书的论述始终严谨而直观。所有结果都给出了证明，至少也给出了证明概要。对算法的分析则采用了精确定义的复杂度度量。</p></div>
</div>

<div class="bilingual-unit">
  <div lang="en"><p>The only prerequisites for reading the book are knowledge of basic college-level discrete mathematics (including mathematical induction), some programming skill, and reasonable familiarity with computer systems. The sections on randomized algorithms also require knowledge of basic probability.</p></div>
  <div lang="zh-CN"><p>阅读本书只需要具备大学基础离散数学知识（包括数学归纳法），有一定的编程能力，并且对计算机系统有相当的了解。阅读有关随机化算法的章节还需要掌握基础概率论知识。</p></div>
</div>

<div class="bilingual-unit">
  <div lang="en"><p>This book should make you familiar with many of the most important problems, algorithms and impossibility results in the area of distributed computing -- to be able to recognize the problems when they arise in practical settings, to apply algorithms like the ones contained here to solve them, and to invoke the impossibility results to argue that the problems are not solvable. It should also give you a good feeling for the various system models and their capabilities, so that you can design new algorithms yourself (or even prove new impossibility results). Finally, we hope that this book will convince you that it is feasible to reason carefully about distributed algorithms and systems -- to model them formally, give precise specifications for their required behavior, prove rigorously that they satisfy their specifications, identify appropriate complexity measures, and analyze them according to these measures.</p></div>
  <div lang="zh-CN"><p>读完本书，你应该已经熟悉了分布式计算领域中许多最重要的问题、算法和不可能性结果。在实际情境中遇到这些问题时，你应该能够识别它们，运用本书介绍的这类算法来求解，或援引不可能性结果来论证这些问题无解。你还应该能对各种系统模型及其能力形成良好的直觉，从而能够自己设计新的算法，甚至证明新的不可能性结果。最后，我们希望本书能让你相信，对分布式算法和系统进行缜密的推理是切实可行的。我们可以为它们建立形式化模型，精确规定它们应有的行为，严格证明它们满足这些规约，找出合适的复杂度度量，并依据这些度量进行分析。</p></div>
</div>
