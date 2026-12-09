---
author: "Artem Yarulin"
pubDatetime: 2026-12-09T04:24:03+00:00
timezone: "UTC"
title: "15 million web servers on one VM - smoltcp, DPDK, AF_XDP｜在一台虚拟机上运行 1,500 万台 Web 服务器"
contentType: "repost"
area: "operating-systems"
lang: "zh-CN"
draft: false
featured: false
tags: ["转载", "Linux", "smoltcp", "DPDK", "AF_XDP"]
description: "用定制运行时和用户态 TCP/IP 协议栈降低每台 Web 服务器的内存开销，对比内核网络、TUN、TAP、DPDK 和 AF_XDP。"
bilingual: true
---

<aside class="source-note">

- Artem Yarulin · [15 million web servers on one VM - smoltcp, DPDK, AF_XDP](https://kapteko.com/15-million-webservers/) · 2026-11-18

</aside>

<div class="bilingual-unit">

<div lang="en">

Put a web server online and everyone starts trying to hack it. Why? A basic rule of economics. Short supply, big demand - there aren’t enough web servers for everyone. Let’s run a web server for every human on the planet, all 8 billion of them. I couldn’t get funding, so we’re bootstrapping. The goal is to run 15 million web servers on one VM with 10GB of RAM and 1 CPU core. If we succeed, I’ll find some RAM from old microwaves around the house and we’ll scale it up so everyone can have their own web server. Demand will drop to zero and cybersecurity will be solved once and for all.

</div>

<div lang="zh-CN">

把一台 Web 服务器放上线，人人都开始试着黑进去。为什么？因为一条基本的经济学规律：供不应求，Web 服务器不够分。那就给地球上的每个人都开一台 Web 服务器，整整 80 亿台。我没拉到投资，只能自筹。目标是在一台只有 10GB 内存和 1 个 CPU 核的虚拟机上运行 1,500 万台 Web 服务器。要是成功了，我就从家里的旧微波炉上拆点内存，再扩一扩，让每个人都能有自己的 Web 服务器。需求会降到零，网络安全问题也就一劳永逸地解决了。

</div>

</div>

## Web server｜Web 服务器

<div class="bilingual-unit">

<div lang="en">

Instead of vibe coding it all, let’s use an ancient technique called `learning`. First of all, what is a web server? There are a few essential syscalls.

</div>

<div lang="zh-CN">

与其把整件事都交给 vibe coding，不如用一种古老的技术：`学习`。首先，什么是 Web 服务器？有几个必不可少的系统调用。

</div>

</div>

<div class="bilingual-unit">

<div lang="en">

1. `listen` - syscall, asks kernel to listen for connections on a socket
2. `accept` - syscall, accepts a connection on a socket
3. `recv` - receives data from a socket
4. `send` - sends data
5. `close` - closes

</div>

<div lang="zh-CN">

1. `listen`：让内核在一个套接字上监听连接。
2. `accept`：接受套接字上的一个连接。
3. `recv`：从套接字接收数据。
4. `send`：发送数据。
5. `close`：关闭。

</div>

</div>

<div class="bilingual-unit">

<div lang="en">

What is a syscall? A function that is executed by the OS kernel. Whatever fancy language or library you use for HTTP, it all comes down to those syscalls (well, yes, but actually no). Let’s use C to make it all explicit. We start listening, then read from the socket in a loop and always reply with `OK`.

</div>

<div lang="zh-CN">

什么是系统调用？由操作系统内核执行的函数。不管你用多花哨的语言或库处理 HTTP，到头来都是这些系统调用（对，但其实也不对）。用 C 写就一目了然了。先监听，再循环从套接字读取数据，每次都回复 `OK`。

</div>

</div>

```c
int main(void)
{
    // We use port 0 which makes OS return any available port
    int server = socket(AF_INET, SOCK_STREAM, 0); 
    if (listen(server, 128) < 0)
        return 1;
    const char reply[] = "HTTP/1.0 200 OK\r\nContent-Length: 2\r\n\r\nOK";
    for (int client; (client = accept(server, NULL, NULL)) >= 0;) {
        if (recv(client, NULL, 4096, MSG_TRUNC) > 0)
            send(client, reply, sizeof reply - 1, MSG_NOSIGNAL);
        close(client);
    }
}
```

<div class="bilingual-unit">

<div lang="en">

It couldn’t be simpler: listen on a socket, accept a connection, read the data, send a reply, close the client connection, and repeat. It gives us around 65k RPS. Now that we’ve learned everything, let’s finish the article and call it a day:

</div>

<div lang="zh-CN">

再简单不过了：监听套接字，接受连接，读数据，发回复，关闭客户端连接，然后重复。这样能达到约 6.5 万请求每秒。既然都学会了，那就把这篇文章写完收工吧：

</div>

</div>

```text
$ for i in $(seq 1 15_000_000); do echo $i; ./server &; done
...
...
28232
program exited with error 1
```

<div class="bilingual-unit">

<div lang="en">

Hm, why did `listen` fail? Ah, we’ve run out of ports! We’re using `port=0`, so the kernel picks an available port from `ip_local_port_range`.

</div>

<div lang="zh-CN">

嗯，`listen` 怎么失败了？啊，端口用光了！我们用了 `port=0`，所以内核会从 `ip_local_port_range` 选一个可用端口。

</div>

</div>

```text
$ sysctl net.ipv4.ip_local_port_range
net.ipv4.ip_local_port_range = 32768    60999
```

<div class="bilingual-unit">

<div lang="en">

Why are so many ports skipped? Historically, port `0` was created for outbound connections. When you call `connect('example.com', 80)`, Linux connects to the remote server (the sending part) and then allocates a random port on the host from `ip_local_port_range` to receive data (the receiving part). There are a few reasons the default range is small.

</div>

<div lang="zh-CN">

为什么跳过了这么多端口？历史上，端口 `0` 是为出站连接准备的。调用 `connect('example.com', 80)` 时，Linux 会连接远端服务器（发送的一方），再从本机的 `ip_local_port_range` 随机分配一个端口来接收数据（接收的一方）。默认范围这么小，有几个原因。

</div>

</div>

<div class="bilingual-unit">

<div lang="en">

- Port `0` is special. You cannot listen on it (actually, you can - [https://acid.vegas/blog/the-port-that-does-not-exist/](https://acid.vegas/blog/the-port-that-does-not-exist/)).
- Ports `1-1024` require root.
- Ports `1024-32768` are skipped to keep dynamically allocated ports from conflicting with existing apps. You don’t want to call `connect('example.com')` and end up allocating port `3306` to receive incoming data. `mysql cannot start because you have example.com open in your Firefox` would make for a confusing UX.
- Ports `60999 - 65535` are excluded for historical reasons dating back to IP Masquerading.

</div>

<div lang="zh-CN">

- 端口 `0` 很特殊。你不能监听它（其实可以，见[这篇文章](https://acid.vegas/blog/the-port-that-does-not-exist/)）。
- 端口 `1-1024` 需要 root 权限。
- 跳过端口 `1024-32768` 是为了避免动态分配的端口与现有应用冲突。谁也不想调用一次 `connect('example.com')`，结果分到端口 `3306` 接收数据。要是看到“因为你在 Firefox 里打开了 example.com，所以 MySQL 无法启动”，那用户体验可够迷惑的。
- 排除端口 `60999 - 65535` 的历史原因可以追溯到 IP Masquerading。

</div>

</div>

<div class="bilingual-unit">

<div lang="en">

Nothing prevents us from overriding the range and using `1-65535`, but that’s still a bit short of 15 million. A UDP server and a TCP server can use the same port, so we can double that to 128k. We could run a proxy in front to forward requests to the right process (virtual hosting, yay), but these are all ancient techniques - in the AI era, whenever you have a software problem, you just throw money at the hardware. Let’s simply connect `15M/32k=450` new network cards to the server.

</div>

<div lang="zh-CN">

我们当然可以覆盖默认范围，改用 `1-65535`，但离 1,500 万还是差了一点。UDP 服务器和 TCP 服务器可以共用一个端口，这样可以翻倍到 12.8 万。也可以加个代理，把请求转发给正确的进程（虚拟主机，好耶）。不过这些都是老技术了。在 AI 时代，遇到软件问题就该砸钱买硬件。干脆给服务器接上 `15M/32k=450` 块新网卡好了。

</div>

</div>

<img src="/reposts/0285/network_card.png" width="2560" height="1920" alt="网卡" loading="lazy" decoding="async" />

<div class="bilingual-unit">

<div lang="en">

The 65k limit comes from the TCP standard. A port is a `u16`, so even if we hack the kernel with `find '*.c' -exec sed -i 's/u16/u32/' \;` to support bigger port numbers, normal clients still wouldn’t be able to connect. Each listening server is identified by a `(protocol, IP, port)` tuple. That explains how we can use the same port for UDP and TCP. It also means we can use a bunch of different IPs for our web servers. If we connect 450 network cards to the server, we’ll get 450 unique IP addresses and be able to listen on 15 million unique addresses!

</div>

<div lang="zh-CN">

约 6.5 万端口的上限来自 TCP 标准。端口号是 `u16`，即便我们用 `find '*.c' -exec sed -i 's/u16/u32/' \;` 魔改内核，让它支持更大的端口号，普通客户端还是无法连接。每台监听的服务器由 `(protocol, IP, port)` 三元组标识。这就解释了为什么 UDP 和 TCP 可以用同一个端口，也意味着我们可以给这些 Web 服务器使用不同的 IP。要是给服务器接上 450 块网卡，就能得到 450 个不同的 IP，从而监听 1,500 万个不同的地址！

</div>

</div>

<div class="bilingual-unit">

<div lang="en">

**UPD.** I’ve heard from readers that the network card is the ONLY hardware component that didn’t get 100 times more expensive in the last year. Can’t we avoid ruining that too and solve this in software?

</div>

<div lang="zh-CN">

**更新。** 有读者告诉我，网卡是过去一年里唯一没有涨价 100 倍的硬件。能不能放过网卡，从软件上解决问题？

</div>

</div>

<div class="bilingual-unit">

<div lang="en">

Let’s use a beautiful technology called `AnyIP`, which lets us listen on a whole subnet. Many VPS and dedicated server providers routinely give you a whole TCPv6 subnet. We can simply run `sudo ip -6 route add local 2001:db8:1234:5678::/64 dev lo` to get 18 quintillion addresses (plus or minus one) to listen on. You can do the same for IPv4 - acquiring a subnet with 15M addresses would cost around $250 million, so adjust the command for your environment. We’ll change our server to pick the nth IP from our range:

</div>

<div lang="zh-CN">

来用一种漂亮的技术，`AnyIP`，它可以让我们监听整个子网。不少 VPS 和独立服务器供应商通常会给你一整个 TCPv6 子网。只需执行 `sudo ip -6 route add local 2001:db8:1234:5678::/64 dev lo`，就有约 1,800 亿亿个地址可以监听（上下差一个）。IPv4 也可以这么做，不过买一个含 1,500 万个地址的子网大约要花 2.5 亿美元。请按自己的环境调整命令。接下来改一改服务器，让它挑选范围里的第 n 个 IP：

</div>

</div>

```c
// Read IP index from CLI, shift base IP by it
int i = read_cli_param(argv[1]);
const uint32_t base_ip = 0x0a400001;  // ex. 10.64.0.1
addr.sin_addr.s_addr = htonl(first_ip + i);  // shift, ex. 10.64.0.2
```

<div class="bilingual-unit">

<div lang="en">

And now we can finally finish the article.

</div>

<div lang="zh-CN">

这下总算能写完文章了。

</div>

</div>

```text
$ for i in $(seq 1 15_000_000); do echo $i; ./server $i &; done
...
...
Out of memory
```

<div class="bilingual-unit">

<div lang="en">

Hm, one server consumes 1.5MB of RAM, so running that many would take… 20TB of RAM, which is a few bytes more than our 10GB budget.

</div>

<div lang="zh-CN">

嗯，一台服务器要用 1.5MB 内存，开这么多就要……20TB 内存，比我们 10GB 的预算多了几个字节。

</div>

</div>

## Runtime｜运行时

<div class="bilingual-unit">

<div lang="en">

By pure coincidence (what are the odds?), I explained in [Running 10 million Codex CLIs on one server - LFI processes](https://kapteko.com/running-10-million-codex-clis-on-one-server-lfi-processes) why running millions of processes creates too much overhead. The answer is to run them all in one process inside a custom runtime, much as V8 can run millions of guests in a single process. In [Userland Linux scheduler in Rust](https://kapteko.com/userland-linux-scheduler-in-rust), I showed how to build a specialised userland scheduler and switch between tasks with the absolute minimum amount of RAM per task.

</div>

<div lang="zh-CN">

说来也巧（哪有这么巧？），我在[《在一台服务器上运行 1,000 万个 Codex CLI：LFI 进程》](https://kapteko.com/running-10-million-codex-clis-on-one-server-lfi-processes)里解释过，为什么跑数百万个进程的开销太大。解决办法是用定制运行时，把它们全放到一个进程里跑，就像 V8 能在一个进程里运行数百万个客体一样。我在[《用 Rust 编写 Linux 用户态调度器》](https://kapteko.com/userland-linux-scheduler-in-rust)里展示过，如何构建专用的用户态调度器，把切换任务时每个任务所需的内存降到最低。

</div>

</div>

<blockquote>

<div class="bilingual-unit">

<div lang="en">

TLDR: We’re using [LFI](https://www.scs.stanford.edu/~zyedidia/docs/papers/lfi.pdf) for sandboxing. It gives us memory isolation and replaces all syscalls with calls to our host handler, which lets us implement I/O however we like. To schedule multiple guests, we load them all into our main process’s memory and make the CPU constantly switch between guests - we become our own micro OS.

</div>

<div lang="zh-CN">

简而言之：我们用 [LFI](https://www.scs.stanford.edu/~zyedidia/docs/papers/lfi.pdf) 做沙箱。它提供内存隔离，并把所有系统调用替换成对宿主处理函数的调用，这样我们就能自行实现 I/O。要调度多个客体，就把它们全载入主进程的内存，让 CPU 不断在它们之间切换。我们就成了自己的微型操作系统。

</div>

</div>

</blockquote>

<div class="bilingual-unit">

<div lang="en">

Since we need to save every byte and CPU cycle we can, we’re doomed to build another specialised runtime. Let’s get started. How much is 10GB divided by 15M, exactly?

</div>

<div lang="zh-CN">

既然必须尽可能节省每一个字节和 CPU 周期，我们只好再做一个专用运行时。开始吧。10GB 除以 1,500 万到底是多少？

</div>

</div>

<img src="/reposts/0285/wolfram.png" width="1624" height="1188" alt="用 Wolfram 计算 10GB 除以 1,500 万" loading="lazy" decoding="async" />

<div class="bilingual-unit">

<div lang="en">

Ten Great Britains divided by 15 million gives around half of kilo britain. Not much. If we run all our guests in our runtime, our custom scheduler needs to switch between them. What’s the absolute minimum state we need to preserve for each guest? We can ignore server initialisation and assume switches only happen within the main loop. Let’s take another look at the loop.

</div>

<div lang="zh-CN">

十个大不列颠除以 1,500 万，大约是半个千不列颠。没多少。如果所有客体都在我们的运行时里运行，定制调度器就得在它们之间切换。每个客体至少要留哪些状态？可以先忽略服务器初始化，假设切换只在主循环里发生。再看看那个循环。

</div>

</div>

```c
for (int client; (client = accept(server, NULL, NULL)) >= 0;) {
        if (recv(client, NULL, 4096, MSG_TRUNC) > 0)
            send(client, reply, sizeof reply - 1, MSG_NOSIGNAL);
        close(client);
    }
```

<div class="bilingual-unit">

<div lang="en">

This code has only two state variables, `server` and `client`. Both are simple file descriptors. If our scheduler had to suspend a guest at any syscall point in this loop, we’d need to save the following state:

</div>

<div lang="zh-CN">

代码里只有两个状态变量，`server` 和 `client`，都是普通的文件描述符。如果调度器要在循环中任意一个系统调用处挂起客体，就需要保存以下状态：

</div>

</div>

```rust
struct Context {
    pc: u64,        // Instruction address to return to
    fd_server: i32, // server file descriptor
    fd_client: i32, // client file descriptor
}
```

<div class="bilingual-unit">

<div lang="en">

We only need 16 bytes per guest, so to run 15M guests in our runtime and be able to suspend them and switch between them, we would need 220MB of RAM. We’re playing it safe here - we don’t need the full `u64` or `i32`, and with bit packing, we could probably get down to 8 bytes per guest. What else do we need?

</div>

<div lang="zh-CN">

每个客体只要 16 字节，因此运行 1,500 万个客体，并能挂起和切换它们，需要 220MB 内存。这还是保守估计。我们不需要用满 `u64` 或 `i32`，做些位打包，大概能降到每个客体 8 字节。还需要什么？

</div>

</div>

```text
$ codex "How much TCP connection takes?"
Idle connection takes zero, while active connection consumes around 5kb
```

<div class="bilingual-unit">

<div lang="en">

Here’s what we get if we assume that only 1M of connections are active at any given moment.

</div>

<div lang="zh-CN">

假设任意时刻只有 100 万个连接是活跃的，结果如下。

</div>

</div>

<div class="bilingual-unit">

<div lang="en">

- 14M idle connections - 0 bytes
- Scheduling state for 15M guests - 220MB
- 1M active connections at 5kb each = 5GB

</div>

<div lang="zh-CN">

- 1,400 万个空闲连接：0 字节。
- 1,500 万个客体的调度状态：220MB。
- 100 万个活跃连接，每个 5kb，合计 5GB。

</div>

</div>

<div class="bilingual-unit">

<div lang="en">

Only half of our RAM budget, yay! I don’t often exceed my own expectations. Let’s validate it:

</div>

<div lang="zh-CN">

才用掉一半内存预算，好耶！我很少超出自己的预期。来验证一下：

</div>

</div>

```c
int main(void) {
    // Run 14M of idle connections - just listen and do nothing
    // SHOULD CONSUMER ZERO MEMORY!
    for (int i = 0; i < 14_000_000; i++) {
        int server = socket(AF_INET, SOCK_STREAM, 0); 
        listen(server, 1)
    }
}
```

```text
$ ./run_15m_idle_servers
Out Of Memory
$ dmesg | tail -n 1
'SHOULD CONSUMER ZERO MEMORY' - what are you, stupid?
```

<div class="bilingual-unit">

<div lang="en">

Looks like the kernel still has some leftover comments from Linus. I’m not stupid, but I have to admit I was below average here. While an LLM is a significant boost for learning, it’s too easy to accept its answers without thinking critically and feel ashamed later on. But hey, embarrassment is a cost of entry - let’s dive into networking in the kernel.

</div>

<div lang="zh-CN">

看来内核里还留着 Linus 的一些旧评论。我不傻，不过得承认，这次我的表现低于平均水平。LLM 能大大加快学习，但人太容易不加思考地接受它的答案，事后再难为情。不过尴尬是入场费。来看看内核里的网络实现。

</div>

</div>

## Networking in the kernel｜内核中的网络

<div class="bilingual-unit">

<div lang="en">

Remember when I said that our simple server uses only 5 syscalls? I missed one that was right in front of me. Let me highlight it:

</div>

<div lang="zh-CN">

还记得我说我们的简易服务器只用了 5 个系统调用吗？有一个就摆在眼前，却被我漏掉了。标一下：

</div>

</div>

```c
int main(void)
{
    for (int i = 0; i < 10_000_000; ++i) {
        socket(AF_INET, SOCK_STREAM, 0);
    }
}
```

<div class="bilingual-unit">

<div lang="en">

That code will OOM in a 10GB VM. The `socket` syscall allocates around 3300 bytes, whether the socket is active, listening, or doing nothing. Linux was clearly written at a time when RAM was big and cheap, sigh. Let’s ask AI where all the memory goes:

</div>

<div lang="zh-CN">

这段代码在一台 10GB 的虚拟机里会耗尽内存。不管套接字在收发数据、监听还是完全没事做，`socket` 系统调用都会分配约 3,300 字节。唉，Linux 显然是写于内存又大又便宜的年代。问问 AI 这些内存都去哪儿了：

</div>

</div>

<table><thead><tr><th><span lang="en">Struct</span><br/><span lang="zh-CN">结构体</span></th><th style="text-align:right"><code>sizeof</code></th><th><span lang="en">Description</span><br/><span lang="zh-CN">说明</span></th></tr></thead><tbody><tr><td><code>struct tcp_sock</code></td><td style="text-align:right">2240B</td><td><span lang="en">TCP state, queues, timers, sequence numbers, congestion control, retransmit and delivery bookkeeping</span><br/><span lang="zh-CN">TCP 状态、队列、定时器、序列号、拥塞控制，以及重传和交付记录</span></td></tr><tr><td><code>struct socket_alloc</code></td><td style="text-align:right">768B</td><td><span lang="en">A 128-byte <code>struct socket</code> with an embedded wait queue, plus a 608-byte sockfs inode and padding</span><br/><span lang="zh-CN">128 字节的 <code>struct socket</code>，含内嵌等待队列，外加 608 字节的 sockfs inode 和填充</span></td></tr><tr><td><code>struct file</code></td><td style="text-align:right">184B</td><td><span lang="en">Open-file operations, flags, credentials, reference count, and the pointer back to the socket</span><br/><span lang="zh-CN">打开文件的操作、标志、凭据、引用计数以及指回套接字的指针</span></td></tr><tr><td><code>struct dentry</code></td><td style="text-align:right">192B</td><td><span lang="en">The sockfs pseudo-name, inode pointer, and VFS lookup and lifetime bookkeeping</span><br/><span lang="zh-CN">sockfs 伪名称、inode 指针，以及 VFS 查询和生命周期记录</span></td></tr><tr><td><span lang="en">Total</span><br/><span lang="zh-CN">合计</span></td><td style="text-align:right">3384B</td><td></td></tr></tbody></table>

<div class="bilingual-unit">

<div lang="en">

Potato-potato, TLDR, the kernel uses that memory for many things. I was hoping to see some `buffer: [u8; 3300]`, but it doesn’t look like we can optimise much without rewriting half the kernel. It’s Sunday and I have few tokens left, so we’ll have to think instead - how can we bypass the kernel?

</div>

<div lang="zh-CN">

说来说去，简而言之，内核拿这些内存干了不少事。我本来盼着看到一个 `buffer: [u8; 3300]`，但看样子不重写半个内核就没多少优化余地。今天是周日，我的 token 又快用完了，只能自己想：怎么绕过内核？

</div>

</div>

<div class="bilingual-unit">

<div lang="en">

What are our options? Engineering wisdom tells us that if we can’t solve a task, we’re working at the wrong level of abstraction. Hm… level, level, layer. Wait a minute! We started with HTTP and went level down to TCP/IP. That reminds me of something! Mom! Mom! Where are all my university books? I NEED THEM NOW!

</div>

<div lang="zh-CN">

我们有哪些选项？工程经验说，解决不了一个问题，往往是因为抽象层次选错了。嗯……层次，层次，层。等一下！我们是从 HTTP 开始，往下走到了 TCP/IP。这让我想起了一样东西！妈！妈！我大学那些书呢？我现在就要！

</div>

</div>

<img src="/reposts/0285/osi_model.png" width="1448" height="1086" alt="OSI 模型" loading="lazy" decoding="async" />

<div class="bilingual-unit">

<div lang="en">

The OSI model is… um… something I studied at university. Yeah, that’s a good definition. We started with our app and HTTP at the `application` layer, then went down to TCP/IP at the `transport` layer. There are three more layers below that. Can we go lower to get full control and solve our RAM problem? Oh yes, that’s exactly what operating at the `network` and `data link` layers lets us do. What about going to the lowest?

</div>

<div lang="zh-CN">

OSI 模型是……呃……我大学学过的东西。嗯，这定义不错。我们从应用和 HTTP 所在的`应用`层开始，接着到了 TCP/IP 所在的`传输`层。下面还有三层。能不能再往下一层，完全掌控数据，解决内存问题？可以，这正是在`网络`层和`数据链路`层工作能带来的好处。那去最底层呢？

</div>

</div>

<img src="/reposts/0285/electricity.png" width="1624" height="332" alt="物理层" loading="lazy" decoding="async" />

<div class="bilingual-unit">

<div lang="en">

Clear.

</div>

<div lang="zh-CN">

明白了。

</div>

</div>

<div class="bilingual-unit">

<div lang="en">

Each layer wraps the data from the layer above it.

</div>

<div lang="zh-CN">

每一层都会把上一层的数据封装起来。

</div>

</div>

<link rel="stylesheet" href="/reposts/0285/diagram.css" />

<figure aria-label="Network layer encapsulation｜网络各层的封装" id="osi-layers"><table><thead><tr><th scope="col"><strong>HTTP</strong><span><span lang="en">Application · L7</span><br/><span lang="zh-CN">应用层 · L7</span></span></th><th scope="col"><strong>TCP</strong><span><span lang="en">Transport · L4</span><br/><span lang="zh-CN">传输层 · L4</span></span></th><th scope="col"><strong>IP</strong><span><span lang="en">Network · L3</span><br/><span lang="zh-CN">网络层 · L3</span></span></th><th scope="col"><strong>Ethernet</strong><span><span lang="en">Data link · L2</span><br/><span lang="zh-CN">数据链路层 · L2</span></span></th><th scope="col"><strong><span lang="en">Physical</span><br/><span lang="zh-CN">物理层</span></strong><span>L1</span></th></tr></thead><tbody><tr><td class="osi-data"><strong class="osi-message">GET /</strong></td><td class="osi-payload" data-payload="tcp"><strong><span lang="en">Payload</span><br/><span lang="zh-CN">载荷</span></strong></td><td class="osi-payload" data-payload="ip" rowspan="6"><strong><span lang="en">Payload</span><br/><span lang="zh-CN">载荷</span></strong></td><td class="osi-payload" data-payload="ethernet" rowspan="10"><strong><span lang="en">Payload</span><br/><span lang="zh-CN">载荷</span></strong></td><td aria-label="Electricity and poop" class="osi-physical" rowspan="14"><span aria-hidden="true">⚡<br/>💩</span></td></tr><tr><td class="osi-empty" rowspan="13"></td><td class="osi-field osi-tcp-field"><strong><span lang="en">Src port</span><br/><span lang="zh-CN">源端口</span></strong><span>50123</span></td></tr><tr><td class="osi-field osi-tcp-field"><strong><span lang="en">Dst port</span><br/><span lang="zh-CN">目的端口</span></strong><span>80</span></td></tr><tr><td class="osi-field osi-tcp-field"><strong><span lang="en">Seq</span><br/><span lang="zh-CN">序列号</span></strong><span>1001</span></td></tr><tr><td class="osi-field osi-tcp-field"><strong>ACK</strong><span>7001</span></td></tr><tr><td class="osi-field osi-tcp-field"><strong><span lang="en">Flags</span><br/><span lang="zh-CN">标志位</span></strong><span>ACK</span></td></tr><tr><td class="osi-empty" rowspan="8"></td><td class="osi-field osi-ip-field"><strong><span lang="en">Src IP</span><br/><span lang="zh-CN">源 IP</span></strong><span>192.0.<wbr/>2.10</span></td></tr><tr><td class="osi-field osi-ip-field"><strong><span lang="en">Dst IP</span><br/><span lang="zh-CN">目的 IP</span></strong><span>198.51.<wbr/>100.20</span></td></tr><tr><td class="osi-field osi-ip-field"><strong>TTL</strong><span>64</span></td></tr><tr><td class="osi-field osi-ip-field"><strong><span lang="en">Protocol</span><br/><span lang="zh-CN">协议</span></strong><span>6 (TCP)</span></td></tr><tr><td class="osi-empty" rowspan="4"></td><td class="osi-field osi-ethernet-field"><strong><span lang="en">Dst MAC</span><br/><span lang="zh-CN">目的 MAC</span></strong><span>02:00:00:<wbr/>00:00:fe</span></td></tr><tr><td class="osi-field osi-ethernet-field"><strong><span lang="en">Src MAC</span><br/><span lang="zh-CN">源 MAC</span></strong><span>02:00:00:<wbr/>00:00:01</span></td></tr><tr><td class="osi-field osi-ethernet-field"><strong>EtherType</strong><span>0x0800 (IPv4)</span></td></tr><tr><td class="osi-fcs"><strong>FCS</strong><span>CRC</span></td></tr></tbody></table></figure>

<div class="bilingual-unit">

<div lang="en">

TCP/IP is stateful, but everything below is stateless. None of the lower layers know or care about the payload, so nothing prevents us from sending new IP packets or even Ethernet frames with our own handcrafted binary data. We just need to reimplement the TCP and IP stack ourselves. Are there any examples? Embedded folks have solved this millions of times. The most extreme case is Adam Dunkels’s [Miniweb](https://dunkels.com/adam/miniweb/) - it combines a custom TCP/IP implementation and an HTTP server that together need only 28 bytes (B-Y-T-E-S) to work.

</div>

<div lang="zh-CN">

TCP/IP 是有状态的，下面的层则没有状态。底层既不知道载荷里是什么，也不在意，所以我们完全可以用自己构造的二进制数据发送新的 IP 包，甚至以太网帧。只需要自己重新实现 TCP 和 IP 协议栈。有例子吗？嵌入式开发者早就解决过无数次了。最极端的是 Adam Dunkels 的 [Miniweb](https://dunkels.com/adam/miniweb/)，它把定制的 TCP/IP 实现和 HTTP 服务器合在一起，总共只需要 28 字节就能工作。对，字、节。

</div>

</div>

<div class="bilingual-unit">

<div lang="en">

There are plenty of less extreme, more mature implementations, though:

</div>

<div lang="zh-CN">

还有不少没那么极端、更成熟的实现：

</div>

</div>

<div class="bilingual-unit">

<div lang="en">

- [gVisor](https://github.com/google/gvisor) essentially reimplements the whole OS, including the network stack
- [Seastar](https://github.com/scylladb/seastar) is a whole runtime with its own network stack from the amazing team behind ScyllaDB
- [lwIP](https://github.com/lwip-tcpip/lwip) is a popular C implementation of TCP/IP
- [F-Stack](https://github.com/F-Stack/f-stack) uses FreeBSD’s TCP/IP stack

</div>

<div lang="zh-CN">

- [gVisor](https://github.com/google/gvisor) 基本重写了整个操作系统，包括网络协议栈。
- [Seastar](https://github.com/scylladb/seastar) 是出色的 ScyllaDB 团队做的完整运行时，自带网络协议栈。
- [lwIP](https://github.com/lwip-tcpip/lwip) 是流行的 C 语言 TCP/IP 实现。
- [F-Stack](https://github.com/F-Stack/f-stack) 使用 FreeBSD 的 TCP/IP 协议栈。

</div>

</div>

<div class="bilingual-unit">

<div lang="en">

Go, C++, and C are nice languages (well, kinda), but they’re nowhere near as nice as our beloved Rust. So we’ll take [smoltcp](https://github.com/smoltcp-rs/smoltcp), which is purely amazing:

</div>

<div lang="zh-CN">

Go、C++ 和 C 都不错（姑且算吧），但远比不上我们心爱的 Rust。我们就选棒极了的 [smoltcp](https://github.com/smoltcp-rs/smoltcp)：

</div>

</div>

```text
>smoltcp is a standalone, event-driven TCP/IP stack that is designed for
>bare-metal, real-time systems. smoltcp does not need heap allocation at all
```

<div lang="zh-CN">

smoltcp 是独立的、事件驱动的 TCP/IP 协议栈，面向裸机实时系统而设计。

</div>

<div class="bilingual-unit">

<div lang="en">

So, `cargo add smoltcp` and call it a day? Not so fast. `smoltcp` is essentially a smart parser and can’t do I/O. How does it communicate with your network card? There are 3 ways:

</div>

<div lang="zh-CN">

所以，执行 `cargo add smoltcp` 就能收工了吗？没那么快。`smoltcp` 本质上是个聪明的解析器，本身不会做 I/O。它怎么跟网卡通信？有三种办法：

</div>

</div>

<div class="bilingual-unit">

<div lang="en">

- `TUN` is a virtual network interface that the kernel provides. It operates at the IP layer
- `TAP` is another kernel feature that operates one layer down, at the Ethernet layer
- `DPDK` lets you communicate directly with the network card using Ethernet frames, completely bypassing the kernel

</div>

<div lang="zh-CN">

- `TUN` 是内核提供的虚拟网络接口，工作在 IP 层。
- `TAP` 是内核的另一项功能，再往下一层，工作在以太网层。
- `DPDK` 让你用以太网帧直接和网卡通信，彻底绕过内核。

</div>

</div>

<div class="bilingual-unit">

<div lang="en">

`smoltcp` is kind enough to provide the first two options out of the box, and they’re easy to use.

</div>

<div lang="zh-CN">

`smoltcp` 已经贴心地内置了前两种选项，用起来也很简单。

</div>

</div>

```rust
fn main() -> std::io::Result<()> {
    let (mut device, config) = match std::env::args().nth(1).as_deref() {
        Some("tun") => (
            TunTapInterface::new("smoltun", Medium::Ip)?,
            Config::new(HardwareAddress::Ip),
        ),
        Some("tap") => (
            TunTapInterface::new("smoltap", Medium::Ethernet)?,
            Config::new(EthernetAddress([0x02, 0, 0, 0, 0, 2]).into()),
        ),
        _ => panic!("pass tun or tap"),
    };
    let mut iface = Interface::new(config, &mut device, Instant::now());
    iface.update_ip_addrs(|addrs| {
        addrs.push(IpCidr::new(IpAddress::v4(192, 0, 2, 2), 24)).unwrap();
    });
    let mut sockets = SocketSet::new(Vec::new());
    
    // Main network loop
    loop {
        let now = Instant::now();
        iface.poll(now, &mut device, &mut sockets);
        wait(device.as_raw_fd(), iface.poll_delay(now, &sockets))?;
    }
}
```

<div class="bilingual-unit">

<div lang="en">

But what about the third option, `DPDK`? When you care about latency A LOT, every syscall is a bloody wound. The syscall itself might take 500ns, and copying data from the kernel to userspace might take another 1000ns, depending on the buffer size. That sounds tiny, but for perspective: it’s common for high-frequency trading firms to saturate 400Gbs network interfaces. That means processing up to 600 million packets per second, or roughly 1.7ns per packet.

</div>

<div lang="zh-CN">

那第三个选项 `DPDK` 呢？当你极度在意延迟时，每次系统调用都像挨了一刀。系统调用本身可能花 500ns，从内核把数据复制到用户态可能再花 1,000ns，具体取决于缓冲区大小。听起来很短，但高频交易公司跑满 400Gb/s 的网口是常有的事。那意味着每秒最多要处理 6 亿个包，也就是每个包约 1.7ns。

</div>

</div>

<div class="bilingual-unit">

<div lang="en">

`DPDK` lets your program communicate directly with the hardware network card using Ethernet frames, bypassing the entire kernel network stack. You read from and write to a memory-mapped buffer without syscalls: when you want to send data - you simply write it to the buffer and you’re done; when you want to read what you’ve received - it’s already there.

</div>

<div lang="zh-CN">

`DPDK` 让程序用以太网帧直接和物理网卡通信，绕过整个内核网络协议栈。应用读写内存映射缓冲区，不需要系统调用。要发数据，直接写到缓冲区就行；要读收到的数据，它已经在那里了。

</div>

</div>

<div class="bilingual-unit">

<div lang="en">

There’s another, less obvious advantage - what happens when a new packet arrives at your network device? An interrupt fires, the CPU core stops executing your app, switches to the kernel, processes the interrupt, and then goes back to your app. Now imagine A LOT of incoming packets, so many that your app gets interrupted all the time. It has a beautiful name, `livelock`, and I guess debugging it in production is its own level of hell. `DPDK` lets you avoid all that, but there’s a cost.

</div>

<div lang="zh-CN">

还有一个没那么明显的好处。新包到达网络设备时会怎样？先触发中断，然后 CPU 核停止运行应用、切换到内核、处理中断，再回到应用。想象一下来包多到应用一直被打断的情况。它有个漂亮的名字，`活锁（livelock）`，我猜在生产环境调试这种问题自成一层地狱。`DPDK` 可以避开这些事，但有代价。

</div>

</div>

<div class="bilingual-unit">

<div lang="en">

`DPDK` works by running a busy loop that takes up an entire CPU core. It constantly moves data between memory and the network device in both directions, kinda like that:

</div>

<div lang="zh-CN">

`DPDK` 会跑一个占满整个 CPU 核的忙循环，在内存和网络设备之间不停地双向搬运数据，大致如下：

</div>

</div>

```rust
loop {
    send_from_app_memory_to_network();
    receive_from_network_to_app_memory();
}
```

<div class="bilingual-unit">

<div lang="en">

There’s another, less obvious nuance. `DPDK` requires exclusive access to the network device because it uses a driver that operates at the hardware level - two drivers can’t work with the same device at the same time. Once you enable the `DPDK` driver for your network interface… it disappears from the OS. Yep, nothing in `ifconfig`, if you enable it over SSH, you’ll lose SSH access too. I can imagine a lot of funny stories coming out of that.

</div>

<div lang="zh-CN">

还有一个不太显眼的细节。`DPDK` 使用硬件层面的驱动，需要独占网络设备。两个驱动不能同时操作同一个设备。一旦网口启用了 `DPDK` 驱动……操作系统就看不到它了。对，`ifconfig` 里也没有。要是通过 SSH 开启它，连 SSH 也会断。我已经能想象出不少有趣的故事了。

</div>

</div>

<div class="bilingual-unit">

<div lang="en">

Actually, there’s a fourth option now - Linux now has an `AF_XDP` subsystem that does something similar. It lets you bypass the kernel network stack and uses the same idea of memory-mapped buffers to get zero-copy I/O in your app. The kernel still owns the device and interrupts still happen as usual. When a new packet arrives, the kernel runs a simple eBPF filter that decides whether to send it directly to the userspace buffer, bypassing the network stack, or process it normally. That means SSH still works. `AF_XDP` supports an alternative mode, `SO_PREFER_BUSY_POLL`, which is even closer to `DPDK`: you get a busy loop with no interrupts at the cost of a CPU core. `DPDK` still beats it because it bypasses the kernel completely, but `AF_XDP` is very close (and simply easier to manage).

</div>

<div lang="zh-CN">

其实现在有第四种选项了。Linux 的 `AF_XDP` 子系统做的事情类似，也能绕过内核网络协议栈，用同样的内存映射缓冲区实现应用侧的零拷贝 I/O。设备仍由内核管理，中断照常触发。新包到达时，内核运行一个简单的 eBPF 过滤器，决定是绕过协议栈直接送进用户态缓冲区，还是照常处理。所以 SSH 还能用。`AF_XDP` 还支持 `SO_PREFER_BUSY_POLL` 模式，更接近 `DPDK`：牺牲一个 CPU 核，换来没有中断的忙循环。完全绕过内核的 `DPDK` 还是更快，不过 `AF_XDP` 已经非常接近，也更容易管理。

</div>

</div>

<div class="bilingual-unit">

<div lang="en">

To support `DPDK` and `AF_XDP` in `smoltcp`, we only need to implement the [Device trait](https://docs.rs/smoltcp/latest/smoltcp/phy/trait.Device.html) with 3 methods if we want full control. Alternatively, we can use the existing crates [rust-dpdk-net](https://github.com/youyuanwu/rust-dpdk-net) for DPDK and [xsk-rs](https://github.com/DouglasGray/xsk-rs) for `AF_XDP` to help us.

</div>

<div lang="zh-CN">

要让 `smoltcp` 支持 `DPDK` 和 `AF_XDP`，想要完全掌控的话，只需实现 [Device trait](https://docs.rs/smoltcp/latest/smoltcp/phy/trait.Device.html) 的 3 个方法。我们也可以借助现成的 crate，用 [rust-dpdk-net](https://github.com/youyuanwu/rust-dpdk-net) 接入 DPDK，用 [xsk-rs](https://github.com/DouglasGray/xsk-rs) 接入 `AF_XDP`。

</div>

</div>

<div class="bilingual-unit">

<div lang="en">

Now the final flow is:

</div>

<div lang="zh-CN">

最终流程如下：

</div>

</div>

<div class="bilingual-unit">

<div lang="en">

1. The runtime loads 15M web server guests into its memory
2. The runtime scheduler starts executing guests one by one
3. Guest syscalls are intercepted by the runtime and replaced by the `smoltcp` network stack and its adapters
4. All 15M guests start listening, each on its own address
5. The scheduler polls for incoming data from `smoltcp` adapters, wakes up a guest, makes it process the data, and switches to the next

</div>

<div lang="zh-CN">

1. 运行时将 1,500 万个 Web 服务器客体载入内存。
2. 运行时的调度器开始逐个执行客体。
3. 运行时拦截客体的系统调用，交给 `smoltcp` 协议栈和它的适配器处理。
4. 1,500 万个客体开始监听，各自绑定自己的地址。
5. 调度器轮询 `smoltcp` 适配器的入站数据，唤醒一个客体让它处理，再切换到下一个。

</div>

</div>

<div class="bilingual-unit">

<div lang="en">

And now we can finally finish the article. The kernel network stack uses up all the RAM at around 2.5M web servers, and RPS drops as we run more servers. With `smoltcp`, RAM usage grows slower - 620 bytes per idle server and around a kilobyte for an active one, we got to 16M of servers. DPDK is clearly the beast in this benchmark, with `AF_XDP` just behind it:

</div>

<div lang="zh-CN">

这回终于能写完了。使用内核网络协议栈时，大约 250 万个 Web 服务器就会耗尽内存，而且服务器越多，每秒请求数越低。使用 `smoltcp` 后，内存增长更慢，每台空闲服务器约 620 字节，每台活跃服务器约 1KB，总共跑到了 1,600 万台。这组基准里 DPDK 明显最强，`AF_XDP` 紧随其后：

</div>

</div>

<figure class="capacity-chart" id="memory-progress">
<picture class="block dark:hidden"><source media="(max-width: 1024px)" srcset="/reposts/0285/webservers-benchmark-mobile.svg"/><img alt="15 million webservers RPS vs RAM｜1,500 万台 Web 服务器的每秒响应数与内存占用" loading="lazy" src="/reposts/0285/webservers-benchmark.svg"/></picture><picture class="hidden dark:block"><source media="(max-width: 1024px)" srcset="/reposts/0285/webservers-benchmark-dark-mobile.svg"/><img alt="15 million webservers RPS vs RAM｜1,500 万台 Web 服务器的每秒响应数与内存占用" loading="lazy" src="/reposts/0285/webservers-benchmark-dark.svg"/></picture>

<figcaption>

<div class="bilingual-unit bilingual-caption">

<div lang="en">

Solid lines show mean HTTP responses per second (RPS, left axis). Dashed lines show mean peak server RAM (GiB, right axis). Blocking Linux sockets run out of memory at 2,550,000 listening TCP sockets. All four smoltcp backends reach at least ten million listeners. At 4M and 10M listeners, TUN and TAP RPS is the average of the measured RPS and the linear interpolation between neighboring measurements. The listener count uses a log scale to 10,000 and a square-root scale above it.

</div>

<div lang="zh-CN">

实线对应左轴，表示每秒 HTTP 响应数（RPS）的均值。虚线对应右轴，表示服务器峰值内存的均值（GiB）。阻塞式 Linux 套接字达到 2,550,000 个监听 TCP 套接字时耗尽内存。smoltcp 的四种后端都达到至少 1,000 万个监听端。监听数为 400 万和 1,000 万时，TUN 和 TAP 的 RPS 取实测值与相邻测量值线性插值的平均值。横轴在 10,000 及以下使用对数刻度，此后使用平方根刻度。

</div>

</div>

</figcaption>

</figure>

<div class="bilingual-unit">

<div lang="en">

Why is this so exciting? It means that by moving the network stack to userland, you can get full control on RAM usage and improve performance. And with custom runtime, you can simply run guests faster.

</div>

<div lang="zh-CN">

这事为什么令人兴奋？把网络协议栈搬到用户态，就可以完全掌控内存使用，还能提高性能。有了定制运行时，也可以让客体跑得更快。

</div>

</div>

<div class="bilingual-unit">

<div lang="en">

`Simply` is a bit of a stretch - building a proof of concept is easy. Building a compatible Linux runtime and reimplementing all the syscalls with 100% POSIX compatibility take a bit more thought. And another article.

</div>

<div lang="zh-CN">

说“可以”多少有点轻巧。做出概念验证容易，但要做出兼容的 Linux 运行时，重新实现所有系统调用，并做到 100% POSIX 兼容，就得多花点心思了。那得再写一篇文章。

</div>

</div>

## References｜参考资料

<div class="bilingual-unit">

<div lang="en">

- [https://github.com/artemyarulin/AI10M/tree/main/poc/ten-million-webservers](https://github.com/artemyarulin/AI10M/tree/main/poc/ten-million-webservers) source
- [https://medium.com/beyond-localhost/how-we-handle-15M-websocket-connections-on-a-single-server-8917c3952f59](https://medium.com/beyond-localhost/how-we-handle-15M-websocket-connections-on-a-single-server-8917c3952f59) great overview of DPDK
- [https://doc.dpdk.org/guides/index.html](https://doc.dpdk.org/guides/index.html) DPDK main documentation site
- [https://docs.kernel.org/networking/af\_xdp.html](https://docs.kernel.org/networking/af_xdp.html) AF\_XDP overview

</div>

<div lang="zh-CN">

- [实验源代码](https://github.com/artemyarulin/AI10M/tree/main/poc/ten-million-webservers)
- [DPDK 概述](https://medium.com/beyond-localhost/how-we-handle-15M-websocket-connections-on-a-single-server-8917c3952f59)
- [DPDK 官方文档](https://doc.dpdk.org/guides/index.html)
- [AF_XDP 概述](https://docs.kernel.org/networking/af_xdp.html)

</div>

</div>
