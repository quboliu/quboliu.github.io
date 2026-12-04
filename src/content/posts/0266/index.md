---
author: "Jacob Austin, Sholto Douglas, Roy Frostig, Anselm Levskaya, Charlie Chen, Sharad Vikram, Federico Lebron, Peter Choy, Vinay Ramasesh, Albert Webson, Reiner Pope"
pubDatetime: 2026-12-05T02:00:00+08:00
timezone: "Asia/Shanghai"
contentType: "repost"
area: "ai-and-agents"
featured: false
draft: false
lang: "zh-CN"
title: "All About Rooflines｜详解屋顶线模型"
description: "在硬件上运行算法时，运算速度（操作／秒）、数据传输带宽（字节／秒）和可用内存容量（字节）都会限制算法的性能。这些屋顶线约束让我们可以估算给定计算的耗时上限和下限。"
bilingual: true
tags: ["转载", "模型扩展", "TPU", "JAX"]
---

<aside class="source-note">

- [Google DeepMind · All About Rooflines](https://jax-ml.github.io/scaling-book/roofline/) · 2025-02-04
- © 2025 Google LLC · [MIT License](/scaling-book-assets/LICENSE.txt)

</aside>

## Where Does the Time Go?｜时间都去哪儿了？

<div class="bilingual-unit">

<div lang="en">

Let's start with an extremely simple question: *why does an algorithm take 50ms instead of 50s or 5ms*? What is actually happening within the model that takes substantial time and how long should we expect it to take?

</div>

<div lang="zh-CN">

让我们从一个极其简单的问题开始：**为什么一个算法需要 50 毫秒而不是 50 秒或 5 毫秒**? 模型内部到底发生了什么耗费了大量时间，我们应该期望它花费多长时间？

</div>

</div>

<div class="bilingual-unit">

<div lang="en">

**Computation:** A deep learning model is effectively a bunch of matrix multiplications, each composed of floating-point multiplication and addition 'operations' (FLOPs). Our accelerator speed determines how long these take to compute:

</div>

<div lang="zh-CN">

**计算：** 深度学习模型实际上是一堆矩阵乘法，每个都由浮点乘法和加法“操作” (FLOPs) 组成. 我们的加速器速度决定了这些计算需要多长时间：

</div>

</div>

$$
\begin{equation}
T_\text{math} = \frac{\text{Computation FLOPs}}{\text{Accelerator FLOPs/s}}
\end{equation}
$$

<div class="bilingual-unit">

<div lang="en">

For instance, an NVIDIA H100 can perform about 9.89e14 bfloat16[^book-1] FLOPs/s while a TPU v6e can perform 9.1e14 FLOPs/s.[^book-2] That means doing 1e12 FLOPs on an H100 will take (roughly) `1e12 / 9.89e14 = 1.01ms` and `1e12 / 9.1e14 = 1.1ms` on a TPU v6e.[^book-3]

</div>

<div lang="zh-CN">

例如，一块 NVIDIA H100 每秒可以执行约 9.89e14 次 bfloat16<sup><a href="#user-content-fn-book-1" aria-label="注 1">1</a></sup> FLOPs, 而一个 TPU v6e 每秒可以执行 9.1e14 次 FLOPs.<sup><a href="#user-content-fn-book-2" aria-label="注 2">2</a></sup> 这意味着在 H100 上执行 1e12 次 FLOPs 大约需要 `1e12 / 9.89e14 = 1.01ms`, 在 TPU v6e 上需要 `1e12 / 9.1e14 = 1.1ms`.<sup><a href="#user-content-fn-book-3" aria-label="注 3">3</a></sup>

</div>

</div>

<div class="bilingual-unit">

<div lang="en">

**Communication within a chip:** *Within an accelerator*, tensors need to be transferred between accelerator memory (HBM) and the compute cores. You'll see the bandwidth of this link referred to as "HBM bandwidth".[^book-4] On an H100, [this is about 3.35TB/s](https://www.nvidia.com/en-us/data-center/h100/) and on TPU v6e [this is about 1.6TB/s](https://cloud.google.com/tpu/docs/v6e).

</div>

<div lang="zh-CN">

**芯片内通信：** **在加速器内部**, 张量需要在片上内存 (HBM) 和计算核心之间传输. 你会看到这条链路的带宽被称为“HBM 带宽”.<sup><a href="#user-content-fn-book-4" aria-label="注 4">4</a></sup> 在 H100 上，[这大约是 3.35TB/s](https://www.nvidia.com/en-us/data-center/h100/), 在 TPU v6e 上 [这大约是 1.6TB/s](https://cloud.google.com/tpu/docs/v6e).

</div>

</div>

<div class="bilingual-unit">

<div lang="en">

**Communication between chips:**  When we distribute a model *across* multiple accelerators, tensors frequently need to be transferred between them. There are often a few options for this on our hardware (ICI, DCN, and PCIe), each with different bandwidths.

</div>

<div lang="zh-CN">

**芯片间通信：** 当我们将模型**分布在多个加速器上**时，张量经常需要在它们之间传输. 我们的硬件上通常有几种选择 (ICI, DCN 和 PCIe), 每种都有不同的带宽.

</div>

</div>

<div class="bilingual-unit">

<div lang="en">

Whether the communication is within a chip or between chips, we measure this in bytes/s and estimate the total communication time with:

</div>

<div lang="zh-CN">

无论通信是在芯片内部还是芯片之间，我们都以字节/秒为单位进行测量，并用以下公式估算总通信时间：

</div>

</div>

$$
\begin{equation}
T_\text{comms} = \frac{\text{Communication Bytes}}{\text{Network/Memory Bandwidth Bytes/s}}
\end{equation}
$$

<div class="bilingual-unit">

<div lang="en">

Typically (but not always), computation within a single chip can be overlapped with communication within a chip and between chips. This means **we can lower-bound training and inference time by using the maximum of computation and communication time**. We can also **upper-bound with their sum**. In practice, we optimize against the maximum as the algebra is simpler and we can usually come close to this bound by overlapping our communication and computation. If we optimize with the maximum in mind then the lower and upper bounds differ by at most a factor of 2 since $T_\text{math} + T_\text{comms} \leq 2 * \max(T_\text{math}, T_\text{comms})$. We then increase accuracy beyond this by modeling 'overlap regions' and overheads, which can be informed by profiling your specific model and target system.

</div>

<div lang="zh-CN">

通常 (但并非总是), 单个芯片内的计算可以与芯片内和芯片间的通信重叠. 这意味着**我们可以通过使用计算和通信时间的最大值来为训练和推理时间设定下限**. 我们也可以**用它们的和来设定上限**. 在实践中，我们针对最大值进行优化，因为代数更简单，而且我们通常可以通过重叠通信和计算来接近这个界限. 如果我们以最大值为目标进行优化，那么下限和上限最多相差 2 倍，因为 $T_\text{math} + T_\text{comms} \leq 2 * \max(T_\text{math}, T_\text{comms})$. 然后，我们通过对“重叠区域”和开销进行建模来提高精度，这可以通过分析你的特定模型和目标系统来获得信息.

</div>

</div>

$$
\begin{equation}
T_\text{lower}=\max(T_\text{math}, T_\text{comms})
\end{equation}
$$

$$
\begin{equation}
T_\text{upper} = T_\text{math} + T_\text{comms}
\end{equation}
$$

<div class="bilingual-unit">

<div lang="en">

If we assume we can perfectly overlap communication and computation, when $T_\text{math} > T_\text{comms}$, we see full utilization from our hardware. We call this being "compute-bound". When $T_\text{comms} > T_\text{math}$, we tend to be "communication-bound"[^book-5] and at least some fraction of our accelerator FLOPs/s is wasted waiting for data to be passed around. One way to tell if an operation will be compute or communication-bound is to look at its "**arithmetic intensity**" or "**operational intensity**".

</div>

<div lang="zh-CN">

如果我们假设可以完美地重叠通信和计算，当 $T_\text{math} > T_\text{comms}$ 时，我们可以看到硬件的完全利用. 我们称之为“受计算限制”. 当 $T_\text{comms} > T_\text{math}$ 时，我们往往是“受通信限制”<sup><a href="#user-content-fn-book-5" aria-label="注 5">5</a></sup>，至少有一部分加速器的 FLOPs/s 被浪费在等待数据传输上. 判断一个操作是受计算限制还是受通信限制的一种方法是看它的“**算术强度**”或“**操作强度**”.

</div>

</div>

<div class="bilingual-unit">

<div lang="en">

**Definition:** the arithmetic intensity of an algorithm is given by the ratio of the total FLOPs it performs to the number of bytes it needs to communicate — either within a chip or between chips.

</div>

<div lang="zh-CN">

**定义：** 算法的算术强度由其执行的总 FLOPs 与其需要通信的字节数之比给出 —— 无论是在芯片内部还是芯片之间.

</div>

</div>

$$
\begin{equation}
\text{Arithmetic Intensity} = \frac{\text{Computation FLOPs}}{\text{Communication Bytes}}
\end{equation}
$$

<div class="bilingual-unit">

<div lang="en">

Arithmetic intensity measures the "FLOPs per byte" of a given operation. To a first order, when our arithmetic intensity is high, $T_\text{math}$ is large compared to $T_\text{comms}$ and we typically use most of the available FLOPs. When the opposite is true, we spend more time on comms and waste FLOPs. The point where this crossover happens is the "peak arithmetic intensity" of our hardware, the ratio of peak accelerator FLOPs/s to accelerator bandwidth.

</div>

<div lang="zh-CN">

算术强度衡量给定操作的“每字节 FLOPs”. 初步来看，当我们的算术强度高时，$T_\text{math}$ 相对于 $T_\text{comms}$ 较大，我们通常会使用大部分可用的 FLOPs. 当情况相反时，我们在通信上花费更多时间并浪费 FLOPs. 这种交叉发生的点是我们硬件的“峰值算术强度”，即峰值加速器 FLOPs/s 与加速器带宽之比.

</div>

</div>

$$
\begin{align*}
T_\text{math} > T_\text{comms} \Leftrightarrow \frac{\text{Computation FLOPs}} {\text{Accelerator FLOPs/s}} > \frac{\text{Communication Bytes}}{\text{Bandwidth Bytes/s}} & \\[0.5em]
\Leftrightarrow \frac{\text{Computation FLOPs}}{\text{Communication Bytes}} > \frac{\text{Accelerator FLOPs/s}}{\text{Bandwidth Bytes/s}} & \\[0.5em]
\Leftrightarrow \text{Intensity}(\text{Computation}) > \text{Intensity}(\text{Accelerator}) & \\
\end{align*}
$$

<div class="bilingual-unit">

<div lang="en">

The quantity $\text{Intensity}(\text{Accelerator})$ is the arithmetic intensity at which our accelerator achieves its peak FLOPs/s. **For the TPU v5e MXU, this is about 240 FLOPs/byte**, since the TPU can perform `1.97e14` FLOPs/s and load `8.2e11` bytes/s from HBM.[^book-6] That means if an algorithm has a lower arithmetic intensity than 240 FLOPs/byte, it will be bound by byte loading and thus we won't make good use of our hardware.[^book-7] Let's look at one such example:

</div>

<div lang="zh-CN">

数量 $\text{Intensity}(\text{Accelerator})$ 是我们的加速器达到其峰值 FLOPs/s 时的算术强度. **对于 TPU v5e MXU, 这大约是 240 FLOPs/字节**<sup><a href="#user-content-fn-book-6" aria-label="注 6">6</a></sup>, 因为 TPU 可以执行 `1.97e14` FLOPs/s 并以 `8.2e11` 字节／秒的速率从 HBM 读取数据。 这意味着如果一个算法的算术强度低于 240<sup><a href="#user-content-fn-book-7" aria-label="注 7">7</a></sup> FLOPs/字节，它将受到字节加载的限制，因此我们无法充分利用我们的硬件. 让我们看一个这样的例子：

</div>

</div>

<div class="bilingual-unit">

<div lang="en">

**<span style="color:#7ab5ff">Example (dot product)</span>:** to compute the dot product of two vectors in bfloat16 precision, `x • y: bf16[N], bf16[N] → bf16[1]`, we need to load $x$ and $y$ from memory, each of which has $2 * N = 2N$ bytes, perform $N$ multiplications and $N-1$ additions, and write $2$ bytes back into HBM


$$
\begin{equation}
\text{Intensity}(\text{dot product}) = \frac{\text{Total FLOPs}}{\text{Total Bytes}} = \frac{N + N - 1}{2N + 2N + 2} = \frac{2N - 1}{4N + 2} \rightarrow \frac{1}{2}
\end{equation}
$$

</div>

<div lang="zh-CN">

**<span style="color:#7ab5ff">示例 (点积)</span>:** 为了计算两个 bfloat16 精度向量的点积，`x • y: bf16[N], bf16[N] → bf16[1]`, 我们需要从内存中加载 $x$ 和 $y$, 每个都有 $2 * N = 2N$ 字节，执行 $N$ 次乘法和 $N-1$ 次加法，并将 $2$ 字节写回 HBM


$$
\begin{equation}
\text{Intensity}(\text{dot product}) = \frac{\text{Total FLOPs}}{\text{Total Bytes}} = \frac{N + N - 1}{2N + 2N + 2} = \frac{2N - 1}{4N + 2} \rightarrow \frac{1}{2}
\end{equation}
$$

</div>

</div>

<div class="bilingual-unit">

<div lang="en">

as $N\rightarrow\infty$. So the dot product has an arithmetic intensity of $\frac{1}{2}$ or, put another way, the dot product does 0.5 floating point operations per byte loaded. This means our arithmetic intensity is lower than that of our hardware and we will be communication-bound.[^book-8]

</div>

<div lang="zh-CN">

当 $N\rightarrow\infty$ 时. 所以点积的算术强度为 $\frac{1}{2}$, 或者换句话说，点积每加载一个字节执行 0.5 次浮点运算. 这意味着我们的算术强度低于我们的硬件，我们将受到通信限制.<sup><a href="#user-content-fn-book-8" aria-label="注 8">8</a></sup>

</div>

</div>

### Visualizing rooflines｜可视化屋顶线

<div class="bilingual-unit">

<div lang="en">

We can visualize the tradeoff between memory and compute using a **roofline plot**, which plots the peak achievable FLOPs/s (throughput) of an algorithm on our hardware (the y-axis) against the arithmetic intensity of that algorithm (the x-axis). Here's an example log-log plot:

</div>

<div lang="zh-CN">

我们可以使用**屋顶线图**来可视化内存和计算之间的权衡，该图绘制了算法在我们的硬件上可实现的峰值 FLOPs/s (吞吐量) (y 轴) 与该算法的算术强度 (x 轴) 的关系. 这是一个对数-对数图的例子：

</div>

</div>

<figure>
<img src="/scaling-book-assets/assets/img/roofline-improved.png" alt="roofline improved" loading="lazy" class="img-fluid">
<figcaption class="caption">

<div class="bilingual-unit bilingual-caption">

<div lang="en">

<b>Figure:</b> an example roofline plot showing two algorithms with different arithmetic intensities (Algo 1 and Algo 2) and their corresponding theoretical peak throughput under different bandwidths (BW1 and BW2). In the red area, an algorithm is bandwidth bound at both bandwidths and is wasting some fraction of the hardware's peak FLOPs/s. The yellow area is bandwidth-bound only at the lower bandwidth (BW1). The green area is compute-bound at all bandwidths. Here, we are using the peak FLOPs/s of the accelerator and increasing bandwidth or improving intensity yield no benefit.

</div>

<div lang="zh-CN">

<b>图：</b> 一个屋顶线图示例，显示了两种具有不同算术强度的算法 (算法 1 和算法 2) 及其在不同带宽 (BW1 和 BW2) 下的相应理论峰值吞吐量. 在红色区域，算法在两种带宽下都受到带宽限制，并且浪费了硬件峰值 FLOPs/s 的一部分. 黄色区域仅在较低带宽 (BW1) 下受到带宽限制. 绿色区域在所有带宽下都受到计算限制. 在这里，我们使用的是加速器的峰值 FLOPs/s, 增加带宽或提高强度没有任何好处.

</div>

</div>

</figcaption>
</figure>

<div class="bilingual-unit">

<div lang="en">

Above, as the intensity increases (moving left to right), we initially see a linear increase in the performance of our algorithm (in FLOPs/s) until we hit the critical arithmetic intensity of the hardware, 240 in the case of the TPU v5e. Any algorithm with a lower intensity will be bandwidth (BW) bound and limited by the peak memory bandwidth (shown in red). Any algorithm to the right will fully utilize our FLOPs (shown in green). Here, Algo 1 is comms-bound and uses only a fraction of the total hardware FLOPs/s. Algo 2 is compute-bound. We can generally improve the performance of an algorithm either by increasing its arithmetic intensity or by increasing the memory bandwidth available (moving from BW1 to BW2).

</div>

<div lang="zh-CN">

上面，随着强度的增加 (从左到右移动), 我们最初看到算法性能 (以 FLOPs/s 为单位) 的线性增长，直到我们达到硬件的临界算术强度，在 TPU v5e 的情况下为 240. 任何强度较低的算法都将受到带宽 (BW) 的限制，并受限于峰值内存带宽 (以红色显示). 右侧的任何算法都将充分利用我们的 FLOPs (以绿色显示). 在这里，算法 1 受通信限制，仅使用总硬件 FLOPs/s 的一小部分. 算法 2 受计算限制. 我们通常可以通过增加其算术强度或增加可用内存带宽 (从 BW1 移动到 BW2) 来提高算法的性能.

</div>

</div>

### Matrix multiplication｜矩阵乘法

<div class="bilingual-unit">

<div lang="en">

Let's look at our soon-to-be favorite algorithm: matrix multiplication (aka matmul). Given two matrices $X$ and $Y$, we can write $X * Y \rightarrow Z$ where $X$ has shape $\text{bf16}[B, D]$, $Y$ has shape $\text{bf16}[D, F]$, and $Z$ has shape $\text{bf16}[B, F]$. To do the matmul we need to load $2DF + 2BD$ bytes, perform $2BDF$ FLOPs, and write $2BF$ bytes back.[^book-9] [^book-10] Thus:

</div>

<div lang="zh-CN">

来看本书会反复用到的算法：矩阵乘法（matmul）。对两个矩阵 $X$ 和 $Y$，我们写成 $X * Y \rightarrow Z$, 其中 $X$ 的形状为 $\text{bf16}[B, D]$, $Y$ 的形状为 $\text{bf16}[D, F]$, $Z$ 的形状为 $\text{bf16}[B, F]$. 为了进行矩阵乘法，我们需要加载 $2DF + 2BD$ 字节，执行 $2BDF$ FLOPs, 并写回 $2BF$ 字节.<sup><a href="#user-content-fn-book-9" aria-label="注 9">9</a></sup> <sup><a href="#user-content-fn-book-10" aria-label="注 10">10</a></sup> 因此：

</div>

</div>

$$
\begin{equation}
\text{Intensity}(\text{matmul}) = \frac{2BDF}{2BD + 2DF + 2BF} = \frac{BDF}{BD + DF + BF}
\end{equation}
$$

<div class="bilingual-unit">

<div lang="en">

We can get a nice simplification if we assume our "batch size" $B$ is small relative to $D$ and $F$. Then we get

</div>

<div lang="zh-CN">

如果我们假设我们的“批次大小” $B$ 相对于 $D$ 和 $F$ 较小，我们可以得到一个很好的简化. 那么我们得到

</div>

</div>

$$
\begin{equation}
\frac{BDF}{BD + DF + BF} \approx \frac{BDF}{DF} = B
\end{equation}
$$

$$
\begin{equation}
\text{Intensity}(\text{matmul}) > \text{Intensity}(\text{TPU}) \implies B > \frac{1.97e14}{8.20e11} = 240
\end{equation}
$$

<div class="bilingual-unit">

<div lang="en">

This is a reasonable assumption for Transformer matmuls since we typically have a local (per-replica) token batch size $B < 1024$ (*note, not sequences*) but $D$ and $F > 8000$. Thus we generally become compute-bound when our per-replica[^book-11] batch size is greater than 240 tokens, a very simple rule!

</div>

<div lang="zh-CN">

对于 Transformer 矩阵乘法来说，这是一个合理的假设，因为我们通常有一个本地 (每个副本) 批次大小 $B < 1024$ 个 token (**不是序列**), 但 $D$ 和 $F > 8000$. 因此，当我们的每个副本<sup><a href="#user-content-fn-book-11" aria-label="注 11">11</a></sup> 批次大小大于 240 个 token 时，我们通常会变得受计算限制，这是一个非常简单的规则！

</div>

</div>

<aside class="takeaway">

<div class="bilingual-unit">

<div lang="en">

**Takeaway:** for a bfloat16 matmul to be compute-bound on most TPUs, we need our batch size to be greater than 240 (tokens).[^book-12]

</div>

<div lang="zh-CN">

**要点：** 对于 bfloat16 矩阵乘法要在大多数 TPU 上受计算限制，我们需要我们的每个副本 token 批次大小大于 240.<sup><a href="#user-content-fn-book-12" aria-label="注 12">12</a></sup>

</div>

</div>

</aside>

<div class="bilingual-unit">

<div lang="en">

This comes with a few notable caveats we'll explore in the problems below, particularly with respect to quantization (e.g., if we quantize our activations but still do full-precision FLOPs), but it's a good rule to remember. For GPUs, this number is slightly higher (closer to 300), but the same conclusion generally holds. When we [decompose a big matmul into smaller matmuls](https://docs.jax.dev/en/latest/pallas/tpu/matmul.html#your-first-matrix-multiplication-kernel), the tile sizes also matter.[^book-13] We'll discuss the lower-level GPU and TPU details in the [next section](/posts/0267/).

</div>

<div lang="zh-CN">

这带有一些我们将在下面的问题中探讨的值得注意的警告，特别是关于量化 (例如，如果我们量化我们的激活但仍然进行全精度 FLOPs), 但这是一个值得记住的好规则. 对于 GPU, 这个数字略高 (接近 300), 但同样的结论通常成立. 当我们[将一个大的矩阵乘法分解成更小的矩阵乘法](https://docs.jax.dev/en/latest/pallas/tpu/matmul.html#your-first-matrix-multiplication-kernel)时，分块大小也很重要.<sup><a href="#user-content-fn-book-13" aria-label="注 13">13</a></sup> 我们将在[下一节](/posts/0267/)中讨论更底层的 GPU 和 TPU 细节.

</div>

</div>

### Network communication rooflines｜网络通信屋顶线

<div class="bilingual-unit">

<div lang="en">

All the rooflines we've discussed so far have been memory-bandwidth rooflines, _all within a single chip_. This shouldn't be taken as a rule. In fact, most of the rooflines we'll care about in this book involve communication between chips: usually matrix multiplications that involve matrices sharded across multiple TPUs.

</div>

<div lang="zh-CN">

到目前为止，我们讨论的所有屋顶线都是内存带宽屋顶线，**全部在单个芯片内**. 这不应被视为规则. 事实上，本书中我们关心的大多数屋顶线都涉及芯片之间的通信：通常是涉及跨多个 TPU 分片的矩阵的矩阵乘法.

</div>

</div>

<div class="bilingual-unit">

<div lang="en">

To pick a somewhat contrived example, say we want to multiply two big matrices $X\sim \text{bf16}[B, D]$ and $Y \sim \text{bf16}[D, F]$ which are split evenly across 2 TPUs/GPUs (along the $D$ dimension). To do this multiplication (as we'll see in [Section 3](/posts/0268/)), we can multiply half of each matrix on each TPU (`Z0 = X[:, :D // 2] @ Y[:D // 2, :]` on TPU 0 and `Z1 = X[:, D // 2:] @ Y[D // 2:, :]` on TPU 1) and then copy the resulting "partial sums" to the other TPU and add them together. Say we can copy `4.5e10` bytes/s in each direction and perform `1.97e14` FLOPs/s on each chip. What are $T_\text{math}$ and $T_\text{comms}$?

</div>

<div lang="zh-CN">

举一个有点刻意的例子，假设我们想将两个大矩阵 $X\sim \text{bf16}[B, D]$ 和 $Y \sim \text{bf16}[D, F]$ 相乘，它们均匀地分布在 2 个 TPU/GPU 上 (沿着 $D$ 维度). 为了进行这个乘法 (正如我们将在[第 3 节](/posts/0268/)中看到的), 我们可以在每个 TPU 上乘以每个矩阵的一半 (`Z0 = X[:, :D // 2] @ Y[:D // 2, :]` 在 TPU 0 上，`Z1 = X[:, D // 2:] @ Y[D // 2:, :]` 在 TPU 1 上), 然后将得到的“部分和”复制到另一个 TPU 并将它们相加. 假设我们可以在每个方向上以 `4.5e10` 字节／秒的速率复制数据，并在每个芯片上执行 `1.97e14` FLOPs/s. $T_\text{math}$ 和 $T_\text{comms}$ 是多少？

</div>

</div>

<div class="bilingual-unit">

<div lang="en">

$T_\text{math}$ is clearly half of what it was before, since each TPU is doing half the work, i.e.[^book-14]

</div>

<div lang="zh-CN">

$T_\text{math}$ 显然是之前的一半，因为每个 TPU 都在做一半的工作，即<sup><a href="#user-content-fn-book-14" aria-label="注 14">14</a></sup>

</div>

</div>

$$
T_\text{math} = \frac{2BDF}{2 \cdot \text{Accelerator FLOPs/s}} = \frac{BDF}{1.97e14}
$$

<div class="bilingual-unit">

<div lang="en">

Now what about $T_\text{comms}$? This now refers to the communication time between chips! This is just the total bytes sent divided by the network bandwidth, i.e.

</div>

<div lang="zh-CN">

那么 $T_\text{comms}$ 呢？这现在指的是芯片之间的通信时间！这只是发送的总字节数除以网络带宽，即

</div>

</div>

$$
T_\text{comms} = \frac{2BF}{\text{Network Bandwidth}} = \frac{2BF}{4.5e10}
$$

<div class="bilingual-unit">

<div lang="en">

Therefore we become compute-bound (now with respect to the inter-chip network) when $\text{Intensity}(\text{matmul (2-chips)}) > \text{Intensity}(\text{TPU w.r.t. inter-chip network})$ or equivalently when $\frac{BDF}{2BF} = \frac{D}{2} > \frac{1.97e14}{4.5e10} = 4377$ or $D > 8755$. Note that, unlike before, the critical threshold now depends on $D$ and not $B$! Try to think why that is. This is just one such example, but we highlight that this kind of roofline is critical to knowing when we can parallelize an operation across multiple TPUs.

</div>

<div lang="zh-CN">

因此，当 $\text{Intensity}(\text{matmul (2-chips)}) > \text{Intensity}(\text{TPU w.r.t. inter-chip network})$ 或等效地当 $\frac{BDF}{2BF} = \frac{D}{2} > \frac{1.97e14}{4.5e10} = 4377$ 或 $D > 8755$ 时，我们变得受计算限制 (现在是相对于芯片间网络). 请注意，与之前不同，临界阈值现在取决于 $D$ 而不是 $B$! 试着想想为什么会这样. 这只是一个例子，但我们强调这种屋顶线对于了解何时可以在多个 TPU 上并行化操作至关重要.

</div>

</div>

## A Few Problems to Work｜一些待解决的问题

<div class="bilingual-unit">

<div lang="en">

**Question 1 [int8 matmul]:** Say we want to do the matmul $X[B, D] \cdot_D Y[D, F] \rightarrow Z[B, F]$[^book-15] in int8 precision (1 byte per parameter) instead of bfloat16 (2 bytes per parameter) since TPUs/GPUs can do matmuls faster in lower precision.

</div>

<div lang="zh-CN">

**问题 1［int8 矩阵乘法］：** 假设我们要计算矩阵乘法 $X[B, D] \cdot_D Y[D, F] \rightarrow Z[B, F]$<sup><a href="#user-content-fn-book-15" aria-label="注 15">15</a></sup>。TPU 和 GPU 能更快地执行低精度矩阵乘法，所以我们选用 int8 精度（每个参数 1 字节），而非 bfloat16 精度（每个参数 2 字节）。

</div>

</div>

<div class="bilingual-unit">

<div lang="en">

1. How many bytes need to be loaded from memory? How many need to be written back to memory?
2. How many total OPs are performed?
3. What is the arithmetic intensity?
4. What is a roofline estimate for $T_\text{math}$ and $T_\text{comms}$? What are reasonable upper and lower bounds for the runtime of the whole operation?

</div>

<div lang="zh-CN">

1.  需要从内存中加载多少字节？需要写回内存多少字节？
2.  总共执行了多少次操作？
3.  算术强度是多少？
4.  $T_\text{math}$ 和 $T_\text{comms}$ 的屋顶线估计是什么？整个操作运行时间的合理上限和下限是什么？

</div>

</div>

<div class="bilingual-unit">

<div lang="en">

Assume our HBM bandwidth is `8.2e11` bytes/s and our int8 peak OPs/s is `3.94e14` (about 2x bfloat16).

</div>

<div lang="zh-CN">

假设我们的 HBM 带宽为 `8.2e11` 字节/秒，我们的 int8 峰值 OPs/s 为 `3.94e14` (大约是 bfloat16 的 2 倍).

</div>

</div>

<details>
<summary><span lang="en">Click here for the answer.</span> <span lang="zh-CN">点击查看答案</span></summary>

<div class="bilingual-unit">

<div lang="en">

1. Because we're storing our parameters in int8, we have 1 byte per parameter, so we have $BD + DF$ bytes loaded from HBM and $BF$ written back.
2. This is the same as in bfloat16, but in theory int8 OPs/s should be faster. So this is still $2BDF$ OPs.
3. Arithmetic intensity is $2BDF / (BD + DF + BF)$. If we make the same assumption as above about $B \ll D$ and $B \ll F$, we get an arithmetic intensity of $2B$, meaning our rule becomes $B > \text{HBM int8 arithmetic intensity} / 2$. Using the numbers given, this int8 intensity is `3.94e14 / 8.2e11 = 480`, so the rule is $B > 480 / 2 = 240$. Note that this is basically unchanged!
4. $T_\text{math} = 2BDF / 3.94e14$ and $T_\text{comms} = (BD + DF + BF) / 8.2e11$, so a reasonable lower bound is $\max(T_\text{math}, T_\text{comms})$ and an upper bound is $T_\text{math} + T_\text{comms}$.

</div>

<div lang="zh-CN">

1.  因为我们用 int8 存储参数，每个参数有 1 个字节，所以我们从 HBM 加载了 $BD + DF$ 字节，并写回了 $BF$ 字节.
2.  这与 bfloat16 中的情况相同，但理论上 int8 OPs/s 应该更快. 所以仍需执行 $2BDF$ 次操作.
3.  算术强度是 $2BDF / (BD + DF + BF)$. 如果我们做出与上面相同的假设，即 $B \ll D$ 和 $B \ll F$, 我们得到的算术强度为 $2B$, 这意味着我们的规则变成了 $B > \text{HBM int8 arithmetic intensity} / 2$. 使用给定的数字，这个 int8 强度是 `3.94e14 / 8.2e11 = 480`, 所以规则是 $B > 480 / 2 = 240$. 请注意，这基本上没有改变！
4.  $T_\text{math} = 2BDF / 3.94e14$ 和 $T_\text{comms} = (BD + DF + BF) / 8.2e11$, 所以一个合理的下限是 $\max(T_\text{math}, T_\text{comms})$, 一个上限是 $T_\text{math} + T_\text{comms}$.

</div>

</div>

</details>

<div class="bilingual-unit">

<div lang="en">

**Question 2 [int8 + bf16 matmul]:** In practice we often do different weight vs. activation quantization, so we might store our weights in very low precision but keep activations (and compute) in a higher precision. Say we want to quantize our weights in int8 but keep activations (and compute) in bfloat16. At what batch size do we become compute bound? Assume `1.97e14` bfloat16 FLOPs/s.

</div>

<div lang="zh-CN">

**问题 2 [int8 + bf16 matmul]:** 在实践中，我们经常进行不同的权重与激活量化，所以我们可能会用非常低的精度存储我们的权重，但保持激活 (和计算) 在更高的精度. 假设我们想用 int8 量化我们的权重，但保持激活 (和计算) 在 bfloat16. 在什么批次大小时我们会变得受计算限制？假设 `1.97e14` bfloat16 FLOPs/s.

</div>

</div>

<div class="bilingual-unit">

<div lang="en">

*Hint: this means specifically `bf16[B, D] * int8[D, F] -> bf16[B, F]` where $B$ is the "batch size".*

</div>

<div lang="zh-CN">

**提示：** 计算 `bf16[B, D] * int8[D, F] -> bf16[B, F]`，其中 $B$ 是批次大小。

</div>

</div>

<details>
<summary><span lang="en">Click here for the answer.</span> <span lang="zh-CN">点击查看答案</span></summary>

<div class="bilingual-unit">

<div lang="en">

Again assuming B is small, we have 2BDF bfloat16 FLOPs but only DF weights (instead of 2DF in bfloat16). This means we become compute-bound when $2B > 240$ or $B > 120$. This is a lot lower, meaning if we can do int8 weight quantization (which is fairly easy to do) but still do bfloat16 FLOPs, we get a meaningful win in efficiency (although int8 OPs would be better).

</div>

<div lang="zh-CN">

再次假设 B 很小，我们有 2BDF bfloat16 FLOPs, 但权重只占 DF 字节（使用 bfloat16 时则占 2DF 字节）. 这意味着当 $2B > 240$ 或 $B > 120$ 时，我们变得受计算限制. 这个值要低得多，这意味着如果我们能做 int8 权重量化 (这相当容易做到) 但仍然做 bfloat16 FLOPs, 我们在效率上会得到有意义的提升 (尽管 int8 OPs 会更好).

</div>

</div>

</details>

<div class="bilingual-unit">

<div lang="en">

**Question 3:** Taking the setup from Question 2, make a roofline plot of peak FLOPs/s vs. $B$ for $F = D = 4096$ and $F = D = 1024$. *Use the exact number of bytes loaded, not an approximation.*

</div>

<div lang="zh-CN">

**问题 3:** 采用问题 2 的设置，为 $F = D = 4096$ 和 $F = D = 1024$ 绘制峰值 FLOPs/s 随 $B$ 变化的屋顶线图. **使用加载的确切字节数，而不是近似值.**

</div>

</div>

<details>
<summary><span lang="en">Click here for the answer.</span> <span lang="zh-CN">点击查看答案</span></summary>

<div class="bilingual-unit">

<div lang="en">

Here is the plot in question:

</div>

<div lang="zh-CN">

这是所讨论的图：

</div>

</div>

<figure>
<img src="/scaling-book-assets/assets/img/roofline-plot-q3.png" alt="roofline plot q3" loading="lazy" class="img-fluid img-small">
</figure>

<div class="bilingual-unit">

<div lang="en">

Note that both models eventually achieve the peak hardware FLOPs/s, but the larger D/F achieve it sooner. D=F=1024 almost doubles the critical batch size. The code to generate this figure is here:

</div>

<div lang="zh-CN">

请注意，两种模型最终都达到了峰值硬件 FLOPs/s, 但较大的 D/F 更早达到. D=F=1024 几乎使临界批次大小翻了一番. 生成此图的代码在这里：

</div>

</div>

```py
import matplotlib.pyplot as plt
import numpy as np

bs = np.arange(1, 512)

def roofline(B, D, F):
  total_flops = 2*B*D*F
  flops_time = total_flops / 1.97e14
  comms_time = (2*B*D + D*F + 2*B*F) / 8.2e11
  total_time = np.maximum(flops_time, comms_time)
  return total_flops / total_time

roofline_big = roofline(bs, 4096, 4096)
roofline_small = roofline(bs, 1024, 1024)

plt.figure(figsize=(8, 4))
plt.plot(bs, roofline_big, label='F=D=4096')
plt.plot(bs, roofline_small, label='F=D=1024')
plt.legend()
plt.xlabel('batch size')
plt.ylabel('peak bfloat16 FLOPs/s on TPU v5e')
plt.grid()
```

</details>

<div class="bilingual-unit">

<div lang="en">

**Question 4:** What if we wanted to perform $\text{int8}[B, D] \cdot_D \text{int8}[B, D, F] \rightarrow \text{int8}[B, F]$ where we imagine having a different matrix for each batch element. What is the arithmetic intensity of this operation?

</div>

<div lang="zh-CN">

**问题 4:** 如果我们想执行 $\text{int8}[B, D] \cdot_D \text{int8}[B, D, F] \rightarrow \text{int8}[B, F]$, 其中我们想象每个批处理元素都有一个不同的矩阵. 这个操作的算术强度是多少？

</div>

</div>

<details>
<summary><span lang="en">Click here for the answer.</span> <span lang="zh-CN">点击查看答案</span></summary>

<div class="bilingual-unit">

<div lang="en">

Let's start by looking at the total FLOPs and comms.

</div>

<div lang="zh-CN">

让我们从查看总 FLOPs 和通信开始.

</div>

</div>

<div class="bilingual-unit">

<div lang="en">

1. Total FLOPs: the FLOPs is basically the same, since we're doing $B$ independent $[D] \times [D, F]$ products, the same total work as a single $[B, D] \times [D, F]$ matmul (this is discussed more in Section 4). So this is just $2BDF$.
2. Total comms: we have a lot more comms here: $BD + BDF + BF$.
3. Therefore, our arithmetic intensity is now actually $2BDF / (BD + BDF + BF)$. Since $BDF$ dominates the denominator, this is roughly $2$. So instead of it depending on the batch size, this is essentially constant. This is bad because it means we'll basically always be comms bound no matter what.

</div>

<div lang="zh-CN">

1.  总 FLOPs: FLOPs 基本相同，因为 $B$ 次独立的 $[D] \times [D, F]$ 乘法与一次 $[B, D] \times [D, F]$ 矩阵乘法的运算量相同（参见第 4 节）。 所以这只是 $2BDF$.
2.  总通信：我们这里有更多的通信：$BD + BDF + BF$.
3.  因此，我们的算术强度现在实际上是 $2BDF / (BD + BDF + BF)$. 由于 $BDF$ 在分母中占主导地位，这大约是 $2$. 所以它不再依赖于批次大小，而是基本上是恒定的. 这很糟糕，因为这意味着我们基本上总是会受到通信限制，无论如何.

</div>

</div>

</details>

<div class="bilingual-unit">

<div lang="en">

**Question 5 [Memory Rooflines for GPUs]:** Using the [spec sheet provided by NVIDIA for the H100 SXM](https://www.nvidia.com/en-us/data-center/h100/), calculate the batch size at which a bfloat16 matrix multiplication will become compute-bound. *Note that the Tensor Core FLOPs numbers are twice the true value since they're only achievable with structured sparsity.*

</div>

<div lang="zh-CN">

**问题 5 [GPU 的内存屋顶线]:** 使用 [NVIDIA 为 H100 SXM 提供的规格表](https://www.nvidia.com/en-us/data-center/h100/), 计算 bfloat16 矩阵乘法进入计算受限区所需的批次大小. **请注意，Tensor Core FLOPs 的数字是真实值的两倍，因为它们只能通过结构化稀疏性实现.**

</div>

</div>

<details>
<summary><span lang="en">Click here for the answer.</span> <span lang="zh-CN">点击查看答案</span></summary>

<div class="bilingual-unit">

<div lang="en">

From the spec sheet, we see that the reported bfloat16 FLOPs value is `1.979e15` FLOPs/s with an asterisk noting "with sparsity". The true value is half this without sparsity, i.e. `9.89e14` FLOPs/s. The memory bandwidth is 3.35TB/s, or `3.35e12` bytes / second. Thus $B_\text{crit}$ is `9.89e14 / 3.35e12 = 295`, rather similar to the TPU.

</div>

<div lang="zh-CN">

从规格表中，我们看到报告的 bfloat16 FLOPs 值为 `1.979e15` FLOPs/s, 并带有一个星号，注明“带稀疏性”. 没有稀疏性时，真实数值是它的一半，即 `9.89e14` FLOPs/s。 内存带宽为 3.35TB/s, 或 `3.35e12` 字节/秒. 因此 $B_\text{crit}$ 是 `9.89e14 / 3.35e12 = 295`, 与 TPU 相当相似.

</div>

</div>

</details>

<h3 class="next-section">

<div class="bilingual-unit">

<div lang="en">

That's it for Part 1! For Part 2, looking at how real TPUs handle FLOPs and communication, [click here](/posts/0267/).

</div>

<div lang="zh-CN">

第一部分到此结束！第二部分，看看真实的 TPU 如何处理 FLOPs 和通信，[点击这里](/posts/0267/).

</div>

</div>

</h3>

[^book-1]:
    <div class="bilingual-unit">

    <div lang="en">

    bf16 is short for <a href="https://en.wikipedia.org/wiki/Bfloat16_floating-point_format">bfloat16</a>, a 16-bit floating point format often used in ML.

    </div>

    <div lang="zh-CN">

    bf16 是 <a href="https://en.wikipedia.org/wiki/Bfloat16_floating-point_format">bfloat16</a> 的缩写，这是一种常用于机器学习的 16 位浮点格式.

    </div>

    </div>

[^book-2]:
    <div class="bilingual-unit">

    <div lang="en">

    H100s and B200s can usually only achieve around 80-85% of the claimed peak FLOPs, while TPUs can get closer to 95% in normal use.

    </div>

    <div lang="zh-CN">

    H100s 和 B200s 通常只能达到声称峰值 FLOPs 的 80-85% 左右，而 TPU 在正常使用中可以接近 95%.

    </div>

    </div>

[^book-3]:
    <div class="bilingual-unit">

    <div lang="en">

    Note that these chips are priced differently, and this comparison does not normalize to cost.

    </div>

    <div lang="zh-CN">

    请注意，这些芯片的定价不同，此比较未按成本进行标准化.

    </div>

    </div>

[^book-4]:
    <div class="bilingual-unit">

    <div lang="en">

    NVIDIA also calls this "memory bandwidth."

    </div>

    <div lang="zh-CN">

    NVIDIA 也称之为“内存带宽”.

    </div>

    </div>

[^book-5]:
    <div class="bilingual-unit">

    <div lang="en">

    We'll use "communication-bound", "comms-bound", "memory-bound", and "bandwidth-bound" interchangeably throughout this book.

    </div>

    <div lang="zh-CN">

    本书不区分“受通信限制”（communication-bound 或 comms-bound）、“受内存限制”（memory-bound）与“受带宽限制”（bandwidth-bound）。

    </div>

    </div>

[^book-6]:
    <div class="bilingual-unit">

    <div lang="en">

    The MXU is the matrix multiply unit on the TPU. We specify this here because the TPU has other accelerators like the VPU that are responsible for elementwise operations that have a different peak FLOPs/s.

    </div>

    <div lang="zh-CN">

    MXU 是 TPU 上的矩阵乘法单元. 这里特指 MXU，是因为 TPU 上还有 VPU 等其他计算单元。VPU 负责逐元素操作，其峰值 FLOPs/s 与 MXU 不同。

    </div>

    </div>

[^book-7]:
    <div class="bilingual-unit">

    <div lang="en">

    This is only true if the algorithm loads its weights from HBM and runs in the MXU. As we'll discuss in the next section, we can sometimes store parameters in VMEM which has a much higher bandwidth. Many algorithms also run in the VPU, which has different performance characteristics.

    </div>

    <div lang="zh-CN">

    这仅在算法从 HBM 加载其权重并在 MXU 中运行时才成立. 正如我们将在下一节中讨论的，我们有时可以将参数存储在具有更高带宽的 VMEM 中. 许多算法也在 VPU 中运行，VPU 具有不同的性能特征.

    </div>

    </div>

[^book-8]:
    <div class="bilingual-unit">

    <div lang="en">

    The 240 number above is not the correct comparison here since, as you will see in the next section, a dot-product is performed on the VPU and not the MXU. The TPU v5p VPU can do roughly 7e12 FLOPs / second per core, so its critical intensity is around 3, which means we are still somewhat comms-bound here. Either way, the fact that our intensity is low and constant means it is difficult to be compute-bound on most hardware.

    </div>

    <div lang="zh-CN">

    上面 240 的数字在这里不是正确的比较，因为正如你将在下一节中看到的，点积是在 VPU 而不是 MXU 上执行的. TPU v5p 的 VPU 每个核心每秒约可执行 7e12 次 FLOPs, 因此其临界强度约为 3, 这意味着我们在这里仍然在某种程度上受通信限制. 无论哪种方式，我们的强度低且恒定的事实意味着在大多数硬件上很难受计算限制.

    </div>

    </div>

[^book-9]:
    <div class="bilingual-unit">

    <div lang="en">

    Technically we perform $BF \times (2D - 1)$ FLOPs but this is close enough. This comes from $BDF$ multiplications and $BF * (D-1)$ additions. Section 4 has more details.

    </div>

    <div lang="zh-CN">

    技术上，我们执行 $BF \times (2D - 1)$ FLOPs, 但这已经足够接近了. 这来自 $BDF$ 次乘法和 $BF * (D-1)$ 次加法. 第 4 节有更多细节.

    </div>

    </div>

[^book-10]:
    <div class="bilingual-unit">

    <div lang="en">

    Although the output of a matmul is technically float32 we usually cast down to bfloat16 before copying back to HBM.

    </div>

    <div lang="zh-CN">

    虽然 matmul 的输出技术上是 float32, 但我们通常在复制回 HBM 之前将其转换为 bfloat16.

    </div>

    </div>

[^book-11]:
    <div class="bilingual-unit">

    <div lang="en">

    We say per-replica because, if we do some kind of model sharding to increase the number of chips used in the matmul, we scale both our available compute and memory bandwidth by the same amount. Thus the critical batch size is true per independent copy of the model weights.

    </div>

    <div lang="zh-CN">

    我们说每个副本，是因为如果我们进行某种模型分片以增加用于矩阵乘法的芯片数量，我们会按相同的数量扩展我们可用的计算和内存带宽. 因此，临界批次大小对于模型权重的每个独立副本都是如此.

    </div>

    </div>

[^book-12]:
    <div class="bilingual-unit">

    <div lang="en">

    Note that this is _not_ the batch size in the usual sense, where it means the batch size in sequences. It turns out most rooflines depend purely on the number of tokens, whether they belong to the same or different sequences. For instance if you have a batch size of 512 sequences of 4096 tokens on 2048 GPUs, you have a total batch size of `512 * 4096 = 2M` tokens, and a local batch size of 1k tokens.

    </div>

    <div lang="zh-CN">

    请注意，这**不是**通常意义上的批次大小，通常意义上的批次大小是指序列的批次大小. 事实证明，大多数屋顶线纯粹取决于 token 的数量，无论它们属于相同还是不同的序列. 例如，如果你在 2048 个 GPU 上有一批 512 条序列，每条含 4096 个 token, 那么你的总批次大小为 `512 * 4096 = 2M` 个 token, 本地批次大小为 1k 个 token.

    </div>

    </div>

[^book-13]:
    <div class="bilingual-unit">

    <div lang="en">

    When we do a large matrix multiplication, we need to break it down into smaller tiles which fit into VMEM/SMEM/TMEM, the higher-bandwidth on-chip memory. This causes us to load chunks multiple times, so it's no longer quite true that we only load $O(N^2)$ bytes. Consider an $(m, k) \cdot (k, n)$ matmul with tile sizes $bm$, $bk$, $bn$. Let $tm = m / bm$, etc. Then the total FLOPs is $2 \cdot tm \cdot tn \cdot tk \cdot bm \cdot bn \cdot bk$ and the total bytes are $2 \cdot tm \cdot tn \cdot (tk \cdot (bm \cdot bk + bk \cdot bn) + bm \cdot bn)$. Ignoring the last term, we have an intensity of $bm \cdot bn / (bm + bn)$, which is similar to the above.

    </div>

    <div lang="zh-CN">

    当我们进行大型矩阵乘法时，我们需要将其分解成更小的块，以适应 VMEM/SMEM/TMEM, 即更高带宽的片上内存. 这导致我们多次加载块，因此我们只加载 $O(N^2)$ 字节不再完全正确. 考虑一个 $(m, k) \cdot (k, n)$ 矩阵乘法，分块大小为 $bm$, $bk$, $bn$. 令 $tm = m / bm$, 等等. 那么总 FLOPs 为 $2 \cdot tm \cdot tn \cdot tk \cdot bm \cdot bn \cdot bk$, 总字节数为 $2 \cdot tm \cdot tn \cdot (tk \cdot (bm \cdot bk + bk \cdot bn) + bm \cdot bn)$. 忽略最后一项，我们的强度为 $bm \cdot bn / (bm + bn)$, 这与上面的类似.

    </div>

    </div>

[^book-14]:
    <div class="bilingual-unit">

    <div lang="en">

    We're ignoring the FLOPs required to add the two partial sums together (another BF addition), but this is basically negligible.

    </div>

    <div lang="zh-CN">

    我们忽略了将两个部分和相加所需的 FLOPs (另外 BF 次加法), 但这基本上可以忽略不计.

    </div>

    </div>

[^book-15]:
    <div class="bilingual-unit">

    <div lang="en">

    Here and throughout we'll use the notation $A \cdot_D B$ to indicate that the multiplication is performing a contraction over the D dimension. This is an abuse of einsum notation.

    </div>

    <div lang="zh-CN">

    本书用 $A \cdot_D B$ 表示沿 D 维做张量缩并。这里借用了 einsum 记法。

    </div>

    </div>
