---
author: "Jacob Austin, Sholto Douglas, Roy Frostig, Anselm Levskaya, Charlie Chen, Sharad Vikram, Federico Lebron, Peter Choy, Vinay Ramasesh, Albert Webson, Reiner Pope"
pubDatetime: 2026-12-05T02:00:00+08:00
timezone: "Asia/Shanghai"
contentType: "repost"
area: "ai-and-agents"
featured: false
draft: false
lang: "zh-CN"
title: "Training LLaMA 3 on TPUs｜在 TPU 上训练 LLaMA 3"
description: "让我们仔细看看如何使用我们在上一节中学到的知识在 TPU v5p 上训练 LLaMA 3 模型. 它们有多大? 不同配置的训练有多昂贵? 它们是如何分片的? 让我们通过一些粗略的估算, 看看前面的章节如何映射到真实模型上."
bilingual: true
tags: ["转载", "模型扩展", "TPU", "JAX"]
---

<aside class="source-note">

- [Google DeepMind · Training LLaMA 3 on TPUs](https://jax-ml.github.io/scaling-book/applied-training/) · 2025-02-04
- © 2025 Google LLC · [MIT License](/scaling-book-assets/LICENSE.txt)

</aside>

<div class="bilingual-unit">

<div lang="en">

_Our goal in this section is to apply results from the previous section to a very practical problem: training the LLaMA 3 family (herd) of models. Unlike the previous sections we want you to do a lot of this work yourself. For this reason, we've hidden the answers to each section so you can try to answer it first. Try grabbing a pen and doing it by hand!_

</div>

<div lang="zh-CN">

本节将用上一节的结论解决一个实际问题：如何训练 LLaMA 3 系列模型。跟前几节不同，这一节的大部分推导请你自己完成。每道题都把答案折叠了起来，建议先拿纸笔算一算。

</div>

</div>

<h3 id="what-does-llama-3-look-like">What does LLaMA 3 look like?<span class="heading-zh" lang="zh-CN">LLaMA 3 是什么样的？</span></h3>

<div class="bilingual-unit">

<div lang="en">

The LLaMA-3 model family<sup><a href="#reference-llama3">[1]</a></sup> includes 3 main models: LLaMA 3 8B, 70B, and 405B. We'll mostly focus on 70B, and leave 8B and 405B for you to explore in the problem section at the end. Here's the architecture for LLaMA 3-70B, taken from the LLaMA [HuggingFace page](https://huggingface.co/NousResearch/Meta-Llama-3-70B/blob/main/config.json).

</div>

<div lang="zh-CN">

LLaMA-3 系列<sup><a href="#reference-llama3">[1]</a></sup>有三个主要型号：LLaMA 3 8B、70B 和 405B。本节重点讨论 70B，8B 和 405B 留作章末练习。下表所列 LLaMA 3-70B 的架构参数来自它的 [Hugging Face 配置页](https://huggingface.co/NousResearch/Meta-Llama-3-70B/blob/main/config.json)。

</div>

</div>

| <span lang="en">**hyperparam**</span><br><span lang="zh-CN">**超参数**</span> | <span lang="en">**value**</span><br><span lang="zh-CN">**值**</span> |
| --------------------------- | --------- |
| $n_\text{layers}$ (L) | 80 |
| $d_\text{model}$ (D) | 8,192 |
| $d_{ff}$ (F) | 28,672 |
| $n_\text{heads}$ (N) | 64 |
| $n_\text{kv\_heads}$ (K) | 8 |
| $d_\text{qkv}$ (H) | 128 |
| $n_\text{embeddings}$ (V) | 128,256 |

<div class="bilingual-unit">

<div lang="en">

To highlight how easy this is to find, here's the config itself, along with a mapping:

</div>

<div lang="zh-CN">

下面给出配置本身和字段对应关系，便于直接从中查到各项数值。

</div>

</div>

<figure>
<img src="/scaling-book-assets/assets/img/llama-json.png" alt="llama json" loading="lazy" class="img-fluid">
</figure>

<div class="bilingual-unit">

<div lang="en">

_It's useful to make a big table with these numbers for many different open-source LLMs, so you can quickly compare the design decisions they've made._

</div>

<div lang="zh-CN">

把不同开源 LLM 的架构参数汇总到一张大表里，就能快速比较它们的设计取舍。

</div>

</div>

<h3 id="counting-parameters-and-flops">Counting parameters and FLOPs<span class="heading-zh" lang="zh-CN">计算参数和 FLOPs</span></h3>

<div class="bilingual-unit">

<div lang="en">

**Question:** From this table, can we calculate the LLaMA 3-70B parameter count? 🤫 Let's apply the content of [Section 4](/posts/0269/) and see if we can get 70B!

</div>

<div lang="zh-CN">

**问题：** 能根据这张表算出 LLaMA 3-70B 的参数量吗？🤫 试试用[第 4 节](/posts/0269/)的方法，看结果会不会是 70B。

</div>

</div>

| <span lang="en">param</span><br><span lang="zh-CN">参数</span> | <span lang="en">formula</span><br><span lang="zh-CN">公式</span> | <span lang="en">count</span><br><span lang="zh-CN">数量</span> |
| ---------------- | ------------------------------------------------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------ |
| <span lang="en">FFW params</span><br><span lang="zh-CN">FFW 参数</span> | <span lang="en">d_model * d_ff * 3 (for SwiGLU gate, up, and down projections) * n_layers</span><br><span lang="zh-CN">d_model ** d_ff ** 3 (对应 SwiGLU 的门控、上投影和下投影) ** n_layers</span> | 8,192 * 8,192 * 3.5 * 3 * 80 = **56.3e9** |
| <span lang="en">Vocab params</span><br><span lang="zh-CN">词汇表参数</span> | <span lang="en">2 (input and output embeddings) * n_embeddings * d_model</span><br><span lang="zh-CN">2 (输入和输出嵌入) ** n_embeddings ** d_model</span> | 2 * 128,256 * 8,192 = **2.1e9** |
| <span lang="en">Attention params</span><br><span lang="zh-CN">注意力参数</span> | <span lang="en">n_layers * [ 2 (for q embedding and concatenated output projection) * d_model * n_heads * d_qkv + 2 (for k and v) * d_model * n_kv_heads * d_qkv]</span><br><span lang="zh-CN">n_layers ** [ 2 (用于 Q 投影及对拼接结果的输出投影) ** d_model ** n_heads ** d_qkv + 2 (用于 k 和 v) ** d_model ** n_kv_heads ** d_qkv]</span> | 80 * (2 * 8,192 * 64 * 128 + 2 * 8,192 * 8 * 128) = **12e9** |
|  |  | 56.3e9 + 2.1e9 + 12e9 = **70.4e9** |

<div class="bilingual-unit">

<div lang="en">

That's great! We get the number we expect. You'll notice as expected that the FFW parameters totally dominate the overall parameter count, although attention is non-trivial.

</div>

<div lang="zh-CN">

结果符合预期。前馈网络参数占了绝大部分，注意力参数也有相当大的占比。

</div>

</div>

<aside class="takeaway">

<div class="bilingual-unit">

<div lang="en">

**Takeaway**: The 3 big weight matrices in the MLP block are so much larger than all the other arrays in the Transformer that we can typically almost ignore all other parameters when reasoning about model memory or FLOPs. For LLaMA 3-70B, they represent 56B of 70B parameters.

</div>

<div lang="zh-CN">

**要点：** MLP 块中的 3 个权重矩阵比 Transformer 中的其他数组大得多。估算模型内存用量或 FLOPs 时，通常几乎可以忽略其他参数。在 LLaMA 3-70B 的 70B 个参数中，这些矩阵占了 56B。

</div>

</div>

</aside>

<div class="bilingual-unit">

<div lang="en">

Let's look at FLOPs now! *Remember the general rules for training from [Section 4](/posts/0269/).*

</div>

<div lang="zh-CN">

接下来估算 FLOPs。回顾一下[第 4 节](/posts/0269/)中的训练开销估算方法。

</div>

</div>

<div class="bilingual-unit">

<div lang="en">

**Question:** How many FLOPs does LLaMA-3 perform per token per training step? _This helps us determine how expensive the whole training process will be._

</div>

<div lang="zh-CN">

**问题：** 在每个训练步骤中，LLaMA-3 为每个 token 执行多少 FLOPs？知道这一数值，就能估算整个训练过程的计算开销。

</div>

</div>

<details>
<summary><span lang="en">Click here for the answer, once you&#x27;ve thought about it!</span> <span lang="zh-CN">想好后点击查看答案</span></summary>

<div class="bilingual-unit">

<div lang="en">

**Answer**: As shown in [Section 4](/posts/0269/), we do roughly $6 \cdot \text{param count}$ FLOPs per token, so here that's roughly `6 * 70e9 = 4.2e11` FLOPs / token. That's about half a TFLOP per token per step. Assuming we're compute-bound, this should take roughly `4.2e11 / 4.59E+14 = 1ms` on a single TPU v5p chip, assuming perfect FLOPs utilization.

</div>

<div lang="zh-CN">

**答案：** 如[第 4 节](/posts/0269/)所示，每个 token 需要约 $6 \cdot \text{param count}$ 次浮点运算，即 `6 * 70e9 = 4.2e11` FLOPs，每步每个 token 约半个 TFLOP。若运算受计算吞吐量限制，并且单块 TPU v5p 芯片的 FLOPs 利用率达到 100%，耗时约为 `4.2e11 / 4.59E+14 = 1ms`。

</div>

</div>

</details>

<div class="bilingual-unit">

<div lang="en">

**Question:** LLaMA 3 was trained for about 15 trillion tokens. How many FLOPs is that total?

</div>

<div lang="zh-CN">

**问题：** LLaMA 3 训练了大约 15 万亿个 token. 这总共是多少 FLOPs?

</div>

</div>

<details>
<summary><span lang="en">Click here for the answer, once you&#x27;ve thought about it!</span> <span lang="zh-CN">想好后点击查看答案</span></summary>

<div class="bilingual-unit">

<div lang="en">

**Answer**: That's easy, it's just `4.2e11 * 15e12 = 6.3e24 FLOPs` total. 6.3 yottaFLOPs. That's a lot! On a single TPU this would take `6.3e24 / 4.59E+14 = 435 years`. That's also a lot!

</div>

<div lang="zh-CN">

**答案：** 总运算量为 `4.2e11 * 15e12 = 6.3e24 FLOPs`，也就是 6.3 yottaFLOPs。在单块 TPU 上得算上 `6.3e24 / 4.59E+14 = 435 years`，也就是 435 年。

</div>

</div>

</details>

<div class="bilingual-unit">

<div lang="en">

**Question:** Let's say we wanted to train on a full TPU v5p pod with 16x20x28 = 8960 chips. How long would this take to train at 40% MFU in bfloat16, assuming we are compute-bound?

</div>

<div lang="zh-CN">

**问题：** 假设我们想在一个完整的 TPU v5p pod 上训练，该 pod 有 16x20x28 = 8960 个芯片. 在 bfloat16 中，以 40% MFU 进行训练需要多长时间，假设我们受计算限制？

</div>

</div>

<details>
<summary><span lang="en">Click here for the answer, once you&#x27;ve thought about it!</span> <span lang="zh-CN">想好后点击查看答案</span></summary>

<div class="bilingual-unit">

<div lang="en">

**Answer**: We know that each TPU v5p can perform 4.59e14 FLOPs / second. At 40% MFU, this will take about `T = 6.3e24 / (8960 * 4.59e14 * 0.4) = 3.8e6 seconds`. **This is about 44 days!** That's fairly reasonable, assuming we can actually achieve 40% MFU.

</div>

<div lang="zh-CN">

**答案：** 每块 TPU v5p 每秒可执行 4.59e14 FLOPs。假设模型 FLOPs 利用率（MFU）为 40%，耗时为 `T = 6.3e24 / (8960 * 4.59e14 * 0.4) = 3.8e6 seconds`，**约 44 天**。只要确实能做到 40% 的 MFU，这个耗时相当合理。

</div>

</div>

</details>

<div class="bilingual-unit">

<div lang="en">

**Question:** LLaMA 3-70B was pretrained with a batch size of about 4M tokens. How many TPUs do we need at minimum to train with this batch size? _You can assume bfloat16 parameters and float32 optimizer state, and that you checkpoint activations 2 times per layer (at the beginning of the layer and after attention)._

</div>

<div lang="zh-CN">

**问题：** LLaMA 3-70B 的预训练批次大小约为 4M 个 token。要用这么大的批次训练，至少需要多少块 TPU？假设参数使用 bfloat16，优化器状态使用 float32，并且每层保存两次激活检查点，分别在层的开头和注意力计算完成后。

</div>

</div>

<details>
<summary><span lang="en">Click here for the answer, once you&#x27;ve thought about it!</span> <span lang="zh-CN">想好后点击查看答案</span></summary>

<div class="bilingual-unit">

<div lang="en">

**Answer**: This question is primarily asking about memory usage, since that's the only strict constraint on available compute. During training, we have three primary uses of HBM: model parameters, optimizer state, and activation checkpoints. If we assume bfloat16 weights, float32 optimizer state, and a _very_ conservative activation checkpointing scheme (2 times per layer), we have:

</div>

<div lang="zh-CN">

**答案：** 这道题主要问内存用量，因为内存容量是计算规模的硬性约束。训练时，HBM 主要存放模型参数、优化器状态和激活检查点。假设权重使用 bfloat16，优化器状态使用 float32，并采用每层仅保存两次激活检查点的保守方案，所需内存如下。

</div>

</div>

<table><tbody>
<tr><th scope="row"><span lang="en">Params</span><br><span lang="zh-CN">参数</span></th><td>2 * 70GB</td><td>~140GB</td></tr>
<tr><th scope="row"><span lang="en">Optimizer State</span><br><span lang="zh-CN">优化器状态</span></th><td>8 * 70GB</td><td>~560GB</td></tr>
<tr><th scope="row"><span lang="en">Activation Checkpoints</span><br><span lang="zh-CN">激活检查点</span></th><td>2 * 8192 * 4e6 * 2 * 80</td><td>~10.5TB</td></tr>
<tr><th scope="row"><span lang="en">Total</span><br><span lang="zh-CN">总计</span></th><td></td><td>~11.2TB</td></tr>
</tbody></table>

<div class="bilingual-unit">

<div lang="en">

The total here is about 11.2TB. You notice that activation checkpointing strongly dominates the memory picture, even with a very conservative checkpointing scheme. We could technically go to 1 checkpoint per layer, or do microbatching, but this is a reasonable picture. With these assumptions, since each TPU v5p has 96GB of HBM, we need `11.2e12 / 96e9 = 117` TPUs. That's not very much actually!

</div>

<div lang="zh-CN">

总共约 11.2TB。即使采用保守的检查点策略，激活检查点仍占用了绝大部分内存。还可以把每层的检查点减到一次，或将批次拆成微批次，不过上述估算已经足以说明问题。按每块 TPU v5p 带有 96GB HBM 计算，需要 `11.2e12 / 96e9 = 117` 块 TPU。其实用不了多少！

</div>

</div>

<div class="bilingual-unit">

<div lang="en">

*Why wouldn't we do this?* Well, because it would take us `44 days * 8960 / 117 = 3369 days` to train. That's nearly ten years. **That's a lot.** Still, this makes it clear that we're using these large clusters not because we're bound by memory but rather because we need the extra FLOPs. Also, since we're checkpointing so infrequently, we're doing close to 8ND FLOPs instead of 6ND.

</div>

<div lang="zh-CN">

为什么不就用这些芯片训练？因为训练要用 `44 days * 8960 / 117 = 3369 days`，接近十年。大集群提供的主要是额外算力。由于这个方案的检查点保存得很少，所需运算量接近 8ND FLOPs，高于通常的 6ND。

</div>

</div>

</details>

<div class="bilingual-unit">

<div lang="en">

**Question:** Under the same assumptions as the question above, if we use 8960 TPU v5p chips, how much memory will we use per-chip?

</div>

<div lang="zh-CN">

**问题：** 在与上述问题相同的假设下，如果我们使用 8960 个 TPU v5p 芯片，我们每个芯片将使用多少内存？

</div>

</div>

<details>
<summary><span lang="en">Click here for the answer, once you&#x27;ve thought about it!</span> <span lang="zh-CN">想好后点击查看答案</span></summary>

<div class="bilingual-unit">

<div lang="en">

**Answer**: Our total memory is still about 11.2TB, so per-chip we'll be using about 1.3GB per chip, which is basically nothing. If we did much more aggressive checkpointing, e.g. 12 checkpoints per layer, we'd still only be at 8GB per chip. We're nowhere near being memory bound during training at these scales.

</div>

<div lang="zh-CN">

**答案：** 内存总量仍约为 11.2TB，每块芯片约分摊 1.3GB。即使大幅增加检查点，比如每层保存 12 次，每块芯片也只用约 8GB。在这样的训练规模下，内存容量远未构成限制。

</div>

</div>

</details>

<aside class="takeaway">

<div class="bilingual-unit">

<div lang="en">

**Takeaways**: It is technically possible to train even very large models on very small topologies, with the caveat that they will likely take a long time. Being able to calculate the total FLOPs of a training run allows us to ballpark its training time by assuming a modest MFU and a known topology.

</div>

<div lang="zh-CN">

**要点：** 即使拓扑很小，技术上也可以训练很大的模型，只是训练很可能耗时很久。知道训练所需的总 FLOPs 后，便可根据给定的拓扑和保守的 MFU 假设粗略估算训练耗时。

</div>

</div>

</aside>

<h3 id="how-to-shard-llama-3-70b-for-training">How to shard LLaMA 3-70B for training<span class="heading-zh" lang="zh-CN">如何为 LLaMA 3-70B 的训练做分片</span></h3>

<div class="bilingual-unit">

<div lang="en">

Let's stick to our setting from above and say we want to train LLaMA 3-70B with 4M token batch size (1024 sequences of length 4096 per batch) on a TPU v5p pod of 8960 chips. Let's discuss what the best sharding strategy is for this model.

</div>

<div lang="zh-CN">

沿用上述配置，在由 8960 块芯片组成的 TPU v5p pod 上训练 LLaMA 3-70B，每批 4M 个 token，由 1024 条长度为 4096 的序列组成。怎样分片最合适？

</div>

</div>

<div class="bilingual-unit">

<div lang="en">

**Question:** Under the assumptions above, can we train our model with FSDP alone? To start, let's say we can't do any sequence/context parallelism. _This should be the first idea you have, since it's simple and will introduce no extra communication if it works._

</div>

<div lang="zh-CN">

**问题：** 在上述假设下，能只用 FSDP 训练模型吗？先假设不能做序列并行或上下文并行。这应该是第一个考虑的办法：配置简单，可行时也没有额外的通信开销。

</div>

</div>

<details>
<summary><span lang="en">Click here for the answer, once you&#x27;ve thought about it!</span> <span lang="zh-CN">想好后点击查看答案</span></summary>

<div class="bilingual-unit">

<div lang="en">

**Answer**: This answer will be a little pedantic. As noted above, LLaMA 3-70B is initially trained with sequences of length 4K, so the batch size of 4M tokens gives us a *sequence batch size* of 1024. That means we can only really do pure data parallelism/FSDP up to 1024 chips _because that's how many sequences we have to do data parallelism over_. So the answer in the simple sense of "fully data parallelism with no extra communication" is no. The next question will answer a slightly less pedantic version of this.

</div>

<div lang="zh-CN">

**答案：** LLaMA 3-70B 在训练初期使用长 4K 的序列，每批 4M 个 token，所以每批有 1024 条序列。可做数据并行的序列只有这么多，因此纯数据并行或 FSDP 最多只能用 1024 块芯片。按完全数据并行且不引入额外通信的条件，只用 FSDP 行不通。下一题会放宽这个条件。

</div>

</div>

</details>

<div class="bilingual-unit">

<div lang="en">

**Question:** Let's relax the requirement of not doing any sequence sharding. If we allow ourselves to do FSDP over both the batch _and_ sequence axes, can we train LLaMA 3-70B with only FSDP on 8960 chips?

</div>

<div lang="zh-CN">

**问题：** 放宽禁止序列分片的约束。如果允许同时沿**批次轴和序列轴**做 FSDP，能否仅凭 FSDP 在 8960 块芯片上训练 LLaMA 3-70B？

</div>

</div>

<details>
<summary><span lang="en">Click here for the answer, once you&#x27;ve thought about it!</span> <span lang="zh-CN">想好后点击查看答案</span></summary>

<div class="bilingual-unit">

<div lang="en">

**Answer**: Now that we're allowing ourselves to do sequence/context parallelism as well, we can scale up way more. First let's calculate our per-device batch size. If we do 8960-way FSDP, we end with a per-TPU batch size of `4 * 1024 * 1024 / 8960 = 468 tokens`. We know from the previous section that we become ICI-bound by FSDP when $\text{per device batch size} < 2550 / M_X$. Since we can dedicate 3 axes here with a full 3D pod, this would give us a lower bound of 850, which we're well below. **So the answer is no, even with 3 axes. We would be solidly communication-bound.**

</div>

<div lang="zh-CN">

**答案：** 有了序列并行（也称上下文并行），就可以扩展到更多芯片。先算每台设备的批次大小：8960 路 FSDP 会给每块 TPU 分配 `4 * 1024 * 1024 / 8960 = 468 tokens`。根据上一节的分析，若满足 $\text{per device batch size} < 2550 / M_X$，FSDP 就会受到 ICI 带宽限制。在完整的三维 pod 中可用三条轴，得到的阈值是 850，而 468 远低于该阈值。**所以即便用满三条轴，通信仍会成为瓶颈。**

</div>

</div>

</details>

<div class="bilingual-unit">

<div lang="en">

**Question:** Now let's look at mixed tensor parallelism and FSDP. Does there exist some combination that lets us remain compute-bound? What amount of FSDP and tensor parallelism should we do if so?

</div>

<div lang="zh-CN">

**问题：** 现在让我们看看混合张量并行和 FSDP. 是否存在某种组合能让我们保持受计算限制？如果是，我们应该进行多少 FSDP 和张量并行？

</div>

</div>

<details>
<summary><span lang="en">Click here for the answer, once you&#x27;ve thought about it!</span> <span lang="zh-CN">想好后点击查看答案</span></summary>

<div class="bilingual-unit">

<div lang="en">

**Answer**: First let's check to see if this will even fit. We know that we'll be comms-bound if our per-chip batch size is less than $2550^2 / 2F = 113$. As we saw above, we're slightly above this. So that's great! Now to pick the optimal amount of FSDP, we can use the formula

</div>

<div lang="zh-CN">

**答案**: 首先让我们检查一下这是否可行. 我们知道，如果我们每个芯片的批次大小小于 $2550^2 / 2F = 113$, 我们就会受通信限制. 正如我们上面看到的，我们略高于这个值. 所以这很棒！现在要选择最佳的 FSDP 数量，我们可以使用公式

</div>

</div>

$$
X_{opt} = \sqrt{\frac{2BN}{F}} = \sqrt{\frac{2 \cdot 4.19e6 \cdot 8960}{28672}} = 1618
$$

<div class="bilingual-unit">

<div lang="en">

Rounding to a reasonable multiple of 2, that gives us roughly 2048-way FSDP and 4-way tensor parallelism. That should work well!

</div>

<div lang="zh-CN">

取一个合适的 2 的倍数，得到约 2048 路 FSDP 和 4 路张量并行。这个配置应该可行。

</div>

</div>

</details>

<aside class="takeaway">

<div class="bilingual-unit">

<div lang="en">

**Takeaways**: We can train LLaMA-3 with a 4M token batch size on a full TPU v5p pod with a mixture of data parallelism (1024-way), sequence parallelism (2-way), and tensor parallelism (4-way) without being communication-bound. We will be comms-bound if we try to do pure FSDP or FSDP + sequence parallelism. The equations we've cooked up in the previous section are very practical.

</div>

<div lang="zh-CN">

**要点**: 我们可以用 4M token 的批次大小，在一个完整的 TPU v5p pod 上，混合使用数据并行 (1024 路), 序列并行 (2 路) 和张量并行 (4 路) 来训练 LLaMA-3, 而不受通信限制. 如果我们尝试纯 FSDP 或 FSDP + 序列并行，我们将受通信限制. 我们在上一节中提出的方程非常实用.

</div>

</div>

</aside>

## Worked Problems｜练习题

<div class="bilingual-unit">

<div lang="en">

**Question 1 [Scaling LLaMA 70B to more chips]:** say we want to train LLaMA 3-70B on 4 pods with the same batch size. What parallelism scheme would we use? Would we be compute or communication bound? Roughly how long would it take to train? *Make sure to use the correct roofline bound.*

</div>

<div lang="zh-CN">

**问题 1 [扩展 LLaMA 70B 到更多芯片]:** 假设我们想用相同的批次大小在 4 个 pod 上训练 LLaMA 3-70B. 我们会使用什么并行方案？我们会受计算限制还是通信限制？训练大约需要多长时间？**确保使用正确的屋顶线限制.**

</div>

</div>

<div class="bilingual-unit">

<div lang="en">

**Question 2 [LLaMA 405B]:**

</div>

<div lang="zh-CN">

**问题 2 [LLaMA 405B]:**

</div>

</div>

<div class="bilingual-unit">

<div lang="en">

(a) Using the LLaMA 3-405B [config](https://huggingface.co/NousResearch/Hermes-3-Llama-3.1-405B/blob/main/config.json) (a gated model, so you may need to log in and request access to view it), write a table with all the key hyperparameters as above. How many total parameters does this model have? How many FLOPs per training step? How many FLOPs do we perform if we train for 15T tokens?

</div>

<div lang="zh-CN">

(a) 使用 LLaMA 3-405B 的[配置](https://huggingface.co/NousResearch/Hermes-3-Llama-3.1-405B/blob/main/config.json)，仿照上文列出所有关键超参数。该模型限制访问，你可能需要登录并申请权限。这个模型共有多少参数？每个训练步骤需要多少 FLOPs？用 15T 个 token 训练总共需要多少 FLOPs？

</div>

</div>

<div class="bilingual-unit">

<div lang="en">

(b) Assume we want to train on 8 TPU v5p pods. What parallelism scheme would we use? How long would training take? Would we be compute or comms bound?

</div>

<div lang="zh-CN">

(b) 假设我们想在 8 个 TPU v5p pod 上进行训练. 我们会使用什么并行方案？训练需要多长时间？会受计算限制还是通信限制？

</div>

</div>

<h3 class="next-section">

<div class="bilingual-unit">

<div lang="en">

That's all for Section 6. For Section 7, about Transformer inference, click [here](/posts/0272/).

</div>

<div lang="zh-CN">

第 6 节到此结束. 第 7 节，关于 Transformer 推理，点击 [这里](/posts/0272/).

</div>

</div>

</h3>

## References｜参考文献

1. <a id="reference-llama3"></a>The Llama 3 herd of models. Grattafiori, Aaron and Dubey, Abhimanyu and Jauhri, Abhinav and Pandey, Abhinav and Kadian, Abhishek and Al-Dahle, Ahmad and Letman, Aiesha and Mathur, Akhil and Schelten, Alan and Vaughan, Alex and Yang, Amy and Fan, Angela and Goyal, Anirudh and Hartshorn, Anthony and Yang, Aobo and Mitra, Archi and Sravankumar, Archie and Korenev, Artem and Hinsvark, Arthur and Rao, Arun and Zhang, Aston and Rodriguez, Aurelien and Gregerson, Austen and Spataru, Ava and Roziere, Baptiste and Biron, Bethany and Tang, Binh and Chern, Bobbie and Caucheteux, Charlotte and Nayak, Chaya and Bi, Chloe and Marra, Chris and McConnell, Chris and Keller, Christian and Touret, Christophe and Wu, Chunyang and Wong, Corinne and Ferrer, Cristian Canton and Nikolaidis, Cyrus and Allonsius, Damien and Song, Daniel and Pintz, Danielle and Livshits, Danny and Wyatt, Danny and Esiobu, David and Choudhary, Dhruv and Mahajan, Dhruv and Garcia-Olano, Diego and Perino, Diego and Hupkes, Dieuwke and Lakomkin, Egor and AlBadawy, Ehab and Lobanova, Elina and Dinan, Emily and Smith, Eric Michael and Radenovic, Filip and Guzmán, Francisco and Zhang, Frank and Synnaeve, Gabriel and Lee, Gabrielle and Anderson, Georgia Lewis and Thattai, Govind and Nail, Graeme and Mialon, Gregoire and Pang, Guan and Cucurell, Guillem and Nguyen, Hailey and Korevaar, Hannah and Xu, Hu and Touvron, Hugo and Zarov, Iliyan and Ibarra, Imanol Arrieta and Kloumann, Isabel and Misra, Ishan and Evtimov, Ivan and Zhang, Jack and Copet, Jade and Lee, Jaewon and Geffert, Jan and Vranes, Jana and Park, Jason and Mahadeokar, Jay and Shah, Jeet and van der Linde, Jelmer and Billock, Jennifer and Hong, Jenny and Lee, Jenya and Fu, Jeremy and Chi, Jianfeng and Huang, Jianyu and Liu, Jiawen and Wang, Jie and Yu, Jiecao and Bitton, Joanna and Spisak, Joe and Park, Jongsoo and Rocca, Joseph and Johnstun, Joshua and Saxe, Joshua and Jia, Junteng and Alwala, Kalyan Vasuden and Prasad, Karthik and Upasani, Kartikeya and Plawiak, Kate and Li, Ke and Heafield, Kenneth and Stone, Kevin and El-Arini, Khalid and Iyer, Krithika and Malik, Kshitiz and Chiu, Kuenley and Bhalla, Kunal and Lakhotia, Kushal and Rantala-Yeary, Lauren and van der Maaten, Laurens and Chen, Lawrence and Tan, Liang and Jenkins, Liz and Martin, Louis and Madaan, Lovish and Malo, Lubo and Blecher, Lukas and Landzaat, Lukas and de Oliveira, Luke and Muzzi, Madeline and Pasupuleti, Mahesh and Singh, Mannat and Paluri, Manohar and Kardas, Marcin and Tsimpoukelli, Maria and Oldham, Mathew and Rita, Mathieu and Pavlova, Maya and Kambadur, Melanie and Lewis, Mike and Si, Min and Singh, Mitesh Kumar and Hassan, Mona and Goyal, Naman and Torabi, Narjes and Bashlykov, Nikolay and Bogoychev, Nikolay and Chatterji, Niladri and Zhang, Ning and Duchenne, Olivier and Çelebi, Onur and Alrassy, Patrick and Zhang, Pengchuan and Li, Pengwei and Vasic, Petar and Weng, Peter and Bhargava, Prajjwal and Dubal, Pratik and Krishnan, Praveen and Koura, Punit Singh and Xu, Puxin and He, Qing and Dong, Qingxiao and Srinivasan, Ragavan and Ganapathy, Raj and Calderer, Ramon and Cabral, Ricardo Silveira and Stojnic, Robert and Raileanu, Roberta and Maheswari, Rohan and Girdhar, Rohit and Patel, Rohit and Sauvestre, Romain and Polidoro, Ronnie and Sumbaly, Roshan and Taylor, Ross and Silva, Ruan and Hou, Rui and Wang, Rui and Hosseini, Saghar and Chennabasappa, Sahana and Singh, Sanjay and Bell, Sean and Kim, Seohyun Sonia and Edunov, Sergey and Nie, Shaoliang and Narang, Sharan and Raparthy, Sharath and Shen, Sheng and Wan, Shengye and Bhosale, Shruti and Zhang, Shun and Vandenhende, Simon and Batra, Soumya and Whitman, Spencer and Sootla, Sten and Collot, Stephane and Gururangan, Suchin and Borodinsky, Sydney and Herman, Tamar and Fowler, Tara and Sheasha, Tarek and Georgiou, Thomas and Scialom, Thomas and Speckbacher, Tobias and Mihaylov, Todor and Xiao, Tong and Karn, Ujjwal and Goswami, Vedanuj and Gupta, Vibhor and Ramanathan, Vignesh and Kerkez, Viktor and Gonguet, Vincent and Do, Virginie and Vogeti, Vish and Albiero, Vítor and Petrovic, Vladan and Chu, Weiwei and Xiong, Wenhan and Fu, Wenyin and Meers, Whitney and Martinet, Xavier and Wang, Xiaodong and Wang, Xiaofang and Tan, Xiaoqing Ellen and Xia, Xide and Xie, Xinfeng and Jia, Xuchao and Wang, Xuewei and Goldschlag, Yaelle and Gaur, Yashesh and Babaei, Yasmine and Wen, Yi and Song, Yiwen and Zhang, Yuchen and Li, Yue and Mao, Yuning and Coudert, Zacharie Delpierre and Yan, Zheng and Chen, Zhengxing and Papakipos, Zoe and Singh, Aaditya and Srivastava, Aayushi and Jain, Abha and Kelsey, Adam and Shajnfeld, Adam and Gangidi, Adithya and Victoria, Adolfo and Goldstand, Ahuva and Menon, Ajay and Sharma, Ajay and Boesenberg, Alex and Baevski, Alexei and Feinstein, Allie and Kallet, Amanda and Sangani, Amit and Teo, Amos and Yunus, Anam and Lupu, Andrei and Alvarado, Andres and Caples, Andrew and Gu, Andrew and Ho, Andrew and Poulton, Andrew and Ryan, Andrew and Ramchandani, Ankit and Dong, Annie and Franco, Annie and Goyal, Anuj and Saraf, Aparajita and Chowdhury, Arkabandhu and Gabriel, Ashley and Bharambe, Ashwin and Eisenman, Assaf and Yazdan, Azadeh and James, Beau and Maurer, Ben and Leonhardi, Benjamin and Huang, Bernie and Loyd, Beth and De Paola, Beto and Paranjape, Bhargavi and Liu, Bing and Wu, Bo and Ni, Boyu and Hancock, Braden and Wasti, Bram and Spence, Brandon and Stojkovic, Brani and Gamido, Brian and Montalvo, Britt and Parker, Carl and Burton, Carly and Mejia, Catalina and Liu, Ce and Wang, Changhan and Kim, Changkyu and Zhou, Chao and Hu, Chester and Chu, Ching-Hsiang and Cai, Chris and Tindal, Chris and Feichtenhofer, Christoph and Gao, Cynthia and Civin, Damon and Beaty, Dana and Kreymer, Daniel and Li, Daniel and Adkins, David and Xu, David and Testuggine, Davide and David, Delia and Parikh, Devi and Liskovich, Diana and Foss, Didem and Wang, Dingkang and Le, Duc and Holland, Dustin and Dowling, Edward and Jamil, Eissa and Montgomery, Elaine and Presani, Eleonora and Hahn, Emily and Wood, Emily and Le, Eric-Tuan and Brinkman, Erik and Arcaute, Esteban and Dunbar, Evan and Smothers, Evan and Sun, Fei and Kreuk, Felix and Tian, Feng and Kokkinos, Filippos and Ozgenel, Firat and Caggioni, Francesco and Kanayet, Frank and Seide, Frank and Florez, Gabriela Medina and Schwarz, Gabriella and Badeer, Gada and Swee, Georgia and Halpern, Gil and Herman, Grant and Sizov, Grigory and Guangyi and Zhang and Lakshminarayanan, Guna and Inan, Hakan and Shojanazeri, Hamid and Zou, Han and Wang, Hannah and Zha, Hanwen and Habeeb, Haroun and Rudolph, Harrison and Suk, Helen and Aspegren, Henry and Goldman, Hunter and Zhan, Hongyuan and Damlaj, Ibrahim and Molybog, Igor and Tufanov, Igor and Leontiadis, Ilias and Veliche, Irina-Elena and Gat, Itai and Weissman, Jake and Geboski, James and Kohli, James and Lam, Janice and Asher, Japhet and Gaya, Jean-Baptiste and Marcus, Jeff and Tang, Jeff and Chan, Jennifer and Zhen, Jenny and Reizenstein, Jeremy and Teboul, Jeremy and Zhong, Jessica and Jin, Jian and Yang, Jingyi and Cummings, Joe and Carvill, Jon and Shepard, Jon and McPhie, Jonathan and Torres, Jonathan and Ginsburg, Josh and Wang, Junjie and Wu, Kai and U, Kam Hou and Saxena, Karan and Khandelwal, Kartikay and Zand, Katayoun and Matosich, Kathy and Veeraraghavan, Kaushik and Michelena, Kelly and Li, Keqian and Jagadeesh, Kiran and Huang, Kun and Chawla, Kunal and Huang, Kyle and Chen, Lailin and Garg, Lakshya and A, Lavender and Silva, Leandro and Bell, Lee and Zhang, Lei and Guo, Liangpeng and Yu, Licheng and Moshkovich, Liron and Wehrstedt, Luca and Khabsa, Madian and Avalani, Manav and Bhatt, Manish and Mankus, Martynas and Hasson, Matan and Lennie, Matthew and Reso, Matthias and Groshev, Maxim and Naumov, Maxim and Lathi, Maya and Keneally, Meghan and Liu, Miao and Seltzer, Michael L and Valko, Michal and Restrepo, Michelle and Patel, Mihir and Vyatskov, Mik and Samvelyan, Mikayel and Clark, Mike and Macey, Mike and Wang, Mike and Hermoso, Miquel Jubert and Metanat, Mo and Rastegari, Mohammad and Bansal, Munish and Santhanam, Nandhini and Parks, Natascha and White, Natasha and Bawa, Navyata and Singhal, Nayan and Egebo, Nick and Usunier, Nicolas and Mehta, Nikhil and Laptev, Nikolay Pavlovich and Dong, Ning and Cheng, Norman and Chernoguz, Oleg and Hart, Olivia and Salpekar, Omkar and Kalinli, Ozlem and Kent, Parkin and Parekh, Parth and Saab, Paul and Balaji, Pavan and Rittner, Pedro and Bontrager, Philip and Roux, Pierre and Dollar, Piotr and Zvyagina, Polina and Ratanchandani, Prashant and Yuvraj, Pritish and Liang, Qian and Alao, Rachad and Rodriguez, Rachel and Ayub, Rafi and Murthy, Raghotham and Nayani, Raghu and Mitra, Rahul and Parthasarathy, Rangaprabhu and Li, Raymond and Hogan, Rebekkah and Battey, Robin and Wang, Rocky and Howes, Russ and Rinott, Ruty and Mehta, Sachin and Siby, Sachin and Bondu, Sai Jayesh and Datta, Samyak and Chugh, Sara and Hunt, Sara and Dhillon, Sargun and Sidorov, Sasha and Pan, Satadru and Mahajan, Saurabh and Verma, Saurabh and Yamamoto, Seiji and Ramaswamy, Sharadh and Lindsay, Shaun and Lindsay, Shaun and Feng, Sheng and Lin, Shenghao and Zha, Shengxin Cindy and Patil, Shishir and Shankar, Shiva and Zhang, Shuqiang and Zhang, Shuqiang and Wang, Sinong and Agarwal, Sneha and Sajuyigbe, Soji and Chintala, Soumith and Max, Stephanie and Chen, Stephen and Kehoe, Steve and Satterfield, Steve and Govindaprasad, Sudarshan and Gupta, Sumit and Deng, Summer and Cho, Sungmin and Virk, Sunny and Subramanian, Suraj and Choudhury, Sy and Goldman, Sydney and Remez, Tal and Glaser, Tamar and Best, Tamara and Koehler, Thilo and Robinson, Thomas and Li, Tianhe and Zhang, Tianjun and Matthews, Tim and Chou, Timothy and Shaked, Tzook and Vontimitta, Varun and Ajayi, Victoria and Montanez, Victoria and Mohan, Vijai and Kumar, Vinay Satish and Mangla, Vishal and Ionescu, Vlad and Poenaru, Vlad and Mihailescu, Vlad Tiberiu and Ivanov, Vladimir and Li, Wei and Wang, Wenchen and Jiang, Wenwen and Bouaziz, Wes and Constable, Will and Tang, Xiaocheng and Wu, Xiaojian and Wang, Xiaolan and Wu, Xilun and Gao, Xinbo and Kleinman, Yaniv and Chen, Yanjun and Hu, Ye and Jia, Ye and Qi, Ye and Li, Yenda and Zhang, Yilin and Zhang, Ying and Adi, Yossi and Nam, Youngjin and Yu and Wang and Zhao, Yu and Hao, Yuchen and Qian, Yundi and Li, Yunlu and He, Yuzi and Rait, Zach and DeVito, Zachary and Rosnbrick, Zef and Wen, Zhaoduo and Yang, Zhenyu and Zhao, Zhiwei and Ma, Zhiyu. 2024.

[BibTeX](/scaling-book-assets/assets/bibliography/main.bib)
