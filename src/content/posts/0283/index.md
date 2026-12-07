---
author: "Michael Knyszek & Austin Clements"
pubDatetime: 2026-12-07T15:34:03Z
timezone: "UTC"
title: "The Green Tea Garbage Collector｜Green Tea 垃圾收集器"
contentType: "repost"
area: "go"
lang: "zh-CN"
draft: false
featured: false
tags: ["转载", "Go", "垃圾回收", "Green Tea"]
description: "Go 团队用逐帧演示比较逐对象追踪与 Green Tea 的页内扫描，并解释缓存局部性、向量加速和实测效果。"
bilingual: true
---

<aside class="source-note">

- Michael Knyszek & Austin Clements · [The Green Tea Garbage Collector](https://go.dev/blog/greenteagc) · 2025-10-29
- [CC BY 4.0](https://go.dev/copyright) · 本站中译 · [Go BSD](/reposts/0283/go-bsd.txt)

</aside>

<link rel="stylesheet" href="/reposts/0283/figures.css" />

<div><noscript> <center><div class="bilingual-unit"><div lang="en"> <i>For the best experience, view <a href="https://go.dev/blog/greenteagc">this blog post</a> in a browser with JavaScript enabled.</i> </div><div lang="zh-CN"><strong>为获得最佳体验，请在启用 JavaScript 的浏览器中查看<a href="https://go.dev/blog/greenteagc">这篇博客文章</a>。</strong></div></div></center> </noscript></div>

<div class="bilingual-unit">

<div lang="en">

Go 1.25 includes a new experimental garbage collector called Green Tea, available by setting `GOEXPERIMENT=greenteagc` at build time. Many workloads spend around 10% less time in the garbage collector, but some workloads see a reduction of up to 40%!

</div>

<div lang="zh-CN">

Go 1.25 引入了一款名为 Green Tea 的新实验性垃圾收集器，可在构建时设置 `GOEXPERIMENT=greenteagc` 来启用。许多工作负载在垃圾收集器上花费的时间减少了约 10%，而有些工作负载的耗时甚至最多减少了 40%！

</div>

</div>

<div class="bilingual-unit">

<div lang="en">

It’s production-ready and already in use at Google, so we encourage you to try it out. We know some workloads don’t benefit as much, or even at all, so your feedback is crucial to helping us move forward. Based on the data we have now, we plan to make it the default in Go 1.26.

</div>

<div lang="zh-CN">

它已可用于生产环境，并且已在 Google 投入使用，因此我们鼓励你试用。我们知道有些工作负载受益不多，甚至完全没有收益，因此你的反馈对我们继续推进至关重要。根据目前掌握的数据，我们计划在 Go 1.26 中将其设为默认选项。

</div>

</div>

<div class="bilingual-unit">

<div lang="en">

To report back with any problems, [file a new issue](<https://go.dev/issue/new>).

</div>

<div lang="zh-CN">

如需反馈遇到的问题，请[新建一个 issue](<https://go.dev/issue/new>)。

</div>

</div>

<div class="bilingual-unit">

<div lang="en">

To report back with any successes, reply to [the existing Green Tea issue](<https://go.dev/issue/73581>).

</div>

<div lang="zh-CN">

如需反馈取得的成效，请回复[现有的 Green Tea issue](<https://go.dev/issue/73581>)。

</div>

</div>

<div class="bilingual-unit">

<div lang="en">

What follows is a blog post based on Michael Knyszek’s GopherCon 2025 talk.

</div>

<div lang="zh-CN">

以下内容是一篇基于 Michael Knyszek 在 GopherCon 2025 演讲的博客文章。

</div>

</div>

<div class="iframe" style="aspect-ratio: 560 / 315"> <iframe allowfullscreen="" frameborder="0" height="100%" mozallowfullscreen="" src="https://www.youtube.com/embed/gPJkM95KpKo" title="The Green Tea Garbage Collector" webkitallowfullscreen="" width="100%"></iframe> </div>

## Tracing garbage collection｜追踪式垃圾收集

<div class="bilingual-unit">

<div lang="en">

Before we discuss Green Tea let’s get us all on the same page about garbage collection.

</div>

<div lang="zh-CN">

在讨论 Green Tea 之前，我们先统一一下对垃圾收集的认识。

</div>

</div>

### Objects and pointers｜对象与指针

<div class="bilingual-unit">

<div lang="en">

The purpose of garbage collection is to automatically reclaim and reuse memory no longer used by the program.

</div>

<div lang="zh-CN">

垃圾收集的目的是自动回收并重用程序不再使用的内存。

</div>

</div>

<div class="bilingual-unit">

<div lang="en">

To this end, the Go garbage collector concerns itself with <em>objects</em> and <em>pointers</em>.

</div>

<div lang="zh-CN">

为此，Go 垃圾收集器关注的是<strong>对象</strong>和<strong>指针</strong>。

</div>

</div>

<div class="bilingual-unit">

<div lang="en">

In the context of the Go runtime, <em>objects</em> are Go values whose underlying memory is allocated from the heap. Heap objects are created when the Go compiler can’t figure out how else to allocate memory for a value. For example, the following code snippet allocates a single heap object: the backing store for a slice of pointers.

</div>

<div lang="zh-CN">

在 Go 运行时的语境中，<strong>对象</strong>是其底层内存从堆中分配的 Go 值。当 Go 编译器无法找出其他分配某个值内存的方式时，就会创建堆对象。例如，下面的代码片段会分配一个堆对象：一个指针切片的底层存储。

</div>

</div>

```go
var x = make([]*int, 10) // global

```

<div class="bilingual-unit">

<div lang="en">

The Go compiler can’t allocate the slice backing store anywhere except the heap, since it’s very hard, and maybe even impossible, for it to know how long `x` will refer to the object for.

</div>

<div lang="zh-CN">

Go 编译器只能在堆上分配切片的底层存储，因为它很难、甚至可能根本无法知道 `x` 会引用该对象多久。

</div>

</div>

<div class="bilingual-unit">

<div lang="en">

<em>Pointers</em> are just numbers that indicate the location of a Go value in memory, and they’re how a Go program references objects. For example, to get the pointer to the beginning of the object allocated in the last code snippet, we can write:

</div>

<div lang="zh-CN">

<strong>指针</strong>只是表示 Go 值在内存中位置的数字，也是 Go 程序引用对象的方式。例如，要获取上一个代码片段中分配的对象起始位置的指针，可以这样写：

</div>

</div>

```go
&x[0] // 0xc000104000

```

### The mark-sweep algorithm｜标记-清扫算法

<div class="bilingual-unit">

<div lang="en">

Go’s garbage collector follows a strategy broadly referred to as <em>tracing garbage collection</em>, which just means that the garbage collector follows, or traces, the pointers in the program to identify which objects the program is still using.

</div>

<div lang="zh-CN">

Go 的垃圾收集器采用一种通常称为<strong>追踪式垃圾收集</strong>的策略，也就是说，垃圾收集器会跟随或追踪程序中的指针，以识别程序仍在使用哪些对象。

</div>

</div>

<div class="bilingual-unit">

<div lang="en">

More specifically, the Go garbage collector implements the mark-sweep algorithm. This is much simpler than it sounds. Imagine objects and pointers as a sort of graph, in the computer science sense. Objects are nodes, pointers are edges.

</div>

<div lang="zh-CN">

更具体地说，Go 垃圾收集器实现了标记-清扫算法。这听起来复杂，实际上简单得多。把对象和指针想象成计算机科学意义上的一种图：对象是节点，指针是边。

</div>

</div>

<div class="bilingual-unit">

<div lang="en">

The mark-sweep algorithm operates on this graph, and as the name might suggest, proceeds in two phases.

</div>

<div lang="zh-CN">

标记-清扫算法作用于这张图，顾名思义，分为两个阶段。

</div>

</div>

<div class="bilingual-unit">

<div lang="en">

In the first phase, the mark phase, it walks the object graph from well-defined source edges called <em>roots</em>. Think global and local variables. Then, it <em>marks</em> everything it finds along the way as <em>visited</em>, to avoid going in circles. This is analogous to your typical graph flood algorithm, like a depth-first or breadth-first search.

</div>

<div lang="zh-CN">

第一阶段是标记。收集器从一组称为<strong>根</strong>的起始边出发，遍历对象图。可以想一想全局变量和局部变量。收集器把沿途发现的对象都<strong>标记</strong>为<strong>已访问</strong>，避免在环里反复遍历。这和常见的图遍历算法（graph flood）类似，例如深度优先搜索或广度优先搜索。

</div>

</div>

<div class="bilingual-unit">

<div lang="en">

Next is the sweep phase. Whatever objects were not visited in our graph walk are unused, or <em>unreachable</em>, by the program. We call this state unreachable because it is impossible with normal safe Go code to access that memory anymore, simply through the semantics of the language. To complete the sweep phase, the algorithm simply iterates through all the unvisited nodes and marks their memory as free, so the memory allocator can reuse it.

</div>

<div lang="zh-CN">

接下来是清扫阶段。在图遍历中未访问到的对象，都是程序未使用或<strong>不可达</strong>的对象。称其为不可达，是因为按照语言语义，普通的安全 Go 代码不可能再访问这些内存。要完成清扫阶段，算法只需遍历所有未访问的节点，并将其内存标记为空闲，以便内存分配器重用。

</div>

</div>

### That’s it?｜就这么简单？

<div class="bilingual-unit">

<div lang="en">

You may think I’m oversimplifying a bit here. Garbage collectors are frequently referred to as <em>magic</em>, and <em>black boxes</em>. And you’d be partially right, there are more complexities.

</div>

<div lang="zh-CN">

你可能觉得我有些过度简化了。垃圾收集器常被称作<strong>魔法</strong>和<strong>黑盒</strong>。你这么想也有几分道理，确实还有更多复杂之处。

</div>

</div>

<div class="bilingual-unit">

<div lang="en">

For example, this algorithm is, in practice, executed concurrently with your regular Go code. Walking a graph that’s mutating underneath you brings challenges. We also parallelize this algorithm, which is a detail that’ll come up again later.

</div>

<div lang="zh-CN">

例如，实际上，这个算法会与你常规的 Go 代码并发执行。在底层不断变化的图上遍历会带来挑战。我们也会并行执行这个算法，稍后还会谈到这一点。

</div>

</div>

<div class="bilingual-unit">

<div lang="en">

But trust me when I tell you that these details are mostly separate from the core algorithm. It really is just a simple graph flood at the center.

</div>

<div lang="zh-CN">

不过请相信我，这些细节大多与核心算法相互独立。其核心确实只是一次简单的逐对象的图遍历。

</div>

</div>

### Graph flood example｜逐对象的图遍历示例

<div class="bilingual-unit">

<div lang="en">

Let’s walk through an example. Navigate through the slideshow below to follow along.

</div>

<div lang="zh-CN">

我们来看一个例子。沿着下面的图示往下看，就能一步步跟上整个过程。

</div>

</div>

<ol class="gc-walkthrough" id="marksweep" aria-label="逐对象的图遍历示例">
<li id="marksweep-step-1">
<figure>
<img alt="Here we have a diagram of some global variables and Go heap. Let's break it down, piece by piece." src="/reposts/0283/marksweep-007.png" width="1440" height="675" loading="lazy" decoding="async" />
<figcaption><div class="bilingual-unit"><div lang="en"> Here we have a diagram of some global variables and Go heap. Let's break it down, piece by piece. </div><div lang="zh-CN">这里有一张展示若干全局变量和 Go 堆的图。我们来逐一拆解。</div></div></figcaption>
</figure>
</li>
<li id="marksweep-step-2">
<figure>
<img alt="On the left here we have our roots. These are global variables x and y. They will be the starting point of our graph walk. Since they're marked blue, according to our handy legend in the bottom left, they're currently on our work list." src="/reposts/0283/marksweep-008.png" width="1440" height="675" loading="lazy" decoding="async" />
<figcaption><div class="bilingual-unit"><div lang="en"> On the left here we have our roots. These are global variables x and y. They will be the starting point of our graph walk. Since they're marked blue, according to our handy legend in the bottom left, they're currently on our work list. </div><div lang="zh-CN">左侧是根，即全局变量 x 和 y。它们将作为图遍历的起点。根据左下角的图例，它们现在显示为蓝色，表示它们当前位于工作列表中。</div></div></figcaption>
</figure>
</li>
<li id="marksweep-step-3">
<figure>
<img alt="On the right side, we have our heap. Currently, everything in our heap is grayed out because we haven't visited any of it yet." src="/reposts/0283/marksweep-009.png" width="1440" height="675" loading="lazy" decoding="async" />
<figcaption><div class="bilingual-unit"><div lang="en"> On the right side, we have our heap. Currently, everything in our heap is grayed out because we haven't visited any of it yet. </div><div lang="zh-CN">右侧是堆。目前堆中的所有内容都呈灰色，因为我们还没有访问其中任何内容。</div></div></figcaption>
</figure>
</li>
<li id="marksweep-step-4">
<figure>
<img alt="Each one of these rectangles represents an object. Each object is labeled with its type. This object in particular is an object of type T, whose type definition is on the top left. It's got a pointer to an array of children, and some value. We can surmise that this is some kind of recursive tree data structure." src="/reposts/0283/marksweep-010.png" width="1440" height="675" loading="lazy" decoding="async" />
<figcaption><div class="bilingual-unit"><div lang="en"> Each one of these rectangles represents an object. Each object is labeled with its type. This object in particular is an object of type T, whose type definition is on the top left. It's got a pointer to an array of children, and some value. We can surmise that this is some kind of recursive tree data structure. </div><div lang="zh-CN">每个矩形代表一个对象，每个对象都标注了它的类型。这里这个对象的类型是 T，其类型定义位于左上方。它包含一个指向子节点数组的指针，以及一个值。由此可以推断，这是某种递归树形数据结构。</div></div></figcaption>
</figure>
</li>
<li id="marksweep-step-5">
<figure>
<img alt="In addition to the objects of type T, you'll also notice that we have array objects containing *Ts. These are pointed to by the &quot;children&quot; field of objects of type T." src="/reposts/0283/marksweep-011.png" width="1440" height="675" loading="lazy" decoding="async" />
<figcaption><div class="bilingual-unit"><div lang="en"> In addition to the objects of type T, you'll also notice that we have array objects containing *Ts. These are pointed to by the "children" field of objects of type T. </div><div lang="zh-CN">除了类型为 T 的对象外，你还会注意到包含 *Ts 的数组对象。它们由类型为 T 的对象的 "children" 字段指向。</div></div></figcaption>
</figure>
</li>
<li id="marksweep-step-6">
<figure>
<img alt="Each square inside of the rectangle represents 8 bytes of memory. A square with a dot is a pointer. If it has an arrow, it is a non-nil pointer pointing to some other object." src="/reposts/0283/marksweep-012.png" width="1440" height="675" loading="lazy" decoding="async" />
<figcaption><div class="bilingual-unit"><div lang="en"> Each square inside of the rectangle represents 8 bytes of memory. A square with a dot is a pointer. If it has an arrow, it is a non-nil pointer pointing to some other object. </div><div lang="zh-CN">矩形内的每个方格表示 8 字节内存。带点的方格表示指针。如果它带有箭头，则表示这是一个非 nil 指针，指向某个其他对象。</div></div></figcaption>
</figure>
</li>
<li id="marksweep-step-7">
<figure>
<img alt="And if it doesn't have a corresponding arrow, then it's a nil pointer." src="/reposts/0283/marksweep-013.png" width="1440" height="675" loading="lazy" decoding="async" />
<figcaption><div class="bilingual-unit"><div lang="en"> And if it doesn't have a corresponding arrow, then it's a nil pointer. </div><div lang="zh-CN">如果没有对应的箭头，那么它就是一个 nil 指针。</div></div></figcaption>
</figure>
</li>
<li id="marksweep-step-8">
<figure>
<img alt="Next, these dotted rectangles represents free space, what I'll call a free &quot;slot.&quot; We could put an object there, but there currently isn't one." src="/reposts/0283/marksweep-014.png" width="1440" height="675" loading="lazy" decoding="async" />
<figcaption><div class="bilingual-unit"><div lang="en"> Next, these dotted rectangles represents free space, what I'll call a free "slot." We could put an object there, but there currently isn't one. </div><div lang="zh-CN">接下来，这些点状矩形表示空闲空间，我称之为一个空闲 "slot"。我们可以在那里放置一个对象，但目前那里还没有对象。</div></div></figcaption>
</figure>
</li>
<li id="marksweep-step-9">
<figure>
<img alt="You'll also notice that objects are grouped together by these labeled, dotted rounded rectangles. Each of these represents a page , which is a contiguous block of fixed-size, aligned memory. In Go, pages are 8 KiB (regardless of the hardware virtual memory page size). These pages are labeled A, B, C, and D, and I'll refer to them that way." src="/reposts/0283/marksweep-015.png" width="1440" height="675" loading="lazy" decoding="async" />
<figcaption><div class="bilingual-unit"><div lang="en"> You'll also notice that objects are grouped together by these labeled, dotted rounded rectangles. Each of these represents a <i>page</i>, which is a contiguous block of fixed-size, aligned memory. In Go, pages are 8 KiB (regardless of the hardware virtual memory page size). These pages are labeled A, B, C, and D, and I'll refer to them that way. </div><div lang="zh-CN">你还会注意到，对象被这些带标签的点状圆角矩形分组在一起。每个矩形表示一个<strong>页</strong>，也就是一块连续、大小固定且对齐的内存。在 Go 中，页大小为 8 KiB（无论硬件虚拟内存页的大小是多少）。这些页标记为 A、B、C 和 D，我会用这些名称来指代它们。</div></div></figcaption>
</figure>
</li>
<li id="marksweep-step-10">
<figure>
<img alt="In this diagram, each object is allocated as part of some page. Like in the real implementation, each page here only contains objects of a certain size. This is just how the Go heap is organized." src="/reposts/0283/marksweep-015.png" width="1440" height="675" loading="lazy" decoding="async" />
<figcaption><div class="bilingual-unit"><div lang="en"> In this diagram, each object is allocated as part of some page. Like in the real implementation, each page here only contains objects of a certain size. This is just how the Go heap is organized. </div><div lang="zh-CN">在这张图中，每个对象都分配在某个页中。与实际实现一样，这里的每个页也只包含特定大小的对象。这就是 Go 堆的组织方式。</div></div></figcaption>
</figure>
</li>
<li id="marksweep-step-11">
<figure>
<img alt="Pages are also how we organize per-object metadata. Here you can see seven boxes, each corresponding to one of the seven object slots in page A." src="/reposts/0283/marksweep-016.png" width="1440" height="675" loading="lazy" decoding="async" />
<figcaption><div class="bilingual-unit"><div lang="en"> Pages are also how we organize per-object metadata. Here you can see seven boxes, each corresponding to one of the seven object slots in page A. </div><div lang="zh-CN">页也是我们组织每个对象元数据的方式。这里可以看到七个方框，分别对应 A 页中的七个对象槽位。</div></div></figcaption>
</figure>
</li>
<li id="marksweep-step-12">
<figure>
<img alt="Each box represents one bit of information: whether or not we have seen the object before. This is actually how the real runtime manages whether an object has been visited, and it'll be an important detail later." src="/reposts/0283/marksweep-016.png" width="1440" height="675" loading="lazy" decoding="async" />
<figcaption><div class="bilingual-unit"><div lang="en"> Each box represents one bit of information: whether or not we have seen the object before. This is actually how the real runtime manages whether an object has been visited, and it'll be an important detail later. </div><div lang="zh-CN">每个方框表示一位信息：我们之前是否见过该对象。这实际上就是运行时管理对象是否已被访问的方式，稍后这会成为一个重要细节。</div></div></figcaption>
</figure>
</li>
<li id="marksweep-step-13">
<figure>
<img alt="That was a lot of detail, so thanks for reading along. This will all come into play later. For now, let's just see how our graph flood applies to this picture." src="/reposts/0283/marksweep-017.png" width="1440" height="675" loading="lazy" decoding="async" />
<figcaption><div class="bilingual-unit"><div lang="en"> That was a lot of detail, so thanks for reading along. This will all come into play later. For now, let's just see how our graph flood applies to this picture. </div><div lang="zh-CN">细节很多，感谢你读到这里。这些内容稍后都会派上用场。现在，我们先看看逐对象的图遍历如何应用于这张图。</div></div></figcaption>
</figure>
</li>
<li id="marksweep-step-14">
<figure>
<img alt="We start by taking a root off of the work list. We mark it red to indicate that it's now active." src="/reposts/0283/marksweep-018.png" width="1440" height="675" loading="lazy" decoding="async" />
<figcaption><div class="bilingual-unit"><div lang="en"> We start by taking a root off of the work list. We mark it red to indicate that it's now active. </div><div lang="zh-CN">我们先从工作列表中取出一个根。将它标为红色，表示它现在处于活动状态。</div></div></figcaption>
</figure>
</li>
<li id="marksweep-step-15">
<figure>
<img alt="Following that root's pointer, we find an object of type T, which we add to our work list. Following our legend, we draw the object in blue to indicate that it's on our work list. Note also that we set the seen bit corresponding to this object in our metadata." src="/reposts/0283/marksweep-019.png" width="1440" height="675" loading="lazy" decoding="async" />
<figcaption><div class="bilingual-unit"><div lang="en"> Following that root's pointer, we find an object of type T, which we add to our work list. Following our legend, we draw the object in blue to indicate that it's on our work list. Note also that we set the seen bit corresponding to this object in our metadata. </div><div lang="zh-CN">沿着该根的指针，我们找到一个类型为 T 的对象，并将其加入工作列表。按照图例，我们把该对象画成蓝色，表示它在工作列表中。还要注意，我们在元数据中设置了与该对象对应的 seen 位。</div></div></figcaption>
</figure>
</li>
<li id="marksweep-step-16">
<figure>
<img alt="Same goes for the next root." src="/reposts/0283/marksweep-020.png" width="1440" height="675" loading="lazy" decoding="async" />
<figcaption><div class="bilingual-unit"><div lang="en"> Same goes for the next root. </div><div lang="zh-CN">下一个根也是如此。</div></div></figcaption>
</figure>
</li>
<li id="marksweep-step-17">
<figure>
<img alt="Now that we've taken care of all the roots, we're left with two objects on our work list. Let's take an object off the work list." src="/reposts/0283/marksweep-021.png" width="1440" height="675" loading="lazy" decoding="async" />
<figcaption><div class="bilingual-unit"><div lang="en"> Now that we've taken care of all the roots, we're left with two objects on our work list. Let's take an object off the work list. </div><div lang="zh-CN">现在所有根都已处理完毕，工作列表中还剩两个对象。我们从工作列表中取出一个对象。</div></div></figcaption>
</figure>
</li>
<li id="marksweep-step-18">
<figure>
<img alt="What we're going to do now is walk the pointers of the objects, to find more objects. By the way, we call walking the pointers of an object &quot;scanning&quot; the object." src="/reposts/0283/marksweep-022.png" width="1440" height="675" loading="lazy" decoding="async" />
<figcaption><div class="bilingual-unit"><div lang="en"> What we're going to do now is walk the pointers of the objects, to find more objects. By the way, we call walking the pointers of an object "scanning" the object. </div><div lang="zh-CN">接下来，我们要遍历对象的指针，以查找更多对象。顺便说一下，遍历对象的指针称为对该对象进行“扫描”。</div></div></figcaption>
</figure>
</li>
<li id="marksweep-step-19">
<figure>
<img alt="We find this valid array object…" src="/reposts/0283/marksweep-023.png" width="1440" height="675" loading="lazy" decoding="async" />
<figcaption><div class="bilingual-unit"><div lang="en"> We find this valid array object… </div><div lang="zh-CN">我们找到了这个有效的数组对象……</div></div></figcaption>
</figure>
</li>
<li id="marksweep-step-20">
<figure>
<img alt="… and add it to our work list." src="/reposts/0283/marksweep-024.png" width="1440" height="675" loading="lazy" decoding="async" />
<figcaption><div class="bilingual-unit"><div lang="en"> … and add it to our work list. </div><div lang="zh-CN">……并将它加入工作列表。</div></div></figcaption>
</figure>
</li>
<li id="marksweep-step-21">
<figure>
<img alt="From here, we proceed recursively." src="/reposts/0283/marksweep-025.png" width="1440" height="675" loading="lazy" decoding="async" />
<figcaption><div class="bilingual-unit"><div lang="en"> From here, we proceed recursively. </div><div lang="zh-CN">接下来，我们递归地继续处理。</div></div></figcaption>
</figure>
</li>
<li id="marksweep-step-22">
<figure>
<img alt="We walk the array's pointers." src="/reposts/0283/marksweep-026.png" width="1440" height="675" loading="lazy" decoding="async" />
<figcaption><div class="bilingual-unit"><div lang="en"> We walk the array's pointers. </div><div lang="zh-CN">我们遍历数组的指针。</div></div></figcaption>
</figure>
</li>
<li id="marksweep-step-23">
<figure>
<img alt="Mark-sweep simulation, frame 27" src="/reposts/0283/marksweep-027.png" width="1440" height="675" loading="lazy" decoding="async" />
<figcaption> </figcaption>
</figure>
</li>
<li id="marksweep-step-24">
<figure>
<img alt="Mark-sweep simulation, frame 28" src="/reposts/0283/marksweep-028.png" width="1440" height="675" loading="lazy" decoding="async" />
<figcaption> </figcaption>
</figure>
</li>
<li id="marksweep-step-25">
<figure>
<img alt="Find some more objects…" src="/reposts/0283/marksweep-029.png" width="1440" height="675" loading="lazy" decoding="async" />
<figcaption><div class="bilingual-unit"><div lang="en"> Find some more objects… </div><div lang="zh-CN">找到更多对象……</div></div></figcaption>
</figure>
</li>
<li id="marksweep-step-26">
<figure>
<img alt="Mark-sweep simulation, frame 30" src="/reposts/0283/marksweep-030.png" width="1440" height="675" loading="lazy" decoding="async" />
<figcaption> </figcaption>
</figure>
</li>
<li id="marksweep-step-27">
<figure>
<img alt="Mark-sweep simulation, frame 31" src="/reposts/0283/marksweep-031.png" width="1440" height="675" loading="lazy" decoding="async" />
<figcaption> </figcaption>
</figure>
</li>
<li id="marksweep-step-28">
<figure>
<img alt="Then we walk the objects that the array object referred to!" src="/reposts/0283/marksweep-032.png" width="1440" height="675" loading="lazy" decoding="async" />
<figcaption><div class="bilingual-unit"><div lang="en"> Then we walk the objects that the array object referred to! </div><div lang="zh-CN">然后遍历数组对象所引用的对象！</div></div></figcaption>
</figure>
</li>
<li id="marksweep-step-29">
<figure>
<img alt="And note that we still have to walk over all pointers, even if they're nil. We don't know ahead of time if they will be." src="/reposts/0283/marksweep-033.png" width="1440" height="675" loading="lazy" decoding="async" />
<figcaption><div class="bilingual-unit"><div lang="en"> And note that we still have to walk over all pointers, even if they're nil. We don't know ahead of time if they will be. </div><div lang="zh-CN">注意，即使指针是 nil，我们仍然必须遍历所有指针。我们无法提前知道它们是否为 nil。</div></div></figcaption>
</figure>
</li>
<li id="marksweep-step-30">
<figure>
<img alt="One more object down this branch…" src="/reposts/0283/marksweep-034.png" width="1440" height="675" loading="lazy" decoding="async" />
<figcaption><div class="bilingual-unit"><div lang="en"> One more object down this branch… </div><div lang="zh-CN">沿着这条分支又处理完一个对象……</div></div></figcaption>
</figure>
</li>
<li id="marksweep-step-31">
<figure>
<img alt="Mark-sweep simulation, frame 35" src="/reposts/0283/marksweep-035.png" width="1440" height="675" loading="lazy" decoding="async" />
<figcaption> </figcaption>
</figure>
</li>
<li id="marksweep-step-32">
<figure>
<img alt="And now we've reached the other branch, starting from that object in page A we found much earlier from one of the roots." src="/reposts/0283/marksweep-036.png" width="1440" height="675" loading="lazy" decoding="async" />
<figcaption><div class="bilingual-unit"><div lang="en"> And now we've reached the other branch, starting from that object in page A we found much earlier from one of the roots. </div><div lang="zh-CN">现在我们到达了另一条分支，它从 A 页中的那个对象开始；那个对象很早之前就由其中一个根指向并被我们找到。</div></div></figcaption>
</figure>
</li>
<li id="marksweep-step-33">
<figure>
<img alt="You may be noticing a last-in-first-out discipline for our work list here, indicating that our work list is a stack, and hence our graph flood is approximately depth-first. This is intentional, and reflects the actual graph flood algorithm in the Go runtime." src="/reposts/0283/marksweep-036.png" width="1440" height="675" loading="lazy" decoding="async" />
<figcaption><div class="bilingual-unit"><div lang="en"> You may be noticing a last-in-first-out discipline for our work list here, indicating that our work list is a stack, and hence our graph flood is approximately depth-first. This is intentional, and reflects the actual graph flood algorithm in the Go runtime. </div><div lang="zh-CN">你可能注意到了，工作列表遵循后进先出原则，这说明工作列表是一个栈，因此我们的逐对象的图遍历近似于深度优先遍历。这是有意为之，也反映了 Go 运行时实际采用的逐对象的图遍历算法。</div></div></figcaption>
</figure>
</li>
<li id="marksweep-step-34">
<figure>
<img alt="Let's keep going…" src="/reposts/0283/marksweep-037.png" width="1440" height="675" loading="lazy" decoding="async" />
<figcaption><div class="bilingual-unit"><div lang="en"> Let's keep going… </div><div lang="zh-CN">继续……</div></div></figcaption>
</figure>
</li>
<li id="marksweep-step-35">
<figure>
<img alt="Next we find another array object…" src="/reposts/0283/marksweep-038.png" width="1440" height="675" loading="lazy" decoding="async" />
<figcaption><div class="bilingual-unit"><div lang="en"> Next we find another array object… </div><div lang="zh-CN">接下来我们找到另一个数组对象……</div></div></figcaption>
</figure>
</li>
<li id="marksweep-step-36">
<figure>
<img alt="And walk it…" src="/reposts/0283/marksweep-039.png" width="1440" height="675" loading="lazy" decoding="async" />
<figcaption><div class="bilingual-unit"><div lang="en"> And walk it… </div><div lang="zh-CN">并遍历它……</div></div></figcaption>
</figure>
</li>
<li id="marksweep-step-37">
<figure>
<img alt="Mark-sweep simulation, frame 40" src="/reposts/0283/marksweep-040.png" width="1440" height="675" loading="lazy" decoding="async" />
<figcaption> </figcaption>
</figure>
</li>
<li id="marksweep-step-38">
<figure>
<img alt="Mark-sweep simulation, frame 41" src="/reposts/0283/marksweep-041.png" width="1440" height="675" loading="lazy" decoding="async" />
<figcaption> </figcaption>
</figure>
</li>
<li id="marksweep-step-39">
<figure>
<img alt="Mark-sweep simulation, frame 42" src="/reposts/0283/marksweep-042.png" width="1440" height="675" loading="lazy" decoding="async" />
<figcaption> </figcaption>
</figure>
</li>
<li id="marksweep-step-40">
<figure>
<img alt="Mark-sweep simulation, frame 43" src="/reposts/0283/marksweep-043.png" width="1440" height="675" loading="lazy" decoding="async" />
<figcaption> </figcaption>
</figure>
</li>
<li id="marksweep-step-41">
<figure>
<img alt="Just one more object left on our work list…" src="/reposts/0283/marksweep-044.png" width="1440" height="675" loading="lazy" decoding="async" />
<figcaption><div class="bilingual-unit"><div lang="en"> Just one more object left on our work list… </div><div lang="zh-CN">工作列表中只剩最后一个对象了……</div></div></figcaption>
</figure>
</li>
<li id="marksweep-step-42">
<figure>
<img alt="Let's scan it…" src="/reposts/0283/marksweep-045.png" width="1440" height="675" loading="lazy" decoding="async" />
<figcaption><div class="bilingual-unit"><div lang="en"> Let's scan it… </div><div lang="zh-CN">我们来扫描它……</div></div></figcaption>
</figure>
</li>
<li id="marksweep-step-43">
<figure>
<img alt="Mark-sweep simulation, frame 46" src="/reposts/0283/marksweep-046.png" width="1440" height="675" loading="lazy" decoding="async" />
<figcaption> </figcaption>
</figure>
</li>
<li id="marksweep-step-44">
<figure>
<img alt="And we're done with the mark phase! There's nothing we're actively working on and there's nothing left on our work list. Every object drawn in black is reachable, and every object drawn in gray is unreachable. Let's sweep the unreachable objects, all in one go." src="/reposts/0283/marksweep-047.png" width="1440" height="675" loading="lazy" decoding="async" />
<figcaption><div class="bilingual-unit"><div lang="en"> And we're done with the mark phase! There's nothing we're actively working on and there's nothing left on our work list. Every object drawn in black is reachable, and every object drawn in gray is unreachable. Let's sweep the unreachable objects, all in one go. </div><div lang="zh-CN">标记阶段完成了！当前没有正在处理的任务，工作列表中也没有剩余对象。图中所有黑色对象都可达，所有灰色对象都不可达。我们一次性回收所有不可达对象，进行清扫。</div></div></figcaption>
</figure>
</li>
<li id="marksweep-step-45">
<figure>
<img alt="We've converted those objects into free slots, ready to hold new objects." src="/reposts/0283/marksweep-048.png" width="1440" height="675" loading="lazy" decoding="async" />
<figcaption><div class="bilingual-unit"><div lang="en"> We've converted those objects into free slots, ready to hold new objects. </div><div lang="zh-CN">这些对象已被转换为空闲槽位，可以用来容纳新对象。</div></div></figcaption>
</figure>
</li>
</ol>

## The problem｜问题

<div class="bilingual-unit">

<div lang="en">

After all that, I think we have a handle on what the Go garbage collector is actually doing. This process seems to work well enough today, so what’s the problem?

</div>

<div lang="zh-CN">

经过这一番讲解，我想我们已经了解 Go 垃圾收集器实际上在做什么了。这个过程目前看来运行良好，那么问题出在哪里？

</div>

</div>

<div class="bilingual-unit">

<div lang="en">

Well, it turns out we can spend <em>a lot</em> of time executing this particular algorithm in some programs, and it adds substantial overhead to nearly every Go program. It’s not that uncommon to see Go programs spending 20% or more of their CPU time in the garbage collector.

</div>

<div lang="zh-CN">

事实证明，在某些程序中执行这一特定算法会花费<strong>大量</strong>时间，而且会给几乎所有 Go 程序带来显著开销。Go 程序有 20% 或更多 CPU 时间花在垃圾收集器上，这种情况并不少见。

</div>

</div>

<div class="bilingual-unit">

<div lang="en">

Let’s break down where that time is being spent.

</div>

<div lang="zh-CN">

我们来分析一下这些时间都花在了哪里。

</div>

</div>

### Garbage collection costs｜垃圾收集成本

<div class="bilingual-unit">

<div lang="en">

At a high level, there are two parts to the cost of the garbage collector. The first is how often it runs, and the second is how much work it does each time it runs. Multiply those two together, and you get the total cost of the garbage collector.

</div>

<div lang="zh-CN">

从宏观上看，垃圾收集器的成本有两部分。第一部分是它运行的频率，第二部分是每次运行时所做的工作量。将两者相乘，就得到垃圾收集器的总成本。

</div>

</div>

<figure class="captioned"> <figcaption><div class="bilingual-unit"><div lang="en"> Total GC cost = Number of GC cycles × Average cost per GC cycle </div><div lang="zh-CN">GC 总成本 = GC 周期数 × 每个 GC 周期的平均成本</div></div></figcaption> </figure>

<div class="bilingual-unit">

<div lang="en">

Over the years we’ve tackled both terms in this equation, and for more on <em>how often</em> the garbage collector runs, see [Michael’s GopherCon EU talk from 2022](<https://www.youtube.com/watch?v=07wduWyWx8M>) about memory limits. [The guide to the Go garbage collector](<https://go.dev/doc/gc-guide>) also has a lot to say about this topic, and is worth a look if you want to dive deeper.

</div>

<div lang="zh-CN">

多年来，我们一直在优化这个等式中的两项。关于垃圾收集器<strong>运行频率</strong>的更多内容，请参阅[Michael 在 2022 年 GopherCon EU 上关于内存限制的演讲](<https://www.youtube.com/watch?v=07wduWyWx8M>)。[Go 垃圾收集器指南](<https://go.dev/doc/gc-guide>)也详细讨论了这一主题；如果你想深入了解，值得一读。

</div>

</div>

<div class="bilingual-unit">

<div lang="en">

But for now let’s focus only on the second part, the cost per cycle.

</div>

<div lang="zh-CN">

不过现在，我们只关注第二部分：每个周期的成本。

</div>

</div>

<div class="bilingual-unit">

<div lang="en">

From years of poring over CPU profiles to try to improve performance, we know two big things about Go’s garbage collector.

</div>

<div lang="zh-CN">

多年来，我们仔细分析 CPU 性能剖析数据以尝试提升性能，由此了解到 Go 垃圾收集器的两个重要特点。

</div>

</div>

<div class="bilingual-unit">

<div lang="en">

The first is that about 90% of the cost of the garbage collector is spent marking, and only about 10% is sweeping. Sweeping turns out to be much easier to optimize than marking, and Go has had a very efficient sweeper for many years.

</div>

<div lang="zh-CN">

第一，垃圾收集器约 90% 的成本花在标记上，只有约 10% 花在清扫上。事实证明，优化清扫比优化标记容易得多，而且多年来 Go 一直拥有一个效率很高的清扫器。

</div>

</div>

<div class="bilingual-unit">

<div lang="en">

The second is that, of that time spent marking, a substantial portion, usually at least 35%, is simply spent <em>stalled</em> on accessing heap memory. This is bad enough on its own, but it completely gums up the works on what makes modern CPUs actually fast.

</div>

<div lang="zh-CN">

第二，标记所花费的时间中有相当一部分（通常至少 35%）只是在访问堆内存时<strong>停顿</strong>。这本身已经够糟了，但它还会彻底拖累现代 CPU 真正快起来的关键机制。

</div>

</div>

### “A microarchitectural disaster”｜“微架构灾难”

<div class="bilingual-unit">

<div lang="en">

What does “gum up the works” mean in this context? The specifics of modern CPUs can get pretty complicated, so let’s use an analogy.

</div>

<div lang="zh-CN">

这里的“拖累关键机制”是什么意思？现代 CPU 的具体原理可能相当复杂，我们用一个类比来说明。

</div>

</div>

<div class="bilingual-unit">

<div lang="en">

Imagine the CPU driving down a road, where that road is your program. The CPU wants to ramp up to a high speed, and to do that it needs to be able to see far ahead of it, and the way needs to be clear. But the graph flood algorithm is like driving through city streets for the CPU. The CPU can’t see around corners and it can’t predict what’s going to happen next. To make progress, it constantly has to slow down to make turns, stop at traffic lights, and avoid pedestrians. It hardly matters how fast your engine is because you never get a chance to get going.

</div>

<div lang="zh-CN">

想象 CPU 正沿着一条道路行驶，而这条道路就是你的程序。CPU 想要加速到很高的速度；要做到这一点，它需要看清前方很远的路，而且道路必须畅通无阻。但对 CPU 来说，逐对象的图遍历就像是在城市街道中行驶。CPU 看不到拐角之后的情况，也无法预测接下来会发生什么。为了继续前进，它不得不不断减速转弯、在红绿灯前停车，还要避让行人。发动机有多快几乎无关紧要，因为你根本没有机会跑起来。

</div>

</div>

<div class="bilingual-unit">

<div lang="en">

Let’s make that more concrete by looking at our example again. I’ve overlaid the heap here with the path that we took. Each left-to-right arrow represents a piece of scanning work that we did and the dashed arrows show how we jumped around between bits of scanning work.

</div>

<div lang="zh-CN">

我们再来看一遍这个例子，让这一点更具体些。这里我在堆上叠加标出了我们走过的路径。每个从左到右的箭头表示我们完成的一段扫描工作，虚线箭头则显示了我们如何在不同的扫描工作片段之间跳转。

</div>

</div>

<figure class="captioned"> <img alt="The path through the heap the garbage collector took in our graph flood example." src="/reposts/0283/graphflood-path.png"/> <figcaption><div class="bilingual-unit"><div lang="en"> The path through the heap the garbage collector took in our graph flood example. </div><div lang="zh-CN">在逐对象的图遍历示例中，垃圾收集器穿过堆的路径。</div></div></figcaption> </figure>

<div class="bilingual-unit">

<div lang="en">

Notice that we were jumping all over memory doing tiny bits of work in each place. In particular, we’re frequently jumping between pages, and between different parts of pages.

</div>

<div lang="zh-CN">

注意，我们在内存中四处跳转，每处只做少量工作。特别是，我们经常在不同页面之间以及同一页面的不同部分之间跳转。

</div>

</div>

<div class="bilingual-unit">

<div lang="en">

Modern CPUs do a lot of caching. Going to main memory can be up to 100x slower than accessing memory that’s in our cache. CPU caches are populated with memory that’s been recently accessed, and memory that’s nearby to recently accessed memory. But there’s no guarantee that any two objects that point to each other will <em>also</em> be close to each other in memory. The graph flood doesn’t take this into account.

</div>

<div lang="zh-CN">

现代 CPU 会进行大量缓存。访问主存可能比访问缓存中的内存慢多达 100 倍。CPU 缓存会存放最近访问过的内存，以及靠近最近访问内存的区域。但两个相互指向的对象在内存中也彼此相邻，并没有任何保证。逐对象的图遍历没有考虑这一点。

</div>

</div>

<div class="bilingual-unit">

<div lang="en">

Quick side note: if we were just stalling fetches to main memory, it might not be so bad. CPUs issue memory requests asynchronously, so even slow ones could overlap if the CPU could see far enough ahead. But in the graph flood, every bit of work is small, unpredictable, and highly dependent on the last, so the CPU is forced to wait on nearly every individual memory fetch.

</div>

<div lang="zh-CN">

顺便一提：如果我们只是因取数而等待主存，情况或许还不至于太糟。CPU 会异步发出内存请求，因此即使请求很慢，只要 CPU 能看得足够远，这些请求也可以重叠进行。但在逐对象的图遍历中，每段工作都很小、难以预测，而且高度依赖前一段工作，因此 CPU 几乎每次都不得不等待单个内存取数完成。

</div>

</div>

<div class="bilingual-unit">

<div lang="en">

And unfortunately for us, this problem is only getting worse. There’s an adage in the industry of “wait two years and your code will get faster.”

</div>

<div lang="zh-CN">

遗憾的是，这个问题只会越来越严重。业内有句格言：“等两年，你的代码就会变快。”

</div>

</div>

<div class="bilingual-unit">

<div lang="en">

But Go, as a garbage collected language that relies on the mark-sweep algorithm, risks the opposite. “Wait two years and your code will get slower.” The trends in modern CPU hardware are creating new challenges for garbage collector performance:

</div>

<div lang="zh-CN">

但 Go 作为一种依赖标记-清扫算法的垃圾收集语言，面临的风险恰恰相反：“等两年，你的代码就会变慢。”现代 CPU 硬件的发展趋势给垃圾收集器的性能带来了新的挑战：

</div>

</div>

<div class="bilingual-unit">

<div lang="en">

<strong>Non-uniform memory access.</strong> For one, memory now tends to be associated with subsets of CPU cores. Accesses by <em>other</em> CPU cores to that memory are slower than before. In other words, the cost of a main memory access [depends on which CPU core is accessing it](<https://jprahman.substack.com/p/sapphire-rapids-core-to-core-latency>). It’s non-uniform, so we call this non-uniform memory access, or NUMA for short.

</div>

<div lang="zh-CN">

<strong>非一致性内存访问。</strong>首先，如今内存往往与某些 CPU 核心子集相关联。<strong>其他</strong> CPU 核心访问这部分内存时，会比以前更慢。换句话说，访问主存的开销[取决于访问它的是哪个 CPU 核心](<https://jprahman.substack.com/p/sapphire-rapids-core-to-core-latency>)。这种访问并不统一，因此我们称之为非一致性内存访问，简称 NUMA。

</div>

</div>

<div class="bilingual-unit">

<div lang="en">

<strong>Reduced memory bandwidth.</strong> Available memory bandwidth per CPU is trending downward over time. This just means that while we have more CPU cores, each core can submit relatively fewer requests to main memory, forcing non-cached requests to wait longer than before.

</div>

<div lang="zh-CN">

<strong>内存带宽降低。</strong>每个 CPU 可用的内存带宽正逐渐下降。这意味着，尽管 CPU 核心数量增加了，但每个核心能向主存提交的请求相对更少，导致未命中缓存的请求比以前等待更久。

</div>

</div>

<div class="bilingual-unit">

<div lang="en">

<strong>Ever more CPU cores.</strong> Above, we looked at a sequential marking algorithm, but the real garbage collector performs this algorithm in parallel. This scales well to a limited number of CPU cores, but the shared queue of objects to scan becomes a bottleneck, even with careful design.

</div>

<div lang="zh-CN">

<strong>CPU 核心越来越多。</strong>上面我们考察了顺序标记算法，但实际的垃圾收集器会并行执行这个算法。它在有限数量的 CPU 核心上扩展性良好，但待扫描对象的共享队列会成为瓶颈，即使经过了精心设计也是如此。

</div>

</div>

<div class="bilingual-unit">

<div lang="en">

<strong>Modern hardware features.</strong> New hardware has fancy features like vector instructions, which let us operate on a lot of data at once. While this has the potential for big speedups, it’s not immediately clear how to make that work for marking because marking does so much irregular and often small pieces of work.

</div>

<div lang="zh-CN">

<strong>现代硬件特性。</strong>新硬件具备向量指令等先进特性，使我们能够一次处理大量数据。虽然这有望带来显著的加速，但标记工作包含大量不规则且往往很小的操作，因此如何让这些特性发挥作用并不显而易见。

</div>

</div>

## Green Tea

<div class="bilingual-unit">

<div lang="en">

Finally, this brings us to Green Tea, our new approach to the mark-sweep algorithm. The key idea behind Green Tea is astonishingly simple:

</div>

<div lang="zh-CN">

最后，我们来到了 Green Tea——我们针对标记-清扫算法提出的新方案。Green Tea 背后的核心思想简单得惊人：

</div>

</div>

<div class="bilingual-unit">

<div lang="en">

<em>Work with pages, not objects.</em>

</div>

<div lang="zh-CN">

<strong>以页面为单位工作，而不是以对象为单位。</strong>

</div>

</div>

<div class="bilingual-unit">

<div lang="en">

Sounds trivial, right? And yet, it took a lot of work to figure out how to order the object graph walk and what we needed to track to make this work well in practice.

</div>

<div lang="zh-CN">

听起来很简单，对吧？然而，要弄清楚如何安排对象图遍历的顺序，以及需要跟踪哪些信息才能让它在实践中有效，这花了我们大量工夫。

</div>

</div>

<div class="bilingual-unit">

<div lang="en">

More concretely, this means:

</div>

<div lang="zh-CN">

更具体地说，这意味着：

</div>

</div>

<ul> <li><div class="bilingual-unit"><div lang="en">Instead of scanning objects we scan whole pages.</div><div lang="zh-CN">不再扫描对象，而是扫描整个页面。</div></div></li> <li><div class="bilingual-unit"><div lang="en">Instead of tracking objects on our work list, we track whole pages.</div><div lang="zh-CN">不再在工作列表中跟踪对象，而是跟踪整个页面。</div></div></li> <li><div class="bilingual-unit"><div lang="en">We still need to mark objects at the end of the day, but we’ll track marked objects locally to each page, rather than across the whole heap.</div><div lang="zh-CN">归根结底，我们仍然需要标记对象，但会在每个页面本地跟踪已标记的对象，而不是在整个堆范围内跟踪。</div></div></li> </ul>

### Green Tea example｜Green Tea 示例

<div class="bilingual-unit">

<div lang="en">

Let’s see what this means in practice by looking at our example heap again, but this time running Green Tea instead of the straightforward graph flood.

</div>

<div lang="zh-CN">

再来看看这个示例堆，了解这在实践中意味着什么；这次运行 Green Tea，而不是直接的逐对象的图遍历。

</div>

</div>

<div class="bilingual-unit">

<div lang="en">

As above, navigate through the annotated slideshow to follow along.

</div>

<div lang="zh-CN">

和前面一样，沿着下面的图示逐步往下看，可以结合图注理解每一步。

</div>

</div>

<ol class="gc-walkthrough" id="greentea" aria-label="Green Tea 示例">
<li id="greentea-step-1">
<figure>
<img alt="This is the same heap as before, but now with two bits of metadata per object rather than one. Again, each bit, or box, corresponds to one of the object slots in the page. In total, we now have fourteen bits that correspond to the seven slots in page A." src="/reposts/0283/greentea-060.png" width="1440" height="675" loading="lazy" decoding="async" />
<figcaption><div class="bilingual-unit"><div lang="en"> This is the same heap as before, but now with two bits of metadata per object rather than one. Again, each bit, or box, corresponds to one of the object slots in the page. In total, we now have fourteen bits that correspond to the seven slots in page A. </div><div lang="zh-CN">这与之前是同一个堆，但现在每个对象有两个元数据位，而不是一个。和之前一样，每个位（或方框）都对应页面中的一个对象槽位。总共有十四个位，对应页面 A 中的七个槽位。</div></div></figcaption>
</figure>
</li>
<li id="greentea-step-2">
<figure>
<img alt="The top bits represent the same thing as before: whether or not we've seen a pointer to the object. I'll call these the &quot;seen&quot; bits. The bottom set of bits are new. These &quot;scanned&quot; bits track whether or not we've scanned the object." src="/reposts/0283/greentea-060.png" width="1440" height="675" loading="lazy" decoding="async" />
<figcaption><div class="bilingual-unit"><div lang="en"> The top bits represent the same thing as before: whether or not we've seen a pointer to the object. I'll call these the "seen" bits. The bottom set of bits are new. These "scanned" bits track whether or not we've <i>scanned</i> the object. </div><div lang="zh-CN">上面一组位表示的含义与之前相同：我们是否见过指向该对象的指针。我把这些位称为“seen”位。下面一组位是新增的。这些“scanned”位用于跟踪该对象是否已被<strong>扫描</strong>。</div></div></figcaption>
</figure>
</li>
<li id="greentea-step-3">
<figure>
<img alt="This new piece of metadata is necessary because, in Green tea, the work list tracks pages, not objects . We still need to track objects at some level, and that's the purpose of these bits." src="/reposts/0283/greentea-060.png" width="1440" height="675" loading="lazy" decoding="async" />
<figcaption><div class="bilingual-unit"><div lang="en"> This new piece of metadata is necessary because, in Green tea, <b>the work list tracks pages, not objects</b>. We still need to track objects at some level, and that's the purpose of these bits. </div><div lang="zh-CN">这项新增的元数据是必要的，因为在 Green Tea 中，<b>工作列表跟踪的是页面，而不是对象</b>。我们仍然需要在某个层面跟踪对象，这正是这些位的用途。</div></div></figcaption>
</figure>
</li>
<li id="greentea-step-4">
<figure>
<img alt="We start off the same as before, walking objects from the roots." src="/reposts/0283/greentea-062.png" width="1440" height="675" loading="lazy" decoding="async" />
<figcaption><div class="bilingual-unit"><div lang="en"> We start off the same as before, walking objects from the roots. </div><div lang="zh-CN">和之前一样，我们从根开始遍历对象。</div></div></figcaption>
</figure>
</li>
<li id="greentea-step-5">
<figure>
<img alt="Green Tea simulation, frame 63" src="/reposts/0283/greentea-063.png" width="1440" height="675" loading="lazy" decoding="async" />
<figcaption> </figcaption>
</figure>
</li>
<li id="greentea-step-6">
<figure>
<img alt="But this time, instead of putting an object on the work list, we put a whole page–in this case page A–on the work list, indicated by shading the whole page blue." src="/reposts/0283/greentea-064.png" width="1440" height="675" loading="lazy" decoding="async" />
<figcaption><div class="bilingual-unit"><div lang="en"> But this time, instead of putting an object on the work list, we put a whole page–in this case page A–on the work list, indicated by shading the whole page blue. </div><div lang="zh-CN">但这一次，我们不把对象放入工作列表，而是把整个页面——这里是页面 A——放入工作列表，并用整页蓝色阴影表示。</div></div></figcaption>
</figure>
</li>
<li id="greentea-step-7">
<figure>
<img alt="The object we found is also blue to indicate that when we do take this page off of the work list, we will need to look at that object. Note that the object's blue hue directly reflects the metadata in page A. Its corresponding seen bit is set, but its scanned bit is not." src="/reposts/0283/greentea-066.png" width="1440" height="675" loading="lazy" decoding="async" />
<figcaption><div class="bilingual-unit"><div lang="en"> The object we found is also blue to indicate that when we do take this page off of the work list, we will need to look at that object. Note that the object's blue hue directly reflects the metadata in page A. Its corresponding seen bit is set, but its scanned bit is not. </div><div lang="zh-CN">我们找到的对象也显示为蓝色，表示从工作列表中取出该页面时，需要检查这个对象。注意，对象的蓝色深浅直接反映了页面 A 中的元数据。它对应的 seen 位已置位，但 scanned 位尚未置位。</div></div></figcaption>
</figure>
</li>
<li id="greentea-step-8">
<figure>
<img alt="We follow the next root, find another object, and again put the whole page–page C–on the work list and set the object's seen bit." src="/reposts/0283/greentea-069.png" width="1440" height="675" loading="lazy" decoding="async" />
<figcaption><div class="bilingual-unit"><div lang="en"> We follow the next root, find another object, and again put the whole page–page C–on the work list and set the object's seen bit. </div><div lang="zh-CN">我们沿着下一个根继续，找到另一个对象，再次把整个页面——页面 C——放入工作列表，并置位该对象的 seen 位。</div></div></figcaption>
</figure>
</li>
<li id="greentea-step-9">
<figure>
<img alt="We're done following roots, so we turn to the work list and take page A off the work list." src="/reposts/0283/greentea-071.png" width="1440" height="675" loading="lazy" decoding="async" />
<figcaption><div class="bilingual-unit"><div lang="en"> We're done following roots, so we turn to the work list and take page A off the work list. </div><div lang="zh-CN">根已经遍历完毕，于是我们转向工作列表，从中取出页面 A。</div></div></figcaption>
</figure>
</li>
<li id="greentea-step-10">
<figure>
<img alt="Using the seen and scanned bits, we can tell there's one object to scan on page A." src="/reposts/0283/greentea-072.png" width="1440" height="675" loading="lazy" decoding="async" />
<figcaption><div class="bilingual-unit"><div lang="en"> Using the seen and scanned bits, we can tell there's one object to scan on page A. </div><div lang="zh-CN">根据 seen 位和 scanned 位，我们可以判断页面 A 上有一个对象需要扫描。</div></div></figcaption>
</figure>
</li>
<li id="greentea-step-11">
<figure>
<img alt="We scan that object, following its pointers. And as a result, we add page B to the work list, since the first object in page A points to an object in page B." src="/reposts/0283/greentea-074.png" width="1440" height="675" loading="lazy" decoding="async" />
<figcaption><div class="bilingual-unit"><div lang="en"> We scan that object, following its pointers. And as a result, we add page B to the work list, since the first object in page A points to an object in page B. </div><div lang="zh-CN">我们扫描该对象，沿着它的指针继续遍历。因此，我们把页面 B 加入工作列表，因为页面 A 中的第一个对象指向页面 B 中的一个对象。</div></div></figcaption>
</figure>
</li>
<li id="greentea-step-12">
<figure>
<img alt="We're done with page A. Next we take page C off the work list." src="/reposts/0283/greentea-075.png" width="1440" height="675" loading="lazy" decoding="async" />
<figcaption><div class="bilingual-unit"><div lang="en"> We're done with page A. Next we take page C off the work list. </div><div lang="zh-CN">页面 A 已处理完毕。接下来，我们从工作列表中取出页面 C。</div></div></figcaption>
</figure>
</li>
<li id="greentea-step-13">
<figure>
<img alt="Similar to page A, there's a single object on page C to scan." src="/reposts/0283/greentea-076.png" width="1440" height="675" loading="lazy" decoding="async" />
<figcaption><div class="bilingual-unit"><div lang="en"> Similar to page A, there's a single object on page C to scan. </div><div lang="zh-CN">与页面 A 类似，页面 C 上只有一个对象需要扫描。</div></div></figcaption>
</figure>
</li>
<li id="greentea-step-14">
<figure>
<img alt="We found a pointer to another object in page B. Page B is already on the work list, so we don't need to add anything to the work list. We simply have to set the seen bit for the target object." src="/reposts/0283/greentea-078.png" width="1440" height="675" loading="lazy" decoding="async" />
<figcaption><div class="bilingual-unit"><div lang="en"> We found a pointer to another object in page B. Page B is already on the work list, so we don't need to add anything to the work list. We simply have to set the seen bit for the target object. </div><div lang="zh-CN">我们发现了一个指向页面 B 中另一个对象的指针。页面 B 已经在工作列表中，因此无需再向工作列表添加内容。我们只需置位目标对象的 seen 位。</div></div></figcaption>
</figure>
</li>
<li id="greentea-step-15">
<figure>
<img alt="Now it's page B's turn. We've accumulated two objects to scan on page B, and we can process both of these objects in a row, in memory order!" src="/reposts/0283/greentea-079.png" width="1440" height="675" loading="lazy" decoding="async" />
<figcaption><div class="bilingual-unit"><div lang="en"> Now it's page B's turn. We've accumulated two objects to scan on page B, and we can process both of these objects in a row, in memory order! </div><div lang="zh-CN">轮到页面 B 了。我们已经在页面 B 上累计了两个待扫描对象，可以按内存顺序连续处理这两个对象！</div></div></figcaption>
</figure>
</li>
<li id="greentea-step-16">
<figure>
<img alt="We walk the pointers of the first object…" src="/reposts/0283/greentea-081.png" width="1440" height="675" loading="lazy" decoding="async" />
<figcaption><div class="bilingual-unit"><div lang="en"> We walk the pointers of the first object… </div><div lang="zh-CN">我们遍历第一个对象的指针……</div></div></figcaption>
</figure>
</li>
<li id="greentea-step-17">
<figure>
<img alt="Green Tea simulation, frame 82" src="/reposts/0283/greentea-082.png" width="1440" height="675" loading="lazy" decoding="async" />
<figcaption> </figcaption>
</figure>
</li>
<li id="greentea-step-18">
<figure>
<img alt="Green Tea simulation, frame 83" src="/reposts/0283/greentea-083.png" width="1440" height="675" loading="lazy" decoding="async" />
<figcaption> </figcaption>
</figure>
</li>
<li id="greentea-step-19">
<figure>
<img alt="We find a pointer to an object in page A. Page A was previously on the work list, but isn't at this point, so we put it back on the work list. Unlike the original mark-sweep algorithm, where any given object is only added to the work list at most once per whole mark phase, in Green Tea, a given page can reappear on the work list several times during a mark phase." src="/reposts/0283/greentea-084.png" width="1440" height="675" loading="lazy" decoding="async" />
<figcaption><div class="bilingual-unit"><div lang="en"> We find a pointer to an object in page A. Page A was previously on the work list, but isn't at this point, so we put it back on the work list. Unlike the original mark-sweep algorithm, where any given object is only added to the work list at most once per whole mark phase, in Green Tea, a given page can reappear on the work list several times during a mark phase. </div><div lang="zh-CN">我们发现一个指向页面 A 中对象的指针。页面 A 之前在工作列表中，但此时已不在，因此我们把它重新放回工作列表。与原始的标记清扫算法不同，在该算法中，每个对象在整个标记阶段最多只会加入工作列表一次；而在 Green Tea 中，同一个页面在一个标记阶段内可以多次重新出现在工作列表中。</div></div></figcaption>
</figure>
</li>
<li id="greentea-step-20">
<figure>
<img alt="Green Tea simulation, frame 85" src="/reposts/0283/greentea-085.png" width="1440" height="675" loading="lazy" decoding="async" />
<figcaption> </figcaption>
</figure>
</li>
<li id="greentea-step-21">
<figure>
<img alt="We scan the second seen object in the page immediately after the first." src="/reposts/0283/greentea-086.png" width="1440" height="675" loading="lazy" decoding="async" />
<figcaption><div class="bilingual-unit"><div lang="en"> We scan the second seen object in the page immediately after the first. </div><div lang="zh-CN">紧接着第一个对象，我们扫描页面中第二个已见对象。</div></div></figcaption>
</figure>
</li>
<li id="greentea-step-22">
<figure>
<img alt="Green Tea simulation, frame 87" src="/reposts/0283/greentea-087.png" width="1440" height="675" loading="lazy" decoding="async" />
<figcaption> </figcaption>
</figure>
</li>
<li id="greentea-step-23">
<figure>
<img alt="Green Tea simulation, frame 88" src="/reposts/0283/greentea-088.png" width="1440" height="675" loading="lazy" decoding="async" />
<figcaption> </figcaption>
</figure>
</li>
<li id="greentea-step-24">
<figure>
<img alt="We find a few more objects in page A…" src="/reposts/0283/greentea-089.png" width="1440" height="675" loading="lazy" decoding="async" />
<figcaption><div class="bilingual-unit"><div lang="en"> We find a few more objects in page A… </div><div lang="zh-CN">我们又在页面 A 中发现了几个对象……</div></div></figcaption>
</figure>
</li>
<li id="greentea-step-25">
<figure>
<img alt="Green Tea simulation, frame 90" src="/reposts/0283/greentea-090.png" width="1440" height="675" loading="lazy" decoding="async" />
<figcaption> </figcaption>
</figure>
</li>
<li id="greentea-step-26">
<figure>
<img alt="Green Tea simulation, frame 91" src="/reposts/0283/greentea-091.png" width="1440" height="675" loading="lazy" decoding="async" />
<figcaption> </figcaption>
</figure>
</li>
<li id="greentea-step-27">
<figure>
<img alt="Green Tea simulation, frame 92" src="/reposts/0283/greentea-092.png" width="1440" height="675" loading="lazy" decoding="async" />
<figcaption> </figcaption>
</figure>
</li>
<li id="greentea-step-28">
<figure>
<img alt="We're done scanning page B, so we pull page A off the work list." src="/reposts/0283/greentea-093.png" width="1440" height="675" loading="lazy" decoding="async" />
<figcaption><div class="bilingual-unit"><div lang="en"> We're done scanning page B, so we pull page A off the work list. </div><div lang="zh-CN">页面 B 已扫描完毕，于是我们从工作列表中取出页面 A。</div></div></figcaption>
</figure>
</li>
<li id="greentea-step-29">
<figure>
<img alt='This time we only need to scan three objects, not four, since we already scanned the first object. We know which objects to scan by looking at the difference between the "seen" and "scanned" bits.' src="/reposts/0283/greentea-094.png" width="1440" height="675" loading="lazy" decoding="async" />
<figcaption><div class="bilingual-unit"><div lang="en"> This time we only need to scan three objects, not four, since we already scanned the first object. We know which objects to scan by looking at the difference between the "seen" and "scanned" bits. </div><div lang="zh-CN">这次只需扫描三个对象，而不是四个，因为第一个对象已经扫描过了。通过查看“seen”位与“scanned”位之间的差异，我们可以知道要扫描哪些对象。</div></div></figcaption>
</figure>
</li>
<li id="greentea-step-30">
<figure>
<img alt="We'll scan these objects in sequence." src="/reposts/0283/greentea-095.png" width="1440" height="675" loading="lazy" decoding="async" />
<figcaption><div class="bilingual-unit"><div lang="en"> We'll scan these objects in sequence. </div><div lang="zh-CN">我们将依次扫描这些对象。</div></div></figcaption>
</figure>
</li>
<li id="greentea-step-31">
<figure>
<img alt="Green Tea simulation, frame 96" src="/reposts/0283/greentea-096.png" width="1440" height="675" loading="lazy" decoding="async" />
<figcaption> </figcaption>
</figure>
</li>
<li id="greentea-step-32">
<figure>
<img alt="Green Tea simulation, frame 97" src="/reposts/0283/greentea-097.png" width="1440" height="675" loading="lazy" decoding="async" />
<figcaption> </figcaption>
</figure>
</li>
<li id="greentea-step-33">
<figure>
<img alt="Green Tea simulation, frame 98" src="/reposts/0283/greentea-098.png" width="1440" height="675" loading="lazy" decoding="async" />
<figcaption> </figcaption>
</figure>
</li>
<li id="greentea-step-34">
<figure>
<img alt="Green Tea simulation, frame 99" src="/reposts/0283/greentea-099.png" width="1440" height="675" loading="lazy" decoding="async" />
<figcaption> </figcaption>
</figure>
</li>
<li id="greentea-step-35">
<figure>
<img alt="Green Tea simulation, frame 100" src="/reposts/0283/greentea-100.png" width="1440" height="675" loading="lazy" decoding="async" />
<figcaption> </figcaption>
</figure>
</li>
<li id="greentea-step-36">
<figure>
<img alt="We're done! There are no more pages on the work list and there's nothing we're actively looking at. Notice that the metadata now all lines up nicely, since all reachable objects were both seen and scanned." src="/reposts/0283/greentea-101.png" width="1440" height="675" loading="lazy" decoding="async" />
<figcaption><div class="bilingual-unit"><div lang="en"> We're done! There are no more pages on the work list and there's nothing we're actively looking at. Notice that the metadata now all lines up nicely, since all reachable objects were both seen and scanned. </div><div lang="zh-CN">完成了！工作列表中没有更多页面，也没有正在检查的内容。注意，现在所有元数据都整齐地对应起来了，因为所有可达对象都既已见又已扫描。</div></div></figcaption>
</figure>
</li>
<li id="greentea-step-37">
<figure>
<img alt="You may have also noticed during our traversal that the work list order is a little different from the graph flood. Where the graph flood had a last-in-first-out, or stack-like, order, here we're using a first-in-first-out, or queue-like, order for the pages on our work list." src="/reposts/0283/greentea-101.png" width="1440" height="675" loading="lazy" decoding="async" />
<figcaption><div class="bilingual-unit"><div lang="en"> You may have also noticed during our traversal that the work list order is a little different from the graph flood. Where the graph flood had a last-in-first-out, or stack-like, order, here we're using a first-in-first-out, or queue-like, order for the pages on our work list. </div><div lang="zh-CN">在遍历过程中，你可能还注意到，工作列表的顺序与逐对象的图遍历式洪泛稍有不同。逐对象的图遍历式洪泛采用后进先出（即类似栈）的顺序；这里则对工作列表中的页面采用先进先出（即类似队列）的顺序。</div></div></figcaption>
</figure>
</li>
<li id="greentea-step-38">
<figure>
<img alt="This is intentional. We let seen objects accumulate on each page while the page sits on the queue, so we can process as many as we can at once. That's how we were able to hit so many objects on page A at once. Sometimes laziness is a virtue." src="/reposts/0283/greentea-101.png" width="1440" height="675" loading="lazy" decoding="async" />
<figcaption><div class="bilingual-unit"><div lang="en"> This is intentional. We let seen objects accumulate on each page while the page sits on the queue, so we can process as many as we can at once. That's how we were able to hit so many objects on page A at once. Sometimes laziness is a virtue. </div><div lang="zh-CN">这是有意为之。页面留在队列中时，我们让已见对象在页面上累积起来，以便一次尽可能多地处理它们。这就是我们能够一次处理页面 A 上这么多对象的原因。有时，惰性也是一种美德。</div></div></figcaption>
</figure>
</li>
<li id="greentea-step-39">
<figure>
<img alt="And finally we can sweep away the unvisited objects, as before." src="/reposts/0283/greentea-102.png" width="1440" height="675" loading="lazy" decoding="async" />
<figcaption><div class="bilingual-unit"><div lang="en"> And finally we can sweep away the unvisited objects, as before. </div><div lang="zh-CN">最后，和之前一样，我们可以清扫掉未访问的对象。</div></div></figcaption>
</figure>
</li>
</ol>

### Getting on the highway｜驶上高速公路

<div class="bilingual-unit">

<div lang="en">

Let’s come back around to our driving analogy. Are we finally getting on the highway?

</div>

<div lang="zh-CN">

让我们回到开车的比喻。我们终于驶上高速公路了吗？

</div>

</div>

<div class="bilingual-unit">

<div lang="en">

Let’s recall our graph flood picture before.

</div>

<div lang="zh-CN">

回想一下之前的逐对象的图遍历式洪泛示意图。

</div>

</div>

<figure class="captioned"> <img alt="The path the original graph flood took through the heap required 7 separate scans." src="/reposts/0283/graphflood-path2.png"/> <figcaption><div class="bilingual-unit"><div lang="en"> The path the original graph flood took through the heap required 7 separate scans. </div><div lang="zh-CN">原始逐对象的图遍历式洪泛在堆中经过的路径需要进行 7 次单独扫描。</div></div></figcaption> </figure>

<div class="bilingual-unit">

<div lang="en">

We jumped around a whole lot, doing little bits of work in different places. The path taken by Green Tea looks very different.

</div>

<div lang="zh-CN">

我们在各处来回跳转，只在不同位置做少量工作。Green Tea 所走的路径则截然不同。

</div>

</div>

<figure class="captioned"> <img alt="The path taken by Green Tea requires only 4 scans." src="/reposts/0283/greentea-path.png"/> <figcaption><div class="bilingual-unit"><div lang="en"> The path taken by Green Tea requires only 4 scans. </div><div lang="zh-CN">Green Tea 所走的路径只需要 4 次扫描。</div></div></figcaption> </figure>

<div class="bilingual-unit">

<div lang="en">

Green Tea, in contrast, makes fewer, longer left-to-right passes over pages A and B. The longer these arrows, the better, and with bigger heaps, this effect can be much stronger. <em>That’s</em> the magic of Green Tea.

</div>

<div lang="zh-CN">

相比之下，Green Tea 对页面 A 和 B 进行的从左到右遍历次数更少，但每次遍历更长。这些箭头越长越好；堆越大，这种效果可能越明显。<strong>这就是</strong> Green Tea 的妙处。

</div>

</div>

<div class="bilingual-unit">

<div lang="en">

It’s also our opportunity to ride the highway.

</div>

<div lang="zh-CN">

这也让我们有机会驶上高速公路。

</div>

</div>

<div class="bilingual-unit">

<div lang="en">

This all adds up to a better fit with the microarchitecture. We can now scan objects closer together with much higher probability, so there’s a better chance we can make use of our caches and avoid main memory. Likewise, per-page metadata is more likely to be in cache. Tracking pages instead of objects means work lists are smaller, and less pressure on work lists means less contention and fewer CPU stalls.

</div>

<div lang="zh-CN">

这一切都让它更适合微架构。现在我们可以以高得多的概率扫描彼此相近的对象，因此更有机会利用缓存并避免访问主存。同样，每页元数据也更有可能驻留在缓存中。跟踪页面而不是对象意味着工作列表更小；工作列表压力降低，则意味着争用更少、CPU 停顿更少。

</div>

</div>

<div class="bilingual-unit">

<div lang="en">

And speaking of the highway, we can take our metaphorical engine into gears we’ve never been able to before, since now we can use vector hardware!

</div>

<div lang="zh-CN">

说到高速公路，现在我们可以让这个比喻中的引擎挂上过去从未能使用的挡位，因为如今我们可以使用向量硬件了！

</div>

</div>

### Vector acceleration｜向量加速

<div class="bilingual-unit">

<div lang="en">

If you’re only vaguely familiar with vector hardware, you might be confused as to how we can use it here. But besides the usual arithmetic and trigonometric operations, recent vector hardware supports two things that are valuable for Green Tea: very wide registers, and sophisticated bit-wise operations.

</div>

<div lang="zh-CN">

如果你对向量硬件只是略有了解，可能会疑惑我们如何在这里使用它。不过，除了常见的算术和三角函数运算之外，近期的向量硬件还支持两项对 Green Tea 很有价值的能力：超宽寄存器和复杂的位运算。

</div>

</div>

<div class="bilingual-unit">

<div lang="en">

Most modern x86 CPUs support AVX-512, which has 512-bit wide vector registers. This is wide enough to hold all of the metadata for an entire page in just two registers, right on the CPU, enabling Green Tea to work on an entire page in just a few straight-line instructions. Vector hardware has long supported basic bit-wise operations on whole vector registers, but starting with AMD Zen 4 and Intel Ice Lake, it also supports a new bit vector “Swiss army knife” instruction that enables a key step of the Green Tea scanning process to be done in just a few CPU cycles. Together, these allow us to turbo-charge the Green Tea scan loop.

</div>

<div lang="zh-CN">

大多数现代 x86 CPU 都支持 AVX-512，它具有 512 位宽的向量寄存器。这足以让我们仅用两个寄存器就在 CPU 上容纳一整页的所有元数据，使 Green Tea 能够通过几条直线执行的指令处理整页。向量硬件长期以来都支持对整个向量寄存器执行基本的按位运算；而从 AMD Zen 4 和 Intel Ice Lake 开始，它还支持一种新的位向量“瑞士军刀”指令，可让 Green Tea 扫描过程中的一个关键步骤在短短几个 CPU 周期内完成。这些能力结合起来，让我们能够大幅加速 Green Tea 的扫描循环。

</div>

</div>

<div class="bilingual-unit">

<div lang="en">

This wasn’t even an option for the graph flood, where we’d be jumping between scanning objects that are all sorts of different sizes. Sometimes you needed two bits of metadata and sometimes you needed ten thousand. There simply wasn’t enough predictability or regularity to use vector hardware.

</div>

<div lang="zh-CN">

逐对象的图遍历时甚至无法采用这种方案，因为我们会在扫描各种大小的对象之间跳转。有时需要两个元数据位，有时则需要一万个。可预测性和规律性实在不足，无法使用向量硬件。

</div>

</div>

<div class="bilingual-unit">

<div lang="en">

If you want to nerd out on some of the details, read along! Otherwise, feel free to skip ahead to the [evaluation](<#evaluation>).

</div>

<div lang="zh-CN">

如果你想深入了解一些细节，请继续读下去！否则，可以直接跳到[评估](<#evaluation>)。

</div>

</div>

#### AVX-512 scanning kernel｜AVX-512 扫描内核

<div class="bilingual-unit">

<div lang="en">

To get a sense of what AVX-512 GC scanning looks like, take a look at the diagram below.

</div>

<div lang="zh-CN">

要了解 AVX-512 GC 扫描是什么样的，请看下面的示意图。

</div>

</div>

<figure class="captioned"> <img alt="The AVX-512 vector kernel for scanning." src="/reposts/0283/avx512.svg"/> <figcaption><div class="bilingual-unit"><div lang="en"> The AVX-512 vector kernel for scanning. </div><div lang="zh-CN">用于扫描的 AVX-512 向量内核。</div></div></figcaption> </figure>

<div class="bilingual-unit">

<div lang="en">

There’s a lot going on here and we could probably fill an entire blog post just on how this works. For now, let’s just break it down at a high level:

</div>

<div lang="zh-CN">

这里涉及的内容很多，单是解释其工作原理大概就足以写一整篇博客文章。目前，我们先从高层次梳理一下：

</div>

</div>

<ol> <li> <div><div class="bilingual-unit"><div lang="en">First we fetch the “seen” and “scanned” bits for a page. Recall, these are one bit per object in the page, and all objects in a page have the same size.</div><div lang="zh-CN">首先，我们获取一页的“seen”和“scanned”位。回想一下，每个对象对应一位，而且一页中的所有对象大小都相同。</div></div></div> </li> <li> <div><div class="bilingual-unit"><div lang="en">Next, we compare the two bit sets. Their union becomes the new “scanned” bits, while their difference is the “active objects” bitmap, which tells us which objects we need to scan in this pass over the page (versus previous passes).</div><div lang="zh-CN">接下来，我们比较这两个位集合。它们的并集成为新的“scanned”位，而它们的差集则是“活跃对象”位图，用来指出在这次遍历该页时需要扫描哪些对象（相对于之前遍历时扫描过的对象）。</div></div></div> </li> <li> <div><div class="bilingual-unit"><div lang="en">We take the difference of the bitmaps and “expand” it, so that instead of one bit per object, we have one bit per word (8 bytes) of the page. We call this the “active words” bitmap. For example, if the page stores 6-word (48-byte) objects, each bit in the active objects bitmap will be copied to 6 bits in the active words bitmap. Like so:</div><div lang="zh-CN">我们取这些位图的差集并将其“扩展”，使其从每个对象一位变为该页每个字（8 字节）一位。我们称之为“活跃字”位图。例如，如果该页存储的是 6 字（48 字节）的对象，那么活跃对象位图中的每一位都会复制到活跃字位图中的 6 位上。如下所示：</div></div></div> </li> </ol>

<figure class="captioned"> <div class="row"><pre><code>0 0 1 1 ...</code></pre> → <pre><code>000000 000000 111111 111111 ...</code></pre></div> </figure>

<ol start="4"> <li> <div><div class="bilingual-unit"><div lang="en">Next we fetch the pointer/scalar bitmap for the page. Here, too, each bit corresponds to a word (8 bytes) of the page, and it tells us whether that word stores a pointer. This data is managed by the memory allocator.</div><div lang="zh-CN">接下来，我们获取该页的指针/标量位图。这里，每一位也对应该页中的一个字（8 字节），并指明该字是否存储了指针。这些数据由内存分配器管理。</div></div></div> </li> <li> <div><div class="bilingual-unit"><div lang="en">Now, we take the intersection of the pointer/scalar bitmap and the active words bitmap. The result is the “active pointer bitmap”: a bitmap that tells us the location of every pointer in the entire page contained in any live object we haven’t scanned yet.</div><div lang="zh-CN">现在，我们对指针/标量位图与活跃字位图取交集。结果就是“活跃指针位图”：它指出整页中每个尚未扫描的存活对象所包含的指针的位置。</div></div></div> </li> <li> <div><div class="bilingual-unit"><div lang="en">Finally, we can iterate over the memory of the page and collect all the pointers. Logically, we iterate over each set bit in the active pointer bitmap, load the pointer value at that word, and write it back to a buffer that will later be used to mark objects seen and add pages to the work list. Using vector instructions, we’re able to do this 64 bytes at a time, in just a couple instructions.</div><div lang="zh-CN">最后，我们可以遍历该页的内存并收集所有指针。从逻辑上说，我们遍历活跃指针位图中每个置位，加载该字中的指针值，并将其写入一个缓冲区；稍后会用这个缓冲区标记对象为 seen，并将页面加入工作列表。借助向量指令，我们可以一次处理 64 字节，只需几条指令。</div></div></div> </li> </ol>

<div class="bilingual-unit">

<div lang="en">

Part of what makes this fast is the `VGF2P8AFFINEQB` instruction, part of the “Galois Field New Instructions” x86 extension, and the bit manipulation Swiss army knife we referred to above. It’s the real star of the show, since it lets us do step (3) in the scanning kernel very, very efficiently. It performs a bit-wise [affine transformations](<https://en.wikipedia.org/wiki/Affine_transformation>), treating each byte in a vector as itself a mathematical vector of 8 bits and multiplying it by an 8x8 bit matrix. This is all done over the [Galois field](<https://en.wikipedia.org/wiki/Finite_field>) `GF(2)`, which just means multiplication is AND and addition is XOR. The upshot of this is that we can define a few 8x8 bit matrices for each object size that perform exactly the 1:n bit expansion we need.

</div>

<div lang="zh-CN">

这项操作之所以快，部分归功于 `VGF2P8AFFINEQB` 指令。它属于 x86“伽罗瓦域新指令”扩展，也就是前面提到的位操作瑞士军刀。它是真正的明星，因为它能极其高效地完成扫描内核中的步骤 (3)。它执行按位[仿射变换](<https://en.wikipedia.org/wiki/Affine_transformation>)：将向量中的每个字节视为一个由 8 位组成的数学向量，并与一个 8x8 位矩阵相乘。所有运算都在[伽罗瓦域](<https://en.wikipedia.org/wiki/Finite_field>) `GF(2)` 上进行，这意味着乘法就是 AND，加法就是 XOR。由此，我们可以针对每种对象大小定义若干个 8x8 位矩阵，恰好执行所需的 1:n 位扩展。

</div>

</div>

<div class="bilingual-unit">

<div lang="en">

For the full assembly code, see [this file](<https://cs.opensource.google/go/go/+/master:src/internal/runtime/gc/scan/scan_amd64.s;l=23;drc=041f564b3e6fa3f4af13a01b94db14c1ee8a42e0>). The “expanders” use different matrices and different permutations for each size class, so they’re in a [separate file](<https://cs.opensource.google/go/go/+/master:src/internal/runtime/gc/scan/expand_amd64.s;drc=041f564b3e6fa3f4af13a01b94db14c1ee8a42e0>) that’s written by a [code generator](<https://cs.opensource.google/go/go/+/master:src/internal/runtime/gc/scan/mkasm.go;drc=041f564b3e6fa3f4af13a01b94db14c1ee8a42e0>). Aside from the expansion functions, it’s really not a lot of code. Most of it is dramatically simplified by the fact that we can perform most of the above operations on data that sits purely in registers. And, hopefully soon this assembly code [will be replaced with Go code](<https://go.dev/issue/73787>)!

</div>

<div lang="zh-CN">

完整的汇编代码见[此文件](<https://cs.opensource.google/go/go/+/master:src/internal/runtime/gc/scan/scan_amd64.s;l=23;drc=041f564b3e6fa3f4af13a01b94db14c1ee8a42e0>)。“扩展器”针对每种大小类别使用不同的矩阵和不同的排列，因此它们位于由[代码生成器](<https://cs.opensource.google/go/go/+/master:src/internal/runtime/gc/scan/expand_amd64.s;drc=041f564b3e6fa3f4af13a01b94db14c1ee8a42e0>)编写的[单独文件](<https://cs.opensource.google/go/go/+/master:src/internal/runtime/gc/scan/mkasm.go;drc=041f564b3e6fa3f4af13a01b94db14c1ee8a42e0>)中。除了扩展函数之外，代码其实不多。得益于大多数上述操作都能完全在寄存器中的数据上执行，代码的大部分都大幅简化了。并且希望很快就能用 Go 代码[替换这段汇编代码](<https://go.dev/issue/73787>)！

</div>

</div>

<div class="bilingual-unit">

<div lang="en">

Credit to Austin Clements for devising this process. It’s incredibly cool, and incredibly fast!

</div>

<div lang="zh-CN">

感谢 Austin Clements 设计了这一流程。它既酷得惊人，也快得惊人！

</div>

</div>

### Evaluation｜评估

<div class="bilingual-unit">

<div lang="en">

So that’s it for how it works. How much does it actually help?

</div>

<div lang="zh-CN">

以上就是它的工作原理。那么，它实际上能带来多大帮助？

</div>

</div>

<div class="bilingual-unit">

<div lang="en">

It can be quite a lot. Even without the vector enhancements, we see reductions in garbage collection CPU costs between 10% and 40% in our benchmark suite. For example, if an application spends 10% of its time in the garbage collector, then that would translate to between a 1% and 4% overall CPU reduction, depending on the specifics of the workload. A 10% reduction in garbage collection CPU time is roughly the modal improvement. (See the [GitHub issue](<https://go.dev/issue/73581>) for some of these details.)

</div>

<div lang="zh-CN">

这可能会带来相当可观的收益。即使不启用向量增强，我们在基准测试套件中也观察到垃圾回收 CPU 开销降低了 10% 到 40%。例如，如果某个应用有 10% 的运行时间花在垃圾回收上，那么根据工作负载的具体情况，整体 CPU 开销可降低 1% 到 4%。垃圾回收 CPU 时间降低 10% 大致是最常见的改进幅度。（有关其中一些细节，请参阅 [GitHub issue](<https://go.dev/issue/73581>)。）

</div>

</div>

<div class="bilingual-unit">

<div lang="en">

We’ve rolled Green Tea out inside Google, and we see similar results at scale.

</div>

<div lang="zh-CN">

我们已在 Google 内部部署 Green Tea，并在大规模场景中观察到了类似结果。

</div>

</div>

<div class="bilingual-unit">

<div lang="en">

We’re still rolling out the vector enhancements, but benchmarks and early results suggest this will net an additional 10% GC CPU reduction.

</div>

<div lang="zh-CN">

我们仍在逐步推出向量增强，但基准测试和早期结果表明，这还将额外降低 10% 的 GC CPU 开销。

</div>

</div>

<div class="bilingual-unit">

<div lang="en">

While most workloads benefit to some degree, there are some that don’t.

</div>

<div lang="zh-CN">

大多数工作负载都能在一定程度上受益，但也有一些并非如此。

</div>

</div>

<div class="bilingual-unit">

<div lang="en">

Green Tea is based on the hypothesis that we can accumulate enough objects to scan on a single page in one pass to counteract the costs of the accumulation process. This is clearly the case if the heap has a very regular structure: objects of the same size at a similar depth in the object graph. But there are some workloads that often require us to scan only a single object per page at a time. This is potentially worse than the graph flood because we might be doing more work than before while trying to accumulate objects on pages and failing.

</div>

<div lang="zh-CN">

Green Tea 基于这样一个假设：我们可以在一次扫描中累积足够多的对象，使其位于同一页面上，从而抵消累积过程的开销。如果堆具有非常规整的结构，这显然可行：对象大小相同，并且在对象图中的深度相近。但有些工作负载经常要求我们每次每页只扫描一个对象。其表现可能比逐对象的图遍历洪泛更差，因为我们在尝试累积页面上的对象却未能成功时，可能会比以前做更多工作。

</div>

</div>

<div class="bilingual-unit">

<div lang="en">

The implementation of Green Tea has a special case for pages that have only a single object to scan. This helps reduce regressions, but doesn’t completely eliminate them.

</div>

<div lang="zh-CN">

Green Tea 的实现针对每页只有一个待扫描对象的情况做了特殊处理。这有助于减少性能回退，但无法将其完全消除。

</div>

</div>

<div class="bilingual-unit">

<div lang="en">

However, it takes a lot less per-page accumulation to outperform the graph flood than you might expect. One surprise result of this work was that scanning a mere 2% of a page at a time can yield improvements over the graph flood.

</div>

<div lang="zh-CN">

不过，要胜过逐对象的图遍历洪泛，每页所需的累积量比你预想的少得多。这项工作中一个令人意外的结果是，每次仅扫描页面的 2%，也能比逐对象的图遍历洪泛有所改进。

</div>

</div>

### Availability｜可用性

<div class="bilingual-unit">

<div lang="en">

Green Tea is already available as an experiment in the recent Go 1.25 release and can be enabled by setting the environment variable `GOEXPERIMENT` to `greenteagc` at build time. This doesn’t include the aforementioned vector acceleration.

</div>

<div lang="zh-CN">

Green Tea 已作为实验功能在近期发布的 Go 1.25 中提供，可在构建时将环境变量 `GOEXPERIMENT` 设为 `greenteagc` 来启用。此版本不包含前面提到的向量加速。

</div>

</div>

<div class="bilingual-unit">

<div lang="en">

We expect to make it the default garbage collector in Go 1.26, but you’ll still be able to opt-out with `GOEXPERIMENT=nogreenteagc` at build time. Go 1.26 will also add vector acceleration on newer x86 hardware, and include a whole bunch of tweaks and improvements based on feedback we’ve collected so far.

</div>

<div lang="zh-CN">

我们预计它将在 Go 1.26 中成为默认垃圾回收器，但届时仍可在构建时通过 `GOEXPERIMENT=nogreenteagc` 选择退出。Go 1.26 还将在较新的 x86 硬件上加入向量加速，并纳入根据迄今收集到的反馈所做的一系列调整和改进。

</div>

</div>

<div class="bilingual-unit">

<div lang="en">

If you can, we encourage you to try at Go tip-of-tree! If you prefer to use Go 1.25, we’d still love your feedback. See [this GitHub comment](<https://go.dev/issue/73581#issuecomment-2847696497>) with some details on what diagnostics we’d be interested in seeing, if you can share, and the preferred channels for reporting feedback.

</div>

<div lang="zh-CN">

如果可以，我们鼓励你试用 Go 主干代码！如果你更愿意使用 Go 1.25，我们也很期待收到你的反馈。请参阅[这条 GitHub 评论](<https://go.dev/issue/73581#issuecomment-2847696497>)，其中介绍了我们希望看到的诊断信息（如果你能分享的话），以及反馈的首选渠道。

</div>

</div>

## The journey｜历程

<div class="bilingual-unit">

<div lang="en">

Before we wrap up this blog post, let’s take a moment to talk about the journey that got us here. The human element of the technology.

</div>

<div lang="zh-CN">

在结束这篇博客文章之前，让我们花点时间聊聊一路走到今天的历程，以及这项技术背后的人。

</div>

</div>

<div class="bilingual-unit">

<div lang="en">

The core of Green Tea may seem like a single, simple idea. Like the spark of inspiration that just one single person had.

</div>

<div lang="zh-CN">

Green Tea 的核心看起来或许只是一个简单的想法，仿佛是某一个人灵光一闪的结果。

</div>

</div>

<div class="bilingual-unit">

<div lang="en">

But that’s not true at all. Green Tea is the result of work and ideas from many people over several years. Several people on the Go team contributed to the ideas, including Michael Pratt, Cherry Mui, David Chase, and Keith Randall. Microarchitectural insights from Yves Vandriessche, who was at Intel at the time, also really helped direct the design exploration. There were a lot of ideas that didn’t work, and there were a lot of details that needed figuring out. Just to make this single, simple idea viable.

</div>

<div lang="zh-CN">

但事实绝非如此。Green Tea 是许多人历经数年投入工作、贡献想法的成果。Go 团队中的几位成员都参与了构思，包括 Michael Pratt、Cherry Mui、David Chase 和 Keith Randall。当时在 Intel 的 Yves Vandriessche 提供的微架构洞见，也极大地推动了设计探索的方向。有许多想法行不通，也有许多细节需要厘清，才能让这个看似简单的想法切实可行。

</div>

</div>

<figure class="captioned"> <img alt="A timeline depicting a subset of the ideas we tried in this vein before getting to where we are today." src="/reposts/0283/timeline.png"/> <figcaption><div class="bilingual-unit"><div lang="en"> A timeline depicting a subset of the ideas we tried in this vein before getting to where we are today. </div><div lang="zh-CN">这条时间线展示了我们在走到今天之前，沿着这一方向尝试过的部分想法。</div></div></figcaption> </figure>

<div class="bilingual-unit">

<div lang="en">

The seeds of this idea go all the way back to 2018. What’s funny is that everyone on the team thinks someone else thought of this initial idea.

</div>

<div lang="zh-CN">

这个想法的萌芽最早可以追溯到 2018 年。有趣的是，团队里的每个人都觉得这个最初的想法是别人提出的。

</div>

</div>

<div class="bilingual-unit">

<div lang="en">

Green Tea got its name in 2024 when Austin worked out a prototype of an earlier version while cafe crawling in Japan and drinking LOTS of matcha! This prototype showed that the core idea of Green Tea was viable. And from there we were off to the races.

</div>

<div lang="zh-CN">

Green Tea 这个名字是在 2024 年起的。当时 Austin 在日本辗转探访咖啡馆、畅饮抹茶，完善了早期版本的原型！这个原型证明了 Green Tea 的核心想法切实可行。从那以后，我们便全力以赴。

</div>

</div>

<div class="bilingual-unit">

<div lang="en">

Throughout 2025, as Michael implemented and productionized Green Tea, the ideas evolved and changed even further.

</div>

<div lang="zh-CN">

在 2025 年期间，随着 Michael 实现 Green Tea 并将其打磨到可用于生产的状态，这些想法又进一步演变和变化。

</div>

</div>

<div class="bilingual-unit">

<div lang="en">

This took so much collaborative exploration because Green Tea is not just an algorithm, but an entire design space. One that we don’t think any of us could’ve navigated alone. It’s not enough to just have the idea, but you need to figure out the details and prove it. And now that we’ve done it, we can finally iterate.

</div>

<div lang="zh-CN">

这项工作需要大量协作探索，因为 Green Tea 不只是一个算法，而是一个完整的设计空间。我们认为，任何一个人都无法独自摸索完这个空间。光有想法还不够，还必须厘清细节并证明它可行。如今我们已经做到了，终于可以开始迭代。

</div>

</div>

<div class="bilingual-unit">

<div lang="en">

The future of Green Tea is bright.

</div>

<div lang="zh-CN">

Green Tea 的未来一片光明。

</div>

</div>

<div class="bilingual-unit">

<div lang="en">

Once again, please try it out by setting `GOEXPERIMENT=greenteagc` and let us know how it goes! We’re really excited about this work and want to hear from you!

</div>

<div lang="zh-CN">

再次邀请你通过设置 `GOEXPERIMENT=greenteagc` 来试用它，并告诉我们效果如何！我们对这项工作非常兴奋，也期待听到你的反馈！

</div>

</div>
