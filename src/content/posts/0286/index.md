---
author: "Kyle Cascade"
pubDatetime: 2026-12-09T04:24:03+00:00
timezone: "UTC"
title: "Solving the 1 Billion Concurrent Connections (C1B) Problem On My Laptop｜在我的笔记本上解决 10 亿并发连接（C1B）问题"
contentType: "repost"
area: "operating-systems"
lang: "zh-CN"
draft: false
featured: false
tags: ["转载", "Linux", "TCP", "C1B"]
description: "用紧凑的 TCP 连接记录和气象警报推送实验，在 16 GB 笔记本上维持 10 亿条并发连接。"
bilingual: true
---

<aside class="source-note">

- Kyle Cascade · [Solving the 1 Billion Concurrent Connections (C1B) Problem On My Laptop](https://kyle.cascade.family/posts/solving-the-1-billion-concurrent-connections-c1b-problem-on-my-laptop/) · 2026-11-28

</aside>

## Intro｜引言

<div class="bilingual-unit">

<div lang="en">

The other day I was scraping the National Weather Service API so that I could have emergency weather alerts on the e-ink dashboard on my wall, you know, as you do.

</div>

<div lang="zh-CN">

前几天，我在抓取美国国家气象局（NWS）的 API，好把紧急天气警报显示在墙上的电子墨水屏仪表板上。你懂的，这事很平常。

</div>

</div>

<div class="bilingual-unit">

<div lang="en">

But I got to thinking, how much additional load am I adding to this free service?
Not a lot of course, but why do I have to poll anyway?

</div>

<div lang="zh-CN">

不过我转念一想，这会给这项免费服务增加多少负担？当然不会很多，可我为什么非得轮询呢？

</div>

</div>

<aside class="my-5 rounded border border-border bg-muted/20 px-4">

<div class="bilingual-unit bilingual-block-title">

<div lang="en">

**I Hate Polling**

</div>

<div lang="zh-CN">

**我讨厌轮询**

</div>

</div>

<div class="bilingual-unit">

<div lang="en">

I hate polling.
It is just so wasteful in the majority of cases.
I cringe when I think of the billions upon billions of things that are polling some system, only because there is no convenient way to get a push.

The only polling I can get behind is when NICs automatically transition from events to polling in high frames-per-second situations.
This is what Linux’s [NAPI](https://docs.kernel.org/networking/napi.html) does.
When the first interrupt under load masks further interrupts, the driver starts polling the receive ring in batches.
This *reduces* load, but only because in heavy traffic we know there will always be work to do.
Otherwise it falls back to interrupt mode.

Other than that case, most polling is just wasteful and sucks.

</div>

<div lang="zh-CN">

我讨厌轮询。大多数情况下，它实在太浪费了。一想到有几十亿又几十亿个东西在轮询某个系统，只因为没有方便的推送方式，我就浑身不自在。

我唯一能接受的轮询，是网卡在帧率很高时自动从事件模式切换到轮询模式。Linux 的 [NAPI](https://docs.kernel.org/networking/napi.html) 就是这么做的。高负载下，第一个中断会屏蔽后续中断，驱动开始批量轮询接收环。这能**降低**负载，但前提是流量够大，肯定一直有活可干。否则就切回中断模式。

除此之外，大多数轮询既浪费又糟糕。

</div>

</div>

</aside>

<aside class="my-5 rounded border border-border bg-muted/20 px-4">

<div class="bilingual-unit bilingual-block-title">

<div lang="en">

**How To Turn Any HTTP Poller Into A Push**

</div>

<div lang="zh-CN">

**怎样把任意 HTTP 轮询变成推送**

</div>

</div>

<div class="bilingual-unit">

<div lang="en">

I really like my friend Joey’s solution to “getting rid of all the pollers”: [`vwatch`](https://github.com/jolynch/vwatch).
`vwatch` can sit in front of any versioned artifact (anything with an ETag, hash, or version: a Docker registry, S3, a versioned API) and centralize the notifications (or polling) in one place, so all the clients can do a normal blocking HTTP connection instead of polling.

It takes the load off your main app by allowing you to infinitely scale the number of watchers.

</div>

<div lang="zh-CN">

我很喜欢朋友 Joey 用来“干掉所有轮询器”的办法：[`vwatch`](https://github.com/jolynch/vwatch)。`vwatch` 可以放在任何有版本的资源前面，只要它有 ETag、哈希或版本号，例如 Docker 镜像仓库、S3 或带版本的 API。它把通知或轮询集中到一处，客户端只需建立普通的阻塞式 HTTP 连接，就不用自己轮询了。

这样就能给主应用减负，监听客户端的数量可以不断扩展。

</div>

</div>

</aside>

<div class="bilingual-unit">

<div lang="en">

Why can’t every National Weather Service API customer just keep an open connection and get a push/interrupt when there is bad weather?

</div>

<div lang="zh-CN">

遇到恶劣天气的时候，为什么不能让每个 NWS API 客户端都保持一个打开的连接，等着接收推送或中断呢？

</div>

</div>

<div class="bilingual-unit">

<div lang="en">

Of course this is a hard problem.
Keeping connections open is expensive.
State is bad, blah blah blah.

</div>

<div lang="zh-CN">

当然，这是个难题。维持连接很贵。持有状态不好，诸如此类。

</div>

</div>

<div class="bilingual-unit">

<div lang="en">

But actually, how hard would it be to hold, say, 1 BILLION connections open in 2026?

</div>

<div lang="zh-CN">

不过在 2026 年，假设要一直维持 **10 亿条**打开的连接，到底有多难？

</div>

</div>

## Background: The C10k, C1M, and C10M Problems｜背景：C10k、C1M 和 C10M 问题

### C10k｜C10k

<div class="bilingual-unit">

<div lang="en">

In 1999, Dan Kegel wrote [The C10k problem](http://www.kegel.com/c10k.html), asking how a web server could handle ten thousand clients at once.
This was very hard at the time because of the traditional design of having one thread/process per connection.
The answer turned out to be non-blocking sockets and event notification APIs like epoll on Linux and kqueue on BSD.
These days [Wikipedia](https://en.wikipedia.org/wiki/C10k_problem) describes it as “long solved”.

</div>

<div lang="zh-CN">

1999 年，Dan Kegel 写了[《C10k 问题》](http://www.kegel.com/c10k.html)，问一台 Web 服务器怎样同时处理一万个客户端。当时这很难，因为传统设计是每条连接使用一个线程或进程。最后的答案是非阻塞套接字加事件通知 API，例如 Linux 的 epoll 和 BSD 的 kqueue。如今，[维基百科](https://en.wikipedia.org/wiki/C10k_problem)称它“早已解决”。

</div>

</div>

### C1M｜C1M

<div class="bilingual-unit">

<div lang="en">

The next milestone was a million connections on one server (C1M).
In 2012, WhatsApp wrote that they could [push a single box to over 2 million TCP connections](https://blog.whatsapp.com/1-million-is-so-2011), using Erlang on FreeBSD.
In 2015, the Phoenix team got [2 million websocket connections](https://phoenixframework.org/blog/the-road-to-2-million-websocket-connections) on one server.
By now C1M is common enough that projects ship configs for it, like [Pushpin’s](https://github.com/fanout/pushpin-c1m).

</div>

<div lang="zh-CN">

下一个里程碑是单台服务器承载 100 万条连接（C1M）。2012 年，WhatsApp 写道，他们在 FreeBSD 上用 Erlang，把[单机 TCP 连接数推到了 200 万以上](https://blog.whatsapp.com/1-million-is-so-2011)。2015 年，Phoenix 团队在一台服务器上做到了 [200 万条 WebSocket 连接](https://phoenixframework.org/blog/the-road-to-2-million-websocket-connections)。如今 C1M 已经很常见，一些项目甚至附带现成配置，例如 [Pushpin 的配置](https://github.com/fanout/pushpin-c1m)。

</div>

</div>

### C10M｜C10M

<div class="bilingual-unit">

<div lang="en">

After that came C10M.
In 2013, Robert Graham argued that [the kernel is the problem, not the solution](https://highscalability.com/the-secret-to-10-million-concurrent-connections-the-kernel-i/), and that getting to 10 million means moving the network stack out of the kernel.
MigratoryData [reported 10 million concurrent connections](https://migratorydata.com/blog/migratorydata-solved-the-c10m-problem/) on a single commodity server, with the Linux kernel using about 32 GB of memory just to hold the sockets open.

</div>

<div lang="zh-CN">

再后来就是 C10M。2013 年，Robert Graham 认为[内核是问题所在，不是解决方案](https://highscalability.com/the-secret-to-10-million-concurrent-connections-the-kernel-i/)，要达到 1,000 万就得把网络协议栈移出内核。MigratoryData [报告了单台普通服务器上的 1,000 万条并发连接](https://migratorydata.com/blog/migratorydata-solved-the-c10m-problem/)，Linux 内核光是维持这些套接字就用了约 32 GB 内存。

</div>

</div>

<div class="bilingual-unit">

<div lang="en">

I couldn’t find anyone who has tried a billion.

</div>

<div lang="zh-CN">

我没找到有人试过 10 亿条。

</div>

</div>

<div class="bilingual-unit">

<div lang="en">

So here I am solving C1B on the cheap with my laptop?

</div>

<div lang="zh-CN">

所以我就要用自己的笔记本，低成本解决 C1B？

</div>

</div>

## Constraints｜约束

<div class="bilingual-unit">

<div lang="en">

Every good problem space has constraints.
Here are mine:

</div>

<div lang="zh-CN">

任何值得解决的问题都有约束。我的约束如下：

</div>

</div>

<div class="bilingual-unit">

<div lang="en">

- Must literally run on my laptop
- 16 GB of RAM
- 1 GbE NIC
- Real, open TCP/IP connections
- Real HTTP server that can push<sup id="fnref:1"><a href="#fn:1">1</a></sup>
- Pretend I don’t have Comcast
- Must scale to 1 billion connections
- IPv4 only<sup id="fnref:2"><a href="#fn:2">2</a></sup>

</div>

<div lang="zh-CN">

- 必须真的跑在我的笔记本上。
- 16 GB 内存。
- 一块千兆以太网网卡。
- 真实且保持打开的 TCP/IP 连接。
- 能推送的真实 HTTP 服务器<sup><a href="#fn:1">1</a></sup>。
- 假设我的运营商不是 Comcast。
- 必须能扩展到 10 亿条连接。
- 只用 IPv4<sup><a href="#fn:2">2</a></sup>。

</div>

</div>

## Memory Math｜内存账

<div class="bilingual-unit">

<div lang="en">

To get to 1 billion TCP connections on a single laptop, you’re going to have to bypass the kernel (“obviously”).

</div>

<div lang="zh-CN">

要在一台笔记本上撑到 10 亿条 TCP 连接，你得绕过内核（“显然”）。

</div>

</div>

<div class="bilingual-unit">

<div lang="en">

That’s the easy part.
The hard part is doing your own TCP/IP in such a way that it can handle all these connections with my constraints.

</div>

<div lang="zh-CN">

这部分倒容易。难的是自己实现 TCP/IP，并在这些约束下处理所有连接。

</div>

</div>

<div class="bilingual-unit">

<div lang="en">

Let’s look at some napkin math first to see what we’re up against.

</div>

<div lang="zh-CN">

先在纸上粗算一下，看看难度在哪。

</div>

</div>

<div class="bilingual-unit">

<div lang="en">

I opened 50,000 idle TCP connections on my laptop (Linux kernel 6.8) and checked how much kernel memory each one costs.
It’s about 4 KB per connection on the server side.
At that rate 1 billion connections needs about **4 TB of RAM**, which is 250x what my laptop has!

</div>

<div lang="zh-CN">

我在笔记本（Linux 内核 6.8）上开了 50,000 条空闲 TCP 连接，测量每条连接占用多少内核内存。服务器端每条大约 4 KB。照此推算，10 亿条连接要用约 **4 TB 内存**，是我这台笔记本的 250 倍！

</div>

</div>

### Where Does the Memory Go?｜内存都去哪儿了？

<div class="bilingual-unit">

<div lang="en">

Here’s the kernel memory for one idle server-side connection:

</div>

<div lang="zh-CN">

下面是一条空闲连接在服务器端使用的内核内存：

</div>

</div>

<table>
	<thead>
			<tr>
					<th><span lang="en">What</span><br/><span lang="zh-CN">项目</span></th>
					<th style="text-align: right"><span lang="en">Bytes</span><br/><span lang="zh-CN">字节</span></th>
			</tr>
	</thead>
	<tbody>
			<tr>
					<td><span lang="en">TCP socket (<code>struct tcp_sock</code>)</span><br/><span lang="zh-CN">TCP 套接字（<code>struct tcp_sock</code>）</span></td>
					<td style="text-align: right">2,368</td>
			</tr>
			<tr>
					<td><span lang="en">Socket inode</span><br/><span lang="zh-CN">套接字 inode</span></td>
					<td style="text-align: right">832</td>
			</tr>
			<tr>
					<td><span lang="en">Open file (<code>struct file</code>)</span><br/><span lang="zh-CN">打开的文件（<code>struct file</code>）</span></td>
					<td style="text-align: right">256</td>
			</tr>
			<tr>
					<td>dentry</td>
					<td style="text-align: right">192</td>
			</tr>
			<tr>
					<td><span lang="en">epoll entry</span><br/><span lang="zh-CN">epoll 条目</span></td>
					<td style="text-align: right">128</td>
			</tr>
			<tr>
					<td><span lang="en"><strong>Total</strong></span><br/><span lang="zh-CN"><strong>合计</strong></span></td>
					<td style="text-align: right"><strong>~4,000</strong></td>
			</tr>
	</tbody>
</table>

<div class="bilingual-unit">

<div lang="en">

That’s for a connection with no data waiting yet.
As soon as data arrives, the kernel allocates buffers on top of this, at least a few KB more.

</div>

<div lang="zh-CN">

这还是在没有待处理数据的情况下。一旦有数据进来，内核还会另外分配缓冲区，至少再多用几 KB。

</div>

</div>

### Our Budget｜我们的预算

<div class="bilingual-unit">

<div lang="en">

16 GB divided by 1 billion connections is 16 bytes per connection 🫠.

</div>

<div lang="zh-CN">

16 GB 除以 10 亿条连接，每条只分到 16 字节 🫠。

</div>

</div>

<div class="bilingual-unit">

<div lang="en">

The absolute bare minimum TCP needs to remember per-connection is already most of that budget:

</div>

<div lang="zh-CN">

TCP 对每条连接必须记住的最少信息，已经要花掉大部分预算：

</div>

</div>

<table>
	<thead>
			<tr>
					<th><span lang="en">What</span><br/><span lang="zh-CN">项目</span></th>
					<th style="text-align: right"><span lang="en">Bytes</span><br/><span lang="zh-CN">字节</span></th>
					<th style="text-align: right"><span lang="en">Bits</span><br/><span lang="zh-CN">位</span></th>
			</tr>
	</thead>
	<tbody>
			<tr>
					<td><span lang="en">Client IPv4 address</span><br/><span lang="zh-CN">客户端 IPv4 地址</span></td>
					<td style="text-align: right">4</td>
					<td style="text-align: right">32</td>
			</tr>
			<tr>
					<td><span lang="en">Client port</span><br/><span lang="zh-CN">客户端端口</span></td>
					<td style="text-align: right">2</td>
					<td style="text-align: right">16</td>
			</tr>
			<tr>
					<td><span lang="en">Our sequence number</span><br/><span lang="zh-CN">服务器序列号</span></td>
					<td style="text-align: right">4</td>
					<td style="text-align: right">32</td>
			</tr>
			<tr>
					<td><span lang="en">Their sequence number</span><br/><span lang="zh-CN">客户端序列号</span></td>
					<td style="text-align: right">4</td>
					<td style="text-align: right">32</td>
			</tr>
			<tr>
					<td><span lang="en"><strong>Total</strong></span><br/><span lang="zh-CN"><strong>合计</strong></span></td>
					<td style="text-align: right"><strong>14</strong></td>
					<td style="text-align: right"><strong>112</strong></td>
			</tr>
	</tbody>
</table>

<div class="bilingual-unit">

<div lang="en">

That leaves … 2 whole bytes for everything else!

</div>

<div lang="zh-CN">

这么一来，其他所有东西还剩下……整整两个字节！

</div>

</div>

<aside class="my-5 rounded border border-border bg-muted/20 px-4">

<div class="bilingual-unit bilingual-block-title">

<div lang="en">

**What about all the other TCP stuff???**

</div>

<div lang="zh-CN">

**TCP 其他那些东西怎么办？？？**

</div>

</div>

<div class="bilingual-unit">

<div lang="en">

TCP experts are getting antsy here.
What about timers?
What about the window scaling?
What about TCP options?

I promise we don’t need any of that stuff where we are going.
See later in the post where I explain how we can get away without that stuff.

</div>

<div lang="zh-CN">

TCP 专家已经开始坐不住了。定时器呢？窗口缩放呢？TCP 选项呢？

我保证，接下来要做的事用不着这些。文章后面会解释为什么能省掉它们。

</div>

</div>

</aside>

### Squeezing the Address｜压缩地址

<div class="bilingual-unit">

<div lang="en">

The address is where the savings are.
An IP and port is 48 bits, but the table holding a billion of them doesn’t need to store all 48.

</div>

<div lang="zh-CN">

地址是省空间的地方。一个 IP 地址和端口合计 48 位，但容纳 10 亿条记录的表不必存下全部 48 位。

</div>

</div>

<div class="bilingual-unit">

<div lang="en">

We are going to use one mega hash table.
Imagine if that hash table had two big buckets.
Just put all the IPs that start with `0` in the first bucket, and `1` in the second bucket.
Now you don’t need to store the leading bit at all, because we can extract that information from which bucket it is in!

</div>

<div lang="zh-CN">

我们要用一张超大的哈希表。设想它只有两个大桶。把所有以 `0` 开头的 IP 放进第一个桶，以 `1` 开头的放进第二个桶。这样就不用存最高位了，因为看它在哪个桶就知道了！

</div>

</div>

<div class="bilingual-unit">

<div lang="en">

Just keep doing that trick with more buckets!

</div>

<div lang="zh-CN">

把桶的数量增加，继续用这个办法就行！

</div>

</div>

<div class="bilingual-unit">

<div lang="en">

There is a slight problem in that IP addresses are “clumpy”.
It would be sympathetic to the hash table if they were all incoming random bits…

</div>

<div lang="zh-CN">

有个小问题，IP 地址会“扎堆”。如果输入的位都是随机的，哈希表就轻松些……

</div>

</div>

<div class="bilingual-unit">

<div lang="en">

We can do that actually.
The trick is to scramble the address with a [reversible, keyed shuffle](https://github.com/solarkennedy/c1bhttpd/blob/main/src/perm.rs) and use the top bits of the result to pick a bucket.
Now the bucket’s position already tells you most of the address, and each record only stores what’s left over.

</div>

<div lang="zh-CN">

其实可以做到。诀窍是用一个[带密钥的可逆置换](https://github.com/solarkennedy/c1bhttpd/blob/main/src/perm.rs)打乱地址，再用结果的高位选择桶。桶的位置已经告诉你地址的大部分信息，每条记录只需存下剩余部分。

</div>

</div>

<div class="bilingual-unit">

<div lang="en">

Follow one address through it.
Say `203.0.113.42:51201` connects:

</div>

<div lang="zh-CN">

跟着一个地址走一遍。假设 `203.0.113.42:51201` 连进来：

</div>

</div>

<table>
	<thead>
			<tr>
					<th><span lang="en">Step</span><br/><span lang="zh-CN">步骤</span></th>
					<th><span lang="en">Our example</span><br/><span lang="zh-CN">示例</span></th>
			</tr>
	</thead>
	<tbody>
			<tr>
					<td><span lang="en">A connection arrives</span><br/><span lang="zh-CN">收到连接</span></td>
					<td><code>203.0.113.42 : 51201</code></td>
			</tr>
			<tr>
					<td><span lang="en">Pack the IP and port into 48 bits</span><br/><span lang="zh-CN">把 IP 和端口打包为 48 位</span></td>
					<td><code>11001011 00000000 01110001 00101010</code> + <code>11001000 00000001</code></td>
			</tr>
			<tr>
					<td><span lang="en">Scramble with a keyed, reversible shuffle</span><br/><span lang="zh-CN">用带密钥的可逆置换打乱</span></td>
					<td><code>10110100101101001011010010</code> <code>1101001010010110100101</code></td>
			</tr>
			<tr>
					<td><span lang="en">Top 26 bits pick the bucket</span><br/><span lang="zh-CN">用高 26 位选桶</span></td>
					<td><span lang="en">bucket <strong>#47,370,962</strong> (which we don’t need to bother storing)</span><br/><span lang="zh-CN">桶 <strong>#47,370,962</strong>（无需存储）</span></td>
			</tr>
			<tr>
					<td><span lang="en">Low 22 bits are the remainder</span><br/><span lang="zh-CN">低 22 位是余数</span></td>
					<td><span lang="en"><code>1101001010010110100101</code> = <strong>3,450,277</strong> (<em>this we store</em>)</span><br/><span lang="zh-CN"><code>1101001010010110100101</code> = <strong>3,450,277</strong>（<strong>需要存储</strong>）</span></td>
			</tr>
			<tr>
					<td><span lang="en">+1 bit: which of two candidate buckets<sup id="fnref:3"><a class="footnote-ref" href="#fn:3" role="doc-noteref">3</a></sup></span><br/><span lang="zh-CN">+1 位：两个候选桶中选的是哪一个<sup><a href="#fn:3">3</a></sup></span></td>
					<td><span lang="en">tag <strong>0</strong> or <strong>1</strong></span><br/><span lang="zh-CN">标记 <strong>0</strong> 或 <strong>1</strong></span></td>
			</tr>
			<tr>
					<td><span lang="en"><strong>Written to memory</strong></span><br/><span lang="zh-CN"><strong>写入内存</strong></span></td>
					<td><span lang="en"><strong>23 bits</strong>: the 22-bit remainder plus the 1-bit tag</span><br/><span lang="zh-CN"><strong>23 位</strong>：22 位余数和 1 位标记</span></td>
			</tr>
	</tbody>
</table>

<div class="bilingual-unit">

<div lang="en">

The top 26 bits never hit memory.
They’re implied by *which* bucket the record sits in: position is free storage.
To find the connection again, the bucket’s position hands back those top 26 bits, the record hands back the low 22, you glue them into the scrambled 48 bits and run the shuffle backwards to recover `203.0.113.42:51201` exactly.

</div>

<div lang="zh-CN">

高 26 位从未写入内存。具体在哪个桶已经隐含了这些位，位置本身就是免费的存储。要找回连接时，用桶的位置还原高 26 位，从记录取出低 22 位，拼成置换后的 48 位，再逆向运行置换，就能精确恢复 `203.0.113.42:51201`。

</div>

</div>

### Solving A Real Problem｜解决一个真实问题

<div class="bilingual-unit">

<div lang="en">

I didn’t want just a “hello world” webserver.
I wanted to [build something](https://github.com/solarkennedy/c1bhttpd) that actually could serve NWS notifications to 1 BILLION clients.

</div>

<div lang="zh-CN">

我想做的不是一个只会输出 “hello world” 的 Web 服务器。我想[做一个东西](https://github.com/solarkennedy/c1bhttpd)，真能给 **10 亿个**客户端发送 NWS 通知。

</div>

</div>

<div class="bilingual-unit">

<div lang="en">

That forced me to solve a real problem, and make room for counties, subscriptions, and actual alerts.

</div>

<div lang="zh-CN">

这逼着我解决一个真实问题，还得留出空间存县、订阅和实际的警报。

</div>

</div>

<div class="bilingual-unit">

<div lang="en">

Here is what the API looks like.

</div>

<div lang="zh-CN">

API 长这样。

</div>

</div>

<div class="bilingual-unit">

<div lang="en">

A client subscribes to a county by opening one plain HTTP connection and leaving it open:

</div>

<div lang="zh-CN">

客户端要订阅一个县，就打开一条普通 HTTP 连接，并保持打开：

</div>

</div>

```bash
curl -N http://10.4.0.2/alerts/OKC109
```

<div class="bilingual-unit">

<div lang="en">

`OKC109` is the NWS code for Oklahoma County: two letters for the state, a `C`, then the county’s three-digit FIPS code.
The server answers with an event stream and waits:

</div>

<div lang="zh-CN">

`OKC109` 是 NWS 给俄克拉何马县用的代码，由两个字母的州代码、一个 `C` 和县的三位 FIPS 代码组成。服务器以事件流响应，然后等待：

</div>

</div>

```text
HTTP/1.1 200 OK
Content-Type: text/event-stream
Cache-Control: no-store

: subscribed
```

<div class="bilingual-unit">

<div lang="en">

When a warning lands for that county, every connection subscribed to it gets the same push:

</div>

<div lang="zh-CN">

该县一旦收到警报，所有订阅它的连接都会收到同样的推送：

</div>

</div>

```text
event: alert
data: Tornado Warning until 6:15 PM
```

### The NWS Record｜NWS 记录

<div class="bilingual-unit">

<div lang="en">

Here is everything the server remembers about one idle connection:

</div>

<div lang="zh-CN">

下面是服务器为一条空闲连接记住的全部内容：

</div>

</div>

<table>
	<thead>
			<tr>
					<th><span lang="en">What</span><br/><span lang="zh-CN">项目</span></th>
					<th style="text-align: right"><span lang="en">Bits</span><br/><span lang="zh-CN">位</span></th>
			</tr>
	</thead>
	<tbody>
			<tr>
					<td><span lang="en">Client address (in our special packed form)</span><br/><span lang="zh-CN">客户端地址（用本文的打包形式）</span></td>
					<td style="text-align: right">23</td>
			</tr>
			<tr>
					<td><span lang="en">Our sequence number</span><br/><span lang="zh-CN">服务器序列号</span></td>
					<td style="text-align: right">32</td>
			</tr>
			<tr>
					<td><span lang="en">Their sequence number</span><br/><span lang="zh-CN">客户端序列号</span></td>
					<td style="text-align: right">32</td>
			</tr>
			<tr>
					<td><span lang="en">County subscribed to</span><br/><span lang="zh-CN">订阅的县</span></td>
					<td style="text-align: right">12</td>
			</tr>
			<tr>
					<td><span lang="en">Age (missed keepalives)</span><br/><span lang="zh-CN">存续计数（错过的 keepalive 次数）</span></td>
					<td style="text-align: right">2</td>
			</tr>
			<tr>
					<td><span lang="en"><strong>Total</strong></span><br/><span lang="zh-CN"><strong>合计</strong></span></td>
					<td style="text-align: right"><strong>101</strong></td>
			</tr>
	</tbody>
</table>

<div class="bilingual-unit">

<div lang="en">

That’s 12.6 bytes.
Records sit ten to a [128-byte bucket](https://github.com/solarkennedy/c1bhttpd/blob/main/src/table.rs), so 12.8 bytes per slot.
In the real run, with buckets not quite full, it came to 13.4 bytes per connection.

</div>

<div lang="zh-CN">

合计 12.6 字节。[每个 128 字节的桶](https://github.com/solarkennedy/c1bhttpd/blob/main/src/table.rs)放十条记录，所以每个槽位 12.8 字节。在实测中，桶没有完全填满，平均每条连接用 13.4 字节。

</div>

</div>

<div class="bilingual-unit">

<div lang="en">

But I can hear you already.

</div>

<div lang="zh-CN">

不过我已经能听到你在说什么了。

</div>

</div>

<div class="bilingual-unit">

<div lang="en">

There is a lot of other “stuff” you need in memory to serve a web request over TCP/IP.

</div>

<div lang="zh-CN">

通过 TCP/IP 处理一个 Web 请求，内存里还得放很多别的“东西”。

</div>

</div>

<div class="bilingual-unit">

<div lang="en">

What about…

</div>

<div lang="zh-CN">

比如说……

</div>

</div>

#### SYN, ACK, TCP Windows, etc?｜SYN、ACK、TCP 窗口之类呢？

<div class="bilingual-unit">

<div lang="en">

There is NO handshake state!
Every connection starts with a [SYN cookie](https://en.wikipedia.org/wiki/SYN_cookies).
More on this trick [below](#an-ode-to-syn-cookies).

</div>

<div lang="zh-CN">

完全没有握手状态！每条连接都从 [SYN cookie](https://en.wikipedia.org/wiki/SYN_cookies) 开始。[下文](#an-ode-to-syn-cookies)再细说这一招。

</div>

</div>

#### TCP Timers?｜TCP 定时器呢？

<div class="bilingual-unit">

<div lang="en">

There are no per-connection timers.
Instead, a background sweep walks the table and a record’s position decides when it gets a TCP keepalive.

</div>

<div lang="zh-CN">

没有按连接设置的定时器。后台会扫描整张表，由记录的位置决定什么时候发 TCP keepalive。

</div>

</div>

#### Regular old buffers for packet data?｜包数据常用的缓冲区呢？

<div class="bilingual-unit">

<div lang="en">

We don’t need any per-connection buffers, because every message fits in one 536-byte packet.

</div>

<div lang="zh-CN">

不用给每条连接配缓冲区，因为每条消息都能装进一个 536 字节的包。

</div>

</div>

#### TLS, keys, etc｜TLS、密钥之类呢？

<div class="bilingual-unit">

<div lang="en">

Sorry, no TLS.
The keys alone would be several times the size of the whole record.
Just HTTP for this one.

</div>

<div lang="zh-CN">

抱歉，没有 TLS。光密钥就会比整条记录大好几倍。这次只用 HTTP。

</div>

</div>

### The Network Budget｜网络带宽预算

<div class="bilingual-unit">

<div lang="en">

Let’s talk about the gigabit NIC constraint.

</div>

<div lang="zh-CN">

来谈谈千兆网卡这个约束。

</div>

</div>

<div class="bilingual-unit">

<div lang="en">

Could a gigabit NIC actually pull this off?
Could it really handle 1 billion connections?

</div>

<div lang="zh-CN">

一块千兆网卡真能撑得住吗？真能处理 10 亿条连接？

</div>

</div>

<div class="bilingual-unit">

<div lang="en">

1 Gbit/s divided by 1 billion connections is 1 bit per second per connection in each direction.

</div>

<div lang="zh-CN">

1 Gbit/s 除以 10 亿条连接，每条连接在每个方向上每秒只有 1 位。

</div>

</div>

<table>
	<thead>
			<tr>
					<th><span lang="en">What</span><br/><span lang="zh-CN">项目</span></th>
					<th style="text-align: right"><span lang="en">Bytes on the wire</span><br/><span lang="zh-CN">链路上的字节数</span></th>
					<th><span lang="en">@ 1 billion connections</span><br/><span lang="zh-CN">10 亿条连接时</span></th>
			</tr>
	</thead>
	<tbody>
			<tr>
					<td><span lang="en">One keepalive</span><br/><span lang="zh-CN">一次 keepalive</span></td>
					<td style="text-align: right"><span lang="en">84 out, 84 in</span><br/><span lang="zh-CN">发出 84，收到 84</span></td>
					<td><span lang="en">every 30 minutes uses 37% of the link</span><br/><span lang="zh-CN">每 30 分钟一次，占链路带宽的 37%</span></td>
			</tr>
			<tr>
					<td><span lang="en">One 400-byte NWS alert</span><br/><span lang="zh-CN">一条 400 字节的 NWS 警报</span></td>
					<td style="text-align: right"><span lang="en">474 out, 84 in</span><br/><span lang="zh-CN">发出 474，收到 84</span></td>
					<td><span lang="en">about 166,000 alerts per second with what’s left</span><br/><span lang="zh-CN">用剩余带宽每秒约可发 166,000 条警报</span></td>
			</tr>
			<tr>
					<td><span lang="en">One new established connection</span><br/><span lang="zh-CN">一条新建连接</span></td>
					<td style="text-align: right"><span lang="en">285 out, 370 in</span><br/><span lang="zh-CN">发出 285，收到 370</span></td>
					<td><span lang="en">filling the table takes about 50 minutes</span><br/><span lang="zh-CN">填满哈希表约需 50 分钟</span></td>
			</tr>
	</tbody>
</table>

<div class="bilingual-unit">

<div lang="en">

So an alert to a county with a million subscribers takes about 6 seconds.
An alert to all billion subscribers takes over an hour and a half.

</div>

<div lang="zh-CN">

所以，给一个有 100 万订阅者的县发警报大概要 6 秒。给全部 10 亿订阅者发警报，需要一个半小时以上。

</div>

</div>

<div class="bilingual-unit">

<div lang="en">

But generally, yes!

</div>

<div lang="zh-CN">

不过总体上，可以！

</div>

</div>

<div class="bilingual-unit">

<div lang="en">

A gigabit NIC can do it.

</div>

<div lang="zh-CN">

千兆网卡能做到。

</div>

</div>

## Implementation｜实现

### An Ode to SYN Cookies｜致 SYN cookie

<aside class="my-5 rounded border border-border bg-muted/20 px-4">

<div class="bilingual-unit bilingual-block-title">

<div lang="en">

**How I Met SYN Cookies**

</div>

<div lang="zh-CN">

**我是怎么认识 SYN cookie 的**

</div>

</div>

<div class="bilingual-unit">

<div lang="en">

I remember the first time I encountered SYN cookies, when I saw a mysterious `dmesg` line that read like this:

</div>

<div lang="zh-CN">

我记得第一次碰到 SYN cookie，是在 `dmesg` 里看到一条神秘的日志：

</div>

</div>

```text
TCP: possible SYN flooding on port 80. Sending cookies.  Check SNMP counters.
```

<div class="bilingual-unit">

<div lang="en">

I remember looking it up and it being a little bit over my head at the time.
I had no idea about the mechanics of TCP/IP when I first got into computers.

I encountered it again later in my career when I was copy-pasting from some generic server-hardening guide.

It was only later, when I was taking my CCNA class at my local community college, that I *really* learned what the heck it was doing.

It’s cool that now, for this project, I have to reimplement it, because we’re bypassing the kernel.
And we need SYN cookies, because without them we would not have enough RAM to store all of the TCP/IP state to track everything.

</div>

<div lang="zh-CN">

我记得查过它，当时有点看不懂。刚接触计算机时，我完全不了解 TCP/IP 的机制。

后来工作中，我从某份通用的服务器加固指南里复制粘贴配置时，又碰到了它。

直到后来在本地社区大学上 CCNA 课，我才**真正**搞懂它到底在干什么。

有意思的是，这次项目要绕过内核，我还得自己把它实现一遍。我们需要 SYN cookie，因为要保存用于跟踪所有连接的全部 TCP/IP 状态，内存根本不够。

</div>

</div>

</aside>

<div class="bilingual-unit">

<div lang="en">

A normal TCP server has to remember the incoming client’s sequence number, the options it saw, and the fact that this half-open connection exists at all.
It has to hold that state through the round trip until the client’s `ACK` comes back.

</div>

<div lang="zh-CN">

普通 TCP 服务器得记住客户端发来的序列号、握手时看到的选项，以及这条半开连接的存在。服务器需要在整个往返过程中保留这些状态，直到客户端的 `ACK` 回来。

</div>

</div>

<div class="bilingual-unit">

<div lang="en">

Wouldn’t it be cool if we didn’t need to store *anything* for this?

</div>

<div lang="zh-CN">

如果这一步**什么都不用存**，岂不是很酷？

</div>

</div>

<div class="bilingual-unit">

<div lang="en">

This is what SYN cookies do.

</div>

<div lang="zh-CN">

SYN cookie 做的就是这件事。

</div>

</div>

<div class="bilingual-unit">

<div lang="en">

Instead of storing anything when the `SYN` arrives, we encode everything we need into the [one number the client is obligated to echo back](https://github.com/solarkennedy/c1bhttpd/blob/main/src/tcp.rs): our initial sequence number.

</div>

<div lang="zh-CN">

收到 `SYN` 时什么也不存，而把需要的信息编码进[客户端必须回送的那个数字](https://github.com/solarkennedy/c1bhttpd/blob/main/src/tcp.rs)，也就是服务器的初始序列号。

</div>

</div>

<div class="bilingual-unit">

<div lang="en">

The technical details of how SYN cookies are encoded are beyond the scope of this blog post, please read the [Wikipedia article](https://en.wikipedia.org/wiki/SYN_cookies) for details.

</div>

<div lang="zh-CN">

SYN cookie 的编码细节超出本文范围，详见[维基百科](https://en.wikipedia.org/wiki/SYN_cookies)。

</div>

</div>

## Results｜结果

### Hitting One Billion (Simulated)｜达到 10 亿条连接（模拟）

<div class="bilingual-unit">

<div lang="en">

Without asking a billion iPhones to query my API, I could simulate on localhost first.
Here is how it went:

</div>

<div lang="zh-CN">

不用真叫 10 亿台 iPhone 来访问我的 API，我可以先在本机模拟。结果如下：

</div>

</div>

<table>
	<thead>
			<tr>
					<th><span lang="en">What</span><br/><span lang="zh-CN">项目</span></th>
					<th style="text-align: right"><span lang="en">Result</span><br/><span lang="zh-CN">结果</span></th>
			</tr>
	</thead>
	<tbody>
			<tr>
					<td><span lang="en">Connections held</span><br/><span lang="zh-CN">保持的连接数</span></td>
					<td style="text-align: right">1,000,000,000</td>
			</tr>
			<tr>
					<td><span lang="en">Connections lost</span><br/><span lang="zh-CN">丢失的连接数</span></td>
					<td style="text-align: right">0</td>
			</tr>
			<tr>
					<td><span lang="en">Memory used</span><br/><span lang="zh-CN">内存使用量</span></td>
					<td style="text-align: right">12.51 GiB</td>
			</tr>
			<tr>
					<td><span lang="en">Bytes per connection</span><br/><span lang="zh-CN">每条连接的字节数</span></td>
					<td style="text-align: right">13.4</td>
			</tr>
			<tr>
					<td><span lang="en">Time to fill</span><br/><span lang="zh-CN">填满用时</span></td>
					<td style="text-align: right"><span lang="en">62 minutes</span><br/><span lang="zh-CN">62 分钟</span></td>
			</tr>
			<tr>
					<td><span lang="en">Connections per second</span><br/><span lang="zh-CN">每秒连接数</span></td>
					<td style="text-align: right"><span lang="en">about 264,000</span><br/><span lang="zh-CN">约 264,000</span></td>
			</tr>
			<tr>
					<td><span lang="en">Random lookup</span><br/><span lang="zh-CN">随机查找</span></td>
					<td style="text-align: right">482 ns</td>
			</tr>
			<tr>
					<td><span lang="en">Alert to one county (312,500 subscribers)</span><br/><span lang="zh-CN">向一个县发警报（312,500 名订阅者）</span></td>
					<td style="text-align: right"><span lang="en">9.7 seconds</span><br/><span lang="zh-CN">9.7 秒</span></td>
			</tr>
	</tbody>
</table>

<figure>
<a href="/reposts/0286/grafana-one-billion-connections.png"><img src="/reposts/0286/grafana-one-billion-connections.thumb.png" width="800" height="434" alt="Grafana 实验曲线：打开的 TCP 连接数在约一小时内直线上升到 10 亿，随后保持稳定。服务器内存占用呈倍增台阶上升，到 12.5 GiB。" loading="lazy" decoding="async" /></a>

<figcaption>

<div class="bilingual-unit bilingual-caption">

<div lang="en">

Grafana graphs of the run: open TCP connections climbing in a straight line to 1 billion over about an hour and then holding flat, and server memory rising in doubling steps to 12.5 GiB

</div>

<div lang="zh-CN">

Grafana 实验曲线：打开的 TCP 连接数在约一小时内直线上升到 10 亿，随后保持稳定。服务器内存占用呈倍增台阶上升，到 12.5 GiB。

</div>

</div>

</figcaption>

</figure>

<div class="bilingual-unit">

<div lang="en">

The system was working.
Next, using a real gigabit link.

</div>

<div lang="zh-CN">

系统跑起来了。下一步，接一条真正的千兆链路。

</div>

</div>

### Hitting One Billion Over a Real Gigabit Link｜在真实千兆链路上达到 10 亿条连接

<div class="bilingual-unit">

<div lang="en">

For real packets, I had to run a load generator on a second machine.
It was kinda slow.
I just couldn’t generate enough packets per second on a single load generator to really exercise the line rate.

</div>

<div lang="zh-CN">

要发真实数据包，就得在第二台机器上运行负载生成器。有点慢，单台负载生成器发不出足够的包，测不到链路的线速。

</div>

</div>

<div class="bilingual-unit">

<div lang="en">

The server uses a [raw socket](https://github.com/solarkennedy/c1bhttpd/blob/main/src/packet.rs) here, not a proper kernel bypass.
And the server is single-threaded.

</div>

<div lang="zh-CN">

服务器这里用的是[原始套接字](https://github.com/solarkennedy/c1bhttpd/blob/main/src/packet.rs)，并没有真正绕过内核。服务器还是单线程的。

</div>

</div>

<div class="bilingual-unit">

<div lang="en">

That is ok, the important part is how well it can handle lots of connections, it doesn’t matter too much to me how fast I can generate those connections at my house.

</div>

<div lang="zh-CN">

没关系，重要的是它能不能处理大量连接，我在家能多快地建立这些连接并不太要紧。

</div>

</div>

<table>
	<thead>
			<tr>
					<th><span lang="en">What</span><br/><span lang="zh-CN">项目</span></th>
					<th style="text-align: right"><span lang="en">Result</span><br/><span lang="zh-CN">结果</span></th>
			</tr>
	</thead>
	<tbody>
			<tr>
					<td><span lang="en">Clients that tried to connect</span><br/><span lang="zh-CN">尝试连接的客户端数</span></td>
					<td style="text-align: right">1,020,000,000</td>
			</tr>
			<tr>
					<td><span lang="en">Connected</span><br/><span lang="zh-CN">已连接</span></td>
					<td style="text-align: right">1,018,637,006 (99.87%)</td>
			</tr>
			<tr>
					<td><span lang="en">Time to pass one billion</span><br/><span lang="zh-CN">突破 10 亿用时</span></td>
					<td style="text-align: right"><span lang="en">3 hours, 5 minutes</span><br/><span lang="zh-CN">3 小时 5 分钟</span></td>
			</tr>
			<tr>
					<td><span lang="en">New connections per second</span><br/><span lang="zh-CN">每秒新连接数</span></td>
					<td style="text-align: right">90,000</td>
			</tr>
			<tr>
					<td><span lang="en">Server memory</span><br/><span lang="zh-CN">服务器内存</span></td>
					<td style="text-align: right">12.54 GiB</td>
			</tr>
			<tr>
					<td><span lang="en">Still connected 17 hours later</span><br/><span lang="zh-CN">17 小时后仍连接的客户端数</span></td>
					<td style="text-align: right">1,018,566,801</td>
			</tr>
			<tr>
					<td><span lang="en">Keepalives sent in those 17 hours</span><br/><span lang="zh-CN">17 小时内发送的 keepalive 数</span></td>
					<td style="text-align: right"><span lang="en">2.09 billion</span><br/><span lang="zh-CN">20.9 亿</span></td>
			</tr>
			<tr>
					<td><span lang="en">Connections dropped by mistake</span><br/><span lang="zh-CN">意外断开的连接数</span></td>
					<td style="text-align: right">70,205 (0.007%)</td>
			</tr>
			<tr>
					<td><span lang="en">Alert to one county (1,018,540 subscribers)</span><br/><span lang="zh-CN">向一个县发警报（1,018,540 名订阅者）</span></td>
					<td style="text-align: right"><span lang="en">all delivered</span><br/><span lang="zh-CN">全部送达</span></td>
			</tr>
	</tbody>
</table>

<figure>
<a href="/reposts/0286/grafana-one-billion-over-gigabit.png"><img src="/reposts/0286/grafana-one-billion-over-gigabit.thumb.png" width="800" height="549" alt="Grafana 联网实验曲线：打开的 TCP 连接数在约三小时内升到略高于 10 亿，随后维持了 17 小时。图中还显示链路每秒包数，以及波浪式升降的每秒 keepalive 数。" loading="lazy" decoding="async" /></a>

<figcaption>

<div class="bilingual-unit bilingual-caption">

<div lang="en">

Grafana graphs of the networked run: open TCP connections climbing to just over 1 billion in three hours and then holding flat for 17 hours, packets per second on the wire, and keepalives per second rising and falling in waves

</div>

<div lang="zh-CN">

Grafana 联网实验曲线：打开的 TCP 连接数在约三小时内升到略高于 10 亿，随后维持了 17 小时。图中还显示链路每秒包数，以及波浪式升降的每秒 keepalive 数。

</div>

</div>

</figcaption>

</figure>

<aside class="my-5 rounded border border-border bg-muted/20 px-4">

<div class="bilingual-unit bilingual-block-title">

<div lang="en">

**These clients are only sorta real**

</div>

<div lang="zh-CN">

**这些客户端只算半真**

</div>

</div>

<div class="bilingual-unit">

<div lang="en">

I didn’t create 1 billion IP addresses to run this benchmark.
Instead my load generator spoofs IPs, but makes sure the destination MAC address is my laptop, so they don’t accidentally go out to the internet.

The clients here are kinda stubs, it isn’t exercising the kernel’s TCP stack, just like the server doesn’t!

</div>

<div lang="zh-CN">

为了跑这项基准，我并没有创建 10 亿个 IP 地址。负载生成器使用仿真的源 IP，并把目的 MAC 地址固定为我的笔记本，避免这些包意外发到互联网上。

这里的客户端有点像桩，跟服务器一样，也没走内核的 TCP 协议栈！

</div>

</div>

</aside>

<div class="bilingual-unit">

<div lang="en">

While ramping up, the link was only about 20% full.
My home lab just isn’t a [home datacenter yet](https://www.reddit.com/r/HomeDataCenter/).

</div>

<div lang="zh-CN">

连接数往上爬时，链路利用率只有约 20%。我的家庭实验室还没到[家庭数据中心](https://www.reddit.com/r/HomeDataCenter/)的程度。

</div>

</div>

## Conclusion｜结语

<div class="bilingual-unit">

<div lang="en">

The source code is [here](https://github.com/solarkennedy/c1bhttpd/).

</div>

<div lang="zh-CN">

源代码[在这里](https://github.com/solarkennedy/c1bhttpd/)。

</div>

</div>

<div class="bilingual-unit">

<div lang="en">

Obviously it is not some production-grade TCP stack, but it really does scale to a billion.

</div>

<div lang="zh-CN">

显然，这还达不到生产级 TCP 协议栈的标准，但的确能扩到 10 亿条连接。

</div>

</div>

<div class="bilingual-unit">

<div lang="en">

Some future work here is to explore [XDP](https://en.wikipedia.org/wiki/Express_Data_Path) and other [kernel bypass](https://www.dpdk.org/) techniques instead of my simple [TUN](https://en.wikipedia.org/wiki/TUN/TAP)-based thing.

</div>

<div lang="zh-CN">

接下来可以试试 [XDP](https://en.wikipedia.org/wiki/Express_Data_Path) 和其他[内核旁路](https://www.dpdk.org/)技术，替换这个简单的 [TUN](https://en.wikipedia.org/wiki/TUN/TAP) 方案。

</div>

</div>

<div class="bilingual-unit">

<div lang="en">

[SSL](https://en.wikipedia.org/wiki/Transport_Layer_Security) would also be cool, but I would run out of CPU for sure.
And there is no way I could do 1 billion in 16 GB of RAM with the encryption overhead.

</div>

<div lang="zh-CN">

支持 [SSL](https://en.wikipedia.org/wiki/Transport_Layer_Security) 也很酷，可 CPU 肯定扛不住。算上加密开销，我也不可能用 16 GB 内存撑到 10 亿条连接。

</div>

</div>

<div class="bilingual-unit">

<div lang="en">

I don’t really know if this thing is applicable in the real world.
Things like [Pushpin](https://github.com/fastly/pushpin) are kinda the only real world example that I found that is like this.

</div>

<div lang="zh-CN">

我也不知道这东西在现实中用不用得上。[Pushpin](https://github.com/fastly/pushpin) 大概是我找到的唯一一个做法类似的现实例子。

</div>

</div>

<div class="footnotes" role="doc-endnotes">

<ol>

<li id="fn:1">

<div class="bilingual-unit">

<div lang="en">

It uses [Server-Sent Events](https://developer.mozilla.org/en-US/docs/Web/API/Server-sent_events).

</div>

<div lang="zh-CN">

它使用[服务器发送事件（Server-Sent Events）](https://developer.mozilla.org/en-US/docs/Web/API/Server-sent_events)。

</div>

</div>

<a href="#fnref:1" role="doc-backlink">↩︎</a>

</li>

<li id="fn:2">

<div class="bilingual-unit">

<div lang="en">

Don’t get me wrong, I’m an IPv6 true believer, but for this experiment I stuck with single stack IPv4 for simplicity and RAM usage.

</div>

<div lang="zh-CN">

别误会，我是真心支持 IPv6 的。不过这次为了简单和节省内存，我只用了 IPv4 单协议栈。

</div>

</div>

<a href="#fnref:2" role="doc-backlink">↩︎</a>

</li>

<li id="fn:3">

<div class="bilingual-unit">

<div lang="en">

This is [cuckoo hashing](https://en.wikipedia.org/wiki/Cuckoo_hashing).

</div>

<div lang="zh-CN">

这就是[布谷鸟哈希](https://en.wikipedia.org/wiki/Cuckoo_hashing)。

</div>

</div>

<a href="#fnref:3" role="doc-backlink">↩︎</a>

</li>

</ol>

</div>
