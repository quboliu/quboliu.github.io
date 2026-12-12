---
author: "The Go Authors"
pubDatetime: 2026-12-07T15:34:03Z
timezone: "UTC"
title: "A Guide to the Go Garbage Collector｜Go 垃圾收集器指南"
contentType: "docs-translation"
area: "go"
lang: "zh-CN"
draft: false
featured: false
tags: ["转载", "Go", "垃圾回收", "性能调优"]
description: "Go 官方指南。通过交互图理解 GOGC、内存软限制和 GC 的 CPU 成本，并用剖析和跟踪定位分配问题。"
bilingual: true
---

<aside class="source-note">

- The Go Authors · [A Guide to the Go Garbage Collector](https://go.dev/doc/gc-guide)
- [CC BY 4.0](https://go.dev/copyright) · 本站中译 · [Go BSD](/reposts/0282/go-bsd.txt)

</aside>

<link rel="stylesheet" href="/reposts/0282/figures.css" />

<span id="Introduction"></span>

## Introduction｜简介

<div class="bilingual-unit">

<div lang="en">

<p>This guide is intended to aid advanced Go users in better understanding their application costs by providing insights into the Go garbage collector. It also provides guidance on how Go users may use these insights to improve their applications' resource utilization. It does not assume any knowledge of garbage collection, but does assume familiarity with the Go programming language.</p>

</div>

<div lang="zh-CN">

本指南旨在帮助高级 Go 用户更好地了解应用程序的成本，方法是介绍 Go 垃圾收集器的相关知识。指南还会说明 Go 用户如何利用这些知识改进应用程序的资源利用率。本指南不要求读者了解垃圾收集，但假定读者熟悉 Go 编程语言。

</div>

</div>

<div class="bilingual-unit">

<div lang="en">

<p>The Go language takes responsibility for arranging the storage of Go values; in most cases, a Go developer need not care about where these values are stored, or why, if at all. In practice, however, these values often need to be stored in computer <b>physical memory</b> and physical memory is a finite resource. Because it is finite, memory must be managed carefully and recycled in order to avoid running out of it while executing a Go program. It's the job of a Go implementation to allocate and recycle memory as needed.</p>

</div>

<div lang="zh-CN">

Go 语言负责安排 Go 值的存储；在大多数情况下，Go 开发者无需关心这些值存储在哪里，或者是否有存储位置方面的原因。不过，实际上，这些值往往需要存储在计算机的<strong>物理内存</strong>中，而物理内存是一种有限资源。由于内存有限，在执行 Go 程序时必须谨慎管理并回收内存，以免耗尽内存。按需分配和回收内存是 Go 实现的职责。

</div>

</div>

<div class="bilingual-unit">

<div lang="en">

Another term for automatically recycling memory is <strong>garbage collection</strong>. At a high level, a garbage <em>collector</em> (or GC, for short) is a system that recycles memory on behalf of the application by identifying which parts of memory are no longer needed. The Go standard toolchain provides a runtime library that ships with every application, and this runtime library includes a garbage collector.

</div>

<div lang="zh-CN">

自动回收内存的另一种说法是<strong>垃圾收集</strong>。从整体上看，垃圾<strong>收集器</strong>（简称 GC）是一种代表应用程序回收内存的系统，它通过识别内存中不再需要的部分来实现回收。Go 标准工具链提供了一个随每个应用程序一同发布的运行时库，其中包含垃圾收集器。

</div>

</div>

<div class="bilingual-unit">

<div lang="en">

Note that the existence of a garbage collector as described by this guide is not guaranteed by the [Go specification](<https://go.dev/ref/spec>), only that the underlying storage for Go values is managed by the language itself. This omission is intentional and enables the use of radically different memory management techniques.

</div>

<div lang="zh-CN">

请注意，本指南所述垃圾收集器的存在并非由 [Go 规范](<https://go.dev/ref/spec>)保证；规范只保证 Go 值的底层存储由语言本身管理。规范有意不作此保证，以便能够采用截然不同的内存管理技术。

</div>

</div>

<div class="bilingual-unit">

<div lang="en">

Therefore, this guide is about a specific implementation of the Go programming language and <em>may not apply to other implementations</em>. Specifically, this following guide applies to the standard toolchain (the `gc` Go compiler and tools). Gccgo and Gollvm both use a very similar GC implementation so many of the same concepts apply, but details may vary.

</div>

<div lang="zh-CN">

因此，本指南针对的是 Go 编程语言的一种特定实现，<strong>可能不适用于其他实现</strong>。具体来说，本指南适用于标准工具链（`gc` Go 编译器和工具）。Gccgo 和 Gollvm 使用的 GC 实现都非常相似，因此许多相同概念也适用，但具体细节可能有所不同。

</div>

</div>

<div class="bilingual-unit">

<div lang="en">

Furthermore, this is a living document and will change over time to best reflect the latest release of Go. This document currently describes the garbage collector as of Go 1.19.

</div>

<div lang="zh-CN">

此外，本文档会持续更新，以尽可能准确地反映 Go 的最新版本。目前，本文档描述的是 Go 1.19 中的垃圾收集器。

</div>

</div>

<span id="Where_Go_Values_Live"></span>

### Where Go Values Live｜Go 值存放在哪里

<div class="bilingual-unit">

<div lang="en">

<p>Before we dive into the GC, let's first discuss the memory that doesn't need to be managed by the GC.</p>

</div>

<div lang="zh-CN">

在深入讨论 GC 之前，我们先来谈谈不需要由 GC 管理的内存。

</div>

</div>

<div class="bilingual-unit">

<div lang="en">

<p>For instance, non-pointer Go values stored in local variables will likely not be managed by the Go GC at all, and Go will instead arrange for memory to be allocated that's tied to the <a href="https://go.dev/ref/spec#Declarations_and_scope">lexical scope</a> in which it's created. In general, this is more efficient than relying on the GC, because the Go compiler is able to predetermine when that memory may be freed and emit machine instructions that clean up. Typically, we refer to allocating memory for Go values this way as "stack allocation," because the space is stored on the goroutine stack.</p>

</div>

<div lang="zh-CN">

例如，存储在局部变量中的非指针 Go 值很可能完全不由 Go GC 管理；Go 会改为安排分配与创建它们时所在的[词法作用域](<https://go.dev/ref/spec#Declarations_and_scope>)绑定的内存。一般来说，这比依赖 GC 更高效，因为 Go 编译器能够预先确定何时可以释放这部分内存，并生成清理它的机器指令。通常，我们把这种为 Go 值分配内存的方式称为“栈分配”，因为这些空间存储在 goroutine 的栈上。

</div>

</div>

<div class="bilingual-unit">

<div lang="en">

<p>Go values whose memory cannot be allocated this way, because the Go compiler cannot determine its lifetime, are said to <i>escape to the heap</i>. "The heap" can be thought of as a catch-all for memory allocation, for when Go values need to be placed <i>somewhere</i>. The act of allocating memory on the heap is typically referred to as "dynamic memory allocation" because both the compiler and the runtime can make very few assumptions as to how this memory is used and when it can be cleaned up. That's where a GC comes in: it's a system that specifically identifies and cleans up dynamic memory allocations.</p>

</div>

<div lang="zh-CN">

如果 Go 编译器无法确定 Go 值的生命周期，以至于无法用这种方式为其分配内存，就称该值<strong>逃逸到堆上</strong>。“堆”可以看作内存分配的兜底场所：当 Go 值需要放在<strong>某处</strong>时，就会用到它。通常，把在堆上分配内存称为“动态内存分配”，因为编译器和运行时对这部分内存的使用方式及何时可以清理它几乎无法作出任何假设。这正是 GC 发挥作用的地方：它专门用于识别并清理动态内存分配。

</div>

</div>

<div class="bilingual-unit">

<div lang="en">

There are many reasons why a Go value might need to escape to the heap. One reason could be that its size is dynamically determined. Consider for instance the backing array of a slice whose initial size is determined by a variable, rather than a constant. Note that escaping to the heap must also be transitive: if a reference to a Go value is written into another Go value that has already been determined to escape, that value must also escape.

</div>

<div lang="zh-CN">

Go 值可能因多种原因需要逃逸到堆上。例如，它的大小可能是动态确定的。比如，切片的底层数组初始大小由变量而非常量决定。请注意，逃逸也必须是传递性的：如果某个 Go 值的引用被写入另一个已确定会逃逸的 Go 值，那么该值也必须逃逸。

</div>

</div>

<div class="bilingual-unit">

<div lang="en">

<p>Whether a Go value escapes or not is a function of the context in which it is used and the Go compiler's escape analysis algorithm. It would be fragile and difficult to try to enumerate precisely when values escape: the algorithm itself is fairly sophisticated and changes between Go releases. For more details on how to identify which values escape and which do not, see the section on <a href="#Eliminating_heap_allocations">eliminating heap allocations</a>.</p>

</div>

<div lang="zh-CN">

Go 值是否逃逸，取决于它的使用上下文以及 Go 编译器的逃逸分析算法。试图精确列举值在何时会逃逸既脆弱又困难：该算法本身相当复杂，而且会随 Go 版本变化。有关如何识别哪些值会逃逸、哪些不会的更多详情，请参阅[消除堆分配](<#Eliminating_heap_allocations>)一节。

</div>

</div>

<span id="Tracing_Garbage_Collection"></span>

### Tracing Garbage Collection｜追踪式垃圾收集

<div class="bilingual-unit">

<div lang="en">

Garbage collection may refer to many different methods of automatically recycling memory; for example, reference counting. In the context of this document, garbage collection refers to <strong>tracing</strong> garbage collection, which identifies in-use, so-called <strong>live</strong>, objects by following pointers transitively.

</div>

<div lang="zh-CN">

垃圾收集可以指多种自动回收内存的方法，例如引用计数。在本文档中，垃圾收集特指<strong>追踪式</strong>垃圾收集，它通过传递地跟随指针来识别正在使用的对象，也就是所谓的<strong>存活</strong>对象。

</div>

</div>

<div class="bilingual-unit">

<div lang="en">

<p>Let's define these terms more rigorously.</p>

</div>

<div lang="zh-CN">

下面来更严格地定义这些术语。

</div>

</div>

<ul> <li> <div><div class="bilingual-unit"><div lang="en"> <b>Object</b>—An object is a dynamically allocated piece of memory that contains one or more Go values. </div><div lang="zh-CN"><b>对象</b>—对象是动态分配的一块内存，其中包含一个或多个 Go 值。</div></div></div> </li> <li> <div><div class="bilingual-unit"><div lang="en"> <b>Pointer</b>—A memory address that references any value within an object. This naturally includes Go values of the form <code>*T</code>, but also includes parts of built-in Go values. Strings, slices, channels, maps, and interface values all contain memory addresses that the GC must trace. </div><div lang="zh-CN"><b>指针</b>—引用对象内任意值的内存地址。这自然包括形如 <code>*T</code> 的 Go 值，也包括 Go 内置值的一部分。字符串、切片、通道、映射和接口值都包含 GC 必须追踪的内存地址。</div></div></div> </li> </ul>

<div class="bilingual-unit">

<div lang="en">

<p>Together, objects and pointers to other objects form the <b>object graph</b>. To identify live memory, the GC walks the object graph starting at the program's <b>roots</b>, pointers that identify objects that are definitely in-use by the program. Two examples of roots are local variables and global variables. The process of walking the object graph is referred to as <b>scanning</b>. Another phrase you might see in the Go documentation is whether an object is <b>reachable</b>, which just means that the object can be discovered by the scanning process. Note also that, <a href="#Finalizers_cleanups_and_weak_pointers">with one exception</a>, once memory becomes unreachable, it stays unreachable.</p>

</div>

<div lang="zh-CN">

对象与指向其他对象的指针共同构成<strong>对象图</strong>。为了识别存活内存，GC 从程序的<strong>根</strong>开始遍历对象图；根是用于标识程序确定正在使用的对象的指针。局部变量和全局变量就是两种根。遍历对象图的过程称为<strong>扫描</strong>。你可能还会在 Go 文档中看到“对象是否<strong>可达</strong>”这一说法，它的含义只是该对象能否通过扫描过程被发现。还要注意，[有一个例外](<#Finalizers_cleanups_and_weak_pointers>)：内存一旦变得不可达，就会一直不可达。

</div>

</div>

<div class="bilingual-unit">

<div lang="en">

<p>This basic algorithm is common to all tracing GCs. Where tracing GCs differ is what they do once they discover memory is live. Go's GC uses the mark-sweep technique, which means that in order to keep track of its progress, the GC also <b>marks</b> the values it encounters as live. Once tracing is complete, the GC then walks over all memory in the heap and makes all memory that is <i>not</i> marked available for allocation. This process is called <b>sweeping</b>.</p>

</div>

<div lang="zh-CN">

所有追踪式 GC 都采用这种基本算法。它们的区别在于发现内存存活后会如何处理。Go 的 GC 使用标记-清扫技术，也就是说，为了跟踪进度，GC 还会将遇到的存活值<strong>标记</strong>出来。追踪完成后，GC 会遍历堆中的所有内存，并将所有<strong>未</strong>标记的内存设为可供分配。这个过程称为<strong>清扫</strong>。

</div>

</div>

<div class="bilingual-unit">

<div lang="en">

<p>One alternative technique you may be familiar with is to actually <i>move</i> the objects to a new part of memory and leave behind a forwarding pointer that is later used to update all the application's pointers. We call a GC that moves objects in this way a <b>moving</b> GC; Go has a <b>non-moving</b> GC.</p>

</div>

<div lang="zh-CN">

你可能熟悉另一种技术：将对象实际<strong>移动</strong>到内存的另一处，并留下一个转发指针，之后用它来更新应用程序的所有指针。我们把以这种方式移动对象的 GC 称为<strong>移动式</strong> GC；Go 使用的是<strong>非移动式</strong> GC。

</div>

</div>

<span id="The_GC_cycle"></span>

## The GC cycle｜GC 周期

<div class="bilingual-unit">

<div lang="en">

<p>Because the Go GC is a mark-sweep GC, it broadly operates in two phases: the mark phase, and the sweep phase. While this statement might seem tautological, it contains an important insight: it's not possible to release memory back to be allocated until <i>all</i> memory has been traced, because there may still be an un-scanned pointer keeping an object alive. As a result, the act of sweeping must be entirely separated from the act of marking. Furthermore, the GC may also not be active at all, when there's no GC-related work to do. The GC continuously rotates through these three phases of sweeping, off, and marking in what's known as the <b>GC cycle</b>. For the purposes of this document, consider the GC cycle starting with sweeping, turning off, then marking.</p>

</div>

<div lang="zh-CN">

由于 Go 的 GC 是标记-清扫式 GC，其运行大体分为两个阶段：标记阶段和清扫阶段。这个说法看似同义反复，却包含一个重要洞见：只有在<strong>所有</strong>内存都完成追踪后，才能释放内存以供分配，因为仍可能存在尚未扫描的指针，使某个对象保持存活。因此，清扫必须与标记完全分开。此外，当没有 GC 相关工作要做时，GC 也可能完全处于非活动状态。GC 会在清扫、关闭和标记这三个阶段之间持续轮转，这称为<strong>GC 周期</strong>。本文将 GC 周期视为从清扫开始，接着关闭，然后进入标记。

</div>

</div>

<div class="bilingual-unit">

<div lang="en">

The next few sections will focus on building intuition for the costs of the GC to aid users in tweaking GC parameters for their own benefit.

</div>

<div lang="zh-CN">

接下来的几个章节将帮助建立对 GC 成本的直觉，以便用户根据自身需要调整 GC 参数。

</div>

</div>

<span id="Understanding_costs"></span>

### Understanding costs｜理解成本

<div class="bilingual-unit">

<div lang="en">

<p>The GC is inherently a complex piece of software built on even more complex systems. It's easy to become mired in detail when trying to understand the GC and tweak its behavior. This section is intended to provide a framework for reasoning about the cost of the Go GC and its tuning parameters.</p>

</div>

<div lang="zh-CN">

GC 本质上是一套复杂的软件，构建在更加复杂的系统之上。理解 GC 并调整其行为时，很容易陷入细节之中。本节旨在提供一个分析 Go GC 成本及其调优参数的框架。

</div>

</div>

<div class="bilingual-unit">

<div lang="en">

To begin with, consider this model of GC cost based on three simple axioms.

</div>

<div lang="zh-CN">

首先，考虑这个基于三个简单公理的 GC 成本模型。

</div>

</div>

<ol> <li> <div><div class="bilingual-unit"><div lang="en"> The GC involves only two resources: physical memory, and CPU time. </div><div lang="zh-CN">GC 只涉及两种资源：物理内存和 CPU 时间。</div></div></div> </li> <li> <div><div class="bilingual-unit"><div lang="en"> The GC's memory costs consist of live heap memory, new heap memory allocated before the mark phase, and space for metadata that, even if proportional to the previous costs, are small in comparison. </div><div lang="zh-CN">GC 的内存成本包括存活堆内存、标记阶段开始前分配的新堆内存，以及元数据所占的空间；元数据即使与前述成本成比例，相较之下也很少。</div></div></div> <div class="gc-guide-equation"><div class="bilingual-unit"><div lang="en"> <i> GC memory cost for cycle N = live heap from cycle N-1 + new heap </i> </div><div lang="zh-CN"><strong>第 N 个周期的 GC 内存成本 = 第 N-1 个周期的存活堆 + 新堆</strong></div></div></div> <div><div class="bilingual-unit"><div lang="en"> Live heap memory is memory that was determined to be live by the previous GC cycle, while new heap memory is any memory allocated in the current cycle, which may or may not be live by the end. How much memory is live at any given point in time is a property of the program, and not something the GC can directly control. </div><div lang="zh-CN">存活堆内存是指上一个 GC 周期判定为存活的内存；新堆内存则是当前周期分配的所有内存，这些内存到周期结束时可能存活，也可能不存活。任一时刻的存活内存量是程序本身的属性，GC 无法直接控制。</div></div></div> </li> <li> <div><div class="bilingual-unit"><div lang="en"> The GC's CPU costs are modeled as a fixed cost per cycle, and a marginal cost that scales proportionally with the size of the live heap. </div><div lang="zh-CN">GC 的 CPU 成本建模为每个周期的固定成本，以及随存活堆大小成比例增长的边际成本。</div></div></div> <div class="gc-guide-equation"><div class="bilingual-unit"><div lang="en"> <i> GC CPU time for cycle N = Fixed CPU time cost per cycle + average CPU time cost per byte * live heap memory found in cycle N </i> </div><div lang="zh-CN"><strong>第 N 个周期的 GC CPU 时间 = 每周期固定 CPU 时间成本 + 每字节平均 CPU 时间成本 * 第 N 个周期发现的存活堆内存</strong></div></div></div> <div><div class="bilingual-unit"><div lang="en"> The fixed CPU time cost per cycle includes things that happen a constant number of times each cycle, like initializing data structures for the next GC cycle. This cost is typically small, and is included just for completeness. </div><div lang="zh-CN">每周期的固定 CPU 时间成本包括每个周期都会以固定次数执行的工作，例如为下一个 GC 周期初始化数据结构。这项成本通常很小，列入模型只是为了完整起见。</div></div></div> <div><div class="bilingual-unit"><div lang="en"> Most of the CPU cost of the GC is marking and scanning, which is captured by the marginal cost. The average cost of marking and scanning depends on the GC implementation, but also on the behavior of the program. For example, more pointers means more GC work, because at minimum the GC needs to visit all the pointers in the program. Structures like linked lists and trees are also more difficult for the GC to walk in parallel, increasing the average cost per byte. </div><div lang="zh-CN">GC 的大部分 CPU 成本来自标记和扫描，这部分由边际成本体现。标记和扫描的平均成本取决于 GC 的实现，也取决于程序的行为。例如，指针越多，GC 的工作就越多，因为 GC 至少需要访问程序中的所有指针。链表和树等结构也更难由 GC 并行遍历，从而提高每字节的平均成本。</div></div></div> <div><div class="bilingual-unit"><div lang="en"> This model ignores sweeping costs, which are proportional to total heap memory, including memory that is dead (it must be made available for allocation). For Go's current GC implementation, sweeping is so much faster than marking and scanning that the cost is negligible in comparison. </div><div lang="zh-CN">这个模型忽略了清扫成本；清扫成本与堆内存总量成比例，其中包括已死亡的内存（必须将其设为可供分配）。对于 Go 当前的 GC 实现，清扫比标记和扫描快得多，因此相较之下成本可以忽略。</div></div></div> </li> </ol>

<div class="bilingual-unit">

<div lang="en">

This model is simple but effective: it accurately categorizes the dominant costs of the GC. It also tells us that the <em>total CPU cost</em> of the garbage collector depends on the total number of GC cycles in a given time frame. Finally, embedded in this model is a fundamental time/space trade-off for the GC.

</div>

<div lang="zh-CN">

这个模型虽然简单，却很有效：它准确归纳了 GC 的主要成本。它还告诉我们，垃圾收集器的<strong>总 CPU 成本</strong>取决于给定时间段内 GC 周期的总数。最后，这个模型还蕴含了 GC 一个根本性的时间与空间权衡。

</div>

</div>

<div class="bilingual-unit">

<div lang="en">

<p>To see why, let's explore a constrained but useful scenario: the <b>steady state</b>. The steady state of an application, from the GC's perspective, is defined by the following properties:</p>

</div>

<div lang="zh-CN">

要理解其中原因，我们来考察一个受限但有用的场景：<strong>稳态</strong>。从 GC 的角度看，应用程序的稳态由以下性质定义：

</div>

</div>

<ul> <li> <div><div class="bilingual-unit"><div lang="en"> The rate at which the application allocates new memory (in bytes per second) is constant. </div><div lang="zh-CN">应用程序分配新内存的速率（以每秒字节数计）保持恒定。</div></div></div> <div><div class="bilingual-unit"><div lang="en"> This means that, from the GC's perspective, the application's workload looks approximately the same over time. For example, for a web service, this would be a constant request rate with, on average, the same kinds of requests being made, with the average lifetime of each request staying roughly constant. </div><div lang="zh-CN">这意味着，从 GC 的角度看，应用程序的工作负载随时间大致保持不变。例如，对于 Web 服务，这意味着请求速率恒定，平均而言收到的请求类型相同，而且每个请求的平均生命周期也大致保持不变。</div></div></div> </li> <li> <div><div class="bilingual-unit"><div lang="en"> The marginal costs of the GC are constant. </div><div lang="zh-CN">GC 的边际成本是恒定的。</div></div></div> <div><div class="bilingual-unit"><div lang="en"> This means that statistics of the object graph, such as the distribution of object sizes, the number of pointers, and the average depth of data structures, remain the same from cycle to cycle. </div><div lang="zh-CN">这意味着对象图的统计特征（例如对象大小分布、指针数量以及数据结构的平均深度）在各个周期之间保持不变。</div></div></div> </li> </ul>

<div class="bilingual-unit">

<div lang="en">

<p>Let's work through an example. Assume some application is operating in a steady-state, allocating 10 MiB/s, while the GC can scan memory at a rate of 100 MiB/cpu-second (this is made up). The steady state makes no assumptions about the size of the live heap, but for simplicity, let's say this application's live heap is always 10 MiB. Let's also assume, again, for simplicity, that the fixed GC costs are zero. Let's play around with the GC cycle period.</p>

</div>

<div lang="zh-CN">

我们来逐步看一个例子。假设某个应用程序处于稳态，每秒分配 10 MiB，而 GC 扫描内存的速率为每 CPU 秒 100 MiB（这是虚构的数值）。稳态并不对 live heap 的大小作任何假设；为简单起见，假设该应用程序的 live heap 始终为 10 MiB。再假设固定 GC 成本为零，这同样是为了简化。我们来看看 GC 周期时长变化会有什么影响。

</div>

</div>

<div class="bilingual-unit">

<div lang="en">

Suppose each GC cycle happens after exactly 1 cpu-second. Then, by the end of each GC cycle our example application will have allocated 10 MiB of additional memory, resulting in a 20 MiB total heap size. And with every GC cycle, the GC will spend 0.1 cpu-seconds scanning the 10 MiB live heap, resulting in a 10% CPU overhead. Recall that the GC only needs to walk the live heap, not the whole heap. (Note: a constant live heap does not mean that all newly allocated memory is dead. It means that, after the GC runs, <em>some mix</em> of old and new heap memory dies, and only that the end result is 10 MiB found live each cycle.)

</div>

<div lang="zh-CN">

假设每个 GC 周期都恰好在 1 个 CPU 秒后发生。那么到每个 GC 周期结束时，我们的示例应用程序都会额外分配 10 MiB 内存，使总堆大小达到 20 MiB。每个 GC 周期中，GC 都会花费 0.1 个 CPU 秒扫描 10 MiB 的 live heap，因此 CPU 开销为 10%。请记住，GC 只需要遍历 live heap，而不是整个堆。（注意：live heap 保持恒定，并不意味着所有新分配的内存都是死内存。这意味着 GC 运行后，旧堆内存和新堆内存中会有<strong>某种组合</strong>变为死内存；每个周期结束时，GC 发现仍存活的内存总量为 10 MiB。）

</div>

</div>

<div class="bilingual-unit">

<div lang="en">

<p>Now suppose each GC cycle happens less often, once every 2 cpu-seconds. Then, our example application, in the steady state, will have a 30 MiB total heap size on each GC cycle, since it'll allocate 20 MiB in that time. But with every GC cycle, the GC will <i>still only need 0.1 cpu-seconds</i> to scan the 10 MiB of live memory. Again, we're assuming the live heap size stays the same, regardless of how much memory is allocated. So this means that our GC overhead just went down, from 10% to 5%, at the cost of 50% more memory being used.</p>

</div>

<div lang="zh-CN">

现在假设 GC 周期发生得不那么频繁，每 2 个 CPU 秒一次。那么在稳态下，我们的示例应用程序在每个 GC 周期中都会有 30 MiB 的总堆大小，因为这段时间内它会分配 20 MiB。但每个 GC 周期中，GC <strong>仍只需花费 0.1 个 CPU 秒</strong>扫描 10 MiB 的存活内存。同样，我们假设无论分配多少内存，live heap 的大小都保持不变。这意味着 GC 开销从 10% 降到了 5%，代价是多使用了 50% 的内存。

</div>

</div>

<div class="bilingual-unit">

<div lang="en">

This change in overheads is the fundamental time/space trade-off mentioned earlier. And <strong>GC frequency</strong> is at the center of this trade-off: if we execute the GC more frequently, then we use less memory, and vice versa. But how often does the GC actually execute? In Go, deciding when the GC should start is the main parameter which the user has control over.

</div>

<div lang="zh-CN">

这种开销变化就是前面提到的时间与空间之间的基本权衡。<strong>GC 频率</strong>是这一权衡的核心：更频繁地执行 GC 会减少内存用量，反之亦然。但 GC 实际上多久执行一次？在 Go 中，用户能够控制的主要参数是决定 GC 何时启动。

</div>

</div>

<span id="GOGC"></span>

### GOGC

<div class="bilingual-unit">

<div lang="en">

At a high level, GOGC determines the trade-off between GC CPU and memory.

</div>

<div lang="zh-CN">

从宏观上看，GOGC 决定了 GC CPU 开销与内存用量之间的权衡。

</div>

</div>

<div class="bilingual-unit">

<div lang="en">

<p>It works by determining the target heap size after each GC cycle, a target value for the total heap size in the next cycle. The GC's goal is to finish a collection cycle before the total heap size exceeds the target heap size. Total heap size is defined as the live heap size at the end of the previous cycle, plus any new heap memory allocated by the application since the previous cycle. Meanwhile, target heap memory is defined as:</p>

</div>

<div lang="zh-CN">

它通过确定每个 GC 周期之后的目标堆大小来发挥作用，也就是下一周期的总堆大小目标值。GC 的目标是在总堆大小超过目标堆大小之前完成一次收集周期。总堆大小定义为上一周期结束时的 live heap 大小，加上应用程序自上一周期以来分配的任何新堆内存。与此同时，目标堆内存定义如下：

</div>

</div>

<div class="gc-guide-equation">

<div class="bilingual-unit">

<div lang="en">

<em> Target heap memory = Live heap + (Live heap + GC roots) \* GOGC / 100 </em>

</div>

<div lang="zh-CN">

<strong> 目标堆内存 = 存活堆 + (存活堆 + GC 根) \* GOGC / 100 </strong>

</div>

</div>

</div>

<div class="bilingual-unit">

<div lang="en">

<p>As an example, consider a Go program with a live heap size of 8 MiB, 1 MiB of goroutine stacks, and 1 MiB of pointers in global variables. Then, with a GOGC value of 100, the amount of new memory that will be allocated before the next GC runs will be 10 MiB, or 100% of the 10 MiB of work, for a total heap footprint of 18 MiB. With a GOGC value of 50, then it'll be 50%, or 5 MiB. With a GOGC value of 200, it'll be 200%, or 20 MiB.</p>

</div>

<div lang="zh-CN">

例如，考虑一个 Go 程序，其 live heap 大小为 8 MiB，goroutine 栈占 1 MiB，全局变量中的指针占 1 MiB。那么，当 GOGC 值为 100 时，下次 GC 运行前会分配 10 MiB 新内存，即 10 MiB 工作量的 100%，总堆占用为 18 MiB。当 GOGC 值为 50 时，新分配量为 50%，即 5 MiB。当 GOGC 值为 200 时，则为 200%，即 20 MiB。

</div>

</div>

<div class="gc-guide-note">

<div class="bilingual-unit">

<div lang="en">

Note: GOGC includes the root set only as of Go 1.18. Previously, it would only count the live heap. Often, the amount of memory in goroutine stacks is quite small and the live heap size dominates all other sources of GC work, but in cases where programs had hundreds of thousands of goroutines, the GC was making poor judgements.

</div>

<div lang="zh-CN">

注意：从 Go 1.18 起，GOGC 才将根集合纳入计算。此前它只计算 live heap。通常，goroutine 栈中的内存量很小，live heap 大小远超所有其他 GC 工作来源；但对于拥有数十万个 goroutine 的程序，GC 曾因此作出不佳的判断。

</div>

</div>

</div>

<div class="bilingual-unit">

<div lang="en">

<p>The heap target controls GC frequency: the bigger the target, the longer the GC can wait to start another mark phase and vice versa. While the precise formula is useful for making estimates, it's best to think of GOGC in terms of its fundamental purpose: a parameter that picks a point in the GC CPU and memory trade-off. The key takeaway is that <b>doubling GOGC will double heap memory overheads and roughly halve GC CPU cost</b>, and vice versa. (To see a full explanation as to why, see the <a href="#Additional_notes_on_GOGC">appendix</a>.)</p>

</div>

<div lang="zh-CN">

堆目标控制 GC 频率：目标越大，GC 等待启动下一轮标记阶段的时间就越长，反之亦然。精确公式有助于估算，但理解 GOGC 时，最好着眼于它的基本用途：在 GC CPU 开销与内存用量之间选择一个权衡点的参数。关键结论是：<strong>将 GOGC 加倍会使堆内存开销加倍，并大致将 GC CPU 成本减半</strong>，反之亦然。（要了解其中原因的完整说明，请参阅[附录](<#Additional_notes_on_GOGC>)。）

</div>

</div>

<div class="gc-guide-note">

<div class="bilingual-unit">

<div lang="en">

Note: the target heap size is just a target, and there are several reasons why the GC cycle might not finish right at that target. For one, a large enough heap allocation can simply exceed the target. However, other reasons appear in GC implementations that go beyond the [GC model](<#Understanding_costs>) this guide has been using thus far. For some more detail, see the [latency section](<#Latency>), but the complete details may be found in the [additional resources](<#Additional_resources>).

</div>

<div lang="zh-CN">

注意：目标堆大小只是一个目标，GC 周期可能无法恰好在达到该目标时完成，原因有很多。首先，一次足够大的堆分配就可能直接超过目标。不过，超出本指南迄今使用的[GC 模型](<#Understanding_costs>)的 GC 实现中，还存在其他原因。详情请参阅[延迟部分](<#Latency>)；完整说明见[其他资源](<#Additional_resources>)。

</div>

</div>

</div>

<div class="bilingual-unit">

<div lang="en">

GOGC may be configured through either the `GOGC` environment variable (which all Go programs recognize), or through the [`SetGCPercent`](<https://pkg.go.dev/runtime/debug#SetGCPercent>) API in the `runtime/debug` package.

</div>

<div lang="zh-CN">

可以通过 `GOGC` 环境变量（所有 Go 程序都能识别）或 `runtime/debug` 包中的 [`SetGCPercent`](<https://pkg.go.dev/runtime/debug#SetGCPercent>) API 配置 GOGC。

</div>

</div>

<div class="bilingual-unit">

<div lang="en">

Note that GOGC may also be used to turn off the GC entirely (provided the [memory limit](<#Memory_limit>) does not apply) by setting `GOGC=off` or calling `SetGCPercent(-1)`. Conceptually, this setting is equivalent to setting GOGC to a value of infinity, as the amount of new memory before a GC is triggered is unbounded.

</div>

<div lang="zh-CN">

请注意，也可以通过设置 `GOGC=off` 或调用 `SetGCPercent(-1)` 来彻底关闭 GC（前提是[内存限制](<#Memory_limit>)未生效）。从概念上说，这相当于将 GOGC 设为无穷大，因为触发一次 GC 前允许分配的新内存量没有上限。

</div>

</div>

<div class="bilingual-unit">

<div lang="en">

<p>To better understand everything we've discussed so far, try out the interactive visualization below that is built on the <a href="#Understanding_costs">GC cost model</a> discussed earlier. This visualization depicts the execution of some program whose non-GC work takes 10 seconds of CPU time to complete. In the first second it performs some initialization step (growing its live heap) before settling into a steady state. The application allocates 200 MiB in total, with 20 MiB live at a time. It assumes that the only relevant GC work to complete comes from the live heap, and that (unrealistically) the application uses no additional memory.</p>

</div>

<div lang="zh-CN">

为了更好地理解目前讨论的内容，可以试试下面这个交互式可视化。它基于前文讨论的[GC 成本模型](<#Understanding_costs>)。图中展示了某个程序的执行过程：该程序完成非 GC 工作需要 10 秒 CPU 时间。它在第一秒执行某个初始化步骤（扩大其 live heap），随后进入稳态。应用总共分配 200 MiB，每次有 20 MiB 处于存活状态。这里假设需要完成的 GC 工作只与 live heap 有关，而且（不切实际地）应用不使用其他内存。

</div>

</div>

<div class="bilingual-unit">

<div lang="en">

Use the slider to adjust the value of GOGC to see how the application responds in terms of total duration and GC overhead. Each GC cycle ends while the new heap drops to zero. The time taken while the new heap drops to zero is the combined time for the mark phase for cycle N, and the sweep phase for the cycle N+1. Note that this visualization (and all the visualizations in this guide) assume the application is paused while the GC executes, so GC CPU costs are fully represented by the time it takes for new heap memory to drop to zero. This is only to make visualization simpler; the same intuition still applies. The X axis shifts to always show the full CPU-time duration of the program. Notice that additional CPU time used by the GC increases the overall duration.

</div>

<div lang="zh-CN">

拖动滑块调整 GOGC 的值，观察应用在总运行时长和 GC 开销方面的变化。每个 GC 周期结束时，新堆的大小降为零。新堆降为零所花的时间，是第 N 个周期的标记阶段与第 N+1 个周期的清扫阶段所用时间之和。请注意，此可视化（以及本指南中的所有可视化）都假设 GC 执行期间应用会暂停，因此 GC 的 CPU 成本完全体现为新堆内存降为零所需的时间。这只是为了简化可视化；相同的直觉仍然适用。X 轴会调整位置，始终显示程序完整的 CPU 时间。注意，GC 使用的额外 CPU 时间会延长总运行时间。

</div>

</div>

<div class="gc-guide-graph" data-config='{
	"fixedCost": 0.04,
	"otherMem": 0,
	"GOGC": "graph1-gogc",
	"memoryLimit": 100000
}' data-workload='[
	{"duration": 1.0, "allocRate": 20, "scanRate": 1024, "newSurvivalRate": 1.00, "oldDeathRate": 0.00},
	{"duration": 9.0, "allocRate": 20, "scanRate": 1024, "newSurvivalRate": 0.00, "oldDeathRate": 0.00}
]'></div>

<div class="gc-guide-graph-controls"> <div> GOGC <input id="graph1-gogc" max="10" min="0" step="0.005" type="range" value="6.64"/> <div class="gc-guide-counter" id="graph1-gogc-display"></div> </div> </div>

<div class="bilingual-unit">

<div lang="en">

Notice that the GC always incurs some CPU and peak memory overhead. As GOGC increases, CPU overhead decreases, but peak memory increases proportionally to the live heap size. As GOGC decreases, the peak memory requirement decreases at the expense of additional CPU overhead.

</div>

<div lang="zh-CN">

请注意，GC 总会带来一定的 CPU 和峰值内存开销。随着 GOGC 增大，CPU 开销会降低，但峰值内存会按 live heap 的大小成比例增加。随着 GOGC 减小，峰值内存需求会降低，但代价是增加 CPU 开销。

</div>

</div>

<div class="gc-guide-note">

<div class="bilingual-unit">

<div lang="en">

Note: the graph displays CPU time, not wall-clock time to complete the program. If the program runs on 1 CPU and fully utilizes its resources, then these are equivalent. A real-world program likely runs on a multi-core system and does not 100% utilize the CPUs at all times. In these cases the wall-time impact of the GC will be lower.

</div>

<div lang="zh-CN">

注意：图表显示的是 CPU 时间，而不是程序完成所需的墙钟时间。如果程序运行在 1 个 CPU 上并充分利用其资源，那么两者相同。现实中的程序很可能运行在多核系统上，而且并非始终 100% 利用 CPU。在这些情况下，GC 对墙钟时间的影响会更小。

</div>

</div>

</div>

<div class="gc-guide-note">

<div class="bilingual-unit">

<div lang="en">

Note: the Go GC has a minimum total heap size of 4 MiB, so if the GOGC-set target is ever below that, it gets rounded up. The visualization reflects this detail.

</div>

<div lang="zh-CN">

注意：Go GC 的最小总堆大小为 4 MiB，因此，如果由 GOGC 设定的目标低于该值，就会向上取整。此可视化体现了这一细节。

</div>

</div>

</div>

<div class="bilingual-unit">

<div lang="en">

<p>Here's another example that's a little bit more dynamic and realistic. Once again, the application takes 10 CPU-seconds to complete without the GC, but the steady state allocation rate increases dramatically half-way through, and the live heap size shifts around a bit in the first phase. This example demonstrates how the steady state might look when the live heap size is actually changing, and how a higher allocation rate leads to more frequent GC cycles.</p>

</div>

<div lang="zh-CN">

再来看另一个更动态、更贴近实际的例子。同样，应用在没有 GC 时需要 10 CPU 秒才能完成，但稳态分配速率在中途大幅提高，而且第一阶段的 live heap 大小也会有所变化。这个例子展示了 live heap 大小实际变化时的稳态情况，以及更高的分配速率如何导致 GC 周期更加频繁。

</div>

</div>

<div class="gc-guide-graph" data-config='{
	"fixedCost": 0.04,
	"otherMem": 0,
	"GOGC": "graph2-gogc",
	"memoryLimit": 100000
}' data-workload='[
	{"duration": 1.0, "allocRate": 20, "scanRate": 1024, "newSurvivalRate": 1.00, "oldDeathRate": 0.00},
	{"duration": 1.0, "allocRate": 20, "scanRate": 1024, "newSurvivalRate": 0.00, "oldDeathRate": 0.50},
	{"duration": 1.0, "allocRate": 20, "scanRate": 1024, "newSurvivalRate": 0.50, "oldDeathRate": 0.00},
	{"duration": 1.0, "allocRate": 20, "scanRate": 1024, "newSurvivalRate": 0.00, "oldDeathRate": 0.50},
	{"duration": 1.0, "allocRate": 20, "scanRate": 1024, "newSurvivalRate": 0.50, "oldDeathRate": 0.00},
	{"duration": 5.0, "allocRate": 200, "scanRate": 1024, "newSurvivalRate": 0.02, "oldDeathRate": 1.00}
]'></div>

<div class="gc-guide-graph-controls"> <div> GOGC <input id="graph2-gogc" max="10" min="0" step="0.005" type="range" value="6.64"/> <div class="gc-guide-counter" id="graph2-gogc-display"></div> </div> </div>

<span id="Memory_limit"></span>

### Memory limit｜内存限制

<div class="bilingual-unit">

<div lang="en">

<p>Until Go 1.19, GOGC was the sole parameter that could be used to modify the GC's behavior. While it works great as a way to set a trade-off, it doesn't take into account that available memory is finite. Consider what happens when there's a transient spike in the live heap size: because the GC will pick a total heap size proportional to that live heap size, GOGC must be configured such for the <i>peak</i> live heap size, even if in the usual case a higher GOGC value provides a better trade-off.</p>

</div>

<div lang="zh-CN">

在 Go 1.19 之前，GOGC 是唯一可用于调整 GC 行为的参数。它很适合用来设定取舍，但没有考虑到可用内存是有限的。设想 live heap 大小出现暂时性峰值时会发生什么：由于 GC 选择的总堆大小与 live heap 大小成正比，因此必须根据<strong>峰值</strong> live heap 大小来配置 GOGC，即使在通常情况下，较高的 GOGC 值能带来更好的取舍。

</div>

</div>

<div class="bilingual-unit">

<div lang="en">

The visualization below demonstrates this transient heap spike situation.

</div>

<div lang="zh-CN">

下面的可视化展示了这种堆暂时性峰值情况。

</div>

</div>

<div class="gc-guide-graph" data-config='{
	"fixedCost": 0.04,
	"otherMem": 0,
	"GOGC": "graph3-gogc",
	"memoryLimit": 100000
}' data-workload='[
	{"duration": 1.0, "allocRate": 20, "scanRate": 1024, "newSurvivalRate": 1.00, "oldDeathRate": 0.00},
	{"duration": 4.0, "allocRate": 20, "scanRate": 1024, "newSurvivalRate": 0.00, "oldDeathRate": 0.00},
	{"duration": 0.5, "allocRate": 20, "scanRate": 1024, "newSurvivalRate": 1.00, "oldDeathRate": 0.00},
	{"duration": 0.5, "allocRate": 20, "scanRate": 1024, "newSurvivalRate": 0.00, "oldDeathRate": 0.00},
	{"duration": 0.5, "allocRate": 20, "scanRate": 1024, "newSurvivalRate": 0.00, "oldDeathRate": 0.50},
	{"duration": 3.5, "allocRate": 20, "scanRate": 1024, "newSurvivalRate": 0.00, "oldDeathRate": 0.00}
]'></div>

<div class="gc-guide-graph-controls"> <div> GOGC <input id="graph3-gogc" max="10" min="0" step="0.005" type="range" value="6.64"/> <div class="gc-guide-counter" id="graph3-gogc-display"></div> </div> </div>

<div class="bilingual-unit">

<div lang="en">

<p>If the example workload is running in a container with a bit over 60 MiB of memory available, then GOGC can't be increased beyond 100, even though the rest of the GC cycles have the available memory to make use of that extra memory. Furthermore, in some applications, these transient peaks can be rare and hard to predict, leading to occasional, unavoidable, and potentially costly out-of-memory conditions.</p>

</div>

<div lang="zh-CN">

如果示例工作负载运行在可用内存略高于 60 MiB 的容器中，那么 GOGC 就无法提高到 100 以上，即使其他 GC 周期都有足够的可用内存，可以利用额外的内存。此外，在某些应用中，这些暂时性峰值可能很少出现且难以预测，从而导致偶发、无法避免且代价可能很高的内存耗尽情况。

</div>

</div>

<div class="bilingual-unit">

<div lang="en">

<p>That's why in the 1.19 release, Go added support for setting a runtime memory limit. The memory limit may be configured either via the <code>GOMEMLIMIT</code> environment variable which all Go programs recognize, or through the <code>SetMemoryLimit</code> function available in the <code>runtime/debug</code> package.</p>

</div>

<div lang="zh-CN">

因此，Go 在 1.19 版本中新增了设置运行时内存限制的支持。可以通过所有 Go 程序都能识别的 `GOMEMLIMIT` 环境变量来配置内存限制，也可以调用 `runtime/debug` 包中的 `SetMemoryLimit` 函数来配置。

</div>

</div>

<div class="bilingual-unit">

<div lang="en">

This memory limit sets a maximum on the <em>total amount of memory that the Go runtime can use</em>. The specific set of memory included is defined in terms of [`runtime.MemStats`](<https://pkg.go.dev/runtime#MemStats>) as the expression

</div>

<div lang="zh-CN">

此内存限制设定了<strong>Go 运行时可以使用的内存总量上限</strong>。纳入计算的具体内存范围，使用 [`runtime.MemStats`](<https://pkg.go.dev/runtime#MemStats>) 中的表达式定义：

</div>

</div>

<div class="bilingual-unit">

<div lang="en">

`Sys` `-` `HeapReleased`

</div>

<div lang="zh-CN">

`Sys` `-` `HeapReleased`

</div>

</div>

<div class="bilingual-unit">

<div lang="en">

or equivalently in terms of the [`runtime/metrics`](<https://pkg.go.dev/runtime/metrics>) package,

</div>

<div lang="zh-CN">

或者等价地，使用 [`runtime/metrics`](<https://pkg.go.dev/runtime/metrics>) 包表示为：

</div>

</div>

<div class="bilingual-unit">

<div lang="en">

`/memory/classes/total:bytes` `-` `/memory/classes/heap/released:bytes`

</div>

<div lang="zh-CN">

`/memory/classes/total:bytes` `-` `/memory/classes/heap/released:bytes`

</div>

</div>

<div class="bilingual-unit">

<div lang="en">

Because the Go GC has explicit control over how much heap memory it uses, it sets the total heap size based on this memory limit and how much other memory the Go runtime uses.

</div>

<div lang="zh-CN">

由于 Go GC 能够显式控制其使用的堆内存量，因此它会根据此内存限制以及 Go 运行时使用的其他内存来设定总堆大小。

</div>

</div>

<div class="bilingual-unit">

<div lang="en">

The visualization below depicts the same single-phase steady state workload from the GOGC section, but this time with an extra 10 MiB of overhead from the Go runtime and with an adjustable memory limit. Try shifting around both GOGC and the memory limit and see what happens.

</div>

<div lang="zh-CN">

下面的可视化展示了 GOGC 部分中相同的单阶段稳态工作负载，但这次加入了 Go 运行时额外产生的 10 MiB 开销，并且内存限制可以调整。试着分别调整 GOGC 和内存限制，看看会发生什么。

</div>

</div>

<div class="gc-guide-graph" data-config='{
	"fixedCost": 0.04,
	"otherMem": 10,
	"GOGC": "graph4-gogc",
	"memoryLimit": "graph4-memlimit"
}' data-workload='[
	{"duration": 1.0, "allocRate": 20, "scanRate": 1024, "newSurvivalRate": 1.00, "oldDeathRate": 0},
	{"duration": 9.0, "allocRate": 20, "scanRate": 1024, "newSurvivalRate": 0.00, "oldDeathRate": 0}
]'></div>

<div class="gc-guide-graph-controls"> <div> GOGC <input id="graph4-gogc" max="10" min="0" step="0.005" type="range" value="6.64"/> <div class="gc-guide-counter" id="graph4-gogc-display"></div> </div> <div> Memory Limit <input id="graph4-memlimit" max="100" min="1" step="0.5" type="range" value="100"/> <div class="gc-guide-counter" id="graph4-memlimit-display"></div> </div> </div>

<div class="bilingual-unit">

<div lang="en">

<p>Notice that when the memory limit is lowered below the peak memory that's determined by GOGC (42 MiB for a GOGC of 100), the GC runs more frequently to keep the peak memory within the limit.</p>

</div>

<div lang="zh-CN">

请注意，当内存限制低于由 GOGC 决定的峰值内存（GOGC 为 100 时是 42 MiB）时，为了将峰值内存控制在限制内，GC 会更频繁地运行。

</div>

</div>

<div class="bilingual-unit">

<div lang="en">

Returning to our previous example of the transient heap spike, by setting a memory limit and turning up GOGC, we can get the best of both worlds: no memory limit breach, and better resource economy. Try out the interactive visualization below.

</div>

<div lang="zh-CN">

回到前面瞬时堆内存激增的例子，通过设置内存限制并调高 GOGC，我们可以兼得两者之利：既不超出内存限制，又能更经济地使用资源。请试用下面的交互式可视化。

</div>

</div>

<div class="gc-guide-graph" data-config='{
	"fixedCost": 0.04,
	"otherMem": 0,
	"GOGC": "graph5-gogc",
	"memoryLimit": "graph5-memlimit"
}' data-workload='[
	{"duration": 1.0, "allocRate": 20, "scanRate": 1024, "newSurvivalRate": 1.00, "oldDeathRate": 0.00},
	{"duration": 4.0, "allocRate": 20, "scanRate": 1024, "newSurvivalRate": 0.00, "oldDeathRate": 0.00},
	{"duration": 0.5, "allocRate": 20, "scanRate": 1024, "newSurvivalRate": 1.00, "oldDeathRate": 0.00},
	{"duration": 0.5, "allocRate": 20, "scanRate": 1024, "newSurvivalRate": 0.00, "oldDeathRate": 0.00},
	{"duration": 0.5, "allocRate": 20, "scanRate": 1024, "newSurvivalRate": 0.00, "oldDeathRate": 0.50},
	{"duration": 3.5, "allocRate": 20, "scanRate": 1024, "newSurvivalRate": 0.00, "oldDeathRate": 0.00}
]'></div>

<div class="gc-guide-graph-controls"> <div> GOGC <input id="graph5-gogc" max="10" min="0" step="0.005" type="range" value="6.64"/> <div class="gc-guide-counter" id="graph5-gogc-display"></div> </div> <div> Memory Limit <input id="graph5-memlimit" max="100" min="1" step="0.5" type="range" value="100"/> <div class="gc-guide-counter" id="graph5-memlimit-display"></div> </div> </div>

<div class="bilingual-unit">

<div lang="en">

<p>Notice that with some values of GOGC and the memory limit, peak memory use stops at whatever the memory limit is, but that the rest of the program's execution still obeys the total heap size rule set by GOGC.</p>

</div>

<div lang="zh-CN">

请注意，在某些 GOGC 和内存限制取值下，峰值内存使用量会停在内存限制处，但程序其余部分的执行仍遵循由 GOGC 设定的总堆大小规则。

</div>

</div>

<div class="bilingual-unit">

<div lang="en">

<p>This observation leads to another interesting detail: even when GOGC is set to off, the memory limit is still respected! In fact, this particular configuration represents a <i>maximization of resource economy</i> because it sets the minimum GC frequency required to maintain some memory limit. In this case, <i>all</i> of the program's execution has the heap size rise to meet the memory limit.</p>

</div>

<div lang="zh-CN">

这一观察还揭示了另一个有趣的细节：即使将 GOGC 设为 off，内存限制仍会得到遵守！事实上，这种特定配置实现了<strong>资源利用效率最大化</strong>，因为它设定了维持某个内存限制所需的最低 GC 频率。在这种情况下，程序的<strong>整个</strong>执行过程中，堆大小都会增长到内存限制。

</div>

</div>

<div class="bilingual-unit">

<div lang="en">

<p>Now, while the memory limit is clearly a powerful tool, <b>the use of a memory limit does not come without a cost</b>, and certainly doesn't invalidate the utility of GOGC.</p>

</div>

<div lang="zh-CN">

现在，尽管内存限制显然是一项强大的工具，<strong>使用内存限制也并非没有代价</strong>，GOGC 的作用也不会因此失去意义。

</div>

</div>

<div class="bilingual-unit">

<div lang="en">

Consider what happens when the live heap grows large enough to bring total memory use close to the memory limit. In the steady state visualization above, try turning GOGC off and then slowly lowering the memory limit further and further to see what happens. Notice that the total time the application takes will start to grow in an unbounded manner as the GC is constantly executing to maintain an impossible memory limit.

</div>

<div lang="zh-CN">

考虑一下，当 live heap 增长到足以使总内存使用量接近内存限制时会发生什么。在上面的稳态可视化中，试着关闭 GOGC，然后逐步降低内存限制，看看会发生什么。请注意，应用程序的总运行时间会开始无界增长，因为 GC 为了维持一个无法实现的内存限制而不断执行。

</div>

</div>

<div class="bilingual-unit">

<div lang="en">

<p>This situation, where the program fails to make reasonable progress due to constant GC cycles, is called <b>thrashing</b>. It's particularly dangerous because it effectively stalls the program. Even worse, it can happen for exactly the same situation we were trying to avoid with GOGC: a large enough transient heap spike can cause a program to stall indefinitely! Try reducing the memory limit (around 30 MiB or lower) in the transient heap spike visualization and notice how the worst behavior specifically starts with the heap spike.</p>

</div>

<div lang="zh-CN">

程序因 GC 周期不断运行而无法取得合理进展的情况称为<strong>抖动（thrashing）</strong>。这种情况尤其危险，因为它实际上会使程序停滞。更糟的是，恰恰是我们试图通过 GOGC 避免的同一种情况也可能导致它发生：足够大的瞬时堆内存激增可能使程序无限期停滞！请在瞬时堆内存激增可视化中调低内存限制（约 30 MiB 或更低），并注意最糟糕的行为具体从堆内存激增开始出现。

</div>

</div>

<div class="bilingual-unit">

<div lang="en">

In many cases, an indefinite stall is worse than an out-of-memory condition, which tends to result in a much faster failure.

</div>

<div lang="zh-CN">

在许多情况下，无限期停滞比内存耗尽更糟；后者通常会导致更快的故障。

</div>

</div>

<div class="bilingual-unit">

<div lang="en">

For this reason, the memory limit is defined to be <strong>soft</strong>. The Go runtime makes no guarantees that it will maintain this memory limit under all circumstances; it only promises some reasonable amount of effort. This relaxation of the memory limit is critical to avoiding thrashing behavior, because it gives the GC a way out: let memory use surpass the limit to avoid spending too much time in the GC.

</div>

<div lang="zh-CN">

因此，内存限制被定义为<strong>软限制</strong>。Go 运行时并不保证在所有情况下都维持这一内存限制；它只承诺尽合理努力。放宽内存限制对于避免抖动至关重要，因为这为 GC 提供了退路：让内存使用量超过限制，以免在 GC 上花费过多时间。

</div>

</div>

<div class="bilingual-unit">

<div lang="en">

<p>How this works internally is the GC sets an upper limit on the amount of CPU time it can use over some time window (with some hysteresis for very short transient spikes in CPU use). This limit is currently set at roughly 50%, with a <code>2 * GOMAXPROCS</code> CPU-second window. The consequence of limiting GC CPU time is that the GC's work is delayed, meanwhile the Go program may continue allocating new heap memory, even beyond the memory limit.</p>

</div>

<div lang="zh-CN">

其内部机制是：GC 会对自己在某个时间窗口内可使用的 CPU 时间设定上限（对于非常短暂的 CPU 使用峰值，还会采用一定的迟滞处理）。目前这一上限约为 50%，时间窗口为 `2 * GOMAXPROCS` CPU 秒。限制 GC 的 CPU 时间会导致 GC 工作延迟；与此同时，Go 程序可能继续分配新的堆内存，甚至超过内存限制。

</div>

</div>

<div class="bilingual-unit">

<div lang="en">

<p>The intuition behind the 50% GC CPU limit is based on the worst-case impact on a program with ample available memory. In the case of a misconfiguration of the memory limit, where it is set too low mistakenly, the program will slow down at most by 2x, because the GC can't take more than 50% of its CPU time away.</p>

</div>

<div lang="zh-CN">

50% GC CPU 上限背后的直觉，基于它对可用内存充足的程序所造成的最坏影响。若内存限制配置错误，误设得过低，程序最多会慢 2 倍，因为 GC 不能占用超过 50% 的 CPU 时间。

</div>

</div>

<div class="gc-guide-note">

<div class="bilingual-unit">

<div lang="en">

Note: the visualizations on this page do not simulate the GC CPU limit.

</div>

<div lang="zh-CN">

注意：本页的可视化没有模拟 GC CPU 上限。

</div>

</div>

</div>

<span id="Suggested_uses"></span>

#### Suggested uses｜建议用法

<div class="bilingual-unit">

<div lang="en">

<p>While the memory limit is a powerful tool, and the Go runtime takes steps to mitigate the worst behaviors from misuse, it's still important to use it thoughtfully. Below is a collection of tidbits of advice about where the memory limit is most useful and applicable, and where it might cause more harm than good.</p>

</div>

<div lang="zh-CN">

虽然内存限制是一项强大的工具，而且 Go 运行时会采取措施缓解误用造成的最坏影响，但仍须审慎使用。下面汇总了一些建议，说明内存限制在哪些情况下最有用、最适用，以及在哪些情况下可能弊大于利。

</div>

</div>

<ul> <li> <div><div class="bilingual-unit"><div lang="en"> <b>Do</b> take advantage of the memory limit when the execution environment of your Go program is entirely within your control, and the Go program is the only program with access to some set of resources (i.e. some kind of memory reservation, like a container memory limit). </div><div lang="zh-CN"><b>应当</b>在 Go 程序的执行环境完全由你掌控，且只有该 Go 程序能够访问某组资源（即某种内存预留，例如容器内存限制）时，充分利用内存限制。</div></div></div> <div><div class="bilingual-unit"><div lang="en"> A good example is the deployment of a web service into containers with a fixed amount of available memory. </div><div lang="zh-CN">一个很好的例子是将 Web 服务部署到可用内存量固定的容器中。</div></div></div> <div><div class="bilingual-unit"><div lang="en"> <b>In this case, a good rule of thumb is to leave an additional 5-10% of headroom to account for memory sources the Go runtime is unaware of. </b> </div><div lang="zh-CN"><b>在这种情况下，一个实用的经验法则是额外预留 5-10% 的余量，以计入 Go 运行时无法感知的内存来源。</b></div></div></div> </li> <li> <div><div class="bilingual-unit"><div lang="en"> <b>Do</b> feel free to adjust the memory limit in real time to adapt to changing conditions. </div><div lang="zh-CN"><b>应当</b>放心地实时调整内存限制，以适应不断变化的情况。</div></div></div> <div><div class="bilingual-unit"><div lang="en"> A good example is a cgo program where C libraries temporarily need to use substantially more memory. </div><div lang="zh-CN">一个很好的例子是使用 cgo 的程序，其中的 C 库会暂时需要多得多的内存。</div></div></div> </li> <li> <div><div class="bilingual-unit"><div lang="en"> <b>Don't</b> set GOGC to off with a memory limit if the Go program might share some of its limited memory with other programs, and those programs are generally decoupled from the Go program. Instead, keep the memory limit since it may help to curb undesirable transient behavior, but set GOGC to some smaller, reasonable value for the average case. </div><div lang="zh-CN"><b>不要</b>在设置了内存限制时将 GOGC 设为 off，前提是 Go 程序可能与其他程序共享有限的内存，且这些程序通常与 Go 程序彼此独立。相反，应保留内存限制，因为它可能有助于抑制不理想的瞬时行为，同时将 GOGC 设为一个较小且合理的值，以适应一般情况。</div></div></div> <div><div class="bilingual-unit"><div lang="en"> While it may be tempting to try and "reserve" memory for co-tenant programs, unless the programs are fully synchronized (e.g. the Go program calls some subprocess and blocks while its callee executes), the result will be less reliable as inevitably both programs will need more memory. Letting the Go program use less memory when it doesn't need it will generate a more reliable result overall. This advice also applies to overcommit situations, where the sum of memory limits of containers running on one machine may exceed the actual physical memory available to the machine. </div><div lang="zh-CN">虽然可能很想为共同租户程序尝试“预留”内存，但除非这些程序完全同步（例如，Go 程序调用某个子进程，并在被调用程序执行期间阻塞），否则结果会更不可靠，因为两个程序终究都需要更多内存。让 Go 程序在不需要内存时少用一些，整体上会带来更可靠的结果。这条建议也适用于超额承诺的情况：在一台机器上运行的容器，其内存限制之和可能超过该机器实际可用的物理内存。</div></div></div> </li> <li> <div><div class="bilingual-unit"><div lang="en"> <b>Don't</b> use the memory limit when deploying to an execution environment you don't control, especially when your program's memory use is proportional to its inputs. </div><div lang="zh-CN"><b>不要</b>在你无法控制的执行环境中部署时使用内存限制，尤其是当程序的内存使用量与输入成正比时。</div></div></div> <div><div class="bilingual-unit"><div lang="en"> A good example is a CLI tool or a desktop application. Baking a memory limit into the program when it's unclear what kind of inputs it might be fed, or how much memory might be available on the system can lead to confusing crashes and poor performance. Plus, an advanced end-user can always set a memory limit if they wish. </div><div lang="zh-CN">命令行工具或桌面应用程序就是很好的例子。如果不清楚程序会接收什么样的输入，或者系统可能提供多少内存，却将内存限制固化到程序中，可能会导致令人困惑的崩溃和糟糕的性能。此外，高级终端用户若有需要，随时可以自行设置内存限制。</div></div></div> </li> <li> <div><div class="bilingual-unit"><div lang="en"> <b>Don't</b> set a memory limit to avoid out-of-memory conditions when a program is already close to its environment's memory limits. </div><div lang="zh-CN"><b>不要</b>在程序已经接近其执行环境的内存限制时，通过设置内存限制来避免内存不足。</div></div></div> <div><div class="bilingual-unit"><div lang="en"> This effectively replaces an out-of-memory risk with a risk of severe application slowdown, which is often not a favorable trade, even with the efforts Go makes to mitigate thrashing. In such a case, it would be much more effective to either increase the environment's memory limits (and <i>then</i> potentially set a memory limit) or decrease GOGC (which provides a much cleaner trade-off than thrashing-mitigation does). </div><div lang="zh-CN">这实际上是用应用程序严重变慢的风险取代内存不足的风险，通常并非划算的取舍，即使 Go 尽力缓解抖动也是如此。在这种情况下，更有效的做法是提高执行环境的内存限制（<strong>然后</strong>再考虑设置内存限制），或者降低 GOGC（与缓解抖动相比，这种取舍要清晰得多）。</div></div></div> </li> </ul>

<span id="Latency"></span>

### Latency｜延迟

<div class="bilingual-unit">

<div lang="en">

<p>The visualizations in this document have modeled the application as paused while the GC is executing. GC implementations do exist that behave this way, and they're referred to as "stop-the-world" GCs.</p>

</div>

<div lang="zh-CN">

本文档中的可视化将应用程序建模为在 GC 执行期间暂停。有些 GC 实现确实会以这种方式运行，它们被称为“stop-the-world”GC。

</div>

</div>

<div class="bilingual-unit">

<div lang="en">

The Go GC, however, is not fully stop-the-world and does most of its work concurrently with the application. This is primarily to reduce application <em>latencies</em>. Specifically, the end-to-end duration of a single unit of computation (e.g. a web request). Thus far, this document mainly considered application <em>throughput</em> (e.g. web requests handled per second). Note that each example in the [GC cycle](<#The_GC_cycle>) section focused on the total CPU duration of an executing program. However, such a duration is far less meaningful for say, a web service. While throughput is still important for a web service (i.e. queries per second), often the latency of each individual request matters even more.

</div>

<div lang="zh-CN">

然而，Go GC 并非完全 stop-the-world，它的大部分工作都与应用程序并发执行。这主要是为了降低应用程序的<strong>延迟</strong>。具体来说，就是单个计算单元的端到端耗时（例如，一个 Web 请求）。到目前为止，本文档主要讨论的是应用程序的<strong>吞吐量</strong>（例如，每秒处理的 Web 请求数）。请注意，“[GC cycle](<#The_GC_cycle>)”一节中的每个示例都关注正在执行的程序所消耗的 CPU 总时长。但对于 Web 服务之类的程序，这种时长远没有那么有意义。吞吐量对 Web 服务仍然很重要（即每秒查询数），但通常每个请求各自的延迟更加重要。

</div>

</div>

<div class="bilingual-unit">

<div lang="en">

<p>In terms of latency, a stop-the-world GC may require a considerable length of time to execute both its mark and sweep phases, during which the application, and in the context of a web service, any in-flight request, is unable to make further progress. Instead, the Go GC avoids making the length of any global application pauses proportional to the size of the heap, and that the core tracing algorithm is performed while the application is actively executing. (The pauses are more strongly proportional to GOMAXPROCS algorithmically, but most commonly are dominated by the time it takes to stop running goroutines.) Collecting concurrently is not without cost: in practice it often leads to a design with lower throughput than an equivalent stop-the-world garbage collector. However,  it's important to note that <i>lower latency does not inherently mean lower throughput</i>, and the performance of the Go garbage collector has steadily improved over time, in both latency and throughput.</p>

</div>

<div lang="zh-CN">

从延迟的角度来看，stop-the-world GC 的标记和清扫阶段都可能需要相当长的执行时间，在此期间，应用程序无法继续推进；对于 Web 服务来说，任何正在处理中的请求也无法取得进展。相较之下，Go GC 避免了全局应用程序暂停时长与堆大小成正比，并且核心追踪算法是在应用程序 активно运行时执行的。（从算法上说，暂停时长与 GOMAXPROCS 的关系更为密切，但在大多数情况下，主导因素是停止正在运行的 goroutine 所需的时间。）并发回收并非没有代价：实践中，它往往会导致吞吐量低于等效的 stop-the-world 垃圾收集器的设计。不过需要注意，<strong>延迟较低并不必然意味着吞吐量较低</strong>；随着时间推移，Go 垃圾收集器在延迟和吞吐量方面的性能都稳步提升。

</div>

</div>

<div class="bilingual-unit">

<div lang="en">

<p>The concurrent nature of Go's current GC does not invalidate anything discussed in this document so far: none of the statements relied on this design choice. GC frequency is still the primary way the GC trades off between CPU time and memory for throughput, and in fact, it also takes on this role for latency. This is because most of the costs for the GC are incurred while the mark phase is active.</p>

</div>

<div lang="zh-CN">

Go 当前 GC 的并发特性并不推翻本文档迄今讨论的任何内容：其中的说法都不依赖这一设计选择。就吞吐量而言，GC 频率仍然是 GC 在 CPU 时间与内存之间权衡的主要手段；事实上，在延迟方面它也承担这一作用。这是因为 GC 的大部分开销都发生在标记阶段运行期间。

</div>

</div>

<div class="bilingual-unit">

<div lang="en">

The key takeaway then, is that <strong>reducing GC frequency may also lead to latency improvements</strong>. This applies not only to reductions in GC frequency from modifying tuning parameters, like increasing GOGC and/or the memory limit, but also applies to the optimizations described in the [optimization guide](<#Optimization_guide>).

</div>

<div lang="zh-CN">

因此，关键结论是，<strong>降低 GC 频率也可能改善延迟</strong>。这不仅适用于通过调整参数来降低 GC 频率，例如增大 GOGC 和/或内存限制，也适用于[优化指南](<#Optimization_guide>)中描述的优化。

</div>

</div>

<div class="bilingual-unit">

<div lang="en">

However, latency is often more complex to understand than throughput, because it is a product of the moment-to-moment execution of the program and not just an aggregation of costs. As a result, the connection between latency and GC frequency is less direct. Below is a list of possible sources of latency for those inclined to dig deeper.

</div>

<div lang="zh-CN">

不过，延迟通常比吞吐量更复杂，也更难理解，因为它取决于程序每时每刻的执行情况，而不只是成本的汇总。因此，延迟与 GC 频率之间的联系不那么直接。下面列出了一些可能的延迟来源，供希望深入探究的人参考。

</div>

</div>

<ol> <li><div class="bilingual-unit"><div lang="en"> Brief stop-the-world pauses when the GC transitions between the mark and sweep phases, </div><div lang="zh-CN">GC 在标记阶段与清扫阶段之间切换时出现的短暂 stop-the-world 暂停，</div></div></li> <li><div class="bilingual-unit"><div lang="en"> Scheduling delays because the GC takes 25% of CPU resources when in the mark phase, </div><div lang="zh-CN">GC 在标记阶段占用 25% CPU 资源所导致的调度延迟，</div></div></li> <li><div class="bilingual-unit"><div lang="en"> User goroutines assisting the GC in response to a high allocation rate, </div><div lang="zh-CN">分配速率较高时，用户 goroutine 为协助 GC 而产生的开销，</div></div></li> <li><div class="bilingual-unit"><div lang="en"> Pointer writes requiring additional work while the GC is in the mark phase, and </div><div lang="zh-CN">GC 处于标记阶段时，指针写入需要执行额外工作，以及</div></div></li> <li><div class="bilingual-unit"><div lang="en"> Running goroutines must be suspended for their roots to be scanned. </div><div lang="zh-CN">扫描 roots 时，必须暂停正在运行的 goroutine。</div></div></li> </ol>

<div class="bilingual-unit">

<div lang="en">

These latency sources are visible in [execution traces](<https://go.dev/doc/diagnostics#execution-tracer>), except for pointer writes requiring additional work.

</div>

<div lang="zh-CN">

除指针写入所需的额外工作外，这些延迟来源都能在[执行跟踪](<https://go.dev/doc/diagnostics#execution-tracer>)中观察到。

</div>

</div>

<span id="Finalizers_cleanups_and_weak_pointers"></span>

### Finalizers, cleanups, and weak pointers｜终结器、清理函数和弱指针

<div class="bilingual-unit">

<div lang="en">

<p>Garbage collection provides the illusion of infinite memory using only finite memory. Memory is allocated but never explicitly freed, which enables simpler APIs and concurrent algorithms compared to bare-bones manual memory management. (Some languages with manually managed memory use alternative approaches such as "smart pointers" and compile-time ownership tracking to ensure that objects are freed, but these features are deeply embedded into the API design conventions in these languages.)</p>

</div>

<div lang="zh-CN">

垃圾回收只用有限的内存，就营造出拥有无限内存的假象。内存会被分配，但不会显式释放；与最基本的手动内存管理相比，这使 API 和并发算法更简单。（一些采用手动内存管理的语言会使用其他方法，例如“智能指针”和编译期所有权跟踪，来确保对象得到释放；但这些特性深深融入了这些语言的 API 设计惯例中。）

</div>

</div>

<div class="bilingual-unit">

<div lang="en">

<p>Only the live objects—those reachable from a global variable or a computation in some goroutine—can affect the behavior of the program. Any time after an object becomes unreachable ("dead"), it may be safely recycled by the GC. This allows for a wide variety of GC designs, such as the tracing design used by Go today. The death of an object is not an observable event at the language level.</p>

</div>

<div lang="zh-CN">

只有存活对象——也就是可从全局变量或某个 goroutine 中的计算到达的对象——才能影响程序的行为。对象一旦变得不可达（“死亡”），GC 就可以在任何时候安全地回收它。这使 GC 设计有了多种选择，例如 Go 目前使用的追踪式设计。在语言层面，对象死亡不是可观察到的事件。

</div>

</div>

<div class="bilingual-unit">

<div lang="en">

<p>However, Go's runtime library provides three features that break that illusion: <a href="https://go.dev/pkg/runtime#AddCleanup">cleanups</a>, <a href="https://go.dev/pkg/weak#Pointer">weak pointers</a>, and <a href="https://go.dev/pkg/runtime#SetFinalizer">finalizers</a>. Each of these features provides some way to observe and react to object death, and in the case of finalizers, even reverse it. This of course complicates Go programs and adds an additional burden to the GC implementation. Nonetheless, these features exist because they are useful in a variety of circumstances, and Go programs use them and benefit from them all the time.</p>

</div>

<div lang="zh-CN">

不过，Go 的运行时库提供了三项会打破这种假象的特性：[清理函数](<https://go.dev/pkg/runtime#AddCleanup>)、[弱指针](<https://go.dev/pkg/weak#Pointer>)和[终结器](<https://go.dev/pkg/runtime#SetFinalizer>)。这些特性都提供了某种方式来观察并响应对象死亡；终结器甚至可以逆转对象死亡。当然，这会让 Go 程序变得更复杂，也会增加 GC 实现的负担。尽管如此，这些特性在各种场景中都有用处，因此它们一直存在，Go 程序也一直在使用并从中受益。

</div>

</div>

<div class="bilingual-unit">

<div lang="en">

For the details of each feature, refer to its package documentation ([runtime.AddCleanup](<https://go.dev/pkg/runtime#AddCleanup>), [weak.Pointer](<https://go.dev/pkg/weak#Pointer>), [runtime.SetFinalizer](<https://go.dev/pkg/runtime#SetFinalizer>)). Below is some general advice for using these features, outlines of common issues you can run into with each feature, and advice for testing uses of these features.

</div>

<div lang="zh-CN">

各项特性的详细信息请参阅对应的包文档（[runtime.AddCleanup](<https://go.dev/pkg/runtime#AddCleanup>)、[weak.Pointer](<https://go.dev/pkg/weak#Pointer>)、[runtime.SetFinalizer](<https://go.dev/pkg/runtime#SetFinalizer>)）。下文提供使用这些特性的一般建议、使用每项特性时可能遇到的常见问题概要，以及测试这些特性用法的建议。

</div>

</div>

<span id="General_advice"></span>

#### General advice｜一般建议

<ul> <li> <div><div class="bilingual-unit"><div lang="en"> <b> Write unit tests. </b> </div><div lang="zh-CN"><b> 编写单元测试。 </b></div></div></div> <div><div class="bilingual-unit"><div lang="en"> The exact timing of cleanups, weak pointers, and finalizers can be difficult to predict, and it's easy to convince yourself that everything works, even after many consecutive executions. But it's also easy to make subtle mistakes. <a href="#Testing_object_death">Writing tests</a> for them can be tricky, but given that they're so subtle to use, testing is even more important usual. </div><div lang="zh-CN">清理函数、弱指针和终结器何时确切执行很难预测；即使连续运行多次，也很容易让自己相信一切正常。但犯下微妙错误也同样容易。<a href="#Testing_object_death">为它们编写测试</a>可能颇具挑战，但鉴于它们的使用如此微妙，测试比平常更加重要。</div></div></div> </li> <li> <div><div class="bilingual-unit"><div lang="en"> <b> Avoid using these features directly in typical Go code. </b> </div><div lang="zh-CN"><b> 避免在典型的 Go 代码中直接使用这些特性。 </b></div></div></div> <div><div class="bilingual-unit"><div lang="en"> These are low-level features with subtle restrictions and behaviors. For instance, there's no guarantee cleanups or finalizers will be run at program exit, or at all for that matter. The long comments in their API documentation should be seen as a warning. The vast majority of Go code does not benefit from using these features directly, only indirectly. </div><div lang="zh-CN">这些都是底层特性，带有微妙的限制和行为。例如，无法保证清理函数或终结器会在程序退出时运行，甚至无法保证它们一定会运行。其 API 文档中冗长的注释应当被视为警告。绝大多数 Go 代码并不会直接从使用这些特性中受益，只会间接受益。</div></div></div> </li> <li> <div><div class="bilingual-unit"><div lang="en"> <b> Encapsulate the use of these mechanisms within a package. </b> </div><div lang="zh-CN"><b> 将这些机制的使用封装在包内。 </b></div></div></div> <div><div class="bilingual-unit"><div lang="en"> Where possible, do not allow the use of these mechanisms to leak into the public API of your package; provide interfaces that make it hard or impossible for users to misuse them. For example, instead of asking the user to set up a cleanup on some C-allocated memory to free it, write a wrapper package and hide that detail inside. </div><div lang="zh-CN">尽可能不要让这些机制的使用泄漏到包的公共 API 中；应提供接口，让用户难以或无法误用它们。例如，不要要求用户为某些 C 分配的内存设置清理函数来释放它，而应编写一个包装包，将这一细节隐藏在包内。</div></div></div> </li> <li> <div><div class="bilingual-unit"><div lang="en"> <b> Restrict access to objects that have finalizers, cleanups, and weak pointers to the package that created and applied them. </b> </div><div lang="zh-CN"><b> 将对带有终结器、清理函数和弱指针的对象的访问限制在创建并应用这些特性的包内。 </b></div></div></div> <div><div class="bilingual-unit"><div lang="en"> This is related to the previous point, but is worth calling out explicitly, since it's a very powerful pattern for using these features in a less error-prone way. For example, the <a href="https://go.dev/pkg/unique">unique package</a> uses weak pointers under the hood, but completely encasulates the objects that are weakly pointed-to. Those values can never be mutated by the rest of the application, it can only be copied through the <a href="https://go.dev/pkg/unique#Handle.Value">Value method</a>, preserving the illusion of infinite memory for package users. </div><div lang="zh-CN">这一点与上一条有关，但值得明确指出，因为这是以较少出错的方式使用这些特性的一种非常有效的模式。例如，<a href="https://go.dev/pkg/unique">unique package</a> 在底层使用弱指针，但会完全封装被弱引用的对象。应用程序的其他部分永远无法修改这些值，只能通过 <a href="https://go.dev/pkg/unique#Handle.Value">Value method</a> 复制它们，从而让包的用户继续拥有内存无限的假象。</div></div></div> </li> <li> <div><div class="bilingual-unit"><div lang="en"> <b> Prefer cleaning up non-memory resources deterministically when possible, with finalizers and cleanups as a fallback. </b> </div><div lang="zh-CN"><b> 尽可能确定性地清理非内存资源，并将终结器和清理函数作为后备手段。 </b></div></div></div> <div><div class="bilingual-unit"><div lang="en"> Cleanups and finalizers are a good fit for memory resources such as memory allocated externally, like from C, or references to an <code>mmap</code> mapping. Memory allocated by C's malloc must eventually be freed by C's free. A finalizer that calls <code>free</code>, attached to a wrapper object for the C memory, is a reasonable way to ensure that C memory is eventually reclaimed as a consequence of garbage collection. </div><div lang="zh-CN">清理函数和终结器适用于内存资源，例如外部分配的内存（如由 C 分配的内存），或对 <code>mmap</code> 映射的引用。由 C 的 malloc 分配的内存最终必须由 C 的 free 释放。将调用 <code>free</code> 的终结器附加到包装 C 内存的对象上，是确保该内存最终因垃圾回收而得到回收的一种合理方式。</div></div></div> <div><div class="bilingual-unit"><div lang="en"> However, non-memory resources, like file descriptors, tend to be subject to system limits that the Go runtime is generally unaware of. In addition, the timing of the garbage collector in a given Go program is usually something a package author has little control over (for instance, how often the GC runs is controlled by <a href="#GOGC">GOGC</a>, which can be set by operators to a variety of different values in practice). These two facts conspire to make cleanups and finalizers a bad fit to use as the only mechanism for releasing non-memory resources. </div><div lang="zh-CN">然而，文件描述符等非内存资源通常受系统限制，而 Go 运行时通常并不了解这些限制。此外，在给定的 Go 程序中，垃圾回收器的运行时机通常不受包作者控制（例如，GC 的运行频率由 <a href="#GOGC">GOGC</a> 控制，而实际中运维人员可能将其设为各种不同的值）。这两点合在一起，使清理函数和终结器不适合作为释放非内存资源的唯一机制。</div></div></div> <div><div class="bilingual-unit"><div lang="en"> If you're a package author exposing an API that wraps some non-memory resource, consider providing an explicit API for releasing the resource deterministically (through a <code>Close</code> method, or something similar), rather than relying on the garbage collector through cleanups or finalizers. Instead, prefer to use cleanups and finalizers as a best-effort handler for programmer mistakes, either by cleaning up the resource anyway like <a href="https://go.dev/pkg/os#File">os.File</a> does, or by reporting the failure to deterministically clean up back to the user. </div><div lang="zh-CN">如果你是包作者，提供的 API 包装了某种非内存资源，可以考虑提供显式 API，以便确定性地释放该资源（通过 <code>Close</code> 方法或类似方式），而不是依赖清理函数或终结器借助垃圾回收器来释放资源。清理函数和终结器更适合作为尽力而为的机制，用来处理程序员的错误：要么像 <a href="https://go.dev/pkg/os#File">os.File</a> 那样仍然清理该资源，要么向用户报告未能确定性地完成清理。</div></div></div> </li> <li> <div><div class="bilingual-unit"><div lang="en"> <b> Prefer cleanups to finalizers. </b> </div><div lang="zh-CN"><b> 优先使用清理函数，而非终结器。 </b></div></div></div> <div><div class="bilingual-unit"><div lang="en"> Historically, finalizers were added to simplify the interface between Go code and C code and to clean up non-memory resources. The intended use was to apply them to wrapper objects that owned C memory or some other non-memory resource, so that the resource could be released once Go code was done using it. These reasons at least partially explain why finalizers are narrowly scoped, why any given object can only have one finalizer, and why that finalizer must be attached to the first byte of the object only. This limitation already stifles some use-cases. For example, any package that wishes to internally cache some information about an object passed to it cannot clean up that information once the object is gone. </div><div lang="zh-CN">历史上，引入终结器是为了简化 Go 代码与 C 代码之间的接口，并清理非内存资源。预期用法是将终结器用于拥有 C 内存或其他非内存资源的包装对象，这样 Go 代码使用完毕后就可以释放该资源。这些原因至少部分解释了为什么终结器的适用范围狭窄、每个对象只能有一个终结器，以及为什么终结器只能附加到对象的第一个字节上。这一限制已经妨碍了一些用例。例如，任何希望在内部缓存传入对象的相关信息的包，都无法在该对象消失后清理这些信息。</div></div></div> <div><div class="bilingual-unit"><div lang="en"> But worse than that, finalizers are inefficient and error-prone due to the fact that they <a href="https://en.wikipedia.org/wiki/Object_resurrection">resurrect the object</a> they're attached to, so that it can be passed to the finalizer function (and even continue to live beyond that, too). This simple fact means that if the object is part of a reference cycle it can never be freed, and the memory backing the object cannot be reused until at least until the following garbage collection cycle. </div><div lang="zh-CN">更糟的是，由于终结器会<a href="https://en.wikipedia.org/wiki/Object_resurrection">复活所附加的对象</a>，以便将对象传递给终结器函数（而且对象甚至可能在此之后继续存活），因此终结器效率低下且容易出错。这个简单事实意味着，如果对象属于引用环的一部分，它就永远无法释放；而支撑该对象的内存至少要等到下一轮垃圾回收周期之后才能重用。</div></div></div> <div><div class="bilingual-unit"><div lang="en"> Because finalizers resurrect objects, though, they do have a better-defined execution order than cleanups. For this reason, finalizers are still potentially (but rarely) useful for cleaning up structures that have complex destruction ordering requirements. </div><div lang="zh-CN">不过，正因为终结器会复活对象，它们的执行顺序比清理函数有更明确的定义。因此，对于需要复杂销毁顺序的结构，终结器仍可能有用（但这种情况很少见）。</div></div></div> <div><div class="bilingual-unit"><div lang="en"> But for all other uses in Go 1.24 and beyond, we recommend you use cleanups because they are more flexible, less error-prone, and more efficient than finalizers. </div><div lang="zh-CN">但对于 Go 1.24 及更高版本中的所有其他用途，我们建议使用清理函数，因为它们比终结器更灵活、更不容易出错，也更高效。</div></div></div> </li> </ul>

<span id="Common_cleanup_issues"></span>

#### Common cleanup issues｜常见的清理函数问题

<ul> <li> <div><div class="bilingual-unit"><div lang="en"> Objects with attached cleanups must not be reachable from the cleanup function (for example, through a captured local variable). This will prevent the object from being reclaimed and the cleanup from ever running. </div><div lang="zh-CN">带有清理函数的对象不能从清理函数可达（例如，通过被捕获的局部变量）。否则，该对象将无法被回收，清理函数也永远不会运行。</div></div></div> </li>

```go
f := new(myFile)
f.fd = syscall.Open(...)
runtime.AddCleanup(f, func(fd int) {
	syscall.Close(f.fd) // Mistake: We reference f, so this cleanup won't run!
}, f.fd)

```

 <li> <div><div class="bilingual-unit"><div lang="en"> Objects with attached cleanups must not be reachable from the argument to the cleanup function. This will prevent the object from being reclaimed and the cleanup from ever running. </div><div lang="zh-CN">带有清理函数的对象不能从清理函数的参数可达。否则，该对象将无法被回收，清理函数也永远不会运行。</div></div></div> </li>

```go
f := new(myFile)
f.fd = syscall.Open(...)
runtime.AddCleanup(f, func(f *myFile) {
	syscall.Close(f.fd)
}, f) // Mistake: We reference f, so this cleanup wouldn't ever run. This specific case also panics.

```

 <li> <div><div class="bilingual-unit"><div lang="en"> Finalizers have a well-defined execution order, but cleanups do not. Cleanups can also run concurrently with one another. </div><div lang="zh-CN">终结器的执行顺序有明确规定，但清理函数没有。清理函数也可以彼此并发运行。</div></div></div> </li> <li> <div><div class="bilingual-unit"><div lang="en"> Long running cleanups should create a goroutine to avoid blocking the execution of other cleanups. </div><div lang="zh-CN">长时间运行的清理函数应创建一个 goroutine，以免阻塞其他清理函数的执行。</div></div></div> </li> <li> <div><div class="bilingual-unit"><div lang="en"> <code>runtime.GC</code> will not wait until cleanups for unreachable objects are executed, only until they are all queued. </div><div lang="zh-CN"><code>runtime.GC</code> 不会等待不可达对象的清理函数执行完毕，只会等待它们全部进入队列。</div></div></div> </li> </ul>

<span id="Common_weak_pointer_issues"></span>

#### Common weak pointer issues｜常见的弱指针问题

<ul> <li> <div><div class="bilingual-unit"><div lang="en"> Weak pointers can begin returning <code>nil</code> from their <code>Value</code> method at unexpected times. Always guard the call to <code>Value</code> with a <code>nil</code> check and have a backup plan. </div><div lang="zh-CN">弱指针的 <code>Value</code> 方法可能会在意料之外的时刻开始返回 <code>nil</code>。调用 <code>Value</code> 时务必检查是否为 <code>nil</code>，并准备好备用方案。</div></div></div> </li> <li> <div><div class="bilingual-unit"><div lang="en"> When weak pointers are used as map keys, they do not affect the reachability of map values. Therefore, if a weak pointer map key points to an object that is also reachable from the map value, that object will still be considered reachable. </div><div lang="zh-CN">将弱指针用作映射的键时，它们不会影响映射值的可达性。因此，如果弱指针映射键指向的对象也能从映射值到达，该对象仍会被视为可达。</div></div></div> </li> </ul>

<span id="Common_finalizer_issues"></span>

#### Common finalizer issues｜常见的终结器问题

<ul> <li> <div><div class="bilingual-unit"><div lang="en"> Objects with attached finalizers must not be reachable from themselves by any path (in other words, they cannot be in a reference cycle). This will prevent the object from being reclaimed and the finalizer from ever running. </div><div lang="zh-CN">带有终结器的对象不能通过任何路径从自身可达（换句话说，它们不能处于引用环中）。否则，该对象将无法被回收，终结器也永远不会运行。</div></div></div> </li>

```go
f := new(myCycle)
f.self = f // Mistake: f is reachable from f, so this finalizer would never run.
runtime.SetFinalizer(f, func(f *myCycle) {
	...
})

```

 <li> <div><div class="bilingual-unit"><div lang="en"> Objects with attached finalizers must not be reachable from the finalizer function (for example, through a captured local variable). This will prevent the object from being reclaimed and the finalizer from ever running. </div><div lang="zh-CN">带有终结器的对象不能从终结器函数可达（例如，通过被捕获的局部变量）。否则，该对象将无法被回收，终结器也永远不会运行。</div></div></div> </li>

```go
f := new(myFile)
f.fd = syscall.Open(...)
runtime.SetFinalizer(f, func(_ *myFile) {
	syscall.Close(f.fd) // Mistake: We reference the outer f, so this cleanup won't run!
})

```

 <li> <div><div class="bilingual-unit"><div lang="en"> Reference chains of objects with attached finalizers (say, in a linked list) take, at minimum, as many GC cycles as there are objects in the chain to clean them all up. Keep finalizers shallow! </div><div lang="zh-CN">带有终结器的对象构成的引用链（例如链表）至少需要与链中对象数量相同的 GC 周期，才能全部清理完毕。终结器要保持浅层！</div></div></div> </li>

```go
// Mistake: reclaiming this linked list will take at least 10 GC cycles.
node := new(linkedListNode)
for range 10 {
	tmp := new(linkedListNode)
	tmp.next = node
	node = tmp
	runtime.SetFinalizer(node, func(node *linkedListNode) {
		...
	})
}

```

 <li> <div><div class="bilingual-unit"><div lang="en"> Avoid placing finalizers on objects returned at package boundaries. This makes it possible for users of your package to call <code>runtime.SetFinalizer</code> to mutate the finalizer on the object you return, which can be an unexpected behavior that users of your package may end up relying on. </div><div lang="zh-CN">避免为包边界处返回的对象设置终结器。否则，包的使用者可以调用 <code>runtime.SetFinalizer</code> 来修改你返回对象上的终结器；这可能产生意外行为，而包的使用者最终可能会依赖这种行为。</div></div></div> </li> <li> <div><div class="bilingual-unit"><div lang="en"> Long running finalizers should create a new goroutine to avoid blocking the execution of other finalizers. </div><div lang="zh-CN">长时间运行的终结器应创建一个新的 goroutine，以免阻塞其他终结器的执行。</div></div></div> </li> <li> <div><div class="bilingual-unit"><div lang="en"> <code>runtime.GC</code> will not wait until finalizers for unreachable objects are executed, only until they are all queued. </div><div lang="zh-CN"><code>runtime.GC</code> 不会等待不可达对象的终结器执行完毕，只会等待它们全部进入队列。</div></div></div> </li> </ul>

<span id="Testing_object_death"></span>

#### Testing object death｜测试对象死亡

<div class="bilingual-unit">

<div lang="en">

When using these features, it can sometimes be tricky to write tests for code that uses them. Here are some tips for writing robust tests for code that uses these features.

</div>

<div lang="zh-CN">

使用这些特性时，为使用它们的代码编写测试有时会很棘手。以下是为使用这些特性的代码编写稳健测试的一些建议。

</div>

</div>

<ul> <li><div class="bilingual-unit"><div lang="en"> Avoid running such tests in parallel with other tests. It helps a lot to increase determinism as much as possible and to have a good handle on the state of the world at any given time. </div><div lang="zh-CN">避免让这类测试与其他测试并行运行。尽可能提高确定性，并在任何给定时刻都清楚掌握整体状态，这会很有帮助。</div></div></li> <li><div class="bilingual-unit"><div lang="en"> Use <code>runtime.GC</code> to establish a baseline upon entering the test. Use <code>runtime.GC</code> to force weak pointers to <code>nil</code>, and to queue up cleanups and finalizers to run. </div><div lang="zh-CN">进入测试时，使用 <code>runtime.GC</code> 建立基线。使用 <code>runtime.GC</code> 让弱指针变为 <code>nil</code>，并将清理函数和终结器加入待运行队列。</div></div></li> <li> <div><div class="bilingual-unit"><div lang="en"> <code>runtime.GC</code> does not wait for cleanups and finalizers to run, it only queues them. </div><div lang="zh-CN"><code>runtime.GC</code> 不会等待清理函数和终结器运行，只会将它们加入队列。</div></div></div> <div><div class="bilingual-unit"><div lang="en"> To write the most robust tests possible, inject a way to block on a cleanup or finalizer from your test (for example, pass an optional channel to the cleanup and/or finalizer from the test, and write to the channel once it has finished executing). If this is too hard or impossible, an alternative is to spin on a particular post-cleanup state to be true. For example, the <code>os</code> tests call <code>runtime.Gosched</code> in a loop that checks whether a file has been closed, once it becomes unreachable. </div><div lang="zh-CN">要编写尽可能稳健的测试，可以在测试中注入一种等待清理函数或终结器的阻塞机制（例如，将一个可选的 channel 从测试传给清理函数和/或终结器，并在执行完毕后向该 channel 写入）。如果这太困难或无法实现，另一种办法是循环等待某个清理后的状态成立。例如，<code>os</code> 测试会在对象变得不可达后，循环调用 <code>runtime.Gosched</code> 并检查文件是否已关闭。</div></div></div> </li> <li> <div><div class="bilingual-unit"><div lang="en"> If writing tests for using finalizers, and you have a chain of objects that use finalizers, you will need at minimum the length of the deepest chain the test can create of <code>runtime.GC</code> calls to ensure all the finalizers run. </div><div lang="zh-CN">如果要为使用终结器的代码编写测试，并且对象之间形成了使用终结器的链，那么至少需要调用 <code>runtime.GC</code> 的次数等于测试可能创建的最深链的长度，才能确保所有终结器都运行。</div></div></div> </li> <li> <div><div class="bilingual-unit"><div lang="en"> Test in race mode to discover races between concurrent cleanups, and between cleanup and finalizer code and the rest of the codebase. </div><div lang="zh-CN">在竞态模式下运行测试，以发现并发清理操作之间，以及清理操作和终结器代码与代码库其余部分之间的竞态。</div></div></div> </li> </ul>

<span id="Additional_resources"></span>

### Additional resources｜其他资源

<div class="bilingual-unit">

<div lang="en">

<p>While the information presented above is accurate, it lacks the detail to fully understand costs and trade-offs in the Go GC's design. For more information, see the following additional resources.</p>

</div>

<div lang="zh-CN">

上述信息虽准确，但缺少充分理解 Go GC 设计中成本与权衡所需的细节。更多信息请参阅以下其他资源。

</div>

</div>

<ul> <li><div class="bilingual-unit"><div lang="en"> <a href="https://gchandbook.org/">The GC Handbook</a>—An excellent general resource and reference on garbage collector design. </div><div lang="zh-CN"><a href="https://gchandbook.org/">GC Handbook</a>—关于垃圾回收器设计的优秀通用资源和参考资料。</div></div></li> <li><div class="bilingual-unit"><div lang="en"> <a href="https://google.github.io/tcmalloc/design.html">TCMalloc</a>—Design document for the C/C++ memory allocator TCMalloc, which the Go memory allocator is based on. </div><div lang="zh-CN"><a href="https://google.github.io/tcmalloc/design.html">TCMalloc</a>—C/C++ 内存分配器 TCMalloc 的设计文档；Go 内存分配器基于 TCMalloc。</div></div></li> <li><div class="bilingual-unit"><div lang="en"> <a href="https://go.dev/blog/go15gc">Go 1.5 GC announcement</a>—The blog post announcing the Go 1.5 concurrent GC, which describes the algorithm in more detail. </div><div lang="zh-CN"><a href="https://go.dev/blog/go15gc">Go 1.5 GC announcement</a>—宣布 Go 1.5 并发 GC 的博客文章，其中更详细地介绍了该算法。</div></div></li> <li><div class="bilingual-unit"><div lang="en"> <a href="https://go.dev/blog/ismmkeynote">Getting to Go</a>—An in-depth presentation about the evolution of Go's GC design up to 2018. </div><div lang="zh-CN"><a href="https://go.dev/blog/ismmkeynote">Getting to Go</a>—深入介绍截至 2018 年 Go GC 设计演进的演讲。</div></div></li> <li><div class="bilingual-unit"><div lang="en"> <a href="https://docs.google.com/document/d/1wmjrocXIWTr1JxU-3EQBI6BK6KgtiFArkG47XK73xIQ/edit">Go 1.5 concurrent GC pacing</a>—Design document for determining when to start a concurrent mark phase. </div><div lang="zh-CN"><a href="https://docs.google.com/document/d/1wmjrocXIWTr1JxU-3EQBI6BK6KgtiFArkG47XK73xIQ/edit">Go 1.5 concurrent GC pacing</a>—关于如何确定何时启动并发标记阶段的设计文档。</div></div></li> <li><div class="bilingual-unit"><div lang="en"> <a href="https://go.dev/issue/30333">Smarter scavenging</a>—Design document for revising the way the Go runtime returns memory to the operating system. </div><div lang="zh-CN"><a href="https://go.dev/issue/30333">Smarter scavenging</a>—关于修订 Go 运行时向操作系统归还内存方式的设计文档。</div></div></li> <li><div class="bilingual-unit"><div lang="en"> <a href="https://go.dev/issue/35112">Scalable page allocator</a>—Design document for revising the way the Go runtime manages memory it gets from the operating system. </div><div lang="zh-CN"><a href="https://go.dev/issue/35112">Scalable page allocator</a>—关于修订 Go 运行时管理从操作系统获取的内存方式的设计文档。</div></div></li> <li><div class="bilingual-unit"><div lang="en"> <a href="https://go.dev/issue/44167">GC pacer redesign (Go 1.18)</a>—Design document for revising the algorithm to determine when to start a concurrent mark phase. </div><div lang="zh-CN"><a href="https://go.dev/issue/44167">GC pacer redesign (Go 1.18)</a>—关于修订确定何时启动并发标记阶段的算法的设计文档。</div></div></li> <li><div class="bilingual-unit"><div lang="en"> <a href="https://go.dev/issue/48409">Soft memory limit (Go 1.19)</a>—Design document for the soft memory limit. </div><div lang="zh-CN"><a href="https://go.dev/issue/48409">Soft memory limit (Go 1.19)</a>—关于软内存限制的设计文档。</div></div></li> </ul>

<span id="A_note_about_virtual_memory"></span>

## A note about virtual memory｜关于虚拟内存的说明

<div class="bilingual-unit">

<div lang="en">

<p>This guide has largely focused on the physical memory use of the GC, but a question that comes up regularly is what exactly that means and how it compares to virtual memory (typically presented in programs like <code>top</code> as "VSS").</p>

</div>

<div lang="zh-CN">

本指南主要关注 GC 对物理内存的使用，但人们经常会问这具体指什么，以及它与虚拟内存有何区别（虚拟内存通常在 `top` 等程序中显示为 "VSS"）。

</div>

</div>

<div class="bilingual-unit">

<div lang="en">

<p>Physical memory is memory housed in the actual physical RAM chip in most computers. <a href="https://en.wikipedia.org/wiki/Virtual_memory">Virtual memory</a> is an abstraction over physical memory provided by the operating system to isolate programs from one another. It's also typically acceptable for programs to reserve virtual address space that doesn't map to any physical addresses at all.</p>

</div>

<div lang="zh-CN">

在大多数计算机中，物理内存是实际物理 RAM 芯片中的内存。[虚拟内存](<https://en.wikipedia.org/wiki/Virtual_memory>)是操作系统提供的物理内存抽象，用于隔离各个程序。通常，程序也可以预留虚拟地址空间，而这部分空间并不映射到任何物理地址。

</div>

</div>

<div class="bilingual-unit">

<div lang="en">

<p><b> Because virtual memory is just a mapping maintained by the operating system, it is typically very cheap to make large virtual memory reservations that don't map to physical memory. </b></p>

</div>

<div lang="zh-CN">

<strong> 由于虚拟内存只是由操作系统维护的一种映射，预留大量未映射到物理内存的虚拟内存通常代价很低。 </strong>

</div>

</div>

<div class="bilingual-unit">

<div lang="en">

The Go runtime generally relies upon this view of the cost of virtual memory in a few ways:

</div>

<div lang="zh-CN">

Go 运行时通常会在以下几个方面利用虚拟内存成本低这一认知：

</div>

</div>

<ul> <li> <div><div class="bilingual-unit"><div lang="en"> The Go runtime never deletes virtual memory that it maps. Instead, it uses special operations that most operating systems provide to explicitly release any physical memory resources associated with some virtual memory range. </div><div lang="zh-CN">Go 运行时从不删除它映射的虚拟内存。相反，它会使用大多数操作系统提供的特殊操作，显式释放某个虚拟内存范围关联的物理内存资源。</div></div></div> <div><div class="bilingual-unit"><div lang="en"> This technique is used explicitly to manage the <a href="#Memory_limit">memory limit</a> and return memory to the operating system that the Go runtime no longer needs. The Go runtime also releases memory it no longer needs continuously in the background. See <a href="#Additional_resources">the additional resources</a> for more information. </div><div lang="zh-CN">这种技术明确用于管理<a href="#Memory_limit">内存限制</a>，并将 Go 运行时不再需要的内存归还给操作系统。Go 运行时也会在后台持续释放不再需要的内存。更多信息请参阅<a href="#Additional_resources">其他资源</a>。</div></div></div> </li> <li> <div><div class="bilingual-unit"><div lang="en"> On 32-bit platforms, the Go runtime reserves between 128 MiB and 512 MiB of address space up-front for the heap to limit fragmentation issues. </div><div lang="zh-CN">在 32 位平台上，Go 运行时会预先为堆预留 128 MiB 到 512 MiB 的地址空间，以减少碎片问题。</div></div></div> </li> <li> <div><div class="bilingual-unit"><div lang="en"> The Go runtime uses large virtual memory address space reservations in the implementation of several internal data structures. On 64-bit platforms, these typically have a minimum virtual memory footprint of about 700 MiB. On 32-bit platforms, their footprint is negligible. </div><div lang="zh-CN">Go 运行时在若干内部数据结构的实现中使用了大块虚拟内存地址空间预留。在 64 位平台上，这些结构通常至少占用约 700 MiB 的虚拟内存。在 32 位平台上，其占用可以忽略不计。</div></div></div> </li> </ul>

<div class="bilingual-unit">

<div lang="en">

<p>As a result, virtual memory metrics such as "VSS" in <code>top</code> are typically not very useful in understanding a Go program's memory footprint. Instead, focus on "RSS" and similar measurements, which more directly reflect physical memory usage.</p>

</div>

<div lang="zh-CN">

因此，`top` 中的 "VSS" 等虚拟内存指标通常无法很好地反映 Go 程序的内存占用。应关注 "RSS" 及类似指标，它们能更直接地反映物理内存使用情况。

</div>

</div>

<span id="Optimization_guide"></span>

## Optimization guide｜优化指南

<span id="Identifying_costs"></span>

### Identifying costs｜识别成本

<div class="bilingual-unit">

<div lang="en">

<p>Before trying to optimize how your Go application interacts with the GC, it's important to first identify that the GC is a major cost in the first place.</p>

</div>

<div lang="zh-CN">

在尝试优化 Go 应用与 GC 的交互方式之前，首先要确认 GC 确实是主要开销。

</div>

</div>

<div class="bilingual-unit">

<div lang="en">

<p>The Go ecosystem provides a number of tools for identifying costs and optimizing Go applications. For a brief overview of these tools, see the <a href="https://go.dev/doc/diagnostics">guide on diagnostics</a>. Here, we'll focus on a subset of these tools and a reasonable order to apply them in in order to understand GC impact and behavior.</p>

</div>

<div lang="zh-CN">

Go 生态提供了多种工具，可用于识别开销并优化 Go 应用。有关这些工具的简要概述，请参阅[诊断指南](<https://go.dev/doc/diagnostics>)。这里我们将聚焦其中一部分工具，并介绍一种合理的使用顺序，以便理解 GC 的影响和行为。

</div>

</div>

<ol> <li> <div><div class="bilingual-unit"><div lang="en"> <b>CPU profiles</b> </div><div lang="zh-CN"><b>CPU 性能剖析</b></div></div></div> <div><div class="bilingual-unit"><div lang="en"> A good place to start is with <a href="https://pkg.go.dev/runtime/pprof#hdr-Profiling_a_Go_program">CPU profiling</a>. CPU profiling provides an overview of where CPU time is spent, though to the untrained eye it may be difficult to identify the magnitude of the role the GC plays in a particular application. Luckily, understanding how the GC fits in mostly boils down to knowing what different functions in the `runtime` package mean. Below is a useful subset of these functions for interpreting CPU profiles. </div><div lang="zh-CN">一个不错的起点是进行<a href="https://pkg.go.dev/runtime/pprof#hdr-Profiling_a_Go_program">CPU 性能剖析</a>。CPU 性能剖析能概览 CPU 时间的去向，不过对于缺乏经验的人来说，可能难以判断 GC 在特定应用中所起作用的大小。幸运的是，要理解 GC 如何参与其中，主要只需了解 `runtime` 包中不同函数的含义。下面列出了一些有助于解读 CPU 性能剖析的函数。</div></div></div> <div><div class="bilingual-unit"><div lang="en"> Note that the functions listed below are not leaf functions, so they may not show up in the default the <code>pprof</code> tool provides with the <code>top</code> command. Instead, use the <code>top -cum</code> command or use the <code>list</code> command on these functions directly and focus on the cumulative percent column. </div><div lang="zh-CN">请注意，下面列出的函数不是叶子函数，因此它们可能不会出现在 <code>pprof</code> 工具通过 <code>top</code> 命令默认提供的结果中。请改用 <code>top -cum</code> 命令，或者直接对这些函数使用 <code>list</code> 命令，并关注累计百分比列。</div></div></div> </li> <ul> <li> <div><div class="bilingual-unit"><div lang="en"> <b><code>runtime.gcBgMarkWorker</code></b>: Entrypoint to the background mark worker goroutines. Time spent here scales with GC frequency and the complexity and size of the object graph. It represents a baseline for how much time the application spends marking and scanning. </div><div lang="zh-CN"><b><code>runtime.gcBgMarkWorker</code></b>：后台标记工作 goroutine 的入口。此处耗费的时间随 GC 频率以及对象图的复杂度和大小而变化。它代表应用用于标记和扫描的基准时间。</div></div></div> <div><div class="bilingual-unit"><div lang="en"> Note that within these goroutines, you will find calls to <code>runtime.gcDrainMarkWorkerDedicated</code>, <code>runtime.gcDrainMarkWorkerFractional</code>, and <code>runtime.gcDrainMarkWorkerIdle</code>, which indicate worker type. In a largely idle Go application, the Go GC is going to use up additional (idle) CPU resources to get its job done faster, which is indicated with the <code>runtime.gcDrainMarkWorkerIdle</code> symbol. As a result, time here may represent a large fraction of CPU samples, which the Go GC believes are free. If the application becomes more active, CPU time in idle workers will drop. One common reason this can happen is if an application runs entirely in one goroutine but <code>GOMAXPROCS</code> is &gt;1. </div><div lang="zh-CN">注意，在这些 goroutine 中，你会看到对 <code>runtime.gcDrainMarkWorkerDedicated</code>、<code>runtime.gcDrainMarkWorkerFractional</code> 和 <code>runtime.gcDrainMarkWorkerIdle</code> 的调用，它们表示工作线程的类型。在大多处于空闲状态的 Go 应用程序中，Go GC 会使用额外的（空闲）CPU 资源来更快地完成工作，这一点会由 <code>runtime.gcDrainMarkWorkerIdle</code> 符号标示。因此，这里的耗时可能占 CPU 采样中很大一部分，而 Go GC 将这些采样视为可用资源。如果应用程序变得更加活跃，空闲工作线程消耗的 CPU 时间就会减少。常见的一种情况是，应用程序完全在一个 goroutine 中运行，但 <code>GOMAXPROCS</code> &gt;1。</div></div></div> </li> <li> <div><div class="bilingual-unit"><div lang="en"> <b><code>runtime.mallocgc</code></b>: Entrypoint to the memory allocator for heap memory. A large amount of cumulative time spent here (&gt;15%) typically indicates a lot of memory being allocated. </div><div lang="zh-CN"><b><code>runtime.mallocgc</code></b>：堆内存分配器的入口点。这里的累计耗时较长（&gt;15%）通常表示发生了大量内存分配。</div></div></div> </li> <li> <div><div class="bilingual-unit"><div lang="en"> <b><code>runtime.gcAssistAlloc</code></b>: Function goroutines enter to yield some of their time to assist the GC with scanning and marking. A large amount of cumulative time spent here (&gt;5%) indicates that the application is likely out-pacing the GC with respect to how fast it's allocating. It indicates a particularly high degree of impact from the GC, and also represents time the application spend marking and scanning. Note that this is included in the <code>runtime.mallocgc</code> call tree, so it will inflate that as well. </div><div lang="zh-CN"><b><code>runtime.gcAssistAlloc</code></b>：goroutine 会进入此函数，让出一部分运行时间，协助 GC 扫描和标记。这里的累计耗时较长（&gt;5%）表明应用程序的分配速度可能超过了 GC 的处理速度。这意味着 GC 的影响尤为显著，也代表了应用程序用于标记和扫描的时间。注意，此函数包含在 <code>runtime.mallocgc</code> 调用树中，因此也会抬高后者的耗时。</div></div></div> </li> </ul> <li> <div><div class="bilingual-unit"><div lang="en"> <b>Execution traces</b> </div><div lang="zh-CN"><b>执行跟踪</b></div></div></div> <div><div class="bilingual-unit"><div lang="en"> While CPU profiles are great for identifying where time is spent in aggregate, they're less useful for indicating performance costs that are more subtle, rare, or related to latency specifically. Execution traces on the other hand provide a rich and deep view into a short window of a Go program's execution. They contain a variety of events related to the Go GC and specific execution paths can be directly observed, along with how the application might interact with the Go GC. All the GC events tracked are conveniently labeled as such in the trace viewer. </div><div lang="zh-CN">CPU 性能剖析非常适合识别总体上时间花在哪里，但不太适合揭示较为细微、罕见或与延迟直接相关的性能开销。相比之下，执行跟踪能深入呈现 Go 程序在一小段时间窗口内的运行情况。它包含各种与 Go GC 相关的事件，并能直接观察具体的执行路径，以及应用程序可能如何与 Go GC 交互。跟踪查看器会将所有跟踪到的 GC 事件方便地标记出来。</div></div></div> <div><div class="bilingual-unit"><div lang="en"> See the <a href="https://pkg.go.dev/runtime/trace">documentation for the <code>runtime/trace</code></a> package for how to get started with execution traces. </div><div lang="zh-CN">如何开始使用执行跟踪，请参阅 <a href="https://pkg.go.dev/runtime/trace"><code>runtime/trace</code></a> 包的文档。</div></div></div> </li> <li> <div><div class="bilingual-unit"><div lang="en"> <b>GC traces</b> </div><div lang="zh-CN"><b>GC 跟踪</b></div></div></div> <div><div class="bilingual-unit"><div lang="en"> When all else fails, the Go GC provides a few different specific traces that provide much deeper insights into GC behavior. These traces are always printed directly to STDERR, one line per GC cycle, and are configured through the <code>GODEBUG</code> environment variable that all Go programs recognize. They're mostly useful for debugging the Go GC itself since they require some familiarity with the specifics of the GC's implementation, but nonetheless can occasionally be useful to gain a better understanding of GC behavior. </div><div lang="zh-CN">如果其他方法都无效，Go GC 还提供了几种专门的跟踪方式，可以更深入地了解 GC 行为。这些跟踪始终直接输出到 STDERR，每个 GC 周期占一行；所有 Go 程序都能识别的 <code>GODEBUG</code> 环境变量可用于配置它们。这些跟踪主要用于调试 Go GC 本身，因为解读它们需要熟悉 GC 实现细节；不过，有时它们也有助于更好地理解 GC 行为。</div></div></div> <div><div class="bilingual-unit"><div lang="en"> The core GC trace is enabled by setting <code>GODEBUG=gctrace=1</code>. The output produced by this trace is documented in the <a href="https://pkg.go.dev/runtime#hdr-Environment_Variables">environment variables section in the documentation for the <code>runtime</code> package.</a> </div><div lang="zh-CN">设置 <code>GODEBUG=gctrace=1</code> 可启用核心 GC 跟踪。此跟踪生成的输出格式记录在 <a href="https://pkg.go.dev/runtime#hdr-Environment_Variables"><code>runtime</code> 包文档的环境变量部分。</a></div></div></div> <div><div class="bilingual-unit"><div lang="en"> A supplementary GC trace called the "pacer trace" provides even deeper insights and is enabled by setting <code>GODEBUG=gcpacertrace=1</code>. Interpreting this output requires an understanding of the GC's "pacer" (see <a href="#Additional_resources">additional resources</a>), which is outside the scope of this guide. </div><div lang="zh-CN">一种名为“pacer 跟踪”的补充 GC 跟踪可以提供更深入的见解，设置 <code>GODEBUG=gcpacertrace=1</code> 即可启用。要解读此输出，需要理解 GC 的“pacer”（请参阅<a href="#Additional_resources">其他资源</a>），这超出了本指南的范围。</div></div></div> </li> </ol>

<span id="Eliminating_heap_allocations"></span>

### Eliminating heap allocations｜消除堆分配

<div class="bilingual-unit">

<div lang="en">

One way to reduce costs from the GC is to have the GC manage fewer values to begin with. The techniques described below can produce some of the largest improvements in performance, because as the [GOGC section](<#GOGC>) demonstrated, the allocation rate of a Go program is a major factor in GC frequency, the key cost metric used by this guide.

</div>

<div lang="zh-CN">

降低 GC 开销的一种方法是从一开始就让 GC 管理更少的值。下文介绍的技术可能带来最大的性能提升之一，因为正如 [GOGC 一节](<#GOGC>)所示，Go 程序的分配速率是影响 GC 频率的主要因素，而 GC 频率是本指南采用的关键开销指标。

</div>

</div>

<span id="Heap_profiling"></span>

#### Heap profiling｜堆性能剖析

<div class="bilingual-unit">

<div lang="en">

After [identifying that the GC is a source of significant costs](<#Identifying_costs>), the next step in eliminating heap allocations is to find out where most of them are coming from. For this purpose, memory profiles (really, heap memory profiles) are very useful. Check out the [ documentation](<https://pkg.go.dev/runtime/pprof#hdr-Profiling_a_Go_program>) for how to get started with them.

</div>

<div lang="zh-CN">

在[确认 GC 是显著开销的来源](<#Identifying_costs>)之后，消除堆分配的下一步是找出大部分分配来自哪里。为此，内存性能剖析（实际上是堆内存性能剖析）非常有用。如何开始使用，请参阅[文档](<https://pkg.go.dev/runtime/pprof#hdr-Profiling_a_Go_program>)。

</div>

</div>

<div class="bilingual-unit">

<div lang="en">

Memory profiles describe where in the program heap allocations come from, identifying them by the stack trace at the point they were allocated. Each memory profile can break down memory in four ways.

</div>

<div lang="zh-CN">

内存性能剖析会描述程序中堆分配的来源，并根据分配时的调用栈来标识它们。每份内存性能剖析都可以用四种方式细分内存。

</div>

</div>

<ul> <li><div class="bilingual-unit"><div lang="en"><code>inuse_objects</code>—Breaks down the number of objects that are live.</div><div lang="zh-CN"><code>inuse_objects</code>—细分存活对象的数量。</div></div></li> <li><div class="bilingual-unit"><div lang="en"><code>inuse_space</code>—Breaks down live objects by how much memory they use in bytes.</div><div lang="zh-CN"><code>inuse_space</code>—按存活对象占用的字节数进行细分。</div></div></li> <li><div class="bilingual-unit"><div lang="en"><code>alloc_objects</code>—Breaks down the number of objects that have been allocated since the Go program began executing.</div><div lang="zh-CN"><code>alloc_objects</code>—细分 Go 程序开始执行以来已分配的对象数量。</div></div></li> <li><div class="bilingual-unit"><div lang="en"><code>alloc_space</code>—Breaks down the total amount of memory allocated since the Go program began executing.</div><div lang="zh-CN"><code>alloc_space</code>—细分 Go 程序开始执行以来分配的内存总量。</div></div></li> </ul>

<div class="bilingual-unit">

<div lang="en">

Switching between these different views of heap memory may be done with either the `-sample_index` flag to the `pprof` tool, or via the `sample_index` option when the tool is used interactively.

</div>

<div lang="zh-CN">

可通过 `pprof` 工具的 `-sample_index` 标志，或在交互式使用该工具时通过 `sample_index` 选项，在这些不同的堆内存视图之间切换。

</div>

</div>

<div class="gc-guide-note">

<div class="bilingual-unit">

<div lang="en">

Note: memory profiles by default only sample a subset of heap objects so they will not contain information about every single heap allocation. However, this is sufficient to find hot-spots. To change the sampling rate, see [`runtime.MemProfileRate`](<https://pkg.go.dev/runtime#pkg-variables>).

</div>

<div lang="zh-CN">

注意：默认情况下，内存性能剖析只对一部分堆对象进行采样，因此不会包含每一次堆分配的信息。不过，这足以找出热点。要更改采样率，请参阅 [`runtime.MemProfileRate`](<https://pkg.go.dev/runtime#pkg-variables>)。

</div>

</div>

</div>

<div class="bilingual-unit">

<div lang="en">

For the purposes of reducing GC costs, `alloc_space` is typically the most useful view as it directly corresponds to the allocation rate. This view will indicate allocation hot spots that would provide the most benefit.

</div>

<div lang="zh-CN">

为了降低 GC 开销，`alloc_space` 通常是最有用的视图，因为它直接对应分配速率。此视图会显示最值得优化的分配热点。

</div>

</div>

<span id="Escape_analysis"></span>

#### Escape analysis｜逃逸分析

<div class="bilingual-unit">

<div lang="en">

<p>Once candidate heap allocation sites have been identified with the help of <a href="#Heap_profiling">heap profiles</a>, how can they be eliminated? The key is to leverage the Go compiler's escape analysis to have the Go compiler find alternative, and more efficient storage for this memory, for example in the goroutine stack. Luckily, the Go compiler has the ability to describe why it decides to escape a Go value to the heap. With that knowledge, it becomes a matter of reorganizing your source code to change the outcome of the analysis (which is often the hardest part, but outside the scope of this guide).</p>

</div>

<div lang="zh-CN">

借助 [堆剖析](<#Heap_profiling>)确定可能发生堆分配的位置后，如何消除这些分配？关键在于利用 Go 编译器的逃逸分析，让 Go 编译器为这些内存找到其他更高效的存储位置，例如 goroutine 栈。幸运的是，Go 编译器能够说明它为何决定让某个 Go 值逃逸到堆上。了解原因后，只需重新组织源代码以改变分析结果即可（这通常是最难的部分，但不在本指南的讨论范围内）。

</div>

</div>

<div class="bilingual-unit">

<div lang="en">

<p>As for how to access the information from the Go compiler's escape analysis, the simplest way is through a debug flag supported by the Go compiler that describes all optimizations it applied or did not apply to some package in a text format. This includes whether or not values escape. Try the following command, where <code>[package]</code> is some Go package path.</p>

</div>

<div lang="zh-CN">

要获取 Go 编译器逃逸分析的信息，最简单的方法是使用 Go 编译器支持的一个调试标志。它会以文本格式描述编译器对某个包应用或未应用的所有优化，其中包括值是否逃逸。试试下面的命令，其中 `[package]` 是某个 Go 包路径。

</div>

</div>

```bash
$ go build -gcflags=-m=3 [package]

```

<div class="bilingual-unit">

<div lang="en">

<p>This information can also be visualized as an overlay in an LSP-capable editor; it is exposed as a code action.  For example, in VS Code, invoke the "Source Action... &gt; Show compiler optimization details" command to enable diagnostics for the current package. (You can also run the "Go: Toggle compiler optimization details" command.)  Use this configuration setting to control which annotations are displayed:</p>

</div>

<div lang="zh-CN">

也可以在支持 LSP 的编辑器中将这些信息显示为叠加层；它通过代码操作提供。例如，在 VS Code 中，执行 "Source Action... &gt; Show compiler optimization details" 命令，即可启用当前包的诊断信息。（也可以执行 "Go: Toggle compiler optimization details" 命令。）使用此配置项控制显示哪些注释：

</div>

</div>

<ol> <li><div class="bilingual-unit"><div lang="en"> Enable the overlay for escape analysis by <a href="https://github.com/golang/vscode-go/wiki/settings#uidiagnosticannotations"> setting <code>ui.diagnostic.annotations</code> to include <code>escape</code> </a>. </div><div lang="zh-CN">要启用逃逸分析叠加层，请 <a href="https://github.com/golang/vscode-go/wiki/settings#uidiagnosticannotations">将 <code>ui.diagnostic.annotations</code> 设置为包含 <code>escape</code></a>。</div></div></li> </ol>

<div class="bilingual-unit">

<div lang="en">

Finally, the Go compiler provides this information in a machine-readable (JSON) format that may be used to build additional custom tooling. For more information on that, see the [ documentation in the source Go code](<https://cs.opensource.google/go/go/+/master:src/cmd/compile/internal/logopt/log_opts.go;l=25;drc=351e0f4083779d8ac91c05afebded42a302a6893>).

</div>

<div lang="zh-CN">

最后，Go 编译器还会以机器可读的 JSON 格式提供这些信息，可用于构建额外的自定义工具。更多信息请参阅[Go 源代码中的文档](<https://cs.opensource.google/go/go/+/master:src/cmd/compile/internal/logopt/log_opts.go;l=25;drc=351e0f4083779d8ac91c05afebded42a302a6893>)。

</div>

</div>

<span id="Implementation-specific_optimizations"></span>

### Implementation-specific optimizations｜实现特定的优化

<div class="bilingual-unit">

<div lang="en">

The Go GC is sensitive to the demographics of live memory, because a complex graph of objects and pointers both limits parallelism and generates more work for the GC. As a result, the GC contains a few optimizations for specific common structures. The most directly useful ones for performance optimization are listed below.

</div>

<div lang="zh-CN">

Go GC 对存活内存的分布特征很敏感，因为复杂的对象和指针图既会限制并行度，也会增加 GC 的工作量。因此，GC 针对一些常见的特定结构包含了若干优化。对性能优化最直接有用的优化列举如下。

</div>

</div>

<div class="gc-guide-note">

<div class="bilingual-unit">

<div lang="en">

Note: Applying the optimizations below may reduce the readability of your code by obscuring intent, and may fail to hold up across Go releases. Prefer to apply these optimizations only in the places they matter most. Such places may be identified by using the tools listed in the [section on identifying costs](<#Identifying_costs>).

</div>

<div lang="zh-CN">

注意：应用以下优化可能会因意图不够明确而降低代码可读性，而且这些优化在不同 Go 版本中未必始终有效。最好只在最重要的地方应用这些优化。可以使用[识别开销一节](<#Identifying_costs>)中列出的工具来确定这些位置。

</div>

</div>

</div>

<ul> <li> <div><div class="bilingual-unit"><div lang="en"> Pointer-free values are segregated from other values. </div><div lang="zh-CN">不含指针的值会与其他值分开存放。</div></div></div> <div><div class="bilingual-unit"><div lang="en"> As a result, it may be advantageous to eliminate pointers from data structures that do not strictly need them, as this reduces the cache pressure the GC exerts on the program. As a result, data structures that rely on indices over pointer values, while less well-typed, may perform better. This is only worth doing if it's clear that the object graph is complex and the GC is spending a lot of time marking and scanning. </div><div lang="zh-CN">因此，对于并非严格需要指针的数据结构，移除其中的指针可能有益，因为这样能降低 GC 给程序带来的缓存压力。因此，依赖索引而非指针值的数据结构虽然类型安全性较弱，性能却可能更好。只有在明确对象图较复杂，且 GC 花费大量时间进行标记和扫描时，这样做才值得。</div></div></div> </li> <li> <div><div class="bilingual-unit"><div lang="en"> The GC will stop scanning values at the last pointer in the value. </div><div lang="zh-CN">GC 会在值中的最后一个指针处停止扫描。</div></div></div> <div><div class="bilingual-unit"><div lang="en"> As a result, it may be advantageous to group pointer fields in struct-typed values at the beginning of the value. This is only worth doing if it's clear the application spends a lot of its time marking and scanning. (In theory the compiler can do this automatically, but it is not yet implemented, and struct fields are arranged as written in the source code.) </div><div lang="zh-CN">因此，将结构体类型的值中的指针字段集中放在值的开头可能有益。只有在明确应用程序的大量运行时间都花在标记和扫描上时，这样做才值得。（理论上编译器可以自动完成这一点，但目前尚未实现，而且结构体字段仍按源代码中的书写顺序排列。）</div></div></div> </li> </ul>

<div class="bilingual-unit">

<div lang="en">

Furthermore, the GC must interact with nearly every pointer it sees, so using indices into an slice, for example, instead of pointers, can aid in reducing GC costs.

</div>

<div lang="zh-CN">

此外，GC 必须与它看到的几乎每个指针交互，因此，例如在 slice 中使用索引而非指针，有助于降低 GC 开销。

</div>

</div>

<span id="Linux_transparent_huge_pages"></span>

### Linux transparent huge pages (THP)｜Linux 透明大页（THP）

<div class="bilingual-unit">

<div lang="en">

<p>When a program accesses memory, the CPU needs to translate the <a href="#A_note_about_virtual_memory">virtual memory</a> addresses it uses into physical memory addresses that refer to the data it was trying to access. To do this, the CPU consults the "page table," a data structure that represents the mapping from virtual to physical memory, managed by the operating system. Each entry in the page table represents an indivisible block of physical memory called a page, hence the name.</p>

</div>

<div lang="zh-CN">

程序访问内存时，CPU 需要将其使用的[虚拟内存](<#A_note_about_virtual_memory>)地址转换为指向目标数据的物理内存地址。为此，CPU 会查询“页表”——一种表示虚拟内存到物理内存映射关系的数据结构，由操作系统管理。页表中的每个条目都表示一个不可再分的物理内存块，称为页，因此得名。

</div>

</div>

<div class="bilingual-unit">

<div lang="en">

Transparent huge pages (THP) is a Linux feature that transparently replaces pages of physical memory backing contiguous virtual memory regions with bigger blocks of memory called huge pages. By using bigger blocks, fewer page table entries are needed to represent the same memory region, improving page table lookup times. However, bigger blocks mean more waste if only a small part of the huge page is used by the system.

</div>

<div lang="zh-CN">

透明大页（THP）是 Linux 的一项功能，它会透明地将连续虚拟内存区域所对应的物理内存页替换为更大的内存块，称为大页。使用更大的内存块可以减少表示相同内存区域所需的页表条目数量，从而缩短页表查找时间。不过，如果系统只使用大页中的一小部分，更大的内存块也意味着会浪费更多内存。

</div>

</div>

<div class="bilingual-unit">

<div lang="en">

When running Go programs in production, enabling transparent huge pages on Linux can improve throughput and latency at the cost of additional memory use. Applications with small heaps tend not to benefit from THP and may end up using a substantial amount of additional memory (as high as 50%). However, applications with big heaps (1 GiB or more) tend to benefit quite a bit (up to 10% throughput) without very much additional memory overhead (1-2% or less). Being aware of your THP settings in either case can be helpful, and experimentation is always recommended.

</div>

<div lang="zh-CN">

在生产环境中运行 Go 程序时，启用 Linux 透明大页可以提高吞吐量并降低延迟，代价是增加内存使用量。堆较小的应用通常无法从 THP 中受益，反而可能多使用大量内存（最高可达 50%）。而堆较大的应用（1 GiB 或更多）通常能显著受益（吞吐量最高提升 10%），且额外内存开销很小（不超过 1-2%）。无论哪种情况，了解 THP 的设置都很有帮助，而且始终建议进行实验验证。

</div>

</div>

<div class="bilingual-unit">

<div lang="en">

One can enable or disable transparent huge pages in a Linux environment by modifying `/sys/kernel/mm/transparent_hugepage/enabled`. See the [official Linux admin guide](<https://www.kernel.org/doc/html/next/admin-guide/mm/transhuge.html>) for more details. If you choose to have your Linux production environment enable transparent huge pages, we recommend the following additional settings for Go programs.

</div>

<div lang="zh-CN">

在 Linux 环境中，可以通过修改 `/sys/kernel/mm/transparent_hugepage/enabled` 来启用或禁用透明大页。更多详情请参阅[Linux 官方管理指南](<https://www.kernel.org/doc/html/next/admin-guide/mm/transhuge.html>)。如果你选择在 Linux 生产环境中启用透明大页，我们建议 Go 程序采用以下附加设置。

</div>

</div>

<ul> <li> <div><div class="bilingual-unit"><div lang="en"> Set <code>/sys/kernel/mm/transparent_hugepage/defrag</code> to <code>defer</code> or <code>defer+madvise</code>. <br/> <br/> This setting controls how aggressively a Linux kernel coalesces regular pages into huge pages. <code>defer</code> tells the kernel to coalesce huge pages lazily and in the background. A more aggressive setting can induce stalls in memory constrained systems and can often hurt application latencies. <code>defer+madvise</code> is like <code>defer</code>, but is friendlier to other applications on the system that request huge pages explicitly and require them for performance. </div><div lang="zh-CN">将 <code>/sys/kernel/mm/transparent_hugepage/defrag</code> 设为 <code>defer</code> 或 <code>defer+madvise</code>。 <br/> <br/> 此设置控制 Linux 内核将普通页合并为大页的积极程度。<code>defer</code> 会让内核以延迟方式在后台合并大页。更激进的设置可能导致内存受限系统出现停顿，并且往往会损害应用程序的延迟表现。<code>defer+madvise</code> 与 <code>defer</code> 类似，但对系统中显式请求大页且依赖大页提升性能的其他应用程序更加友好。</div></div></div> </li> <li> <div id="Linux_THP_max_ptes_none_workaround"><div class="bilingual-unit"><div lang="en"> Set <code>/sys/kernel/mm/transparent_hugepage/khugepaged/max_ptes_none</code> to <code>0</code>. <br/> <br/> This setting controls how many additional pages the Linux kernel daemon can allocate when trying to allocate a huge page. The default setting is maximally aggressive, and can often <a href="https://bugzilla.kernel.org/show_bug.cgi?id=93111">undo work the Go runtime does to return memory to the OS</a>. Before Go 1.21, the Go runtime tried to mitigate the negative effects of the default setting, but it came with a CPU cost. With Go 1.21+ and Linux 6.2+, the Go runtime no longer mutates huge page state. <br/> <br/> If you experience an increase in memory usage when upgrading to Go 1.21.1 or later, try applying this setting; it will likely resolve your issue. As an additional workaround, you can call <a href="https://go.dev/pkg/golang.org/x/sys/unix#Prctl">the <code>Prctl</code> function</a> with <code>PR_SET_THP_DISABLE</code> to disable huge pages at the process level, or you can set <code>GODEBUG=disablethp=1</code> (to be added in Go 1.21.6 and Go 1.22) to disable huge pages for heap memory. Note that the <code>GODEBUG</code> setting may be removed in a future release. </div><div lang="zh-CN">将 <code>/sys/kernel/mm/transparent_hugepage/khugepaged/max_ptes_none</code> 设为 <code>0</code>。 <br/> <br/> 此设置控制 Linux 内核守护进程在尝试分配大页时可以额外分配多少页。默认设置极为激进，而且往往会<a href="https://bugzilla.kernel.org/show_bug.cgi?id=93111">抵消 Go 运行时将内存归还给操作系统所做的工作</a>。Go 1.21 之前，Go 运行时会尝试减轻默认设置带来的负面影响，但这会消耗 CPU。对于 Go 1.21+ 和 Linux 6.2+，Go 运行时不再修改大页状态。 <br/> <br/> 如果升级到 Go 1.21.1 或更高版本后发现内存用量增加，可以尝试应用此设置；它很可能会解决问题。作为额外的变通办法，可以调用<a href="https://go.dev/pkg/golang.org/x/sys/unix#Prctl"><code>Prctl</code> 函数</a>并传入 <code>PR_SET_THP_DISABLE</code>，在进程级别禁用大页；也可以设置 <code>GODEBUG=disablethp=1</code>（将在 Go 1.21.6 和 Go 1.22 中加入），为堆内存禁用大页。请注意，<code>GODEBUG</code> 设置可能会在未来版本中移除。</div></div></div> </li> </ul>

<span id="Appendix"></span>

## Appendix｜附录

<span id="Additional_notes_on_GOGC"></span>

### Additional notes on GOGC｜关于 GOGC 的补充说明

<div class="bilingual-unit">

<div lang="en">

<p>The <a href="#GOGC">GOGC section</a> claimed that doubling GOGC doubles heap memory overheads and halves GC CPU costs. To see why, let's break it down mathematically.</p>

</div>

<div lang="zh-CN">

[GOGC 部分](<#GOGC>)声称，将 GOGC 加倍会使堆内存开销加倍，并将 GC 的 CPU 成本减半。为了理解原因，我们用数学方式逐步推导。

</div>

</div>

<div class="bilingual-unit">

<div lang="en">

Firstly, the heap target sets a target for the total heap size. This target, however, mainly influences the new heap memory, because the live heap is fundamental to the application.

</div>

<div lang="zh-CN">

首先，堆目标为总堆大小设定了一个目标。不过，这个目标主要影响新堆内存，因为 live heap 是应用程序的固有组成部分。

</div>

</div>

<div class="gc-guide-equation">

<div class="bilingual-unit">

<div lang="en">

<em> Target heap memory = Live heap + (Live heap + GC roots) \* GOGC / 100 </em>

</div>

<div lang="zh-CN">

<strong> 目标堆内存 = 存活堆 + (存活堆 + GC 根) \* GOGC / 100 </strong>

</div>

</div>

</div>

<div class="gc-guide-equation">

<div class="bilingual-unit">

<div lang="en">

<em> Total heap memory = Live heap + New heap memory </em>

</div>

<div lang="zh-CN">

<strong> 总堆内存 = 存活堆 + 新堆内存 </strong>

</div>

</div>

</div>

<div class="gc-guide-equation">

<div class="bilingual-unit">

<div lang="en">

<em> ⇒ </em>

</div>

<div lang="zh-CN">

<strong> ⇒ </strong>

</div>

</div>

</div>

<div class="gc-guide-equation">

<div class="bilingual-unit">

<div lang="en">

<em> New heap memory = (Live heap + GC roots) \* GOGC / 100 </em>

</div>

<div lang="zh-CN">

<strong> 新堆内存 = (存活堆 + GC 根) \* GOGC / 100 </strong>

</div>

</div>

</div>

<div class="bilingual-unit">

<div lang="en">

From this we can see that doubling GOGC would also double the amount of new heap memory that application will allocate each cycle, which captures heap memory overheads. Note that <em>Live heap + GC roots</em> is an approximation of the amount of memory the GC needs to scan.

</div>

<div lang="zh-CN">

由此可见，将 GOGC 加倍，也会使应用程序在每个周期中分配的新堆内存量加倍，这体现了堆内存开销。请注意，<strong>Live heap + GC roots</strong> 是 GC 需要扫描的内存量的近似值。

</div>

</div>

<div class="bilingual-unit">

<div lang="en">

<p>Next, let's look at GC CPU cost. Total cost can be broken down as the cost per cycle, times GC frequency over some time period T.</p>

</div>

<div lang="zh-CN">

接下来，看看 GC 的 CPU 成本。总成本可以分解为每个周期的成本，乘以某个时间段 T 内的 GC 频率。

</div>

</div>

<div class="gc-guide-equation">

<div class="bilingual-unit">

<div lang="en">

<em> Total GC CPU cost = (GC CPU cost per cycle) \* (GC frequency) \* T </em>

</div>

<div lang="zh-CN">

<strong> GC 总 CPU 成本 = (每周期 GC CPU 成本) \* (GC 频率) \* T </strong>

</div>

</div>

</div>

<div class="bilingual-unit">

<div lang="en">

GC CPU cost per cycle can be derived from the [GC model](<#Understanding_costs>):

</div>

<div lang="zh-CN">

每周期 GC CPU 成本可以根据[GC 模型](<#Understanding_costs>)推导得出：

</div>

</div>

<div class="gc-guide-equation">

<div class="bilingual-unit">

<div lang="en">

<em> GC CPU cost per cycle = (Live heap + GC roots) \* (Cost per byte) + Fixed cost </em>

</div>

<div lang="zh-CN">

<strong> 每周期 GC CPU 成本 = (存活堆 + GC 根) \* (每字节成本) + 固定成本 </strong>

</div>

</div>

</div>

<div class="bilingual-unit">

<div lang="en">

Note that sweep phase costs are ignored here as mark and scan costs dominate.

</div>

<div lang="zh-CN">

这里忽略了 sweeping 阶段的成本，因为标记和扫描成本占主导。

</div>

</div>

<div class="bilingual-unit">

<div lang="en">

The steady state is defined by a constant allocation rate and a constant cost per byte, so in the steady state we can derive a GC frequency from this new heap memory:

</div>

<div lang="zh-CN">

稳态定义为分配速率和每字节成本均保持恒定；因此，在稳态下，我们可以根据新堆内存推导出 GC 频率：

</div>

</div>

<div class="gc-guide-equation">

<div class="bilingual-unit">

<div lang="en">

<em> GC frequency = (Allocation rate) / (New heap memory) = (Allocation rate) / ((Live heap + GC roots) \* GOGC / 100) </em>

</div>

<div lang="zh-CN">

<strong> GC 频率 = (分配速率) / (新堆内存) = (分配速率) / ((存活堆 + GC 根) \* GOGC / 100) </strong>

</div>

</div>

</div>

<div class="bilingual-unit">

<div lang="en">

Putting this together, we get the full equation for the total cost:

</div>

<div lang="zh-CN">

将这些关系合并，得到总成本的完整公式：

</div>

</div>

<div class="gc-guide-equation">

<div class="bilingual-unit">

<div lang="en">

<em> Total GC CPU cost = (Allocation rate) / ((Live heap + GC roots) \* GOGC / 100) \* ((Live heap + GC roots) \* (Cost per byte) + Fixed cost) \* T </em>

</div>

<div lang="zh-CN">

<strong> GC 总 CPU 成本 = (分配速率) / ((存活堆 + GC 根) \* GOGC / 100) \* ((存活堆 + GC 根) \* (每字节成本) + 固定成本) \* T </strong>

</div>

</div>

</div>

<div class="bilingual-unit">

<div lang="en">

For a sufficiently large heap (which represents most cases), the marginal costs of a GC cycle dominate the fixed costs. This allows for a significant simplification of the total GC CPU cost formula.

</div>

<div lang="zh-CN">

对于足够大的堆（这涵盖了大多数情况），GC 周期的边际成本占主导，固定成本影响较小。因此，可以显著简化 GC 总 CPU 成本公式。

</div>

</div>

<div class="gc-guide-equation">

<div class="bilingual-unit">

<div lang="en">

<em> Total GC CPU cost = (Allocation rate) / (GOGC / 100) \* (Cost per byte) \* T </em>

</div>

<div lang="zh-CN">

<strong> GC 总 CPU 成本 = (分配速率) / (GOGC / 100) \* (每字节成本) \* T </strong>

</div>

</div>

</div>

<div class="bilingual-unit">

<div lang="en">

From this simplified formula, we can see that if we double GOGC, we halve total GC CPU cost. (Note that the visualizations in this guide do simulate fixed costs, so the GC CPU overheads reported by them will not exactly halve when GOGC doubles.) Furthermore, GC CPU costs are largely determined by allocation rate and the cost per byte to scan memory. For more information on how to reduce these costs specifically, see the [optimization guide](<#Optimization_guide>).

</div>

<div lang="zh-CN">

从这个简化公式可以看出，如果将 GOGC 加倍，GC 总 CPU 成本就会减半。（请注意，本指南中的可视化模拟了固定成本，因此它们报告的 GC CPU 开销在 GOGC 加倍时不会恰好减半。）此外，GC CPU 成本主要由分配速率和扫描内存的每字节成本决定。有关如何专门降低这些成本的更多信息，请参阅[优化指南](<#Optimization_guide>)。

</div>

</div>

<div class="gc-guide-note">

<div class="bilingual-unit">

<div lang="en">

<p>Note: there exists a discrepancy between the size of the live heap, and the amount of that memory the GC actually needs to scan: the same size live heap but with a different structure will result in a different CPU cost, but the same memory cost, resulting a different trade-off. This is why the structure of the heap is part of the definition of the steady state. The heap target should arguably only include the scannable live heap as a closer approximation of memory the GC needs to scan, but this leads to degenerate behavior when there's a very small amount of scannable live heap but the live heap is otherwise large.</p>

</div>

<div lang="zh-CN">

注意：live heap 的大小与 GC 实际需要扫描的内存量之间存在差异：即使 live heap 大小相同，结构不同也会导致 CPU 成本不同，但内存成本相同，从而产生不同的权衡。这就是为什么堆的结构也是稳态定义的一部分。可以说，堆目标只应包含可扫描的 live heap，以便更准确地近似 GC 需要扫描的内存量；但当可扫描的 live heap 很少而 live heap 总体仍然很大时，这会导致退化行为。

</div>

</div>

</div>

<script defer src="/reposts/0282/d3.js"></script>
<script defer src="/reposts/0282/gc-guide.js"></script>
