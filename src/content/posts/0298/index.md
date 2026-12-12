---
author: "Fred B. Schneider & Gregory R. Andrews"
pubDatetime: 2026-12-12T13:30:04+00:00
timezone: "UTC"
title: "Concepts for Concurrent Programming｜并发编程的概念"
contentType: "paper-translation"
area: "concurrent-programming"
lang: "zh-CN"
draft: false
featured: false
tags: ["论文", "并发编程", "程序验证", "无干扰性", "安全性"]
description: "从顺序程序的证明纲要出发，推导并发进程共享变量时的安全性证明方法。"
bilingual: true
---

<aside class="source-note">

- Fred B. Schneider & Gregory R. Andrews · [Concepts for Concurrent Programming](https://www.cs.cornell.edu/fbs/publications/concepts_espirit.pdf)
- Current Trends in Concurrency, LNCS 224, 1986, 669–716 · [DOI](https://doi.org/10.1007/BFb0027049)
- © 1986 Springer-Verlag Berlin Heidelberg · [原版 PDF](/reposts/0298/original.pdf)

</aside>

<div class="bilingual-unit"><div lang="en"><p>Fred B. Schneider¹ · Department of Computer Science · Cornell University · Ithaca, New York, U.S.A 14853</p></div><div lang="zh-CN"><p>Fred B. Schneider¹ · 康奈尔大学计算机科学系，美国纽约州伊萨卡，14853</p></div></div>

<div class="bilingual-unit"><div lang="en"><p>Gregory R. Andrews² · Department of Computer Science · University of Arizona · Tucson, Arizona, U.S.A. 85721</p></div><div lang="zh-CN"><p>Gregory R. Andrews² · 亚利桑那大学计算机科学系，美国亚利桑那州图森，85721</p></div></div>

<div class="bilingual-unit"><div lang="en"><p><strong>Abstract.</strong> Techniques for reasoning about safety properties of concurrent programs are discussed and implications for program design noted. The relationship between interference freedom and synchronization mechanisms is described. The methods are illustrated with a number of examples, including partial correctness of a bank simulation, and mutual exclusion, non-blocking, and deadlock freedom of a solution to the critical section problem.</p></div><div lang="zh-CN"><p><strong>摘要。</strong> 本文讨论推理并发程序安全性的技术，指出这些技术对程序设计的影响，阐述无干扰性与同步机制的关系。文中用若干例子说明这些方法，包括银行模拟程序的部分正确性，以及临界区问题的一种解法所具有的互斥性、非阻塞性和无死锁性。</p></div></div>

<div class="bilingual-unit"><div lang="en"><p><strong>Keywords:</strong> auxiliary variables, concurrency, condition synchronization, conditional and unconditional atomic actions, critical section problem, deadlock freedom, interference freedom, invariant, fairness, liveness property, mutual exclusion, proof outline logic, safety property, scheduling policy, synchronization.</p></div><div lang="zh-CN"><p><strong>关键词：</strong> 辅助变量、并发、条件同步、有条件和无条件原子动作、临界区问题、无死锁性、无干扰性、不变式、公平性、活性、互斥、证明纲要逻辑、安全性、调度策略、同步。</p></div></div>

<div class="bilingual-unit"><div lang="en"><p>These notes are excerpted from <em>Concurrent Programming: Centralized and Distributed</em>, by G.R. Andrews and F.B. Schneider, in preparation.</p></div><div lang="zh-CN"><p>本讲义节选自 G.R. Andrews 与 F.B. Schneider 正在撰写的《并发编程：集中式与分布式》。</p></div></div>

<div class="bilingual-unit"><div lang="en"><p>¹Supported by NSF grant DCR-8320274, a grant from the Office of Naval Research, and an IBM Faculty Development Award.</p></div><div lang="zh-CN"><p>¹ 受到美国国家科学基金会 DCR-8320274 号项目、美国海军研究办公室的一项拨款和 IBM 教师发展奖资助。</p></div></div>

<div class="bilingual-unit"><div lang="en"><p>²Supported by NSF grant DCR-8402090.</p></div><div lang="zh-CN"><p>² 受到美国国家科学基金会 DCR-8402090 号项目资助。</p></div></div>

## Contents｜目录

<table><tbody><tr><td>1</td><td><div class="bilingual-unit"><div lang="en">Concurrent Programs</div><div lang="zh-CN">并发程序</div></div></td></tr><tr><td>1.1</td><td><div class="bilingual-unit"><div lang="en">Communication and Synchronization</div><div lang="zh-CN">通信与同步</div></div></td></tr><tr><td>1.2</td><td><div class="bilingual-unit"><div lang="en">Understanding Concurrent Programs</div><div lang="zh-CN">理解并发程序</div></div></td></tr><tr><td>2</td><td><div class="bilingual-unit"><div lang="en">Notation for Sequential Programs</div><div lang="zh-CN">顺序程序的记法</div></div></td></tr><tr><td>2.1</td><td><div class="bilingual-unit"><div lang="en">Declarations and Variables</div><div lang="zh-CN">声明与变量</div></div></td></tr><tr><td>2.2</td><td><div class="bilingual-unit"><div lang="en">Statements</div><div lang="zh-CN">语句</div></div></td></tr><tr><td>3</td><td><div class="bilingual-unit"><div lang="en">Proof Outline Logic</div><div lang="zh-CN">证明纲要逻辑</div></div></td></tr><tr><td>3.1</td><td><div class="bilingual-unit"><div lang="en">Formulas and Interpretation</div><div lang="zh-CN">公式与解释</div></div></td></tr><tr><td>3.2</td><td><div class="bilingual-unit"><div lang="en">Axioms and Inference Rules</div><div lang="zh-CN">公理与推理规则</div></div></td></tr><tr><td>3.3</td><td><div class="bilingual-unit"><div lang="en">Proofs in Proof Outline Logic</div><div lang="zh-CN">证明纲要逻辑中的证明</div></div></td></tr><tr><td>3.4</td><td><div class="bilingual-unit"><div lang="en">A Simple Validity Test</div><div lang="zh-CN">一个简单的有效性检验</div></div></td></tr><tr><td>4</td><td><div class="bilingual-unit"><div lang="en">Specifying Concurrency</div><div lang="zh-CN">描述并发</div></div></td></tr><tr><td>5</td><td><div class="bilingual-unit"><div lang="en">Interference</div><div lang="zh-CN">干扰</div></div></td></tr><tr><td>6</td><td><div class="bilingual-unit"><div lang="en">Synchronization</div><div lang="zh-CN">同步</div></div></td></tr><tr><td>6.1</td><td><div class="bilingual-unit"><div lang="en">Specifying Synchronization</div><div lang="zh-CN">描述同步</div></div></td></tr><tr><td>6.2</td><td><div class="bilingual-unit"><div lang="en">Scheduling Policies</div><div lang="zh-CN">调度策略</div></div></td></tr><tr><td>6.3</td><td><div class="bilingual-unit"><div lang="en">Controlling Interference</div><div lang="zh-CN">控制干扰</div></div></td></tr><tr><td>7</td><td><div class="bilingual-unit"><div lang="en">Auxiliary Variables</div><div lang="zh-CN">辅助变量</div></div></td></tr><tr><td>7.1</td><td><div class="bilingual-unit"><div lang="en">Reasoning About the Hidden State</div><div lang="zh-CN">关于隐藏状态的推理</div></div></td></tr><tr><td>7.2</td><td><div class="bilingual-unit"><div lang="en">Example Revisited</div><div lang="zh-CN">重看前例</div></div></td></tr><tr><td>8</td><td><div class="bilingual-unit"><div lang="en">Proof Outline Invariants</div><div lang="zh-CN">证明纲要不变式</div></div></td></tr><tr><td>9</td><td><div class="bilingual-unit"><div lang="en">Verifying Safety Properties</div><div lang="zh-CN">验证安全性</div></div></td></tr><tr><td>10</td><td><div class="bilingual-unit"><div lang="en">Historical Survey</div><div lang="zh-CN">历史回顾</div></div></td></tr></tbody></table>

## 1. Concurrent Programs｜1. 并发程序

<div class="bilingual-unit"><div lang="en"><p>A <em>concurrent program</em> consists of a collection of processes and shared objects. Each process is defined by a sequential program; the shared objects allow these programs to cooperate in accomplishing some task. The processes can be implemented by <em>multiprogramming</em>, where all share a single processor and are executed one at a time in an interleaved manner, by <em>multiprocessing</em>, where each is executed on its own processor in parallel with the others, or by some combination of these approaches. The shared objects can be implemented in shared memory or might simply be a computer-communications network.</p></div><div lang="zh-CN"><p>一个并发程序由一组进程和共享对象组成。每个进程由一个顺序程序定义，共享对象使这些程序能协作完成某项任务。进程可以用多道程序设计实现，此时所有进程共享一个处理器，以交错的方式一次执行一个进程；也可以用多处理实现，此时每个进程各自在自己的处理器上与其他进程并行执行；还可以把这两种方法结合起来。共享对象可以在共享内存中实现，也可以仅仅是一个计算机通信网络。</p></div></div>

<div class="bilingual-unit"><div lang="en"><p>Operating systems are among the best known examples of concurrent programs. An operating system manages execution of user tasks and controls processors and input/output devices that operate in parallel. Consequently, it has a natural specification as a concurrent program, with a separate process controlling each user task and hardware resource. And, like any large system, an operating system must be organized so that it can be understood and modified. Structuring a system as a collection of processes and shared objects has proved to be an effective way to achieve this.</p></div><div lang="zh-CN"><p>操作系统是人们最熟悉的并发程序之一。操作系统管理用户任务的执行，控制并行工作的处理器和输入输出设备。因此，很自然地可以把它描述成一个并发程序，每项用户任务和每种硬件资源各由一个单独的进程控制。而且，如同任何大型系统一样，操作系统也必须组织得便于理解和修改。实践证明，把系统组织成一组进程和共享对象是实现这一目标的有效方法。</p></div></div>

<div class="bilingual-unit"><div lang="en"><p>Concurrent programs are not the sole province of those who design operating systems, however. They are useful whenever an application involves real or apparent parallelism, as the following examples show.</p></div><div lang="zh-CN"><p>不过，并发程序并非操作系统设计者所独有。只要应用涉及真正的或表面上的并行，并发程序就有用，下面的例子说明了这一点。</p></div></div>

<div class="bilingual-unit"><div lang="en"><p>• In order for a database system to service many terminals in a timely manner, transactions are processed concurrently. Implementing transactions so that they function correctly despite other transactions manipulating the database is a concurrent programming problem.</p></div><div lang="zh-CN"><p>• 为了让数据库系统及时为众多终端提供服务，事务要并发处理。如何实现事务，使得即使其他事务也在操作数据库，它们仍能正确工作，这是一个并发编程问题。</p></div></div>

<div class="bilingual-unit"><div lang="en"><p>• The availability of inexpensive microprocessors has made possible construction of computing systems that previously were not economically feasible. For example, such systems are being employed to control nuclear reactors, chemical plants, and aircraft. The programs for these applications frequently are concurrent programs.</p></div><div lang="zh-CN"><p>• 廉价微处理器的问世，使得建造过去在经济上不可行的计算系统成为可能。例如，人们正在用这样的系统控制核反应堆、化工厂和飞机。这些应用的程序常常是并发程序。</p></div></div>

<div class="bilingual-unit"><div lang="en"><p>• Computer networks are becoming widespread. Such networks consist of a collection of processors interconnected by communications lines. The protocols that enable processors to exchange data are concurrent programs.</p></div><div lang="zh-CN"><p>• 计算机网络正日益普及。这样的网络由一组通过通信线路互连的处理器组成。使处理器能够交换数据的协议就是并发程序。</p></div></div>

### 1.1. Communication and Synchronization｜1.1. 通信与同步

<div class="bilingual-unit"><div lang="en"><p>In order to cooperate, processes must communicate and synchronize. Communication allows one process to influence execution of another and can be accomplished using shared variables or message passing. When shared variables are used, a process writes to a variable that is read by another process; when message passing is used, a process sends a message to another process. Both modes of communication involve a delay between the sending of a piece of information and its receipt. This delay has profound consequences because information obtained by a process can reflect a past state of the sender. Orchestrating cooperation among processes when the exact state of the system is unavailable can make designing a concurrent program rather difficult.</p></div><div lang="zh-CN"><p>为了协作，进程必须通信和同步。通信使一个进程可以影响另一个进程的执行，可以通过共享变量或消息传递来实现。使用共享变量时，一个进程写一个变量，另一个进程读这个变量；使用消息传递时，一个进程向另一个进程发送消息。在两种通信方式中，一条信息从发出到收到之间都存在延迟。这一延迟影响深远，因为一个进程获得的信息可能反映的是发送者过去的状态。在无法获知系统确切状态的情况下组织进程间的协作，会使并发程序的设计相当困难。</p></div></div>

<div class="bilingual-unit"><div lang="en"><p>To communicate, one process sets the state of a shared object and the other reads it. This works only if the shared object is read after it has been written—reading the object before it is written can return a meaningful, but erroneous, value. Thus, communication between asynchronous processes cannot occur without synchronization. Two forms of synchronization are useful in concurrent programs. The first, <em>mutual exclusion</em>, involves grouping actions into critical sections that are never interleaved during execution, thereby ensuring that inconsistent states of a given process are not visible to other processes. The second form, <em>condition synchronization</em>, delays a process until the system state satisfies some specified condition. Both forms of synchronization restrict interleavings of processes. Mutual exclusion restricts interleavings by eliminating control points in a process; condition synchronization restricts interleavings by causing a process to be delayed at a given control point.</p></div><div lang="zh-CN"><p>为了通信，一个进程设置共享对象的状态，另一个进程读取它。只有先写后读才行；在写入之前读取对象，可能得到一个有意义但错误的值。因此，异步进程之间没有同步就无法通信。并发程序中有两种有用的同步形式。第一种是互斥，即把动作组成临界区，这些临界区在执行期间决不交错，从而保证一个进程的不一致状态对其他进程不可见。第二种是条件同步，即让一个进程延迟，直到系统状态满足某个规定的条件。两种同步形式都限制了进程的交错。互斥通过消除进程中的控制点来限制交错；条件同步通过使进程在某个给定的控制点上延迟来限制交错。</p></div></div>

<div class="bilingual-unit"><div lang="en"><p>A simple example illustrates these types of synchronization. Communication between a sender process and receiver process is often implemented using a shared buffer. The sender writes into the buffer; the receiver reads from the buffer. Mutual exclusion is used to ensure that a partially written message is not read—access to the buffer by the sender and receiver is made mutually exclusive. Condition synchronization is used to ensure that a message is not overwritten or read twice—the sender is prevented from writing into the buffer until the last message written has been read, and the receiver is prevented from rereading the buffer until a new message has been written.</p></div><div lang="zh-CN"><p>用一个简单的例子来说明这两种同步。发送进程和接收进程之间的通信常用共享缓冲区实现。发送者写入缓冲区，接收者从缓冲区读取。互斥用来保证不会读到只写了一部分的消息，即让发送者和接收者互斥地访问缓冲区。条件同步用来保证一条消息不会被覆盖或读两次，即在上一次写入的消息被读走之前，不让发送者写入缓冲区；在写入新消息之前，不让接收者再次读取缓冲区。</p></div></div>

### 1.2. Understanding Concurrent Programs｜1.2. 理解并发程序

<div class="bilingual-unit"><div lang="en"><p>A program <em>state</em> associates a value with each variable. Variables include those explicitly defined by the programmer and those, like the program counter for each process, that are hidden. Execution of a sequential program results in a sequence of <em>atomic actions</em>, each of which transforms the state indivisibly. Execution of a concurrent program results in an interleaving of the sequences of atomic actions for each component process and can be viewed as a <em>history</em></p></div><div lang="zh-CN"><p>程序状态给每个变量关联一个值。变量既包括程序员显式定义的变量，也包括各个进程的程序计数器之类的隐藏变量。顺序程序的执行产生一个原子动作序列，每个动作都不可分割地变换状态。并发程序的执行产生各组成进程的原子动作序列的一种交错，可以把它看作一段历史</p></div></div>

```text
     α₁    α₂        αᵢ    αᵢ₊₁
s₀   →  s₁  →  · · ·  →  sᵢ  →  · · ·
```

<div class="bilingual-unit"><div lang="en"><p>where the sᵢ’s denote states, the αᵢ’s denote atomic actions, and the sequence α₁α₂… is an interleaving of the sequences of atomic actions resulting from execution of the processes. Note that even multiprocessing can be modeled in this way; the effects of executing a set of atomic actions in parallel is equivalent to executing them in some arbitrary, serial order, because the state transformation caused by an atomic action is indivisible and therefore cannot be affected by atomic actions executed in parallel with it.</p></div><div lang="zh-CN"><p>其中各 sᵢ 表示状态，各 αᵢ 表示原子动作，序列 α₁α₂… 是执行各进程所产生的原子动作序列的一种交错。注意，即使是多处理也可以这样建模；并行执行一组原子动作的效果，等价于按某个任意的串行次序执行这些动作，因为原子动作引起的状态变换不可分割，所以不会受与它并行执行的原子动作的影响。</p></div></div>

<div class="bilingual-unit"><div lang="en"><p>In order to describe a history, it suffices to use either the sequence of states or the initial state s₀ and the sequence of atomic actions. Given a sequence of states, we can construct the sequence of atomic actions by looking at the program counters in pairs of adjacent states to see which atomic action was scheduled between them; given a sequence of atomic actions, we simulate execution to obtain the sequence of states.</p></div><div lang="zh-CN"><p>要描述一段历史，只需给出状态序列，或者给出初始状态 s₀ 和原子动作序列。给定一个状态序列，可以查看每对相邻状态中的程序计数器，找出其间调度了哪个原子动作，从而构造出原子动作序列；给定一个原子动作序列，可以模拟执行，得到状态序列。</p></div></div>

<div class="bilingual-unit"><div lang="en"><p>There is good reason to prefer sequences of states to sequences of actions. Given a state, it is possible to determine the set of possible future states. We can determine which atomic actions are eligible for execution by looking at the values of the program counters in the state, and we can determine what each atomic action will do by looking at the values of variables. Thus, in a formalism based on sequences of states, only the last element in a sequence is needed to determine possible next states in the sequence. The future is defined by the present. In a formalism based on sequences of atomic actions, a state is defined by a sequence of atomic actions that leave the system in that state. Therefore, a sequence of atomic actions is required to determine possible next atomic actions in the sequence. This can be notationally burdensome, to say the least.</p></div><div lang="zh-CN"><p>选用状态序列而不用动作序列是很有理由的。给定一个状态，就能确定未来可能的状态集合。查看该状态中各程序计数器的值，就能确定哪些原子动作有执行资格；查看变量的值，就能确定每个原子动作会做什么。因此，在以状态序列为基础的形式体系中，只需要序列的最后一个元素就能确定序列中下一个可能的状态。未来由现在定义。在以原子动作序列为基础的形式体系中，一个状态由使系统处于该状态的一个原子动作序列定义。因此，要确定序列中下一个可能的原子动作，就需要一个原子动作序列。往轻里说，这也会使记法变得繁琐。</p></div></div>

<div class="bilingual-unit"><div lang="en"><p>The effect of executing a concurrent program is defined by a set of histories, each history corresponding to one possible interleaving of the sequences of atomic actions that result from execution of its processes. For all but trivial concurrent programs, this set is apt to be quite large—so large that it might be impossible to enumerate, much less inspect, each of its elements in order to ascertain aspects of the behavior of the program. Therefore, the approach we will take for developing and analyzing concurrent programs is based on the use of abstraction; it is sometimes called <em>assertional reasoning</em>. Instead of enumerating sets of sequences of states, we characterize the elements (histories) in the set by describing their properties of interest. Instead of enumerating program states, we use <em>assertions</em>—formulas of predicate logic—to characterize sets of states. Finally, use of a <em>programming logic</em> allows programs to be understood as implementing a relation between assertions, rather than as an object that is executed.</p></div><div lang="zh-CN"><p>并发程序的执行效果由一个历史集合定义，每段历史对应于其各进程执行所产生的原子动作序列的一种可能交错。除了极简单的并发程序外，这个集合往往相当大，大到为了弄清程序行为的某些方面，可能连逐个枚举其中的元素也做不到，更不用说逐一检查了。因此，我们将采用的并发程序开发和分析方法以抽象为基础，有时称为断言推理。对于状态序列的集合，我们通过描述所关心的性质来刻画集合中的元素（历史），省去枚举。对于程序状态，我们用断言，即谓词逻辑公式，来刻画状态集合，也省去枚举。最后，借助程序逻辑，可以把程序理解成对断言之间某种关系的实现，不必把它看作一个被执行的对象。</p></div></div>

<div class="bilingual-unit"><div lang="en"><p>When reasoning about concurrent programs, only properties that concern <em>all</em> executions of the program are of interest. This rules out properties that are described using “sometimes”, such as “the program sometimes terminates”. In practice, one is rarely interested in a program that exhibits desired behavior only sometimes, so this is not a real limitation. It also rules out properties of the program’s structure, such as the number of modules or lines of code, but then these can be checked in other ways (e.g. by a compiler).</p></div><div lang="zh-CN"><p>对并发程序作推理时，我们只关心涉及程序所有执行的性质。这就排除了用“有时”描述的性质，例如“程序有时终止”。实际上，人们很少会对仅仅有时表现出期望行为的程序感兴趣，所以这算不上真正的限制。程序结构的性质也被排除了，例如模块数或代码行数，不过这些可以用其他方法检查（例如用编译器）。</p></div></div>

<div class="bilingual-unit"><div lang="en"><p>Any property of all executions of a concurrent program can be formulated in terms of safety and liveness.</p></div><div lang="zh-CN"><p>并发程序的所有执行所具有的任何性质，都可以用安全性和活性来表述。</p></div></div>

<div class="bilingual-unit"><div lang="en"><p>(1.1) <strong>Safety.</strong> A <em>safety property</em> asserts that nothing “bad” happens throughout execution.</p></div><div lang="zh-CN"><p>（1.1）<strong>安全性。</strong> 安全性断言，在整个执行期间不会发生任何“坏事”。</p></div></div>

<div class="bilingual-unit"><div lang="en"><p>(1.2) <strong>Liveness.</strong> A <em>liveness property</em> asserts that something “good” eventually does happen.</p></div><div lang="zh-CN"><p>（1.2）<strong>活性。</strong> 活性断言，某件“好事”最终确实会发生。</p></div></div>

<div class="bilingual-unit"><div lang="en"><p>For example, the property that a program always produces the correct answer can be formulated using one safety property and one liveness property. The safety property is that the program never terminates with the wrong answer—terminating with the wrong answer is the “bad thing”. The liveness property is that the program eventually does terminate—termination is the “good thing”. We might also desire that a program generate answers in a timely manner. This is also a safety property, where the “bad thing” is that the clock (an hidden variable) has a certain value and the program counter (also an hidden variable) has not reached the statement that generates the answer.</p></div><div lang="zh-CN"><p>例如，程序总能给出正确答案这一性质，可以用一条安全性质和一条活性性质来表述。安全性质是程序绝不会带着错误答案终止，带着错误答案终止就是“坏事”。活性性质是程序最终确实会终止，终止就是“好事”。我们也许还希望程序及时给出答案。这也是一个安全性质，其中的“坏事”是时钟（一个隐藏变量）已经到了某个值，而程序计数器（也是一个隐藏变量）还没有到达产生答案的语句。</p></div></div>

<div class="bilingual-unit"><div lang="en"><p>The key attribute of safety properties is that once the proscribed “bad thing” happens, no subsequent execution can cause the safety property to hold. On the other hand, the key attribute of liveness properties is that no partial execution is irremediable: it always remains possible for the “good thing” to occur during subsequent execution.</p></div><div lang="zh-CN"><p>安全性的关键特征是，一旦被禁止的“坏事”发生，随后的任何执行都不能使该安全性质成立。另一方面，活性的关键特征是，没有哪一段部分执行是无可补救的；在以后的执行中，“好事”总有可能发生。</p></div></div>

## 2. Notation for Sequential Programs｜2. 顺序程序的记法

<div class="bilingual-unit"><div lang="en"><p>A program consists of <em>declarations</em> followed by <em>statements</em>. Declarations define variables and associate a data type, and perhaps an initial value, with each; statements change the values of variables.</p></div><div lang="zh-CN"><p>程序由声明和随后的语句组成。声明定义变量，给每个变量关联一个数据类型，也可能关联一个初值；语句改变变量的值。</p></div></div>

### 2.1. Declarations and Variables｜2.1. 声明与变量

<div class="bilingual-unit"><div lang="en"><p>The syntax of a declaration in our programming notation is:</p></div><div lang="zh-CN"><p>在我们的程序记法中，声明的语法如下。</p></div></div>

```text
var i̅d̅₁ : type₁;  · · ·  i̅d̅ₙ : typeₙ
```

<div class="bilingual-unit"><div lang="en"><p>Each i̅d̅ᵢ is a list of identifiers separated by commas and each typeᵢ denotes a data type.</p></div><div lang="zh-CN"><p>每个 i̅d̅ᵢ 都是一个用逗号分隔的标识符列表，每个 typeᵢ 都表示一个数据类型。</p></div></div>

<div class="bilingual-unit"><div lang="en"><p>Simple data types, like integers and booleans are denoted simply by giving their names. An array data type is specified using</p></div><div lang="zh-CN"><p>对于整数、布尔值等简单数据类型，只需给出名称即可表示。数组数据类型用下面的形式指定。</p></div></div>

```text
array[lb₁ .. ub₁,  · · ·  lbₙ .. ubₙ] of type
```

<div class="bilingual-unit"><div lang="en"><p>where type can be any data type and each subscript specifier lbᵢ .. ubᵢ gives the range of permissible subscript values for the iᵗʰ dimension of the array. If lbᵢ&gt;ubᵢ then no subscript values are permissible for that dimension and the array is empty. Examples of array declarations are</p></div><div lang="zh-CN"><p>其中 type 可以是任何数据类型，每个下标说明符 lbᵢ .. ubᵢ 给出数组第 i 维允许的下标值范围。如果 lbᵢ &gt; ubᵢ，那么该维上没有允许的下标值，数组为空。数组声明举例如下。</p></div></div>

```text
var a, b : array[1..n] of integer;
    matrix : array[1..rows, 1..cols] of boolean
```

<div class="bilingual-unit"><div lang="en"><p>which define a and b to be one-dimensional arrays of integers and matrix to be a two-dimensional array of booleans. To shorten array declarations, we place the range specifiers immediately after the variable name and omit the keywords array and of. Thus, the above array declarations would be shortened to</p></div><div lang="zh-CN"><p>这里把 a 和 b 定义为一维整数数组，把 matrix 定义为二维布尔数组。为了缩短数组声明，我们把范围说明符紧接在变量名后面，略去关键字 array 和 of。这样，上面的数组声明可以简写为</p></div></div>

```text
var a[1..n], b[1..n] : integer;
    matrix[1..rows, 1..cols] : booleans.
```

<div class="bilingual-unit"><div lang="en"><p>To refer to an individual element of an array, the variable name is given, followed by an expression enclosed in brackets. For example, a[1], b[i+j], and matrix[rows, j+k] refer to elements of the arrays declared above.</p></div><div lang="zh-CN"><p>要引用数组中的一个元素，可以给出变量名，后面跟一个用方括号括起来的表达式。例如，a[1]、b[i+j] 和 matrix[rows, j+k] 引用的都是上面声明的数组中的元素。</p></div></div>

<div class="bilingual-unit"><div lang="en"><p>Variables can be initialized by using the optional initial clause. An initial clause follows the data type in a declaration and specifies the value of each identifier that precedes it. For example,</p></div><div lang="zh-CN"><p>可以用可选的 initial 子句初始化变量。initial 子句跟在声明中的数据类型之后，指定前面每个标识符的值。例如，</p></div></div>

```text
var i, j : integer initial 1, 1;
```

<div class="bilingual-unit"><div lang="en"><p>specifies that i and j are initialized to 1.</p></div><div lang="zh-CN"><p>指定把 i 和 j 都初始化为 1。</p></div></div>

### 2.2. Statements｜2.2. 语句

<div class="bilingual-unit"><div lang="en"><p>Execution of the skip statement has no effect on any program variable, but terminates promptly. Its syntax is:</p></div><div lang="zh-CN"><p>执行 skip 语句对任何程序变量都没有影响，但会立即终止。其语法为</p></div></div>

```text
skip
```

<div class="bilingual-unit"><div lang="en"><p>Execution of the assignment statement</p></div><div lang="zh-CN"><p>赋值语句</p></div></div>

```text
x₁, x₂, …, xₙ := e₁, e₂, …, eₙ
```

<div class="bilingual-unit"><div lang="en"><p>where the <em>targets</em> of the assignment x₁, …, xₙ agree in number and data type with expressions e₁, …, eₙ, is performed as follows. The values of any expressions in the targets are computed. (An expression can appear in a target that denotes an element of a composite variable. For example, the target x[e] denotes an element of array x, and the value of e must be computed to determine which one.) Then, the values of e₁, …, eₙ are computed. Finally, x₁ is set to the value computed for e₁, then x₂ is set to the value computed for e₂, and so on. If any of the xᵢ is undefined (e.g. xᵢ is an array reference x[e] and the value of e is outside the range of permissible subscripts) or any of the eᵢ is undefined (e.g. evaluating a/b with b = 0), then the assignment statement does not terminate.</p></div><div lang="zh-CN"><p>的赋值目标 x₁, …, xₙ 在数目和数据类型上与表达式 e₁, …, eₙ 一致，执行过程如下。先计算各目标中任何表达式的值。（表示复合变量中一个元素的目标里可以出现表达式。例如，目标 x[e] 表示数组 x 的一个元素，必须计算 e 的值才能确定是哪一个。）再计算 e₁, …, eₙ 的值。最后，把 x₁ 设为算出的 e₁ 的值，然后把 x₂ 设为算出的 e₂ 的值，依此类推。如果某个 xᵢ 无定义（例如 xᵢ 是一个数组引用 x[e]，而 e 的值超出允许的下标范围），或者某个 eᵢ 无定义（例如 b = 0 时对 a/b 求值），那么赋值语句就不终止。</p></div></div>

<div class="bilingual-unit"><div lang="en"><p>This form of assignment statement is called the <em>multiple assignment</em> because it allows the value of more than one variable to be changed at a time. It is more elegant than the <em>single-assignment</em> statement found in most programming notations. For example,</p></div><div lang="zh-CN"><p>这种形式的赋值语句称为多重赋值，因为它允许一次改变多个变量的值。它比大多数程序记法中的单一赋值语句更为简洁。例如，</p></div></div>

```text
x, y := y, x
```

<div class="bilingual-unit"><div lang="en"><p>interchanges the values of x and y. When single-assignment statements are used, three assignments and an additional variable are required.</p></div><div lang="zh-CN"><p>交换 x 和 y 的值。如果用单一赋值语句，就需要三次赋值和一个额外的变量。</p></div></div>

<div class="bilingual-unit"><div lang="en"><p>The statement composition operator “;” allows two statements to be combined to form a new one. The new statement is executed by executing the first and, when (and if) it terminates, executing the second. For example, sequential execution of S₁ followed by S₂ is specified by</p></div><div lang="zh-CN"><p>语句组合运算符“;”可以把两条语句合成一条新语句。执行新语句时，先执行第一条，并在它终止时（如果它终止的话）执行第二条。例如，先执行 S₁ 再执行 S₂ 的顺序执行写为</p></div></div>

```text
S₁; S₂.
```

<div class="bilingual-unit"><div lang="en"><p>The syntax of the if statement is</p></div><div lang="zh-CN"><p>if 语句的语法为</p></div></div>

```text
if G₁ → S₁ ▯ G₂ → S₂ ▯ … ▯ Gₙ → Sₙ fi
```

<div class="bilingual-unit"><div lang="en"><p>where each <em>guard</em> Gᵢ is a boolean-valued expression and each Sᵢ is a statement. Execution of the if proceeds as follows. If no guard is <em>true</em>, then the if does not terminate. Otherwise, one of the <em>guarded statements</em>³ Gᵢ → Sᵢ where Gᵢ is <em>true</em> is selected, and Sᵢ is executed.</p></div><div lang="zh-CN"><p>其中每个卫式 Gᵢ 是一个布尔值表达式，每个 Sᵢ 是一条语句。if 的执行过程如下。如果没有卫式为真，if 就不终止。否则，从 Gᵢ 为真的卫式语句³ Gᵢ → Sᵢ 中选出一条，并执行 Sᵢ。</p></div></div>

<div class="bilingual-unit"><div lang="en"><p>³In the literature, these are sometimes called <em>guarded commands</em>.</p></div><div lang="zh-CN"><p>³ 在文献中，这些有时称为卫式命令。</p></div></div>

<div class="bilingual-unit"><div lang="en"><p>Unlike the other statements discussed thus far, the if is <em>non-deterministic</em>—its execution may not be completely determined by the state in which it is started. This is because it is unspecified which guarded statement among those with true guards is actually selected for execution, and more than one guard might be true. An advantage of using non-deterministic control structures is that they do not force the programmer to overspecify a computation. For example, in</p></div><div lang="zh-CN"><p>与此前讨论的其他语句不同，if 具有非确定性，其执行可能并不完全由开始时的状态决定。这是因为，卫式为真的卫式语句可能有多条，究竟选择哪一条来执行并没有规定。使用非确定性控制结构有一个好处，就是不强求程序员对计算作出过多规定。例如，</p></div></div>

```text
if x≤y → maxval := y ▯ x≥y → maxval := x fi
```

<div class="bilingual-unit"><div lang="en"><p>which sets maxval to the maximum of x and y, either of the guarded statements can be selected when x = y.</p></div><div lang="zh-CN"><p>把 maxval 设为 x 和 y 中较大的值。当 x = y 时，两条卫式语句任选其一即可。</p></div></div>

<div class="bilingual-unit"><div lang="en"><p>The do statement is used to specify iteration. Whereas in an if one guarded statement with a true guard is selected and executed, in a do, this process is repeated until all the guards are false. Execution of</p></div><div lang="zh-CN"><p>do 语句用来规定迭代。在 if 中，选择并执行一条卫式为真的卫式语句；在 do 中，这个过程反复进行，直至所有卫式都为假。执行</p></div></div>

```text
do G₁ → S₁ ▯ G₂ → S₂ ▯ … ▯ Gₙ → Sₙ od
```

<div class="bilingual-unit"><div lang="en"><p>proceeds by performing the following, until no longer possible: Select a guarded statement Gᵢ → Sᵢ where Gᵢ is <em>true</em>, and execute Sᵢ. Different guards might be true on different iterations, and therefore a different statement might be selected for execution in each iteration. Note that do is non-deterministic if two or more guarded statements have true guards at the beginning of some iteration.</p></div><div lang="zh-CN"><p>时，反复进行下列操作，直到无法继续为止：选择一条 Gᵢ 为真的卫式语句 Gᵢ → Sᵢ，执行 Sᵢ。不同的迭代中可能有不同的卫式为真，因此每次迭代都可能选出不同的语句执行。注意，如果某次迭代开始时有两条或更多卫式语句的卫式为真，do 就具有非确定性。</p></div></div>

<div class="bilingual-unit"><div lang="en"><p>An example program written in our notation is given in Figure 2.1. The program stores in t the sum of the values in array b[0..n−1], assuming n≥0.</p></div><div lang="zh-CN"><p>图 2.1 给出了一个用我们的记法写的示例程序。在 n≥0 的假设下，该程序把数组 b[0..n−1] 中各值之和存入 t。</p></div></div>

```text
var t, i, b[0..n−1] : integer;
t, i := 0, 0;
do i≠n → t, i := t+b[i], i+1 od
```

<div class="bilingual-unit"><div lang="en"><p><strong>Figure 2.1. Summing Elements of an Array</strong></p></div><div lang="zh-CN"><p><strong>图 2.1. 数组元素求和</strong></p></div></div>

## 3. Proof Outline Logic｜3. 证明纲要逻辑

<div class="bilingual-unit"><div lang="en"><p>Recall from §1.2 that the behavior of a program is described by a set of histories. Each history contains a sequence of states corresponding to a particular execution of the program. Computing the set of histories for a program is often an intractable task. Fortunately, we are usually interested only in establishing that the histories all satisfy some given property, rather than in the details of each history. Such reasoning can be accomplished using a programming logic to derive properties of program histories directly from the program text.</p></div><div lang="zh-CN"><p>回想第 1.2 节，程序的行为由一个历史集合描述。每段历史包含一个状态序列，对应于程序的一次特定执行。计算程序的历史集合往往是一个难以处理的问题。幸而我们通常只关心能否确定所有历史都满足某个给定的性质，无须关心每段历史的细节。可以借助程序逻辑直接从程序文本推导出程序历史的性质，来完成这样的推理。</p></div></div>

### 3.1. Formulas and Interpretation｜3.1. 公式与解释

<div class="bilingual-unit"><div lang="en"><p>Proof Outline Logic is a programming logic for reasoning about safety properties. It is an extension of Predicate Logic, and thus contains all the formulas, axioms, and inference rules of Predicate Logic. In addition, it contains formulas called <em>proof outlines</em> of the form</p></div><div lang="zh-CN"><p>证明纲要逻辑是一种用来推理安全性的程序逻辑。它是谓词逻辑的扩展，因而包含谓词逻辑的所有公式、公理和推理规则。此外，它还包含一些称为证明纲要的公式，其形式为</p></div></div>

```text
PO: {P} Ŝ {Q}
```

<div class="bilingual-unit"><div lang="en"><p>where PO is an optional label, Ŝ is an <em>annotated program</em>—a program S in which each statement is preceded and followed by zero or more assertions—and P and Q are <em>assertions</em>. Assertions are Predicate Logic formulas and describe the program state at various points during execution. Thus, a formula of Proof Outline Logic describes the initial, final, and possibly some intermediate states of a program.</p></div><div lang="zh-CN"><p>其中 PO 是可选的标号，Ŝ 是带注解的程序，即在每条语句之前和之后各有零个或多个断言的程序 S，P 和 Q 是断言。断言是谓词逻辑公式，描述执行过程中各点的程序状态。因此，证明纲要逻辑的一个公式描述程序的初始状态、最终状态，也可能描述某些中间状态。</p></div></div>

<div class="bilingual-unit"><div lang="en"><p>In proof outline PO above, P is called the <em>precondition</em>, denoted by pre(PO), and Q is called the <em>postcondition</em>, denoted by post(PO). In addition, the assertion immediately preceding a statement S′ in PO is considered the precondition of S′, denoted by pre<sub>PO</sub>(S′), and the assertion immediately following S′ is considered the postcondition of S′ and denoted by post<sub>PO</sub>(S′). When the subscript PO is clear from the context, it is omitted. This terminology is illustrated in the following example proof outlines, not all of which are theorems of Proof Outline Logic:</p></div><div lang="zh-CN"><p>在上面的证明纲要 PO 中，P 称为前置条件，记为 pre(PO)，Q 称为后置条件，记为 post(PO)。此外，PO 中紧靠语句 S′ 之前的断言视为 S′ 的前置条件，记为 pre<sub>PO</sub>(S′)，紧靠 S′ 之后的断言视为 S′ 的后置条件，记为 post<sub>PO</sub>(S′)。上下文已清楚表明下标 PO 时便省去它。下面几个证明纲要的例子说明了这些术语，它们并不全是证明纲要逻辑的定理。</p></div></div>

```text
PO1: {x=0 ∧ y=3} skip {x=21 ∧ y=3}

PO2: {x=X}
     if x≥0 → {x≥0} skip {x=abs(X)}
     ▯  x≤0 → x := −x {x≥0} {x=abs(X)}
     fi
     {x=abs(X)}
```

<div class="bilingual-unit"><div lang="en"><p>In them, we have:</p></div><div lang="zh-CN"><p>在这些例子中，我们有</p></div></div>

```text
pre(PO1)           ≡ x=0 ∧ y=3
post(PO1)          ≡ x=21 ∧ y=3
pre_PO1(skip)      ≡ x=0 ∧ y=3
post_PO1(skip)     ≡ x=21 ∧ y=3

pre(PO2)           ≡ x=X
post(PO2)          ≡ x=abs(X)
pre_PO2(skip)      ≡ x≥0
post_PO2(skip)     ≡ x=abs(X)
pre_PO2(x := −x)   ≡ undefined
post_PO2(x := −x)  ≡ x≥0
```

<div class="bilingual-unit"><div lang="en"><p>To give a formal interpretation to proof outlines, we distinguish between two types of free variables.⁴ <em>Logical variables</em> are designated, free variables in assertions and do not appear in program statements. In these notes, logical variables are typeset using uppercase roman letters. All other free variables are called <em>program variables</em>. In PO1 and PO2 above, X is a logical variable; x and y are program variables. Program variables obtain their values from the state. Logical variables do not; instead they are implicitly universally quantified over the entire proof outline. This permits the following</p></div><div lang="zh-CN"><p>为了给出证明纲要的形式解释，我们区分两类自由变量。⁴ 逻辑变量是断言中指定的自由变量，不出现在程序语句中。本讲义用大写正体拉丁字母排印逻辑变量。其他所有自由变量都称为程序变量。在上面的 PO1 和 PO2 中，X 是逻辑变量，x 和 y 是程序变量。程序变量从状态取得其值。逻辑变量则不然，它们在整个证明纲要上隐含地受全称量化。由此可以给出以下解释。</p></div></div>

<div class="bilingual-unit"><div lang="en"><p>⁴In addition to free variables, assertions can contain bound variables in quantified expressions.</p></div><div lang="zh-CN"><p>⁴ 除了自由变量，断言还可以在量化表达式中包含约束变量。</p></div></div>

<div class="bilingual-unit"><div lang="en"><p>(3.1) <strong>Interpretation for Proof Outlines.</strong> Let v̄ be a list of values, one for each of the logical variables. For a state s, let A(v̄, s) denote the value of assertion A with every logical variable replaced by its value from v̄ and every program variable replaced by its value from state s.</p></div><div lang="zh-CN"><p>（3.1）<strong>证明纲要的解释。</strong> 设 v̄ 是一个值的列表，每个逻辑变量对应一个值。给定状态 s，用 A(v̄, s) 表示把断言 A 中的每个逻辑变量替换为它在 v̄ 中的值、每个程序变量替换为它在状态 s 中的值后所得的值。</p></div></div>

<div class="bilingual-unit"><div lang="en"><p>The interpretation of a proof outline</p></div><div lang="zh-CN"><p>证明纲要</p></div></div>

```text
PO: {P} Ŝ {Q}
```

<div class="bilingual-unit"><div lang="en"><p>is that for all v̄, if execution of annotated program Ŝ is started in some state s at the statement following any assertion A (including P or Q) in PO and A(v̄, s)=<em>true</em>, then if the state is s′ when the next assertion A′ in PO is encountered, A′(v̄, s′)=<em>true</em>. □</p></div><div lang="zh-CN"><p>的解释是，对所有 v̄，如果带注解的程序 Ŝ 从某一状态 s 开始，在 PO 中任一断言 A（包括 P 或 Q）之后的语句处开始执行，并且 A(v̄, s)=true，那么，若遇到 PO 中的下一个断言 A′ 时状态为 s′，就有 A′(v̄, s′)=true。□</p></div></div>

<div class="bilingual-unit"><div lang="en"><p>This interpretation of proof outlines is based on <em>partial correctness</em>, which is a safety property requiring that a program never reaches a “wrong” state when started in a “right” state. In this case, a “right” state is one that satisfies an assertion—usually, but not always—the precondition of the proof outline; a “wrong” state is one that does not satisfy an assertion encountered during execution—usually, but not always—the postcondition of the proof outline. Notice that partial correctness does not stipulate that the program terminates or that any given assertion is actually reached.</p></div><div lang="zh-CN"><p>证明纲要的这种解释以部分正确性为基础。部分正确性是一个安全性质，要求程序从“正确”状态开始时永远不会到达“错误”状态。在这里，“正确”状态是满足某个断言的状态，这个断言通常是证明纲要的前置条件，但并非总是如此；“错误”状态是不满足执行期间遇到的某个断言的状态，这个断言通常是证明纲要的后置条件，但也并非总是如此。注意，部分正确性没有规定程序一定终止，也没有规定实际执行一定到达任何给定的断言。</p></div></div>

### 3.2. Axioms and Inference Rules｜3.2. 公理与推理规则

<div class="bilingual-unit"><div lang="en"><p>In addition to the axioms and inference rules of Predicate Logic, Proof Outline Logic has one axiom or inference rule for each type of statement, as well as some statement-independent inference rules. Each rule is defined so that it is sound with respect to interpretation of proof outlines (3.1) and the operational semantics of our programming notation.</p></div><div lang="zh-CN"><p>除了谓词逻辑的公理和推理规则外，证明纲要逻辑对每种语句各有一条公理或推理规则，还有一些与语句无关的推理规则。每条规则的定义都使它相对于证明纲要的解释（3.1）和我们的程序记法的操作语义是可靠的。</p></div></div>

<div class="bilingual-unit"><div lang="en"><p>The skip Axiom is simple, since skip has no effect on any program or logical variable.</p></div><div lang="zh-CN"><p>skip 公理很简单，因为 skip 对任何程序变量或逻辑变量都没有影响。</p></div></div>

<div class="bilingual-unit"><div lang="en"><p>(3.2) <strong>skip Axiom:</strong> {P} skip {P}</p></div><div lang="zh-CN"><p>（3.2）<strong>skip 公理：</strong> {P} skip {P}</p></div></div>

<div class="bilingual-unit"><div lang="en"><p>The axiom states that anything about the program and logical variables that holds before executing skip also holds after it has terminated.</p></div><div lang="zh-CN"><p>这条公理说的是，关于程序变量和逻辑变量，凡是在执行 skip 之前成立的，在它终止之后也成立。</p></div></div>

<div class="bilingual-unit"><div lang="en"><p>To understand the Assignment Axiom, consider a multiple-assignment x̄ := ē where x̄ is a list x₁, x₂, …, xₙ of identifiers (i.e. not elements of arrays) and ē is a list e₁, e₂, …, eₙ of expressions. If execution of this multiple assignment does not terminate, then the axiom is valid for any choice of postcondition P. If execution terminates, then its only effect is to change the value denoted by each target xᵢ to that of the value denoted by the corresponding expression eᵢ before execution was begun. Thus, to be able to conclude that P is <em>true</em> when the multiple assignment terminates, execution must begin in a state in which the assertion obtained by replacing each occurrence of xᵢ in P by eᵢ holds. This means that if <math><msubsup><mi>P</mi><mi>ē</mi><mi>x̄</mi></msubsup></math> is <em>true</em> before the multiple assignment is executed and execution terminates, then P will be <em>true</em> of the resulting state. Thus, we have the</p></div><div lang="zh-CN"><p>为了理解赋值公理，考虑多重赋值 x̄ := ē，其中 x̄ 是标识符的列表 x₁, x₂, …, xₙ（即不含数组元素），ē 是表达式列表 e₁, e₂, …, eₙ。如果这个多重赋值的执行不终止，那么无论选什么后置条件 P，公理都有效。如果执行终止，它唯一的效果是把每个目标 xᵢ 表示的值改为相应表达式 eᵢ 在执行开始前所表示的值。因此，要断定多重赋值终止时 P 为真，执行就必须从满足如下断言的状态开始：该断言由 P 中每一处出现的 xᵢ 替换成 eᵢ 而得。这意味着，如果执行多重赋值之前 <math><msubsup><mi>P</mi><mi>ē</mi><mi>x̄</mi></msubsup></math> 为真，并且执行终止，那么 P 对所得状态为真。因此我们有</p></div></div>

<div class="bilingual-unit"><div lang="en"><p>(3.3) <strong>Assignment Axiom:</strong> {<math><msubsup><mi>P</mi><mi>ē</mi><mi>x̄</mi></msubsup></math>} x̄ := ē {P}.</p></div><div lang="zh-CN"><p>（3.3）<strong>赋值公理：</strong> {<math><msubsup><mi>P</mi><mi>ē</mi><mi>x̄</mi></msubsup></math>} x̄ := ē {P}。</p></div></div>

<div class="bilingual-unit"><div lang="en"><p>A proof outline for the composition of two statements can be derived from proof outlines for each of its components.</p></div><div lang="zh-CN"><p>两条语句组合的证明纲要可以由其各个组成部分的证明纲要推导出来。</p></div></div>

<div class="bilingual-unit"><div lang="en"><p>(3.4) <em>Statement Composition Rule</em>:</p></div><div lang="zh-CN"><p>（3.4）<strong>语句组合规则</strong></p></div></div>

```text
    {P} Ŝ₁ {Q},   {Q} Ŝ₂ {R}
    ─────────────────────────
         {P} Ŝ₁; {Q} Ŝ₂ {R}
```

<div class="bilingual-unit"><div lang="en"><p>When executing S₁; S₂, anything that is true when S₁ terminates will hold when S₂ starts. From the first hypothesis of the Statement Composition Rule, we conclude that if execution is started at the beginning of S₁ in a state satisfying P then every assertion in Ŝ₁ encountered during execution will be <em>true</em>. Thus, if S₁ terminates, Q will be <em>true</em>. From the second hypothesis, we conclude that if execution of S₂ is begun in a state satisfying Q, then every assertion in Ŝ₂ encountered during execution will be <em>true</em>, and if S₂ terminates, R will hold. Therefore, if S₁; S₂ is started in a state satisfying P, then every assertion in Ŝ₁; {Q} Ŝ₂ encountered will be <em>true</em>, and the Statement Composition Rule is sound.</p></div><div lang="zh-CN"><p>执行 S₁; S₂ 时，凡是 S₁ 终止时为真的，在 S₂ 开始时都成立。由语句组合规则的第一个假设可知，如果在满足 P 的状态下从 S₁ 的开头开始执行，则执行期间遇到的 Ŝ₁ 中的每个断言都为真。因此，若 S₁ 终止，Q 就为真。由第二个假设可知，如果 S₂ 从满足 Q 的状态开始执行，则遇到的 Ŝ₂ 中的每个断言都为真，并且如果 S₂ 终止，R 就成立。因此，如果 S₁; S₂ 从满足 P 的状态开始执行，则遇到的 Ŝ₁; {Q} Ŝ₂ 中的每个断言都为真，语句组合规则是可靠的。</p></div></div>

<div class="bilingual-unit"><div lang="en"><p>Execution of if ensures that a statement Sᵢ is executed only when its guard Gᵢ is <em>true</em>. Thus, if the if is executed in a state satisfying P, then P ∧ Gᵢ will hold just before Sᵢ is executed. Knowing that under these circumstances every assertion in Ŝᵢ encountered will be <em>true</em>—due to the iᵗʰ hypothesis of the rule—is sufficient to establish that Q will hold should the if terminate. Thus, we have</p></div><div lang="zh-CN"><p>if 的执行保证，只有卫式 Gᵢ 为真时，语句 Sᵢ 才会执行。因此，如果在满足 P 的状态下执行 if，那么就在执行 Sᵢ 之前 P ∧ Gᵢ 成立。由规则的第 i 个假设可知，这种情况下遇到的 Ŝᵢ 中的每个断言都为真，这就足以确立如果 if 终止，Q 就成立。因此我们有</p></div></div>

<div class="bilingual-unit"><div lang="en"><p>(3.5) <strong>if</strong> <em>Rule</em>:</p></div><div lang="zh-CN"><p>（3.5）<strong>if 规则</strong></p></div></div>

```text
            {P∧G₁} Ŝ₁ {Q},  …,  {P∧Gₙ} Ŝₙ {Q}
───────────────────────────────────────────────────────────
{P} if G₁ → {P∧G₁} Ŝ₁ {Q} ▯ ··· ▯ Gₙ → {P∧Gₙ} Ŝₙ {Q} fi {Q}
```

<div class="bilingual-unit"><div lang="en"><p>The inference rule for do is based on a <em>loop invariant</em>—an assertion that holds both before and after every iteration of a loop.</p></div><div lang="zh-CN"><p>do 的推理规则以循环不变式为基础。循环不变式是在循环的每次迭代前后都成立的断言。</p></div></div>

<div class="bilingual-unit"><div lang="en"><p>(3.6) <strong>do</strong> <em>Rule</em>:</p></div><div lang="zh-CN"><p>（3.6）<strong>do 规则</strong></p></div></div>

```text
{I∧G₁} Ŝ₁ {I},  …,  {I∧Gₙ} Ŝₙ {I}
─────────────────────────────────
      {I}
      do G₁ → {I∧G₁} Ŝ₁ {I}
       ▯  · · ·
       ▯ Gₙ → {I∧Gₙ} Ŝₙ {I}
      od
      {I ∧ ¬G₁ ∧ … ∧ ¬Gₙ}
```

<div class="bilingual-unit"><div lang="en"><p>The hypotheses of the rule require that if execution of Sᵢ is begun in a state in which I and Gᵢ are <em>true</em>, every assertion in Ŝᵢ encountered will hold, and if execution terminates, I will again be <em>true</em>. Hence, if a do statement is executed starting in a state satisfying I, then every assertion encountered in Ŝᵢ will hold, and I will be <em>true</em> at the beginning and end of each iteration. Thus, I will hold if the do terminates. The do terminates when no guard is true, so ¬G₁ ∧ … ∧ ¬Gₙ will also hold at that time. Therefore, the inference rule is sound with respect to the interpretation of proof outlines (3.1) and the execution of do.</p></div><div lang="zh-CN"><p>规则的假设要求，如果 Sᵢ 从 I 和 Gᵢ 为真的状态开始执行，那么遇到的 Ŝᵢ 中的每个断言都成立，而且如果执行终止，I 会再次为真。因而，如果从满足 I 的状态开始执行一条 do 语句，则遇到的 Ŝᵢ 中的每个断言都成立，且每次迭代开始和结束时 I 都为真。于是，若 do 终止，I 就成立。do 在没有卫式为真时终止，所以那时 ¬G₁ ∧ … ∧ ¬Gₙ 也成立。因此，相对于证明纲要的解释（3.1）和 do 的执行，这条推理规则是可靠的。</p></div></div>

<div class="bilingual-unit"><div lang="en"><p>The Rule of Consequence allows the precondition of a proof outline to be strengthened and the postcondition to be weakened, based on deductions possible in Predicate Logic.</p></div><div lang="zh-CN"><p>后果规则允许依据谓词逻辑中可以作出的推导，加强证明纲要的前置条件、减弱其后置条件。</p></div></div>

<div class="bilingual-unit"><div lang="en"><p>(3.7) <em>Rule of Consequence</em>:</p></div><div lang="zh-CN"><p>（3.7）<strong>后果规则</strong></p></div></div>

```text
P′ ⇒ P,   {P} Ŝ {Q},   Q ⇒ Q′
─────────────────────────────
      {P′}{P} Ŝ {Q}{Q′}
```

<div class="bilingual-unit"><div lang="en"><p>Hypothesis {P} Ŝ {Q} requires that every assertion in Ŝ encountered during execution holds and that Q is true if S terminates. If P holds whenever P′ does, which is the case if P′ ⇒ P, then every assertion encountered during execution will hold if S is begun in a state satisfying P′. Thus, Q will be true should S terminate, so {P′}{P} Ŝ {Q} is valid. Similarly, from Q ⇒ Q′, whenever Q is true, so is Q′. Therefore, if S terminates and Q is true, Q′ will also hold, and the conclusion of the rule follows.</p></div><div lang="zh-CN"><p>假设 {P} Ŝ {Q} 要求，执行期间遇到的 Ŝ 中的每个断言都成立，并且如果 S 终止，Q 就为真。如果每当 P′ 成立时 P 都成立（P′ ⇒ P 时正是如此），那么当 S 从满足 P′ 的状态开始时，执行中遇到的每个断言都成立。因此，若 S 终止，Q 就为真，所以 {P′}{P} Ŝ {Q} 有效。类似地，根据 Q ⇒ Q′，只要 Q 为真，Q′ 也为真。因此，如果 S 终止且 Q 为真，Q′ 也会成立，规则的结论随之得出。</p></div></div>

<div class="bilingual-unit"><div lang="en"><p>The Rule of Consequence is the only way to introduce adjacent assertions in a theorem of Proof Outline Logic, and therefore a pair of adjacent assertions {A} {A′} in a proof outline always means A ⇒ A′. Since hypotheses of the Rule of Consequence involve theorems of Predicate Logic, which is incomplete, Proof Outline Logic is incomplete. Proof Outline Logic, however, is <em>relatively complete</em> with respect to Predicate Logic. Failure to prove a valid formula in Proof Outline Logic must be attributed to the inabilities of the prover or to valid but unprovable formulas in Predicate Logic, rather than to a weakness in the axioms or inference rules of Proof Outline Logic.</p></div><div lang="zh-CN"><p>要在证明纲要逻辑的定理中引入相邻的断言，唯一的办法就是使用后果规则。因此，证明纲要中的一对相邻断言 {A} {A′} 总是意味着 A ⇒ A′。由于后果规则的假设涉及谓词逻辑的定理，而谓词逻辑是不完备的，因此证明纲要逻辑也不完备。不过，相对于谓词逻辑，证明纲要逻辑是完备的。如果不能证明证明纲要逻辑中的一个有效公式，原因必定在于证明者能力不足，或者谓词逻辑中存在有效而不可证的公式，不能归结为证明纲要逻辑的公理或推理规则有缺陷。</p></div></div>

<div class="bilingual-unit"><div lang="en"><p>The Logical Variable Rule allows a logical variable to be renamed or replaced by a specific value.⁵</p></div><div lang="zh-CN"><p>逻辑变量规则允许把逻辑变量改名，或用某个特定的值替换它。⁵</p></div></div>

<div class="bilingual-unit"><div lang="en"><p>(3.8) <em>Logical Variable Rule</em>:</p></div><div lang="zh-CN"><p>（3.8）<strong>逻辑变量规则</strong></p></div></div>

<div class="bilingual-unit"><div lang="en"><p><span style="display:inline-block;max-width:100%"><span style="display:block;border-bottom:1px solid currentColor;text-align:left">{P} Ŝ {Q},<br>X a logical variable,<br>Y a constant or a logical variable</span><span style="display:block;text-align:center">{<math><msubsup><mi>P</mi><mi>Y</mi><mi>X</mi></msubsup></math>} <math><msubsup><mi>Ŝ</mi><mi>Y</mi><mi>X</mi></msubsup></math> {<math><msubsup><mi>Q</mi><mi>Y</mi><mi>X</mi></msubsup></math>}</span></span></p></div><div lang="zh-CN"><p><span style="display:inline-block;max-width:100%"><span style="display:block;border-bottom:1px solid currentColor;text-align:left">{P} Ŝ {Q}，<br>X 是逻辑变量，<br>Y 是常量或逻辑变量</span><span style="display:block;text-align:center">{<math><msubsup><mi>P</mi><mi>Y</mi><mi>X</mi></msubsup></math>} <math><msubsup><mi>Ŝ</mi><mi>Y</mi><mi>X</mi></msubsup></math> {<math><msubsup><mi>Q</mi><mi>Y</mi><mi>X</mi></msubsup></math>}</span></span></p></div></div>

<div class="bilingual-unit"><div lang="en"><p>The soundness of this rule is based on the interpretation of proof outlines, where a logical variable X becomes a bound variable whose scope is the entire proof outline.</p></div><div lang="zh-CN"><p>这条规则的可靠性基于证明纲要的解释，在这种解释中，逻辑变量 X 成为一个作用域遍及整个证明纲要的约束变量。</p></div></div>

<div class="bilingual-unit"><div lang="en"><p>⁵Even though logical variables cannot appear in program statements, they can appear in the assertions in an annotated program. This explains the reason for substituting Y for X in Ŝ of the conclusion of the Logical Variable Rule.</p></div><div lang="zh-CN"><p>⁵ 虽然逻辑变量不能出现在程序语句中，却可以出现在带注解的程序中的断言里。这就说明了为什么要在逻辑变量规则的结论的 Ŝ 中用 Y 替换 X。</p></div></div>

<div class="bilingual-unit"><div lang="en"><p>The Deletion Rule allows assertions in the annotated program of a proof outline to be deleted.</p></div><div lang="zh-CN"><p>删除规则允许删除证明纲要中带注解的程序里的断言。</p></div></div>

<div class="bilingual-unit"><div lang="en"><p>(3.9) <em>Deletion Rule</em>: Let Ŝ′ be the result of deleting one or more assertions from annotated program Ŝ.</p></div><div lang="zh-CN"><p>（3.9）<strong>删除规则：</strong> 设 Ŝ′ 是从带注解的程序 Ŝ 中删除一个或多个断言所得的结果。</p></div></div>

```text
{P} Ŝ  {Q}
──────────
{P} Ŝ′ {Q}
```

<div class="bilingual-unit"><div lang="en"><p>To see that the rule is sound, notice that every assertion in Ŝ′ also appears in Ŝ and if an assertion encountered in Ŝ is true, then that assertion, if present in Ŝ′, must also be true when encountered.</p></div><div lang="zh-CN"><p>要看出这条规则的可靠性，只须注意 Ŝ′ 中的每个断言也都在 Ŝ 中出现；若在 Ŝ 中遇到的一个断言为真，那么如果它在 Ŝ′ 中也出现，遇到它时它也必定为真。</p></div></div>

<div class="bilingual-unit"><div lang="en"><p>We will frequently be concerned with a special class of proof outlines, called <em>triples</em>, that contain only two assertions: a single precondition and a single postcondition. The Deletion Rule provides a way to infer a triple {P} S {Q} from a proof outline {P} Ŝ {Q}.</p></div><div lang="zh-CN"><p>我们经常要用到一类特殊的证明纲要，称为<strong>三元组</strong>。它只含两个断言，一个前置条件和一个后置条件。利用删除规则，可以从证明纲要 {P} Ŝ {Q} 推出三元组 {P} S {Q}。</p></div></div>

<div class="bilingual-unit"><div lang="en"><p>The Conjunction and Disjunction Rules (3.10) and (3.11) allow proof outlines for the same program with assertions in corresponding positions to be combined into a single proof outline. Given two proof outlines for a program S, PO1(S) and PO2(S), in which a precondition (postcondition) for each statement S′ appears in PO1(S) if and only if a precondition (postcondition) for S′ appears in PO2(S), define PO1(S) <span style="display:inline-flex;vertical-align:middle;justify-content:center;align-items:center;border:1px solid currentColor;border-radius:50%;width:0.84em;height:0.84em">∧</span> PO2(S) to be the proof outline obtained by taking the point-wise conjunction of corresponding assertions in PO1(S) and PO2(S).⁶ For example, given</p></div><div lang="zh-CN"><p>合取规则 (3.10) 和析取规则 (3.11) 使我们可以把同一程序中断言位置相互对应的多个证明纲要合成一个证明纲要。给定程序 S 的两个证明纲要 PO1(S) 和 PO2(S)。对于每条语句 S′，其前置条件（后置条件）出现在 PO1(S) 中，当且仅当其前置条件（后置条件）也出现在 PO2(S) 中。把 PO1(S) 和 PO2(S) 中相应的断言逐点取合取，所得的证明纲要定义为 PO1(S) <span style="display:inline-flex;vertical-align:middle;justify-content:center;align-items:center;border:1px solid currentColor;border-radius:50%;width:0.84em;height:0.84em">∧</span> PO2(S)。⁶ 例如，给定</p></div></div>

```text
PO1: {x=5} x := x+1;  {x=6} y := y+1 {x=6}
PO2: {y=2} x := x+1;  {y=2} y := y+1 {y=3}
```

<div class="bilingual-unit"><div lang="en"><p>then PO1 <span style="display:inline-flex;vertical-align:middle;justify-content:center;align-items:center;border:1px solid currentColor;border-radius:50%;width:0.84em;height:0.84em">∧</span> PO2 is:</p></div><div lang="zh-CN"><p>则 PO1 <span style="display:inline-flex;vertical-align:middle;justify-content:center;align-items:center;border:1px solid currentColor;border-radius:50%;width:0.84em;height:0.84em">∧</span> PO2 为</p></div></div>

```text
{x=5 ∧ y=2} x := x+1; {x=6 ∧ y=2} y := y+1 {x=6 ∧ y=3}
```

<div class="bilingual-unit"><div lang="en"><p>The following Conjunction Rule states that PO1(S) <span style="display:inline-flex;vertical-align:middle;justify-content:center;align-items:center;border:1px solid currentColor;border-radius:50%;width:0.84em;height:0.84em">∧</span> PO2(S) can be inferred from PO1(S) and PO2(S).</p></div><div lang="zh-CN"><p>下面的合取规则表明，可以由 PO1(S) 和 PO2(S) 推出 PO1(S) <span style="display:inline-flex;vertical-align:middle;justify-content:center;align-items:center;border:1px solid currentColor;border-radius:50%;width:0.84em;height:0.84em">∧</span> PO2(S)。</p></div></div>

<div class="bilingual-unit"><div lang="en"><p>(3.10) <em>Conjunction Rule</em>:</p></div><div lang="zh-CN"><p>（3.10）<strong>合取规则</strong></p></div></div>

<p><span style="display:inline-grid;max-width:100%;text-align:center"><span style="border-bottom:1px solid currentColor;padding-block:0.25em">PO1(S),　PO2(S)</span><span style="padding-block:0.25em">PO1(S) <span style="display:inline-flex;vertical-align:middle;justify-content:center;align-items:center;border:1px solid currentColor;border-radius:50%;width:0.84em;height:0.84em">∧</span> PO2(S)</span></span></p>

<div class="bilingual-unit"><div lang="en"><p>If execution is started at a statement S′ in S with pre<sub>PO1 <span style="display:inline-flex;vertical-align:middle;justify-content:center;align-items:center;border:1px solid currentColor;border-radius:50%;width:0.84em;height:0.84em">∧</span> PO2</sub>(S′)=<em>true</em> then by construction both pre<sub>PO1</sub>(S′) and pre<sub>PO2</sub>(S′) will hold. By the hypotheses, every subsequent assertion in both PO1 and PO2 will hold when encountered. Thus, by construction, every subsequent assertion in PO1 <span style="display:inline-flex;vertical-align:middle;justify-content:center;align-items:center;border:1px solid currentColor;border-radius:50%;width:0.84em;height:0.84em">∧</span> PO2 will hold when encountered, and the rule is sound.</p></div><div lang="zh-CN"><p>如果从 S 中的语句 S′ 开始执行时 pre<sub>PO1 <span style="display:inline-flex;vertical-align:middle;justify-content:center;align-items:center;border:1px solid currentColor;border-radius:50%;width:0.84em;height:0.84em">∧</span> PO2</sub>(S′)=true，那么按构造，pre<sub>PO1</sub>(S′) 和 pre<sub>PO2</sub>(S′) 都成立。由各个前提可知，以后在 PO1 和 PO2 中遇到的每个断言都会在遇到时成立。因此按构造，PO1 <span style="display:inline-flex;vertical-align:middle;justify-content:center;align-items:center;border:1px solid currentColor;border-radius:50%;width:0.84em;height:0.84em">∧</span> PO2 中随后遇到的每个断言也都会在遇到时成立，故这条规则是可靠的。</p></div></div>

<div class="bilingual-unit"><div lang="en"><p>Define PO1(S) <span style="display:inline-flex;vertical-align:middle;justify-content:center;align-items:center;border:1px solid currentColor;border-radius:50%;width:0.84em;height:0.84em">∨</span> PO2(S) to be the proof outline that results from the point-wise disjunction of corresponding assertions in PO1(S) and PO2(S). The Disjunction Rule allows PO1(S) <span style="display:inline-flex;vertical-align:middle;justify-content:center;align-items:center;border:1px solid currentColor;border-radius:50%;width:0.84em;height:0.84em">∨</span> PO2(S) to be inferred from PO1(S) and PO2(S).</p></div><div lang="zh-CN"><p>把 PO1(S) 和 PO2(S) 中相应的断言逐点取析取，所得的证明纲要定义为 PO1(S) <span style="display:inline-flex;vertical-align:middle;justify-content:center;align-items:center;border:1px solid currentColor;border-radius:50%;width:0.84em;height:0.84em">∨</span> PO2(S)。用析取规则可以由 PO1(S) 和 PO2(S) 推出 PO1(S) <span style="display:inline-flex;vertical-align:middle;justify-content:center;align-items:center;border:1px solid currentColor;border-radius:50%;width:0.84em;height:0.84em">∨</span> PO2(S)。</p></div></div>

<div class="bilingual-unit"><div lang="en"><p>(3.11) <em>Disjunction Rule</em>:</p></div><div lang="zh-CN"><p>（3.11）<strong>析取规则</strong></p></div></div>

<p><span style="display:inline-grid;max-width:100%;text-align:center"><span style="border-bottom:1px solid currentColor;padding-block:0.25em">PO1(S),　PO2(S)</span><span style="padding-block:0.25em">PO1(S) <span style="display:inline-flex;vertical-align:middle;justify-content:center;align-items:center;border:1px solid currentColor;border-radius:50%;width:0.84em;height:0.84em">∨</span> PO2(S)</span></span></p>

<div class="bilingual-unit"><div lang="en"><p>To see that this rule is sound, suppose execution is started at a statement S′ in S with the state satisfying pre<sub>PO1 <span style="display:inline-flex;vertical-align:middle;justify-content:center;align-items:center;border:1px solid currentColor;border-radius:50%;width:0.84em;height:0.84em">∨</span> PO2</sub>(S′). By construction, this means that either pre<sub>PO1</sub>(S′) or pre<sub>PO2</sub>(S′) must hold. If pre<sub>PO1</sub>(S′) holds, then by the first hypothesis we conclude that the disjunct from PO1 will hold in next assertion in PO1 <span style="display:inline-flex;vertical-align:middle;justify-content:center;align-items:center;border:1px solid currentColor;border-radius:50%;width:0.84em;height:0.84em">∨</span> PO2 that is encountered. The second case follows in the same way from the other hypothesis. Thus, the inference rule is sound.</p></div><div lang="zh-CN"><p>为说明这条规则是可靠的，假定从 S 中的语句 S′ 开始执行时，状态满足 pre<sub>PO1 <span style="display:inline-flex;vertical-align:middle;justify-content:center;align-items:center;border:1px solid currentColor;border-radius:50%;width:0.84em;height:0.84em">∨</span> PO2</sub>(S′)。按构造，这意味着 pre<sub>PO1</sub>(S′) 或 pre<sub>PO2</sub>(S′) 必有一个成立。如果 pre<sub>PO1</sub>(S′) 成立，那么由第一个前提可知，接下来在 PO1 <span style="display:inline-flex;vertical-align:middle;justify-content:center;align-items:center;border:1px solid currentColor;border-radius:50%;width:0.84em;height:0.84em">∨</span> PO2 中遇到的断言里，来自 PO1 的那个析取项将成立。第二种情形可从另一个前提以同样的方式推出。因此这条推理规则是可靠的。</p></div></div>

<div class="bilingual-unit"><div lang="en"><p>⁶Thus, for each statement S′ in S: pre<sub>PO1(S) <span style="display:inline-flex;vertical-align:middle;justify-content:center;align-items:center;border:1px solid currentColor;border-radius:50%;width:0.84em;height:0.84em">∧</span> PO2(S)</sub>(S′) = pre<sub>PO1</sub>(S′) ∧ pre<sub>PO2</sub>(S′) and post<sub>PO1(S) <span style="display:inline-flex;vertical-align:middle;justify-content:center;align-items:center;border:1px solid currentColor;border-radius:50%;width:0.84em;height:0.84em">∧</span> PO2(S)</sub>(S′) = post<sub>PO1</sub>(S′) ∧ post<sub>PO2</sub>(S′).</p></div><div lang="zh-CN"><p>⁶ 因此，对 S 中每条语句 S′，都有 pre<sub>PO1(S) <span style="display:inline-flex;vertical-align:middle;justify-content:center;align-items:center;border:1px solid currentColor;border-radius:50%;width:0.84em;height:0.84em">∧</span> PO2(S)</sub>(S′) = pre<sub>PO1</sub>(S′) ∧ pre<sub>PO2</sub>(S′)，且 post<sub>PO1(S) <span style="display:inline-flex;vertical-align:middle;justify-content:center;align-items:center;border:1px solid currentColor;border-radius:50%;width:0.84em;height:0.84em">∧</span> PO2(S)</sub>(S′) = post<sub>PO1</sub>(S′) ∧ post<sub>PO2</sub>(S′)。</p></div></div>

<div class="bilingual-unit"><div lang="en"><p>Tables 3.1 and 3.2 summarize the axioms and inference rules of Proof Outline Logic.</p></div><div lang="zh-CN"><p>表 3.1 和表 3.2 汇总了证明纲要逻辑的公理和推理规则。</p></div></div>

### 3.3. Proofs in Proof Outline Logic｜3.3. 证明纲要逻辑中的证明

<div class="bilingual-unit"><div lang="en"><p>Since a proof in Proof Outline Logic is merely a sequence of proof outlines and Predicate Logic formulas, where each is an axiom or can be derived from previous lines by using inference rules, the logic provides a mechanical way to check partial correctness properties of programs. In the following, we illustrate the use of Proof Outline Logic by proving partial correctness of the program of Figure 2.1. We prove that if the program is started in a state where 0≤n holds and execution terminates, then t will contain the sum of the values in b[0] through b[n−1].⁷</p></div><div lang="zh-CN"><p>证明纲要逻辑中的一个证明，不过是由证明纲要和谓词逻辑公式组成的序列，其中每一项或者是公理，或者能用推理规则从前面若干行推导出来。因此，这种逻辑提供了一种机械地检验程序部分正确性的方法。下面，我们通过证明图 2.1 中程序的部分正确性，说明证明纲要逻辑的用法。我们要证明，如果程序从 0≤n 成立的状态开始执行，且执行终止，那么 t 中将存有从 b[0] 到 b[n−1] 的各个值之和。⁷</p></div></div>

<table><tbody><tr><th scope="row"><span lang="en"><strong>skip</strong> <em>Axiom</em>:</span><br><span lang="zh-CN"><strong>skip 公理</strong></span></th><td>{P} <strong>skip</strong> {P}</td></tr><tr><th scope="row"><span lang="en"><em>Assignment Axiom</em>:</span><br><span lang="zh-CN"><strong>赋值公理</strong></span></th><td>{<math><msubsup><mi>P</mi><mi>ē</mi><mi>x̄</mi></msubsup></math>} x̄ := ē {P}</td></tr><tr><th scope="row"><span lang="en"><em>Statement Composition Rule</em>:</span><br><span lang="zh-CN"><strong>语句组合规则</strong></span></th><td><span style="display:inline-grid;max-width:100%;text-align:center"><span style="border-bottom:1px solid currentColor;padding-block:0.25em">{P} Ŝ₁ {Q},　{Q} Ŝ₂ {R}</span><span style="padding-block:0.25em">{P} Ŝ₁; {Q} Ŝ₂ {R}</span></span></td></tr><tr><th scope="row"><span lang="en"><strong>if</strong> <em>Rule</em>:</span><br><span lang="zh-CN"><strong>if 规则</strong></span></th><td><span style="display:inline-grid;max-width:100%;text-align:center"><span style="border-bottom:1px solid currentColor;padding-block:0.25em">{P ∧ G₁} Ŝ₁ {Q},　⋯　{P ∧ Gₙ} Ŝₙ {Q}</span><span style="padding-block:0.25em">{P}<br><strong>if</strong> G₁ → {P ∧ G₁} Ŝ₁ {Q}<br>▯　⋯<br>▯ Gₙ → {P ∧ Gₙ} Ŝₙ {Q}<br><strong>fi</strong><br>{Q}</span></span></td></tr><tr><th scope="row"><span lang="en"><strong>do</strong> <em>Rule</em>:</span><br><span lang="zh-CN"><strong>do 规则</strong></span></th><td><span style="display:inline-grid;max-width:100%;text-align:center"><span style="border-bottom:1px solid currentColor;padding-block:0.25em">{I ∧ G₁} Ŝ₁ {I},　⋯　{I ∧ Gₙ} Ŝₙ {I}</span><span style="padding-block:0.25em">{I}<br><strong>do</strong> G₁ → {I ∧ G₁} Ŝ₁ {I}<br>▯　⋯<br>▯ Gₙ → {I ∧ Gₙ} Ŝₙ {I}<br><strong>od</strong><br>{I ∧ ¬G₁ ∧ … ∧ ¬Gₙ}</span></span></td></tr></tbody></table>

<div class="bilingual-unit bilingual-caption"><div lang="en"><p><strong>Table 3.1. Proof Outline Logic: Axioms and Inference Rules for Statements</strong></p></div><div lang="zh-CN"><p><strong>表 3.1　证明纲要逻辑的语句的公理和推理规则</strong></p></div></div>

<table><tbody><tr><th scope="row"><span lang="en"><em>Rule of Consequence</em>:</span><br><span lang="zh-CN"><strong>后果规则</strong></span></th><td><span style="display:inline-grid;max-width:100%;text-align:center"><span style="border-bottom:1px solid currentColor;padding-block:0.25em">P′ ⇒ P,　{P} Ŝ {Q},　Q ⇒ Q′</span><span style="padding-block:0.25em">{P′}{P} Ŝ {Q}{Q′}</span></span></td></tr><tr><th scope="row"><span lang="en"><em>Logical Variable Rule</em>:</span><br><span lang="zh-CN"><strong>逻辑变量规则</strong></span></th><td><span style="display:inline-grid;max-width:100%;text-align:center"><span style="border-bottom:1px solid currentColor;padding-block:0.25em">{P} Ŝ {Q},<br><span lang="en">X a logical variable,<br>Y a constant or a logical variable</span><br><span lang="zh-CN">X 是逻辑变量，<br>Y 是常量或逻辑变量</span></span><span style="padding-block:0.25em">{<math><msubsup><mi>P</mi><mi>Y</mi><mi>X</mi></msubsup></math>} <math><msubsup><mi>Ŝ</mi><mi>Y</mi><mi>X</mi></msubsup></math> {<math><msubsup><mi>Q</mi><mi>Y</mi><mi>X</mi></msubsup></math>}</span></span></td></tr><tr><th scope="row"><span lang="en"><em>Deletion Rule</em>:</span><br><span lang="zh-CN"><strong>删除规则</strong></span></th><td><span lang="en">Let Ŝ′ be the result of deleting one or more assertions from annotated program Ŝ. Then,</span><br><span lang="zh-CN">令 Ŝ′ 为从带注解的程序 Ŝ 中删去一个或多个断言所得的结果。则有</span><br><span style="display:inline-grid;max-width:100%;text-align:center"><span style="border-bottom:1px solid currentColor;padding-block:0.25em">{P} Ŝ {Q}</span><span style="padding-block:0.25em">{P} Ŝ′ {Q}</span></span></td></tr><tr><th scope="row"><span lang="en"><em>Conjunction Rule</em>:</span><br><span lang="zh-CN"><strong>合取规则</strong></span></th><td><span style="display:inline-grid;max-width:100%;text-align:center"><span style="border-bottom:1px solid currentColor;padding-block:0.25em">PO1(S),　PO2(S)</span><span style="padding-block:0.25em">PO1(S) <span style="display:inline-flex;vertical-align:middle;justify-content:center;align-items:center;border:1px solid currentColor;border-radius:50%;width:0.84em;height:0.84em">∧</span> PO2(S)</span></span></td></tr><tr><th scope="row"><span lang="en"><em>Disjunction Rule</em>:</span><br><span lang="zh-CN"><strong>析取规则</strong></span></th><td><span style="display:inline-grid;max-width:100%;text-align:center"><span style="border-bottom:1px solid currentColor;padding-block:0.25em">PO1(S),　PO2(S)</span><span style="padding-block:0.25em">PO1(S) <span style="display:inline-flex;vertical-align:middle;justify-content:center;align-items:center;border:1px solid currentColor;border-radius:50%;width:0.84em;height:0.84em">∨</span> PO2(S)</span></span></td></tr></tbody></table>

<div class="bilingual-unit bilingual-caption"><div lang="en"><p><strong>Table 3.2. Proof Outline Logic: General Axioms and Inference Rules</strong></p></div><div lang="zh-CN"><p><strong>表 3.2　证明纲要逻辑的一般公理和推理规则</strong></p></div></div>

<div class="bilingual-unit"><div lang="en"><p>By the Assignment Axiom (3.3):</p></div><div lang="zh-CN"><p>由赋值公理 (3.3) 得</p></div></div>

```text
1. {0≤i+1≤n ∧ t+b[i]=(Σj: 0≤j≤i: b[j])}
   t, i := t+b[i], i+1
   {0≤i≤n ∧ t=(Σj: 0≤j≤i−1: b[j])}
```

<div class="bilingual-unit"><div lang="en"><p>By Predicate Logic:</p></div><div lang="zh-CN"><p>由谓词逻辑得</p></div></div>

```text
2. (0≤i≤n ∧ t=(Σj: 0≤j≤i−1: b[j]) ∧ i≠n)
       ⇒ 0≤i+1≤n ∧ t+b[i]=(Σj: 0≤j≤i: b[j])
```

<div class="bilingual-unit"><div lang="en"><p>⁷Throughout, we use the notation (Σj: 1≤j≤n: b[j]) in place of <math><munder><mo>∑</mo><mrow><mi>j</mi><mo>=</mo><mn>1</mn><mo>,</mo><mi>n</mi></mrow></munder></math> b[j].</p></div><div lang="zh-CN"><p>⁷ 本文始终用记号 (Σj: 1≤j≤n: b[j]) 表示 <math><munder><mo>∑</mo><mrow><mi>j</mi><mo>=</mo><mn>1</mn><mo>,</mo><mi>n</mi></mrow></munder></math> b[j]。</p></div></div>

<div class="bilingual-unit"><div lang="en"><p>By the Rule of Consequence (3.7) with lines 1 and 2:</p></div><div lang="zh-CN"><p>对第 1 行和第 2 行应用后果规则 (3.7)，得</p></div></div>

```text
3. {0≤i≤n ∧ t=(Σj: 0≤j≤i−1: b[j]) ∧ i≠n}
   {0≤i+1≤n ∧ t+b[i]=(Σj: 0≤j≤i: b[j])}
   t, i := t+b[i], i+1
   {0≤i≤n ∧ t=(Σj: 0≤j≤i−1: b[j])}
```

<div class="bilingual-unit"><div lang="en"><p>By the Deletion Rule (3.9) with line 3:</p></div><div lang="zh-CN"><p>对第 3 行应用删除规则 (3.9)，得</p></div></div>

```text
4. {0≤i≤n ∧ t=(Σj: 0≤j≤i−1: b[j]) ∧ i≠n}
   t, i := t+b[i], i+1
   {0≤i≤n ∧ t=(Σj: 0≤j≤i−1: b[j])}
```

<div class="bilingual-unit"><div lang="en"><p>By the <strong>do</strong> Rule (3.6) with line 4:</p></div><div lang="zh-CN"><p>对第 4 行应用 <strong>do</strong> 规则 (3.6)，得</p></div></div>

```text
5. {0≤i≤n ∧ t=(Σj: 0≤j≤i−1: b[j])}
   do i≠n → {0≤i≤n ∧ t=(Σj: 0≤j≤i−1: b[j]) ∧ i≠n}
            t, i := t+b[i], i+1
            {0≤i≤n ∧ t=(Σj: 0≤j≤i−1: b[j])}
   od
   {0≤i≤n ∧ t=(Σj: 0≤j≤i−1: b[j]) ∧ i=n}
```

<div class="bilingual-unit"><div lang="en"><p>By the Assignment Axiom (3.3):</p></div><div lang="zh-CN"><p>由赋值公理 (3.3) 得</p></div></div>

```text
6. {0≤0≤n ∧ 0=(Σj: 0≤j≤−1: b[j])}
   t, i := 0, 0
   {0≤i≤n ∧ t=(Σj: 0≤j≤i−1: b[j])}
```

<div class="bilingual-unit"><div lang="en"><p>By Predicate Logic:</p></div><div lang="zh-CN"><p>由谓词逻辑得</p></div></div>

```text
7. 0≤n ⇒ (0≤0≤n ∧ 0=(Σj: 0≤j≤−1: b[j]))
```

<div class="bilingual-unit"><div lang="en"><p>By the Rule of Consequence (3.7) with lines 6 and 7:</p></div><div lang="zh-CN"><p>对第 6 行和第 7 行应用后果规则 (3.7)，得</p></div></div>

```text
8. {0≤n}
   {0≤0≤n ∧ 0=(Σj: 0≤j≤−1: b[j])}
   t, i := 0, 0
   {0≤i≤n ∧ t=(Σj: 0≤j≤i−1: b[j])}
```

<div class="bilingual-unit"><div lang="en"><p>By the Deletion Rule (3.9) with line 8:</p></div><div lang="zh-CN"><p>对第 8 行应用删除规则 (3.9)，得</p></div></div>

```text
9. {0≤n}
   t, i := 0, 0
   {0≤i≤n ∧ t=(Σj: 0≤j≤i−1: b[j])}
```

<div class="bilingual-unit"><div lang="en"><p>By the Statement Composition Rule (3.4) with lines 5 and 9:</p></div><div lang="zh-CN"><p>对第 5 行和第 9 行应用语句组合规则 (3.4)，得</p></div></div>

```text
10. {0≤n}
    t, i := 0, 0
    {0≤i≤n ∧ t=(Σj: 0≤j≤i−1: b[j])}
    do i≠n → {0≤i≤n ∧ t=(Σj: 0≤j≤i−1: b[j]) ∧ i≠n}
             t, i := t+b[i], i+1
             {0≤i≤n ∧ t=(Σj: 0≤j≤i−1: b[j])}
    od
    {0≤i≤n ∧ t=(Σj: 0≤j≤i−1: b[j]) ∧ i=n}
```

<div class="bilingual-unit"><div lang="en"><p>By Predicate Logic:</p></div><div lang="zh-CN"><p>由谓词逻辑得</p></div></div>

```text
11. (0≤i≤n ∧ t=(Σj: 0≤j≤i−1: b[j]) ∧ i=n)
        ⇒ t=(Σj: 0≤j≤n−1: b[j])
```

<div class="bilingual-unit"><div lang="en"><p>By the Rule of Consequence (3.7) with lines 10 and 11:</p></div><div lang="zh-CN"><p>对第 10 行和第 11 行应用后果规则 (3.7)，得</p></div></div>

```text
12. {0≤n}
    t, i := 0, 0
    {0≤i≤n ∧ t=(Σj: 0≤j≤i−1: b[j])}
    do i≠n → {0≤i≤n ∧ t=(Σj: 0≤j≤i−1: b[j]) ∧ i≠n}
             t, i := t+b[i], i+1
             {0≤i≤n ∧ t=(Σj: 0≤j≤i−1: b[j])}
    od
    {0≤i≤n ∧ t=(Σj: 0≤j≤i−1: b[j]) ∧ i=n}
    {t=(Σj: 0≤j≤n−1: b[j])}
```

### 3.4. A Simple Validity Test｜3.4. 一个简单的有效性检验

<div class="bilingual-unit"><div lang="en"><p>Proving theorems of Proof Outline Logic can be a tedious task, as illustrated above. Fortunately, it is not necessary to show that a proof outline is a theorem in order to establish that it is valid. The following test can be used instead. The test is based on the interpretation of proof outlines and involves showing that for any statement S′, if pre<sub>PO</sub>(S′) is present and execution of S′ is begun in a state where pre<sub>PO</sub>(S′) holds, then when the next assertion is encountered, it too will hold. Validity then follows by induction on the number of assertions that are encountered during execution.</p></div><div lang="zh-CN"><p>如上所示，证明一条证明纲要逻辑的定理可能十分繁琐。好在要确定一个证明纲要有效，并不一定要证明它是条定理。也可以采用下面的检验。这一检验以证明纲要的解释为基础，需要证明，对于任意语句 S′，如果存在 pre<sub>PO</sub>(S′)，并且从 pre<sub>PO</sub>(S′) 成立的状态开始执行 S′，那么遇到下一个断言时，它也会成立。再对执行期间遇到的断言数作归纳，就能推出有效性。</p></div></div>

<div class="bilingual-unit"><div lang="en"><p>(3.12) <strong>Simple Proof Outline Validity Test.</strong></p></div><div lang="zh-CN"><p>（3.12）<strong>简单的证明纲要有效性检验。</strong></p></div></div>

<div class="bilingual-unit"><div lang="en"><p>(1) For each assertion Q in the proof outline, identify the preceding assertion on every execution path to Q. Let this set of assertions be pred(Q).</p></div><div lang="zh-CN"><p>（1）对证明纲要中的每个断言 Q，在到达 Q 的每条执行路径上找出紧邻 Q 之前的断言。记这些断言的集合为 pred(Q)。</p></div></div>

<div class="bilingual-unit"><div lang="en"><p>(2) For each assertion P in pred(Q), identify the code that is executed between the time control is at P and control is next at Q. Let this be exec(P,Q).</p></div><div lang="zh-CN"><p>（2）对 pred(Q) 中的每个断言 P，找出控制从位于 P 处到下一次位于 Q 处之间执行的代码。记这段代码为 exec(P,Q)。</p></div></div>

<div class="bilingual-unit"><div lang="en"><p>(a) If exec(P, Q) does not change any variable or involve evaluating any guard then check that P ⇒ Q is valid.</p></div><div lang="zh-CN"><p>（a）如果 exec(P, Q) 既不改变任何变量，也不对任何卫式求值，就检验 P ⇒ Q 是否有效。</p></div></div>

<div class="bilingual-unit"><div lang="en"><p>(b) If exec(P, Q) involves executing some statement S then check that {P} S {Q} is a theorem of Proof Outline Logic. For example, if exec(P, Q) is an assignment x̄ := ē then check that P ⇒ <math><msubsup><mi>Q</mi><mi>ē</mi><mi>x̄</mi></msubsup></math> is valid.</p></div><div lang="zh-CN"><p>（b）如果 exec(P, Q) 涉及执行某条语句 S，就检验 {P} S {Q} 是否为证明纲要逻辑的定理。例如，如果 exec(P, Q) 是赋值 x̄ := ē，就检验 P ⇒ <math><msubsup><mi>Q</mi><mi>ē</mi><mi>x̄</mi></msubsup></math> 是否有效。</p></div></div>

<div class="bilingual-unit"><div lang="en"><p>(c) If exec(P, Q) is evaluation of guard G that is <em>true</em> then check that P ∧ G ⇒ Q is valid.</p></div><div lang="zh-CN"><p>（c）如果 exec(P, Q) 是对卫式 G 求值，结果为真，就检验 P ∧ G ⇒ Q 是否有效。</p></div></div>

<div class="bilingual-unit"><div lang="en"><p>(d) If exec(P, Q) is evaluation of guards G₁, G₂, …, Gₙ that are all <em>false</em> then check that<br>(P ∧ ¬G₁ ∧ ¬G₂ ∧ … ∧ ¬Gₙ) ⇒ Q<br>is valid. □</p></div><div lang="zh-CN"><p>（d）如果 exec(P, Q) 是对卫式 G₁、G₂、…、Gₙ 求值，结果全为假，就检验<br>(P ∧ ¬G₁ ∧ ¬G₂ ∧ … ∧ ¬Gₙ) ⇒ Q<br>是否有效。□</p></div></div>

<div class="bilingual-unit"><div lang="en"><p>Checking the validity of a proof outline is quite simple and can be done by inspection provided the program is annotated with a loop invariant for each loop. We now illustrate validity test (3.12) on the proof outline of Figure 3.1, which is based on line 12 of the proof above. All the (gory) details are worked out only so you can be sure you understand how to perform the test.</p></div><div lang="zh-CN"><p>检验证明纲要的有效性很简单，只要程序的每个循环都注有循环不变式，看一看就能检查。现在用图 3.1 中的证明纲要来说明有效性检验 (3.12)，这个纲要是以上述证明的第 12 行为基础的。这里把所有（繁琐的）细节都写出来，只是为了让你确信自己懂得怎样做这项检验。</p></div></div>

```text
{P1: 0≤n}
t, i := 0, 0;
{P2: 0≤i≤n ∧ t=(Σj: 0≤j≤i−1: b[j])}
do i≠n → {P3: 0≤i≤n ∧ t=(Σj: 0≤j≤i−1: b[j]) ∧ i≠n}
         t, i := t+b[i], i+1
         {P4: 0≤i≤n ∧ t=(Σj: 0≤j≤i−1: b[j])}
od
{P5: 0≤i≤n ∧ t=(Σj: 0≤j≤i−1: b[j]) ∧ i=n}
{P6: t=(Σj: 0≤j≤n−1: b[j])}
```

<div class="bilingual-unit bilingual-caption"><div lang="en"><p><strong>Figure 3.1. Example Proof Outline</strong></p></div><div lang="zh-CN"><p><strong>图 3.1　证明纲要示例</strong></p></div></div>

<div class="bilingual-unit"><div lang="en"><p><em>P1:</em> Assertion P1 has no predecessors. Therefore, no code is executed to reach it and no obligations need be satisfied.</p></div><div lang="zh-CN"><p><strong>P1</strong>　断言 P1 没有前驱。因此到达它时没有执行任何代码，也就无须满足任何证明义务。</p></div></div>

<div class="bilingual-unit"><div lang="en"><p><em>P2:</em> Assertion P2 has one predecessor, P1. To go from P1 to P2, t, i := 0, 0 is executed. According to 2(b) of (3.12), P1 ⇒ <math><msubsup><mi>P2</mi><mi>0,0</mi><mi>t,i</mi></msubsup></math> must be valid. It is, because<br>(0≤n) ⇒ 0≤0≤n ∧ 0=(Σj: 0≤j≤−1: b[j])<br>is valid.</p></div><div lang="zh-CN"><p><strong>P2</strong>　断言 P2 有一个前驱 P1。从 P1 到 P2 要执行 t, i := 0, 0。根据 (3.12) 的 2(b)，P1 ⇒ <math><msubsup><mi>P2</mi><mi>0,0</mi><mi>t,i</mi></msubsup></math> 必须有效。它确实有效，因为<br>(0≤n) ⇒ 0≤0≤n ∧ 0=(Σj: 0≤j≤−1: b[j])<br>是有效的。</p></div></div>

<div class="bilingual-unit"><div lang="en"><p><em>P3:</em> Assertion P3 has two predecessors, P2 and P4.</p></div><div lang="zh-CN"><p><strong>P3</strong>　断言 P3 有两个前驱，P2 和 P4。</p></div></div>

<div class="bilingual-unit"><div lang="en"><p>To go from P2 to P3, the guard in the <strong>do</strong> must be <em>true</em>. According to 2(c), (P2 ∧ i≠n) ⇒ P3 must be valid. It is.</p></div><div lang="zh-CN"><p>从 P2 到 P3，<strong>do</strong> 中的卫式必须为真。根据 2(c)，(P2 ∧ i≠n) ⇒ P3 必须有效。它确实有效。</p></div></div>

<div class="bilingual-unit"><div lang="en"><p>To go from P4 to P3, i≠n must hold. Again by 2(c), (P4 ∧ i≠n) ⇒ P3 must be valid. It is.</p></div><div lang="zh-CN"><p>从 P4 到 P3，i≠n 必须成立。同样根据 2(c)，(P4 ∧ i≠n) ⇒ P3 必须有效。它确实有效。</p></div></div>

<div class="bilingual-unit"><div lang="en"><p><em>P4:</em> Assertion P4 has one predecessor, P3. To go from P3 to P4, t, i := t+b[i], i+1 is executed. According to 2(b), P3 ⇒ <math><msubsup><mi>P4</mi><mi>t+b[i],i+1</mi><mi>t,i</mi></msubsup></math> must be valid. It is, because<br>(0≤i≤n ∧ t=(Σj: 0≤j≤i−1: b[j]) ∧ i≠n)<br>⇒ 0≤i+1≤n ∧ t+b[i]=(Σj: 0≤j≤i: b[j])<br>is valid.</p></div><div lang="zh-CN"><p><strong>P4</strong>　断言 P4 有一个前驱 P3。从 P3 到 P4 要执行 t, i := t+b[i], i+1。根据 2(b)，P3 ⇒ <math><msubsup><mi>P4</mi><mi>t+b[i],i+1</mi><mi>t,i</mi></msubsup></math> 必须有效。它确实有效，因为<br>(0≤i≤n ∧ t=(Σj: 0≤j≤i−1: b[j]) ∧ i≠n)<br>⇒ 0≤i+1≤n ∧ t+b[i]=(Σj: 0≤j≤i: b[j])<br>是有效的。</p></div></div>

<div class="bilingual-unit"><div lang="en"><p><em>P5:</em> Assertion P5 has two predecessors, P2 and P4. To go from P2 or P4 to P5, guard i≠n must be <em>false</em>. According to 2(d), (P2 ∧ i=n) ⇒ P5 and (P4 ∧ i=n) ⇒ P5 must be valid. Both are.</p></div><div lang="zh-CN"><p><strong>P5</strong>　断言 P5 有两个前驱，P2 和 P4。从 P2 或 P4 到 P5，卫式 i≠n 必须为假。根据 2(d)，(P2 ∧ i=n) ⇒ P5 和 (P4 ∧ i=n) ⇒ P5 必须有效。二者确实都有效。</p></div></div>

<div class="bilingual-unit"><div lang="en"><p><em>P6:</em> Assertion P6 has one predecessor, P5, and no code between them. According to 2(a), P5 ⇒ P6 must be valid. This follows by substituting n for i in P5.</p></div><div lang="zh-CN"><p><strong>P6</strong>　断言 P6 有一个前驱 P5，两者之间没有代码。根据 2(a)，P5 ⇒ P6 必须有效。把 P5 中的 i 换成 n 即可得出这一点。</p></div></div>

## 4. Specifying Concurrency｜4. 描述并发

<div class="bilingual-unit"><div lang="en"><p>Execution of the <strong>cobegin</strong> statement</p></div><div lang="zh-CN"><p>执行下面这条 <strong>cobegin</strong> 语句</p></div></div>

```text
(4.1)   cobegin S₁ // S₂ // ⋯ // Sₙ coend
```

<div class="bilingual-unit"><div lang="en"><p>where S₁, …, Sₙ are sequential programs is equivalent to some interleaving of the atomic actions in processes S₁ through Sₙ and terminates after each process has terminated. Thus, to understand the behavior of (4.1), we must identify the atomic actions of its processes.</p></div><div lang="zh-CN"><p>其中 S₁、…、Sₙ 是顺序程序，其执行等价于把进程 S₁ 至 Sₙ 中的原子动作按某种方式交错执行，并在每个进程都已终止之后终止。因此，要理解 (4.1) 的行为，就必须辨认出它各个进程中的原子动作。</p></div></div>

<div class="bilingual-unit"><div lang="en"><p>One way to identify the atomic actions in a program is by specifying the <em>control points</em> of that program—points in the program text that delimit its atomic actions. Unless otherwise stated, we assume</p></div><div lang="zh-CN"><p>辨认程序中原子动作的一种办法是给出这个程序的<strong>控制点</strong>，也就是程序文本中划定原子动作边界的那些点。除非另有说明，我们作如下假定。</p></div></div>

<div class="bilingual-unit"><div lang="en"><p>(4.2) <strong>Control Point Assumption.</strong> There is a control point before and after every statement□</p></div><div lang="zh-CN"><p>（4.2）<strong>控制点假设。</strong> 每条语句的前面和后面各有一个控制点。□</p></div></div>

<div class="bilingual-unit"><div lang="en"><p>For example, we assume that execution of an assignment statement is a single atomic action, independent of the number of target variables. In §6, we relax this assumption and introduce a notation to permit assignments to appear inside larger atomic actions.</p></div><div lang="zh-CN"><p>例如，我们假定一条赋值语句的执行是单个原子动作，与目标变量的数目无关。在第 6 节中，我们将放宽这一假设，引入一种记法，允许赋值出现在更大的原子动作之内。</p></div></div>

## 5. Interference｜5. 干扰

<div class="bilingual-unit"><div lang="en"><p>Experience has shown that decomposition often provides an effective way to reason about a complex object. The object is first partitioned into its components, then the properties of each component are derived in isolation, and finally these properties are combined to obtain the properties of the whole. In this section, we show how to derive certain properties of a concurrent program from partial correctness properties of the sequential programs it comprises. In particular, we give an inference rule for Proof Outline Logic that permits derivation of a valid proof outline for a concurrent program from proof outlines for its processes.</p></div><div lang="zh-CN"><p>经验表明，对一个复杂对象进行推理时，分解往往是个有效的办法。先把对象分成各个组成部分，再单独推导每个部分的性质，最后把这些性质组合起来，得到整体的性质。本节将说明，如何从构成并发程序的各个顺序程序的部分正确性，推出这个并发程序的某些性质。具体来说，我们将给出证明纲要逻辑的一条推理规则，使我们可以从各个进程的证明纲要推导出整个并发程序的一个有效证明纲要。</p></div></div>

<div class="bilingual-unit"><div lang="en"><p>Define a <em>complete proof outline</em> to be a proof outline that has an assertion at every control point. Given complete proof outlines PO₁, PO₂, …, POₙ for sequential programs S₁ through Sₙ, we desire conditions to ensure that</p></div><div lang="zh-CN"><p>我们把每个控制点上都有断言的证明纲要定义为<strong>完整的证明纲要</strong>。给定顺序程序 S₁ 至 Sₙ 各自的完整证明纲要 PO₁、PO₂、…、POₙ，我们希望找到一些条件，保证</p></div></div>

```text
        {P}
(5.1)   cobegin  PO₁ // PO₂ // ⋯ // POₙ  coend
        {Q}
```

<div class="bilingual-unit"><div lang="en"><p>is a valid and complete proof outline. Establishing that (5.1) is a complete proof outline is straightforward because PO₁, …, POₙ are complete proof outlines. Establishing that (5.1) is valid is more complex.</p></div><div lang="zh-CN"><p>是一个既有效又完整的证明纲要。由于 PO₁、…、POₙ 都是完整的证明纲要，确定 (5.1) 是完整的证明纲要很容易。要确定 (5.1) 有效就复杂些。</p></div></div>

<div class="bilingual-unit"><div lang="en"><p>During execution, a control point in a process is considered <em>eligible</em> if it defines the next atomic action to be executed by that process. According to interpretation for proof outlines (3.1), establishing the validity of (5.1) is equivalent to showing</p></div><div lang="zh-CN"><p>在执行过程中，如果进程中的某个控制点确定了该进程接下来要执行的原子动作，就认为这个控制点<strong>有执行资格</strong>。按照证明纲要的解释 (3.1)，确定 (5.1) 有效等价于证明</p></div></div>

<div class="bilingual-unit"><div lang="en"><p>(5.2) Whenever a control point is eligible, the state satisfies the assertion associated with that control point.</p></div><div lang="zh-CN"><p>（5.2）凡是某个控制点有执行资格的时候，状态就满足与该控制点关联的断言。</p></div></div>

<div class="bilingual-unit"><div lang="en"><p>Thus, to ensure validity of (5.1), it suffices to develop conditions on P, Q, and the assertions in PO₁, …, POₙ that ensure (5.2) holds initially and that prevent any process from invalidating it.</p></div><div lang="zh-CN"><p>因此，为保证 (5.1) 有效，只须给 P、Q 和 PO₁、…、POₙ 中的各个断言规定一些条件，使 (5.2) 在初始时成立，并且任何进程都无法使它失效。</p></div></div>

<div class="bilingual-unit"><div lang="en"><p>The first condition ensures that (5.2) is maintained when each process is started. If execution of (5.1) is started at the beginning, then due to the operational semantics of <strong>cobegin</strong> the control point at the start of each process Sᵢ is eligible. Since POᵢ is a complete proof outline, there is an assertion pre(POᵢ) associated with the control point at the start of Sᵢ. Thus, if P holds when (5.1) is started—and therefore (5.2) holds—then pre(POᵢ) must also hold in order for (5.2) to be maintained. Therefore, we must have</p></div><div lang="zh-CN"><p>第一个条件保证每个进程开始执行时 (5.2) 仍然成立。如果从 (5.1) 的开头开始执行，那么按照 <strong>cobegin</strong> 的操作语义，每个进程 Sᵢ 起始处的控制点都有执行资格。由于 POᵢ 是完整的证明纲要，Sᵢ 起始处的控制点有关联的断言 pre(POᵢ)。因此，如果开始执行 (5.1) 时 P 成立，因而 (5.2) 也成立，那么要让 (5.2) 保持成立，pre(POᵢ) 也必须成立。因此必须有</p></div></div>

```text
(5.3)   P ⇒ (pre(PO₁) ∧ pre(PO₂) ∧ ⋯ ∧ pre(POₙ)).
```

<div class="bilingual-unit"><div lang="en"><p>The next condition ensures that (5.2) is maintained when each process terminates. The control point following the <strong>cobegin</strong> in (5.1) is eligible only after the last atomic action in every process has executed. POᵢ is a complete proof outline, so there is an assertion post(POᵢ) associated with the control point following the last atomic action in Sᵢ. According to (5.2), post(POᵢ) will hold after the last atomic action in process Sᵢ has executed. Thus, for (5.2) to remain valid, we must have</p></div><div lang="zh-CN"><p>下一个条件保证每个进程终止时 (5.2) 仍然成立。只有在每个进程的最后一个原子动作都已执行后，(5.1) 中 <strong>cobegin</strong> 后面的控制点才有执行资格。POᵢ 是完整的证明纲要，所以 Sᵢ 中最后一个原子动作之后的控制点有关联的断言 post(POᵢ)。根据 (5.2)，进程 Sᵢ 的最后一个原子动作执行之后，post(POᵢ) 将成立。因此，要使 (5.2) 继续有效，必须有</p></div></div>

```text
(5.4)   (post(PO₁) ∧ post(PO₂) ∧ ⋯ ∧ post(POₙ)) ⇒ Q,
```

<div class="bilingual-unit"><div lang="en"><p>so that Q will hold when the control point at the end of the <strong>cobegin</strong> becomes eligible.</p></div><div lang="zh-CN"><p>这样，<strong>cobegin</strong> 结束处的控制点一取得执行资格，Q 就成立。</p></div></div>

<div class="bilingual-unit"><div lang="en"><p>Finally, we give conditions to ensure that (5.2) holds while S₁, …, Sₙ execute. Suppose (5.2) holds and there is an eligible control point within one or more processes. We must ensure that if one atomic action of Sᵢ is executed, the assertion associated with the next eligible control point will then hold. By requiring that POᵢ be a complete proof outline, the existence of an assertion at the next control point is assured; by requiring that POᵢ is a valid proof outline, the invariance of (5.2) follows due to interpretation of proof outlines (3.1). Thus, one condition for preserving (5.2) is</p></div><div lang="zh-CN"><p>最后，我们给出保证 (5.2) 在 S₁、…、Sₙ 执行期间成立的条件。假定 (5.2) 成立，而且一个或多个进程中有具备执行资格的控制点。我们必须保证，如果执行了 Sᵢ 的一个原子动作，那么与下一个有执行资格的控制点相关联的断言就会成立。要求 POᵢ 是完整的证明纲要，就保证了下一个控制点上有断言。再要求 POᵢ 是有效的证明纲要，就能由证明纲要的解释 (3.1) 推出 (5.2) 的不变性。因此，保持 (5.2) 成立的一个条件是</p></div></div>

<div class="bilingual-unit"><div lang="en"><p>(5.5) For all i, 1≤i≤n: POᵢ is complete and ⊢ POᵢ</p></div><div lang="zh-CN"><p>（5.5）对所有满足 1≤i≤n 的 i，POᵢ 都是完整的，且 ⊢ POᵢ</p></div></div>

<div class="bilingual-unit"><div lang="en"><p>where ⊢ POᵢ means that POᵢ is a theorem of Proof Outline Logic.</p></div><div lang="zh-CN"><p>其中 ⊢ POᵢ 表示 POᵢ 是证明纲要逻辑的一条定理。</p></div></div>

<div class="bilingual-unit"><div lang="en"><p>We must also ensure that executing the next atomic action in Sᵢ does not invalidate an assertion associated with an eligible control point in another process. This is called <em>interference freedom</em> and is established by proving that if an assertion A in one process holds, then execution of any other process leaves A <em>true</em>. Establishing interference freedom is simplified if we assume</p></div><div lang="zh-CN"><p>我们还必须保证，执行 Sᵢ 中的下一个原子动作，不会使另一个进程中与有执行资格的控制点相关联的断言失效。这称为<strong>无干扰性</strong>。要确立无干扰性，需要证明，如果一个进程中的断言 A 成立，那么执行任何其他进程都会使 A 依然为真。作出下面的假设，可以简化无干扰性的证明。</p></div></div>

<div class="bilingual-unit"><div lang="en"><p>(5.6) <strong>Assertion Restriction.</strong></p></div><div lang="zh-CN"><p>（5.6）<strong>对断言的限制。</strong></p></div></div>

<div class="bilingual-unit"><div lang="en"><p>(a) Assertions depend only on the values of program and logical variables.</p></div><div lang="zh-CN"><p>（a）断言只依赖于程序变量和逻辑变量的值。</p></div></div>

<div class="bilingual-unit"><div lang="en"><p>(b) Executing an assignment statement is the only way a process can change the value of a program variable. □</p></div><div lang="zh-CN"><p>（b）进程只有执行赋值语句，才能改变程序变量的值。□</p></div></div>

<div class="bilingual-unit"><div lang="en"><p>Part (a) implies that when checking interference freedom we need only consider execution of statements that change the values of program variables—for example, it is unnecessary to consider statements, like <strong>skip</strong>, that change only the program counter. Part (b) implies that only assignment statements can invalidate an assertion in another process.</p></div><div lang="zh-CN"><p>由 (a) 可知，检验无干扰性时，只需考虑那些会改变程序变量值的语句的执行。例如，像 <strong>skip</strong> 这样只改变程序计数器的语句就无须考虑。由 (b) 可知，只有赋值语句才能使另一个进程中的断言失效。</p></div></div>

<div class="bilingual-unit"><div lang="en"><p>To show that an assignment statement α cannot invalidate A, it suffices to prove that</p></div><div lang="zh-CN"><p>要说明赋值语句 α 不会使 A 失效，只须证明</p></div></div>

<p>NI(α, A):　{pre<sub>POᵢ</sub>(α) ∧ A} α {A}</p>

<div class="bilingual-unit"><div lang="en"><p>is a theorem of Proof Outline Logic. Thus, we have</p></div><div lang="zh-CN"><p>是证明纲要逻辑的一条定理。于是有</p></div></div>

<div class="bilingual-unit"><div lang="en"><p>(5.7) <strong>Interference freedom.</strong> Proof outlines PO₁, PO₂, …, POₙ are interference free if<br>For all i, 1≤i≤n:<br>　For all j, i≠j ∧ 1≤j≤n:<br>　　For every assignment statement α in POᵢ:<br>　　　For every assertion A in POⱼ: ⊢ NI(α, A). □</p></div><div lang="zh-CN"><p>（5.7）<strong>无干扰性。</strong> 若下述条件成立，证明纲要 PO₁、PO₂、…、POₙ 就是无干扰的。<br>对所有满足 1≤i≤n 的 i，<br>　对所有满足 i≠j ∧ 1≤j≤n 的 j，<br>　　对 POᵢ 中的每条赋值语句 α，<br>　　　对 POⱼ 中的每个断言 A，都有 ⊢ NI(α, A)。□</p></div></div>

<div class="bilingual-unit"><div lang="en"><p>We have derived four conditions, (5.3)–(5.5) and (5.7), that together allow proof outlines for sequential programs to be combined to form a valid proof outline for a <strong>cobegin</strong>. Treating these conditions as hypotheses, we get our first inference rule in Proof Outline Logic for <strong>cobegin</strong>.</p></div><div lang="zh-CN"><p>我们推导出了四个条件，即 (5.3) 至 (5.5) 和 (5.7)。它们合在一起，使我们能够将顺序程序的证明纲要组合成 <strong>cobegin</strong> 的一个有效证明纲要。把这些条件作为前提，就得到了证明纲要逻辑中关于 <strong>cobegin</strong> 的第一条推理规则。</p></div></div>

<div class="bilingual-unit"><div lang="en"><p>(5.8) <strong>cobegin</strong> <em>Rule</em>:</p></div><div lang="zh-CN"><p>（5.8）<strong>cobegin 规则</strong></p></div></div>

<div class="bilingual-unit"><div lang="en"><p><span style="display:inline-grid;max-width:100%;text-align:center"><span style="border-bottom:1px solid currentColor;padding-block:0.25em"><span style="display:block;text-align:start">(a) For all i,　1≤i≤n: POᵢ is complete and ⊢ POᵢ,<br>(b) P ⇒ (pre(PO₁) ∧ pre(PO₂) ∧ ⋯ ∧ pre(POₙ)),<br>(c) (post(PO₁) ∧ post(PO₂) ∧ ⋯ ∧ post(POₙ)) ⇒ Q,<br>(d) For every assignment statement α in POᵢ<br>　　For every assertion A in POⱼ, j≠i: ⊢ NI(α, A)</span></span><span style="padding-block:0.25em">{P} <strong>cobegin</strong> PO₁ // PO₂ // ⋯ // POₙ <strong>coend</strong> {Q}</span></span></p></div><div lang="zh-CN"><p><span style="display:inline-grid;max-width:100%;text-align:center"><span style="border-bottom:1px solid currentColor;padding-block:0.25em"><span style="display:block;text-align:start">（a）对所有满足 1≤i≤n 的 i，POᵢ 是完整的，且 ⊢ POᵢ，<br>（b）P ⇒ (pre(PO₁) ∧ pre(PO₂) ∧ ⋯ ∧ pre(POₙ))，<br>（c）(post(PO₁) ∧ post(PO₂) ∧ ⋯ ∧ post(POₙ)) ⇒ Q，<br>（d）对 POᵢ 中的每条赋值语句 α，<br>　　　对 POⱼ（j≠i）中的每个断言 A，都有 ⊢ NI(α, A)</span></span><span style="padding-block:0.25em">{P} <strong>cobegin</strong> PO₁ // PO₂ // ⋯ // POₙ <strong>coend</strong> {Q}</span></span></p></div></div>

### An Example｜一个例子

<div class="bilingual-unit"><div lang="en"><p>To illustrate the use of <strong>cobegin</strong> Rule (5.8), consider a concurrent program to increment x by 3:⁸</p></div><div lang="zh-CN"><p>为说明 <strong>cobegin</strong> 规则 (5.8) 的用法，考虑一个将 x 增加 3 的并发程序。⁸</p></div></div>

```text
(5.9)   cobegin x := x+1 // x := x+2 coend
```

<div class="bilingual-unit"><div lang="en"><p>Obviously, if initially x=0, then when the <strong>cobegin</strong> terminates, x=3.</p></div><div lang="zh-CN"><p>显然，如果初始时 x=0，那么 <strong>cobegin</strong> 终止时 x=3。</p></div></div>

<div class="bilingual-unit"><div lang="en"><p>To prove this, we first construct a proof outline for each of the processes in isolation.</p></div><div lang="zh-CN"><p>为证明这一点，我们先分别为每个进程单独构造一个证明纲要。</p></div></div>

```text
{x=0} x := x+1 {x=1}
{x=0} x := x+2 {x=2}
```

<div class="bilingual-unit"><div lang="en"><p>Each of these is a complete proof outline and a theorem, since each is an instance of Assignment Axiom (3.3). Hypothesis (a) of <strong>cobegin</strong> Rule (5.8) is now satisfied.</p></div><div lang="zh-CN"><p>这两者都是完整的证明纲要，也都是定理，因为它们都是赋值公理 (3.3) 的实例。现在，<strong>cobegin</strong> 规则 (5.8) 的前提 (a) 已经满足。</p></div></div>

<div class="bilingual-unit"><div lang="en"><p>⁸Recall, according to (4.2) assignment statements are executed atomically.</p></div><div lang="zh-CN"><p>⁸ 请记住，根据 (4.2)，赋值语句是原子地执行的。</p></div></div>

<div class="bilingual-unit"><div lang="en"><p>Combining these, we obtain a (not necessarily interference-free) complete proof outline for (5.9).</p></div><div lang="zh-CN"><p>把它们组合起来，就得到 (5.9) 的一个完整的（未必无干扰的）证明纲要。</p></div></div>

```text
{P: x=0}
cobegin
    {P1: x=0}  α₁: x := x+1  {Q1: x=1}
  //
    {P2: x=0}  α₂: x := x+2  {Q2: x=2}
coend
{Q: x=3}
```

<div class="bilingual-unit"><div lang="en"><p>We must now check hypotheses (b), (c), and (d) of <strong>cobegin</strong> Rule (5.8). Hypothesis (b) is satisfied, since P ⇒ (P1 ∧ P2). Hypothesis (d) requires that NI(α₁, P2), NI(α₂, P1), NI(α₁, Q2), and NI(α₂, Q1) are theorems.</p></div><div lang="zh-CN"><p>现在必须检验 <strong>cobegin</strong> 规则 (5.8) 的前提 (b)、(c) 和 (d)。由于 P ⇒ (P1 ∧ P2)，前提 (b) 已满足。前提 (d) 要求 NI(α₁, P2)、NI(α₂, P1)、NI(α₁, Q2) 和 NI(α₂, Q1) 都是定理。</p></div></div>

<div class="bilingual-unit"><div lang="en"><p>Expanding NI(α₁, P2) we get</p></div><div lang="zh-CN"><p>展开 NI(α₁, P2)，得到</p></div></div>

```text
  {pre(α₁) ∧ P2} α₁ {P2}
= {x=0} x := x+1 {x=0},
```

<div class="bilingual-unit"><div lang="en"><p>which is not a theorem—executing α₁ interferes with P2. Somehow, this interference must be eliminated.</p></div><div lang="zh-CN"><p>这并不是一条定理。执行 α₁ 会干扰 P2。必须设法消除这种干扰。</p></div></div>

<div class="bilingual-unit"><div lang="en"><p>There are two general approaches to eliminating interference in a proof outline.</p></div><div lang="zh-CN"><p>消除证明纲要中的干扰有两种一般办法。</p></div></div>

<div class="bilingual-unit"><div lang="en"><p>(5.10) <strong>Eliminating Interference by Strengthening Assertions.</strong> To eliminate interference of assignment statement α with assertion A, strengthen pre(α) making NI(α, A) a theorem because pre(NI(α, A)) = <em>false</em>. □</p></div><div lang="zh-CN"><p>（5.10）<strong>通过加强断言消除干扰。</strong> 为了消除赋值语句 α 对断言 A 的干扰，加强 pre(α)，使 pre(NI(α, A)) = false，从而使 NI(α, A) 成为一条定理。□</p></div></div>

<div class="bilingual-unit"><div lang="en"><p>(5.11) <strong>Eliminating Interference by Weakening Assertions.</strong> To eliminate interference of assignment statement α with assertion A, weaken A making NI(α, A) a theorem. □</p></div><div lang="zh-CN"><p>（5.11）<strong>通过减弱断言消除干扰。</strong> 为了消除赋值语句 α 对断言 A 的干扰，减弱 A，使 NI(α, A) 成为一条定理。□</p></div></div>

<div class="bilingual-unit"><div lang="en"><p>We reject (5.10) for NI(α₁, P2) because there is no way to strengthen pre(α₁) and still have it be implied by P, as required by hypothesis (b) of (5.8). So, we use (5.11), and weaken P2 by adding x=1 as a disjunct, then weaken Q2 in accordance with hypothesis (a), and obtain the following proof outline.</p></div><div lang="zh-CN"><p>对 NI(α₁, P2)，我们放弃使用 (5.10)，因为没有办法既加强 pre(α₁)，又让 P 仍然蕴含它，而后者是 (5.8) 的前提 (b) 所要求的。因此，我们采用 (5.11)，增添析取项 x=1 来减弱 P2，然后依照前提 (a) 减弱 Q2，得到下面的证明纲要。</p></div></div>

```text
{P: x=0}
cobegin
    {P1: x=0}        α₁: x := x+1  {Q1: x=1}
  //
    {P2: x=0 ∨ x=1}  α₂: x := x+2  {Q2: x=2 ∨ x=3}
coend
{Q: x=3}
```

<div class="bilingual-unit"><div lang="en"><p>Expanding NI(α₁, P2), we now get</p></div><div lang="zh-CN"><p>现在展开 NI(α₁, P2)，得到</p></div></div>

```text
  {x=0 ∧ (x=0 ∨ x=1)} x := x+1 {x=0 ∨ x=1}
= {x=0} x := x+1 {x=0 ∨ x=1}
```

<div class="bilingual-unit"><div lang="en"><p>which is a theorem. Moreover, despite weakening P2, we still have P ⇒ (P1 ∧ P2), as required by hypothesis (b) of <strong>cobegin</strong> Rule (5.8). And, by construction, hypothesis (a) also remains satisfied.</p></div><div lang="zh-CN"><p>这是一条定理。并且，尽管减弱了 P2，仍有 P ⇒ (P1 ∧ P2)，符合 <strong>cobegin</strong> 规则 (5.8) 的前提 (b) 的要求。按构造，前提 (a) 也仍然满足。</p></div></div>

<div class="bilingual-unit"><div lang="en"><p>The next part of the interference-freedom proof is to check whether NI(α₂, P1) is a theorem. NI(α₂, P1) is</p></div><div lang="zh-CN"><p>无干扰性证明的下一步是检查 NI(α₂, P1) 是否为一条定理。NI(α₂, P1) 为</p></div></div>

```text
  {pre(α₂) ∧ P1} α₂ {P2}
= {(x=0 ∨ x=1) ∧ x=0} x := x+2 {x=0}
= {x=0} x := x+2 {x=0}
```

<div class="bilingual-unit"><div lang="en"><p>which is not a theorem. As above, we employ (5.11) and weaken P1 and then recompute Q1 so that hypothesis (a) is again satisfied.</p></div><div lang="zh-CN"><p>这并不是一条定理。和上面一样，我们采用 (5.11) 减弱 P1，再重新计算 Q1，使前提 (a) 再次得到满足。</p></div></div>

```text
        {P: x=0}
        cobegin
            {P1: x=0 ∨ x=2}  α₁: x := x+1  {Q1: x=1 ∨ x=3}
(5.12)    //
            {P2: x=0 ∨ x=1}  α₂: x := x+2  {Q2: x=2 ∨ x=3}
        coend
        {Q: x=3}
```

<div class="bilingual-unit"><div lang="en"><p>Now, NI(α₂, P1) is</p></div><div lang="zh-CN"><p>现在，NI(α₂, P1) 为</p></div></div>

```text
  {(x=0 ∨ x=1) ∧ (x=0 ∨ x=2)} x := x+2 {x=0 ∨ x=2}
= {x=0} x := x+2 {x=0 ∨ x=2}
```

<div class="bilingual-unit"><div lang="en"><p>which is a theorem. Furthermore, weakening P1 leaves hypothesis (b) satisfied and leaves NI(α₁, P2) a theorem.</p></div><div lang="zh-CN"><p>这是一条定理。而且，减弱 P1 之后，前提 (b) 仍然满足，NI(α₁, P2) 也仍是一条定理。</p></div></div>

<div class="bilingual-unit"><div lang="en"><p>Expanding the last two interference-freedom formulas, we get:</p></div><div lang="zh-CN"><p>展开最后两个无干扰性公式，得到</p></div></div>

```text
NI(α₁, Q2):  {x=2} x := x+1 {x=2 ∨ x=3}
NI(α₂, Q1):  {x=1} x := x+2 {x=1 ∨ x=3}
```

<div class="bilingual-unit"><div lang="en"><p>Both are theorems.</p></div><div lang="zh-CN"><p>二者都是定理。</p></div></div>

<div class="bilingual-unit"><div lang="en"><p>Finally, we check hypothesis (c) of the <strong>cobegin</strong> Rule (5.8).</p></div><div lang="zh-CN"><p>最后，我们检验 <strong>cobegin</strong> 规则 (5.8) 的前提 (c)。</p></div></div>

```text
  (Q1 ∧ Q2) ⇒ Q
= ((x=1 ∨ x=3) ∧ (x=2 ∨ x=3)) ⇒ x=3
```

<div class="bilingual-unit"><div lang="en"><p>It is valid, so we have proved that (5.12) is a theorem of Proof Outline Logic and can conclude that (5.9) does increment x by 3.</p></div><div lang="zh-CN"><p>这个公式是有效的，所以我们已经证明 (5.12) 是证明纲要逻辑的一条定理，可以断定 (5.9) 的确将 x 增加了 3。</p></div></div>

<div class="bilingual-unit"><div lang="en"><p>While it might seem like an extraordinary amount of formal manipulation was required to deduce a simple fact about a trivial program, we shall see that the method is quite powerful and will enable us to deduce properties of concurrent programs too complex to understand simply by enumerating execution interleavings. And, the pattern followed in this simple example is typical. First, to satisfy hypothesis (a) of <strong>cobegin</strong> Rule (5.8), a proof outline for each process in isolation is constructed. Then, to satisfy hypothesis (b), we check that the precondition of each of these proof outlines is implied by the precondition of the <strong>cobegin</strong>. Next, to satisfy hypothesis (d), interference-freedom formulas are enumerated and checked. If interference is detected then proof outlines for processes are changed. When such a change is made, we check that the new proof outline for the process (in isolation) is a theorem, check that its precondition is still implied by the precondition of the <strong>cobegin</strong>, and recheck the other interference-freedom formulas. Finally, to satisfy hypothesis (b), the postcondition for the <strong>cobegin</strong> is formed from the conjunction of the postconditions of each proof outline.</p></div><div lang="zh-CN"><p>为了从一个微不足道的程序中推导出一个简单事实，看来我们做了多得出奇的形式推演。不过我们将会看到，这种方法相当有力。一些并发程序十分复杂，单靠枚举交错执行的各种情况难以理解，而用这种方法就能推导出它们的性质。再者，这个简单例子所遵循的步骤很有代表性。首先，为满足 <strong>cobegin</strong> 规则 (5.8) 的前提 (a)，为每个进程单独构造一个证明纲要。然后，为满足前提 (b)，检验 <strong>cobegin</strong> 的前置条件是否蕴含每个证明纲要的前置条件。接着，为满足前提 (d)，列出并检验无干扰性公式。如果发现干扰，就修改进程的证明纲要。每作一次这样的修改，都要检查该进程（单独考察时）的新证明纲要是否为定理，检查 <strong>cobegin</strong> 的前置条件是否仍蕴含它的前置条件，并重新检验其余的无干扰性公式。最后，为满足前提 (b)，把各个证明纲要的后置条件取合取，构成 <strong>cobegin</strong> 的后置条件。</p></div></div>

## 6. Synchronization｜6. 同步

<div class="bilingual-unit"><div lang="en"><p>Interference cannot always be eliminated simply by strengthening or weakening assertions in a proof outline, as described in (5.10) and (5.11). Some interference is an inevitable consequence of certain execution interleavings and can be prevented only by restricting the interleaving of processes. Synchronization mechanisms permit such control.</p></div><div lang="zh-CN"><p>单靠 (5.10) 和 (5.11) 所说的加强或减弱证明纲要中的断言，并不总能消除干扰。有些干扰是某些交错执行方式的必然后果，只有限制各进程交错执行的方式才能避免。同步机制使这样的控制成为可能。</p></div></div>

### 6.1. Specifying Synchronization｜6.1. 描述同步

<div class="bilingual-unit"><div lang="en"><p>Synchronization mechanisms for both mutual exclusion and condition synchronization can be specified using angle brackets “⟨” and “⟩”. A program within angle brackets is treated as a single atomic action—it has no internal control points and is executed to completion before a process switch is permitted.</p></div><div lang="zh-CN"><p>互斥和条件同步这两种同步机制都可以用尖括号“⟨”和“⟩”来描述。尖括号内的程序被视为单个原子动作，它没有内部控制点，必须执行完毕之后才允许切换进程。</p></div></div>

<div class="bilingual-unit"><div lang="en"><p>By removing the internal control points of a program, angle brackets specify mutual exclusion. For example,</p></div><div lang="zh-CN"><p>尖括号通过去除程序内部的控制点来描述互斥。例如，</p></div></div>

```text
⟨x := x+1;  x := x−1⟩
```

<div class="bilingual-unit"><div lang="en"><p>defines a single atomic action that increments x by 1 and then decrements x by 1. It is not possible for a process that reads x concurrently with execution of this atomic action to obtain the value of x after it has been incremented but before it has been decremented.</p></div><div lang="zh-CN"><p>定义了一个原子动作，它先使 x 加 1，再使 x 减 1。在这个原子动作执行的同时读取 x 的进程，不可能读到 x 已经加 1、尚未减 1 时的值。</p></div></div>

<div class="bilingual-unit"><div lang="en"><p>Since, by definition, an atomic action cannot be interrupted before completion, it must not be started unless it will terminate. Thus, ⟨S⟩ must delay until the state is one that will lead to its termination. An atomic action that can cause delay is called a <em>conditional atomic action</em> and one that cannot an <em>unconditional atomic action</em>.</p></div><div lang="zh-CN"><p>按照定义，原子动作在完成之前不能被中断，因而只有在它会终止的情况下才能让它开始执行。因此，⟨S⟩ 必须等待，直到状态能使它终止。能引起等待的原子动作称为<strong>有条件原子动作</strong>，不能引起等待的称为<strong>无条件原子动作</strong>。</p></div></div>

<div class="bilingual-unit"><div lang="en"><p>Conditional atomic actions permit mechanisms that implement condition synchronization to be specified. For example,</p></div><div lang="zh-CN"><p>有条件原子动作使我们得以描述实现条件同步的机制。例如，</p></div></div>

```text
(6.1)   ⟨if sem>0 → sem := sem−1 fi⟩
```

<div class="bilingual-unit"><div lang="en"><p>delays until decrementing sem would leave it non-negative and then does the decrement. The delay is a consequence of the <code>if</code>, which would not terminate when started in a state satisfying none of its guards. A somewhat more pathological statement having the same effect as (6.1) is</p></div><div lang="zh-CN"><p>会一直等待，直到将 sem 减 1 后它仍为非负数，才执行这次减法。之所以要等待，是因为有 <code>if</code> 语句。在一个不满足它的任何卫式的状态下开始执行，它就不会终止。下面这条语句稍显怪异，效果却与 (6.1) 相同</p></div></div>

```text
⟨sem := sem−1; do sem<0 → skip od⟩.
```

<div class="bilingual-unit"><div lang="en"><p>Allowing anything to appear inside angle brackets could pose difficult implementation problems. Provided angle brackets are used only to describe synchronization mechanisms already available, such implementation problems need never be confronted. The question of what synchronization mechanisms are available depends on hardware and underlying support software.</p></div><div lang="zh-CN"><p>允许尖括号内出现任意内容，可能给实现带来难题。只要尖括号仅用于描述已有的同步机制，就完全不必面对这些实现问题。有哪些同步机制可用，取决于硬件和底层支持软件。</p></div></div>

### 6.2. Scheduling Policies｜6.2. 调度策略

<div class="bilingual-unit"><div lang="en"><p>An atomic action α is eligible for execution if the control point at the beginning of α is eligible. More than one atomic action might be eligible at any point during the execution of a <code>cobegin</code>. A scheduling policy defines which among them is executed next.</p></div><div lang="zh-CN"><p>如果原子动作 α 起始处的控制点有执行资格，那么 α 就有执行资格。在 <code>cobegin</code> 执行期间的任何时刻，都可能有多个原子动作具备执行资格。调度策略规定了接下来执行其中哪一个。</p></div></div>

<div class="bilingual-unit"><div lang="en"><p>The scheduling policy implemented by a <code>cobegin</code> is important when analyzing termination and other liveness properties. For example, if there is no scheduling policy then</p></div><div lang="zh-CN"><p>分析终止性以及其他活性性质时，<code>cobegin</code> 所实现的调度策略很重要。例如，如果没有调度策略，那么下面的程序</p></div></div>

```text
(6.2)   ok := true;
        cobegin
            Loop: do ok → skip od
          //
            Stop: ok := false
        coend
```

<div class="bilingual-unit"><div lang="en"><p>might never terminate, because the scheduler is not obliged to execute an atomic action from Stop, even though one is always eligible. A <code>cobegin</code> is unconditionally fair if every unconditional atomic action that becomes eligible is eventually executed. Clearly, (6.2) would terminate eventually with an unconditionally fair <code>cobegin</code>.</p></div><div lang="zh-CN"><p>就可能永远不会终止，因为即使 Stop 中始终有一个原子动作有执行资格，调度器也没有义务执行 Stop 中的任何原子动作。如果每一个获得执行资格的无条件原子动作最终都会执行，就称 <code>cobegin</code> 是无条件公平的。显然，如果 <code>cobegin</code> 是无条件公平的，(6.2) 最终就会终止。</p></div></div>

<div class="bilingual-unit"><div lang="en"><p>Even stronger assumptions about scheduling are necessary with conditional atomic actions. This is because two things are required for a conditional atomic action to be executed.</p></div><div lang="zh-CN"><p>有条件原子动作对调度的假设要求更强。因为要执行一个有条件原子动作，必须满足两个要求。</p></div></div>

<div class="bilingual-unit"><div lang="en"><p>• It must be eligible.</p></div><div lang="zh-CN"><p>• 它必须有执行资格。</p></div></div>

<div class="bilingual-unit"><div lang="en"><p>• The state must be one that will lead to termination.</p></div><div lang="zh-CN"><p>• 当前状态必须能使它终止。</p></div></div>

<div class="bilingual-unit"><div lang="en"><p>A <code>cobegin</code> is considered weakly fair if it is unconditionally fair and no eligible conditional atomic action awaiting a condition G is forever delayed even though G becomes true and thereafter remains true. In contrast, a <code>cobegin</code> is considered strongly fair provided it is unconditionally fair and no eligible conditional atomic action awaiting a condition G is forever delayed even though G is is infinitely-often true. The difference between weakly-fair and strongly-fair scheduling policies is illustrated by the following program.</p></div><div lang="zh-CN"><p>如果 <code>cobegin</code> 无条件公平，并且只要条件 G 成为真且此后一直为真，就不会让任何有执行资格且正在等待 G 的有条件原子动作无限期地等下去，就称这个 <code>cobegin</code> 是弱公平的。相比之下，如果 <code>cobegin</code> 无条件公平，并且只要 G 有无穷多次为真，就不会让任何有执行资格且正在等待 G 的有条件原子动作无限期地等下去，就称这个 <code>cobegin</code> 是强公平的。下面的程序说明了弱公平调度策略和强公平调度策略之间的区别。</p></div></div>

```text
continue := true; proceed := false;
cobegin
    Loop: do continue → proceed := true;
                        proceed := false
          od
  //
    Stop: ⟨if proceed → continue := false fi⟩
coend
```

<div class="bilingual-unit"><div lang="en"><p>If the <code>cobegin</code> is strongly-fair, then Loop will terminate; if it is only weakly-fair, then Loop need not terminate because the condition on which Stop is waiting is not continuously enabled.</p></div><div lang="zh-CN"><p>如果 <code>cobegin</code> 是强公平的，那么 Loop 会终止。如果只满足弱公平性，那么 Loop 不一定终止，因为 Stop 等待的条件并非持续成立。</p></div></div>

#### Revising Proof Outline Logic｜修订证明纲要逻辑

<div class="bilingual-unit"><div lang="en"><p>When angle brackets are permitted in programs, an assignment statement that is part of an angle-bracketed statement can be ignored in proving interference freedom because it is only part of an atomic action; it suffices to establish that the entire segment of code enclosed in angle brackets does not cause interference. For example, if α is an assignment statement in ⟨S⟩, then instead of checking that NI(α, A) is a theorem, it suffices to check that NI(⟨S⟩, A) is one.<sup><a href="#fn-9">9</a></sup> Enclosing groups of statements in angle brackets reduces the number of interference freedom formulas that must be checked, but eliminates concurrency.</p></div><div lang="zh-CN"><p>当程序允许使用尖括号时，在证明无干扰性时可以忽略尖括号所括语句内的赋值语句，因为它只是一个原子动作的一部分。只需证明尖括号内的整段代码不会引起干扰即可。例如，如果 α 是 ⟨S⟩ 中的一条赋值语句，就无须检验 NI(α, A) 是不是定理，只需检验 NI(⟨S⟩, A) 是不是定理。<sup><a href="#fn-9">9</a></sup> 用尖括号把几条语句括在一起，减少了必须检验的无干扰性公式的数量，但也消除了并发性。</p></div></div>

<div class="bilingual-unit" id="fn-9"><div lang="en"><p>9. Since only syntactically valid programs can be enclosed in angle brackets, NI(⟨S⟩, A) will be a formula of Proof Outline Logic.</p></div><div lang="zh-CN"><p>9. 由于尖括号中只能放语法正确的程序，因此 NI(⟨S⟩, A) 是证明纲要逻辑的一个公式。</p></div></div>

<div class="bilingual-unit"><div lang="en"><p>Of course, checking NI(⟨S⟩, A) requires proving theorems of Proof Outline Logic about programs enclosed in angle brackets. The following inference rule permits this.</p></div><div lang="zh-CN"><p>当然，检验 NI(⟨S⟩, A) 需要证明关于尖括号内程序的证明纲要逻辑定理。以下推理规则使我们可以做到这一点。</p></div></div>

<div class="bilingual-unit"><div lang="en"><p>(6.3) <strong>Synchronization Rule:</strong></p></div><div lang="zh-CN"><p>(6.3) <strong>同步规则</strong></p></div></div>

```text
 {P} Ŝ {Q}
───────────
{P} ⟨Ŝ⟩ {Q}
```

<div class="bilingual-unit"><div lang="en"><p>Enclosing a program in angle brackets also simplifies establishing interference freedom by eliminating some control points. ⟨S⟩ contains no internal control points, no matter how many control points S contains. Because ⟨S⟩ contains no internal control points, assertions appearing inside ⟨S⟩ cannot be invalidated by execution of other processes. This means that when showing interference freedom, it is never necessary to show NI(α, A) for an assertion A appearing within angle-brackets. Also note that since assertions appearing inside ⟨S⟩ are not associated with control points, they are, by definition, not part of a complete proof outline. Thus, we omit them in constructing a proof outline for a concurrent program.</p></div><div lang="zh-CN"><p>用尖括号括起程序还会消除一些控制点，从而简化无干扰性的证明。不管 S 含有多少个控制点，⟨S⟩ 都不含内部控制点。由于 ⟨S⟩ 不含内部控制点，其他进程的执行就不可能使 ⟨S⟩ 内的断言失效。这意味着证明无干扰性时，永远不必对尖括号内的断言 A 证明 NI(α, A)。还要注意，由于 ⟨S⟩ 内的断言不与控制点关联，按照定义，它们不属于完整的证明纲要。因此，为并发程序构造证明纲要时，我们将其省去。</p></div></div>

<div class="bilingual-unit"><div lang="en"><p>We can now reformulate hypothesis (d) of <code>cobegin</code> Rule (5.8) to take advantage of these simplifications to the interference freedom obligations. Define an assignment action to be any assignment statement not in angle brackets or any angle-bracketed program containing an assignment statement. Then, we have</p></div><div lang="zh-CN"><p>现在，我们可以重新表述 <code>cobegin</code> 规则 (5.8) 的假设 (d)，利用上述简化无干扰性证明义务的办法。我们把不在尖括号内的任何赋值语句，或由尖括号括起且包含赋值语句的任何程序，定义为赋值动作。于是得到</p></div></div>

<div class="bilingual-unit"><div lang="en"><p>(6.4) <strong>cobegin Rule:</strong></p></div><div lang="zh-CN"><p>(6.4) <strong>cobegin 规则</strong></p></div></div>

```text
(a) For all i, 1≤i≤n: POᵢ is complete and ⊢ POᵢ.
(b) P ⇒ (pre(PO₁) ∧ pre(PO₂) ∧ ··· ∧ pre(POₙ)),
(c) (post(PO₁) ∧ post(PO₂) ∧ ··· ∧ post(POₙ)) ⇒ Q,
(d) For every assignment action α in POᵢ
      For every assertion A in POⱼ, j≠i: ⊢ NI(α, A)
──────────────────────────────────────────────────
 {P} cobegin PO₁ // PO₂ // ··· // POₙ coend {Q}
```

<div lang="zh-CN"><p>（a） 对所有满足 1≤i≤n 的 i，POᵢ 都是完整的，且 ⊢ POᵢ。</p></div>

<div lang="zh-CN"><p>（d） 对 POᵢ 中的每个赋值动作 α，以及 POⱼ（j≠i）中的每个断言 A，都有 ⊢ NI(α, A)。</p></div>

### 6.3. Controlling Interference｜6.3. 控制干扰

<div class="bilingual-unit"><div lang="en"><p>In order to understand how synchronization mechanisms can be used to prevent interference, suppose that interference freedom cannot be established in the following program because NI(α, A) is not a theorem.</p></div><div lang="zh-CN"><p>为了理解怎样利用同步机制防止干扰，假设在以下程序中，由于 NI(α, A) 不是定理，我们无法证明无干扰性。</p></div></div>

```text
cobegin
    Process₁: … {pre(α)} α …
  //
    Process₂: … S1 {A} S2 …
coend
```

<div class="bilingual-unit"><div lang="en"><p>Moreover, suppose pre(α) cannot be strengthened nor A weakened so that interference is eliminated as prescribed by (5.10) and (5.11). Thus, α interferes with A and the only way to avoid that interference is to ensure that α is not executed when the control point between S1 and S2 is eligible.</p></div><div lang="zh-CN"><p>再假设我们既不能加强 pre(α)，也不能削弱 A，以便按 (5.10) 和 (5.11) 给出的办法消除干扰。于是，α 干扰 A，避免这一干扰的唯一途径就是保证当 S1 和 S2 之间的控制点有执行资格时不执行 α。</p></div></div>

<div class="bilingual-unit"><div lang="en"><p>Either mutual exclusion or condition synchronization can be used to prevent such undesirable interleavings. Mutual exclusion can be used to eliminate the control point between S1 and S2 by constructing a single atomic action,</p></div><div lang="zh-CN"><p>互斥或条件同步都能防止这类不希望出现的交错。可以利用互斥，把 S1 和 S2 合为如下一个原子动作，从而消除它们之间的控制点。</p></div></div>

```text
⟨S1; S2⟩.
```

<div class="bilingual-unit"><div lang="en"><p>Alternatively, condition synchronization can be used to delay α until the state is such that executing α could not interfere with A,</p></div><div lang="zh-CN"><p>也可以利用条件同步，推迟 α 的执行，直到进入一个执行 α 不会干扰 A 的状态。</p></div></div>

```text
⟨if ¬A ∨ wp(α, A) → α fi⟩
```

<div class="bilingual-unit"><div lang="en"><p>where wp(α, A) is the set of states in which executing α leads to termination in a state satisfying A. These two techniques are summarized by:</p></div><div lang="zh-CN"><p>其中 wp(α, A) 是这样一组状态，从这些状态出发执行 α，将在一个满足 A 的状态下终止。这两种方法可概括如下。</p></div></div>

<div class="bilingual-unit"><div lang="en"><p>(6.5) <strong>Eliminating Interference by Mutual Exclusion.</strong> To eliminate interference of assignment action α with an assertion A, include the program text surrounding A in angle brackets. □</p></div><div lang="zh-CN"><p>(6.5) <strong>通过互斥消除干扰。</strong> 要消除赋值动作 α 对断言 A 的干扰，可用尖括号把 A 周围的程序文本括起来。□</p></div></div>

<div class="bilingual-unit"><div lang="en"><p>(6.6) <strong>Eliminating Interference by Condition Synchronization.</strong> To eliminate interference of assignment action α with an assertion A, construct a conditional atomic action that includes α and delays α when its execution would invalidate A. □</p></div><div lang="zh-CN"><p>(6.6) <strong>通过条件同步消除干扰。</strong> 要消除赋值动作 α 对断言 A 的干扰，可构造一个包含 α 的有条件原子动作，使其在执行 α 会使 A 失效时推迟 α 的执行。□</p></div></div>

#### Bank Example｜银行示例

<div class="bilingual-unit"><div lang="en"><p>To illustrate these techniques, consider a concurrent program to model a bank. The bank manages a collection of accounts</p></div><div lang="zh-CN"><p>为了说明这些方法，考虑一个模拟银行的并发程序。该银行管理一组账户，</p></div></div>

```text
var acnt[1..n] : integer,
```

<div class="bilingual-unit"><div lang="en"><p>supports transactions to transfer money from one account to another, and has an auditor to check for embezzlement.</p></div><div lang="zh-CN"><p>支持从一个账户向另一个账户转账的事务，还设有一名审计员检查有无挪用资金的情况。</p></div></div>

<div class="bilingual-unit"><div lang="en"><p>A transaction to transfer $20 from account gra to account fbs does not change the total deposits at the bank. Assuming 1≤gra≤n, 1≤fbs≤n, and that acnt[gra]≥20, a proof outline for a program to implement such a transfer of funds is given by</p></div><div lang="zh-CN"><p>从账户 gra 转 20 美元到账户 fbs 的事务不会改变银行的存款总额。假设 1≤gra≤n、1≤fbs≤n 且 acnt[gra]≥20，以下是实现这笔转账的程序的证明纲要。</p></div></div>

```text
Transfer: {T=(Σi: 1≤i≤n: acnt[i]) ∧ acnt[gra]=G ∧ acnt[fbs]=F}
       α: acnt[gra], acnt[fbs] := acnt[gra]−20, acnt[fbs]+20
          {T=(Σi: 1≤i≤n: acnt[i]) ∧ acnt[gra]=G−20 ∧ acnt[fbs]=F+20}
```

<div class="bilingual-unit"><div lang="en"><p>An auditor checks each account, accumulating the bank’s total deposits. If this total is not equal to totdeps, which we assume is initialized to the sum of the accounts, then funds have been embezzled and boolean program variable embzl is set accordingly. This is implemented by:</p></div><div lang="zh-CN"><p>审计员逐个检查账户，累加得到银行的存款总额。我们假设 totdeps 的初值为各账户余额之和。如果这次算出的总额不等于 totdeps，就说明资金遭到挪用，程序会相应地设置布尔变量 embzl。实现如下。</p></div></div>

```text
Auditor: {totdeps=T=(Σi: 1≤i≤n: acnt[i])}
         j, cash := 0, 0;
         {A1: j=0 ∧ cash=(Σi: 1≤i≤j: acnt[i]) ∧ totdeps=T}
         do j≠n → {A2: 0≤j<n ∧ cash=(Σi: 1≤i≤j: acnt[i]) ∧ totdeps=T}
                  cash, j := cash+acnt[j+1], j+1
                  {A3: 0≤j≤n ∧ cash=(Σi: 1≤i≤j: acnt[i]) ∧ totdeps=T}
         od;
         {A4: cash=(Σi: 1≤i≤n: acnt[i]) ∧ totdeps=T}
         embzl := (cash≠totdeps)
         {A5: embzl ⇔ cash≠T}
```

<div class="bilingual-unit"><div lang="en"><p>The proof outlines for Transfer and Auditor are not interference free: NI(α, A2) and NI(α, A3) are not theorems. The problem is that whenever gra≤j≤fbs or fbs≤j≤gra, executing α can change the value of (Σi: 1≤i≤j: acnt[i]) without changing the value of cash, thereby invalidating A2 and/or A3.</p></div><div lang="zh-CN"><p>Transfer 和 Auditor 的证明纲要不具备无干扰性，NI(α, A2) 和 NI(α, A3) 都不是定理。问题在于，每当 gra≤j≤fbs 或 fbs≤j≤gra 时，执行 α 可能会改变 (Σi: 1≤i≤j: acnt[i]) 的值，却不改变 cash 的值，从而使 A2 或 A3 或二者同时失效。</p></div></div>

<div class="bilingual-unit"><div lang="en"><p>This interference can be avoided by using mutual exclusion as described by (6.5) to eliminate the control points at A2 and A3. We do this by enclosing the <code>do</code> in Auditor within angle brackets.</p></div><div lang="zh-CN"><p>可以按 (6.5) 所述，利用互斥消除 A2 和 A3 处的控制点，避免这一干扰。为此，我们把 Auditor 中的 <code>do</code> 语句用尖括号括起来。</p></div></div>

```text
Auditor: {totdeps=T=(Σi: 1≤i≤n: acnt[i])}
         j, cash := 0, 0;
         {A1: j=0 ∧ cash=(Σi: 1≤i≤j: acnt[i]) ∧ totdeps=T}
         ⟨do j≠n → cash, j := cash+acnt[j+1], j+1 od⟩;
         {A4: cash=(Σi: 1≤i≤n: acnt[i]) ∧ totdeps=T}
         embzl := (cash≠totdeps)
         {A5: embzl ⇔ cash≠T}
```

<div class="bilingual-unit"><div lang="en"><p>The result is a proof outline that is interference free and satisfies all the other requirements of <code>cobegin</code> Rule (6.4). Unfortunately, this change causes almost all of Auditor to be executed without interruption. This can delay execution of Transfer, which is undesirable.</p></div><div lang="zh-CN"><p>由此得到的证明纲要具备无干扰性，也满足 <code>cobegin</code> 规则 (6.4) 的所有其他要求。遗憾的是，这一改动使 Auditor 几乎从头到尾都不能被中断。这可能延误 Transfer 的执行，非我们所愿。</p></div></div>

<div class="bilingual-unit"><div lang="en"><p>Another way to prevent interference of α with A2 and A3 is by using condition synchronization, as described by (6.6). We prevent α from executing unless (gra&lt;j ∧ fbs&lt;j) ∨ (gra&gt;j ∧ fbs&gt;j) holds by defining a conditional atomic action:</p></div><div lang="zh-CN"><p>防止 α 干扰 A2 和 A3 的另一种方法，是按 (6.6) 所述使用条件同步。我们定义如下有条件原子动作，只有当 (gra&lt;j ∧ fbs&lt;j) ∨ (gra&gt;j ∧ fbs&gt;j) 成立时，才允许执行 α。</p></div></div>

```text
α′: ⟨if (gra<j ∧ fbs<j) ∨ (gra>j ∧ fbs>j) → α fi⟩
```

<div class="bilingual-unit"><div lang="en"><p>Now, α is no longer an assignment action, although α′ is. Showing interference freedom requires that NI(α′, A1) and NI(α′, A2) be theorems; they are. Transfer and Auditor are interference free and the resulting theorem of Proof Outline Logic, including initialization and declarations, is given in Figure 6.1.</p></div><div lang="zh-CN"><p>现在，α 不再是赋值动作，α′ 则是。要证明无干扰性，NI(α′, A1) 和 NI(α′, A2) 必须是定理，而它们的确都是。Transfer 和 Auditor 互不干扰，所得证明纲要逻辑的定理连同初始化和声明见图 6.1。</p></div></div>

```text
var acnt[1..n] : integer;
    j, cash : integer initial 0;
    totdeps : integer initial (Σi: 1≤i≤n: acnt[i]);
    embzl : boolean

{j=0 ∧ totdeps=T=(Σi: 1≤i≤n: acnt[i])}

cobegin
    Transfer: {T=(Σi: 1≤i≤n: acnt[i]) ∧ acnt[gra]=G ∧ acnt[fbs]=F}
              ⟨if (gra<j ∧ fbs<j) ∨ (gra>j ∧ fbs>j) →
                  acnt[gra], acnt[fbs] := acnt[gra]−20, acnt[fbs]+20 fi⟩
              {T=(Σi: 1≤i≤n: acnt[i]) ∧ acnt[gra]=G−20 ∧ acnt[fbs]=F+20}
  //
    Auditor:  {j=0 ∧ cash=(Σi: 1≤i≤j: acnt[i]) ∧ totdeps=T}
              do j≠n → {0≤j<n ∧ cash=(Σi: 1≤i≤j: acnt[i])
                        ∧ totdeps=T}
                       cash, j := cash+acnt[j+1], j+1
                       {0≤j≤n ∧ cash=(Σi: 1≤i≤j: acnt[i])
                        ∧ totdeps=T}
              od;
              {cash=(Σi: 1≤i≤n: acnt[i]) ∧ totdeps=T}
              embzl := (cash≠totdeps)
              {embzl ⇔ (cash≠T)}
coend
{acnt[gra]=G−20 ∧ acnt[fbs]=F+20 ∧ embzl⇔(cash≠T)}
```

<div class="bilingual-unit"><div lang="en"><p><strong>Figure 6.1.</strong> Bank Proof Outline</p></div><div lang="zh-CN"><p><strong>图 6.1</strong> 银行示例的证明纲要</p></div></div>

## 7. Auxiliary Variables｜7. 辅助变量

<div class="bilingual-unit"><div lang="en"><p>The logic we have presented for reasoning about programs containing <code>cobegin</code> statements is not complete. There exist proof outlines that are valid but not provable using Proof Outline Logic. To illustrate the problem, consider a program to increment x by 2.</p></div><div lang="zh-CN"><p>我们给出的这套对包含 <code>cobegin</code> 语句的程序进行推理的逻辑并不完备。有些证明纲要虽然有效，却无法用证明纲要逻辑证明。为了说明这一问题，考虑一个把 x 增加 2 的程序。</p></div></div>

```text
(7.1)   cobegin  α₁: x := x+1  //  α₂: x := x+1  coend
```

<div class="bilingual-unit"><div lang="en"><p>We start by constructing complete valid proof outlines for each process in isolation.</p></div><div lang="zh-CN"><p>我们先分别为各个独立执行的进程构造完整且有效的证明纲要。</p></div></div>

```text
{x=X}  α₁: x := x+1  {x=X+1}

{x=X}  α₂: x := x+1  {x=X+1}
```

<div class="bilingual-unit"><div lang="en"><p>Combining these yields a complete proof outline for the <code>cobegin</code>:</p></div><div lang="zh-CN"><p>把它们组合起来，就得到 <code>cobegin</code> 的一个完整证明纲要。</p></div></div>

```text
{P: x=X}
cobegin
    {P1: x=X} α₁: x := x+1 {Q1: x=X+1}
  //
    {P2: x=X} α₂: x := x+1 {Q2: x=X+1}
coend
{Q: x=X+1}
```

<div class="bilingual-unit"><div lang="en"><p>Hypothesis (d) of <code>cobegin</code> Rule (6.4) requires that four interference-freedom formulas be proved: NI(α₁, P2), NI(α₁, Q2), NI(α₂, P1), and NI(α₂, Q1).</p></div><div lang="zh-CN"><p><code>cobegin</code> 规则 (6.4) 的假设 (d) 要求证明四个无干扰性公式，即 NI(α₁, P2)、NI(α₁, Q2)、NI(α₂, P1) 和 NI(α₂, Q1)。</p></div></div>

<div class="bilingual-unit"><div lang="en"><p>The first, NI(α₁, P2), is not a theorem. Since there is no way to strengthen pre(α₁) and still have it implied by P, we use (5.11) and weaken P2 to x=X ∨ x=X+1. This particular weakening was selected to account for possible execution of α₁ when x=X. We then recompute Q2 accordingly. A similar argument suggests that P1 and Q1 be weakened, resulting in a revised proof outline:</p></div><div lang="zh-CN"><p>第一个公式 NI(α₁, P2) 不是定理。由于无法在加强 pre(α₁) 的同时仍让 P 蕴含它，我们利用 (5.11) 将 P2 削弱为 x=X ∨ x=X+1。之所以选择这样削弱，是为了考虑到 x=X 时执行 α₁ 的可能性。然后，我们相应地重新计算 Q2。类似的推理表明，也应该削弱 P1 和 Q1。修订后的证明纲要如下。</p></div></div>

```text
(7.2)   {P: x=X}
        cobegin
            {P1: x=X ∨ x=X+1}
            α₁: x := x+1
            {Q1: x=X+1 ∨ x=X+2}
          //
            {P2: x=X ∨ x=X+1}
            α₂: x := x+1
            {Q2: x=X+1 ∨ x=X+2}
        coend
        {Q: x=X+1 ∨ x=X+2}
```

<div class="bilingual-unit"><div lang="en"><p>Q is still not as expected. Moreover, there is still interference! Weakening P1, Q1, P2, and Q2 again results in another proof outline:</p></div><div lang="zh-CN"><p>Q 仍未达到预期。而且干扰依然存在！再次削弱 P1、Q1、P2 和 Q2，就又得到一个证明纲要。</p></div></div>

```text
{P: x=X}
cobegin
    {P1: x=X ∨ x=X+1 ∨ x=X+2}
    α₁: x := x+1
    {Q1: x=X+1 ∨ x=X+2 ∨ x=X+3}
  //
    {P2: x=X ∨ x=X+1 ∨ x=X+2}
    α₂: x := x+1
    {Q2: x=X+1 ∨ x=X+2 ∨ x=X+3}
coend
{Q: x=X+1 ∨ x=X+2 ∨ x=X+3}
```

<div class="bilingual-unit"><div lang="en"><p>Q is still not x=X+2 and there is still interference.</p></div><div lang="zh-CN"><p>Q 仍然不是 x=X+2，干扰也依然存在。</p></div></div>

<div class="bilingual-unit"><div lang="en"><p>By now, it should be clear that additional weakening will not result in an interference-free proof outline. In fact, the strongest theorem of Proof Outline Logic that can be proved about (7.1) is:</p></div><div lang="zh-CN"><p>现在应该可以看出，继续削弱下去也得不到无干扰的证明纲要。事实上，对于 (7.1)，用证明纲要逻辑所能证明的最强定理是</p></div></div>

```text
(7.3)   {P: x=X}
        cobegin
            {P1: x≥X} x := x+1 {Q1: x>X}
          //
            {P2: x≥X} x := x+1 {Q2: x>X}
        coend
        {Q: x>X}
```

<div class="bilingual-unit"><div lang="en"><p>Clearly, this is not satisfactory.</p></div><div lang="zh-CN"><p>显然，这不能令人满意。</p></div></div>

<div class="bilingual-unit"><div lang="en"><p>To understand the problem, return to (7.2) where we were required, but unable, to prove NI(α₁, P2). One might reason as follows that α₁ cannot interfere with P2.</p></div><div lang="zh-CN"><p>为了弄清问题所在，回到 (7.2)。当时我们必须证明 NI(α₁, P2)，却没能证明。有人或许会用以下推理来说明 α₁ 不可能干扰 P2。</p></div></div>

<div class="bilingual-unit"><div lang="en"><p>If α₁ is eligible then it cannot have executed. Execution of α₁ interferes with P2 only if the control point at P2 is eligible, from which we conclude that α₁ can interfere with P2 only if α₂ has not yet executed. Thus, α₁ can interfere with P2 only if x=X. Executing α₁ in a state satisfying x=X terminates in a state satisfying x=X+1. So, α₁ cannot invalidate P2 of (7.2).</p></div><div lang="zh-CN"><p>如果 α₁ 有执行资格，就不可能已经执行过。只有在 P2 处的控制点有执行资格时，执行 α₁ 才会干扰 P2。由此可知，只有在 α₂ 尚未执行时，α₁ 才可能干扰 P2。因此，只有在 x=X 时，α₁ 才可能干扰 P2。从满足 x=X 的状态出发执行 α₁，会在满足 x=X+1 的状态下终止。所以，α₁ 不可能使 (7.2) 中的 P2 失效。</p></div></div>

<div class="bilingual-unit"><div lang="en"><p>The crux of this operational argument is that in (7.2), x=X whenever α₁ is eligible and the control point with which P2 is associated is also eligible. By contrast, the precondition of NI(α₁, P2), which should characterize states in which α₁ can be executed while the control point with which P2 is associated is eligible, is x=X ∨ x=X+1, and this is too weak due to the second disjunct. We must strengthen pre(NI(α₁, P2)).</p></div><div lang="zh-CN"><p>这个基于操作的论证，关键在于 (7.2) 中每当 α₁ 和 P2 所关联的控制点都有执行资格时，x=X 就成立。相比之下，NI(α₁, P2) 的前置条件本应刻画这样一些状态，即当 P2 所关联的控制点有执行资格时，α₁ 能在这些状态下执行。可这个前置条件却是 x=X ∨ x=X+1，第二个析取项使它过弱了。我们必须加强 pre(NI(α₁, P2))。</p></div></div>

### 7.1. Reasoning About the Hidden State｜7.1. 关于隐藏状态的推理

<div class="bilingual-unit"><div lang="en"><p>Reasoning about (7.1) requires information about the values of program counters. In retrospect, it should not be surprising that program counters are required for reasoning about some programs, since the program counter is an integral part of the program state—it determines what can be executed next. We use the term hidden state for that portion of the program state not stored in program variables. The hidden state of a concurrent program includes the program counters of its processes. It can include other information, as well. For example, when message passing is used for communication, the hidden state includes information about messages that have been sent but not yet received, since that information is not stored in the program variable of any process, yet effects execution of the receiver.</p></div><div lang="zh-CN"><p>要对 (7.1) 进行推理，需要知道程序计数器的值。回过头来看，对某些程序进行推理时需要程序计数器，并不奇怪，因为程序计数器是程序状态不可分割的一部分，它决定了接下来能执行什么。我们把程序状态中没有存放在程序变量里的那部分称为隐藏状态。并发程序的隐藏状态包括各个进程的程序计数器，也可以包括其他信息。例如，使用消息传递进行通信时，隐藏状态就包含有关已发送而尚未接收的消息的信息，因为这些信息没有存放在任何进程的程序变量中，却会影响接收方的执行。</p></div></div>

<div class="bilingual-unit"><div lang="en"><p>The question, then, is how information about the hidden state can be included in assertions. One obvious approach is to define some predicates for this purpose. There are difficulties with this approach. First, inference rules must be devised for reasoning about assertions containing such predicates. Second, Assertion Restriction (5.6a) would no longer hold. Interference Freedom (5.7) would then require that NI(α, A) be proved for every text α between assertions in a proof outline, instead of just for assignment actions. Since NI(α, A) might not even be a formula of Proof Outline Logic—for example, if α were a fragment of a statement, such as a guard in a <code>do</code>—we would then have to extend Proof Outline Logic.</p></div><div lang="zh-CN"><p>那么，问题就在于如何在断言中纳入有关隐藏状态的信息。一个显而易见的办法是为此定义一些谓词。这个办法有一些困难。第一，必须设计出能对含这类谓词的断言进行推理的推理规则。第二，断言限制 (5.6a) 将不再成立。这样一来，按无干扰性 (5.7) 的要求，就必须对证明纲要中断言之间的每一段文本 α 证明 NI(α, A)，而不能仅限于赋值动作。由于 NI(α, A) 甚至可能不是证明纲要逻辑的公式，比如 α 只是一条语句的片段，如 <code>do</code> 语句中的一个卫式，我们就不得不扩充证明纲要逻辑。</p></div></div>

<div class="bilingual-unit"><div lang="en"><p>Another approach for including hidden-state information in assertions is based on auxiliary variables. An auxiliary variable is one that is added to a program solely for use in the assertions of a proof outline. The value of an auxiliary variable is altered by statements that are added to the program so that the auxiliary variable reflects the hidden state. This approach does not suffer the disadvantages of the previous one. Proof Outline Logic can be used to reason about the values of auxiliary variables, hence additional inference rules are not required to reason about the hidden state. And, since the value of an auxiliary variable can be changed only by executing an assignment statement, Assertion Restriction (5.6) remains satisfied. Therefore, the interference freedom obligations are unaltered.</p></div><div lang="zh-CN"><p>另一种在断言中纳入隐藏状态信息的办法基于辅助变量。辅助变量是专为在证明纲要的断言中使用而添加到程序中的变量。我们在程序中添加一些语句来改变辅助变量的值，使它反映隐藏状态。这种办法没有前一种办法的缺点。可以用证明纲要逻辑来推理辅助变量的值，所以对隐藏状态进行推理不需要再引入推理规则。而且，只有执行赋值语句才能改变辅助变量的值，因此断言限制 (5.6) 依然得到满足。这样，无干扰性的证明义务就不变。</p></div></div>

<div class="bilingual-unit"><div lang="en"><p>It is important to be able to distinguish the auxiliary variables in a proof outline from the program variables. In these notes, names of auxiliary variables start with an upper-case letter and are typeset in italics; this distinguishes them from program variables, which always start with a lower-case letter, and from logical variables, which are typeset in roman.</p></div><div lang="zh-CN"><p>在证明纲要中，能够区分辅助变量和程序变量很重要。在本讲义里，辅助变量名以大写字母开头，用斜体排印。这样就能把它们同总以小写字母开头的程序变量以及用正体排印的逻辑变量区分开来。</p></div></div>

<div class="bilingual-unit"><div lang="en"><p>Unrestricted use of auxiliary variables in proof outlines would destroy the soundness of Proof Outline Logic. Although we might use auxiliary variables when constructing a proof, a program is executed without the auxiliary variables present and therefore auxiliary variables must not influence the behavior of the program in which they are embedded. To ensure this, we require</p></div><div lang="zh-CN"><p>在证明纲要中不加限制地使用辅助变量，会破坏证明纲要逻辑的可靠性。构造证明时我们或许会用到辅助变量，但实际执行程序时并不存在辅助变量，所以辅助变量不得影响其所在程序的行为。为了保证这一点，我们提出下述要求。</p></div></div>

<div class="bilingual-unit"><div lang="en"><p>(7.4) <strong>Auxiliary Variable Restriction.</strong> Auxiliary variables appear only in assignment statements x̄ := ē where if the i<sup>th</sup> expression in ē references an auxiliary variable, then the i<sup>th</sup> target in x̄ is an auxiliary variable. □</p></div><div lang="zh-CN"><p>（7.4）<strong>辅助变量限制。</strong> 辅助变量只能出现在这样的赋值语句 x̄ := ē 中，若 ē 中的第 i 个表达式引用一个辅助变量，那么 x̄ 中的第 i 个赋值目标就是一个辅助变量。□</p></div></div>

<div class="bilingual-unit"><div lang="en"><p>This prevents program variables from obtaining their values from auxiliary variables and therefore prevents auxiliary variables from influencing execution. Note that (7.4) is not really a restriction, since we use auxiliary variables only to make hidden-state information visible in assertions.</p></div><div lang="zh-CN"><p>这样可以防止程序变量从辅助变量取得值，进而防止辅助变量影响执行。注意，(7.4) 实际上算不上什么限制，因为我们使用辅助变量，唯一目的就是使隐藏状态的信息在断言中可见。</p></div></div>

<div class="bilingual-unit"><div lang="en"><p>Since auxiliary variables are added to a program solely for purposes of constructing a proof outline, we must be able to delete them when extracting the program that was the subject of the proof. The following inference rule of Proof Outline Logic permits this.</p></div><div lang="zh-CN"><p>既然在程序中添加辅助变量仅仅是为了构造证明纲要，那么在提取作为证明对象的程序时，就必须能把它们删除。证明纲要逻辑的下述推理规则允许我们这么做。</p></div></div>

<div class="bilingual-unit"><div lang="en"><p>(7.5) <strong>Auxiliary Variable Deletion Rule:</strong> Let AV be a set of auxiliary variables in annotated program Ŝ and let Ŝ∣<sub>AV</sub> be the annotated program that results when all assignments to variables in AV are deleted from S. If P, Q, and the assertions in Ŝ do not mention any variable in AV, then</p></div><div lang="zh-CN"><p>（7.5）<strong>辅助变量删除规则。</strong> 设 AV 是带注解的程序 Ŝ 中的一个辅助变量集合，Ŝ∣<sub>AV</sub> 是从 S 中删去对 AV 中变量的所有赋值后得到的带注解的程序。如果 P、Q 和 Ŝ 中的断言都没有提到 AV 中的任何变量，那么</p></div></div>

```text
  {P} Ŝ {Q}
──────────────
{P} Ŝ∣_AV {Q}
```

<div class="bilingual-unit"><div lang="en"><p>The inference rule does not permit deletion of an auxiliary variable mentioned in an assertion because it would then be possible to infer the invalid proof outline</p></div><div lang="zh-CN"><p>这条推理规则不允许删除断言中提及的辅助变量，否则就有可能推导出下面这个无效的证明纲要</p></div></div>

```text
{Aux=0} skip {Aux=1}
```

<div class="bilingual-unit"><div lang="en"><p>from the theorem</p></div><div lang="zh-CN"><p>而推导所依据的定理是</p></div></div>

```text
{Aux=0} Aux := 1 {Aux=1}.
```

### 7.2. Example Revisited｜7.2. 重看前例

<div class="bilingual-unit"><div lang="en"><p>Using auxiliary variables, it is a simple matter to prove that (7.1) increments x by 2. We define auxiliary variables Done1 and Done2 and modify (7.1) so that Done1 (Done2) is true only after the first (second) process has incremented x.</p></div><div lang="zh-CN"><p>有了辅助变量，证明 (7.1) 使 x 增加 2 就很简单了。我们定义辅助变量 Done1 和 Done2，并修改 (7.1)，使 Done1（Done2）只有在第一个（第二个）进程已将 x 增加之后才为真。</p></div></div>

```text
(7.6)   {x=X}
        Done1, Done2 := false, false;
        {P: x=X ∧ ¬Done1 ∧ ¬Done2}
        cobegin
            {P1: (¬Done2 ⇒ x=X) ∧ (Done2 ⇒ x=X+1) ∧ ¬Done1}
        α₁: x, Done1 := x+1, true
            {Q1: (¬Done2 ⇒ x=X+1) ∧ (Done2 ⇒ x=X+2) ∧ Done1}
        //
            {P2: (¬Done1 ⇒ x=X) ∧ (Done1 ⇒ x=X+1) ∧ ¬Done2}
        α₂: x, Done2 := x+1, true
            {Q2: (¬Done1 ⇒ x=X+1) ∧ (Done1 ⇒ x=X+2) ∧ Done2}
        coend
        {Q: x=X+2}
```

<div class="bilingual-unit"><div lang="en"><p>We now establish that this proof outline is a theorem. The proof outline</p></div><div lang="zh-CN"><p>现在来证明这个证明纲要是一个定理。证明纲要</p></div></div>

```text
{x=X} Done1, Done2 := false, false {P}
```

<div class="bilingual-unit"><div lang="en"><p>is a theorem due to Assignment Axiom (3.3). Both P ⇒ (P1 ∧ P2) and (Q1 ∧ Q2) ⇒ Q are valid as required by hypotheses (b) and (c) of <code>cobegin</code> Rule (6.4). Hypothesis (a) requires that the proof outline for each process in isolation be a theorem. This is easily established using Assignment Axiom (3.3) and then Rule of Consequence (3.7) and Deletion Rule (3.9).</p></div><div lang="zh-CN"><p>根据赋值公理 (3.3) 是一个定理。P ⇒ (P1 ∧ P2) 和 (Q1 ∧ Q2) ⇒ Q 都有效，满足了 <code>cobegin</code> 规则 (6.4) 的假设 (b) 和 (c)。假设 (a) 要求每个进程独立执行时的证明纲要都是定理。先用赋值公理 (3.3)，再用后果规则 (3.7) 和删除规则 (3.9)，便容易证明这一点。</p></div></div>

<div class="bilingual-unit"><div lang="en"><p>Finally, to satisfy hypothesis (d), we must show interference freedom. Expanding and simplifying NI(α₁, P2) yields,</p></div><div lang="zh-CN"><p>最后，为了满足假设 (d)，还必须证明无干扰性。展开并简化 NI(α₁, P2)，得到</p></div></div>

```text
{x=X ∧ ¬Done1 ∧ ¬Done2}
x, Done1 := x+1, true
{(¬Done1 ⇒ x=X) ∧ (Done1 ⇒ x=X+1) ∧ ¬Done2}
```

<div class="bilingual-unit"><div lang="en"><p>which is a theorem. NI(α₁, Q2), NI(α₂, P1), and NI(α₂, Q1) are also theorems. Thus, the proof is completed.</p></div><div lang="zh-CN"><p>这是一个定理。NI(α₁, Q2)、NI(α₂, P1) 和 NI(α₂, Q1) 也都是定理。至此，证明完毕。</p></div></div>

## 8. Proof Outline Invariants｜8. 证明纲要不变式

<div class="bilingual-unit"><div lang="en"><p>Checking interference freedom involves proving that a collection of proof outlines are theorems. This can be a tedious task. For example, establishing interference freedom for</p></div><div lang="zh-CN"><p>检验无干扰性需要证明一组证明纲要都是定理。这项工作可能很烦琐。例如，要证明</p></div></div>

```text
{P} cobegin PO₁ // PO₂ // ⋯ // POₙ coend {Q}
```

<div class="bilingual-unit"><div lang="en"><p>requires that</p></div><div lang="zh-CN"><p>具备无干扰性，就得证明</p></div></div>

```text
  Σ     Σ   assig(POᵢ) × assert(POⱼ)
i=1,n j=1,n
```

<div class="bilingual-unit"><div lang="en"><p>theorems be proved, where assig(PO) is the number of assignment actions in PO and assert(PO) is the number of assertions in PO. The value of this expression grows rapidly with the number and size of processes.</p></div><div lang="zh-CN"><p>这么多个定理，其中 assig(PO) 是 PO 中赋值动作的个数，assert(PO) 是 PO 中断言的个数。这个表达式的值随着进程数和进程规模的增加而迅速增大。</p></div></div>

<div class="bilingual-unit"><div lang="en"><p>Fortunately, there is an easier way to prove interference freedom. The technique is based on using a proof outline invariant—an assertion that is true initially and remains true throughout execution of a program.</p></div><div lang="zh-CN"><p>幸好还有一种更简便的证明无干扰性的方法。这个方法基于证明纲要不变式，即一个在初始时为真、且在程序执行的整个过程中始终为真的断言。</p></div></div>

<div class="bilingual-unit"><div lang="en"><p>(8.1) <strong>Proof Outline Invariant.</strong> An assertion I is an invariant of a proof outline PO provided</p></div><div lang="zh-CN"><p>（8.1）<strong>证明纲要不变式。</strong> 如果满足下述条件，断言 I 就是证明纲要 PO 的不变式。</p></div></div>

<div class="bilingual-unit"><div lang="en"><p>(a) pre(PO) ⇒ I, and</p></div><div lang="zh-CN"><p>（a）pre(PO) ⇒ I，并且</p></div></div>

<div class="bilingual-unit"><div lang="en"><p>(b) for every assignment action α in PO: {pre<sub>PO</sub>(α) ∧ I} α {I}. □</p></div><div lang="zh-CN"><p>（b）对 PO 中的每个赋值动作 α，都有 {pre<sub>PO</sub>(α) ∧ I} α {I}。□</p></div></div>

<div class="bilingual-unit"><div lang="en"><p>Observe that a proof outline invariant can be conjoined to every assertion in a proof outline without creating interference.</p></div><div lang="zh-CN"><p>请注意，证明纲要不变式可以与证明纲要中的每一个断言取合取，而不会造成干扰。</p></div></div>

<div class="bilingual-unit"><div lang="en"><p>Suppose every assertion A in the proof outline for a concurrent program is of the form I ∧ L<sub>A</sub>, where all variables mentioned in L<sub>A</sub> are altered only by the process containing A. Moreover, suppose we have established that the proof outline for each process (in isolation) is a theorem of Proof Outline Logic and that I is an invariant of each. Let α be an assignment action in one process. Thus, we have</p></div><div lang="zh-CN"><p>假设某一并发程序的证明纲要中的每个断言 A 都具有 I ∧ L<sub>A</sub> 的形式，其中 L<sub>A</sub> 提及的所有变量都只由包含 A 的那个进程改变。进一步假设，我们已经证明，每个进程（独立执行时）的证明纲要都是证明纲要逻辑的定理，且 I 是每一个证明纲要的不变式。设 α 是某个进程中的一个赋值动作。于是，有</p></div></div>

```text
(8.2)   {I ∧ L_pre(α)} α {I ∧ L_post(α)}.
```

<div class="bilingual-unit"><div lang="en"><p>Let A be an assertion in a different process from the one containing α. By assumption, A can be partitioned into the conjunction of invariant I and an assertion L<sub>A</sub> involving only variables altered by the process containing A. Moreover, no variable in L<sub>A</sub> affected by executing α.</p></div><div lang="zh-CN"><p>设 A 是另一个进程中的断言，该进程不含 α。根据假设，A 可以分解为不变式 I 和断言 L<sub>A</sub> 的合取，其中 L<sub>A</sub> 只涉及由包含 A 的进程改变的变量。而且，执行 α 不会影响 L<sub>A</sub> 中的任何变量。</p></div></div>

<div class="bilingual-unit"><div lang="en"><p>Therefore,</p></div><div lang="zh-CN"><p>因此，</p></div></div>

```text
(8.3)   {L_A} α {L_A}
```

<div class="bilingual-unit"><div lang="en"><p>is valid and, due to the relative completeness of Proof Outline Logic, is a theorem.</p></div><div lang="zh-CN"><p>是有效的，并且由于证明纲要逻辑具有相对完备性，它是一个定理。</p></div></div>

<div class="bilingual-unit"><div lang="en"><p>Proving NI(α, A) is equivalent to proving NI(α, I∧L<sub>A</sub>),</p></div><div lang="zh-CN"><p>证明 NI(α, A) 等价于证明 NI(α, I∧L<sub>A</sub>)，即</p></div></div>

```text
(8.4)   {I ∧ L_pre(α) ∧ I ∧ L_A} α {I ∧ L_A}.
```

<div class="bilingual-unit"><div lang="en"><p>However, (8.4) can be inferred directly from (8.2) and (8.3) using Conjunction Rule (3.10) and then Rule of Consequence (3.7) (and Deletion Rule (3.9)) to weaken the postcondition. Thus, there is no need to prove Proof Outline Logic theorems when establishing interference freedom if shared variables are related by an invariant. This allows <code>cobegin</code> Rule (6.4) to be simplified by changing hypothesis (d).</p></div><div lang="zh-CN"><p>然而，从 (8.2) 和 (8.3) 出发，先应用合取规则 (3.10)，再应用后果规则 (3.7)（以及删除规则 (3.9)）来削弱后置条件，就可以直接推得 (8.4)。因此，若共享变量之间的关系由一个不变式给出，建立无干扰性时就无须再证明证明纲要逻辑的定理。这样便可以通过修改假设 (d) 来简化 <code>cobegin</code> 规则 (6.4)。</p></div></div>

<div class="bilingual-unit"><div lang="en"><p>(8.5) <strong>cobegin Rule:</strong></p></div><div lang="zh-CN"><p>（8.5）<strong>cobegin 规则</strong></p></div></div>

```text
(a) For all i, 1≤i≤n: POᵢ is complete and ⊢ POᵢ,
(b) P ⇒ (pre(PO₁) ∧ pre(PO₂) ∧ ··· ∧ pre(POₙ)),
(c) (post(PO₁) ∧ post(PO₂) ∧ ··· ∧ post(POₙ)) ⇒ Q,
(d) For all i, 1≤i≤n, every assertion A in POᵢ is of the form
    I ∧ L_A, where
        i. L_A mentions variables changed only in process i
       ii. I is an invariant of POᵢ
─────────────────────────────────────────────────────────────
      {P} cobegin PO₁ // PO₂ // ··· // POₙ coend {Q}
```

<div lang="zh-CN"><p>（a）对所有满足 1≤i≤n 的 i，POᵢ 都是完整的，且 ⊢ POᵢ。</p></div>

<div lang="zh-CN"><p>（d）对所有满足 1≤i≤n 的 i，POᵢ 中每个断言 A 都具有 I ∧ L<sub>A</sub> 的形式。其中，i. L<sub>A</sub> 提及的变量只在进程 i 中改变，ii. I 是 POᵢ 的不变式。</p></div>

<div class="bilingual-unit"><div lang="en"><p>When (8.5) is used, establishing interference freedom is trivial. However, structuring an assertion A in terms of an invariant I and a local part L<sub>A</sub> can lead to somewhat longer and more complex assertions than might otherwise be required. This, in turn, results in more complex sequential proofs for hypothesis (a) of the new <code>cobegin</code> Rule.</p></div><div lang="zh-CN"><p>采用 (8.5) 时，证明无干扰性很简单。不过，把断言 A 组织成不变式 I 和局部部分 L<sub>A</sub>，可能使断言比原本需要的稍长、稍复杂。这又会使新 <code>cobegin</code> 规则中假设 (a) 所需的顺序证明变得更加复杂。</p></div></div>

### Example: Incrementing x｜示例：递增 x

<div class="bilingual-unit"><div lang="en"><p>To illustrate <code>cobegin</code> Rule (8.5), we return to program (7.1) to increment x by 2. During execution of (7.1), x contains the sum of three quantities: its initial value, the amount it has been incremented by the first process, and the amount it has been incremented by the second process. This can be formalized as an assertion,</p></div><div lang="zh-CN"><p>为了说明 <code>cobegin</code> 规则 (8.5)，我们再看使 x 增加 2 的程序 (7.1)。执行 (7.1) 时，x 的值为三个量之和，即它的初值、第一个进程使它增加的量和第二个进程使它增加的量。可将其形式化为下面的断言，</p></div></div>

```text
I: x = X + Z1 + Z2
```

<div class="bilingual-unit"><div lang="en"><p>where logical variable X is the initial value of x, auxiliary variable Z1 is the amount x has been incremented by the first process, and auxiliary variable Z2 is the amount x has been incremented by the second process. We now endeavor to construct a proof outline with I as an invariant.</p></div><div lang="zh-CN"><p>其中，逻辑变量 X 是 x 的初值，辅助变量 Z1 是第一个进程使 x 增加的量，辅助变量 Z2 是第二个进程使 x 增加的量。现在我们尝试构造一个以 I 为不变式的证明纲要。</p></div></div>

<div class="bilingual-unit"><div lang="en"><p>Initially, neither process has incremented x, so we should have Z1=Z2=0. This is easily established by the assignment statement <code>Z1, Z2 := 0, 0</code> which we can add to the program because Z1 and Z2 are auxiliary variables. Next, we ensure that Z1 is incremented whenever the first process increments x and that Z2 is incremented whenever the second process increments x. This is achieved by changing α₁ (α₂) into an assignment that increments Z1 (Z2) as x is incremented. A proof outline for the resulting program follows. Notice that assertions in the first process are structured as a conjunction of a proof outline invariant I and an assertion about Z1 and that Z1 is changed only in the first process. Assertions in the second process are structured similarly.</p></div><div lang="zh-CN"><p>起初两个进程都还没有增加 x，所以应有 Z1=Z2=0。赋值语句 <code>Z1, Z2 := 0, 0</code> 很容易就能做到这一点。因为 Z1 和 Z2 是辅助变量，所以我们可以把这条语句加入程序。接下来，要确保每当第一个进程增加 x 时，Z1 也随之增加，每当第二个进程增加 x 时，Z2 也随之增加。为此，把 α₁（α₂）改成在增加 x 的同时也增加 Z1（Z2）的赋值语句。所得程序的证明纲要如下。注意，第一个进程的断言由证明纲要不变式 I 和一个关于 Z1 的断言合取而成，而且 Z1 只在第一个进程中改变。第二个进程的断言结构与此类似。</p></div></div>

```text
{P: x=X}
Z1, Z2 := 0, 0;
{P′: I ∧ Z1=Z2=0}
cobegin
    {I ∧ Z1=0}  α₁: x, Z1 := x+1, Z1+1  {I ∧ Z1=1}
  //
    {I ∧ Z2=0}  α₂: x, Z2 := x+1, Z2+1  {I ∧ Z2=1}
coend
{Q′: I ∧ Z1=Z2=1}
{Q: x=X+2}
```

<div class="bilingual-unit"><div lang="en"><p>Using <code>cobegin</code> Rule (8.5), it is easy to establish that this proof outline is a theorem.</p></div><div lang="zh-CN"><p>利用 <code>cobegin</code> 规则 (8.5)，很容易证明这一证明纲要是一个定理。</p></div></div>

<div class="bilingual-unit"><div lang="en"><p>This example also illustrates how auxiliary variables can encode hidden-state information in a way that simplifies rather than complicates construction of a proof outline. Auxiliary integer variables Z1 and Z2 encode the values of program counters for the processes in (7.1). In §7.2, auxiliary boolean variables Done1 and Done2 served the same purpose:</p></div><div lang="zh-CN"><p>这个例子还说明，辅助变量可以用某种方式编码隐藏状态信息，从而简化证明纲要的构造，而不会使其复杂化。辅助整型变量 Z1 和 Z2 编码了 (7.1) 中各进程的程序计数器的值。在 §7.2 中，辅助布尔变量 Done1 和 Done2 起着相同的作用。</p></div></div>

```text
Done1 ⇔ Z1=1  ∧  ¬Done1 ⇔ Z1=0

Done2 ⇔ Z2=1  ∧  ¬Done2 ⇔ Z2=0.
```

<div class="bilingual-unit"><div lang="en"><p>However, encoding the information in Z1 and Z2 permitted formulation of a simple invariant that related the value of x and the hidden state. It encoded just the right amount of information in just the right way.</p></div><div lang="zh-CN"><p>不过，把信息编码在 Z1 和 Z2 中，就能写出一个简单的不变式，将 x 的值与隐藏状态关联起来。这种编码所包含的信息量和所用的方式都恰到好处。</p></div></div>

## 9. Verifying Safety Properties｜9. 验证安全性

<div class="bilingual-unit"><div lang="en"><p>A safety property stipulates that some “bad thing” does not happen during execution. In addition to partial correctness, important safety properties of concurrent programs include mutual exclusion and deadlock freedom. In mutual exclusion the “bad thing” is more than one process executing designated program segments, called critical sections, at the same time. In deadlock freedom it is deadlock, a state where some subset of the processes are delayed awaiting conditions that will never occur.</p></div><div lang="zh-CN"><p>安全性质规定，在执行过程中某件“坏事”不会发生。除了部分正确性之外，并发程序的重要安全性质还包括互斥和无死锁性。就互斥而言，“坏事”指多个进程同时执行各自指定的程序段，称为临界区。就无死锁性而言，“坏事”指死锁，即一部分进程因等待永远不会出现的条件而停滞的状态。</p></div></div>

<div class="bilingual-unit"><div lang="en"><p>Without loss of generality, we need only consider safety properties of the form</p></div><div lang="zh-CN"><p>不失一般性，我们只需考虑如下形式的安全性质</p></div></div>

<div class="bilingual-unit"><div lang="en"><p>SP: P<sub>Bad</sub> never holds during execution.</p></div><div lang="zh-CN"><p>SP：在执行过程中，P<sub>Bad</sub> 永不成立。</p></div></div>

<div class="bilingual-unit"><div lang="en"><p>where P<sub>Bad</sub> is a predicate on the program state. This is because any action a program performs must be based on its state. (Even actions performed in response to reading input can be viewed as being based on the state, since the sequence of input values available during a particular execution can be thought of as part of the initial state of the program.) So, showing that a state satisfying some P<sub>Bad</sub> never arises during execution is equivalent to showing that a “bad thing” cannot happen.</p></div><div lang="zh-CN"><p>其中 P<sub>Bad</sub> 是程序状态上的谓词。这是因为程序执行的任何动作都必须以它的状态为依据。（即使是为响应读入数据而执行的动作，也可以看作以状态为依据，因为在一次特定执行中可以取得的输入值序列可以看作程序初始状态的一部分。）所以，证明执行中从不出现满足某一 P<sub>Bad</sub> 的状态，就等价于证明某件“坏事”不可能发生。</p></div></div>

<div class="bilingual-unit"><div lang="en"><p>In order to prove that SP holds for a program S, we must show that for each possible execution, P<sub>Bad</sub> is not true initially, nor after the first atomic action, nor after the second, and so on. In short, we show that P<sub>Bad</sub> is true of no intermediate state of S. Since the assertions in a complete valid proof outline for a program characterize possible intermediate states of that program, SP can be proved by constructing a complete and valid proof outline for S and then checking that each assertion in that proof outline implies ¬P<sub>Bad</sub>. Theorems of Proof Outline Logic are valid proof outlines, so we have the following method for proving that a program satisfies a given safety property.</p></div><div lang="zh-CN"><p>为了证明程序 S 满足 SP，必须说明对每一次可能的执行，P<sub>Bad</sub> 在初始时不为真，在第一个原子动作之后也不为真，在第二个之后也不为真，如此等等。简而言之，就是证明 P<sub>Bad</sub> 在 S 的任何一个中间状态都不为真。由于程序的完整且有效的证明纲要中的断言刻画了该程序可能的中间状态，所以可以先为 S 构造一个完整且有效的证明纲要，再检验其中每个断言都蕴含 ¬P<sub>Bad</sub>，由此证明 SP。证明纲要逻辑的定理都是有效的证明纲要，因此，要证明程序满足给定的安全性质，就有了如下方法。</p></div></div>

<div class="bilingual-unit"><div lang="en"><p>(9.1) <strong>Proving a Safety Property.</strong> To prove that SP holds for a program S, construct a theorem PO of Proof Outline Logic and show that for every assertion A in PO, A ⇒ ¬P<sub>Bad</sub>. □</p></div><div lang="zh-CN"><p>（9.1）<strong>证明安全性质。</strong> 为了证明程序 S 满足 SP，构造证明纲要逻辑的一个定理 PO，并证明对 PO 中的每个断言 A 都有 A ⇒ ¬P<sub>Bad</sub>。□</p></div></div>

<div class="bilingual-unit"><div lang="en"><p>Since, by definition, an invariant holds on every state of a program, we also have the following method, which is sometimes simpler to apply.</p></div><div lang="zh-CN"><p>由于按定义不变式在程序的每个状态都成立，我们还有以下方法，它有时用起来更简单。</p></div></div>

<div class="bilingual-unit"><div lang="en"><p>(9.2) <strong>Proving a Safety Property using an Invariant.</strong> To prove that SP holds for a program S, construct a theorem PO of Proof Outline Logic with invariant I such that I ⇒ ¬P<sub>Bad</sub>. □</p></div><div lang="zh-CN"><p>（9.2）<strong>用不变式证明安全性质。</strong> 为了证明程序 S 满足 SP，构造证明纲要逻辑的一个定理 PO，其不变式 I 满足 I ⇒ ¬P<sub>Bad</sub>。□</p></div></div>

### Critical Section Problem｜临界区问题

<div class="bilingual-unit"><div lang="en"><p>We illustrate the techniques for proving safety properties by investigating a protocol that solves a classic concurrent programming exercise—the critical section problem. Consider a concurrent program with two processes, each of which repeatedly executes in a critical section and then a non-critical section. Desired is a protocol satisfying three properties.</p></div><div lang="zh-CN"><p>为说明证明安全性质的技术，我们考察一个解决经典并发程序设计习题的协议，这道习题就是临界区问题。考虑一个有两个进程的并发程序，其中每个进程都反复先在临界区内执行，再在非临界区内执行。我们需要一个满足下述三条性质的协议。</p></div></div>

<div class="bilingual-unit"><div lang="en"><p>(9.3) <strong>Mutual Exclusion.</strong> At most one process is executing in its critical section at a time.</p></div><div lang="zh-CN"><p>（9.3）<strong>互斥。</strong> 任一时刻至多有一个进程在自己的临界区内执行。</p></div></div>

<div class="bilingual-unit"><div lang="en"><p>(9.4) <strong>Non Blocking.</strong> A process executing in its non-critical section does not prevent another from entering its critical section.</p></div><div lang="zh-CN"><p>（9.4）<strong>非阻塞。</strong> 一个在非临界区内执行的进程不会妨碍另一个进程进入其临界区。</p></div></div>

<div class="bilingual-unit"><div lang="en"><p>(9.5) <strong>Deadlock Freedom.</strong> If multiple processes attempt entry to their critical sections at the same time, then one will gain entry.</p></div><div lang="zh-CN"><p>（9.5）<strong>无死锁性。</strong> 如果多个进程同时试图进入各自的临界区，其中一个将获准进入。</p></div></div>

<div class="bilingual-unit"><div lang="en"><p>If angle brackets can be used to make arbitrary statements atomic, devising a protocol that satisfies (9.3)—(9.5) is trivial. In the solution of Figure 9.1, angle brackets are used in a disciplined manner that makes the program amenable to translation into actual machine instructions.</p></div><div lang="zh-CN"><p>如果可以用尖括号使任意语句成为原子动作，那么设计一个满足 (9.3) 至 (9.5) 的协议就很简单。图 9.1 的解法有节制地使用了尖括号，从而使程序便于翻译成实际的机器指令。</p></div></div>

```text
var enter1, enter2 : boolean initial false, false;
    AtP3, AtQ3 : boolean;
    turn : integer initial 1
{P: ¬enter1 ∧ ¬enter2}
cobegin
    {P1: ¬enter1}
    do true → {P2: ¬enter1}
          S1: AtP3, enter1 := true, true;
              {P3: enter1}
          S2: AtP3, turn := false, 2;
              {P4: enter1 ∧ ¬AtP3}
          S3: ⟨if ¬enter2 ∨ turn=1 → skip fi⟩
              {P5: enter1 ∧ ¬AtP3 ∧ (¬enter2 ∨ turn=1 ∨ AtQ3)}
              … Critical Section …
              {P6: enter1 ∧ ¬AtP3 ∧ (¬enter2 ∨ turn=1 ∨ AtQ3)}
          S4: enter1 := false;
              {P7: ¬enter1}
              … Non-critical Section …
              {P8: ¬enter1}
    od    {P9: false}
  //
    {Q1: ¬enter2}
    do true → {Q2: ¬enter2}
          T1: AtQ3, enter2 := true, true;
              {Q3: enter2}
          T2: AtQ3, turn := false, 1;
              {Q4: enter2 ∧ ¬AtQ3}
          T3: ⟨if ¬enter1 ∨ turn=2 → skip fi⟩
              {Q5: enter2 ∧ ¬AtQ3 ∧ (¬enter1 ∨ turn=2 ∨ AtP3)}
              … Critical Section …
              {Q6: enter2 ∧ ¬AtQ3 ∧ (¬enter1 ∨ turn=2 ∨ AtP3)}
          T4: enter2 := false;
              {Q7: ¬enter2}
              … Non-critical Section …
              {Q8: ¬enter2}
    od    {Q9: false}
coend
{Q: false}
```

<div class="bilingual-unit"><div lang="en"><p><strong>Figure 9.1.</strong> Mutual Exclusion Protocol</p></div><div lang="zh-CN"><p><strong>图 9.1</strong> 互斥协议</p></div></div>

<div class="bilingual-unit"><div lang="en"><p>To establish that this proof outline is a theorem of Proof Outline Logic, we use <code>cobegin</code> Rule (6.4). Hypothesis (a) is easily demonstrated. Hypothesis (b) is satisfied, since P ⇒ (P1 ∧ Q1). Hypothesis (c) is satisfied, since (P9 ∧ Q9) ⇒ Q. Finally, hypothesis (d) is proved as follows. All assertions in the proof outline of the first process except P5 and P6 mention variables that are changed only by the first process. Thus, no assignment statement in the second process can interfere with those assertions. The only assignments in the second process that can interfere with P5 or P6 are T1, T2, and T4. Thus, since P5 and P6 are identical, we must prove:</p></div><div lang="zh-CN"><p>为证明这个证明纲要是证明纲要逻辑的一个定理，我们使用 <code>cobegin</code> 规则 (6.4)。假设 (a) 很容易证明。由于 P ⇒ (P1 ∧ Q1)，假设 (b) 得到满足。由于 (P9 ∧ Q9) ⇒ Q，假设 (c) 也得到满足。最后，按如下方式证明假设 (d)。第一个进程的证明纲要中，除 P5 和 P6 外的所有断言提及的变量都只由第一个进程改变。因此，第二个进程中没有任何赋值语句能干扰这些断言。第二个进程中能干扰 P5 或 P6 的赋值只有 T1、T2 和 T4。因此，由于 P5 和 P6 相同，我们必须证明</p></div></div>

```text
NI(T1, P5): {¬enter2 ∧ enter1 ∧ ¬AtP3
             ∧ (¬enter2 ∨ turn=1 ∨ AtQ3)}
            AtQ3, enter2 := true, true
            {enter1 ∧ ¬AtP3 ∧ (¬enter2 ∨ turn=1 ∨ AtQ3)}

NI(T2, P5): {enter2 ∧ enter1 ∧ ¬AtP3
             ∧ (¬enter2 ∨ turn=1 ∨ AtQ3)}
            AtQ3, turn := false, 1
            {enter1 ∧ ¬AtP3 ∧ (¬enter2 ∨ turn=1 ∨ AtQ3)}

NI(T4, P5): {enter2 ∧ ¬AtQ3 ∧ (¬enter1 ∨ turn=2 ∨ AtP3)
             ∧ enter1 ∧ ¬AtP3 ∧ (¬enter2 ∨ turn=1 ∨ AtQ3)}
            enter2 := false
            {enter1 ∧ ¬AtP3 ∧ (¬enter2 ∨ turn=1 ∨ AtQ3}
```

<div class="bilingual-unit"><div lang="en"><p>Each of these proof outlines is a theorem, so we can infer that the second process does not interfere with the first. Similar arguments establish that the first process does not interfere with the second, hence the proof outline of Figure 9.1 is a theorem of Proof Outline Logic.</p></div><div lang="zh-CN"><p>这些证明纲要每一个都是定理，因此我们可以推断，第二个进程不会干扰第一个。类似的论证可证明第一个进程也不会干扰第二个，因此图 9.1 的证明纲要是证明纲要逻辑的一个定理。</p></div></div>

<div class="bilingual-unit"><div lang="en"><p>Mutual Exclusion (9.3) involves the hidden state. Thus, auxiliary variables are required in order to put (9.3) in the same form as SP.</p></div><div lang="zh-CN"><p>互斥 (9.3) 涉及隐藏状态。因此，为了把 (9.3) 写成与 SP 相同的形式，需要用到辅助变量。</p></div></div>

<div class="bilingual-unit"><div lang="en"><p>In_1 ≡ the first process is executing in its critical section.</p></div><div lang="zh-CN"><p>In_1 ≡ 第一个进程正在自己的临界区内执行。</p></div></div>

<div class="bilingual-unit"><div lang="en"><p>In_2 ≡ the second process is executing in its critical section.</p></div><div lang="zh-CN"><p>In_2 ≡ 第二个进程正在自己的临界区内执行。</p></div></div>

<div class="bilingual-unit"><div lang="en"><p>By using In_1 ∧ In_2 as P<sub>Bad</sub>, (9.3) can be put in the same form as SP. Figure 9.2 is a proof outline for the program of Figure 9.1 with assignments to auxiliary variables In_1 and In_2 included. It is a theorem of Proof Outline Logic; the proof is similar to the one used for the proof outline of Figure 9.1.</p></div><div lang="zh-CN"><p>用 In_1 ∧ In_2 作为 P<sub>Bad</sub>，就可以把 (9.3) 写成与 SP 相同的形式。图 9.2 是对图 9.1 中的程序加入对辅助变量 In_1 和 In_2 的赋值之后得到的证明纲要。它是证明纲要逻辑的一个定理，证明与图 9.1 的证明纲要所用的证明相似。</p></div></div>

```text
var enter1, enter2 : boolean initial false, false;
    AtP3, AtQ3 : boolean;
    turn : integer initial 1;
    In_1, In_2 : boolean initial false, false
{P: ¬enter1 ∧ ¬enter2 ∧ ¬In_1 ∧ ¬In_2}
cobegin
    {P1: ¬enter1 ∧ ¬In_1}
    do true → {P2: ¬enter1 ∧ ¬In_1}
          S1: AtP3, enter1 := true, true;
              {P3: enter1 ∧ ¬In_1}
          S2: AtP3, turn := false, 2;
              {P4: enter1 ∧ ¬AtP3 ∧ ¬In_1}
          S3: ⟨if ¬enter2 ∨ turn=1 → In_1 := true fi⟩
              {P5: enter1 ∧ ¬AtP3 ∧ (¬enter2 ∨ turn=1 ∨ AtQ3) ∧ In_1}
              … Critical Section …
              {P6: enter1 ∧ ¬AtP3 ∧ (¬enter2 ∨ turn=1 ∨ AtQ3) ∧ In_1}
          S4: enter1, In_1 := false, false;
              {P7: ¬enter1 ∧ ¬In_1}
              … Non-critical Section …
              {P8: ¬enter1 ∧ ¬In_1}
    od    {P9: false}
  //
    {Q1: ¬enter2 ∧ ¬In_2}
    do true → {Q2: ¬enter2 ∧ ¬In_2}
          T1: AtQ3, enter2 := true, true;
              {Q3: enter2 ∧ ¬In_2}
          T2: AtQ3, turn := false, 1;
              {Q4: enter2 ∧ ¬AtQ3 ∧ ¬In_2}
          T3: ⟨if ¬enter1 ∨ turn=2 → In_2 := true fi⟩
              {Q5: enter2 ∧ ¬AtQ3 ∧ (¬enter1 ∨ turn=2 ∨ AtP3) ∧ In_2}
              … Critical Section …
              {Q6: enter2 ∧ ¬AtQ3 ∧ (¬enter1 ∨ turn=2 ∨ AtP3) ∧ In_2}
          T4: enter2, In_2 := false, false;
              {Q7: ¬enter2 ∧ ¬In_2}
              … Non-critical Section …
              {Q8: ¬enter2 ∧ ¬In_2}

    od    {Q9: false}
coend
{Q: false}
```

<div class="bilingual-unit"><div lang="en"><p><strong>Figure 9.2.</strong> After Adding Auxiliary Variables</p></div><div lang="zh-CN"><p><strong>图 9.2</strong> 添加辅助变量之后</p></div></div>

<div class="bilingual-unit"><div lang="en"><p>To establish that (9.3) holds, first note that</p></div><div lang="zh-CN"><p>要证明 (9.3) 成立，先注意</p></div></div>

```text
I1: ¬In_1 ∨ (enter1 ∧ ¬AtP3 ∧ (¬enter2 ∨ turn=1 ∨ AtQ3))

I2: ¬In_2 ∨ (enter2 ∧ ¬AtQ3 ∧ (¬enter1 ∨ turn=2 ∨ AtP3))
```

<div class="bilingual-unit"><div lang="en"><p>are invariants of the proof outline of Figure 9.2. Since I1 ∧ I2 ⇒ ¬(In_1 ∧ In_2), we can construct a proof outline invariant I1 ∧ I2 and use Proving a Safety Property using an Invariant (9.2) to conclude that Mutual Exclusion (9.3) holds.</p></div><div lang="zh-CN"><p>都是图 9.2 中证明纲要的不变式。因为 I1 ∧ I2 ⇒ ¬(In_1 ∧ In_2)，我们可以构造证明纲要不变式 I1 ∧ I2，再应用“用不变式证明安全性质”(9.2)，得出互斥 (9.3) 成立的结论。</p></div></div>

<div class="bilingual-unit"><div lang="en"><p>We now turn to Non Blocking (9.4). Here, the proscribed “bad thing” is a state where one process is executing in its non-critical section and the other is blocked attempting to enter its critical section. Whenever the first process is in its non-critical section, ¬enter1 ∧ ¬In_1 holds; whenever the second process is blocked attempting to enter its critical section, the guard of T3 is false, so ¬(¬enter1 ∨ turn=2) holds. Thus, whenever the first process is in its non-critical section and the second process is blocked attempting to enter its critical section,</p></div><div lang="zh-CN"><p>现在讨论非阻塞 (9.4)。这里要禁止的“坏事”是出现这样一个状态，一个进程在它的非临界区内执行，另一个进程在试图进入自己的临界区时被阻塞。每当第一个进程处于非临界区时，¬enter1 ∧ ¬In_1 都成立。每当第二个进程试图进入自己的临界区而被阻塞时，T3 的卫式为假，所以 ¬(¬enter1 ∨ turn=2) 成立。因此，每当第一个进程处于自己的非临界区且第二个进程在试图进入自己的临界区时被阻塞，就有</p></div></div>

```text
¬enter1 ∧ ¬In_1 ∧ ¬(¬enter1 ∨ turn=2)
```

<div class="bilingual-unit"><div lang="en"><p>holds. Similarly, if the second process is in its non-critical section and the first is blocked attempting to enter its critical section</p></div><div lang="zh-CN"><p>成立。类似地，如果第二个进程处于非临界区，第一个进程在试图进入临界区时被阻塞，那么</p></div></div>

```text
¬enter2 ∧ ¬In_2 ∧ ¬(¬enter2 ∨ turn=1)
```

<div class="bilingual-unit"><div lang="en"><p>will hold. To put (9.4) in the same form as SP, we choose for P<sub>Bad</sub>:</p></div><div lang="zh-CN"><p>就成立。为了把 (9.4) 写成和 SP 相同的形式，我们选择下面的式子作为 P<sub>Bad</sub>。</p></div></div>

```text
 (¬enter1 ∧ ¬In_1 ∧ ¬(¬enter1 ∨ turn=2))
   ∨ (¬enter2 ∧ ¬In_2 ∧ ¬(¬enter2 ∨ turn=1))

=false
```

<div class="bilingual-unit"><div lang="en"><p>According to Proving a Safety Property (9.1), we can prove (9.4) by showing that ¬P<sub>Bad</sub> is implied by every assertion in the proof outline of Figure 9.2. Every assertion implies ¬false, so we are finished.</p></div><div lang="zh-CN"><p>根据“证明安全性质”(9.1)，只要说明图 9.2 的证明纲要中的每个断言都蕴含 ¬P<sub>Bad</sub>，就能证明 (9.4)。每个断言都蕴含 ¬false，因此证明完毕。</p></div></div>

<div class="bilingual-unit"><div lang="en"><p>Finally, Deadlock Freedom (9.5) requires showing that it is not possible for both processes to be waiting to enter their critical sections. If both processes are waiting, it is because the guards of S3 and T3 are false. This state is characterized by</p></div><div lang="zh-CN"><p>最后，无死锁性 (9.5) 要求证明两个进程不可能同时等待进入各自的临界区。如果两个进程都在等待，原因就是 S3 和 T3 的卫式均为假。这个状态可以刻画为</p></div></div>

```text
(9.6)  pre(S3) ∧ ¬(¬enter2 ∨ turn=1) ∧ pre(T3) ∧ ¬(¬enter1 ∨ turn=2)
```

<div class="bilingual-unit"><div lang="en"><p>and is P<sub>Bad</sub> for (9.5). Simplifying, we have (9.6)=false because turn cannot be both 1 and 2 at the same time. Clearly, ¬false is implied by every assertion in the proof outline of Figure 9.2, so according to Proving a Safety Property (9.1) the proof for Deadlock Freedom (9.5) is completed.</p></div><div lang="zh-CN"><p>这就是 (9.5) 的 P<sub>Bad</sub>。由于 turn 不可能同时为 1 和 2，化简可得 (9.6)=false。显然，图 9.2 的证明纲要中的每个断言都蕴含 ¬false，因此根据“证明安全性质”(9.1)，无死锁性 (9.5) 也得到了证明。</p></div></div>

### Proving Safety Properties by Exclusion of Configurations｜通过排除配置来证明安全性质

<div class="bilingual-unit"><div lang="en"><p>Most safety properties that arise in practice can be formulated in terms of restrictions on states processes should not occupy simultaneously. If assertion P describes the state of one process at some instant and Q describes the state of another process at that instant, then P ∧ Q describes the state at that instant of the concurrent program containing both processes. The constant false is satisfied by no state, so if P ∧ Q=false, then it is not possible for one process to be in a state satisfying P while the other is in a state satisfying by Q.</p></div><div lang="zh-CN"><p>实践中遇到的大多数安全性质都可以用限制条件来表述，规定进程不应同时处于哪些状态。若断言 P 描述某一时刻一个进程的状态，Q 描述同一时刻另一个进程的状态，那么 P ∧ Q 描述的是包含这两个进程的并发程序在这一时刻的状态。没有任何状态满足常量 false，因而如果 P ∧ Q=false，就不可能一个进程处于满足 P 的状态，另一个进程同时处于满足 Q 的状态。</p></div></div>

<div class="bilingual-unit"><div lang="en"><p>(9.7) <strong>Exclusion of Configurations.</strong> To establish that one process cannot be in a state satisfying an assertion P while another process is in a state satisfying an assertion Q, show that (P ∧ Q)=false. □</p></div><div lang="zh-CN"><p>（9.7）<strong>排除配置。</strong> 为了证明不可能一个进程处于满足断言 P 的状态而另一个进程同时处于满足断言 Q 的状态，只需证明 (P ∧ Q)=false。□</p></div></div>

<div class="bilingual-unit"><div lang="en"><p>The technique can be justified formally, as follows. Proving exclusion of configurations is equivalent to proving SP, where P<sub>Bad</sub> is P ∧ Q. According to (9.1), to show that a program S satisfies SP we establish that ¬P<sub>Bad</sub> is implied by every assertion in a valid proof outline PO for S. Any assertion implies true, so when ¬(P ∧ Q)=¬P<sub>Bad</sub>=true—as required by (9.7)—(9.1) follows trivially.</p></div><div lang="zh-CN"><p>这种方法可以作如下形式论证。证明排除配置，等价于证明以 P ∧ Q 为 P<sub>Bad</sub> 的 SP。根据 (9.1)，要说明程序 S 满足 SP，我们就要证明 S 的一个有效证明纲要 PO 中的每个断言都蕴含 ¬P<sub>Bad</sub>。任何断言都蕴含 true，因此，当 ¬(P ∧ Q)=¬P<sub>Bad</sub>=true，即满足 (9.7) 的要求时，(9.1) 自然成立。</p></div></div>

<div class="bilingual-unit"><div lang="en"><p>Exclusion of Configurations (9.7) can be used to prove Mutual Exclusion (9.3), Non Blocking (9.4), and Deadlock Freedom (9.5) for the protocol of Figure 9.1. Mutual Exclusion (9.3) is proved by observing that whenever the first process is executing in its critical section, P5 holds; and whenever the second process is in its critical section Q5 holds. Thus, we can use Exclusion of Configurations (9.7) to prove (9.3) by showing P5 ∧ Q5=false. Substituting and simplifying from Figure 9.1 (since we have no need for the auxiliary variables of Figure 9.2),</p></div><div lang="zh-CN"><p>可以利用排除配置 (9.7)，证明图 9.1 的协议满足互斥 (9.3)、非阻塞 (9.4) 和无死锁性 (9.5)。为了证明互斥 (9.3)，注意到每当第一个进程在临界区内执行时，P5 都成立，而每当第二个进程处于临界区时，Q5 都成立。因此，只要证明 P5 ∧ Q5=false，就能利用排除配置 (9.7) 证明 (9.3)。从图 9.1 代入并化简（因为我们用不着图 9.2 中的辅助变量），得到</p></div></div>

```text
P5 ∧ Q5 = enter1 ∧ ¬AtP3 ∧ (¬enter2 ∨ turn=1 ∨ AtQ3)
          ∧ enter2 ∧ ¬AtQ3 ∧ (¬enter1 ∨ turn=2 ∨ AtP3)

        = (turn=1 ∧ turn=2)

        = false.
```

<div class="bilingual-unit"><div lang="en"><p>To establish Non Blocking (9.4) by using Exclusion of Configurations (9.7), we first show that ¬enter1, which holds whenever the first process is in its non-critical section, and Q4 ∧ ¬(¬enter1 ∨ turn=2), which holds whenever the second process is delayed from entering its critical section, together imply false. Expanding, we get</p></div><div lang="zh-CN"><p>为了用排除配置 (9.7) 证明非阻塞 (9.4)，我们先证明 ¬enter1 和 Q4 ∧ ¬(¬enter1 ∨ turn=2) 共同蕴含 false。每当第一个进程处于非临界区时，前者成立，每当第二个进程受阻而无法进入临界区时，后者成立。展开得</p></div></div>

```text
  ¬enter1 ∧ enter2 ∧ ¬AtQ3 ∧ ¬(¬enter1 ∨ turn=2)

= ¬enter1 ∧ enter2 ∧ ¬AtQ3 ∧ enter1 ∧ turn=2

= false.
```

<div class="bilingual-unit"><div lang="en"><p>A similar argument shows that whenever the second process is in its non-critical section, the first process cannot be delayed from entering its critical section, and (9.4) follows.</p></div><div lang="zh-CN"><p>类似的论证表明，每当第二个进程处于非临界区时，第一个进程就不可能受阻而无法进入临界区，故 (9.4) 成立。</p></div></div>

<div class="bilingual-unit"><div lang="en"><p>Finally, to show Deadlock Freedom (9.5) by using Exclusion of Configurations (9.7), it suffices to show that both processes cannot simultaneously be waiting to enter their critical sections. When the first process is waiting, P4 ∧ ¬(¬enter2 ∨ turn=1) is true; when the second is waiting, Q4 ∧ ¬(¬enter1 ∨ turn=2) is true. Since</p></div><div lang="zh-CN"><p>最后，为了用排除配置 (9.7) 证明无死锁性 (9.5)，只需证明两个进程不可能同时等待进入各自的临界区。当第一个进程等待时，P4 ∧ ¬(¬enter2 ∨ turn=1) 为真。当第二个进程等待时，Q4 ∧ ¬(¬enter1 ∨ turn=2) 为真。由于</p></div></div>

```text
  P4 ∧ ¬(¬enter2 ∨ turn=1) ∧ Q4 ∧ ¬(¬enter1 ∨ turn=2)

= enter1 ∧ ¬AtP3 ∧ enter2 ∧ turn=1
  ∧ enter2 ∧ ¬AtQ3 ∧ enter1 ∧ turn=2

= false
```

<div class="bilingual-unit"><div lang="en"><p>(9.5) holds.</p></div><div lang="zh-CN"><p>所以 (9.5) 成立。</p></div></div>

## 10. Historical Survey｜10. 历史回顾

<div class="bilingual-unit"><div lang="en"><p>Hoare was the first to propose a logic for reasoning about partial correctness [Hoare 69]. His logic is based on a program verification technique described in [Floyd 67]. Floyd associates a predicate with each arc in a flowchart such that if execution is started on an arc with the corresponding predicate true then as each subsequent arc is traversed the associated predicate will be true. Floyd credits Perlis and Gorn for the idea, mentioning an unpublished paper by Gorn as its earliest appearance. A similar approach was independently developed by Naur [Naur 66]. There, predicates called general snapshots are interspersed in the program text in a way that satisfies Interpretation for Proof Outlines (3.1). Other early investigations into formal systems for proving things about programs are reported in [Yanov 58], [Igarashi 64], and [de Bakker 68] for proving the equivalence of programs, and in [McCarthy 62] and [Burstall 68] for programs specified as recursive functions. Program verification is almost as old as programming itself, however. Early techniques are given in [Goldstine &amp; von Neumann 47] and [Turing 49]; the Turing paper is reprinted and discussed in [Morris &amp; Jones 84]</p></div><div lang="zh-CN"><p>Hoare 最先提出用于推理部分正确性的逻辑 [Hoare 69]。他的逻辑以 [Floyd 67] 所述的一种程序验证技术为基础。Floyd 给流程图中的每条弧关联一个谓词，使得如果从某条弧开始执行时相应的谓词为真，那么此后每经过一条弧，与该弧关联的谓词就为真。Floyd 把这个想法归功于 Perlis 和 Gorn，提到它最早见于 Gorn 一篇未发表的论文。Naur 独立地提出了一种类似的方法 [Naur 66]。其中，一些称为一般快照的谓词穿插在程序文本中，插入方式满足证明纲要的解释 (3.1)。关于用来证明程序性质的形式系统，还有一些早期研究。[Yanov 58]、[Igarashi 64] 和 [de Bakker 68] 研究了如何证明程序的等价性，[McCarthy 62] 和 [Burstall 68] 则研究了以递归函数形式给出规格的程序。不过，程序验证的历史几乎和程序设计本身一样久远。早期的技术见 [Goldstine &amp; von Neumann 47] 和 [Turing 49]，图灵的论文在 [Morris &amp; Jones 84] 中转载并有所讨论。</p></div></div>

<div class="bilingual-unit"><div lang="en"><p>Formulas of the logical system in [Hoare 69] are of the form P {S} Q. It is a logic for reasoning about triples rather than proof outlines. For this reason, the logic does not require an inference rule like our Deletion Rule (3.9). In addition, the logic differs from Proof Outline Logic by not having rules analogous to our Logical Variable Rule (3.8), Conjunction Rule (3.10), or Disjunction Rule (3.11). Finally, the programming language axiomatized in [Hoare 69] contains a single-assignment statement; Assignment Axiom (3.3) for multiple-assignment statements is defined in [Gries 78].</p></div><div lang="zh-CN"><p>[Hoare 69] 中逻辑系统的公式形式为 P {S} Q。这套逻辑的推理对象是三元组，而非证明纲要。因此，它不需要类似于我们的删除规则 (3.9) 那样的推理规则。此外，与证明纲要逻辑不同，该逻辑中没有与我们的逻辑变量规则 (3.8)、合取规则 (3.10) 和析取规则 (3.11) 相对应的规则。最后，[Hoare 69] 所公理化的程序设计语言中含有单一赋值语句，而适用于多重赋值语句的赋值公理 (3.3) 则在 [Gries 78] 中给出了定义。</p></div></div>

<div class="bilingual-unit"><div lang="en"><p>Although many who have written about programming logics use proof outlines, few have formalized them and even fewer have done so correctly. One of the earlier (correct) formalizations appears in [Ashcroft 76]; a natural deduction programming logic of proof outlines is presented in [Constable &amp; O’Donnell 78]. Proof Outline Logic is a straightforward generalization of the logic in [Hoare 69], resulting in a Hilbert-style logic in which formulas are (valid) proof outlines. In the logic of [Hoare 69], the conclusion of each inference rule is constructed by combining fragments of its hypothesis. Hoare’s logic deletes the pre- and postconditions of the hypothesis, Proof Outline Logic makes them assertions in an annotated program. Our Simple Proof Outline Validity Test (3.12) has long been a folk-theorem among those who practice program verification.</p></div><div lang="zh-CN"><p>尽管许多论述程序逻辑的作者使用过证明纲要，但很少有人将其形式化，能正确地做到这一点的更是少之又少。较早的（正确的）形式化之一见 [Ashcroft 76]。[Constable &amp; O’Donnell 78] 给出了一种用于证明纲要的自然演绎式程序逻辑。证明纲要逻辑是 [Hoare 69] 中逻辑的直接推广，得到的是一种希尔伯特式逻辑，其中的公式是（有效的）证明纲要。在 [Hoare 69] 中，每条推理规则的结论都是由假设的片段组合而成的。Hoare 的逻辑删去了假设的前置条件和后置条件，证明纲要逻辑则把它们变成带注解的程序中的断言。我们的证明纲要的简单有效性检验 (3.12) 早已是程序验证工作者之间口耳相传的定理。</p></div></div>

<div class="bilingual-unit"><div lang="en"><p>The first assertional method for proving properties of concurrent programs was described in [Ashcroft &amp; Manna 71]. It is based on converting the flowchart representation of a concurrent program into a non-deterministic, sequential one to which known techniques could then be applied. The method is not practical because the non-deterministic program could be large and awkward. A second assertional verification method based on transforming the flowchart representation of a concurrent program is described in [Levitt 72]. There, flowcharts for processes that synchronize using semaphores are combined by adding the flow of control implied by process switches at semaphore operations. An extension of Floyd’s method allows verification conditions to be obtained from such a flowchart.</p></div><div lang="zh-CN"><p>第一个用断言证明并发程序性质的方法见 [Ashcroft &amp; Manna 71]。它把并发程序的流程图表示转换为非确定性的顺序流程图，然后就可以应用已有的技术。这个方法并不实用，因为所得的非确定性程序可能既庞大又笨拙。另一种基于变换并发程序流程图表示的断言验证方法见 [Levitt 72]。该方法针对使用信号量同步的进程，在流程图中添加信号量操作处的进程切换所隐含的控制流，从而把各进程的流程图合并起来。通过扩展 Floyd 的方法，就能从这样的流程图得到验证条件。</p></div></div>

<div class="bilingual-unit"><div lang="en"><p>Subsequently, Ashcroft developed an approach for extracting verification conditions directly from the flowchart of a concurrent program [Ashcroft 75]. Ashcroft associated an assertion with each control point in the program by defining an assertion for each edge in the flowchart, just as Floyd had proposed for sequential programs. By including the program counter in the state, it is possible to define an invariant equivalent to our (5.2). (In Proof Outline Logic, the assertions in a valid complete proof outline define such an invariant.) To show that (5.2) is preserved by execution, Ashcroft required that each atomic action, if started in a state with (5.2) true, leave it true. Thus, a concurrent program was decomposed into its atomic actions, and each atomic action was shown not to interfere with (5.2).</p></div><div lang="zh-CN"><p>随后，Ashcroft 提出了一种从并发程序流程图中直接提取验证条件的方法 [Ashcroft 75]。Ashcroft 为流程图中的每条边定义一个断言，从而给程序的每个控制点关联一个断言，这与 Floyd 对顺序程序提出的办法相同。把程序计数器包含在状态中，就可以定义一个与我们的 (5.2) 等价的不变式。（在证明纲要逻辑中，一个有效且完整的证明纲要中的断言定义了这样的不变式。）为了说明执行保持 (5.2) 成立，Ashcroft 要求，对于每个原子动作，若从 (5.2) 为真的状态开始执行，执行后 (5.2) 仍为真。这样，就把并发程序分解为它的各个原子动作，并分别证明每个原子动作都不干扰 (5.2)。</p></div></div>

<div class="bilingual-unit"><div lang="en"><p>Not surprisingly, Hoare was the first to address the design of a programming logic for concurrent programs. In [Hoare 72], proof rules for parallel composition of processes that synchronize using conditional critical regions are given. The proof rules extend Hoare’s partial correctness logic to concurrent programs, but are inadequate for proving programs in which processes communicate because assertions appearing in the proof of one process are not allowed to mention variables local to another and an invariant can mention only specially designated shared variables. Some of these restrictions are relaxed in [Hoare 75], but the proof system is still not complete and process interaction is limited to sequences, similar to unbounded message queues.</p></div><div lang="zh-CN"><p>不出所料，最先着手为并发程序设计一种程序逻辑的也是 Hoare。[Hoare 72] 给出了使用条件临界区同步的进程进行并行组合时所用的证明规则。这些规则把 Hoare 的部分正确性逻辑扩展到并发程序，但不足以证明进程间存在通信的程序，因为一个进程的证明中出现的断言不允许提及另一个进程的局部变量，而且不变式只能提及专门指定的共享变量。[Hoare 75] 放宽了其中一些限制，但其证明系统仍不完备，进程交互也仍限于使用类似无界消息队列的序列。</p></div></div>

<div class="bilingual-unit"><div lang="en"><p>Interference freedom and the first complete programming logic for partial correctness was developed by Owicki in a Ph.D. thesis [Owicki 75] supervised by Gries [Owicki &amp; Gries 76]. The work extends Hoare’s logic of triples to handle concurrent programs that synchronize and communicate using shared variables. Our Proof Outline Logic rules for reasoning about <code>cobegin</code> are based on rules in [Owicki &amp; Gries 76], although the explanation of <code>cobegin</code> Rule (5.8) parallels that in [Dijkstra 76]. One significant difference between Proof Outline Logic and the Owicki-Gries logic concerns the role of proof outlines. The Owicki-Gries logic appears to be based on triples rather than proof outlines, but this is deceptive—had the logic been formalized, the need for treating proof outlines as formulas would probably have become apparent.</p></div><div lang="zh-CN"><p>Owicki 在 Gries 指导下的博士论文 [Owicki 75] 中提出了无干扰性和第一套用于部分正确性的完备程序逻辑 [Owicki &amp; Gries 76]。这项工作扩展了 Hoare 的三元组逻辑，使之能够处理使用共享变量同步和通信的并发程序。我们的证明纲要逻辑中关于 <code>cobegin</code> 的推理规则以 [Owicki &amp; Gries 76] 中的规则为基础，不过，对 <code>cobegin</code> 规则 (5.8) 的解释与 [Dijkstra 76] 中的解释相近。证明纲要逻辑与 Owicki-Gries 逻辑的一个重要区别在于证明纲要所起的作用。Owicki-Gries 逻辑看起来以三元组而非证明纲要为基础，但这只是假象。如果当时把这一逻辑形式化，恐怕就会发现必须把证明纲要当作公式来处理。</p></div></div>

<div class="bilingual-unit"><div lang="en"><p>Auxiliary variables were first introduced in [Clint 73] to facilitate partial correctness proofs of programs using coroutines and were later used in [Hoare 75]. Owicki was the first to formalize inference rules to delete them from a proof.</p></div><div lang="zh-CN"><p>[Clint 73] 最早引入辅助变量，用于简化使用协程的程序的部分正确性证明，后来 [Hoare 75] 也采用了辅助变量。Owicki 最先把从证明中删除辅助变量的推理规则形式化。</p></div></div>

<div class="bilingual-unit"><div lang="en"><p>The Owicki-Gries work addressed only three types of properties: partial correctness, mutual exclusion, and deadlock freedom. Lamport, working independently, developed an idea similar to interference freedom (monotone assertions) as part of a more general method for proving both safety and liveness properties of concurrent programs [Lamport 77]. (In fact, the terms safety and liveness originated in [Lamport 77], but were only recently formalized [Lamport 85] [Alpern &amp; Schneider 86].) Both (9.1) and (9.2) for proving a safety property are based on Lamport’s method.</p></div><div lang="zh-CN"><p>Owicki 和 Gries 的工作只涉及三类性质，即部分正确性、互斥和无死锁性。Lamport 独立地提出了一个与无干扰性类似的想法（单调断言），它属于一种更一般的方法，用于证明并发程序的安全性和活性 [Lamport 77]。（实际上，安全性和活性这两个术语源于 [Lamport 77]，但直到最近才被形式化 [Lamport 85] [Alpern &amp; Schneider 86]。）证明安全性质的 (9.1) 和 (9.2) 都以 Lamport 的方法为基础。</p></div></div>

<div class="bilingual-unit"><div lang="en"><p>Lamport then went on to develop Generalized Hoare Logic (GHL) to permit arbitrary safety properties to be verified using a Hoare-style programming logic [Lamport 80]. GHL Formulas resemble Hoare’s triples, but have a very different interpretation. A GHL formula describes a program in terms of an invariant, rather than as a relation between a precondition and postcondition. (Hoare’s triples are a special case of GHL formulas.) GHL permits reasoning about concurrent programs with arbitrary atomic actions as well as programs for which the atomic actions are not known but the invariants they maintain are. Also, GHL does not use auxiliary variables; instead, it uses predicates at(S), after(S) and in(S) on the hidden state. The relationship between GHL, Floyd’s method, and the Owicki-Gries method is explained in [Lamport &amp; Schneider 84].</p></div><div lang="zh-CN"><p>此后，Lamport 提出了广义 Hoare 逻辑（GHL），以便用 Hoare 式程序逻辑验证任意安全性质 [Lamport 80]。GHL 公式类似于 Hoare 三元组，解释却非常不同。GHL 公式用不变式来描述程序，而不像三元组那样用前置条件和后置条件之间的关系来描述程序。（Hoare 三元组是 GHL 公式的特例。）GHL 允许对具有任意原子动作的并发程序进行推理，也允许对原子动作未知、但其保持的不变式已知的程序进行推理。此外，GHL 不使用辅助变量，而使用隐藏状态上的谓词 at(S)、after(S) 和 in(S)。GHL、Floyd 的方法和 Owicki-Gries 方法之间的关系见 [Lamport &amp; Schneider 84]。</p></div></div>

<div class="bilingual-unit"><div lang="en"><p>The angle bracket notation for specifying synchronization was invented by Lamport and formalized in [Lamport 80], but popularized by Dijkstra. (The earliest published use is [Dijkstra 77].) The various scheduling policies were first defined and formalized in [Lehman et al. 81], though with somewhat different terminology—impartial for what we call unconditionally fair, just for what we call weakly fair, and fair for what we call strongly fair. Our terminology is taken from [Francez 86]. Condition synchronization and mutual exclusion and their definitions in terms of removing interference were first described in [Andrews &amp; Schneider 83].</p></div><div lang="zh-CN"><p>描述同步的尖括号记法由 Lamport 发明，并在 [Lamport 80] 中形式化，却是由 Dijkstra 推广的。（最早公开发表的用例见 [Dijkstra 77]。）各种调度策略的首次定义和形式化见 [Lehman et al. 81]，只是用词稍有不同。他们所说的 impartial 就是我们说的无条件公平，just 就是弱公平，fair 就是强公平。我们采用的术语取自 [Francez 86]。条件同步和互斥，以及从消除干扰的角度对二者所作的定义，最早见于 [Andrews &amp; Schneider 83]。</p></div></div>

<div class="bilingual-unit"><div lang="en"><p>The Bank Example of §6 first appeared in [Lamport 76]. The solution to the critical section problem in §9 was proposed by Peterson [Peterson 81], although our assertional correctness proof is based on [Dijkstra 81].</p></div><div lang="zh-CN"><p>§6 中的银行示例最早见于 [Lamport 76]。§9 中临界区问题的解法由 Peterson 提出 [Peterson 81]，不过我们基于断言的正确性证明以 [Dijkstra 81] 为基础。</p></div></div>

<div class="bilingual-unit"><div lang="en"><p>Concurrent programming has only recently emerged as a discipline. Recent surveys include [Brinch Hansen 73], which illustrates the use of various synchronization primitives by giving solutions to some standard concurrent programming problems, and [Andrews &amp; Schneider 83], which describes a variety of language notations. A number of textbooks have been written about various facets of concurrent programming. Brinch Hansen wrote the first [Brinch Hansen 77]; it describes the design of three operating systems and contains Concurrent Pascal programs for them. [Holt et al. 78] and its successor [Holt 83] covers those aspects of concurrent programming most closely related to operating systems. Another undergraduate text [Ben-Ari 82] covers important synchronization mechanisms and shows how to construct informal correctness proofs for concurrent programs. In [Fillman &amp; Friedman 84], models, languages, and heuristics for concurrent programming are treated. Advanced texts that discuss logics and programming methodology for concurrent programs include [Barringer 85], [Halpern 82], [Hoare 85], and [Paul &amp; Siegert 85].</p></div><div lang="zh-CN"><p>并发程序设计直到最近才成为一门学科。近期综述包括 [Brinch Hansen 73] 和 [Andrews &amp; Schneider 83]，前者通过给出一些标准并发程序设计问题的解法说明各种同步原语的用法，后者描述了多种语言记法。关于并发程序设计各个方面的教材已出版了好几种。第一本由 Brinch Hansen 撰写 [Brinch Hansen 77]，书中描述了三个操作系统的设计，并给出了它们的 Concurrent Pascal 程序。[Holt et al. 78] 及其后续版本 [Holt 83] 涵盖并发程序设计中与操作系统关系最密切的几个方面。另一本本科教材 [Ben-Ari 82] 介绍了重要的同步机制，并说明如何为并发程序构造非形式化的正确性证明。[Fillman &amp; Friedman 84] 讨论了并发程序设计的模型、语言和启发式方法。探讨并发程序的逻辑和程序设计方法学的高级教材包括 [Barringer 85]、[Halpern 82]、[Hoare 85] 和 [Paul &amp; Siegert 85]。</p></div></div>

## Acknowledgments｜致谢

<div class="bilingual-unit"><div lang="en"><p>D. Gries, E Hartikainen, and P. Panangaden provided helpful comments on earlier drafts of this material. A. Demers was an indispensable source of information about logics.</p></div><div lang="zh-CN"><p>D. Gries、E Hartikainen 和 P. Panangaden 为本讲义的初稿提出了有益的意见。在逻辑方面，A. Demers 是不可或缺的信息来源。</p></div></div>

## References｜参考文献

<div class="bilingual-unit"><div lang="en"><p>[Alpern &amp; Schneider 86] Alpern, B., and F.B. Schneider. Defining liveness. Information Processing Letters 21, (Oct. 1985), 181-185.</p></div><div lang="zh-CN"><p>[Alpern &amp; Schneider 86] Alpern, B. 和 F.B. Schneider，《活性的定义》，Information Processing Letters，第 21 卷，1985 年 10 月，181–185 页。</p></div></div>

<div class="bilingual-unit"><div lang="en"><p>[Andrews &amp; Schneider 83] Andrews, G. and F.B. Schneider. Concepts and notations for concurrent programming. ACM Computing Surveys 15, 1 (March 1983), 3-43.</p></div><div lang="zh-CN"><p>[Andrews &amp; Schneider 83] Andrews, G. 和 F.B. Schneider，《并发程序设计的概念与记法》，ACM Computing Surveys，第 15 卷第 1 期，1983 年 3 月，3–43 页。</p></div></div>

<div class="bilingual-unit"><div lang="en"><p>[Ashcroft 75] Ashcroft, E. Proving Assertions about Parallel Programs. Journal of Computer and System Sciences 10, 1 (Feb. 1975), 110-135.</p></div><div lang="zh-CN"><p>[Ashcroft 75] Ashcroft, E.，《证明关于并行程序的断言》，Journal of Computer and System Sciences，第 10 卷第 1 期，1975 年 2 月，110–135 页。</p></div></div>

<div class="bilingual-unit"><div lang="en"><p>[Ashcroft 76] Ashcroft, E. Program verification tableaus. Technical Report CS-76-01. University of Waterloo, Waterloo, Ontario, Canada, Jan. 1976.</p></div><div lang="zh-CN"><p>[Ashcroft 76] Ashcroft, E.，《程序验证表》，技术报告 CS-76-01，加拿大安大略省滑铁卢，滑铁卢大学，1976 年 1 月。</p></div></div>

<div class="bilingual-unit"><div lang="en"><p>[Ashcroft &amp; Manna 71] Ashcroft, E., and Z. Manna. Formalization of properties of parallel programs. Machine Intelligence 6, (1971), Edinburgh University Press, 17-41.</p></div><div lang="zh-CN"><p>[Ashcroft &amp; Manna 71] Ashcroft, E. 和 Z. Manna，《并行程序性质的形式化》，Machine Intelligence，第 6 卷，爱丁堡大学出版社，1971 年，17–41 页。</p></div></div>

<div class="bilingual-unit"><div lang="en"><p>[Barringer 85] Barringer, Howard. A Survey of Verification Techniques for Parallel Programs. Lecture Notes in Computer Science Volume 191, Springer-Verlag, New York, 1985.</p></div><div lang="zh-CN"><p>[Barringer 85] Barringer, Howard，《并行程序验证技术综述》，《计算机科学讲义》第 191 卷，纽约，Springer-Verlag，1985 年。</p></div></div>

<div class="bilingual-unit"><div lang="en"><p>[Ben Ari 82] Ben Ari, M. Principles of Concurrent Programming. Prentice Hall International, Englewood Cliffs, N.J., 1982.</p></div><div lang="zh-CN"><p>[Ben Ari 82] Ben Ari, M.，《并发程序设计原理》，新泽西州恩格尔伍德克利夫斯，Prentice Hall International，1982 年。</p></div></div>

<div class="bilingual-unit"><div lang="en"><p>[Brinch Hansen 73] Brinch Hansen, P. Concurrent programming concepts. ACM Computing Surveys 5, 4 (Dec. 1973), 223-245.</p></div><div lang="zh-CN"><p>[Brinch Hansen 73] Brinch Hansen, P.，《并发程序设计概念》，ACM Computing Surveys，第 5 卷第 4 期，1973 年 12 月，223–245 页。</p></div></div>

<div class="bilingual-unit"><div lang="en"><p>[Brinch Hansen 77] Brinch Hansen, P. The Architecture of Concurrent Programs, Prentice Hall, Englewood Cliffs, N.J., 1977.</p></div><div lang="zh-CN"><p>[Brinch Hansen 77] Brinch Hansen, P.，《并发程序的体系结构》，新泽西州恩格尔伍德克利夫斯，Prentice Hall，1977 年。</p></div></div>

<div class="bilingual-unit"><div lang="en"><p>[Burstall 68] Burstall, R.M. Proving properties of programs by structural induction. Experimental Programming Reports, No. 17. DMIP, Edinburgh, 1968.</p></div><div lang="zh-CN"><p>[Burstall 68] Burstall, R.M.，《用结构归纳法证明程序的性质》，Experimental Programming Reports，第 17 号，爱丁堡，DMIP，1968 年。</p></div></div>

<div class="bilingual-unit"><div lang="en"><p>[Clint 73] Clint, M. Program proving: Coroutines. Acta Informatica 2, 1 (1973), 50-63.</p></div><div lang="zh-CN"><p>[Clint 73] Clint, M.，《程序证明：协程》，Acta Informatica，第 2 卷第 1 期，1973 年，50–63 页。</p></div></div>

<div class="bilingual-unit"><div lang="en"><p>[Constable &amp; O’Donnell 78] Constable, R.L. and M.J. O’Donnell. A Programming Logic. Winthrop Publishers, Cambridge, Mass., 1978.</p></div><div lang="zh-CN"><p>[Constable &amp; O’Donnell 78] Constable, R.L. 和 M.J. O’Donnell，《一种程序逻辑》，马萨诸塞州剑桥，Winthrop Publishers，1978 年。</p></div></div>

<div class="bilingual-unit"><div lang="en"><p>[de Bakker 68] de Bakker, J.W. Axiomatics of simple assignment statements. M.R.94, Mathematisch Centrum, Amsterdam, 1968.</p></div><div lang="zh-CN"><p>[de Bakker 68] de Bakker, J.W.，《简单赋值语句的公理体系》，M.R.94，阿姆斯特丹，Mathematisch Centrum，1968 年。</p></div></div>

<div class="bilingual-unit"><div lang="en"><p>[Dijkstra 76] Dijkstra, E.W. A personal summary of the Gries-Owicki theory. EWD554, in Selected Writings on Computing: A Personal Perspective, E.W. Dijkstra, Springer Verlag, New York, 1982.</p></div><div lang="zh-CN"><p>[Dijkstra 76] Dijkstra, E.W.，《我对 Gries-Owicki 理论的总结》，EWD554，收入 E.W. Dijkstra《计算文选：个人视角》，纽约，Springer Verlag，1982 年。</p></div></div>

<div class="bilingual-unit"><div lang="en"><p>[Dijkstra 77] On making solutions more and more fine-grained. EWD622, in Selected Writings on Computing: A Personal Perspective, E.W. Dijkstra, Springer Verlag, New York, 1982.</p></div><div lang="zh-CN"><p>[Dijkstra 77] 《论如何让解法的粒度越来越细》，EWD622，收入 E.W. Dijkstra《计算文选：个人视角》，纽约，Springer Verlag，1982 年。</p></div></div>

<div class="bilingual-unit"><div lang="en"><p>[Dijkstra 81] Dijkstra, E.W. An Assertional Proof of a Protocol by G.L. Peterson. Technical Report EWD779, Burroughs, Corp. Feb. 1981.</p></div><div lang="zh-CN"><p>[Dijkstra 81] Dijkstra, E.W.，《G.L. Peterson 所提协议的断言证明》，技术报告 EWD779，Burroughs 公司，1981 年 2 月。</p></div></div>

<div class="bilingual-unit"><div lang="en"><p>[Fillman &amp; Friedman 84] Fillman, R.E. and D.P. Friedman. Coordinated Computing Tools and Techniques for Distributed Software. McGraw Hill, New York, New York, 1983.</p></div><div lang="zh-CN"><p>[Fillman &amp; Friedman 84] Fillman, R.E. 和 D.P. Friedman，《协调计算：分布式软件的工具与技术》，纽约州纽约市，McGraw Hill，1983 年。</p></div></div>

<div class="bilingual-unit"><div lang="en"><p>[Floyd 67] Floyd, R.W. Assigning meanings to programs. Proc. of Symposia in Applied Mathematics 19, 1967, 19-31.</p></div><div lang="zh-CN"><p>[Floyd 67] Floyd, R.W.，《赋予程序意义》，《应用数学专题讨论会论文集》第 19 卷，1967 年，19–31 页。</p></div></div>

<div class="bilingual-unit"><div lang="en"><p>[Francez 86] Francez, N. Fairness. To appear. Springer Verlag, New York, 1986.</p></div><div lang="zh-CN"><p>[Francez 86] Francez, N.，《公平性》，待出版，纽约，Springer Verlag，1986 年。</p></div></div>

<div class="bilingual-unit"><div lang="en"><p>[Goldstine &amp; von Neumann 47] Goldstine, H.H. and J. von Neumann. Planning and coding of problems for an electronic computing instrument. Report for U.S. Ord. Dept. In A. Taub (ed.) Collected Works of J. von Neumann, New York, Pergamon, Vol. 5, 1965, 80-151.</p></div><div lang="zh-CN"><p>[Goldstine &amp; von Neumann 47] Goldstine, H.H. 和 J. von Neumann，《电子计算仪器求解问题的规划与编码》，提交给美国军械署的报告，收入 A. Taub 编《J. von Neumann 文集》第 5 卷，纽约，Pergamon，1965 年，80–151 页。</p></div></div>

<div class="bilingual-unit"><div lang="en"><p>[Gries 78] Gries, D. The multiple assignment statement. IEEE Trans. on Software Engineering SE-4, 2 (March 1978), 87-93.</p></div><div lang="zh-CN"><p>[Gries 78] Gries, D.，《多重赋值语句》，IEEE Transactions on Software Engineering，第 SE-4 卷第 2 期，1978 年 3 月，87–93 页。</p></div></div>

<div class="bilingual-unit"><div lang="en"><p>[Halpern 82] Halpern, Brent T. Verifying Concurrent Processes Using Temporal Logic. Lecture Notes in Computer Science Volume 129, Springer-Verlag, New York, 1982.</p></div><div lang="zh-CN"><p>[Halpern 82] Halpern, Brent T.，《使用时序逻辑验证并发进程》，《计算机科学讲义》第 129 卷，纽约，Springer-Verlag，1982 年。</p></div></div>

<div class="bilingual-unit"><div lang="en"><p>[Hoare 69] Hoare, C.A.R. An axiomatic basis for computer programming. CACM 12, 10 (Oct. 1969), 576-580.</p></div><div lang="zh-CN"><p>[Hoare 69] Hoare, C.A.R.，《计算机程序设计的公理化基础》，CACM，第 12 卷第 10 期，1969 年 10 月，576–580 页。</p></div></div>

<div class="bilingual-unit"><div lang="en"><p>[Hoare 72] Hoare, C.A.R. Towards a theory of parallel programming. In Operating Systems Techniques, C.A.R. Hoare and R. Perrot (eds.), Academic Press, New York, 1972.</p></div><div lang="zh-CN"><p>[Hoare 72] Hoare, C.A.R.，《迈向并行程序设计理论》，收入 C.A.R. Hoare 和 R. Perrot 编《操作系统技术》，纽约，Academic Press，1972 年。</p></div></div>

<div class="bilingual-unit"><div lang="en"><p>[Hoare 75] Hoare, C.A.R. Parallel programming: An axiomatic approach. Computer Languages 1, 1975, Pergamon Press, 151-160.</p></div><div lang="zh-CN"><p>[Hoare 75] Hoare, C.A.R.，《并行程序设计：一种公理化方法》，Computer Languages，第 1 卷，Pergamon Press，1975 年，151–160 页。</p></div></div>

<div class="bilingual-unit"><div lang="en"><p>[Hoare 85] Hoare, C.A.R. Communicating Sequential Processes. Prentice Hall, International, New Jersey, 1985.</p></div><div lang="zh-CN"><p>[Hoare 85] Hoare, C.A.R.，《通信顺序进程》，新泽西州，Prentice Hall International，1985 年。</p></div></div>

<div class="bilingual-unit"><div lang="en"><p>[Holt 83] Concurrent Euclid, The UNIX System, and Tunis. Addison-Wesley, Reading, Mass., 1983.</p></div><div lang="zh-CN"><p>[Holt 83] 《Concurrent Euclid、UNIX 系统与 Tunis》，马萨诸塞州雷丁，Addison-Wesley，1983 年。</p></div></div>

<div class="bilingual-unit"><div lang="en"><p>[Holt et al. 78] Holt, R.C., G.S. Graham, E.D. Lazowska, and M.A. Scott. Structured Concurrent Programming with Operating Systems Applications. Addison-Wesley, Reading, Mass., 1978.</p></div><div lang="zh-CN"><p>[Holt et al. 78] Holt, R.C.、G.S. Graham、E.D. Lazowska 和 M.A. Scott，《结构化并发程序设计及其在操作系统中的应用》，马萨诸塞州雷丁，Addison-Wesley，1978 年。</p></div></div>

<div class="bilingual-unit"><div lang="en"><p>[Igarashi 64] Igarashi, S. An axiomatic approach to equivalence problems of algorithms with applications. Ph.D. thesis, University of Tokoyo, 1964.</p></div><div lang="zh-CN"><p>[Igarashi 64] Igarashi, S.，《算法等价问题的公理化方法及其应用》，博士学位论文，东京大学，1964 年。</p></div></div>

<div class="bilingual-unit"><div lang="en"><p>[Lamport 76] Lamport, L. Towards a theory of correctness for multi-user data base systems. Technical Report CA-7610-0712, Massachusetts Computer Associates, Wakefield, Mass., Oct. 1976.</p></div><div lang="zh-CN"><p>[Lamport 76] Lamport, L.，《迈向多用户数据库系统正确性理论》，技术报告 CA-7610-0712，马萨诸塞州韦克菲尔德，Massachusetts Computer Associates，1976 年 10 月。</p></div></div>

<div class="bilingual-unit"><div lang="en"><p>[Lamport 77] Lamport, L. Proving the correctness of multiprocess programs. IEEE Trans. on Software Engineering SE-3, 2 (March 1977), 125-143.</p></div><div lang="zh-CN"><p>[Lamport 77] Lamport, L.，《证明多进程程序的正确性》，IEEE Transactions on Software Engineering，第 SE-3 卷第 2 期，1977 年 3 月，125–143 页。</p></div></div>

<div class="bilingual-unit"><div lang="en"><p>[Lamport 80] Lamport, L. The “Hoare Logic” of concurrent programs. Acta Informatica 14, (1980), 21-37.</p></div><div lang="zh-CN"><p>[Lamport 80] Lamport, L.，《并发程序的“Hoare 逻辑”》，Acta Informatica，第 14 卷，1980 年，21–37 页。</p></div></div>

<div class="bilingual-unit"><div lang="en"><p>[Lamport &amp; Schneider 84] The “Hoare Logic” of CSP and all that. ACM TOPLAS 6, 2 (April 1984), 281-296.</p></div><div lang="zh-CN"><p>[Lamport &amp; Schneider 84] 《CSP 的“Hoare 逻辑”及其他》，ACM TOPLAS，第 6 卷第 2 期，1984 年 4 月，281–296 页。</p></div></div>

<div class="bilingual-unit"><div lang="en"><p>[Lamport 85] Lamport, L. Logical foundation. In Distributed Systems—Methods and Tools for Specification. (M. Paul and H.J. Siegert eds.), Lecture Notes in Computer Science Volume 190, Springer-Verlag, New York, 1985.</p></div><div lang="zh-CN"><p>[Lamport 85] Lamport, L.，《逻辑基础》，收入 M. Paul 和 H.J. Siegert 编《分布式系统：规格说明的方法与工具》，《计算机科学讲义》第 190 卷，纽约，Springer-Verlag，1985 年。</p></div></div>

<div class="bilingual-unit"><div lang="en"><p>[Lehman et al. 81] Lehman, D., A. Pnueli, and J. Stavi. Impartiality, justice and fairness: The ethics of concurrent termination. Proc. Eighth Colloquium on Automata, Languages and Programming, Lecture Notes in Computer Science Volume 115, Springer-Verlag, 1981, 264-277.</p></div><div lang="zh-CN"><p>[Lehman et al. 81] Lehman, D.、A. Pnueli 和 J. Stavi，《无偏、公正与公平：并发终止的伦理》，《第八届自动机、语言与程序设计研讨会论文集》，《计算机科学讲义》第 115 卷，Springer-Verlag，1981 年，264–277 页。</p></div></div>

<div class="bilingual-unit"><div lang="en"><p>[Levitt 72] Levitt, K.N. The application of program-proving techniques to the verification of synchronization processes. Proc. AFIPS Fall Joint Computer Conference, AFIPS Press, 1972, 33-47.</p></div><div lang="zh-CN"><p>[Levitt 72] Levitt, K.N.，《将程序证明技术应用于同步进程的验证》，《AFIPS 秋季联合计算机会议论文集》，AFIPS Press，1972 年，33–47 页。</p></div></div>

<div class="bilingual-unit"><div lang="en"><p>[McCarthy 62] McCarthy, J. Towards a mathematical science of computation. Proc IFIP Congress 1962, North Holland, Amsterdam, 1962, 21-28.</p></div><div lang="zh-CN"><p>[McCarthy 62] McCarthy, J.，《迈向计算的数学科学》，《1962 年 IFIP 大会论文集》，阿姆斯特丹，North Holland，1962 年，21–28 页。</p></div></div>

<div class="bilingual-unit"><div lang="en"><p>[Morris &amp; Jones 84] Morris, F.L. and C.B. Jones. An early program proof by Alan Turing. Annals of the History of Computing 6, 2 (April 1984), 139-143.</p></div><div lang="zh-CN"><p>[Morris &amp; Jones 84] Morris, F.L. 和 C.B. Jones，《艾伦·图灵的一个早期程序证明》，Annals of the History of Computing，第 6 卷第 2 期，1984 年 4 月，139–143 页。</p></div></div>

<div class="bilingual-unit"><div lang="en"><p>[Naur 66] Naur, P. Proof of algorithms by general snapshots. BIT 6, 4, 310-316.</p></div><div lang="zh-CN"><p>[Naur 66] Naur, P.，《用一般快照证明算法》，BIT，第 6 卷第 4 期，310–316 页。</p></div></div>

<div class="bilingual-unit"><div lang="en"><p>[Owicki 75] Axiomatic proof techniques for parallel programs. Ph.D. Thesis, Computer Science Department, Cornell University, Ithaca, New York, 1975.</p></div><div lang="zh-CN"><p>[Owicki 75] 《并行程序的公理化证明技术》，博士学位论文，纽约州伊萨卡，康奈尔大学计算机科学系，1975 年。</p></div></div>

<div class="bilingual-unit"><div lang="en"><p>[Owicki &amp; Gries 76] An axiomatic proof technique for parallel programs I. Acta Informatica 6, (1976), 319-340.</p></div><div lang="zh-CN"><p>[Owicki &amp; Gries 76] 《并行程序的一种公理化证明技术 I》，Acta Informatica，第 6 卷，1976 年，319–340 页。</p></div></div>

<div class="bilingual-unit"><div lang="en"><p>[Paul &amp; Siegert 85] Paul, M. and H.J. Siegert (eds.). Distributed Systems—Methods and Tools for Specification. Lecture Notes in Computer Science Volume 190, Springer-Verlag, New York, 1985.</p></div><div lang="zh-CN"><p>[Paul &amp; Siegert 85] Paul, M. 和 H.J. Siegert 编，《分布式系统：规格说明的方法与工具》，《计算机科学讲义》第 190 卷，纽约，Springer-Verlag，1985 年。</p></div></div>

<div class="bilingual-unit"><div lang="en"><p>[Peterson 81] Peterson, G.L. Myths about the mutual exclusion problem. Information Processing Letters 12, 3 (June 1981), 115-116.</p></div><div lang="zh-CN"><p>[Peterson 81] Peterson, G.L.，《关于互斥问题的误解》，Information Processing Letters，第 12 卷第 3 期，1981 年 6 月，115–116 页。</p></div></div>

<div class="bilingual-unit"><div lang="en"><p>[Turing 49] Turing, A.M. Checking a large routine. Report of a Conference on High Speed Automatic Calculating Machines, University Mathematics Laboratory, Cambridge, 67-69.</p></div><div lang="zh-CN"><p>[Turing 49] Turing, A.M.，《检查一个大型例程》，《高速自动计算机会议报告》，剑桥，大学数学实验室，67–69 页。</p></div></div>

<div class="bilingual-unit"><div lang="en"><p>[Yanov 58] Yanov, Yu I. Logical operator schemes. Kybernetika 1 (1958).</p></div><div lang="zh-CN"><p>[Yanov 58] Yanov, Yu I.，《逻辑算子模式》，Kybernetika，第 1 卷，1958 年。</p></div></div>
