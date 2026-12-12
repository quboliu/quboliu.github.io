---
author: "Gregory R. Andrews & Fred B. Schneider"
pubDatetime: 2026-12-12T13:30:05+00:00
timezone: "UTC"
title: "Concepts and Notations for Concurrent Programming｜并发编程的概念与记法"
contentType: "paper-translation"
area: "concurrent-programming"
lang: "zh-CN"
draft: false
featured: false
tags: ["论文", "并发编程", "同步", "消息传递", "管程"]
description: "从进程间通信与同步的角度梳理并发语言，比较共享变量和消息传递的不同记法。"
bilingual: true
---

<aside class="source-note">

- Gregory R. Andrews & Fred B. Schneider · [Concepts and Notations for Concurrent Programming](https://www.cs.cornell.edu/fbs/publications/LangSurv.pdf)
- ACM Computing Surveys 15(1), March 1983, 3–43 · [DOI](https://doi.org/10.1145/356901.356903)
- © 1983 ACM · 经美国计算机协会（ACM）许可转载 · [原版 PDF](/reposts/0297/original.pdf)

</aside>

<div class="bilingual-unit"><div lang="en"><p>GREGORY R. ANDREWS<br>Department of Computer Science, University of Arizona, Tucson, Arizona 85721</p></div><div lang="zh-CN"><p>格雷戈里·R. 安德鲁斯，美国亚利桑那大学计算机科学系，亚利桑那州图森市，邮编 85721。</p></div></div>

<div class="bilingual-unit"><div lang="en"><p>FRED B. SCHNEIDER<br>Department of Computer Science, Cornell University, Ithaca, New York 14853</p></div><div lang="zh-CN"><p>弗雷德·B. 施奈德，美国康奈尔大学计算机科学系，纽约州伊萨卡市，邮编 14853。</p></div></div>

<div class="bilingual-unit"><div lang="en"><p>Much has been learned in the last decade about concurrent programming. This paper identifies the major concepts of concurrent programming and describes some of the more important language notations for writing concurrent programs. The roles of processes, communication, and synchronization are discussed. Language notations for expressing concurrent execution and for specifying process interaction are surveyed. Synchronization primitives based on shared variables and on message passing are described. Finally, three general classes of concurrent programming languages are identified and compared.</p></div><div lang="zh-CN"><p>过去十年间，人们对并发编程有了许多认识。本文指出并发编程的主要概念，介绍编写并发程序时一些较为重要的语言记法。我们讨论进程、通信和同步各自的作用，综述表达并发执行和规定进程交互的语言记法，介绍基于共享变量和基于消息传递的同步原语。最后，我们归纳并比较三大类并发编程语言。</p></div></div>

<div class="bilingual-unit"><div lang="en"><p>Categories and Subject Descriptors: D.1.3 [Programming Techniques]: Concurrent Programming; D.3.3 [Programming Languages]: Language Constructs—concurrent programming structures; coroutines; D.4.1 [Operating Systems]: Process Management; D.4.7 [Operating Systems]: Organization and Design</p></div><div lang="zh-CN"><p>类别与主题描述符：D.1.3［程序设计技术］：并发编程；D.3.3［程序设计语言］：语言构造——并发编程结构、协程；D.4.1［操作系统］：进程管理；D.4.7［操作系统］：组织与设计。</p></div></div>

<div class="bilingual-unit"><div lang="en"><p>General Terms: Algorithms, Languages</p></div><div lang="zh-CN"><p>一般术语：算法、语言。</p></div></div>

<div class="bilingual-unit"><div lang="en"><p>Permission to copy without fee all or part of this material is granted provided that the copies are not made or distributed for direct commercial advantage, the ACM copyright notice and the title of the publication and its date appear, and notice is given that copying is by permission of the Association for Computing Machinery. To copy otherwise, or to republish, requires a fee and/or specific permission. © 1983 ACM 0010-4892/83/0300-0003 $00.75</p></div><div lang="zh-CN"><p>允许免费复制本材料的全部或部分内容，须满足以下条件：副本的制作和分发不以直接获取商业利益为目的；副本载有 ACM 版权声明、出版物名称及出版日期，并注明本次复制经美国计算机学会许可。以其他方式复制或再版须付费和／或取得特定许可。© 1983 ACM 0010-4892/83/0300-0003 $00.75</p></div></div>

## CONTENTS｜目录

<div class="bilingual-unit"><div lang="en"><p><a href="#paper-s7">INTRODUCTION</a></p></div><div lang="zh-CN"><p><a href="#paper-s7">引言</a></p></div></div>

<div class="bilingual-unit"><div lang="en"><p><a href="#paper-s11">1. CONCURRENT PROGRAMS: PROCESSES AND PROCESS INTERACTION</a></p></div><div lang="zh-CN"><p><a href="#paper-s11">1. 并发程序：进程与进程交互</a></p></div></div>

<div class="bilingual-unit"><div lang="en"><p>&#8195;<a href="#paper-s12">1.1 Processes</a></p></div><div lang="zh-CN"><p>&#8195;<a href="#paper-s12">1.1 进程</a></p></div></div>

<div class="bilingual-unit"><div lang="en"><p>&#8195;<a href="#paper-s17">1.2 Process Interaction</a></p></div><div lang="zh-CN"><p>&#8195;<a href="#paper-s17">1.2 进程交互</a></p></div></div>

<div class="bilingual-unit"><div lang="en"><p><a href="#paper-s45">2. SPECIFYING CONCURRENT EXECUTION</a></p></div><div lang="zh-CN"><p><a href="#paper-s45">2. 规定并发执行</a></p></div></div>

<div class="bilingual-unit"><div lang="en"><p>&#8195;<a href="#paper-s48">2.1 Coroutines</a></p></div><div lang="zh-CN"><p>&#8195;<a href="#paper-s48">2.1 协程</a></p></div></div>

<div class="bilingual-unit"><div lang="en"><p>&#8195;<a href="#paper-s54">2.2 The fork and join Statements</a></p></div><div lang="zh-CN"><p>&#8195;<a href="#paper-s54">2.2 fork 和 join 语句</a></p></div></div>

<div class="bilingual-unit"><div lang="en"><p>&#8195;<a href="#paper-s60">2.3 The cobegin Statement</a></p></div><div lang="zh-CN"><p>&#8195;<a href="#paper-s60">2.3 cobegin 语句</a></p></div></div>

<div class="bilingual-unit"><div lang="en"><p>&#8195;<a href="#paper-s68">2.4 Process Declarations</a></p></div><div lang="zh-CN"><p>&#8195;<a href="#paper-s68">2.4 进程声明</a></p></div></div>

<div class="bilingual-unit"><div lang="en"><p><a href="#paper-s74">3. SYNCHRONIZATION PRIMITIVES BASED ON SHARED VARIABLES</a></p></div><div lang="zh-CN"><p><a href="#paper-s74">3. 基于共享变量的同步原语</a></p></div></div>

<div class="bilingual-unit"><div lang="en"><p>&#8195;<a href="#paper-s79">3.1 Busy-Waiting</a></p></div><div lang="zh-CN"><p>&#8195;<a href="#paper-s79">3.1 忙等</a></p></div></div>

<div class="bilingual-unit"><div lang="en"><p>&#8195;<a href="#paper-s88">3.2 Semaphores</a></p></div><div lang="zh-CN"><p>&#8195;<a href="#paper-s88">3.2 信号量</a></p></div></div>

<div class="bilingual-unit"><div lang="en"><p>&#8195;<a href="#paper-s104">3.3 Conditional Critical Regions</a></p></div><div lang="zh-CN"><p>&#8195;<a href="#paper-s104">3.3 条件临界区</a></p></div></div>

<div class="bilingual-unit"><div lang="en"><p>&#8195;<a href="#paper-s123">3.4 Monitors</a></p></div><div lang="zh-CN"><p>&#8195;<a href="#paper-s123">3.4 管程</a></p></div></div>

<div class="bilingual-unit"><div lang="en"><p>&#8195;<a href="#paper-s205">3.5 Path Expressions</a></p></div><div lang="zh-CN"><p>&#8195;<a href="#paper-s205">3.5 路径表达式</a></p></div></div>

<div class="bilingual-unit"><div lang="en"><p><a href="#paper-s234">4. SYNCHRONIZATION PRIMITIVES BASED ON MESSAGE PASSING</a></p></div><div lang="zh-CN"><p><a href="#paper-s234">4. 基于消息传递的同步原语</a></p></div></div>

<div class="bilingual-unit"><div lang="en"><p>&#8195;<a href="#paper-s243">4.1 Specifying Channels of Communication</a></p></div><div lang="zh-CN"><p>&#8195;<a href="#paper-s243">4.1 规定通信通道</a></p></div></div>

<div class="bilingual-unit"><div lang="en"><p>&#8195;<a href="#paper-s263">4.2 Synchronization</a></p></div><div lang="zh-CN"><p>&#8195;<a href="#paper-s263">4.2 同步</a></p></div></div>

<div class="bilingual-unit"><div lang="en"><p>&#8195;<a href="#paper-s291">4.3 Higher Level Message-Passing Constructs</a></p></div><div lang="zh-CN"><p>&#8195;<a href="#paper-s291">4.3 高层消息传递构造</a></p></div></div>

<div class="bilingual-unit"><div lang="en"><p>&#8195;<a href="#paper-s325">4.4 An Axiomatic View of Message Passing</a></p></div><div lang="zh-CN"><p>&#8195;<a href="#paper-s325">4.4 消息传递的公理化观点</a></p></div></div>

<div class="bilingual-unit"><div lang="en"><p>&#8195;<a href="#paper-s330">4.5 Programming Notations Based on Message Passing</a></p></div><div lang="zh-CN"><p>&#8195;<a href="#paper-s330">4.5 基于消息传递的程序设计记法</a></p></div></div>

<div class="bilingual-unit"><div lang="en"><p><a href="#paper-s380">5. MODELS OF CONCURRENT PROGRAMMING LANGUAGES</a></p></div><div lang="zh-CN"><p><a href="#paper-s380">5. 并发程序设计语言的模型</a></p></div></div>

<div class="bilingual-unit"><div lang="en"><p><a href="#paper-s388">6. CONCLUSION</a></p></div><div lang="zh-CN"><p><a href="#paper-s388">6. 结论</a></p></div></div>

<div class="bilingual-unit"><div lang="en"><p><a href="#paper-s394">ACKNOWLEDGMENTS</a></p></div><div lang="zh-CN"><p><a href="#paper-s394">致谢</a></p></div></div>

<div class="bilingual-unit"><div lang="en"><p><a href="#paper-s397">REFERENCES</a></p></div><div lang="zh-CN"><p><a href="#paper-s397">参考文献</a></p></div></div>

<a id="paper-s7"></a>

## INTRODUCTION｜引言

<div class="bilingual-unit"><div lang="en"><p>The complexion of concurrent programming has changed substantially in the past ten years. First, theoretical advances have prompted the definition of new programming notations that express concurrent computations simply, make synchronization requirements explicit, and facilitate formal correctness proofs. Second, the availability of inexpensive processors has made possible the construction of distributed systems and multiprocessors that were previously economically infeasible. Because of these two developments, concurrent programming no longer is the sole province of those who design and implement operating systems; it has become important to programmers of all kinds of applications, including database management systems, large-scale parallel scientific computations, and real-time, embedded control systems. In fact, the discipline has matured to the point that there are now undergraduate-level text books devoted solely to the topic [Holt et al., 1978; Ben-Ari, 1982]. In light of this growing range of applicability, it seems appropriate to survey the state of the art.</p></div><div lang="zh-CN"><p>过去十年，并发编程的面貌发生了重大变化。首先，理论上的进展促使人们定义了新的程序设计记法，使并发计算易于表达、同步要求清楚明了，也使形式化的正确性证明更为便利。其次，廉价处理器的出现使得构建分布式系统和多处理机成为可能，过去这样做在经济上并不可行。这两方面的发展使并发编程走出了操作系统设计者和实现者的专属领域。它对各类应用程序的编写者都已十分重要，包括数据库管理系统、大规模并行科学计算以及实时嵌入式控制系统。事实上，这门学科已经成熟到有了专门讲授它的本科教材［Holt 等，1978；Ben-Ari，1982］。鉴于其应用范围日益扩大，现在似乎正适合综述这一领域的现状。</p></div></div>

<div class="bilingual-unit"><div lang="en"><p>This paper describes the concepts central to the design and construction of concurrent programs and explores notations for describing concurrent computations. Although this description requires detailed discussions of some concurrent programming languages, we restrict attention to those whose designs we believe to be influential or conceptually innovative. Not all the languages we discuss enjoy widespread use. Many are experimental efforts that focus on understanding the interactions of a given collection of constructs. Some have not even been implemented; others have been, but with little concern for efficiency, access control, data types, and other important (though nonconcurrency) issues.</p></div><div lang="zh-CN"><p>本文描述设计和构造并发程序的核心概念，探讨描述并发计算的记法。虽然为此需要详细讨论一些并发编程语言，我们只考察那些我们认为设计上有影响力或概念上有创新的语言。我们讨论的语言并非都得到广泛应用。许多语言属于实验性尝试，着眼于理解一组给定构造之间的相互作用。有些甚至从未实现过；另一些虽已实现，却很少考虑效率、访问控制、数据类型等重要问题，尽管这些问题与并发无关。</p></div></div>

<div class="bilingual-unit"><div lang="en"><p>We proceed as follows. In Section 1 we discuss the three issues that underlie all concurrent programming notations: how to express concurrent execution, how processes communicate, and how processes synchronize. These issues are treated in detail in the remainder of the paper. In Section 2 we take a closer look at various ways to specify concurrent execution: coroutines, fork and cobegin statements, and process declarations. In Section 3 we discuss synchronization primitives that are used when communication uses shared variables. Two general types of synchronization are considered—exclusion and condition synchronization—and a variety of ways to implement them are described: busy-waiting, semaphores, conditional critical regions, monitors, and path expressions. In Section 4 we discuss message-passing primitives. We describe methods for specifying channels of communication and for synchronization, and higher level constructs for performing remote procedure calls and atomic transactions. In Section 5 we identify and compare three general classes of concurrent programming languages. Finally, in Section 6, we summarize the major topics and identify directions in which the field is headed.</p></div><div lang="zh-CN"><p>文章安排如下。第 1 节讨论所有并发编程记法所涉及的三个基本问题：如何表达并发执行、进程如何通信以及进程如何同步。后文将详细讨论这些问题。第 2 节深入考察规定并发执行的各种方式：协程、fork 和 cobegin 语句，以及进程声明。第 3 节讨论通过共享变量通信时使用的同步原语，考察互斥与条件同步这两大类同步，并介绍实现它们的多种方式：忙等、信号量、条件临界区、管程和路径表达式。第 4 节讨论消息传递原语，介绍规定通信通道和实现同步的方法，以及执行远程过程调用和原子事务的高层构造。第 5 节归纳并比较三大类并发编程语言。最后，第 6 节概括主要论题，指出这一领域的发展方向。</p></div></div>

<a id="paper-s11"></a>

## 1. CONCURRENT PROGRAMS: PROCESSES AND PROCESS INTERACTION｜1. 并发程序：进程与进程交互

<a id="paper-s12"></a>

### 1.1 Processes｜1.1 进程

<div class="bilingual-unit"><div lang="en"><p>A sequential program specifies sequential execution of a list of statements; its execution is called a process. A concurrent program specifies two or more sequential programs that may be executed concurrently as parallel processes. For example, an airline reservation system that involves processing transactions from many terminals has a natural specification as a concurrent program in which each terminal is controlled by its own sequential process. Even when processes are not executed simultaneously, it is often easier to structure a system as a collection of cooperating sequential processes rather than as a single sequential program. A simple batch operating system can be viewed as three processes: a reader process, an executer process, and a printer process. The reader process reads cards from a card reader and places card images in an input buffer. The executer process reads card images from the input buffer, performs the specified computation (perhaps generating line images), and stores the results in an output buffer. The printer process retrieves line images from the output buffer and writes them to a printer.</p></div><div lang="zh-CN"><p>顺序程序规定按顺序执行一列语句，其执行称为进程。并发程序规定两个或多个顺序程序，它们可以作为并行进程并发执行。例如，航空订票系统要处理来自许多终端的事务，把它规定为并发程序就很自然，其中每个终端都由自己的顺序进程控制。即使进程并不同时执行，把系统组织成一组协作的顺序进程，也往往比写成单个顺序程序容易。一个简单的批处理操作系统可以看作三个进程：读入进程、执行进程和打印进程。读入进程从读卡机读取卡片，把卡片映像放到输入缓冲区。执行进程从输入缓冲区读取卡片映像，执行指定的计算（可能生成行映像），把结果存入输出缓冲区。打印进程从输出缓冲区取出行映像，写到打印机。</p></div></div>

<div class="bilingual-unit"><div lang="en"><p>A concurrent program can be executed either by allowing processes to share one or more processors or by running each process on its own processor. The first approach is referred to as multiprogramming; it is supported by an operating system kernel [Dijkstra, 1968a] that multiplexes the processes on the processor(s). The second approach is referred to as multiprocessing if the processors share a common memory (as in a multiprocessor [Jones and Schwarz, 1980]), or as distributed processing if the processors are connected by a communications network.<sup id="fnref-en-1"><a href="#fn-1">1</a></sup> Hybrid approaches also exist—for example, processors in a distributed system are often multiprogrammed.</p></div><div lang="zh-CN"><p>执行并发程序时，可以让进程共享一个或多个处理器，也可以让每个进程在各自的处理器上运行。第一种方法称为多道程序设计，由操作系统内核［Dijkstra，1968a］支持，内核让进程分时复用处理器。采用第二种方法时，如果处理器共享公共存储器（例如多处理机［Jones 和 Schwarz，1980］），就称为多处理；如果处理器通过通信网络相连，就称为分布式处理。<sup id="fnref-zh-1"><a href="#fn-1">1</a></sup> 也存在混合方法，例如分布式系统中的处理器往往采用多道程序设计。</p></div></div>

<div class="bilingual-unit"><div lang="en"><p>The rate at which processes are executed depends on which approach is used. When each process is executed on its own processor, each is executed at a fixed, but perhaps unknown, rate; when processes share a processor, it is as if each is executed on a variable-speed processor. Because we would like to be able to understand a concurrent program in terms of its component sequential processes and their interaction, without regard for how they are executed, we make no assumption about execution rates of concurrently executing processes, except that they all are positive. This is called the finite progress assumption. The correctness of a program for which only finite progress is assumed is thus independent of whether that program is executed on multiple processors or on a single multiprogrammed processor.</p></div><div lang="zh-CN"><p>进程的执行速率取决于所用的方法。每个进程在自己的处理器上执行时，各进程的执行速率固定，但这个速率可能未知。进程共享处理器时，就好像每个进程在一台速度可变的处理器上执行。我们希望从并发程序的各个顺序进程及其交互来理解它，无须考虑这些进程怎样执行，因此除了假定各并发进程的执行速率均为正之外，对速率不再作任何假设。这称为有限进展假设。因此，若只假设有限进展，程序的正确性就与它是在多个处理器上执行，还是在一台采用多道程序设计的处理器上执行无关。</p></div></div>

<a id="paper-s17"></a>

### 1.2 Process Interaction｜1.2 进程交互

<div class="bilingual-unit"><div lang="en"><p>In order to cooperate, concurrently executing processes must communicate and synchronize. Communication allows execution of one process to influence execution of another. Interprocess communication is based on the use of shared variables (variables that can be referenced by more than one process) or on message passing.</p></div><div lang="zh-CN"><p>为了协作，并发执行的进程必须进行通信和同步。通信使一个进程的执行能够影响另一个进程的执行。进程间通信以共享变量（可由多个进程引用的变量）或消息传递为基础。</p></div></div>

<div class="bilingual-unit"><div lang="en"><p>Synchronization is often necessary when processes communicate. Processes are executed with unpredictable speeds. Yet, to communicate, one process must perform some action that the other detects—an action such as setting the value of a variable or sending a message. This only works if the events “perform an action” and “detect an action” are constrained to happen in that order. Thus one can view synchronization as a set of constraints on the ordering of events. The programmer employs a synchronization mechanism to delay execution of a process in order to satisfy such constraints.</p></div><div lang="zh-CN"><p>进程在通信时经常需要同步。进程的执行速度不可预测。然而，为了通信，一个进程必须做出另一个进程能察觉的动作，例如设定变量的值或发送消息。只有把“执行动作”和“察觉动作”这两个事件限制为按此顺序发生，通信才能奏效。因此，可以把同步看成对事件发生顺序施加的一组约束。程序员使用同步机制推迟进程的执行，以满足这些约束。</p></div></div>

<div class="bilingual-unit"><div lang="en"><p>To make the concept of synchronization a bit more concrete, consider the batch operating system described above. A shared buffer is used for communication between the reader process and the executer process. These processes must be synchronized so that, for example, the executer process never attempts to read a card image from the input if the buffer is empty.</p></div><div lang="zh-CN"><p>为了让同步的概念更具体一些，考虑前述批处理操作系统。读入进程和执行进程通过共享缓冲区通信。这两个进程必须同步，例如要保证缓冲区为空时，执行进程绝不试图从输入端读取卡片映像。</p></div></div>

<div class="bilingual-unit"><div lang="en"><p>This view of synchronization follows from taking an operational approach to program semantics. An execution of a concurrent program can be viewed as a sequence of atomic actions, each resulting from the execution of an indivisible operation.<sup id="fnref-en-2"><a href="#fn-2">2</a></sup> This sequence will comprise some interleaving of the sequences of atomic actions generated by the individual component processes. Rarely do all execution interleavings result in acceptable program behavior, as is illustrated in the following. Suppose initially that x = 0, that process P1 increments x by 1, and that process P2 increments x by 2:</p></div><div lang="zh-CN"><p>这种同步观源于从操作的角度看待程序语义。并发程序的一次执行可以看作一系列原子动作，每个动作都来自一次不可分割操作的执行。<sup id="fnref-zh-2"><a href="#fn-2">2</a></sup> 这个序列是各个组成进程所产生的原子动作序列的某种交错。很少有程序能让全部交错执行都产生可接受的行为。下面举例说明。设初始时 x = 0，进程 P1 使 x 增加 1，进程 P2 使 x 增加 2：</p></div></div>

```text
P1: x := x + 1      P2: x := x + 2
```

<div class="bilingual-unit"><div lang="en"><p>It would seem reasonable to expect the final value of x, after P1 and P2 have executed concurrently, to be 3. Unfortunately, this will not always be the case, because assignment statements are not generally implemented as indivisible operations. For example, the above assignments might be implemented as a sequence of three indivisible operations: (i) load a register with the value of x; (ii) add 1 or 2 to it; and (iii) store the result in x. Thus, in the program above, the final value of x might be 1, 2, or 3. This anomalous behavior can be avoided by preventing interleaved execution of the two assignment statements—that is, by controlling the ordering of the events corresponding to the atomic actions. (If ordering were thus controlled, each assignment statement would be an indivisible operation.) In other words, execution of P1 and P2 must be synchronized by enforcing restrictions on possible interleavings.</p></div><div lang="zh-CN"><p>人们自然会期望 P1 和 P2 并发执行完毕之后 x 的最终值为 3。遗憾的是，结果不总是这样，因为赋值语句的实现通常并非不可分割的操作。例如，上述赋值可以实现为三个不可分割操作的序列：（i）把 x 的值装入寄存器；（ii）将它加 1 或加 2；（iii）把结果存入 x。因此，在上面的程序中，x 的最终值可能是 1、2 或 3。要避免这种异常行为，可以禁止两条赋值语句交错执行，也就是控制与原子动作对应的事件的发生顺序。（这样控制顺序后，每条赋值语句就成了一个不可分割的操作。）换句话说，必须通过限制可能出现的交错来同步 P1 和 P2 的执行。</p></div></div>

<div class="bilingual-unit"><div lang="en"><p>The axiomatic approach [Floyd, 1967; Hoare, 1969; Dijkstra, 1976] provides a second framework in which to view the role of synchronization.<sup id="fnref-en-3"><a href="#fn-3">3</a></sup> In this approach, the semantics of statements are defined by axioms and inference rules. This results in a formal logical system, called a “programming logic.” Theorems in the logic have the form</p></div><div lang="zh-CN"><p>公理化方法［Floyd，1967；Hoare，1969；Dijkstra，1976］提供了考察同步作用的第二个框架。<sup id="fnref-zh-3"><a href="#fn-3">3</a></sup> 在这种方法中，语句的语义由公理和推理规则定义，由此得到称为“程序逻辑”的形式逻辑系统。该逻辑中的定理具有如下形式：</p></div></div>

```text
{P} S {Q}
```

<div class="bilingual-unit"><div lang="en"><p>and specify a relation between statements (S) and two predicates, a precondition P and a postcondition Q. The axioms and inference rules are chosen so that theorems have the interpretation that if execution of S is started in any state that satisfies the precondition, and if execution terminates, then the postcondition will be true of the resulting state. This allows statements to be viewed as relations between predicates.</p></div><div lang="zh-CN"><p>它们规定语句 S 与两个谓词之间的关系，这两个谓词分别是前置条件 P 和后置条件 Q。公理和推理规则的选取使定理具有以下解释：如果 S 从满足前置条件的任一状态开始执行，并且执行终止，那么后置条件在所得状态下成立。这样，语句就可以看作谓词之间的关系。</p></div></div>

<div class="bilingual-unit"><div lang="en"><p>A proof outline<sup id="fnref-en-4"><a href="#fn-4">4</a></sup> provides one way to present a program and its proof. It consists of the program text interleaved with assertions so that for each statement S, the triple (formed from (1) the assertion that textually precedes S in the proof outline, (2) the statement S, and (3) the assertion that textually follows S in the proof outline) is a theorem in the programming logic. Thus the appearance of an assertion R in the proof outline signifies that R is true of the program state when control reaches that point.</p></div><div lang="zh-CN"><p>证明纲要<sup id="fnref-zh-4"><a href="#fn-4">4</a></sup> 提供了一种表示程序及其证明的方法。它在程序文本中穿插断言，使得对于每条语句 S，由（1）证明纲要的文本中紧接在 S 前面的断言、（2）语句 S 以及（3）证明纲要的文本中紧接在 S 后面的断言组成的三元组都是程序逻辑中的定理。因此，断言 R 出现在证明纲要的某一处，就表示当控制到达该处时，R 对程序状态成立。</p></div></div>

<div class="bilingual-unit"><div lang="en"><p>When concurrent execution is possible, the proof of a sequential process is valid only if concurrent execution of other processes cannot invalidate assertions that appear in the proof [Ashcroft, 1975; Keller, 1976; Owicki and Gries, 1976a, 1976b; Lamport, 1977, 1980a; Lamport and Schneider, 1982]. One way to establish this is to assume that the code between any two assertions in a proof outline is executed atomically<sup id="fnref-en-5"><a href="#fn-5">5</a></sup> and then to prove a series of theorems showing that no statement in one process invalidates any assertion in the proof of another. These additional theorems constitute a proof of noninterference. To illustrate this, consider the following excerpt from a proof outline of two concurrent processes P1 and P2:</p></div><div lang="zh-CN"><p>当可能并发执行时，一个顺序进程的证明要成立，其他进程的并发执行就必须无法使该证明中出现的断言失效［Ashcroft，1975；Keller，1976；Owicki 和 Gries，1976a，1976b；Lamport，1977，1980a；Lamport 和 Schneider，1982］。一种确立这一点的办法是，假设证明纲要中任意相邻两个断言之间的代码都以原子方式执行，<sup id="fnref-zh-5"><a href="#fn-5">5</a></sup> 然后证明一系列定理，表明任一进程中的任何语句都不会使另一进程证明中的任何断言失效。这些附加定理就构成了无干扰性证明。为说明这一点，考虑以下从两个并发进程 P1 和 P2 的证明纲要中摘录的片段：</p></div></div>

```text
P1:  …             P2:  …
     {x > 0}            {x < 0}
     S1: x := 16        S2: x := −2
     {x = 16}           …
     …
```

<div class="bilingual-unit"><div lang="en"><p>In order to prove that execution of P2 does not interfere with the proof of P1, part of what we must show is that execution of S2 does not invalidate assertions {x &gt; 0} and {x = 16} in the proof of P1. This is done by proving</p></div><div lang="zh-CN"><p>为了证明 P2 的执行不会干扰 P1 的证明，我们必须说明的事情之一是，S2 的执行不会使 P1 证明中的断言 {x &gt; 0} 和 {x = 16} 失效。为此可证明</p></div></div>

```text
{x < 0 and x > 0} x := −2 {x > 0}
```

<div class="bilingual-unit"><div lang="en"><p>and</p></div><div lang="zh-CN"><p>以及</p></div></div>

```text
{x < 0 and x > 0} x := −2 {x = 16}
```

<div class="bilingual-unit"><div lang="en"><p>Both of these are theorems because the precondition of each, {x &lt; 0 and x &gt; 0}, is false. What we have shown is that execution of S2 is not possible when either the precondition or postcondition of S1 holds (and thus S1 and S2 are mutually exclusive). Hence, S2 cannot invalidate either of these assertions.</p></div><div lang="zh-CN"><p>两者都是定理，因为它们的前置条件 {x &lt; 0 and x &gt; 0} 均为假。我们所证明的是，当 S1 的前置条件或后置条件成立时，S2 都不可能执行（因而 S1 和 S2 互斥）。因此，S2 不会使这两个断言中的任何一个失效。</p></div></div>

<div class="bilingual-unit"><div lang="en"><p>Synchronization mechanisms control interference in two ways. First, they can delay execution of a process until a given condition (assertion) is true. By so doing, they ensure that the precondition of the subsequent statement is guaranteed to be true (provided that the assertion is not interfered with). Second, a synchronization mechanism can be used to ensure that a block of statements is an indivisible operation. This eliminates the possibility of statements in other processes interfering with assertions appearing within the proof of that block of statements.</p></div><div lang="zh-CN"><p>同步机制通过两种方式控制干扰。第一，它可以把进程的执行推迟到给定条件（断言）成立时。这样便保证了下一条语句的前置条件成立（只要该断言未受干扰）。第二，同步机制可以保证一组语句构成不可分割的操作。这样就排除了其他进程的语句干扰这组语句的证明中各个断言的可能性。</p></div></div>

<div class="bilingual-unit"><div lang="en"><p>Both views of programs, operational and axiomatic, are useful. The operational approach—viewing synchronization as an ordering of events—is well suited to explaining how synchronization mechanisms work. For that reason, the operational approach is used rather extensively in this survey. It also constitutes the philosophical basis for a family of synchronization mechanisms called path expressions [Campbell and Habermann, 1974], which are described in Section 3.5.</p></div><div lang="zh-CN"><p>从操作和公理两个角度看程序都有用处。操作方法把同步看成事件的排序，十分适合解释同步机制的工作原理。因此，本综述大量采用操作方法。它也构成了称为路径表达式的一族同步机制的思想基础［Campbell 和 Habermann，1974］，我们将在第 3.5 节介绍这类机制。</p></div></div>

<div class="bilingual-unit"><div lang="en"><p>Unfortunately, the operational approach does not really help one understand the behavior of a concurrent program or argue convincingly about its correctness. Although it has borne fruit for simple concurrent programs—such as transactions processed concurrently in a database system [Bernstein and Goodman, 1981]—the operational approach has only limited utility when applied to more complex concurrent programs [Akkoyunlu et al., 1978; Bernstein and Schneider, 1978]. This limitation exists because the number of interleavings that must be considered grows exponentially with the size of the component sequential processes. Human minds are not good at such extensive case analysis. The axiomatic approach usually does not have this difficulty. It is perhaps the most promising technique for understanding concurrent programs. Some familiarity with formal logic is required for is use, however, and this has slowed its acceptance.</p></div><div lang="zh-CN"><p>遗憾的是，操作方法实际上无助于理解并发程序的行为，也无助于令人信服地论证其正确性。虽然它在简单的并发程序中取得了成果，例如数据库系统并发处理的事务［Bernstein 和 Goodman，1981］，但用于更复杂的并发程序时，它的用途很有限［Akkoyunlu 等，1978；Bernstein 和 Schneider，1978］。产生这种局限的原因是，必须考虑的交错方式的数量随各组成顺序进程的规模呈指数增长。人的头脑不擅长如此大规模的分类讨论。公理化方法通常没有这个困难。要理解并发程序，它也许是最有希望的技术。不过，使用这种方法需要对形式逻辑有所了解，这使它较难得到普遍接受。</p></div></div>

<div class="bilingual-unit"><div lang="en"><p>To summarize, there are three main issues underlying the design of a notation for expressing a concurrent computation:</p></div><div lang="zh-CN"><p>总而言之，在设计表达并发计算的记法时，有三个主要的基本问题：</p></div></div>

<div class="bilingual-unit"><div lang="en"><p>(i) how to indicate concurrent execution; (ii) which mode of interprocess communication to use; (iii) which synchronization mechanism to use.</p></div><div lang="zh-CN"><p>（i）如何表示并发执行；（ii）采用哪种进程间通信方式；（iii）采用哪种同步机制。</p></div></div>

<div class="bilingual-unit"><div lang="en"><p>Also, synchronization mechanisms can be viewed either as constraining the ordering of events or as controlling interference. We consider all these topics in depth in the remainder of the paper.</p></div><div lang="zh-CN"><p>此外，既可以把同步机制看成对事件顺序施加约束的手段，也可以把它看成控制干扰的手段。在本文余下部分，我们将深入考察这些论题。</p></div></div>

<a id="paper-s45"></a>

## 2. SPECIFYING CONCURRENT EXECUTION｜2. 规定并发执行

<div class="bilingual-unit"><div lang="en"><p>Various notations have been proposed for specifying concurrent execution. Early proposals, such as the fork statement, are marred by a failure to separate process definition from process synchronization. Later proposals separate these distinct concepts and characteristically possess syntactic restrictions that impose some structure on a concurrent program. This structure allows easy identification of those program segments that can be executed concurrently. Consequently, such proposals are well suited for use with the axiomatic approach, because the structure of the program itself clarifies the proof obligations for establishing noninterference.</p></div><div lang="zh-CN"><p>人们提出了多种规定并发执行的记法。早期的方案，例如 fork 语句，有一个缺点，就是未把进程的定义与进程的同步分开。后来的方案将这两个不同的概念分开，而且通常用语法限制为并发程序赋予一定的结构。借助这种结构，很容易辨认出哪些程序段可以并发执行。因此，这类方案很适合配合公理化方法使用，因为程序本身的结构就能明确指出确立无干扰性需要履行的证明义务。</p></div></div>

<div class="bilingual-unit"><div lang="en"><p>Below, we describe some representative constructs for expressing concurrent execution. Each can be used to specify computations having a static (fixed) number of processes, or can be used in combination with process-creation mechanisms to specify computations having a dynamic (variable) number of processes.</p></div><div lang="zh-CN"><p>下面介绍几种表达并发执行的代表性构造。每一种构造都可以用来规定进程数为静态（固定）的计算，也可以与进程创建机制结合使用，规定进程数为动态（可变）的计算。</p></div></div>

<a id="paper-s48"></a>

### 2.1 Coroutines｜2.1 协程

<div class="bilingual-unit"><div lang="en"><p>Coroutines are like subroutines, but allow transfer of control in a symmetric rather than strictly hierarchical way [Conway, 1963a]. Control is transferred between coroutines by means of the resume statement. Execution of resume is like execution of procedure call: it transfers control to the named routine, saving enough state information for control to return later to the instruction following the resume. (When a routine is first resumed, control is transferred to the beginning of that routine.) However, control is returned to the original routine by executing another resume rather than by executing a procedure return. Moreover, any other coroutine can potentially transfer control back to the original routine. (For example, coroutine C1 could resume C2, which could resume C3, which could resume C1.) Thus resume serves as the only way to transfer control between coroutines, and one coroutine can transfer control to any other coroutine that it chooses.</p></div><div lang="zh-CN"><p>协程类似于子程序，但允许以对称方式转移控制，而不必严格遵循层次关系［Conway，1963a］。协程之间通过 resume 语句转移控制。执行 resume 类似于执行过程调用：它把控制移交给指定的例程，同时保存足够的状态信息，以便以后把控制交还到 resume 后面的那条指令。（第一次恢复一个例程时，控制移交到该例程的开头。）但要把控制交还原来的例程，执行的是另一条 resume，而非过程返回。此外，其他任何协程都有可能把控制交还原来的例程。（例如，协程 C1 可恢复 C2，C2 可恢复 C3，C3 又可恢复 C1。）因此，resume 是协程之间转移控制的唯一方式，一个协程可以选择任何其他协程并把控制移交给它。</p></div></div>

<div class="bilingual-unit"><div lang="en"><p>A use of coroutines appears in Figure 1. Note that resume is used to transfer control between coroutines A and B, a call is used to initiate the coroutine computation, and return is used to transfer control back to the caller P. The arrows in Figure 1 indicate the transfers of control.</p></div><div lang="zh-CN"><p>图 1 示范了协程的一种用法。注意，协程 A 和 B 之间以 resume 转移控制，以 call 启动协程计算，以 return 将控制交还给调用者 P。图 1 中的箭头表示控制的转移。</p></div></div>

<figure><a href="/reposts/0297/redrawn-01.png"><img src="/reposts/0297/redrawn-01.png" alt="Figure 1. A use of coroutines." loading="lazy"></a></figure>

<div class="bilingual-unit bilingual-caption"><div lang="en"><p>Figure 1. A use of coroutines.</p></div><div lang="zh-CN"><p>图 1　协程的一种用法。</p></div></div>

<div class="bilingual-unit"><div lang="en"><p>Each coroutine can be viewed as implementing a process. Execution of resume causes process sychronization. When used with care, coroutines are an acceptable way to organize concurrent programs that share a single processor. In fact, multiprogramming can also be implemented using coroutines. Coroutines are not adequate for true parallel processing, however, because their semantics allow for execution of only one routine at a time. In essence, coroutines are concurrent processes in which process switching has been completely specified, rather than left to the discretion of the implementation.</p></div><div lang="zh-CN"><p>可以把每个协程看成实现了一个进程。执行 resume 会使进程同步。只要使用得当，协程就能很好地组织共享同一处理器的并发程序。事实上，也可以用协程实现多道程序设计。然而，协程不足以实现真正的并行处理，因为其语义只允许一次执行一个例程。实质上，协程是这样的并发进程：进程切换已被完全规定，无须由实现自行决定。</p></div></div>

<div class="bilingual-unit"><div lang="en"><p>Statements to implement coroutines have been included in discrete event simulation languages such as SIMULA I [Nygaard and Dahl, 1978] and its successors; the string-processing language SL5 [Hanson and Griswold, 1978]; and systems implementation languages including BLISS [Wulf et al., 1971] and most recently Modula-2 [Wirth, 1982].</p></div><div lang="zh-CN"><p>实现协程的语句已被纳入离散事件模拟语言 SIMULA I［Nygaard 和 Dahl，1978］及其后继语言、字符串处理语言 SL5［Hanson 和 Griswold，1978］，以及一些系统实现语言，包括 BLISS［Wulf 等，1971］和最近的 Modula-2［Wirth，1982］。</p></div></div>

<a id="paper-s54"></a>

### 2.2 The fork and join Statements｜2.2 fork 和 join 语句

<div class="bilingual-unit"><div lang="en"><p>The fork statement [Dennis and Van Horn, 1966; Conway, 1963b], like a call or resume, specifies that a designated routine should start executing. However, the invoking routine and the invoked routine proceed concurrently. To synchronize with completion of the invoked routine, the invoking routine can execute a join statement. Executing join delays the invoking routine until the designated invoked routine has terminated. (The latter routine is often designated by a value returned from execution of a prior fork.) A use of fork and join follows:</p></div><div lang="zh-CN"><p>fork 语句［Dennis 和 Van Horn，1966；Conway，1963b］与 call 或 resume 一样，规定某个指定的例程应开始执行。但调用例程和被调用例程随后并发执行。为了与被调用例程的完成同步，调用例程可以执行 join 语句。执行 join 会使调用例程等待，直到指定的被调用例程终止。（后者常由先前执行 fork 所返回的值指定。）下面是 fork 和 join 的一种用法：</p></div></div>

```text
program P1;       program P2;
  …                 …
  fork P2;          …
  …                 …
  join P2;        end
  …
```

<div class="bilingual-unit"><div lang="en"><p>Execution of P2 is initiated when the fork in P1 is executed; P1 and P2 then execute concurrently until either P1 executes the join statement or P2 terminates. After P1 reaches the join and P2 terminates, P1 executes the statements following the join.</p></div><div lang="zh-CN"><p>执行 P1 中的 fork 时，P2 开始执行。P1 和 P2 随即并发执行，直到 P1 执行 join 语句，或 P2 终止。P1 到达 join 且 P2 终止后，P1 执行 join 后面的语句。</p></div></div>

<div class="bilingual-unit"><div lang="en"><p>Because fork and join can appear in conditionals and loops, a detailed understanding of program execution is necessary to understand which routines will be executed concurrently. Nevertheless, when used in a disciplined manner, the statements are practical and powerful. For example, fork provides a direct mechanism for dynamic process creation, including multiple activations of the same program text. The UNIX<sup id="fnref-en-6"><a href="#fn-6">6</a></sup> operating system [Ritchie and Thompson, 1974] makes extensive use of variants of fork and join. Similar statements have also been included in PL/I and Mesa [Mitchell et al., 1979].</p></div><div lang="zh-CN"><p>由于 fork 和 join 可以出现在条件语句和循环中，要知道哪些例程会并发执行，就必须详细了解程序的执行过程。不过，只要遵循一定的使用规范，这些语句就既实用又强大。例如，fork 直接提供了动态创建进程的机制，包括对同一段程序文本的多次激活。UNIX<sup id="fnref-zh-6"><a href="#fn-6">6</a></sup> 操作系统［Ritchie 和 Thompson，1974］大量使用 fork 和 join 的变体。PL/I 和 Mesa［Mitchell 等，1979］也包含类似的语句。</p></div></div>

<a id="paper-s60"></a>

### 2.3 The cobegin Statement｜2.3 cobegin 语句

<div class="bilingual-unit"><div lang="en"><p>The cobegin statement<sup id="fnref-en-7"><a href="#fn-7">7</a></sup> is a structured way of denoting concurrent execution of a set of statements. Execution of</p></div><div lang="zh-CN"><p>cobegin 语句<sup id="fnref-zh-7"><a href="#fn-7">7</a></sup> 是表示一组语句并发执行的结构化方式。执行</p></div></div>

```text
cobegin S₁ ‖ S₂ ‖ ⋯ ‖ Sₙ coend
```

<div class="bilingual-unit"><div lang="en"><p>causes concurrent execution of S₁, S₂, …, Sₙ. Each of the Sᵢ’s may be any statement, including a cobegin or a block with local declarations. Execution of a cobegin statement terminates only when execution of all the Sᵢ’s have terminated.</p></div><div lang="zh-CN"><p>会使 S₁、S₂、…、Sₙ 并发执行。每个 Sᵢ 都可以是任何语句，包括 cobegin 或含有局部声明的块。只有当所有 Sᵢ 都执行结束后，cobegin 语句的执行才终止。</p></div></div>

<div class="bilingual-unit"><div lang="en"><p>Although cobegin is not as powerful as fork/join,<sup id="fnref-en-8"><a href="#fn-8">8</a></sup> it is sufficient for specifying most concurrent computations. Furthermore, the syntax of the cobegin statement makes explicit which routines are executed concurrently, and provides a single-entry, single-exit control structure. This allows the state transformation implemented by a cobegin to be understood by itself, and then to be used to understand the program in which it appears.</p></div><div lang="zh-CN"><p>尽管 cobegin 的表达能力不及 fork/join，<sup id="fnref-zh-8"><a href="#fn-8">8</a></sup> 它足以规定大多数并发计算。此外，cobegin 语句的语法明确指出哪些例程并发执行，并提供单入口、单出口的控制结构。这样，可以单独理解 cobegin 所实现的状态变换，继而利用这一点理解它所在的程序。</p></div></div>

<div class="bilingual-unit"><div lang="en"><p>Variants of cobegin have been included in ALGOL68 [van Wijngaarden et al. 1975], Communicating Sequential Processes [Hoare, 1978], Edison [Brinch Hansen, 1981], and Argus [Liskov and Scheifler, 1982].</p></div><div lang="zh-CN"><p>ALGOL68［van Wijngaarden 等，1975］、通信顺序进程［Hoare，1978］、Edison［Brinch Hansen，1981］和 Argus［Liskov 和 Scheifler，1982］都采用了 cobegin 的变体。</p></div></div>

<a id="paper-s68"></a>

### 2.4 Process Declarations｜2.4 进程声明

<div class="bilingual-unit"><div lang="en"><p>Large programs are often structured as a collection of sequential routines, which are executed concurrently. Although such routines could be declared as procedures and activated by means of cobegin or fork, the structure of a concurrent program is much clearer if the declaration of a routine states whether it will be executed concurrently. The process declaration provides such a facility.</p></div><div lang="zh-CN"><p>大型程序常常组织成一组并发执行的顺序例程。虽然可以将这些例程声明为过程，并使用 cobegin 或 fork 激活，但如果例程的声明就能指明它是否并发执行，并发程序的结构就会清楚得多。进程声明提供了这种手段。</p></div></div>

<div class="bilingual-unit"><div lang="en"><p>Use of process declarations to structure a concurrent program is illustrated in Figure 2, which outlines the batch operating system described earlier. We shall use this notation for process declarations in the remainder of this paper to denote collections of routines that are executed concurrently.</p></div><div lang="zh-CN"><p>图 2 用先前介绍的批处理操作系统的提纲说明如何用进程声明来组织并发程序。在本文余下部分，我们都将使用这种进程声明记法表示并发执行的一组例程。</p></div></div>

```text
program OPSYS;
  var input_buffer : array [0..N−1] of cardimage;
      output_buffer : array [0..N−1] of lineimage;

  process reader;
    var card : cardimage;
    loop
      read card from cardreader;
      deposit card in input_buffer
    end
  end;

  process executer;
    var card : cardimage;
        line : lineimage;
    loop
      fetch card from input_buffer;
      process card and generate line;
      deposit line in output_buffer
    end
  end;

  process printer;
    var line : lineimage;
    loop
      fetch line from output_buffer;
      print line on lineprinter
    end
  end
end.
```

<div class="bilingual-unit bilingual-caption"><div lang="en"><p>Figure 2. Outline of batch operating system.</p></div><div lang="zh-CN"><p>图 2　批处理操作系统概要。</p></div></div>

<div class="bilingual-unit"><div lang="en"><p>In some concurrent programming languages (e.g., Distributed Processes [Brinch Hansen, 1978] and SR [Andrews, 1981]), a collection of process declarations is equivalent to a single cobegin, where each of the declared processes is a component of the cobegin. This means there is exactly one instance of each declared process. Alternatively, some languages provide an explicit mechanism—fork or something similar—for activating instances of process declarations. This explicit activation mechanism can only be used during program initialization in some languages (e.g., Concurrent PASCAL [Brinch Hansen, 1975] and Modula [Wirth, 1977a]). This leads to a fixed number of processes but allows multiple instances of each declared process to be created. By contrast, in other languages (e.g., PLITS [Feldman, 1979] and Ada [U. S. Department of Defense, 1981]) processes can be created at any time during execution, which makes possible computations having a variable number of processes.</p></div><div lang="zh-CN"><p>在一些并发编程语言中（如 Distributed Processes［Brinch Hansen，1978］和 SR［Andrews，1981］），一组进程声明等价于一条 cobegin 语句，其中每个声明的进程都是这条语句的一个组成部分。这意味着每个声明的进程恰有一个实例。还有些语言则提供显式机制（fork 或某种相似的构造）来激活进程声明的实例。在某些语言中（如 Concurrent PASCAL［Brinch Hansen，1975］和 Modula［Wirth，1977a］），只能在程序初始化期间使用这一显式激活机制。这样做使进程数固定下来，但允许为每个声明的进程创建多个实例。相比之下，在另一些语言中（如 PLITS［Feldman，1979］和 Ada［美国国防部，1981］），可以在执行期间随时创建进程，因而能够进行进程数可变的计算。</p></div></div>

<a id="paper-s74"></a>

## 3. SYNCHRONIZATION PRIMITIVES BASED ON SHARED VARIABLES｜3. 基于共享变量的同步原语

<div class="bilingual-unit"><div lang="en"><p>When shared variables are used for interprocess communication, two types of synchronization are useful: mutual exclusion and condition synchronization. Mutual exclusion ensures that a sequence of statements is treated as an indivisible operation. Consider, for example, a complex data structure manipulated by means of operations implemented as sequences of statements. If processes concurrently perform operations on the same shared data object, then unintended results might occur. (This was illustrated earlier where the statement x := x + 1 had to be executed indivisibly for a meaningful computation to result.) A sequence of statements that must appear to be executed as an indivisible operation is called a critical section. The term “mutual exclusion” refers to mutually exclusive execution of critical sections. Notice that the effects of execution interleavings are visible only if two computations access shared varibles. If such is the case, one computation can see intermediate results produced by incomplete execution of the other. If two routines have no variables in common, then their execution need not be mutually exclusive.</p></div><div lang="zh-CN"><p>使用共享变量进行进程间通信时，有两类同步很有用：互斥和条件同步。互斥保证把一列语句视为一个不可分割的操作。例如，考虑一个复杂的数据结构，对它的各种操作都用语句序列实现。若若干进程并发地对同一个共享数据对象执行操作，就可能出现意外的结果。（前面已经举过例子，为使计算结果有意义，必须不可分割地执行语句 x := x + 1。）在外界看来必须作为一个不可分割的操作来执行的语句序列，称为临界段（critical section）。所谓“互斥”，指的是临界段的互斥执行。注意，只有两个计算都访问共享变量时，交错执行的影响才可见。此时，一个计算可以看到另一个计算在执行尚未完成时产生的中间结果。如果两个例程没有公共变量，它们的执行就无须互斥。</p></div></div>

<div class="bilingual-unit"><div lang="en"><p>Another situation in which it is necessary to coordinate execution of concurrent processes occurs when a shared data object is in a state inappropriate for executing a particular operation. Any process attempting such an operation should be delayed until the state of the data object (i.e., the values of the variables that comprise the object) changes as a result of other processes executing operations. We shall call this type of synchronization condition synchronization.<sup id="fnref-en-9"><a href="#fn-9">9</a></sup> Examples of condition synchronization appear in the simple batch operating system discussed above. A process attempting to execute a “deposit” operation on a buffer (the buffer being a shared data object) should be delayed if the buffer has no space. Similarly, a process attempting to “fetch” from a buffer should be delayed if there is nothing in the buffer to remove.</p></div><div lang="zh-CN"><p>并发进程的执行还需要在另一种情况下加以协调：共享数据对象处于不适合执行某项操作的状态。任何试图执行该操作的进程都应被推迟，直到其他进程执行某些操作，改变了数据对象的状态（即构成对象的变量的值）。我们把这种同步称为条件同步。<sup id="fnref-zh-9"><a href="#fn-9">9</a></sup> 前面讨论的简单批处理操作系统中就有这样的例子。缓冲区是共享数据对象；若缓冲区没有空间，试图执行“存入”操作的进程就应等待。同样，若缓冲区中没有任何东西可取，试图从中“取出”数据的进程就应等待。</p></div></div>

<div class="bilingual-unit"><div lang="en"><p>Below, we survey various mechanisms for implementing these two types of synchronization.</p></div><div lang="zh-CN"><p>下面综述实现这两类同步的各种机制。</p></div></div>

<a id="paper-s79"></a>

### 3.1 Busy-Waiting｜3.1 忙等

<div class="bilingual-unit"><div lang="en"><p>One way to implement synchronization is to have processes set and test shared variables. This approach works reasonably well for implementing condition synchronization, but not for implementing mutual exclusion, as will be seen. To signal a condition, a process sets the value of a shared variable; to wait for that condition, a process repeatedly tests the variable until it is found to have a desired value. Because a process waiting for a condition must repeatedly test the shared variable, this technique to delay a process is called busy-waiting and the process is said to be spinning. Variables that are used in this way are sometimes called spin locks.</p></div><div lang="zh-CN"><p>一种实现同步的方法是让各进程设置和测试共享变量。后面将会看到，这种方法用于实现条件同步相当有效，用于实现互斥却不尽如人意。为了发出条件成立的信号，进程设置一个共享变量的值；为了等待这一条件，进程反复测试这个变量，直到发现它具有所要求的值。由于等待条件的进程必须反复测试共享变量，这种推迟进程的技术称为忙等，而这个进程则称为正在自旋。如此使用的变量有时叫作自旋锁。</p></div></div>

<div class="bilingual-unit"><div lang="en"><p>To implement mutual exclusion using busy-waiting, statements that signal and wait for conditions are combined into carefully constructed protocols. Below, we present Peterson’s solution to the two-process mutual exclusion problem [Peterson, 1981]. (This solution is simpler than the solution proposed by Dekker [Shaw, 1974].) The solution involves an entry protocol, which a process executes before entering its critical section, and an exit protocol, which a process executes after finishing its critical section:</p></div><div lang="zh-CN"><p>为了用忙等实现互斥，人们把发出信号和等待条件的语句组合成精心设计的协议。下面给出 Peterson 对双进程互斥问题的解法［Peterson，1981］。（此解法比 Dekker 提出的解法［Shaw，1974］简单。）这一解法涉及进入协议和退出协议。进程在进入临界段之前执行进入协议，在完成临界段之后执行退出协议：</p></div></div>

```text
process P1;
  loop
    Entry Protocol;
    Critical Section;
    Exit Protocol;
    Noncritical Section
  end
end
process P2;
  loop
    Entry Protocol;
    Critical Section;
    Exit Protocol;
    Noncritical Section
  end
end
```

<div class="bilingual-unit"><div lang="en"><p>Three shared variables are used as follows to realize the desired synchronization. Boolean variable enteri (i = 1 or 2) is true when process Pi is executing its entry protocol or its critical section. Variable turn records the name of the next process to be granted entry into its own critical section; turn is used when both processes execute their respective entry protocols at about the same time. The solution is</p></div><div lang="zh-CN"><p>为了实现所需的同步，按如下方式使用三个共享变量。进程 Pi 执行进入协议或临界段时，布尔变量 enteri（i 为 1 或 2）为真。变量 turn 记录下一个获准进入自己临界段的进程的名字；当两个进程差不多同时执行各自的进入协议时，就要用到 turn。解法如下：</p></div></div>

```text
program Mutex_Example;
  var enter1, enter2 : Boolean initial (false,false);
      turn : integer initial ("P1");     { or "P2" }

  process P1;
    loop
      Entry_Protocol:
        enter1 := true;     { announce intent to enter }
        turn := "P2";       { set priority to other process }
        while enter2 and turn = "P2"
          do skip; { wait if other process is in and it is his turn }
      Critical Section;
      Exit_Protocol:
        enter1 := false;    { renounce intent to enter }
      Noncritical Section
    end
  end;

  process P2;
    loop
      Entry_Protocol:
        enter2 := true;     { announce intent to enter }
        turn := "P1";       { set priority to other process }
        while enter1 and turn = "P1"
          do skip; { wait if other process is in and it is his turn }
      Critical Section;
      Exit_Protocol:
        enter1 := false;    { renounce intent to enter }
      Noncritical Section
    end
  end
end.
```

<div class="bilingual-unit"><div lang="en"><p>In addition to implementing mutual exclusion, this solution has two other desirable properties. First, it is deadlock free. Deadlock is a state of affairs in which two or more processes are waiting for events that will never occur. Above, deadlock could occur if each process could spin forever in its entry protocol; using turn precludes deadlock. The second desirable property is fairness:<sup id="fnref-en-10"><a href="#fn-10">10</a></sup> if a process is trying to enter its critical section, it will eventually be able to do so, provided that the other process exits its critical section. Fairness is a desirable property for a synchronization mechanism because its presence ensures that the finite progress assumption is not invalidated by delays due to synchronization. In general, a synchronization mechanism is fair if no process is delayed forever, waiting for a condition that occurs infinitely often; it is bounded fair if there exists an upper bound on how long a process will be delayed waiting for a condition that occurs infinitely often. The above protocol is bounded fair, since a process waiting to enter its critical section is delayed for at most one execution of the other process’ critical section; the variable turn ensures this. Peterson [1981] gives operational proofs of mutual exclusion, deadlock freedom, and fairness; Dijkstra [1981a] gives axiomatic ones.</p></div><div lang="zh-CN"><p>这个解法除了实现互斥，还有另外两个可取的性质。第一，它没有死锁。死锁指两个或多个进程等待永远不会发生的事件。在上例中，如果每个进程都有可能永远在进入协议中自旋，就可能发生死锁；使用 turn 排除了这种可能。第二个可取的性质是公平性：<sup id="fnref-zh-10"><a href="#fn-10">10</a></sup> 如果一个进程试图进入它的临界段，只要另一个进程退出自己的临界段，它最终就能进入。公平性是同步机制的一个可取性质，因为它保证同步引起的延迟不会破坏有限进展假设。一般来说，如果没有进程会因等待一个无限多次成立的条件而被无限期地推迟，就说同步机制是公平的。如果进程等待一个无限多次成立的条件所受的延迟存在上界，就说它是有界公平的。上述协议是有界公平的，因为等待进入临界段的进程至多要等另一个进程执行一次临界段。这一点由变量 turn 保证。Peterson［1981］给出了互斥、无死锁以及公平性的操作性证明；Dijkstra［1981a］给出了公理化证明。</p></div></div>

<div class="bilingual-unit"><div lang="en"><p>Synchronization protocols that use only busy-waiting are difficult to design, understand, and prove correct. First, although instructions that make two memory references part of a single indivisible operation (e.g., the TS (test-and-set) instruction on the IBM 360/370 processors) help, such instructions do not significantly simplify the task of designing synchronization protocols. Second, busy-waiting wastes processor cycles. A processor executing a spinning process could usually be employed more productively by running other processes until the awaited condition occurs. Last, the busy-waiting approach to synchronization burdens the programmer with deciding both what synchronization is required and how to provide it. In reading a program that uses busy-waiting, it may not be clear to the reader which program variables are used for implementing synchronization and which are used for, say, interprocess communication.</p></div><div lang="zh-CN"><p>只使用忙等的同步协议很难设计和理解，也难以证明其正确性。首先，某些指令把两次存储器访问合在一次不可分割的操作中，例如 IBM 360/370 处理器上的 TS（测试并设置）指令。它们虽有帮助，却不能明显简化同步协议的设计任务。其次，忙等浪费处理器周期。执行自旋进程的处理器通常可以得到更有效的利用，即先运行其他进程，直到所等待的条件成立。最后，用忙等实现同步使程序员既要决定需要什么同步，又要决定如何提供这种同步。阅读使用忙等的程序时，读者可能很难看清哪些程序变量用于实现同步，哪些用于其他目的，例如进程间通信。</p></div></div>

<a id="paper-s88"></a>

### 3.2 Semaphores｜3.2 信号量

<div class="bilingual-unit"><div lang="en"><p>Dijkstra was one of the first to appreciate the difficulties of using low-level mechanisms for process synchronization, and this prompted his development of semaphores [Dijkstra, 1968a, 1968b]. A semaphore is a nonnegative integer-valued variable on which two operations are defined: P and V. Given a semaphore s, P(s) delays until s &gt; 0 and then executes s := s − 1; the test and decrement are executed as an indivisible operation. V(s) executes s := s + 1 as an indivisible operation.<sup id="fnref-en-11"><a href="#fn-11">11</a></sup> Most semaphore implementations are assumed to exhibit fairness: no process delayed while executing P(s) will remain delayed forever if V(s) operations are performed infinitely often. The need for fairness arises when a number of processes are simultaneously delayed, all attempting to execute a P operation on the same semaphore. Clearly, the implementation must choose which one will be allowed to proceed when a V is ultimately performed. A simple way to ensure fairness is to awaken processes in the order in which they were delayed.</p></div><div lang="zh-CN"><p>Dijkstra 是最早认识到用低层机制进行进程同步的困难的人之一，这促使他提出了信号量［Dijkstra，1968a，1968b］。信号量是一个取非负整数值的变量，在它上面定义了 P 和 V 两个操作。给定信号量 s，P(s) 等待到 s &gt; 0，然后执行 s := s − 1；测试与递减构成一次不可分割的操作。V(s) 把 s := s + 1 作为一次不可分割的操作执行。<sup id="fnref-zh-11"><a href="#fn-11">11</a></sup> 通常假定信号量的实现具有公平性：如果 V(s) 操作被执行无限多次，那么任何在执行 P(s) 时受阻的进程都不会永远等下去。多个进程同时受阻，都在试图对同一信号量执行 P 操作时，就需要公平性。显然，当终于有一个 V 操作执行时，实现必须选择允许哪一个进程继续。保证公平性的一种简单方法，是按进程开始等待的次序唤醒它们。</p></div></div>

<div class="bilingual-unit"><div lang="en"><p>Semaphores are a very general tool for solving synchronization problems. To implement a solution to the mutual exclusion problem, each critical section is preceded by a P operation and followed by a V operation on the same semaphore. All mutually exclusive critical sections use the same semaphore, which is initialized to one. Because such a semaphore only takes on the values zero and one, it is often called a binary semaphore.</p></div><div lang="zh-CN"><p>信号量是解决同步问题的一种非常通用的工具。为解决互斥问题，在每个临界段之前执行一次 P 操作，之后对同一个信号量执行一次 V 操作。所有互斥的临界段使用同一个信号量，其初值设为 1。因为这样的信号量只取 0 和 1 两个值，所以常称为二元信号量。</p></div></div>

<div class="bilingual-unit"><div lang="en"><p>To implement condition synchronization, shared variables are used to represent the condition, and a semaphore associated with the condition is used to accomplish the synchronization. After a process has made the condition true, it signals that it has done so by executing a V operation; a process delays until a condition is true by executing a P operation. A semaphore that can take any nonnegative value is called a general or counting semaphore. General semaphores are often used for condition synchronization when controlling resource allocation. Such a semaphore has as its initial value the initial number of units of the resource; a P is used to delay a process until a free resource unit is available; V is executed when a unit of the resource is returned. Binary semaphores are sufficient for some types of condition synchronization, notably those in which a resource has only one unit.</p></div><div lang="zh-CN"><p>实现条件同步时，用共享变量表示条件，用一个与条件相关联的信号量完成同步。进程使条件成立后，通过执行 V 操作发出相应信号；进程通过执行 P 操作等到条件成立。可以取任何非负值的信号量称为一般信号量或计数信号量。控制资源分配时，常用一般信号量进行条件同步。这种信号量的初值是资源单元的初始数量。用 P 使进程等待，直到存在空闲的资源单元；归还一个资源单元时执行 V。对于某些类型的条件同步，尤其是资源只有一个单元时，二元信号量就足够了。</p></div></div>

<div class="bilingual-unit"><div lang="en"><p>A few examples will illustrate uses of semaphores. We show a solution to the two-process mutual exclusion problem in terms of semaphores in the following:</p></div><div lang="zh-CN"><p>下面举几个例子说明信号量的用法。以下是用信号量解决双进程互斥问题的一种方法：</p></div></div>

```text
program Mutex_Example;
  var mutex : semaphore initial (1);

  process P1;
    loop
      P(mutex);       { Entry Protocol }
      Critical Section;
      V(mutex);       { Exit Protocol }
      Noncritical Section
    end
  end;

  process P2;
    loop
      P(mutex);       { Entry Protocol }
      Critical Section;
      V(mutex);       { Exit Protocol }
      Noncritical Section
    end
  end
end.
```

<div class="bilingual-unit"><div lang="en"><p>Notice how simple and symmetric the entry and exit protocols are in this solution to the mutual exclusion problem. In particular, this use of P and V ensures both mutual exclusion and absence of deadlock. Also, if the semaphore implementation is fair and both processes always exit their critical sections, each process eventually gets to enter its critical section.</p></div><div lang="zh-CN"><p>请注意，这个互斥问题解法的进入协议和退出协议多么简单、对称。特别是，这样使用 P 和 V 既保证互斥，又保证不会发生死锁。此外，如果信号量的实现公平，且两个进程每次都能退出各自的临界段，那么每个进程最终都能进入自己的临界段。</p></div></div>

<div class="bilingual-unit"><div lang="en"><p>Semaphores can also be used to solve selective mutual exclusion problems. In the latter, shared variables are partitioned into disjoint sets. A semaphore is associated with each set and used in the same way as mutex above to control access to the variables in that set. Critical sections that reference variables in the same set execute with mutual exclusion, but critical sections that reference variables in different sets execute concurrently. However, if two or more processes require simultaneous access to variables in two or more sets, the programmer must take care or deadlock could result. Suppose that two processes, P1 and P2, each require simultaneous access to sets of shared variables A and B. Then, P1 and P2 will deadlock if, for example, P1 acquires access to set A, P2 acquires access to set B, and then both processes try to acquire access to the set that they do not yet have. Deadlock is avoided here (and in general) if processes first try to acquire access to the same set (e.g., A), and then try to acquire access to the other (e.g., B).</p></div><div lang="zh-CN"><p>信号量还可以用来解决选择性互斥问题。这时，共享变量被划分为互不相交的几个集合。每个集合关联一个信号量，按上例中 mutex 的用法来控制对该集合中变量的访问。引用同一集合中变量的临界段互斥执行，而引用不同集合中变量的临界段则并发执行。但若两个或更多进程都需要同时访问两个或多个集合中的变量，程序员就必须小心，否则可能导致死锁。设两个进程 P1 和 P2 都需要同时访问共享变量集合 A 和 B。例如，如果 P1 先获得对 A 的访问权，P2 先获得对 B 的访问权，接着两个进程都试图获得对自己尚不能访问的那个集合的访问权，就会死锁。在这里（通常情况下也是如此），若各进程先试图获得对同一集合（例如 A）的访问权，再试图获得对另一个集合（例如 B）的访问权，便可避免死锁。</p></div></div>

<div class="bilingual-unit"><div lang="en"><p>Figure 3 shows how semaphores can be used for selective mutual exclusion and condition synchronization in an implementation of our simple example operating system. Semaphore in_mutex is used to implement mutually exclusive access to input_buffer and out_mutex is used to implement mutually exclusive access to output_buffer.<sup id="fnref-en-12"><a href="#fn-12">12</a></sup> Because the buffers are disjoint, it is possible for operations on input_buffer and output_buffer to proceed concurrently. Semaphores num_cards, num_lines, free_cards, and free_lines are used for condition synchronization: num_cards (num_lines) is the number of card images (line images) that have been deposited but not yet fetched from input_buffer (output_buffer); free_cards (free_lines) is the number of free slots in input_buffer (output_buffer). Executing P(num_cards) delays a process until there is a card in input_buffer; P(free_cards) delays its invoker until there is space to insert a card in input_buffer. Semaphores num_lines and free_lines play corresponding roles with respect to output_buffer. Note that before accessing a buffer, each process first waits for the condition required for access and then acquires exclusive access to the buffer. If this were not the case, deadlock could result. (The order in which V operations are performed after the buffer is accessed is not critical.)</p></div><div lang="zh-CN"><p>图 3 展示了在这个简单的操作系统示例的一种实现中，如何用信号量实现选择性互斥和条件同步。信号量 in_mutex 用于互斥地访问 input_buffer，out_mutex 用于互斥地访问 output_buffer。<sup id="fnref-zh-12"><a href="#fn-12">12</a></sup> 由于两个缓冲区互不相交，对 input_buffer 和 output_buffer 的操作可以并发进行。信号量 num_cards、num_lines、free_cards 和 free_lines 用于条件同步：num_cards（num_lines）是已经存入 input_buffer（output_buffer）而尚未取出的卡片映像（行映像）数；free_cards（free_lines）是 input_buffer（output_buffer）中空闲槽位的数目。执行 P(num_cards) 使进程等到 input_buffer 中有卡片；P(free_cards) 则使调用者等到 input_buffer 中有空间插入卡片。信号量 num_lines 和 free_lines 对 output_buffer 起相应的作用。注意，每个进程在访问缓冲区之前，先等待访问所需的条件成立，然后取得对缓冲区的独占访问权。若不这样做，就可能导致死锁。（访问缓冲区之后，各 V 操作的执行顺序无关紧要。）</p></div></div>

```text
program OPSYS;
  var in_mutex, out_mutex : semaphore initial (1,1);
      num_cards, num_lines : semaphore initial (0,0);
      free_cards, free_lines : semaphore initial (N,N);
      input_buffer : array [0..N−1] of cardimage;
      output_buffer : array [0..N−1] of lineimage;

  process reader;
    var card : cardimage;
    loop
      read card from cardreader;
      P(free_cards); P(in_mutex);
      deposit card in input_buffer;
      V(in_mutex); V(num_cards)
    end
  end;

  process executer;
    var card : cardimage;
        line : lineimage;
    loop
      P(num_cards); P(in_mutex);
      fetch card from input_buffer;
      V(in_mutex); V(free_cards);
      process card and generate line;
      P(free_lines); P(out_mutex);
      deposit line in output_buffer;
      V(out_mutex); V(num_lines)
    end
  end;

  process printer;
    var line : lineimage;
    loop
      P(num_lines); P(out_mutex);
      fetch line from output_buffer;
      V(out_mutex); V(free_lines);
      print line on lineprinter
    end
  end
end.
```

<div class="bilingual-unit bilingual-caption"><div lang="en"><p>Figure 3. Batch operating system with semaphores.</p></div><div lang="zh-CN"><p>图 3　使用信号量的批处理操作系统。</p></div></div>

<div class="bilingual-unit"><div lang="en"><p>Semaphores can be implemented by using busy-waiting. More commonly, however, they are implemented by system calls to a kernel. A kernel (sometimes called a supervisor or nucleus) implements processes on a processor [Dijkstra, 1968a; Shaw, 1974]. At all times, each process is either ready to execute on the processor or is blocked, waiting to complete a P operation. The kernel maintains a ready list—a queue of descriptors for ready processes—and multiplexes the processor among these processes, running each process for some period of time. Descriptors for processes that are blocked on a semaphore are stored on a queue associated with that semaphore; they are not stored on the ready list, and hence the processes will not be executed. Execution of a P or V operation causes a trap to a kernel routine. For a P operation, if the semaphore is positive, it is decremented; otherwise the descriptor for the executing process is moved to the semaphore’s queue. For a V operation, if the semaphore’s queue is not empty, one descriptor is moved from that queue to the ready list; otherwise the semaphore is incremented.</p></div><div lang="zh-CN"><p>可以用忙等实现信号量。不过，更常见的是通过向内核发出系统调用来实现。内核（有时也叫管理程序或核心）在处理器上实现进程［Dijkstra，1968a；Shaw，1974］。在任何时刻，每个进程要么已就绪，可以在处理器上执行，要么因等待完成一个 P 操作而阻塞。内核维护一个就绪表，即就绪进程的描述符队列，并在这些进程间分时复用处理器，使每个进程运行一段时间。阻塞在某个信号量上的进程的描述符存放在与该信号量关联的队列中。它们不在就绪表中，所以这些进程不会执行。执行 P 或 V 操作会陷入内核例程。对于 P 操作，如果信号量为正，就将它减 1；否则将执行进程的描述符移入该信号量的队列。对于 V 操作，如果信号量的队列非空，就从中取出一个描述符移到就绪表；否则将信号量加 1。</p></div></div>

<div class="bilingual-unit"><div lang="en"><p>This approach to implementing synchronization mechanisms is quite general and is applicable to the other mechanisms that we shall discuss. Since the kernel is responsible for allocating processor cycles to processes, it can implement a synchronization mechanism without using busy-waiting. It does this by not running processes that are blocked. Of course, the names and details of the kernel calls will differ for each synchronization mechanism, but the net effects of these calls will be similar: to move processes on and off a ready list.</p></div><div lang="zh-CN"><p>这种实现同步机制的方法相当通用，也适用于我们将要讨论的其他机制。由于内核负责给进程分配处理器周期，它可以通过不运行被阻塞的进程来实现同步机制，从而免用忙等。当然，各种同步机制所用内核调用的名字和细节会有差异，但这些调用的最终效果相似，即把进程移入或移出就绪表。</p></div></div>

<div class="bilingual-unit"><div lang="en"><p>Things are somewhat more complex when writing a kernel for a multiprocessor or distributed system. In a multiprocessor, either a single processor is responsible for maintaining the ready list and assigning processes to the other processors, or the ready list is shared [Jones and Schwarz, 1980]. If the ready list is shared, it is subject to concurrent access, which requires that mutual exclusion be ensured. Usually, busy-waiting is used to ensure this mutual exclusion because operations on the ready list are fast and a processor cannot execute any process until it is able to access the ready list. In a distributed system, although one processor could maintain the ready list, it is more common for each processor to have its own kernel and hence its own ready list. Each kernel manages those processes residing at one processor; if a process migrates from one processor to another, it comes under the control of the other’s kernel.</p></div><div lang="zh-CN"><p>为多处理机或分布式系统编写内核时，情况稍复杂一些。在多处理机中，要么由单个处理器负责维护就绪表并把进程分派给其他处理器，要么共享就绪表［Jones 和 Schwarz，1980］。若就绪表共享，就可能被并发访问，需要保证互斥。通常用忙等保证这种互斥，因为对就绪表的操作很快，而且处理器在能够访问就绪表之前无法执行任何进程。在分布式系统中，虽然也可以由一个处理器维护就绪表，但更常见的是每个处理器都有自己的内核，因而也有自己的就绪表。每个内核管理驻留在一个处理器上的进程；进程若从一个处理器迁移到另一个，就转由后者的内核控制。</p></div></div>

<a id="paper-s104"></a>

### 3.3 Conditional Critical Regions｜3.3 条件临界区

<div class="bilingual-unit"><div lang="en"><p>Although semaphores can be used to program almost any kind of synchronization, P and V are rather unstructured primitives, and so it is easy to err when using them. Execution of each critical section must begin with a P and end with a V (on the same semaphore). Omitting a P or V, or accidentally coding a P on one semaphore and a V on another can have disastrous effects, since mutually exclusive execution would no longer be ensured. Also, when using semaphores, a programmer can forget to include in critical sections all statements that reference shared objects. This, too, could destroy the mutual exclusion required within critical sections. A second difficulty with using semaphores is that both condition synchronization and mutual exclusion are programmed using the same pair of primitives. This makes it difficult to identify the purpose of a given P or V operation without looking at the other operations on the corresponding semaphore. Since mutual exclusion and condition synchronization are distinct concepts, they should have distinct notations.</p></div><div lang="zh-CN"><p>虽然用信号量几乎能编程实现任何同步，但 P 和 V 是结构性相当差的原语，使用时很容易出错。每个临界段的执行都必须以 P 开始，以 V 结束（针对同一个信号量）。漏掉一个 P 或 V，或者意外地让 P 和 V 分别作用于不同的信号量，都可能导致灾难性的后果，因为此时互斥执行已得不到保证。此外，使用信号量时，程序员可能忘记把所有引用共享对象的语句都放进临界段。这同样可能破坏临界段内所需的互斥。使用信号量的第二个困难是，条件同步和互斥都用同一对原语来编写。不看对相应信号量执行的其他操作，就很难判断某次 P 或 V 操作的目的。互斥和条件同步是两个不同的概念，应当有不同的记法。</p></div></div>

<div class="bilingual-unit"><div lang="en"><p>The conditional critical region proposal [Hoare, 1972; Brinch Hansen 1972, 1973b] overcomes these difficulties by providing a structured notation for specifying synchronization. Shared variables are explicitly placed into groups, called resources. Each shared variable may be in at most one resource and may be accessed only in conditional critical region (CCR) statements that name the resource. Mutual exclusion is provided by guaranteeing that execution of different CCR statements, each naming the same resource, is not overlapped. Condition synchronization is provided by explicit Boolean conditions in CCR statements.</p></div><div lang="zh-CN"><p>条件临界区方案［Hoare，1972；Brinch Hansen，1972，1973b］提供了一种规定同步的结构化记法，从而克服了这些困难。共享变量显式地分成若干组，称为资源。每个共享变量至多属于一个资源，只能在指明这一资源的条件临界区（CCR）语句中访问。不同的 CCR 语句若指明同一资源，便保证其执行不重叠，由此实现互斥。CCR 语句中显式给出的布尔条件则提供条件同步。</p></div></div>

<div class="bilingual-unit"><div lang="en"><p>A resource r containing variables v1, v2, …, vN is declared as<sup id="fnref-en-13"><a href="#fn-13">13</a></sup></p></div><div lang="zh-CN"><p>包含变量 v1、v2、…、vN 的资源 r 声明为<sup id="fnref-zh-13"><a href="#fn-13">13</a></sup></p></div></div>

```text
resource r: v1, v2, …, vN
```

<div class="bilingual-unit"><div lang="en"><p>The variables in r may only be accessed within CCR statements that name r. Such statements have the form</p></div><div lang="zh-CN"><p>只有指明 r 的 CCR 语句才可以访问 r 中的变量。这类语句具有以下形式：</p></div></div>

```text
region r when B do S
```

<div class="bilingual-unit"><div lang="en"><p>where B is a Boolean expression and S is a statement list. (Variables local to the executing process may also appear in the CCR statement.) A CCR statement delays the executing process until B is true; S is then executed. The evaluation of B and execution of S are uninterruptible by other CCR statements that name the same resource. Thus B is guaranteed to be true when execution of S begins. The delay mechanism is usually assumed to be fair: a process awaiting a condition B that is repeatedly true will eventually be allowed to continue.</p></div><div lang="zh-CN"><p>其中 B 是布尔表达式，S 是语句表。（执行进程的局部变量也可以出现在 CCR 语句中。）CCR 语句使执行进程等到 B 为真，然后才执行 S。对 B 的求值和 S 的执行不会被指明同一资源的其他 CCR 语句打断。因此，S 开始执行时 B 必定为真。通常假设等待机制是公平的：若一个进程等待的条件 B 反复为真，该进程最终将获准继续执行。</p></div></div>

<div class="bilingual-unit"><div lang="en"><p>One use of conditional critical regions is shown in Figure 4, which contains another implementation of our batch operating system example. Note how condition synchronization has been separated from mutual exclusion. The Boolean expressions in those CCR statements that access the buffers explicitly specify the conditions required for access; thus mutual exclusion of different CCR statements that access the same buffer is implicit.</p></div><div lang="zh-CN"><p>图 4 以批处理操作系统示例的另一种实现，说明了条件临界区的一种用法。请注意条件同步是如何与互斥分开的。访问缓冲区的 CCR 语句中的布尔表达式显式地规定了访问所需的条件；而访问同一缓冲区的不同 CCR 语句之间的互斥则是隐含的。</p></div></div>

```text
program OPSYS;
  type buffer(T) = record
                     slots : array [0..N−1] of T;
                     head, tail : 0..N−1 initial (0, 0);
                     size : 0..N initial (0)
                     end;
  var inp_buff : buffer(cardimage);
      out_buff : buffer(lineimage);

  resource ib : inp_buff;  ob : out_buff;

  process reader;
    var card : cardimage;
    loop
      read card from cardreader;
      region ib when inp_buff.size < N do
        inp_buff.slots[inp_buff.tail] := card;
        inp_buff.size := inp_buff.size + 1;
        inp_buff.tail := (inp_buff.tail + 1) mod N
        end
      end
    end;

  process executer;
    var card : cardimage;
        line : lineimage;
    loop
      region ib when inp_buff.size > 0 do
        card := inp_buff.slots[inp_buff.head]
        inp_buff.size := inp_buff.size − 1;
        inp_buff.head := (inp_buff.head + 1) mod N
        end;
      process card and generate line;
      region ob when out_buff.size < N do
        out_buff.slots[out_buff.tail] := line;
        out_buff.size := out_buff.size + 1;
        out_buff.tail := (out_buff.tail + 1) mod N
        end
      end
    end;

  process printer;
    var line : lineimage;
    loop
      region ob when out_buff.size > 0 do
        line := out_buff.slots[out_buff.head];
        out_buff.size := out_buff.size − 1;
        out_buff.head := (out_buff.head + 1) mod N
        end;
      print line on lineprinter
      end
    end
  end.
```

<div class="bilingual-unit bilingual-caption"><div lang="en"><p>Figure 4. Batch operating system with CCR statements.</p></div><div lang="zh-CN"><p>图 4　使用 CCR 语句的批处理操作系统。</p></div></div>

<div class="bilingual-unit"><div lang="en"><p>Programs written in terms of conditional critical regions can be understood quite simply by using the axiomatic approach. Each CCR statement implements an operation on the resource that it names. Associated with each resource r is an invariant relation Iᵣ: a predicate that is true of the resource’s state after the resource is initialized and after execution of any operation on the resource. For example, in OPSYS of Figure 4, the operations insert and remove items from bounded buffers and the buffers inp_buff and out_buff both satisfy the invariant</p></div><div lang="zh-CN"><p>用公理化方法很容易理解以条件临界区编写的程序。每条 CCR 语句在其指明的资源上实现一个操作。每个资源 r 都与一个不变关系 Iᵣ 相关联。这是一个谓词，对资源初始化以后的状态以及执行完资源上的任何一个操作之后的状态都为真。例如，在图 4 的 OPSYS 中，操作向有界缓冲区插入数据项并从中取出数据项。缓冲区 inp_buff 和 out_buff 都满足以下不变式：</p></div></div>

```text
IB:
0 ≤ head, tail ≤ N − 1 and
0 ≤ size ≤ N and
tail = (head + size) mod N and
```

<div class="bilingual-unit"><div lang="en"><p>slots[head] through slots[(tail − 1) mod N] in the circular buffer contain the most recently inserted items in chronological order</p></div><div lang="zh-CN"><p>在循环缓冲区中，从 slots[head] 到 slots[(tail − 1) mod N] 的槽位按时间先后顺序存放最近插入的各项。</p></div></div>

<div class="bilingual-unit"><div lang="en"><p>The Boolean expression B in each CCR statement is chosen so that execution of the statement list, when started in any state that satisfies Iᵣ and B, will terminate in a state that satisfies Iᵣ. Therefore the invariant is true as long as no process is in the midst of executing an operation (i.e., executing in a conditional critical region associated with the resource). Recall that execution of conditional critical regions associated with a given shared data object does not overlap. Hence the proofs of processes are interference free as long as (1) variables local to a process appear only in the proof of that process and (2) variables of a resource appear only in assertions within conditional critical regions for that resource. Thus, once appropriate resource invariants have been defined, a concurrent program can be understood in terms of its component sequential processes.</p></div><div lang="zh-CN"><p>选择每条 CCR 语句中的布尔表达式 B 时，要使语句表的执行从满足 Iᵣ 和 B 的任何状态开始，都会在满足 Iᵣ 的某个状态下终止。因此，只要没有进程正在执行某项操作（即在与该资源关联的条件临界区内执行），不变式就为真。回想一下，与给定共享数据对象相关联的条件临界区的执行彼此不重叠。因此，只要（1）进程的局部变量只出现于该进程的证明中，（2）资源的变量只出现于该资源的条件临界区内部的断言中，各进程的证明就互不干扰。这样，一旦定义了合适的资源不变式，就可以通过各个组成它的顺序进程来理解并发程序。</p></div></div>

<div class="bilingual-unit"><div lang="en"><p>Although conditional critical regions have many virtues, they can be expensive to implement. Because conditions in CCR statements can contain references to local variables, each process must evaluate its own conditions.<sup id="fnref-en-14"><a href="#fn-14">14</a></sup> On a multiprogrammed processor, this evaluation results in numerous context switches (frequent saving and restoring of process states), many of which may be unproductive because the activated process may still find the condition false. If each process is executed on its own processor and memory is shared, however, CCR statements can be implemented quite cheaply by using busy-waiting.</p></div><div lang="zh-CN"><p>条件临界区虽有许多优点，实现起来却可能代价高昂。由于 CCR 语句中的条件可以引用局部变量，每个进程必须自行对其条件求值。<sup id="fnref-zh-14"><a href="#fn-14">14</a></sup> 在采用多道程序设计的处理器上，这种求值会引起大量上下文切换（频繁保存和恢复进程状态），其中的许多切换可能徒劳无功，因为被激活的进程可能发现条件仍为假。然而，若每个进程都在自己的处理器上执行，并且存储器共享，那么用忙等实现 CCR 语句的代价可以很低。</p></div></div>

<div class="bilingual-unit"><div lang="en"><p>CCR statements provide the synchronization mechanism in the Edison language [Brinch Hansen, 1981], which is designed specifically for multiprocessor systems. Variants have also been used in Distributed Processes [Brinch Hansen, 1978] and Argus [Liskov and Scheifler, 1982].</p></div><div lang="zh-CN"><p>专为多处理机系统设计的 Edison 语言［Brinch Hansen，1981］以 CCR 语句作为同步机制。Distributed Processes［Brinch Hansen，1978］和 Argus［Liskov 和 Scheifler，1982］也使用了其变体。</p></div></div>

<a id="paper-s123"></a>

### 3.4 Monitors｜3.4 管程

<div class="bilingual-unit"><div lang="en"><p>Conditional critical regions are costly to implement on single processors. Also, CCR statements performing operations on resource variables are dispersed throughout the processes. This means that one has to study an entire concurrent program to see all the ways in which a resource is used. Monitors alleviate both these deficiencies. A monitor is formed by encapsulating both a resource definition and operations that manipulate it [Dijkstra, 1968b; Brinch Hansen, 1973a; Hoare, 1974]. This allows a resource subject to concurrent access to be viewed as a module [Parnas, 1972]. Consequently, a programmer can ignore the implementation details of the resource when using it, and can ignore how it is used when programming the monitor that implements it.</p></div><div lang="zh-CN"><p>在单处理器上实现条件临界区代价高昂。此外，对资源变量执行操作的 CCR 语句分散在各个进程中。这意味着要弄清一个资源的全部用法，就得研究整个并发程序。管程缓解了这两个问题。把资源的定义和操纵资源的操作封装在一起，就形成了管程［Dijkstra，1968b；Brinch Hansen，1973a；Hoare，1974］。这样，受到并发访问的资源就可以看作一个模块［Parnas，1972］。因此，程序员在使用资源时可以不必理会它的实现细节，而在编写实现该资源的管程时，又可以不必理会它的使用方法。</p></div></div>

#### 3.4.1 Definition｜3.4.1 定义

<div class="bilingual-unit"><div lang="en"><p>A monitor consists of a collection of permanent variables, used to store the resource’s state, and some procedures, which implement operations on the resource. A monitor also has permanent-variable initialization code, which is executed once before any procedure body is executed. The values of the permanent variables are retained between activations of monitor procedures and may be accessed only from within the monitor. Monitor procedures can have parameters and local variables, each of which takes on new values for each procedure activation. The structure of a monitor with name mname and procedures op1, …, opN is shown in Figure 5.</p></div><div lang="zh-CN"><p>管程由存储资源状态的一组常驻变量和实现资源操作的一些过程组成。管程还含有常驻变量的初始化代码，在任何过程体执行之前执行一次。常驻变量的值在管程过程的不同激活之间得以保留，并且只能从管程内部访问。管程过程可以有参数和局部变量，每次激活过程时，这些参数和局部变量都取新值。图 5 给出名为 mname、具有过程 op1、…、opN 的管程的结构。</p></div></div>

```text
mname : monitor;
  var declarations of permanent variables;

  procedure op1(parameters);
    var declarations of variables local to op1;
    begin
      code to implement op1
    end;
  …
  procedure opN(parameters);
    var declarations of variables local to opN;
    begin
      code to implement opN
    end;

  begin
    code to initialize permanent variables
  end
```

<div class="bilingual-unit bilingual-caption"><div lang="en"><p>Figure 5. Monitor structure.</p></div><div lang="zh-CN"><p>图 5　管程的结构。</p></div></div>

<div class="bilingual-unit"><div lang="en"><p>Procedure opJ within monitor mname is invoked by executing</p></div><div lang="zh-CN"><p>执行以下语句即可调用管程 mname 中的过程 opJ：</p></div></div>

```text
call mname.opJ(arguments).
```

<div class="bilingual-unit"><div lang="en"><p>The invocation has the usual semantics associated with a procedure call. In addition, execution of the procedures in a given monitor is guaranteed to be mutually exclusive. This ensures that the permanent variables are never accessed concurrently.</p></div><div lang="zh-CN"><p>这种调用具有过程调用通常的语义。此外，还保证给定管程中的各过程互斥执行，从而确保常驻变量永远不会被并发访问。</p></div></div>

<div class="bilingual-unit"><div lang="en"><p>A variety of constructs have been proposed for realizing condition synchronization in monitors. We first describe the proposal made by Hoare [1974] and then consider other proposals. A condition variable is used to delay processes executing in a monitor; it may be declared only within a monitor. Two operations are defined on condition variables: signal and wait. If cond is a condition variable, then execution of</p></div><div lang="zh-CN"><p>为在管程中实现条件同步，人们提出了多种构造。我们先介绍 Hoare［1974］的方案，再考察其他方案。条件变量用来推迟正在管程中执行的进程，只能在管程内部声明。在条件变量上定义了两种操作：signal 和 wait。若 cond 是条件变量，则执行</p></div></div>

```text
cond.wait
```

<div class="bilingual-unit"><div lang="en"><p>causes the invoker to be blocked on cond and to relinquish its mutually exclusive control of the monitor. Execution of</p></div><div lang="zh-CN"><p>会使调用者阻塞在 cond 上，并放弃它对管程的互斥控制。执行</p></div></div>

```text
cond.signal
```

<div class="bilingual-unit"><div lang="en"><p>works as follows: if no process is blocked on cond, the invoker continues; otherwise, the invoker is temporarily suspended and one process blocked on cond is reactivated. A process suspended due to a signal operation continues when there is no other process executing in the monitor. Moreover, signalers are given priority over processes trying to commence execution of a monitor procedure. Condition variables are assumed to be fair in the sense that a process will not forever remain suspended on a condition variable that is signaled infinitely often. Note that the introduction of condition variables allows more than one process to be in the same monitor, although all but one will be delayed at wait or signal operations.</p></div><div lang="zh-CN"><p>的效果如下：若没有进程阻塞在 cond 上，调用者就继续执行；否则，调用者暂时挂起，并重新激活一个阻塞在 cond 上的进程。当管程中没有其他进程执行时，因 signal 操作而挂起的进程继续执行。此外，发送信号的进程优先于试图开始执行管程过程的进程。我们假设条件变量是公平的，意思是：在一个收到无限多次信号的条件变量上，任何进程都不会永远挂起。注意，引入条件变量后，允许多个进程处在同一个管程中，不过除一个进程外，其余进程都将在 wait 或 signal 操作处等待。</p></div></div>

<div class="bilingual-unit"><div lang="en"><p>An example of a monitor that defines a bounded buffer type is given in Figure 6. Our batch operating system can be programmed using two instances of the bounded buffer in Figure 6; these are shared by three processes, as shown in Figure 7.</p></div><div lang="zh-CN"><p>图 6 给出了一个定义有界缓冲区类型的管程。可以用图 6 中有界缓冲区的两个实例来编写批处理操作系统。如图 7 所示，三个进程共享这两个实例。</p></div></div>

```text
type buffer(T) = monitor;
  var { the variables satisfy invariant IB — see Sec. 4.3 }
    slots : array [0..N−1] of T;
    head, tail : 0..N−1;
    size : 0..N;
    notfull, notempty : condition;

  procedure deposit(p : T);
    begin
      if size = N then notfull.wait;
      slots[tail] := p;
      size := size + 1;
      tail := (tail + 1) mod N;
      notempty.signal
    end;

  procedure fetch(var it : T);
    begin
      if size = 0 then notempty.wait;
      it := slots[head];
      size := size − 1;
      head := (head + 1) mod N;
      notfull.signal
    end;

  begin
    size := 0;  head := 0;  tail := 0
  end
```

<div class="bilingual-unit bilingual-caption"><div lang="en"><p>Figure 6. Bounded buffer monitor.</p></div><div lang="zh-CN"><p>图 6　有界缓冲区管程。</p></div></div>

```text
program OPSYS;
  type buffer(T) = …;  { see Figure 5 }
  var inp_buff : buffer(cardimage);
      out_buff : buffer(lineimage);

  process reader;
    var card : cardimage;
    loop
      read card from cardreader;
      call inp_buff.deposit(card)
      end
    end;

  process executer;
    var card : cardimage;
        line : lineimage;
    loop
      call inp_buff.fetch(card);
      process card and generate line;
      call out_buff.deposit(line)
      end
    end;

  process printer;
    var line : lineimage;
    loop
      call out_buff.fetch(line);
      print line on lineprinter
      end
    end
  end.
```

<div class="bilingual-unit bilingual-caption"><div lang="en"><p>Figure 7. Batch operating system with monitors.</p></div><div lang="zh-CN"><p>图 7　使用管程的批处理操作系统。</p></div></div>

<div class="bilingual-unit"><div lang="en"><p>At times, a programmer requires more control over the order in which delayed processes are awakened. To implement such medium-term scheduling,<sup id="fnref-en-15"><a href="#fn-15">15</a></sup> the priority wait statement can be used. This statement</p></div><div lang="zh-CN"><p>有时，程序员需要更精细地控制唤醒等待进程的顺序。要实现这种中程调度，<sup id="fnref-zh-15"><a href="#fn-15">15</a></sup> 可以使用带优先级的 wait 语句。该语句</p></div></div>

```text
cond.wait(p)
```

<div class="bilingual-unit"><div lang="en"><p>has the same semantics as cond.wait, except that in the former processes blocked on condition variable cond are awakened in ascending order of p. (Consequently, condition variables used in this way are not necessarily fair.)</p></div><div lang="zh-CN"><p>具有与 cond.wait 相同的语义，区别在于，使用前者时，阻塞在条件变量 cond 上的进程按 p 递增的顺序被唤醒。（因此，这种用法下的条件变量未必公平。）</p></div></div>

<div class="bilingual-unit"><div lang="en"><p>A common problem involving medium-term scheduling is “shortest-job-next” resource allocation. A resource is to be allocated to at most one user at a time; if more than one user is waiting for the resource when it is released, it is allocated to the user who will use it for the shortest amount of time. A monitor to implement such an allocator is shown below. The monitor has two procedures: (1) request (time: integer), which is called by users to request access to the resource for time units; and (2) release, which is called by users to relinquish access to the resource:</p></div><div lang="zh-CN"><p>涉及中程调度的一个常见问题是“最短作业优先”的资源分配。一个资源在任一时刻至多分配给一名用户。如果资源释放时有多名用户正在等候，就把它分给使用时间最短的用户。实现这种分配器的管程如下所示。它有两个过程：（1）request(time: integer)，由用户调用，以请求在 time 个时间单位内使用资源；（2）release，由用户调用，以放弃资源的访问权。</p></div></div>

```text
shortest_next_allocator : monitor;
  var free : Boolean;
      turn : condition;
  procedure request(time : integer);
    begin
      if not free then turn.wait(time);
      free := false
    end;
  procedure release;
    begin
      free := true;
      turn.signal
    end;
  begin
    free := true
  end
```

#### 3.4.2 Other Approaches to Condition Synchronization｜3.4.2 实现条件同步的其他方法

##### 3.4.2.1 Queues and Delay/Continue｜3.4.2.1 队列与 delay/continue

<div class="bilingual-unit"><div lang="en"><p>In Concurrent PASCAL [Brinch Hansen, 1975], a slightly simpler mechanism is provided for implementing condition synchronization and medium-term scheduling. Variables of type queue can be defined and manipulated with the operations delay (analogous to wait) and continue (analogous to signal). In contrast to condition variables, at most one process can be suspended on a given queue at any time. This allows medium-term scheduling to be implemented by (1) defining an array of queues and (2) performing a continue operation on that queue on which the next-process-to-be-awakened has been delayed.</p></div><div lang="zh-CN"><p>Concurrent PASCAL［Brinch Hansen，1975］提供了一种稍简单的机制来实现条件同步和中程调度。可以定义 queue 类型的变量，并用 delay（类似 wait）和 continue（类似 signal）操作来操纵它们。与条件变量不同，任一时刻，在一个给定的 queue 上至多只能挂起一个进程。于是可以用以下方法实现中程调度：（1）定义一个队列数组；（2）对下一个应被唤醒的进程所在的那个队列执行 continue 操作。</p></div></div>

<div class="bilingual-unit"><div lang="en"><p>The semantics of continue are also slightly different from signal. Executing continue causes the invoker to return from its monitor call, whereas signal does not. As before, a process blocked on the selected queue resumes execution of the monitor procedure within which it was delayed.</p></div><div lang="zh-CN"><p>continue 的语义也与 signal 略有不同。执行 continue 会使调用者从它的管程调用中返回，而 signal 不会。与前面一样，阻塞在所选队列上的进程将在先前使它等待的管程过程中恢复执行。</p></div></div>

<div class="bilingual-unit"><div lang="en"><p>It is both cheaper and easier to implement continue than signal because signal requires code to ensure that processes suspended by signal operations reacquire control of the monitor before other, newer processes attempting to begin execution in that monitor. With both signal and continue, the objective is to ensure that a condition is not invalidated between the time it is signaled and the time that the awakened process actually resumes execution. Although continue has speed and cost advantages, it is less powerful than signal. A monitor written using condition variables cannot always be translated directly into one that uses queues without also adding monitor procedures [Howard, 1976b]. Clearly, these additional procedures complicate the interface provided by the monitor. Fortunately, most synchronization problems that arise in practice can be coded using either discipline.</p></div><div lang="zh-CN"><p>实现 continue 比实现 signal 代价更低，也更容易。因为 signal 需要用代码保证，被 signal 操作挂起的进程比其他后来试图进入该管程执行的进程更早重新取得对管程的控制权。signal 和 continue 的目标都是保证从发出信号到被唤醒进程实际恢复执行这段时间里，条件不会失效。虽然 continue 在速度和成本上有优势，它的能力却不及 signal。用条件变量编写的管程并非总能在不增添管程过程的情况下，直接转换为使用队列的管程［Howard，1976b］。显然，这些额外的过程使管程提供的接口变得复杂。好在实践中遇到的大多数同步问题，用这两种规则中的任何一种都可以编程解决。</p></div></div>

##### 3.4.2.2 Conditional Wait and Automatic Signal｜3.4.2.2 条件等待和自动发信号

<div class="bilingual-unit"><div lang="en"><p>In contrast to semaphores, signals on condition variables are not saved: a process always delays after executing wait, even if a previous signal did not awaken any process.<sup id="fnref-en-16"><a href="#fn-16">16</a></sup> This can make signal and wait difficult to use correctly, because other variables must be used to record that a signal was executed. These variables must also be tested by a process, before executing wait, to guard against waiting if the event corresponding to a signal has already occurred.</p></div><div lang="zh-CN"><p>与信号量不同，发给条件变量的信号不会保存。进程执行 wait 后总要等待，即使先前的某次 signal 没有唤醒任何进程也是如此。<sup id="fnref-zh-16"><a href="#fn-16">16</a></sup> 这可能使 signal 和 wait 很难用对，因为必须用其他变量记录已执行过 signal。进程在执行 wait 之前还必须检查这些变量，以免在与信号相应的事件已经发生时仍去等待。</p></div></div>

<div class="bilingual-unit"><div lang="en"><p>Another difficulty is that, in contrast to conditional critical regions, a Boolean expression is not syntactically associated with signal and wait, or with the condition variable itself. Thus, it is not easy to determine why a process was delayed on a condition variable, unless signal and wait are used in a very disciplined manner. It helps if (1) each wait on a condition variable is contained in an if statement in which the Boolean expression is the negation of the desired condition synchronization, and (2) each signal statement on the same condition variable is contained in an if statement in which the Boolean expression gives the desired condition synchronization. Even so, syntactically identical Boolean expressions may have different values if they contain references to local variables, which they often do. Thus there is no guarantee that an awakened process will actually see the condition for which it was waiting. A final difficulty with wait and signal is that, because signal is preemptive, the state of permanent variables seen by a signaler can change between the time a signal is executed and the time that the signaling process resumes execution.</p></div><div lang="zh-CN"><p>另一个困难在于，与条件临界区不同，语法上没有布尔表达式与 signal、wait 或条件变量本身相联系。因此，除非非常有规则地使用 signal 和 wait，否则不容易弄清进程为什么在某个条件变量上等待。下面两个做法会有所帮助：（1）对某个条件变量的每一次 wait，都放在一条 if 语句中，该语句的布尔表达式是期望的同步条件的否定；（2）对同一条件变量的每一条 signal 语句，都放在一条 if 语句中，后者的布尔表达式给出期望的同步条件。即便如此，语法上相同的布尔表达式若引用了局部变量，也可能有不同的值，而这种引用很常见。因此，无法保证被唤醒的进程真正看到它所等待的条件成立。wait 和 signal 还有最后一个困难：由于 signal 有抢占性，从执行 signal 到发出信号的进程恢复执行之间，信号发送者所看到的常驻变量状态可能改变。</p></div></div>

<div class="bilingual-unit"><div lang="en"><p>To mitigate these difficulties, Hoare [1974] proposed the conditional wait statement</p></div><div lang="zh-CN"><p>为缓解这些困难，Hoare［1974］提出了条件等待语句</p></div></div>

```text
wait (B)
```

<div class="bilingual-unit"><div lang="en"><p>where B is a Boolean expression involving the permanent or local variables of the monitor. Execution of wait(B) delays the invoker until B becomes true; no signal is required to reactivate processes delayed by a conditional wait statement. This synchronization facility is expensive because it is necessary to evaluate B every time any process exits the monitor or becomes blocked at a conditional wait and because a context switch could be required for each evaluation (due to the presence of local variables in the condition). However, the construct is unquestionably a very clean one with which to program.</p></div><div lang="zh-CN"><p>其中 B 是涉及管程的常驻变量或局部变量的布尔表达式。执行 wait(B) 使调用者等待到 B 变真；重新激活因条件等待语句而受阻的进程无须发出信号。这种同步手段的代价很高，因为每当任何进程退出管程或阻塞在条件等待处时，都必须对 B 求值，而且每次求值都可能需要切换上下文（由于条件中存在局部变量）。不过，用这种构造编程无疑十分简洁。</p></div></div>

<div class="bilingual-unit"><div lang="en"><p>An efficient variant of the conditonal wait was proposed by Kessels [1977] for use when only permanent variables appear in B. The buffer monitor, in Figure 6 satisfies this requirement. In Kessels’ proposal, one declares conditions of the form</p></div><div lang="zh-CN"><p>当表达式 B 中只有常驻变量时，可以采用 Kessels［1977］为此提出的一种高效的条件等待变体。图 6 满足上述要求。在 Kessels 的方案中，条件声明的形式为</p></div></div>

```text
cname : condition B
```

<div class="bilingual-unit"><div lang="en"><p>Executing the statement cname.wait causes B, a Boolean expression, to be evaluated. If B is true, the process continues; otherwise the process relinquishes control of the monitor and is delayed on cname. Whenever a process relinquishes control of the monitor, the system evaluates those Boolean expressions associated with all conditions for which there are waiting processes. If one of these Boolean expressions is found to be true, one of the waiting processes is granted control of the monitor. If none is found to be true, a new invocation of one of the monitor’s procedures is permitted.</p></div><div lang="zh-CN"><p>执行语句 cname.wait 会对布尔表达式 B 求值。如果 B 为真，进程继续执行；否则进程放弃对管程的控制权，在 cname 上等待。每当进程放弃对管程的控制权时，系统都会对所有存在等待进程的条件所关联的布尔表达式求值。如果发现其中一个布尔表达式为真，就把管程的控制权交给一个等待进程。若没有任何一个表达式为真，就允许对管程的某个过程发起一次新的调用。</p></div></div>

<div class="bilingual-unit"><div lang="en"><p>Using Kessels’ proposal, the buffer monitor in Figure 6 could be recoded as follows. First, the declarations of not_full and not_empty are changed to</p></div><div lang="zh-CN"><p>采用 Kessels 的方案，可以按如下方式改写图 6 的缓冲区管程。首先，把 not_full 和 not_empty 的声明改为</p></div></div>

```text
not_full : condition size < N;
not_empty : condition size > 0
```

<div class="bilingual-unit"><div lang="en"><p>Second, the first statement in deposit is replaced by</p></div><div lang="zh-CN"><p>其次，把 deposit 中的第一条语句替换为</p></div></div>

```text
not_full.wait
```

<div class="bilingual-unit"><div lang="en"><p>and the first statement in fetch is replaced by</p></div><div lang="zh-CN"><p>把 fetch 中的第一条语句替换为</p></div></div>

```text
not_empty.wait
```

<div class="bilingual-unit"><div lang="en"><p>Finally, the signal statements are deleted.</p></div><div lang="zh-CN"><p>最后，删除 signal 语句。</p></div></div>

<div class="bilingual-unit"><div lang="en"><p>The absence of a signal primitive is noteworthy. The implementation provides an automatic signal, which, though somewhat more costly, is less error prone than explicitly programmed signal operations. The signal operation cannot be accidentally omitted and never signals the wrong condition. Furthermore, the programmer explicitly specifies the conditions being awaited. The primary limitation of the proposal is that it cannot be used to solve most scheduling problems, because operation parameters, which are not permanent variables, may not appear in conditions.</p></div><div lang="zh-CN"><p>值得注意的是，这里没有 signal 原语。实现提供了自动发信号的机制，尽管其代价略高，却比显式编写 signal 操作更不容易出错。不会因疏忽而漏掉 signal 操作，也绝不会对错误的条件发信号。此外，程序员显式地指定了所等待的条件。这一方案的主要局限在于不能用来解决大多数调度问题，因为操作的参数并非常驻变量，不能出现在条件中。</p></div></div>

##### 3.4.2.3 Signals as Hints｜3.4.2.3 用信号作提示

<div class="bilingual-unit"><div lang="en"><p>Mesa [Mitchell et al., 1979; Lampson and Redell, 1980] employs yet another approach to condition synchronization. Condition variables are provided, but only as a way for a process to relinquish control of a monitor. In Mesa, execution of</p></div><div lang="zh-CN"><p>Mesa［Mitchell 等，1979；Lampson 和 Redell，1980］还采用了另一种条件同步方法。它提供条件变量，但只把它用作进程放弃管程控制权的手段。在 Mesa 中，执行</p></div></div>

```text
cond.notify
```

<div class="bilingual-unit"><div lang="en"><p>causes a process waiting on condition variable cond to resume at some time in the future. This is called signal and continue because the process performing the notify immediately continues execution rather than being suspended. Performing a notify merely gives a hint to a waiting process that it might be able to proceed.<sup id="fnref-en-17"><a href="#fn-17">17</a></sup> Therefore, in Mesa one writes</p></div><div lang="zh-CN"><p>使一个等待条件变量 cond 的进程在将来某个时刻恢复执行。这称为“发信号并继续”，因为执行 notify 的进程立刻继续执行，而不会被挂起。执行 notify 只是向等待进程提示它也许可以继续执行了。<sup id="fnref-zh-17"><a href="#fn-17">17</a></sup> 因此，在 Mesa 中写作</p></div></div>

```text
while not B do wait cond endloop
```

<div class="bilingual-unit"><div lang="en"><p>instead of</p></div><div lang="zh-CN"><p>而不是</p></div></div>

```text
if not B then cond.wait
```

<div class="bilingual-unit"><div lang="en"><p>as would be done using Hoare’s condition variables. Boolean condition B is guaranteed to be true upon termination of the loop, as it was in the two conditional-wait/automatic-signal proposals. Moreover, the (possible) repeated evaluation of the Boolean expression appears in the actual monitor code—there are no hidden implementation costs.</p></div><div lang="zh-CN"><p>后者是用 Hoare 的条件变量时所采用的写法。如同先前两个条件等待／自动发信号方案，循环终止时布尔条件 B 保证为真。此外，对布尔表达式可能需要重复求值，这一点已体现在实际的管程代码中，没有隐藏的实现成本。</p></div></div>

<div class="bilingual-unit"><div lang="en"><p>The notify primitive is especially useful if the executing process has higher priority than the waiting processes. It also allows the following extensions to condition variables, which are often useful when doing systems programming:</p></div><div lang="zh-CN"><p>在执行进程的优先级高于等待进程时，notify 原语特别有用。它还允许对条件变量作如下扩充，这些扩充在系统编程时往往很有用：</p></div></div>

<div class="bilingual-unit"><div lang="en"><p>(i) A time-out interval t can be associated with each condition variable. If a process is ever suspended on this condition variable for longer than t time units, a notify is automatically performed by the system. The awakened process can then decide whether to perform another wait or to take other action.</p></div><div lang="zh-CN"><p>（i）每个条件变量都可以关联一个超时间隔 t。如果进程在这个条件变量上被挂起的时间超过 t 个时间单位，系统就自动执行 notify。被唤醒的进程随后可以决定是再执行一次 wait，还是采取其他行动。</p></div></div>

<div class="bilingual-unit"><div lang="en"><p>(ii) A broadcast primitive can be defined. Its execution causes all processes waiting on a condition variable to resume at some time in the future (subject to the mutual exclusion constraints associated with execution in a monitor). This primitive is useful if more than one process could proceed when a condition becomes true. The broadcast primitive is also useful when a condition involves local variables because in this case the signaler cannot evaluate the condition (B above) for which a process is waiting. Such a primitive is, in fact, used in UNIX [Ritchie and Thompson, 1974].</p></div><div lang="zh-CN"><p>（ii）可以定义 broadcast 原语。执行它会使等待某个条件变量的所有进程都在将来某个时刻恢复执行（受管程内执行所要求的互斥约束）。一个条件变为真时，若可以有多个进程继续执行，这个原语就很有用。当条件涉及局部变量时，broadcast 原语同样有用，因为这时发信号的进程无法对某个进程正在等待的条件（上文的 B）求值。事实上，UNIX［Ritchie 和 Thompson，1974］中就使用了这样的原语。</p></div></div>

#### 3.4.3 An Axiomatic View｜3.4.3 公理化观点

<div class="bilingual-unit"><div lang="en"><p>The valid states of a resource protected by a monitor can be characterized by an assertion called the monitor invariant. This predicate should be true of the monitor’s permanent variables whenever no process is executing in the monitor. Thus a process must reestablish the monitor invariant before the process exits the monitor or performs a wait(delay) or signal(continue). The monitor invariant can be assumed to be true of the permanent variables whenever a process acquires control of the monitor, regardless of whether it acquires control by calling a monitor procedure or by being reactivated following a wait or signal.</p></div><div lang="zh-CN"><p>受管程保护的资源的有效状态可以用一个称为管程不变式的断言来刻画。每当没有进程在管程中执行时，这个谓词对管程的常驻变量都应成立。因此，进程在退出管程或执行 wait（delay）、signal（continue）之前，必须重新建立管程不变式。每当一个进程取得管程控制权时，无论是通过调用管程过程，还是在 wait 或 signal 之后被重新激活，都可以假定管程不变式对常驻变量成立。</p></div></div>

<div class="bilingual-unit"><div lang="en"><p>The fact that monitor procedures are mutually exclusive simplifies noninterference proofs. One need not consider interleaved execution of monitor procedures. However, interference can arise when programming condition synchronization. Recall that a process will delay its progress in order to implement medium-term scheduling, or to await some condition. Mechanisms that delay a process cause its execution to be suspended and control of the monitor to be relinquished; the process resumes execution with the understanding that both some condition B and the monitor invariant will be true. The truth of B when the process awakens can be ensured by checking for it automatically or by requiring that the programmer build these tests into the program. If programmed checks are used, they can appear either in the process that establishes the condition (for condition variables and queues) or in the process that performed the wait (the Mesa model).</p></div><div lang="zh-CN"><p>管程过程互斥执行这一事实简化了无干扰性证明。无须考虑管程过程的交错执行。但在编写条件同步代码时，仍可能出现干扰。回想一下，进程为了实现中程调度或等待某一条件，会推迟自己的进展。推迟进程的机制使它暂停执行，放弃管程的控制权；进程在恢复执行时，预期某个条件 B 和管程不变式均为真。要保证进程醒来时 B 为真，可以自动检查，也可以要求程序员把检查写进程序中。若使用程序中的检查，检查既可以出现在使该条件成立的进程中（对条件变量和队列而言），也可以出现在执行 wait 的进程中（Mesa 模型）。</p></div></div>

<div class="bilingual-unit"><div lang="en"><p>If the signaler checks for the condition, we must ensure that the condition is not invalidated between the time that the signal occurs and the time that the blocked process actually executes. That is, we must ensure that other execution in the monitor does not interfere with the condition. If the signaler does not immediately relinquish control of the monitor (e.g. if notify is used), interference might be caused by the process that established the condition in the first place. Also, if the signaled process does not get reactivated before new calls of monitor procedures are allowed, interference might be caused by some process that executes after the condition has been signaled (this can happen in Modula [Wirth, 1977a]). Proof rules for monitors and the various signaling disciplines are discussed by Howard [1976a, 1976b].</p></div><div lang="zh-CN"><p>如果由发信号的进程检查条件，就必须保证从发出信号到被阻塞进程真正执行之间，条件不会失效。也就是说，必须保证管程中的其他执行不会干扰这个条件。如果发信号的进程不立即放弃管程的控制权（例如使用 notify），最初使这个条件成立的进程自己就可能造成干扰。此外，如果在被通知的进程重新激活之前就允许新的管程过程调用，在发出信号之后执行的某个进程也可能造成干扰（Modula 就可能如此［Wirth，1977a］）。关于管程以及各种发信号规则的证明规则见 Howard［1976a，1976b］。</p></div></div>

#### 3.4.4 Nested Monitor Calls｜3.4.4 嵌套管程调用

<div class="bilingual-unit"><div lang="en"><p>When structuring a system as a hierarchical collection of monitors, it is likely that monitor procedures will be called from within other monitors. Such nested monitor calls have caused much discussion [Haddon, 1977; Lister, 1977; Parnas, 1978; Wettstein, 1978]. The controversy is over what (if anything) should be done if a process having made a nested monitor call is suspended in another monitor. The mutual exclusion in the last monitor called will be relinquished by the process, due to the semantics of wait and equivalent operations. However, mutual exclusion will not be relinquished by processes in monitors from which nested calls have been made. Processes that attempt to invoke procedures in these monitors will become blocked. This has performance implications, since blockage will decrease the amount of concurrency exhibited by the system.</p></div><div lang="zh-CN"><p>把系统组织成一组具有层次关系的管程时，很可能会从其他管程内部调用管程过程。这种嵌套管程调用引起了许多讨论［Haddon，1977；Lister，1977；Parnas，1978；Wettstein，1978］。争论的焦点是，一个进程作了嵌套管程调用，随后在另一个管程内被挂起时，应当采取什么措施（如果需要采取措施的话）。根据 wait 及等价操作的语义，该进程会放弃对最后调用的管程的互斥访问权。然而，进程不会放弃对发出嵌套调用的那些管程的互斥访问权。试图调用这些管程中的过程的进程将被阻塞。这会影响性能，因为阻塞将降低系统表现出的并发程度。</p></div></div>

<div class="bilingual-unit"><div lang="en"><p>The nested monitor call problem can be approached in a number of ways. One approach is to prohibit nested monitor calls, as was done in SIMONE [Kaubisch et al., 1976], or or to prohibit nested calls to monitors that are not lexically nested, as was done in Modula [Wirth, 1977a]. A second approach is to release the mutual exclusion on all monitors along the call chain when a nested call is made and that process becomes blocked.<sup id="fnref-en-18"><a href="#fn-18">18</a></sup> This release-and-reacquire approach would require that the monitor invariant be established before any monitor call that will block the process. Since the designer cannot know a priori whether a call will block a process, the monitor invariant would have to be established before every call. A third approach is the definition of special-purpose constructs that can be used for particular situations in which nested calls often arise. The manager construct [Silberschatz et al., 1977] for handling dynamic resource allocation problems and the scheduler monitor [Schneider and Bernstein, 1978] for scheduling access to shared resources are both based on this line of thought.</p></div><div lang="zh-CN"><p>嵌套管程调用问题有多种解决途径。一种是像 SIMONE［Kaubisch 等，1976］那样禁止嵌套管程调用，或像 Modula［Wirth，1977a］那样禁止对没有词法嵌套关系的管程作嵌套调用。第二种是进程发出嵌套调用且被阻塞时，释放调用链上所有管程的互斥访问权。<sup id="fnref-zh-18"><a href="#fn-18">18</a></sup> 这种先释放再重新获取的方法，要求在任何可能阻塞进程的管程调用之前建立管程不变式。由于设计者无法预先知道一个调用是否会阻塞进程，就必须在每次调用之前都建立管程不变式。第三种是定义专用构造，用于经常发生嵌套调用的特定情形。处理动态资源分配问题的 manager 构造［Silberschatz 等，1977］和调度共享资源访问的 scheduler 管程［Schneider 和 Bernstein，1978］都根据这一思路设计。</p></div></div>

<div class="bilingual-unit"><div lang="en"><p>The last approach to the nested monitor call problem, and probably the most reasonable, is one that appreciates that monitors are only a structuring tool for resources that are subject to concurrent access [Andrews and McGraw, 1977; Parnas, 1978]. Mutual exclusion of monitor procedures is only one way to preserve the integrity of the permanent variables that make up a resource. There are cases in which the operations provided by a given monitor can be executed concurrently without adverse effects, and even cases in which more than one instance of the same monitor procedure can be executed in parallel (e.g., several activations of a read procedure, in a monitor that encapsulates a database). Monitor procedures can be executed concurrently, provided that they do not interfere with each other. Also, there are cases in which the monitor invariant can be easily established before a nested monitor-call is made, and so mutual exclusion for the monitor can be released. Based on such reasoning, Andrews and McGraw [1977] defines a monitorlike construct that allows the programmer to specify that certain monitor procedures be executed concurrently and that mutual exclusion be released for certain calls. The Mesa language [Mitchell et al., 1979] also provides mechanisms that give the programmer control over the granularity of exclusion.</p></div><div lang="zh-CN"><p>处理嵌套管程调用问题的最后一种方法也许最为合理。它认识到，管程只是用来组织受并发访问的资源的一种工具［Andrews 和 McGraw，1977；Parnas，1978］。管程过程的互斥只是保持组成资源的常驻变量完整性的一种办法。有时，一个管程提供的操作可以并发执行而无不良影响，甚至同一管程过程的多个实例也可以并行执行（例如在封装数据库的管程中，多次激活读过程）。只要管程过程彼此不干扰，就可以并发执行。另外，有时在进行嵌套管程调用之前很容易建立管程不变式，因而可以释放该管程的互斥访问权。基于这种推理，Andrews 和 McGraw［1977］定义了一种类似管程的构造，允许程序员指定某些管程过程并发执行，并为某些调用释放互斥访问权。Mesa 语言［Mitchell 等，1979］也提供了让程序员控制互斥粒度的机制。</p></div></div>

#### 3.4.5 Programming Notations Based on Monitors｜3.4.5 基于管程的编程记法

<div class="bilingual-unit"><div lang="en"><p>Numerous programming languages have been proposed and implemented that use monitors for synchronizing access to shared variables. Below, we very briefly discuss two of the most important: Concurrent PASCAL and Modula. These languages have received widespread use, introduced novel constructs to handle machine-dependent systems-programming issues, and inspired other language designs, such as Mesa [Mitchell et al., 1979] and PASCAL-Plus [Welsh and Bustard, 1979].</p></div><div lang="zh-CN"><p>人们提出并实现了许多用管程来同步共享变量访问的程序设计语言。下面非常简要地讨论其中最重要的两种：Concurrent PASCAL 和 Modula。这两种语言应用广泛，引入了处理系统编程中与机器相关问题的新构造，并启发了其他语言的设计，例如 Mesa［Mitchell 等，1979］和 PASCAL-Plus［Welsh 和 Bustard，1979］。</p></div></div>

##### 3.4.5.1 Concurrent PASCAL｜3.4.5.1 Concurrent PASCAL

<div class="bilingual-unit"><div lang="en"><p>Concurrent PASCAL [Brinch Hansen, 1975, 1977] was the first programming language to support monitors. Consequently, it provided a vehicle for evaluating monitors as a system-structuring device. The language has been used to write several operating systems, including Solo, a single-user operating system [Brinch Hansen, 1976a, 1976b], Job Stream, a batch operating system for processing PASCAL programs, and a real-time process control system [Brinch Hansen, 1977].</p></div><div lang="zh-CN"><p>Concurrent PASCAL［Brinch Hansen，1975，1977］是第一种支持管程的程序设计语言。因此，它为评价管程作为系统组织手段的效果提供了途径。这种语言已用于编写若干操作系统，包括单用户操作系统 Solo［Brinch Hansen，1976a，1976b］、用于处理 PASCAL 程序的批处理操作系统 Job Stream，以及一个实时过程控制系统［Brinch Hansen，1977］。</p></div></div>

<div class="bilingual-unit"><div lang="en"><p>One of the major goals of Concurrent PASCAL was to ensure that programs exhibited reproducible behavior [Brinch Hansen, 1977]. Monitors ensured that pathological interleavings of concurrently executed routines that shared data were no longer possible (the compiler generates code to provide the necessary mutual exclusion). Concurrent execution in other modules (called classes) was not possible, due to compile-time restrictions on the dissemination of class names and scope rules for class declarations.</p></div><div lang="zh-CN"><p>Concurrent PASCAL 的一个主要目标是保证程序表现出可复现的行为［Brinch Hansen，1977］。管程确保共享数据的并发例程之间不再可能出现异常的交错执行（编译器生成代码以提供必要的互斥）。由于编译时对类名传播的限制以及类声明的作用域规则，在其他模块（称作类）中不可能并发执行。</p></div></div>

<div class="bilingual-unit"><div lang="en"><p>Concurrent PASCAL also succeeded in providing the programmer with a clean abstract machine, thereby eliminating the need for coding at the assembly language level. A systems programming language must have facilities to allow access to I/O devices and other hardware resources. In Concurrent PASCAL, I/O devices and the like are viewed as monitors implemented directly in hardware. To perform an I/O operation, the corresponding “monitor” is called; the call returns when the I/O has completed. Thus the Concurrent PASCAL run-time system implements synchronous I/O and “abstracts out” the notion of an interrupt.</p></div><div lang="zh-CN"><p>Concurrent PASCAL 还成功地为程序员提供了一台简洁的抽象机器，消除了在汇编语言层次上编程的需要。系统程序设计语言必须能访问 I/O 设备和其他硬件资源。在 Concurrent PASCAL 中，I/O 设备等被视为直接用硬件实现的管程。要执行 I/O 操作，只需调用相应的“管程”；I/O 完成后调用才返回。因此，Concurrent PASCAL 的运行时系统实现了同步 I/O，并将中断这一概念抽象掉了。</p></div></div>

<div class="bilingual-unit"><div lang="en"><p>Various aspects of Concurrent PASCAL, including its approach to I/O, have been analyzed by Loehr [1977], Silberschatz [1977], and Keedy [1979].</p></div><div lang="zh-CN"><p>Loehr［1977］、Silberschatz［1977］和 Keedy［1979］分析了 Concurrent PASCAL 的各个方面，包括它处理 I/O 的方式。</p></div></div>

##### 3.4.5.2 Modula｜3.4.5.2 Modula

<div class="bilingual-unit"><div lang="en"><p>Modula was developed for programming small, dedicated computer systems, including process control applications [Wirth, 1977a, 1977b, 1977c, 1977d]. The language is largely based on PASCAL and includes processes, interface modules, which are like monitors, and device modules, which are special interface modules for programming device drivers.</p></div><div lang="zh-CN"><p>开发 Modula 是为了给小型专用计算机系统编程，其中包括过程控制应用［Wirth，1977a，1977b，1977c，1977d］。这种语言主要以 PASCAL 为基础，包含进程、类似管程的接口模块以及设备模块。设备模块是用于编写设备驱动程序的特殊接口模块。</p></div></div>

<div class="bilingual-unit"><div lang="en"><p>The run-time support system for Modula is small and efficient. The kernel for a PDP-11/45 requires only 98 words of storage and is extremely fast [Wirth, 1977c]. It does not time slice the processor among processes, as Concurrent PASCAL does. Rather, certain kernel-supported operations—wait, for example—always cause the processor to be switched. (The programmer must be aware of this and design programs accordingly.) This turns out to be both a strength and weakness of Modula. A small and efficient kernel, where the programmer has some control over processor switching, allows Modula to be used for process control applications, as intended. Unfortunately, in order to be able to construct such a kernel, some of the constructs in the language—notably those concerning multiprogramming—have associated restrictions that can only be understood in terms of the kernel’s implementation. A variety of subtle interactions between the various synchronization constructs must be understood in order to program in Modula without experiencing unpleasant surprises. Some of these pathological interactions are described by Bernstein and Ensor [1981].</p></div><div lang="zh-CN"><p>Modula 的运行时支持系统小而高效。用于 PDP-11/45 的内核只需 98 个字的存储空间，速度极快［Wirth，1977c］。它不采用 Concurrent PASCAL 那样的办法在进程之间分配处理器时间片。相反，某些由内核支持的操作，如 wait，总会引起处理器切换。（程序员必须知道这一点，并据此设计程序。）结果，这既是 Modula 的优点，也是它的缺点。小而高效的内核让程序员能够在一定程度上控制处理器切换，使 Modula 可如设计初衷那样用于过程控制。遗憾的是，为了构造这样的内核，语言中的一些构造，尤其是涉及多道程序设计的构造，带有一些只有从内核实现的角度才能理解的限制。要用 Modula 编程又不遇上令人不快的意外，就必须理解各种同步构造之间的微妙相互作用。Bernstein 和 Ensor［1981］描述了其中一些异常的相互作用。</p></div></div>

<div class="bilingual-unit"><div lang="en"><p>Modula implements an abstract machine that is well suited for dealing with interrupts and I/O devices on PDP-11 processors. Unlike Concurrent PASCAL, in which the run-time kernel handles interrupts and I/O, Modula leaves support for devices in the programmer’s domain. Thus new devices can be added without modifying the kernel. An I/O device is considered to be a process that is implemented in hardware. A software process can start an I/O operation and then execute a doio statement (which is like a wait except that it delays the invoker until the kernel receives an interrupt from the corresponding device). Thus interrupts are viewed as signal (send in Modula) operations generated by the hardware. Device modules are interface modules that control I/O devices. Each contains, in addition to some procedures, a device process, which starts I/O operations and executes doio statements to relinquish control of the processor (pending receipt of the corresponding I/O interrupt). The address of the interrupt vector for the device is declared in the heading of the device module, so that the compiler can do the necessary binding. Modula also has provisions for controlling the processor priority register, thus allowing a programmer to exploit the priority interrupt architecture of the processor when structuring programs.</p></div><div lang="zh-CN"><p>Modula 实现了一台抽象机器，很适合处理 PDP-11 处理器上的中断和 I/O 设备。Concurrent PASCAL 由运行时内核处理中断和 I/O，Modula 则把对设备的支持交给程序员。这样，无须修改内核就可以增加新设备。I/O 设备被看成用硬件实现的进程。软件进程可以启动 I/O 操作，然后执行一条 doio 语句（类似 wait，不过它使调用者等到内核收到相应设备的中断）。于是中断被看成由硬件产生的 signal 操作（在 Modula 中为 send）。设备模块是控制 I/O 设备的接口模块。除若干过程以外，每个设备模块还包含一个设备进程，负责启动 I/O 操作，执行 doio 语句放弃处理器的控制权（等待收到相应的 I/O 中断）。设备的中断向量地址在设备模块的首部声明，以便编译器完成必要的绑定。Modula 还提供了控制处理器优先级寄存器的手段，程序员因而能在组织程序时利用处理器的优先级中断体系结构。</p></div></div>

<div class="bilingual-unit"><div lang="en"><p>A third novel aspect of Modula is that variables declared in interface modules can be exported. Exported variables can be referenced (but not modified) from outside the scope of their defining interface module. This allows concurrent access to these variables, which, of course, can lead to difficulty unless the programmer ensures that interference cannot occur. However, when used selectively, this feature increases the efficiency of programs that access such variables.</p></div><div lang="zh-CN"><p>Modula 的第三个新颖之处在于可以导出在接口模块中声明的变量。在定义它们的接口模块的作用域之外，可以引用这些导出的变量，但不能修改它们。这就允许并发访问这些变量，当然，除非程序员保证不会发生干扰，否则可能招致麻烦。不过，有选择地使用这一特性可以提高访问这些变量的程序的效率。</p></div></div>

<div class="bilingual-unit"><div lang="en"><p>In summary, Modula is less constraining than Concurrent PASCAL, but requires the programmer to be more careful. Its specific strengths and weaknesses have been evaluated by Andrews [1979], Holden and Wand [1980], and Bernstein and Ensor [1981]. Wirth, Modula’s designer, has gone on to develop Modula-2 [Wirth, 1982]. Modula-2 retains the basic modular structure of Modula, but provides more flexible facilities for concurrent programming and these facilities have less subtle semantics. In particular, Modula-2 provides coroutines and hence explicit transfer of control between processes. Using these, the programmer builds support for exclusion and condition synchronization, as required. In particular, the programmer can construct monitorlike modules.</p></div><div lang="zh-CN"><p>总之，Modula 比 Concurrent PASCAL 的限制少，但要求程序员更加小心。Andrews［1979］、Holden 和 Wand［1980］以及 Bernstein 和 Ensor［1981］评价了它的具体优缺点。Modula 的设计者 Wirth 又开发了 Modula-2［Wirth，1982］。Modula-2 保留了 Modula 的基本模块结构，但为并发编程提供了更灵活的手段，其语义也更易把握。特别是，Modula-2 提供了协程，从而能够在进程之间显式转移控制。程序员利用这些手段，按需构造对互斥和条件同步的支持，尤其可以构造类似管程的模块。</p></div></div>

<a id="paper-s205"></a>

### 3.5 Path Expressions｜3.5 路径表达式

<div class="bilingual-unit"><div lang="en"><p>Operations defined by a monitor are executed with mutual exclusion. Other synchronization of monitor procedures is realized by explicitly performing wait and signal operations on condition variables (or by some similar mechanism). Consequently, synchronization of monitor operations is realized by code scattered throughout the monitor. Some of this code, such as wait and signal, is visible to the programmer. Other code, such as the code ensuring mutual exclusion of monitor procedures, is not.</p></div><div lang="zh-CN"><p>管程所定义的操作互斥执行。管程过程之间的其他同步则通过对条件变量显式执行 wait 和 signal 操作（或采用某种类似机制）实现。因此，实现管程操作同步的代码散布在整个管程中。这些代码有一部分（如 wait 和 signal）对程序员可见，另一部分（如确保管程过程互斥的代码）则不可见。</p></div></div>

<div class="bilingual-unit"><div lang="en"><p>Another approach to defining a module subject to concurrent access is to provide a mechanism with which a programmer specifies, in one place in each module, all constraints on the execution of operations defined by that module. Implementation of the operations is separated from the specification of the constraints. Moreover, code to enforce the constraints is generated by a compiler. This is the approach taken in a class of synchronization mechanisms called path expressions.</p></div><div lang="zh-CN"><p>定义可被并发访问的模块时，还有一种办法是提供一种机制，使程序员能在每个模块的一个地方，规定该模块所定义的操作在执行时应遵守的全部约束。操作的实现与约束的规定彼此分离。而且，实施约束的代码由编译器生成。称为路径表达式的一类同步机制采用的就是这种办法。</p></div></div>

<div class="bilingual-unit"><div lang="en"><p>Path expressions were first defined by Campbell and Habermann [1974]. Subsequent extensions and variations have also been proposed [Habermann, 1975; Lauer and Campbell, 1975; Campbell, 1976; Flon and Habermann, 1976; Lauer and Shields, 1978; Andler, 1979]. Below, we describe one specific proposal [Campbell, 1976] that has been incorporated into Path PASCAL, an implemented systems programming language [Campbell and Kolstad, 1979].</p></div><div lang="zh-CN"><p>路径表达式最早由 Campbell 和 Habermann［1974］定义。后来还出现了多种扩充和变体［Habermann，1975；Lauer 和 Campbell，1975；Campbell，1976；Flon 和 Habermann，1976；Lauer 和 Shields，1978；Andler，1979］。下面介绍一个具体方案［Campbell，1976］，已实现的系统程序设计语言 Path PASCAL［Campbell 和 Kolstad，1979］采用了这一方案。</p></div></div>

<div class="bilingual-unit"><div lang="en"><p>When path expressions are used, a module that implements a resource has a structure like that of a monitor. It contains permanent variables, which store the state of the resource, and procedures, which realize operations on the resource. Path expressions in the header of each resource define constraints on the order in which operations are executed. No synchronization code is programmed in the procedures.</p></div><div lang="zh-CN"><p>使用路径表达式时，实现资源的模块具有类似管程的结构。它包含存储资源状态的常驻变量，以及实现资源操作的过程。每个资源首部的路径表达式定义了对操作执行顺序的约束。过程内部不编写同步代码。</p></div></div>

<div class="bilingual-unit"><div lang="en"><p>The syntax of a path expression is</p></div><div lang="zh-CN"><p>路径表达式的语法为</p></div></div>

```text
path path_list end
```

<div class="bilingual-unit"><div lang="en"><p>A path_list contains operation names and path operators. Path operators include “,” for concurrency, “;” for sequencing, “n : (path_list)” to specify up to n concurrent activations of path_list, and “[path_list]” to specify an unbounded number of concurrent activations of path_list.</p></div><div lang="zh-CN"><p>path_list 包含操作名和路径运算符。路径运算符包括表示并发的“,”、表示顺序的“;”、规定 path_list 至多有 n 个并发激活的“n : (path_list)”，以及规定 path_list 的并发激活数无上限的“[path_list]”。</p></div></div>

<div class="bilingual-unit"><div lang="en"><p>For example, the path expression</p></div><div lang="zh-CN"><p>例如，路径表达式</p></div></div>

```text
path deposit, fetch end
```

<div class="bilingual-unit"><div lang="en"><p>places no constraints on the order of execution of deposit and fetch and no constraints on the number of activations of either operation. This absence of synchronization constraints is equivalent to that specified by the path expressions</p></div><div lang="zh-CN"><p>既不约束 deposit 和 fetch 的执行顺序，也不约束各个操作的激活次数。没有同步约束的这种情形等价于以下路径表达式的规定：</p></div></div>

```text
path [deposit], [fetch] end
```

<div class="bilingual-unit"><div lang="en"><p>or</p></div><div lang="zh-CN"><p>或</p></div></div>

```text
path [deposit, fetch] end
```

<div class="bilingual-unit"><div lang="en"><p>(A useful application of the “[...]” operator will be shown later.) In contrast,</p></div><div lang="zh-CN"><p>（稍后会展示“[…]”运算符的一种有用的应用。）与此相对，</p></div></div>

```text
path deposit; fetch end
```

<div class="bilingual-unit"><div lang="en"><p>specifies that each fetch be preceded by a deposit; multiple activations of each operation can execute concurrently as long as the number of active or completed fetch operations never exceeds the number of completed deposit operations. A module implementing a bounded buffer of size one might well contain the path</p></div><div lang="zh-CN"><p>规定每次 fetch 之前必须有一次 deposit；只要正在执行或已完成的 fetch 操作数之和从不超过已完成的 deposit 操作数，就允许两种操作各有多个激活并发执行。一个实现容量为 1 的有界缓冲区的模块很可能包含以下路径：</p></div></div>

```text
path 1 : (deposit; fetch) end
```

<div class="bilingual-unit"><div lang="en"><p>to specify that the first invoked operation be a deposit, that each deposit be followed by a fetch, and that at most one instance of the path “deposit; fetch” be active—in short, that deposit and fetch alternate and are mutually exclusive. Synchronization constraints for a bounded buffer of size N are specified by</p></div><div lang="zh-CN"><p>它规定第一个调用的操作必须为 deposit，每次 deposit 后必须跟一次 fetch，路径“deposit; fetch”至多有一个活跃的实例。简言之，deposit 和 fetch 交替且互斥地执行。容量为 N 的有界缓冲区的同步约束规定如下：</p></div></div>

```text
path N : (1 : (deposit); 1 : (fetch) ) end
```

<div class="bilingual-unit"><div lang="en"><p>This ensures that (i) activations of deposit are mutually exclusive, (ii) activations of fetch are mutually exclusive, (iii) each activation of fetch is preceded by a completed deposit, and (iv) the number of completed deposit operations is never more than N greater than the number of completed fetch operations. The bounded buffers we have been using for OPSYS, our batch operating system, would be defined by</p></div><div lang="zh-CN"><p>这保证了（i）deposit 的各次激活互斥，（ii）fetch 的各次激活互斥，（iii）每次激活 fetch 前都有一个已完成的 deposit，（iv）已完成的 deposit 操作数减去已完成的 fetch 操作数，差值绝不超过 N。我们一直在批处理操作系统 OPSYS 中使用的有界缓冲区可按如下方式定义：</p></div></div>

```text
module buffer(T);
  path N:( 1:(deposit); 1:(fetch) ) end;
  var { the variables satisfy the invariant IB (see Sec. 4.3)
          with size equal to the number of executions of
          deposit minus the number of executions of fetch }
      slots : array [0..N−1] of T;
      head, tail : 0..N−1;

  procedure deposit(p : T);
    begin
      slots[tail] := p;
      tail := (tail + 1) mod N
      end;
  procedure fetch(var it : T);
    begin
      it := slots[head];
      head := (head + 1) mod N
      end;
  begin
    head := 0;  tail := 0
    end.
```

<div class="bilingual-unit"><div lang="en"><p>Note that one deposit and one fetch can proceed concurrently, which was not possible in the buffer monitor given in Figure 6. For this reason, there is no variable size because it would have been subject to concurrent access.</p></div><div lang="zh-CN"><p>注意，一次 deposit 和一次 fetch 可以并发进行，而在图 6 所给出的缓冲区管程中这做不到。正因如此，这里没有变量 size，否则它就会被并发访问。</p></div></div>

<div class="bilingual-unit"><div lang="en"><p>As a last example, consider the readers/writers problem [Courtois et al., 1971]. In this problem, processes read or write records in a shared data base. To ensure that processes read consistent data, either an unbounded number of concurrent reads or a single write may be executed at any time. The path expression</p></div><div lang="zh-CN"><p>最后一个例子是读者／写者问题［Courtois 等，1971］。在这个问题中，进程读写共享数据库中的记录。为了保证进程读到一致的数据，在任一时刻可以执行任意多个并发读操作，或执行单个写操作。路径表达式</p></div></div>

```text
path 1 : ([read], write) end
```

<div class="bilingual-unit"><div lang="en"><p>specifies this constraint. (Actually, this specifies the “weak reader’s preference” solution to the readers/writers problem: readers can prevent writers from accessing the database.)</p></div><div lang="zh-CN"><p>规定了这一约束。（实际上，它规定的是读者／写者问题中“弱读者优先”的解法：读者可以阻止写者访问数据库。）</p></div></div>

<div class="bilingual-unit"><div lang="en"><p>Path expressions are strongly motivated by, and based on, the operational approach to program semantics. A path expression defines all legal sequences of the operation executions for a resource. This set of sequences can be viewed as a formal language, in which each sentence is a sequence of operation names. In light of this, the resemblance between path expressions and regular expressions should not be surprising.</p></div><div lang="zh-CN"><p>路径表达式的设计在很大程度上受到程序语义的操作方法的启发，并以此为基础。路径表达式定义对某一资源执行操作的所有合法序列。这个序列集合可以看作一种形式语言，其中每个句子都是操作名的序列。有鉴于此，路径表达式和正则表达式的相似之处就不足为奇了。</p></div></div>

<div class="bilingual-unit"><div lang="en"><p>While path expressions provide an elegant notation for expressing synchronization constraints described operationally, they are poorly suited for specifying condition synchronization [Bloom, 1979]. Whether an operation can be executed might depend on the state of a resource in a way not directly related to the history of operations already performed. Certain variants of the readers/writers problem (e.g., writers preference, fair access for readers and writers) require access to the state of the resource—in this case, the number of waiting readers and waiting writers—in order to implement the desired synchronization. The shortest_next_allocator monitor of Section 3.4.1 is an example of a resource in which a parameter’s value determines whether execution of an operation (request) should be permitted to continue.</p></div><div lang="zh-CN"><p>路径表达式为按操作方式描述的同步约束提供了优雅的记法，但并不适合规定条件同步［Bloom，1979］。某个操作能否执行可能取决于资源状态，而依赖方式与已经执行过的操作历史没有直接关系。读者／写者问题的某些变体（例如写者优先、读者与写者公平访问）需要访问资源状态，才能实现期望的同步；在这里，资源状态就是正在等待的读者和写者的数量。第 3.4.1 节的 shortest_next_allocator 管程是这样一种资源的例子：某个参数的值决定了是否允许一个操作（request）继续执行。</p></div></div>

<div class="bilingual-unit"><div lang="en"><p>In fact, most resources that involve scheduling require access to parameters and/or to state information when making synchronization decisions. In order to use path expressions to specify solutions to such problems, additional mechanisms must be introduced. In some cases, definition of additional operations on the resource is sufficient; in other cases “queue” resources, which allow a process to suspend itself and be reactivated by a “scheduler,” must be added. The desire to realize condition synchronization using path expressions has motivated many of the proposed extensions. Regrettably, none of these extensions have solved the entire problem in a way consistent with the elegance and simplicity of the original proposal. However, path expressions have proved useful for specifying the semantics of concurrent computations [Shields, 1979; Shaw, 1980, Best, 1982].</p></div><div lang="zh-CN"><p>事实上，大部分涉及调度的资源在作同步决策时都要访问参数、状态信息或两者。要用路径表达式规定这类问题的解法，就必须引入额外的机制。有时，只需在资源上定义额外的操作；在其他情况下，则必须增加“队列”资源，允许进程将自身挂起，并由某个“调度器”重新激活。使用路径表达式实现条件同步的愿望推动了许多扩充方案的提出。遗憾的是，这些扩充还没有一种能兼顾原始方案的优雅简洁而又解决全部问题。不过，事实证明，路径表达式对规定并发计算的语义很有用［Shields，1979；Shaw，1980；Best，1982］。</p></div></div>

<a id="paper-s234"></a>

## 4. SYNCHRONIZATION PRIMITIVES BASED ON MESSAGE PASSING｜4. 基于消息传递的同步原语

<div class="bilingual-unit"><div lang="en"><p>Critical regions, monitors, and path expressions are one outgrowth of semaphores; they all provide structured ways to control access to shared variables. A different outgrowth is message passing, which can be viewed as extending semaphores to convey data as well as to implement synchronization. When message passing is used for communication and synchronization, processes send and receive messages instead of reading and writing shared variables. Communication is accomplished because a process, upon receiving a message, obtains values from some sender process. Synchronization is accomplished because a message can be received only after it has been sent, which constrains the order in which these two events can occur.</p></div><div lang="zh-CN"><p>临界区、管程和路径表达式是信号量沿一个方向发展的产物，它们都为控制共享变量的访问提供了结构化的方式。另一个发展方向是消息传递，可以将其看成对信号量的扩充，既可传送数据，又能实现同步。使用消息传递进行通信和同步时，进程收发消息，不再读写共享变量。进程收到消息就从某个发送进程取得值，从而实现了通信。由于消息发送之后才可能被接收，这两个事件的发生顺序受到了约束，因而也就实现了同步。</p></div></div>

<div class="bilingual-unit"><div lang="en"><p>A message is sent by executing</p></div><div lang="zh-CN"><p>执行下列语句可以发送一条消息：</p></div></div>

```text
send expression_list
    to destination_designator.
```

<div class="bilingual-unit"><div lang="en"><p>The message contains the values of the expressions in expression_list at the time send is executed. The destination_designator gives the programmer control over where the message goes, and hence over which statements can receive it. A message is received by executing</p></div><div lang="zh-CN"><p>消息包含执行 send 时 expression_list 中各表达式的值。程序员借助 destination_designator 控制消息发往何处，从而控制哪些语句可以接收这条消息。执行下列语句可以接收一条消息：</p></div></div>

```text
receive variable_list
    from source_designator
```

<div class="bilingual-unit"><div lang="en"><p>where variable_list is a list of variables. The source designator gives the programmer control over where the message came from, and hence over which statements could have sent it. Receipt of a message causes, first, assignment of the values in the message to the variables in variable_list and, second, subsequent destruction of the message.<sup id="fnref-en-19"><a href="#fn-19">19</a></sup></p></div><div lang="zh-CN"><p>其中 variable_list 是一个变量表。程序员借助 source_designator 控制消息来自何处，从而控制哪些语句可能发送这条消息。收到消息后，首先把消息中的值赋给 variable_list 中的变量，随后销毁消息。<sup id="fnref-zh-19"><a href="#fn-19">19</a></sup></p></div></div>

<div class="bilingual-unit"><div lang="en"><p>Designing message-passing primitives involves making choices about the form and semantics of these general commands. Two main issues must be addressed: How are source and destination designators specified? How is communication synchronized? Common alternative solutions for these issues are described in the next two sections. Then higher level message-passing constructs, semantic issues, and languages based on message passing are discussed.</p></div><div lang="zh-CN"><p>设计消息传递原语需要就这些一般命令的形式和语义作出选择。必须回答两个主要问题：如何指定源指示符和目的指示符？如何对通信进行同步？接下来的两节将分别介绍这些问题常用的几种解法。然后讨论高层消息传递构造、语义问题以及以消息传递为基础的语言。</p></div></div>

<a id="paper-s243"></a>

### 4.1 Specifying Channels of Communication｜4.1 规定通信通道

<div class="bilingual-unit"><div lang="en"><p>Taken together, the destination and source designators define a communications channel. Various schemes have been proposed for naming channels. The simplest channel-naming scheme is for process names to serve as source and destination designators. We refer to this as direct naming. Thus</p></div><div lang="zh-CN"><p>目的指示符和源指示符合在一起定义了一个通信通道。人们提出了多种给通道命名的方案。最简单的通道命名方案是以进程名作为源指示符和目的指示符。我们称之为直接命名。于是，</p></div></div>

```text
send card to executer
```

<div class="bilingual-unit"><div lang="en"><p>sends a message that can be received only by the executer process. Similarly,</p></div><div lang="zh-CN"><p>发送一条只能由 executer 进程接收的消息。类似地，</p></div></div>

```text
receive line from executer
```

<div class="bilingual-unit"><div lang="en"><p>permits receipt only of a message sent by the executer process.</p></div><div lang="zh-CN"><p>只允许接收由 executer 进程发送的消息。</p></div></div>

<div class="bilingual-unit"><div lang="en"><p>Direct naming is easy to implement and to use. It makes it possible for a process to control the times at which it receives messages from each other process. Our simple batch operating system might be programmed using direct naming as shown in Figure 8.</p></div><div lang="zh-CN"><p>直接命名易于实现，也易于使用。它使一个进程可以控制从其他各进程接收消息的时机。采用直接命名，我们的简单批处理操作系统可以如图 8 那样编写。</p></div></div>

```text
program OPSYS;
  process reader;
    var card : cardimage;
    loop
      read card from cardreader;
      send card to executer
      end
    end;

  process executer;
    var card : cardimage;  line : lineimage;
    loop
      receive card from reader;
      process card and generate line;
      send line to printer
      end
    end;

  process printer;
    var line : lineimage;
    loop
      receive line from executer;
      print line on lineprinter
      end
    end
  end.
```

<div class="bilingual-unit bilingual-caption"><div lang="en"><p>Figure 8. Batch operating system with message passing.</p></div><div lang="zh-CN"><p>图 8　使用消息传递的批处理操作系统。</p></div></div>

<div class="bilingual-unit"><div lang="en"><p>The batch operating system also illustrates an important paradigm for process interaction—a pipeline. A pipeline is a collection of concurrent processes in which the output of each process is used as the input to another. Information flows analogously to the way liquid flows in a pipeline. Here, information flows from the reader process to the executer process and then from the executer process to the printer process. Direct naming is particularly well suited for programming pipelines.</p></div><div lang="zh-CN"><p>批处理操作系统还展示了一种重要的进程交互范式——流水线。流水线是一组并发进程，每个进程的输出用作另一个进程的输入。信息的流动类似于液体在管道中流动。这里，信息从 reader 进程流到 executer 进程，再从 executer 进程流到 printer 进程。直接命名特别适合编写流水线。</p></div></div>

<div class="bilingual-unit"><div lang="en"><p>Another important paradigm for process interaction is the client/server relationship. Some server processes render a service to some client processes. A client can request that a service be performed by sending a message to one of these servers. A server repeatedly receives a request for service from a client, performs that service, and (if necessary) returns a completion message to that client.</p></div><div lang="zh-CN"><p>进程交互的另一种重要范式是客户／服务器关系。若干服务器进程向若干客户进程提供服务。客户可以向其中一个服务器发送消息，请求它执行某项服务。服务器反复从客户接收服务请求，执行该项服务，并在必要时向该客户返回一条完成消息。</p></div></div>

<div class="bilingual-unit"><div lang="en"><p>The interaction between an I/O driver process and processes that use it—for example, the lineprinter driver and the printer process in our operating system example—illustrates this paradigm. The lineprinter driver is a server; it repeatedly receives requests to print a line on the printer, starts that I/O operation, and then awaits the interrupt signifying completion of the I/O operation. Depending on the application, it might also send a completion message to the client after the line has been printed.</p></div><div lang="zh-CN"><p>I/O 驱动进程和使用它的进程之间的交互，例如操作系统示例中的行式打印机驱动进程和 printer 进程之间的交互，就体现了这种范式。行式打印机驱动进程是服务器。它反复接收在打印机上打印一行的请求，启动该 I/O 操作，然后等待表示 I/O 操作完成的中断。视应用而定，打印完一行后它也可能向客户发送一条完成消息。</p></div></div>

<div class="bilingual-unit"><div lang="en"><p>Unfortunately, direct naming is not always well suited for client/server interaction. Ideally, the receive in a server should allow receipt of a message from any client. If there is only one client, then direct naming will work well; difficulties arise if there is more than one client because, at the very least, a receive would be required for each. Similarly, if there is more than one server (and all servers are identical), then the send in a client should produce a message that can be received by any server. Again, this cannot be accomplished easily with direct naming. Therefore, a more sophisticated scheme for defining communications channels is required.</p></div><div lang="zh-CN"><p>遗憾的是，直接命名并不总适合客户／服务器交互。理想情况下，服务器中的 receive 应允许接收来自任一客户的消息。若只有一个客户，直接命名会很合适；若有多个客户，困难便出现了，因为至少要为每个客户各写一条 receive。同样，如果有多个服务器（且所有服务器都相同），客户的 send 应产生一条任何服务器都能接收的消息。用直接命名也很难做到这一点。因此，需要一种更复杂的通信通道定义方案。</p></div></div>

<div class="bilingual-unit"><div lang="en"><p>One such scheme is based on the use of global names, sometimes called mailboxes. A mailbox can appear as the destination designator in any process’ send statements and as the source designator in any process’ receive statements. Thus messages sent to a given mailbox can be received by any process that executes a receive naming that mailbox.</p></div><div lang="zh-CN"><p>这样的一种方案以全局名为基础，全局名有时称为信箱。一个信箱可以作为目的指示符出现在任何进程的 send 语句中，也可以作为源指示符出现在任何进程的 receive 语句中。因此，任何执行以给定信箱为源的 receive 的进程，都能接收发往该信箱的消息。</p></div></div>

<div class="bilingual-unit"><div lang="en"><p>This scheme is particularly well suited for programming client/server interactions. Clients send their service requests to a single mailbox; servers receive service requests from that mailbox. Unfortunately, implementing mailboxes can be quite costly without a specialized communications network [Gelernter and Bernstein, 1982]. When a message is sent, it must be relayed to all sites where a receive could be performed on the destination mailbox; then, after a message has been received, all these sites must be notified that the message is no longer available for receipt.</p></div><div lang="zh-CN"><p>这种方案特别适合编写客户／服务器交互。客户将服务请求发送给同一个信箱；服务器从该信箱接收服务请求。遗憾的是，如果没有专门的通信网络，实现信箱的代价可能相当高昂［Gelernter 和 Bernstein，1982］。发送消息时，必须将它转发到所有可能从目的信箱执行 receive 的站点；消息一经接收，又必须通知所有这些站点该消息已不可再接收。</p></div></div>

<div class="bilingual-unit"><div lang="en"><p>The special case of mailboxes, in which a mailbox name can appear as the source designator in receive statements in one process only, does not suffer these implementation difficulties. Such mailboxes are often called ports [Balzer, 1971]. Ports are simple to implement, since all receives that designate a port occur in the same process. Moreover, ports allow a straightforward solution to the multiple-clients/single-server problem. (The multiple-clients/multiple-server problem, however, is not easily solved with ports.)</p></div><div lang="zh-CN"><p>信箱有一种特例：某个信箱名只能在一个进程的 receive 语句中作为源指示符出现。这种特例不存在上述实现困难。这样的信箱通常称为端口［Balzer，1971］。端口的实现很简单，因为指明某端口的所有 receive 都出现在同一进程中。而且，端口使多客户／单服务器问题有了简单直接的解法。（不过，用端口不容易解决多客户／多服务器问题。）</p></div></div>

<div class="bilingual-unit"><div lang="en"><p>To summarize, when direct naming is used, communication is one to one since each communicating process names the other. When port naming is used, communication can be many to one since each port has one receiver but may have many senders. The most general scheme is global naming, which can be many to many. Direct naming and port naming are special cases of global naming; they limit the kinds of interactions that can be programmed directly, but are more efficient to implement.</p></div><div lang="zh-CN"><p>总之，采用直接命名时，通信是一对一的，因为通信双方的每个进程都指明对方的名字。采用端口命名时，通信可以是多对一的，因为每个端口只有一个接收者，却可能有多个发送者。最一般的方案是全局命名，可以是多对多的。直接命名和端口命名都是全局命名的特例；它们限制了能直接编写的交互种类，但实现起来效率更高。</p></div></div>

<div class="bilingual-unit"><div lang="en"><p>Source and destination designators can be fixed at compile time, called static channel naming, or they can be computed at run time, called dynamic channel naming. Although widely used, static naming presents two problems. First, it precludes a program from communicating along channels not known at compile time, and thus limits the program’s ability to exist in a changing environment. For example, this would preclude implementing the I/O redirection or pipelines provided by UNIX [Ritchie and Thompson, 1974].<sup id="fnref-en-20"><a href="#fn-20">20</a></sup> The second problem is this: if a program might ever need access to a channel, it must permanently have the access. In many applications, such as file systems, it is more desirable to allocate communications channels to resources (such as files) dynamically.</p></div><div lang="zh-CN"><p>源指示符和目的指示符可以在编译时固定下来，称为静态通道命名；也可以在运行时计算出来，称为动态通道命名。静态命名虽得到广泛应用，却有两个问题。第一，它使程序无法通过编译时尚不知道的通道进行通信，因而限制了程序在变化的环境中生存的能力。例如，这将使 UNIX 所提供的 I/O 重定向和流水线无法实现［Ritchie 和 Thompson，1974］。<sup id="fnref-zh-20"><a href="#fn-20">20</a></sup> 第二个问题是，如果程序有朝一日可能需要访问某个通道，就必须永久拥有访问权。在文件系统等许多应用中，更可取的做法是动态地向资源（如文件）分配通信通道。</p></div></div>

<div class="bilingual-unit"><div lang="en"><p>To support dynamic channel naming, an underlying, static channel-naming scheme could be augmented by variables that contain source or destination designators. These variables can be viewed as containing capabilities for the communications channel [Baskett et al., 1977; Solomon and Finkel, 1979; Andrews, 1982].</p></div><div lang="zh-CN"><p>为了支持动态通道命名，可以在底层静态通道命名方案上增加一些存放源指示符或目的指示符的变量。这些变量可以看作存放通信通道的权能（capability）［Baskett 等，1977；Solomon 和 Finkel，1979；Andrews，1982］。</p></div></div>

<a id="paper-s263"></a>

### 4.2 Synchronization｜4.2 同步

<div class="bilingual-unit"><div lang="en"><p>Another important property of message-passing statements concerns whether their execution could cause a delay. A statement is nonblocking if its execution never delays its invoker; otherwise the statement is said to be blocking. In some message-passing schemes, messages are buffered between the time they are sent and received. Then, if the buffer is full when a send is executed, there are two options: the send might delay until there is space in the buffer for the message, or the send might return a code to the invoker, indicating that, because the buffer was full, the message could not be sent. Similarly, execution of a receive, when no message that satisfies the source designator is available for receipt, might either cause a delay or terminate with a code, signifying that no message was available.</p></div><div lang="zh-CN"><p>消息传递语句的另一个重要性质与它们的执行能否造成延迟有关。如果语句的执行从不使调用者等待，就称它为非阻塞语句；否则称它为阻塞语句。在一些消息传递方案中，从发送到接收这段时间里，消息被缓存在缓冲区中。这样，如果执行 send 时缓冲区已满，就有两种选择：send 可以等待到缓冲区能容纳这条消息，也可以向调用者返回一个代码，表明由于缓冲区已满，消息无法发送。类似地，若没有满足源指示符要求的消息可供接收，执行 receive 可以引起等待，也可以终止并返回一个代码，表明没有可接收的消息。</p></div></div>

<div class="bilingual-unit"><div lang="en"><p>If the system has an effectively unbounded buffer capacity, then a process is never delayed when executing a send. This is variously called asynchronous message passing and send no-wait. Asynchronous message passing allows a sender to get arbitrarily far ahead of a receiver. Consequently, when a message is received, it contains information about the sender’s state that is not necessarily still its current state. At the other extreme, with no buffering, execution of a send is always delayed until a corresponding<sup id="fnref-en-21"><a href="#fn-21">21</a></sup> receive is executed; then the message is transferred and both proceed. This is called synchronous message passing. When synchronous message passing is used, a message exchange represents a synchronization point in the execution of both the sender and receiver. Therefore, the message received will always correspond to the sender’s current state. Moreover, when the send terminates, the sender can make assertions about the state of the receiver. Between these two extremes is buffered message passing, in which the buffer has finite bounds. Buffered message passing allows the sender to get ahead of the receiver, but not arbitrarily far ahead.</p></div><div lang="zh-CN"><p>如果系统拥有实际上无界的缓冲容量，进程执行 send 时就永远不会等待。这称为异步消息传递，也称为发送不等待（send no-wait）。异步消息传递允许发送者任意超前于接收者。因此，在消息收到时，其中包含的发送者状态信息未必仍反映发送者的当前状态。在另一个极端，若没有缓冲，send 的执行总要等到执行了对应的<sup id="fnref-zh-21"><a href="#fn-21">21</a></sup> receive，随后消息被传送，双方都继续执行。这称为同步消息传递。使用同步消息传递时，一次消息交换就代表发送者与接收者执行过程中的一个同步点。因此，收到的消息总是对应于发送者的当前状态。而且，send 终止时，发送者可以对接收者的状态作出断言。介于这两个极端之间的是有缓冲的消息传递，其缓冲容量有有限的界。有缓冲的消息传递允许发送者超前于接收者，但不能任意超前。</p></div></div>

<div class="bilingual-unit"><div lang="en"><p>The blocking form of the receive statement is the most common, because a receiving process often has nothing else to do while awaiting receipt of a message. However, most languages and operating systems also provide a nonblocking receive or a means to test whether execution of a receive would block. This enables a process to receive all available messages and then select one to process (effectively, to schedule them).</p></div><div lang="zh-CN"><p>receive 语句的阻塞形式最为常见，因为接收进程在等候消息时往往没有其他事情可做。不过，大多数语言和操作系统也提供非阻塞的 receive，或提供用来测试执行 receive 是否会阻塞的手段。这使进程能够接收所有可用的消息，然后选择一条来处理（实际上就是对它们进行调度）。</p></div></div>

<div class="bilingual-unit"><div lang="en"><p>Sometimes, further control over which messages can be received is provided. The statement</p></div><div lang="zh-CN"><p>有时，还提供进一步控制哪些消息可以被接收的手段。语句</p></div></div>

```text
receive variable_list
    from source_designator when B
```

<div class="bilingual-unit"><div lang="en"><p>permits receipt of only those messages that make B true. This allows a process to “peek” at the contents of a delivered message before receiving it. Although this facility is not necessary—a process can always receive and store copies of messages until appropriate to act on them, as shown in the shortest-next-allocator example at the end of this section—the conditional receive makes possible concise solutions to many synchronization problems. Two languages that provide such a facility, PLITS and SR, are described in Section 4.5.</p></div><div lang="zh-CN"><p>只允许接收使 B 为真的消息。这使进程可以在接收一条已投递的消息之前，先“窥看”它的内容。尽管这种功能并非必需——进程总可以先接收消息，保留副本，到适当的时候再处理，正如本节最后的最短作业优先分配器示例所示——但条件接收能够简洁地解决许多同步问题。第 4.5 节将介绍提供这项功能的两种语言 PLITS 和 SR。</p></div></div>

<div class="bilingual-unit"><div lang="en"><p>A blocking receive implicitly implements synchronization between sender and receiver because the receiver is delayed until after the message is sent. To implement such synchronization with nonblocking receive, busy-waiting is required. However, blocking message-passing statements can achieve the same semantic effects as nonblocking ones by using what we shall call selective communications, which is based on Dijkstra’s guarded commands [Dijkstra, 1975].</p></div><div lang="zh-CN"><p>阻塞式 receive 隐式地实现了发送者和接收者之间的同步，因为接收者必须等到消息发送之后。要用非阻塞式 receive 实现这样的同步，就需要忙等。但借助我们称为选择性通信的机制，阻塞式消息传递语句能够取得与非阻塞式语句相同的语义效果。这种机制以 Dijkstra 的守卫命令［Dijkstra，1975］为基础。</p></div></div>

<div class="bilingual-unit"><div lang="en"><p>In a selective-communications statement, a guarded command has the form</p></div><div lang="zh-CN"><p>在选择性通信语句中，守卫命令的形式为</p></div></div>

```text
guard → statement
```

<div class="bilingual-unit"><div lang="en"><p>The guard consists of a Boolean expression, optionally followed by a message-passing statement. The guard succeeds if the Boolean expression is true and executing the message-passing statement would not cause a delay; the guard fails if the Boolean expression is false; the guard (temporarily) neither succeeds nor fails if the Boolean expression is true but the message-passing statement cannot yet be executed without causing delay. The alternative statement</p></div><div lang="zh-CN"><p>守卫由一个布尔表达式和一条可选的、跟在表达式后面的消息传递语句组成。若布尔表达式为真，且执行消息传递语句不会造成延迟，守卫就成功；若布尔表达式为假，守卫就失败；若布尔表达式为真，但消息传递语句目前还不能无延迟地执行，守卫就（暂时）既不成功也不失败。选择语句</p></div></div>

```text
if G1 → S1
[] G2 → S2
   ...
[] Gn → Sn
fi
```

<div class="bilingual-unit"><div lang="en"><p>is executed as follows. If at least one guard succeeds, one of them, Gi, is selected nondeterministically; the message-passing statement in Gi is executed (if present); then Si, the statement following the guard, is executed. If all guards fail, the command aborts. If all guards neither succeed nor fail, execution is delayed until some guard succeeds. (Obviously, deadlock could result.) Execution of the iterative statement is the same as for the alternative statement, except selection and execution of a guarded command is repeated until all guards fail, at which time the iterative statement terminates rather than aborts.</p></div><div lang="zh-CN"><p>按如下方式执行。如果至少有一个守卫成功，就以非确定性方式从中选出一个 Gi，执行 Gi 中的消息传递语句（如果有），然后执行跟在守卫之后的语句 Si。如果所有守卫都失败，命令就异常中止。如果所有守卫都既不成功也不失败，就推迟执行，直到某个守卫成功。（显然，这可能导致死锁。）迭代语句的执行与选择语句相同，区别在于反复选择和执行守卫命令，直到所有守卫都失败，此时迭代语句正常终止。</p></div></div>

<div class="bilingual-unit"><div lang="en"><p>To illustrate the use of selective communications, we implement a buffer process, which stores data produced by a producer process and allows these data to be retrieved by a consumer process:<sup id="fnref-en-22"><a href="#fn-22">22</a></sup></p></div><div lang="zh-CN"><p>为了说明选择性通信的用法，我们实现一个缓冲进程，存储生产者进程产生的数据，并允许消费者进程取出这些数据：<sup id="fnref-zh-22"><a href="#fn-22">22</a></sup></p></div></div>

```text
process buffer;
    var slots : array [0..N−1] of T;
        head, tail : 0..N−1;
        size : 0..N;
    head := 0; tail := 0; size := 0;
    do size<N; receive slots[tail] from producer →
           size := size + 1;
           tail := (tail + 1) mod N
    [] size>0; send slots[head] to consumer →
           size := size − 1;
           head := (head + 1) mod N
    od
    end
```

<div class="bilingual-unit"><div lang="en"><p>The producer and consumer are as follows:</p></div><div lang="zh-CN"><p>生产者和消费者如下：</p></div></div>

```text
process producer;
    var stuff : T;
    loop
        generate stuff;
        send stuff to buffer
        end
    end;

process consumer;
    var stuff : T;
    loop
        receive stuff from buffer;
        use stuff
        end
    end
```

<div class="bilingual-unit"><div lang="en"><p>If send statements cannot appear in guards, selective communication is straightforward to implement. A delayed process determines which Boolean expressions in guards are true, and then awaits arrival of a message that allows execution of the receive in one of these guards. (If the guard did not contain a receive, the process would not be delayed.) If both send and receive statements can appear in guards,<sup id="fnref-en-23"><a href="#fn-23">23</a></sup> implementation is much more costly because a process needs to negotiate with other processes to determine if they can communicate, and these processes could also be in the middle of such a negotiation. For example, three processes could be executing selective-communications statements in which any pair could communicate; the problem is to decide which pair communicates and which one remains delayed. Development of protocols that solve this problem in an efficient and deadlock-free way remains an active research area [Schwartz, 1978; Silberschatz, 1979; Bernstein, 1980; Van de Snepscheut, 1981; Schneider, 1982; Reif and Spirakis, 1982].</p></div><div lang="zh-CN"><p>如果守卫中不能出现 send 语句，选择性通信就容易实现。被推迟的进程确定守卫中的哪些布尔表达式为真，然后等待一条消息到达，使这些守卫之一的 receive 得以执行。（如果守卫不含 receive，进程就不会被推迟。）如果守卫中既能出现 send 语句，又能出现 receive 语句，<sup id="fnref-zh-23"><a href="#fn-23">23</a></sup> 实现代价就大得多，因为进程需要与其他进程协商，确定它们能否通信，而这些进程可能也正在进行类似的协商。例如，三个进程都可能正在执行选择性通信语句，其中任意两个都可以通信。问题在于决定哪两个通信，哪一个继续等待。如何设计高效且不发生死锁的协议来解决这一问题，仍是活跃的研究领域［Schwartz，1978；Silberschatz，1979；Bernstein，1980；Van de Snepscheut，1981；Schneider，1982；Reif 和 Spirakis，1982］。</p></div></div>

<div class="bilingual-unit"><div lang="en"><p>Unfortunately, if send statements are not permitted to appear in guards, programming with blocking send and blocking receive becomes somewhat more complex. In the example above, the buffer process above would be changed to first wait for a message from the consumer requesting data (a receive would appear in the second guard instead of the send) and then to send the data. The difference in the protocol used by this new buffer process when interacting with the consumer and that used when interacting with the producer process is misleading; a producer/consumer relationship is inherently symmetric, and the program should mirror this fact.</p></div><div lang="zh-CN"><p>遗憾的是，如果不允许 send 语句出现在守卫中，使用阻塞式 send 和阻塞式 receive 编程就会稍显复杂。在上例中，缓冲进程需要改为先等待消费者请求数据的消息（第二个守卫中将用 receive 代替 send），然后再发送数据。这个新的缓冲进程与消费者交互时所用的协议，同它与生产者进程交互时所用的协议有所不同，这会使人误解。生产者与消费者之间的关系本来是对称的，程序也应反映这一事实。</p></div></div>

<div class="bilingual-unit"><div lang="en"><p>Some process relationships are inherently asymmetric. In client/server interactions, the server often takes different actions in response to different kinds of client requests. For example, a shortest-job-next allocator (see Section 3.4.1) that receives “allocation” requests on a request_port and “release” requests on a release_port can be programmed using message passing as follows:</p></div><div lang="zh-CN"><p>有些进程之间的关系本来就是非对称的。在客户／服务器交互中，服务器常常根据客户请求的种类采取不同的动作。例如，最短作业优先分配器（见第 3.4.1 节）在 request_port 上接收“分配”请求，在 release_port 上接收“释放”请求，可以用消息传递编写如下：</p></div></div>

```text
process shortest_next_allocator;
    var free : Boolean;
        time : integer;
        client_id : process_id;
        declarations of a priority queue and other local variables;
    free := true;
    do true; receive (time, client_id) from request_port →
           if free →
                  free := false;
                  send allocation to client_id
           [] not free →
                  save client_id on priority queue ordered by time
           fi
    [] not free; receive release from release_port →
           if not priority queue empty →
                  remove client_id with smallest time from queue;
                  send allocation to client_id
           [] priority queue empty →
                  free := true
           fi
    od
end
```

<div class="bilingual-unit"><div lang="en"><p>A client makes a request by executing</p></div><div lang="zh-CN"><p>客户执行下列语句发出请求</p></div></div>

```text
send (time, my_id) to request_port;
receive allocation
    from shortest_next_allocator
```

<div class="bilingual-unit"><div lang="en"><p>and indicates that it has finished using the resource by executing</p></div><div lang="zh-CN"><p>并执行下列语句表示自己已用完资源</p></div></div>

```text
send release to release_port
```

<a id="paper-s291"></a>

### 4.3 Higher Level Message-Passing Constructs｜4.3 高层消息传递构造

#### 4.3.1 Remote Procedure Call｜4.3.1 远程过程调用

<div class="bilingual-unit"><div lang="en"><p>The primitives of the previous section are sufficient to program any type of process interaction using message passing. To program client/server interactions, however, both the client and server execute two message-passing statements: the client a send followed by a receive, and the server a receive followed by a send. Because this type of interaction is very common, higher level statements that directly support it have been proposed. These are termed remote procedure call statements because of the interface that they present: a client “calls” a procedure that is executed on a potentially remote machine by a server.</p></div><div lang="zh-CN"><p>用上一节的原语足以通过消息传递编写任何类型的进程交互程序。不过，编写客户／服务器交互程序时，客户和服务器都要执行两条消息传递语句：客户先 send 后 receive，服务器先 receive 后 send。这种交互十分常见，因此人们提出了直接支持它的高层语句。根据它们提供的接口，这些语句称为远程过程调用语句：客户“调用”一个过程，而该过程由服务器在一台可能位于远处的机器上执行。</p></div></div>

<div class="bilingual-unit"><div lang="en"><p>When remote procedure calls are used, a client interacts with a server by means of a call statement. This statement has a form similar to that used for a procedure call in a sequential language:</p></div><div lang="zh-CN"><p>使用远程过程调用时，客户通过 call 语句与服务器交互。这条语句的形式与顺序语言中的过程调用相似：</p></div></div>

```text
call service(value_args; result_args)
```

<div class="bilingual-unit"><div lang="en"><p>The service is really the name of a channel. If direct naming is used, service designates the server process; if port or mailbox naming is used, service might designate the kind of service requested. Remote call is executed as follows: the value arguments are sent to the appropriate server, and the calling process delays until both the service has been performed and the results have been returned and assigned to the result arguments. Thus such a call could be translated into a send, immediately followed by a receive. Note that the client cannot forget to wait for the results of a requested service.</p></div><div lang="zh-CN"><p>其中 service 实际上是一个通道的名字。采用直接命名时，service 指定服务器进程；采用端口或信箱命名时，service 可以指定所请求的服务种类。远程调用按以下方式执行：把传值实参发给相应的服务器，调用进程一直等待，直到服务执行完毕、结果返回并赋给结果实参。因此，这种调用可翻译为一条 send，紧跟一条 receive。注意，客户不可能忘记等待所请求服务的结果。</p></div></div>

<div class="bilingual-unit"><div lang="en"><p>There are two basic approaches to specifying the server side of a remote procedure call. In the first, the remote procedure is a declaration, like a procedure in a sequential language:<sup id="fnref-en-24"><a href="#fn-24">24</a></sup></p></div><div lang="zh-CN"><p>规定远程过程调用的服务器一侧有两种基本方法。第一种方法把远程过程写成一个声明，就像顺序语言中的过程：<sup id="fnref-zh-24"><a href="#fn-24">24</a></sup></p></div></div>

```text
remote procedure service
    (in value_parameters;
     out result_parameters)
    body
end
```

<div class="bilingual-unit"><div lang="en"><p>However, such a procedure declaration is implemented as a process. This process, the server, awaits receipt of a message containing value arguments from some calling process, assigns them to the value parameters, executes its body, and then returns a reply message containing the values of the result parameters. Note that even if there are no value or result parameters, the synchronization resulting from the implicit send and receive occurs. A remote procedure declaration can be implemented as a single process that repeatedly loops [Andrews, 1982], in which case calls to the same remote procedure would execute sequentially. Alternatively, a new process can be created for each execution of call [Brinch Hansen, 1978; Cook, 1980; Liskov and Scheifler, 1982]; these could execute concurrently, meaning that the different instances of the server might need to synchronize if they share variables.</p></div><div lang="zh-CN"><p>不过，这样的过程声明是作为一个进程实现的。这个进程，即服务器，等待从某个调用进程接收一条含有传值实参的消息，将它们赋给传值形参，执行过程体，然后返回一条含有结果形参值的应答消息。注意，即使没有传值形参或结果形参，隐式的 send 和 receive 仍然会产生同步作用。远程过程声明可以实现为一个反复循环的进程［Andrews，1982］，此时对同一远程过程的调用就会顺序执行。也可以在每次执行 call 时创建一个新进程［Brinch Hansen，1978；Cook，1980；Liskov 和 Scheifler，1982］。这些进程能够并发执行，这意味着，如果服务器的不同实例共享变量，就可能需要同步。</p></div></div>

<div class="bilingual-unit"><div lang="en"><p>In the second approach to specifying the server side, the remote procedure is a statement, which can be placed anywhere any other statement can be placed. Such a statement has the general form</p></div><div lang="zh-CN"><p>规定服务器一侧的第二种方法把远程过程写成一条语句，可放在任何允许出现其他语句的地方。这种语句的一般形式是</p></div></div>

```text
accept service(in value_parameters;
               out result_parameters) → body
```

<div class="bilingual-unit"><div lang="en"><p>Execution of this statement delays the server until a message resulting from a call to the service has arrived. Then the body is executed, using the values of the value parameters and any other variables accessible in the scope of the statement. Upon termination, a reply message, containing the values of the result parameters, is sent to the calling process. The server then continues execution.<sup id="fnref-en-25"><a href="#fn-25">25</a></sup></p></div><div lang="zh-CN"><p>执行该语句会使服务器等待，直到因调用该服务而发出的消息到达。随后，使用传值形参的值和该语句作用域中可访问的其他变量的值执行语句体。执行完毕后，给调用进程发送一条包含结果形参值的应答消息，然后服务器继续执行。<sup id="fnref-zh-25"><a href="#fn-25">25</a></sup></p></div></div>

<div class="bilingual-unit"><div lang="en"><p>When accept or similar statements are used to specify the server side, remote procedure call is called a rendezvous [Department of Defense, 1981] because the client and server “meet” for the duration of the execution of the body of the accept statement and then go their separate ways. One advantage of the rendezvous approach is that client calls may be serviced at times of the server’s choosing; accept statements, for example, can be interleaved or nested. A second advantage is that the server can achieve different effects for calls to the same service by using more than one accept statement, each with a different body. (For example, the first accept of a service might perform initialization.) The final, and most important, advantage is that the server can provide more than one kind of service. In particular, accept is often combined with selective communications to enable a server to wait for and select one of several requests to service [U. S. Department of Defense, 1981; Andrews, 1981]. This is illustrated in the following implementation of the bounded buffer:</p></div><div lang="zh-CN"><p>用 accept 或类似语句规定服务器一侧时，远程过程调用称为会合［国防部，1981］，因为在 accept 语句体执行期间，客户和服务器“碰面”，然后各走各的路。会合方法的一个优点是服务器可以自行选择为客户调用提供服务的时机。例如，accept 语句可以交错或嵌套。第二个优点是，通过使用多条语句体不同的 accept 语句，服务器可以对同一服务的调用产生不同的效果。（例如，第一次接受某项服务的调用时可进行初始化。）最后一个也是最重要的优点，是服务器可以提供多种服务。尤其是，常把 accept 同选择性通信结合起来，使服务器可以等待若干请求并选择其中一个加以处理［美国国防部，1981；Andrews，1981］。下面用有界缓冲区的实现来说明这一点：</p></div></div>

```text
process buffer;
    var slots : array [0..N−1] of T;
        head, tail : 0..N−1;
        size : 0..N;

    head := 0; tail := 0; size := 0;
    do size<N; accept deposit(in value : T) →
           slots[tail] := value;
           size := size + 1;
           tail := (tail + 1) mod N
    [] size>0; accept fetch(out value : T) →
           value := slots[head];
           size := size − 1;
           head := (head + 1) mod N
    od
    end.
```

<div class="bilingual-unit"><div lang="en"><p>The buffer process implements two operations: deposit and fetch. The first is invoked by a producer by executing</p></div><div lang="zh-CN"><p>缓冲进程实现两个操作：deposit 和 fetch。生产者执行以下语句调用前一个操作</p></div></div>

```text
call deposit (stuff)
```

<div class="bilingual-unit"><div lang="en"><p>The second is invoked by a consumer by executing</p></div><div lang="zh-CN"><p>消费者执行以下语句调用后一个操作</p></div></div>

```text
call fetch (stuff)
```

<div class="bilingual-unit"><div lang="en"><p>Note that deposit and fetch are handled by the buffer process in a symmetric manner, even though send statements do not appear in guards, because remote procedure calls always involve two messages, one in each direction. Note also that buffer can be used by multiple producers and multiple consumers.</p></div><div lang="zh-CN"><p>注意，尽管守卫中没有 send 语句，缓冲进程仍以对称的方式处理 deposit 和 fetch，因为远程过程调用总是涉及两条消息，每个方向各一条。还要注意，多个生产者和多个消费者可以共用 buffer。</p></div></div>

<div class="bilingual-unit"><div lang="en"><p>Although remote procedure call is a useful, high-level mechanism for client/server interactions, not all such interactions can be directly programmed by using it. For example, the shortest_next_allocator of the previous section still requires two client/server exchanges to service allocation requests because the allocator must look at the parameters of a request in order to decide if the request should be delayed. Thus the client must use one operation to transmit the request arguments and another to wait for an allocation. If there are a small number of different scheduling priorities, this can be overcome by associating a different server operation with each priority level. Ada [U. S. Department of Defense, 1981] supports this nicely by means of arrays of operations. In general, however, a mechanism is required to enable a server to accept a call that minimizes some function of the parameters of the called operation. SR [Andrews, 1981] includes such a mechanism (see Section 4.5.4).</p></div><div lang="zh-CN"><p>虽然远程过程调用是客户／服务器交互的一种有用的高层机制，却无法直接用它编写所有这类交互。例如，上一节的 shortest_next_allocator 仍然需要两次客户／服务器交换才能处理分配请求，因为分配器必须查看请求的参数，才能决定是否应当推迟该请求。因此，客户必须用一个操作传递请求实参，再用另一个操作等待分配。如果调度优先级只有少数几种，可以为每个优先级关联不同的服务器操作来解决这一问题。Ada［美国国防部，1981］通过操作数组很好地支持了这种做法。但在一般情况下，需要一种机制，让服务器能在针对被调用操作的参数定义的某个函数取最小值时，选中并接受对应的调用。SR［Andrews，1981］就有这样一种机制（见第 4.5.4 节）。</p></div></div>

#### 4.3.2 Atomic Transactions｜4.3.2 原子事务

<div class="bilingual-unit"><div lang="en"><p>An often-cited advantage of multiple-processor systems is that they can be made resilient to failures. Designing programs that exhibit this fault tolerance is not a simple matter. While a discussion of how to design fault-tolerant programs is beyond the scope of this survey, we comment briefly on how fault-tolerance issues have affected the design of higher level message-passing statements.<sup id="fnref-en-26"><a href="#fn-26">26</a></sup></p></div><div lang="zh-CN"><p>人们经常提到多处理器系统的一个优点，即可以使这类系统具有抵御故障的能力。设计出具有这种容错能力的程序并不简单。如何设计容错程序超出了本综述的范围，这里只简要谈谈容错问题对高层消息传递语句设计的影响。<sup id="fnref-zh-26"><a href="#fn-26">26</a></sup></p></div></div>

<div class="bilingual-unit"><div lang="en"><p>Remote procedure call provides a clean way to program client/server interactions. Ideally, we would like a remote call, like a procedure call in a sequential programming notation, to have exactly once semantics: each remote call should terminate only after the named remote procedure has been executed exactly once by the server [Nelson, 1981; Spector, 1982]. Unfortunately, a failure may mean that a client is forever delayed awaiting the response to a remote call. This might occur if</p></div><div lang="zh-CN"><p>远程过程调用为编写客户／服务器交互程序提供了简洁的方式。理想情况下，我们希望远程调用像顺序程序设计记法中的过程调用那样，具有恰好一次语义：每次远程调用都应当在服务器将指定的远程过程恰好执行一次之后才终止［Nelson，1981；Spector，1982］。遗憾的是，故障可能使客户永远等不到远程调用的响应。以下几种情况都可能造成这种结果：</p></div></div>

<div class="bilingual-unit"><div lang="en"><p>(i) the message signifying the remote procedure invocation is lost by the network, or</p></div><div lang="zh-CN"><p>（i）网络丢失了表示调用远程过程的消息，或</p></div></div>

<div class="bilingual-unit"><div lang="en"><p>(ii) the reply message is lost, or</p></div><div lang="zh-CN"><p>（ii）应答消息丢失，或</p></div></div>

<div class="bilingual-unit"><div lang="en"><p>(iii) the server crashes during execution of the remote procedure (but before the reply message is sent).</p></div><div lang="zh-CN"><p>（iii）服务器在执行远程过程期间（但在应答消息发出之前）崩溃。</p></div></div>

<div class="bilingual-unit"><div lang="en"><p>This difficulty can be overcome by attaching a time-out interval to the remote call; if no response is received by the client before the time-out interval expires, the client presumes that the server has failed and takes some action.</p></div><div lang="zh-CN"><p>为远程调用附上一个超时间隔就能克服这个困难。如果在超时时间到期前客户没有收到响应，就假定服务器已发生故障并采取某种行动。</p></div></div>

<div class="bilingual-unit"><div lang="en"><p>Deciding what action to take after a detected failure can be difficult. In Case (i) above, the correct action would be to retransmit the message. In Case (ii), however, retransmittal would cause a second execution of the remote procedure body. This is undesirable unless the procedure is idempotent, meaning that the repeated execution has the same effect as a single execution. Finally, the correct action in Case (iii) would depend on exactly how much of the remote procedure body was executed, what parts of the computation were lost, what parts must be undone, etc. In some cases, this could be handled by saving state information, called checkpoints, and programming special recovery actions. A more general solution would be to view execution of a remote procedure in terms of atomic transactions.</p></div><div lang="zh-CN"><p>检测到故障之后，决定采取什么行动可能很困难。在上述情况（i）中，正确的做法是重发消息。但是在情况（ii）中，重发会使远程过程体执行第二次。除非该过程是幂等的，即反复执行和执行一次的效果相同，否则这并不是我们想要的。最后，在情况（iii）中，正确的做法将取决于远程过程体到底执行了多少、计算的哪些部分已经丢失、哪些部分必须撤销，等等。有些情况下，可以通过保存称为检查点的状态信息，并编写专门的恢复动作来处理。更一般的解法是从原子事务的角度来看待远程过程的执行。</p></div></div>

<div class="bilingual-unit"><div lang="en"><p>An atomic transaction [Lomet, 1977; Reed, 1979; Lampson, 1981] is an all-or-nothing computation—either it installs a complete collection of changes to some variables or it installs no changes, even if interrupted by a failure. Moreover, atomic transactions are assumed to be indivisible in the sense that partial execution of an atomic transaction is not visible to any concurrently executing atomic transaction. The first attribute is called failure atomicity, and the second synchronization atomicity.</p></div><div lang="zh-CN"><p>原子事务［Lomet，1977；Reed，1979；Lampson，1981］是一种全有或全无的计算：即使因故障而中断，它也要么把对某些变量的一整组修改全部落实，要么不落实任何修改。此外，假设原子事务不可分割，即一个原子事务的部分执行对与它并发执行的任何原子事务都不可见。第一个属性称为故障原子性，第二个称为同步原子性。</p></div></div>

<div class="bilingual-unit"><div lang="en"><p>Given atomic transactions, it is possible to construct a remote procedure call mechanism with at most once semantics—receipt of a reply message means that the remote procedure was executed exactly once, and failure to receive a reply message means the remote procedure invocation had no (permanent) effect [Liskov and Scheifler, 1982; Spector, 1982]. This is done by making execution of a remote procedure an atomic transaction that is allowed to “commit” only after the reply has ben received by the client. In some circumstances, even more complex mechanisms are useful. For example, when nested remote calls occur, failure while executing a higher level call should cause the effects of lower level (i.e., nested) calls to be undone, even if those calls have already completed [Liskov and Scheifler, 1982].</p></div><div lang="zh-CN"><p>有了原子事务，就可以构造具有至多一次语义的远程过程调用机制：收到应答消息意味着远程过程恰好执行了一次，没收到应答消息意味着这次远程过程调用没有产生任何（永久的）影响［Liskov 和 Scheifler，1982；Spector，1982］。做法是将远程过程的执行作为一个原子事务，只允许它在客户收到应答之后才“提交”。在某些情况下，更复杂的机制也很有用。例如，出现嵌套远程调用时，如果在执行较高层调用期间发生故障，就应撤销较低层（即被嵌套的）调用所产生的影响，即使这些调用已经完成［Liskov 和 Scheifler，1982］。</p></div></div>

<div class="bilingual-unit"><div lang="en"><p>The main consideration in the design of these mechanisms is that may it not be possible for a process to see system data in an inconsistent state following partial execution of a remote procedure. The use of atomic transactions is one way to do this, but it is quite expensive [Lampson and Sturgis, 1979; Liskov, 1981]. Other techniques to ensure the invisibility of inconsistent states have been proposed [Lynch, 1981; Schlichting and Schneider, 1981], and this remains an active area of research.</p></div><div lang="zh-CN"><p>设计这些机制时，主要考虑的是不能让进程看到远程过程只执行了一部分之后系统数据的不一致状态。使用原子事务是实现这一点的一种方法，但代价很高［Lampson 和 Sturgis，1979；Liskov，1981］。人们还提出了其他确保不一致状态不可见的技术［Lynch，1981；Schlichting 和 Schneider，1981］，这仍是一个活跃的研究领域。</p></div></div>

<a id="paper-s325"></a>

### 4.4 An Axiomatic View of Message Passing｜4.4 消息传递的公理化观点

<div class="bilingual-unit"><div lang="en"><p>When message passing is used for communication and synchronization, processes usually do not share variables. Nonetheless, interference can still arise. In order to prove that a collection of processes achieves a common goal, it is usually necessary to make assertions in one process about the state of others. Processes learn about each other’s state by exchanging messages. In particular, receipt of a message not only causes the transfer of values from sender to receiver but also facilitates the “transfer” of a predicate. This allows the receiver to make assertions about the state of the sender, such as about how far the sender has progressed in its computation. Clearly, subsequent execution by the sender might invalidate such an assertion. Thus it is possible for the sender to interfere with an assertion in the receiver.</p></div><div lang="zh-CN"><p>用消息传递进行通信和同步时，进程通常不共享变量。尽管如此，仍然可能发生干扰。为了证明一组进程能达到共同目标，通常需要在一个进程中对其他进程的状态作出断言。进程通过交换消息了解彼此的状态。尤其是，接收消息不仅使值从发送者传送到接收者，还有助于“传递”一个谓词。这使接收者能够对发送者的状态作出断言，例如发送者的计算已进行到什么程度。显然，发送者随后的执行可能使这样的断言失效。因此，发送者有可能干扰接收者中的断言。</p></div></div>

<div class="bilingual-unit"><div lang="en"><p>It turns out that two distinct kinds of interference must be considered when message passing is used [Schlichting and Schneider, 1982a]. The first is similar to that occurring when shared variables are used: assertions made in one process about the state of another must not be invalidated by concurrent execution. The second form of interference arises only when asynchronous or buffered message passing is used. If a sender “transfers” a predicate with a message, the “transferred” predicate must be true when the message is received: receipt of a message reveals information about the state of the sender at the time that the message was sent, which is not necessarily the sender’s current state.</p></div><div lang="zh-CN"><p>事实表明，使用消息传递时必须考虑两种不同的干扰［Schlichting 和 Schneider，1982a］。第一种与使用共享变量时发生的干扰相似：一个进程对另一个进程状态作出的断言，不能因并发执行而失效。第二种干扰仅在使用异步或带缓冲的消息传递时出现。如果发送者随消息“传递”一个谓词，那么收到消息时，被“传递”的谓词必须为真，而接收消息所揭示的是发送者发出消息时的状态信息，这未必是发送者当前的状态。</p></div></div>

<div class="bilingual-unit"><div lang="en"><p>The second type of interference is not possible when synchronous message passing is used, because, after sending a message, the sender does not progress until the message has been received. This is a good reason to prefer the use of synchronous send over asynchronous send (and to prefer synchronous send for sending the reply message in a remote procedure body). One often hears the argument that asynchronous send does not restrict parallelism as much as synchronous send and so it is preferable. However, the amount of parallelism that can be exhibited by a program is determined by program structure and not by choice of communications primitives. For example, addition of an intervening buffer process allows the sender to be executed concurrently with the receiving process. Choosing a communications primitive merely establishes whether the programmer will have to do the additional work (of defining more processes) to allow a high degree of parallel activity or will have to do additional work (of using the primitives in a highly disciplined way) to control the amount of parallelism. Nevertheless, a variety of “safe” uses of asynchronous message passing have been identified: the “transfer” of monotonic predicates and the use of “acknowledgment” protocols, for example. These schemes are studied in Schlichting and Schneider [1982b], where they are shown to follow directly from simple techniques to avoid the second kind of interference.</p></div><div lang="zh-CN"><p>使用同步消息传递时，不可能产生第二种干扰，因为发送者发出消息后，要等消息被接收才继续前进。这是优先选用同步 send 而非异步 send 的一个充分理由（也是在远程过程体中优先使用同步 send 发送应答消息的理由）。人们常说，异步 send 对并行性的限制不如同步 send 那么多，因而更好。然而，程序能表现出的并行程度取决于程序结构，与通信原语的选择无关。例如，加入一个中间缓冲进程，就能让发送者与接收进程并发执行。选择通信原语所决定的，无非是程序员要多做一些工作（定义更多进程）来允许高度并行的活动，还是要多做一些工作（严格按规程使用原语）来控制并行程度。尽管如此，人们已经找到了异步消息传递的多种“安全”用法，例如“传递”单调谓词和使用“确认”协议。Schlichting 和 Schneider［1982b］研究了这些方案，并表明从避免第二种干扰的简单技术就可以直接推导出它们。</p></div></div>

<div class="bilingual-unit"><div lang="en"><p>Formal proof techniques for various types of message-passing primitives have been developed. Axioms for buffered, asynchronous message passing were first proposed in connection with Gypsy [Good et al., 1979]. Several people have developed proof systems for synchronous message-passing statements—in particular the input and output commands in CSP [Apt et al., 1980; Cousot and Cousot, 1980; Levin and Gries, 1981; Misra and Chandy, 1981; Soundararajan, 1981; Lamport and Schneider, 1982; Schlichting and Schneider, 1982a]. Also, several people have developed proof rules for asynchronous message passing [Misra et al., 1982; Schlichting and Schneider, 1982b], and proof rules for remote procedures and rendezvous [Barringer and Mearns, 1982; Gerth, 1982; Gerth et al., 1982; Schlichting and Schneider, 1982a].</p></div><div lang="zh-CN"><p>针对各种消息传递原语，已有相应的形式化证明技术。带缓冲的异步消息传递的公理最早是结合 Gypsy 提出的［Good 等，1979］。多人为同步消息传递语句，特别是 CSP 中的输入和输出命令，建立了证明系统［Apt 等，1980；Cousot 和 Cousot，1980；Levin 和 Gries，1981；Misra 和 Chandy，1981；Soundararajan，1981；Lamport 和 Schneider，1982；Schlichting 和 Schneider，1982a］。另外，也有多人提出了异步消息传递的证明规则［Misra 等，1982；Schlichting 和 Schneider，1982b］以及远程过程与会合的证明规则［Barringer 和 Mearns，1982；Gerth，1982；Gerth 等，1982；Schlichting 和 Schneider，1982a］。</p></div></div>

<a id="paper-s330"></a>

### 4.5 Programming Notations Based on Message Passing｜4.5 基于消息传递的程序设计记法

<div class="bilingual-unit"><div lang="en"><p>A large number of concurrent programming languages have been proposed that use message passing for communication and synchronization. This should not be too surprising; because the two major message-passing design issues—channel naming and synchronization—are orthogonal, the various alternatives for each can be combined in many ways. In the following, we summarize the important characteristics of four languages: CSP, PLITS, Ada, and SR. Each is well documented in the literature and was innovative in some regard. Also, each reflects a different combination of the two design alternatives. Some other languages that have been influential—Gypsy, Distributed Processes, StarMod and Argus—are then briefly discussed.</p></div><div lang="zh-CN"><p>人们已提出大量使用消息传递来进行通信和同步的并发程序设计语言。这并不太令人意外，因为消息传递的两个主要设计问题——通道命名和同步——相互正交，各自的备选方案可以有许多种组合方式。下面我们概述 CSP、PLITS、Ada 和 SR 四种语言的重要特征。每种语言在文献中都有详尽的记述，在某些方面也都有创新。此外，每种语言都体现了这两方面设计选择的不同组合。随后还会简要讨论其他几种有影响的语言——Gypsy、Distributed Processes、StarMod 和 Argus。</p></div></div>

#### 4.5.1 Communicating Sequential Processes｜4.5.1 通信顺序进程

<div class="bilingual-unit"><div lang="en"><p>Communicating Sequential Processes (CSP) [Hoare, 1978] is a programming notation based on synchronous message passing and selective communications. The concepts embodied in CSP have greatly influenced subsequent work in concurrent programming language design and the design of distributed programs.</p></div><div lang="zh-CN"><p>通信顺序进程（CSP）［Hoare，1978］是一种以同步消息传递和选择性通信为基础的程序设计记法。CSP 所体现的概念对后来并发程序设计语言的设计和分布式程序的设计都产生了很大影响。</p></div></div>

<div class="bilingual-unit"><div lang="en"><p>In CSP, processes are denoted by a variant of the cobegin statement. Processes may share read-only variables, but use input/output commands for synchronization and communication. Direct (and static) channel naming is used and message passing is synchronous.</p></div><div lang="zh-CN"><p>在 CSP 中，进程由 cobegin 语句的一种变体表示。进程可以共享只读变量，但使用输入／输出命令进行同步和通信。通道采用直接（且静态的）命名，消息传递是同步的。</p></div></div>

<div class="bilingual-unit"><div lang="en"><p>An output command in CSP has the form</p></div><div lang="zh-CN"><p>CSP 中的输出命令具有以下形式</p></div></div>

```text
destination!expression
```

<div class="bilingual-unit"><div lang="en"><p>where destination is a process name and expression is a simple or structured value. An input command has the form</p></div><div lang="zh-CN"><p>其中 destination 是进程名，expression 是简单值或结构化的值。输入命令具有以下形式</p></div></div>

```text
source?target
```

<div class="bilingual-unit"><div lang="en"><p>where source is a process name and target is a simple or structured variable local to the process containing the input command. The commands</p></div><div lang="zh-CN"><p>其中 source 是进程名，target 是包含输入命令的进程的局部变量，可以是简单变量或结构化变量。以下命令</p></div></div>

```text
Pr!expression
```

<div class="bilingual-unit"><div lang="en"><p>in process Ps and</p></div><div lang="zh-CN"><p>位于进程 Ps 中，而命令</p></div></div>

```text
Ps?target
```

<div class="bilingual-unit"><div lang="en"><p>in process Pr match if target and expression have the same type. Two processes communicate if they execute a matching pair of input/output commands. The result of communication is that the expression’s value is assigned to the target variable; both processes then proceed independently and concurrently.</p></div><div lang="zh-CN"><p>位于进程 Pr 中。如果 target 和 expression 的类型相同，这两条命令就匹配。两个进程执行一对相匹配的输入／输出命令时就会通信。通信的结果是把表达式的值赋给目标变量，随后两个进程彼此独立地并发继续执行。</p></div></div>

<div class="bilingual-unit"><div lang="en"><p>A restricted form of selective communications statement is supported by CSP. Input commands can appear in guards of alternative and iterative statements, but output commands may not. This allows an efficient implementation, but makes certain kinds of process interaction awkward to express, as was discussed in Section 4.2.</p></div><div lang="zh-CN"><p>CSP 支持一种受限的选择性通信语句。在选择语句和迭代语句的守卫中可以出现输入命令，但不能出现输出命令。这样做可以高效实现，不过正如第 4.2 节所讨论的，有些进程交互表达起来就不太方便了。</p></div></div>

<div class="bilingual-unit"><div lang="en"><p>By combining communication commands with alternative and iterative statements, CSP provides a powerful mechanism for programming process interaction. Its strength is that it is based on a simple idea—input/output commands—that is carefully integrated with a few other mechanisms. CSP is not a complete concurrent programming language, nor was it intended to be. For example, static direct naming is often awkward to use. Fortunately, this deficiency is easily overcome by using ports; how to do so was discussed briefly by Hoare [Hoare, 1978] and is described in detail by Kieburtz and Silberschatz [1979]. Recently, two languages based on CSP have also been described [Jazayeri et al., 1980; Roper and Barter, 1981].</p></div><div lang="zh-CN"><p>通过将通信命令同选择和迭代语句结合起来，CSP 为编写进程交互程序提供了一种强有力的机制。它的长处在于以一个简单的思想——输入／输出命令——为基础，把它同少数其他机制仔细地结合在一起。CSP 并非完整的并发程序设计语言，原本也没有这样的打算。例如，静态直接命名用起来往往不太方便。好在使用端口就能很容易地克服这一缺点。Hoare［Hoare，1978］简要讨论过这种做法，Kieburtz 和 Silberschatz［1979］作了详细描述。最近也有文献介绍了两种基于 CSP 的语言［Jazayeri 等，1980；Roper 和 Barter，1981］。</p></div></div>

#### 4.5.2 PLITS｜4.5.2 PLITS

<div class="bilingual-unit"><div lang="en"><p>PLITS, an acronym for “Programming Language In The Sky,” was developed at the University of Rochester [Feldman, 1979]. The design of PLITS is based on the premise that it is inherently difficult to combine a high degree of parallelism with data sharing and therefore message passing is the appropriate means for process interaction in a distributed system. Part of an ongoing research project in programming language design and distributed computation, PLITS is being used to program applications that are executed on Rochester’s Intelligent Gateway (RIG) computer network [Ball et al., 1976].</p></div><div lang="zh-CN"><p>PLITS 是“Programming Language In The Sky”的首字母缩写，由罗切斯特大学开发［Feldman，1979］。PLITS 的设计基于这样一个前提：高度并行与数据共享本就难以结合，因此消息传递是分布式系统中进行进程交互的适当手段。作为一项正在进行的程序设计语言设计与分布式计算研究计划的一部分，PLITS 正被用于编写在罗切斯特智能网关（RIG）计算机网络上执行的应用程序［Ball 等，1976］。</p></div></div>

<div class="bilingual-unit"><div lang="en"><p>A PLITS program consists of a number of modules; active modules are processes. Message passing is the sole means for intermodule interaction. So as not to restrict parallelism, message passing is asynchronous. A module sends a message containing the values of some expressions to a module modname by executing</p></div><div lang="zh-CN"><p>PLITS 程序由若干模块组成，活动的模块就是进程。消息传递是模块间交互的唯一手段。为了不限制并行性，消息传递是异步的。一个模块执行下列语句，就能向模块 modname 发送一条含有若干表达式的值的消息</p></div></div>

```text
send expressions to modname [about key]
```

<div class="bilingual-unit"><div lang="en"><p>The “about key” phrase is optional. If included, it attaches an identifying transaction key to the message. This key can then be used to identify the message uniquely, or the same key can be attached to several different messages to allow messages to be grouped.</p></div><div lang="zh-CN"><p>“about key”短语是可选的。若包含它，消息上就附有一个起标识作用的事务键。可以用这个键唯一地标识消息，也可以给若干不同的消息附上相同的键，以便对消息分组。</p></div></div>

<div class="bilingual-unit"><div lang="en"><p>A module receives messages by executing</p></div><div lang="zh-CN"><p>模块通过执行以下语句接收消息</p></div></div>

```text
receive variables [from modname]
                  [about key]
```

<div class="bilingual-unit"><div lang="en"><p>If the last two phrases are omitted, execution of receive delays the executing module until the arrival of any message. If the phrase “from modname” is included, execution is delayed until a message from the named module arrives. Finally, if the phrase “about key” is included, the module is delayed until a message with the indicated transaction key has arrived.</p></div><div lang="zh-CN"><p>如果省略最后两个短语，执行 receive 就使执行模块等待，直到有任何一条消息到达。如果包含“from modname”短语，就推迟执行，直到来自指定模块的消息到达。最后，如果包含“about key”短语，模块就等待，直到一条带有指定事务键的消息到达。</p></div></div>

<div class="bilingual-unit"><div lang="en"><p>By combining the options in send and receive in different ways, a programmer can exert a variety of controls over communication. When both the sending and receiving modules name each other, communication is direct. The effect of port naming is realized by having a receiving module not name the source module. Finally, the use of transaction keys allows the receiver to select a particular kind of message; this provides a facility almost as powerful as attaching “when B” to a receive statement.</p></div><div lang="zh-CN"><p>程序员可以把 send 和 receive 中的选项以不同方式组合起来，对通信进行各种控制。当发送和接收模块彼此指名时，通信就是直接的。让接收模块不指明源模块，就能实现端口命名的效果。最后，使用事务键允许接收者选择某种特定的消息，这项功能几乎和在 receive 语句上附加“when B”一样强大。</p></div></div>

<div class="bilingual-unit"><div lang="en"><p>In PLITS, execution of receive can cause blocking. PLITS also provides primitives to test whether messages with certain field values or transaction keys are available for receipt; this enables a process to avoid blocking when there is no message available.</p></div><div lang="zh-CN"><p>在 PLITS 中，执行 receive 可以造成阻塞。PLITS 还提供原语，用以测试是否有带某些字段值或事务键的消息可以接收。这使进程在没有可用消息时能够避免阻塞。</p></div></div>

<div class="bilingual-unit"><div lang="en"><p>PLITS programs interface to the operating systems of the processors that make up RIG. Each host system provides device access, a file system, and job control. A communications kernel on each machine provides the required support for interprocessor communication.</p></div><div lang="zh-CN"><p>PLITS 程序与组成 RIG 的各处理器的操作系统相接。每个主机系统提供设备访问、文件系统和作业控制。每台机器上都有通信内核，为处理器间通信提供必要的支持。</p></div></div>

#### 4.5.3 Ada<sup id="fnref-en-27"><a href="#fn-27">27</a></sup>｜4.5.3 Ada<sup id="fnref-zh-27"><a href="#fn-27">27</a></sup>

<div class="bilingual-unit"><div lang="en"><p>Ada [U. S. Department of Defense, 1981] is a language intended for programming embedded real-time, process-control systems. Because of this, Ada includes facilities for multiprocessing and device control. With respect to concurrent programming, Ada’s main innovation is the rendezvous form of remote procedure call.</p></div><div lang="zh-CN"><p>Ada［美国国防部，1981］是供嵌入式实时过程控制系统编程使用的语言。为此，Ada 提供多处理和设备控制功能。就并发编程而言，Ada 的主要创新是会合形式的远程过程调用。</p></div></div>

<div class="bilingual-unit"><div lang="en"><p>Processes in Ada are called tasks. A task is activated when the block containing its declaration is entered. Tasks may be nested and may interact by using shared variables declared in enclosing blocks. (No special mechanisms for synchronizing access to shared variables are provided.)</p></div><div lang="zh-CN"><p>Ada 中的进程称为任务。进入包含任务声明的程序块时，任务就被激活。任务可以嵌套，也可以通过外围程序块中声明的共享变量交互。（没有提供专门机制来同步对共享变量的访问。）</p></div></div>

<div class="bilingual-unit"><div lang="en"><p>The primary mechanism for process interaction is the remote procedure call. Remote procedures in Ada are called entries; they are ports into a server process specified by means of an accept statement, which is similar in syntax and semantics to the accept statement described in Section 4.3.1. Entries are invoked by execution of a remote call. Selective communications is supported using the select statement, which is like an alternative statement.</p></div><div lang="zh-CN"><p>进程交互的主要机制是远程过程调用。Ada 中的远程过程称为入口，它们是进入服务器进程的端口，由 accept 语句规定。这条语句与第 4.3.1 节介绍的 accept 语句在语法和语义上都相似。执行远程调用即可调用入口。select 语句类似于选择语句，用来支持选择性通信。</p></div></div>

<div class="bilingual-unit"><div lang="en"><p>Both call and accept statements are blocking. Since Ada programs might have to meet real-time response constraints, the language includes mechanisms to prevent or control the length of time that a process is delayed when it becomes blocked. Blocking on call can be avoided by using the conditional entry call, which performs a call only if a rendezvous is possible immediately. Blocking on accept can be avoided by using a mechanism that enables a server to determine the number of waiting calls. Blocking on select can be avoided by means of the else guard, which is true if none of the other guards are. Finally, a task can suspend execution for a time interval by means of the delay statement. This statement can be used within a guard of select to ensure that a process is eventually awakened.</p></div><div lang="zh-CN"><p>call 和 accept 语句都是阻塞式的。由于 Ada 程序可能必须满足实时响应约束，语言提供了一些机制，在进程阻塞时避免等待或控制等待时间的长短。使用条件入口调用可以避免阻塞在 call 上，这种调用只在能立即会合时才执行。使用一种使服务器能确定等待调用数的机制，可以避免阻塞在 accept 上。借助 else 守卫可以避免阻塞在 select 上，当其他守卫均不为真时，该守卫为真。最后，任务可以通过 delay 语句暂停执行一段时间。这条语句可以用在 select 的守卫中，确保进程最终被唤醒。</p></div></div>

<div class="bilingual-unit"><div lang="en"><p>In order to allow the programmer to control I/O devices, Ada allows entries to be bound to interrupt vector locations. Interrupts become calls to those entries and can therefore be serviced by a task that receives the interrupt by means of an accept statement.</p></div><div lang="zh-CN"><p>为了使程序员能控制 I/O 设备，Ada 允许把入口绑定到中断向量的位置上。中断成为对这些入口的调用，因此可以由通过 accept 语句接收中断的任务来处理。</p></div></div>

<div class="bilingual-unit"><div lang="en"><p>Since its inception, Ada has generated controversy [Hoare, 1981], much of which is not related to concurrency. However, few applications using the concurrent programming features have been programmed, and at the time of this writing no compiler for full Ada has been validated. Implementation of some of the concurrent programming aspects of Ada is likely to be hard. A paper by Welsh and Lister [1981] compares the concurrency aspects of Ada to CSP and Distributed Processes [Brinch Hansen, 1978]; Wegner and Smolka [1983] compare Ada, CSP, and monitors.</p></div><div lang="zh-CN"><p>Ada 自诞生之初就引起了争议［Hoare，1981］，其中大部分与并发无关。不过，使用其并发编程特性编写的应用程序很少，截至撰写本文时，还没有一个完整 Ada 编译器通过验证。Ada 的某些并发编程功能很可能难以实现。Welsh 和 Lister［1981］的一篇论文将 Ada 的并发特性与 CSP 和 Distributed Processes［Brinch Hansen，1978］进行了比较；Wegner 和 Smolka［1983］则比较了 Ada、CSP 和管程。</p></div></div>

#### 4.5.4 SR｜4.5.4 SR

<div class="bilingual-unit"><div lang="en"><p>SR (Synchronizing Resources) [Andrews, 1981, 1982], like Ada, uses the rendezvous form of remote procedure call and port naming. However, there are notable differences between the languages, as described below. A compiler for SR has been implemented on PDP-11 processors and the language is being used in the construction of a UNIX-like network operating system.</p></div><div lang="zh-CN"><p>SR（Synchronizing Resources，同步资源）［Andrews，1981，1982］和 Ada 一样，使用会合形式的远程过程调用和端口命名。不过，两种语言有一些显著差异，下面将加以说明。SR 编译器已经在 PDP-11 处理器上实现，人们正用这种语言构造一个类似 UNIX 的网络操作系统。</p></div></div>

<div class="bilingual-unit"><div lang="en"><p>An SR program consists of one or more resources.<sup id="fnref-en-28"><a href="#fn-28">28</a></sup> The resource construct supports both control of process interaction and data abstraction. (In contrast, Ada has two distinct constructs for this—the task and the package.) Resources contain one or more processes. Processes interact by using operations, which are similar to Ada entries. Also, processes in the same resource may interact by means of shared variables.</p></div><div lang="zh-CN"><p>SR 程序由一个或多个资源组成。<sup id="fnref-zh-28"><a href="#fn-28">28</a></sup> 资源构造既支持进程交互控制，也支持数据抽象。（相比之下，Ada 分别用任务和包两种构造来实现这两项功能。）资源包含一个或多个进程。进程通过操作来交互，操作类似于 Ada 的入口。此外，同一资源中的进程还可以通过共享变量交互。</p></div></div>

<div class="bilingual-unit"><div lang="en"><p>Unlike Ada, operations may be invoked by either send, which is nonblocking, or call, which is blocking. (The server that implements an operation can require a particular form of invocation, if necessary.) Thus both asynchronous message passing and remote call are supported. Operations may be named either statically in the program text or dynamically by means of capability variables, which are variables having fields whose values are the names of operations. A process can therefore have a changing set of communication channels.</p></div><div lang="zh-CN"><p>与 Ada 不同，既可以用非阻塞的 send，也可以用阻塞的 call 来调用操作。（实现操作的服务器可以在必要时要求采用某种特定的调用形式。）这样，异步消息传递和远程调用都能得到支持。操作既可以在程序正文中静态命名，也可以通过权能变量动态命名。权能变量的字段以操作名为值。因此，一个进程可以有一组不断变化的通信通道。</p></div></div>

<div class="bilingual-unit"><div lang="en"><p>In SR, operations are specified by the in statement, which also supports selective communications. Each guard in an in statement has the form</p></div><div lang="zh-CN"><p>在 SR 中，用 in 语句规定操作，这条语句也支持选择性通信。in 语句中的每个守卫具有以下形式</p></div></div>

```text
op_name(parameters) [and B] [by A]
```

<div class="bilingual-unit"><div lang="en"><p>where B is an optional Boolean expression and A is an optional arithmetic expression. The phrase “and B” allows selection of the operation to be dependent on the value of B, which may contain references to parameters. The phrase “by A” controls which invocation of op_name is selected if more than one invocation is pending that satisfies B. This can be used to express scheduling constraints succinctly. For example, it permits a compact solution to the shortest-job-next allocation problem discussed earlier. Although somewhat expensive to implement because it requires reevaluation of A whenever a selection is made, this facility turns out to be less costly to use than explicitly programmed scheduling queues, if the expected number of pending invocations is small (which is usually the case).</p></div><div lang="zh-CN"><p>其中 B 是可选的布尔表达式，A 是可选的算术表达式。“and B”短语使得操作的选择可以取决于 B 的值，B 可以引用参数。如果有多个待处理的调用满足 B，“by A”短语就控制选择 op_name 的哪次调用。这可用来简洁地表达调度约束。例如，它使前面讨论过的最短作业优先分配问题有了简洁的解法。尽管每次选择都要求重新计算 A 的值，使得实现这项功能的代价较高，事实表明，如果待处理调用的预期数量很小（通常如此），使用这项功能比显式编写调度队列的代价更低。</p></div></div>

<div class="bilingual-unit"><div lang="en"><p>Operations may also be declared to be procedures. In SR, a procedure is shorthand for a process that repeatedly executes an in statement. Thus such operations are executed sequentially.</p></div><div lang="zh-CN"><p>操作也可以声明为过程。在 SR 中，过程是反复执行一条 in 语句的进程的简写。因此，这样的操作是顺序执行的。</p></div></div>

<div class="bilingual-unit"><div lang="en"><p>To support device control, SR provides a variant of the resource called a real resource. A real resource is similar to a Modula device module: it can contain device-driver processes and it allows variables to be bound to device-register addresses. Operations in real resources can be bound to interrupt vector locations. A hardware interrupt is treated as a send to such an operation; interrupts are processed by means of in statements.</p></div><div lang="zh-CN"><p>为了支持设备控制，SR 提供了资源的一种变体，称为实资源。实资源类似于 Modula 的设备模块：它可以包含设备驱动进程，也允许把变量绑定到设备寄存器的地址。实资源中的操作可以绑定到中断向量的位置上。硬件中断被看作对这种操作的 send，中断通过 in 语句处理。</p></div></div>

#### 4.5.5 Some Other Language Notations Based on Message Passing｜4.5.5 其他一些基于消息传递的语言记法

<div class="bilingual-unit"><div lang="en"><p>Gypsy [Good et al., 1979], one of the first high-level languages based on message passing, uses mailbox naming and buffered message passing. A major focus of Gypsy was the development of a programming language well suited for constructing verifiable systems. It has been used to implement special-purpose systems for single- and multiprocessor architectures.</p></div><div lang="zh-CN"><p>Gypsy［Good 等，1979］是最早基于消息传递的高级语言之一，使用信箱命名和带缓冲的消息传递。Gypsy 的一个主要着眼点是开发一种很适合构造可验证系统的程序设计语言。它已用于为单处理器和多处理器体系结构实现专用系统。</p></div></div>

<div class="bilingual-unit"><div lang="en"><p>Distributed Processes (DP) [Brinch Hansen, 1978] was the first language to be based on remote procedure calls. It can be viewed as a language that implements monitors by means of active processes rather than collections of passive procedures. In DP, remote procedures are specified as externally callable procedures declared along with a host process and shared variables. When a remote procedure is called, a server process is created to execute the body of the procedure. The server processes created for different calls and the host process execute with mutual exclusion. The servers and host synchronize by means of a variant of conditional critical regions. An extension of DP that employs the rendezvous form of remote procedure call and thus has a more efficient implementation is described by Mao and Yeh [1980].</p></div><div lang="zh-CN"><p>Distributed Processes（DP）［Brinch Hansen，1978］是第一种以远程过程调用为基础的语言。可以把它看作一种用主动进程而不用一组被动过程来实现管程的语言。在 DP 中，远程过程被规定为可从外部调用的过程，与宿主进程和共享变量一同声明。调用远程过程时，就创建一个服务器进程来执行过程体。为不同调用创建的服务器进程和宿主进程互斥执行。服务器与宿主通过条件临界区的一种变体来同步。Mao 和 Yeh［1980］介绍了 DP 的一种扩展，它采用会合形式的远程过程调用，因而实现效率更高。</p></div></div>

<div class="bilingual-unit"><div lang="en"><p>StarMod [Cook, 1980] synthesizes aspects of Modula and Distributed Processes: it borrows modularization ideas from Modula and communication ideas from Distributed Processes. A module contains one or more processes and, optionally, variables shared by those processes. Synchronization within a module is provided by semaphores. Processes in different modules interact by means of remote procedure call; StarMod provides both remote procedures and rendezvous for implementing the server side. In StarMod, as in SR, both send and call can be used to initiate communication, the choice being dictated by whether the invoked operation returns values.</p></div><div lang="zh-CN"><p>StarMod［Cook，1980］综合了 Modula 和 Distributed Processes 的一些方面：它从 Modula 借鉴了模块化思想，从 Distributed Processes 借鉴了通信思想。一个模块包含一个或多个进程，还可以包含这些进程共享的变量。模块内的同步由信号量提供。不同模块中的进程通过远程过程调用交互。StarMod 同时提供远程过程和会合来实现服务器一侧。在 StarMod 中，和在 SR 中一样，可以用 send 或 call 发起通信，选择哪种取决于被调用的操作是否返回值。</p></div></div>

<div class="bilingual-unit"><div lang="en"><p>Argus [Liskov and Scheifler, 1982] also borrows ideas from Distributed Processes—remote procedures implemented by dynamically created processes, which synchronize using critical regions—but goes much further. It has extensive support for programming atomic transactions. The language also includes exception handling and recovery mechanisms, which are invoked if failures occur during execution of atomic transactions. Argus is higher level than the other languages surveyed here in the sense that it attaches more semantics to remote call. A prototype implementation of Argus is nearing completion.</p></div><div lang="zh-CN"><p>Argus［Liskov 和 Scheifler，1982］也从 Distributed Processes 借鉴了一些思想——用动态创建的进程实现远程过程，这些进程通过临界区同步——但走得更远。它为原子事务编程提供了广泛的支持。语言还包括异常处理和恢复机制，在原子事务执行期间发生故障时调用。Argus 赋予远程调用更多语义，从这个意义上说，它比本文综述的其他语言层次更高。Argus 的原型实现已接近完成。</p></div></div>

<a id="paper-s380"></a>

## 5. MODELS OF CONCURRENT PROGRAMMING LANGUAGES｜5. 并发程序设计语言的模型

<div class="bilingual-unit"><div lang="en"><p>Most of this survey has been devoted to mechanisms for process interaction and programming languages that use them. Despite the resulting large variety of languages, each can be viewed as belonging to one of three classes: procedure oriented, message oriented, or operation oriented. Languages in the same class provide the same basic kinds of mechanisms for process interaction and have similar attributes.</p></div><div lang="zh-CN"><p>本综述的大部分篇幅都用来讨论进程交互机制和使用这些机制的程序设计语言。尽管由此产生的语言种类繁多，每种都可以看作属于以下三类中的一类：面向过程、面向消息或面向操作。同一类中的语言提供相同的基本进程交互机制，具有相似的属性。</p></div></div>

<div class="bilingual-unit"><div lang="en"><p>In procedure-oriented languages, process interaction is based on shared variables. (Because monitor-based languages are the most widely known languages in this class, this is often called the monitor model.) These languages contain both active objects (processes) and shared, passive objects (modules, monitors, etc.). Passive objects are represented by shared variables, usually with some procedures that implement the operations on the objects. Processes access the objects they require directly and thus interact by accessing shared objects. Because passive objects are shared, they are subject to concurrent access. Therefore, procedure-oriented languages provide means for ensuring mutual exclusion. Concurrent PASCAL, Modula, Mesa, and Edison are examples of such languages.</p></div><div lang="zh-CN"><p>面向过程的语言以共享变量为进程交互的基础。（因为在这一类中，以管程为基础的语言最为人熟知，所以这种模型常称为管程模型。）这些语言既有主动对象（进程），也有共享的被动对象（模块、管程等）。被动对象用共享变量表示，通常还带有一些实现对象操作的过程。进程直接访问所需的对象，因而通过访问共享对象进行交互。由于被动对象是共享的，它们可能受到并发访问。因此，面向过程的语言提供保证互斥的手段。Concurrent PASCAL、Modula、Mesa 和 Edison 都是这类语言的例子。</p></div></div>

<div class="bilingual-unit"><div lang="en"><p>Message- and operation-oriented languages are both based on message passing, but reflect different views of process interaction. Message-oriented languages provide send and receive as the primary means for process interaction. In contrast to procedure-oriented languages, there are no shared, passive objects, and so processes cannot directly access all objects. Instead, each object is managed by a single process, its caretaker, which performs all operations on it. When an operation is to be performed on an object, a message is sent to its caretaker, which performs the operation and then (possibly) responds with a completion message. Thus, objects are never subject to concurrent access. CSP, Gypsy, and PLITS are examples of message-oriented languages.</p></div><div lang="zh-CN"><p>面向消息和面向操作的语言都以消息传递为基础，但体现了对进程交互的不同看法。面向消息的语言提供 send 和 receive 作为进程交互的主要手段。与面向过程的语言不同，在这里没有共享的被动对象，因而进程不能直接访问所有对象。每个对象都由单个进程管理，这个进程是它的管理者，负责对它执行所有操作。要对某个对象执行操作时，就向它的管理者发送一条消息。管理者执行该操作，然后（可能）用一条完成消息作出响应。这样，对象就永远不会受到并发访问。CSP、Gypsy 和 PLITS 都是面向消息的语言。</p></div></div>

<div class="bilingual-unit"><div lang="en"><p>Operation-oriented languages provide remote procedure call as the primary means for process interaction. These languages combine aspects of the other two classes. As in a message-oriented language, each object has a caretaker process associated with it; as in a procedure-oriented language, operations are performed on an object by calling a procedure. The difference is that the caller of an operation and the caretaker that implements it synchronize while the operation is executed. Both then proceed asynchronously. Distributed Processes, StarMod, Ada, and SR are examples of operation-oriented languages.</p></div><div lang="zh-CN"><p>面向操作的语言以远程过程调用为进程交互的主要手段。这些语言兼有另外两类语言的一些特点。和面向消息的语言一样，每个对象都有与之关联的管理进程；和面向过程的语言一样，通过调用过程来对对象执行操作。不同之处在于，执行操作期间，操作调用者与实现操作的管理者彼此同步，随后两者异步继续执行。Distributed Processes、StarMod、Ada 和 SR 是面向操作的语言的例子。</p></div></div>

<div class="bilingual-unit"><div lang="en"><p>Languages in each of these classes are roughly equivalent in expressive power. Each can be used to implement various types of cooperation between concurrently executing processes, including client/server interactions and pipelines. Operation-oriented languages are well suited for programming client/server systems, and message-oriented languages are well suited for programming pipelined computations.</p></div><div lang="zh-CN"><p>这几类语言的表达能力大致相当。每一类都可以用来实现并发执行的进程之间的各种协作，包括客户／服务器交互和流水线。面向操作的语言很适合编写客户／服务器系统，面向消息的语言很适合编写流水线计算程序。</p></div></div>

<div class="bilingual-unit"><div lang="en"><p>Languages in each class can be used to write concurrent programs for uniprocessors, multiprocessors, and distributed systems. Not all three classes are equally suited for all three architectures, however. Procedure-oriented languages are the most efficient to implement on contemporary single processors. Since it is expensive to simulate shared memory if none is present, implementing procedure-oriented languages on a distributed system can be costly. Nevertheless, procedure-oriented languages can be used to program a distributed system—an individual program is written for each processor and the communications network is viewed as a shared object. Message-oriented languages can be implemented with or without shared memory. In the latter case, the existence of a communications network is made completely transparent, which frees the programmer from concerns about how the network is accessed and where processes are located. This is an advantage of message-oriented languages over procedure-oriented languages when programming a distributed system. Operation-oriented languages enjoy the advantages of both procedure-oriented and message-oriented languages. When shared memory is available, an operation-oriented language can, in many cases, be implemented like a procedure-oriented language [Habermann and Nassi, 1980]; otherwise it can be implemented using message passing. Recent research has shown that both message- and operation-oriented languages can be implemented quite efficiently on distributed systems if special software/firmware is used in the implementation of the language’s mechanisms [Nelson, 1981; Spector, 1982].</p></div><div lang="zh-CN"><p>每一类语言都可用来为单处理器、多处理器和分布式系统编写并发程序。不过，这三类语言对这三种体系结构的适用程度并不完全相同。在当代单处理器上，面向过程的语言实现起来效率最高。在没有共享存储器时，模拟共享存储器的代价很高，所以在分布式系统上实现面向过程的语言可能代价高昂。尽管如此，也可以用面向过程的语言为分布式系统编程：给每个处理器单独编写一个程序，把通信网络看作共享对象。面向消息的语言在有无共享存储器的情况下都能实现。在后一种情况下，通信网络的存在完全透明，程序员无须操心怎样访问网络以及各进程位于何处。在为分布式系统编程时，这是面向消息的语言优于面向过程的语言之处。面向操作的语言兼有面向过程和面向消息两类语言的优点。有共享存储器时，面向操作的语言在许多情况下可以像面向过程的语言那样实现［Habermann 和 Nassi，1980］；否则，可以用消息传递来实现。最近的研究表明，在分布式系统上，如果在实现语言机制时使用专门的软件／固件，面向消息和面向操作的语言都能实现得相当高效［Nelson，1981；Spector，1982］。</p></div></div>

<div class="bilingual-unit"><div lang="en"><p>In a recent paper, Lauer and Needham argued that procedure-oriented and message-oriented languages are equals in terms of expressive power, logical equivalence, and performance [Lauer and Needham, 1979]. (They did not consider operation-oriented languages, which have only recently come into existence.) Their thesis was examined in depth by Reid [1980], who reached many conclusions that we share. At an abstract level, the three types of languages are interchangeable. One can transform any program written using the mechanisms found in languages of one class into a program using the mechanisms of another class without affecting performance. However, the classes emphasize different styles of programming—the same program written in languages of different classes is often best structured in entirely different ways. Also, each class provides a type of flexibility not present in the others. Program fragments that are easy to describe using the mechanisms of one can be awkward to describe using the mechanisms of another. One might argue (as do Lauer and Needham) that such use of these mechanisms is a bad idea. We, however, favor programming in the style appropriate to the language.</p></div><div lang="zh-CN"><p>在最近的一篇论文中，Lauer 和 Needham 提出，面向过程和面向消息的语言在表达能力、逻辑等价性和性能方面不相上下［Lauer 和 Needham，1979］。（他们没有考虑直到最近才出现的面向操作的语言。）Reid［1980］深入考察了他们的论点，得出了许多我们也赞同的结论。在抽象层次上，这三类语言可以互换。对于任何一个用某一类语言中的机制编写的程序，都可以把它变换成使用另一类语言中的机制的程序，且不影响性能。但是，各类语言强调的编程风格各不相同。同一个程序用不同类别的语言编写时，最佳的组织方式往往截然不同。此外，每一类都具有其他类别所没有的某种灵活性。用一类语言的机制很容易描述的程序片段，换用另一类的机制来描述可能就很别扭。有人可能会说（正如 Lauer 和 Needham 所说的），这样使用这些机制并非好主意。不过，我们主张采用适合相应语言的风格来编程。</p></div></div>

<a id="paper-s388"></a>

## 6. CONCLUSION｜6. 结论

<div class="bilingual-unit"><div lang="en"><p>This paper has discussed two aspects of concurrent programming: the key concepts—specification of processes and control of their interaction—and important language notations. Early work on operating systems led to the discovery of two types of synchronization: mutual exclusion and condition synchronization. This stimulated development of synchronization primitives, a number of which are described in this paper. The historical and conceptual relationships among these primitives are illustrated in Figure 9.</p></div><div lang="zh-CN"><p>本文讨论了并发编程的两个方面：关键概念——进程的规定及其交互的控制——以及重要的语言记法。操作系统方面的早期工作使人们发现了两种同步：互斥和条件同步。这推动了同步原语的发展，本文介绍了其中的若干种。这些原语之间在历史上和概念上的关系如图 9 所示。</p></div></div>

<figure><a href="/reposts/0297/redrawn-09.png"><img src="/reposts/0297/redrawn-09.png" alt="Figure 9. Synchronization techniques and language classes." loading="lazy"></a></figure>

<div class="bilingual-unit bilingual-caption"><div lang="en"><p>Figure 9. Synchronization techniques and language classes.</p></div><div lang="zh-CN"><p>图 9　同步技术与语言类别。</p></div></div>

<div class="bilingual-unit"><div lang="en"><p>The difficulty of designing concurrent programs that use busy-waiting and their inefficiency led to the definition of semaphores. Semaphores were then extended in two ways: (1) constructs were defined that enforced their structured use, resulting in critical regions, monitors, and path expressions; (2) “data” were added to the synchronization associated with semaphores, resulting in message-passing primitives. Finally, the procedural interface of monitors was combined with message passing, resulting in remote procedure call.</p></div><div lang="zh-CN"><p>使用忙等的并发程序设计起来很困难，效率也低，这促成了信号量的定义。随后人们从两个方向对信号量作了扩展：（1）定义一些构造，强制以结构化的方式使用信号量，由此产生了临界区、管程和路径表达式；（2）给与信号量相关的同步加上“数据”，由此产生了消息传递原语。最后，把管程的过程式接口与消息传递结合起来，就产生了远程过程调用。</p></div></div>

<div class="bilingual-unit"><div lang="en"><p>Since the first concurrent programming languages were defined only a decade ago, practical experience has increased our understanding of how to engineer such programs, and the development of formal techniques has greatly increased our understanding of the basic concepts. Although there are a variety of different programming languages, there are only three essentially different kinds: procedure oriented, message oriented, and operation oriented. This, too, is illustrated in Figure 9.</p></div><div lang="zh-CN"><p>最早的并发程序设计语言在仅仅十年前才得到定义，此后实践经验加深了我们对如何从工程上构造这类程序的认识，而形式化技术的发展也大大增进了我们对基本概念的理解。虽然程序设计语言多种多样，本质上不同的却只有三类：面向过程、面向消息和面向操作。图 9 也说明了这一点。</p></div></div>

<div class="bilingual-unit"><div lang="en"><p>At present, many of the basic problems that arise when constructing concurrent programs have been identified, solutions to these problems are by and large understood, and substantial progress has been made toward the design of notations to express those solutions. Much remains to be done, however. The utility of various languages—really, combinations of constructs—remains to be investigated. This requires using the languages to develop systems and then analyzing how they helped or hindered the development. In addition, the interaction of fault tolerance and concurrent programming is not well understood. Little is known about the design of distributed (decentralized) concurrent programs. Last, devising formal techniques to aid the programmer in constructing correct programs remains an important open problem.</p></div><div lang="zh-CN"><p>目前，人们已经识别出构造并发程序时出现的许多基本问题，大体上掌握了这些问题的解法，在设计表达这些解法的记法方面也已取得长足进展。不过，还有大量工作要做。各种语言——实际上是各种构造组合——的效用仍有待考察。这需要用这些语言开发系统，然后分析它们对开发有哪些帮助或阻碍。此外，人们对容错与并发编程之间的相互影响还不甚了解。对于分布式（分散控制的）并发程序的设计，我们知之甚少。最后，设计形式化技术来帮助程序员构造正确的程序，仍然是一个重要的未决问题。</p></div></div>

<a id="paper-s394"></a>

## ACKNOWLEDGMENTS｜致谢

<div class="bilingual-unit"><div lang="en"><p>Numerous people have been kind enough to provide very helpful comments on earlier drafts of this survey: David Gries, Phil Kaslo, Lynn Kivell, Gary Levin, Ron Olsson, Rick Schlichting, and David Wright. Three referees, and also Eike Best and Michael Scott, provided valuable comments on the penultimate draft. Tony Wasserman has also provided helpful advice; it has been a joy to have him as the editor for this paper. Rachel Rutherford critiqued the ultimate draft and made numerous useful, joyfully picturesque comments.</p></div><div lang="zh-CN"><p>许多人热心地为本综述的早期稿件提供了非常有益的意见，他们是 David Gries、Phil Kaslo、Lynn Kivell、Gary Levin、Ron Olsson、Rick Schlichting 和 David Wright。三位审稿人以及 Eike Best 和 Michael Scott 对倒数第二稿提出了宝贵意见。Tony Wasserman 也提供了有益的建议，能由他担任本文的编辑是件令人愉快的事。Rachel Rutherford 评阅了最后一稿，提出了许多有用又生动有趣的意见。</p></div></div>

<div class="bilingual-unit"><div lang="en"><p>This work was supported in part by NSF Grants MCS 80-01668 and MCS 82-02869 at Arizona and MCS 81-03605 at Cornell.</p></div><div lang="zh-CN"><p>本项工作得到美国国家科学基金会的部分资助，包括亚利桑那大学的 MCS 80-01668 和 MCS 82-02869 号资助以及康奈尔大学的 MCS 81-03605 号资助。</p></div></div>

## FOOTNOTES｜脚注

<div class="bilingual-unit" id="fn-1"><div lang="en"><p><a href="#fnref-en-1">1.</a> A concurrent program that is executed in this way is often called a distributed program.</p></div><div lang="zh-CN"><p><a href="#fnref-zh-1">1.</a> 以这种方式执行的并发程序常称为分布式程序。</p></div></div>

<div class="bilingual-unit" id="fn-2"><div lang="en"><p><a href="#fnref-en-2">2.</a> We assume that a single memory reference is indivisible; if two processes attempt to reference the same memory cell at the same time, the result is as if the references were made serially. This is a reasonable assumption in light of the way memory is constructed. See Lamport [1980b] for a discussion of some of the implications of relaxing this assumption.</p></div><div lang="zh-CN"><p><a href="#fnref-zh-2">2.</a> 我们假设一次存储器访问不可分割。如果两个进程试图同时访问同一存储单元，其结果如同串行访问。考虑到存储器的构造方式，这个假设是合理的。放宽这一假设会有哪些影响，参见 Lamport［1980b］的讨论。</p></div></div>

<div class="bilingual-unit" id="fn-3"><div lang="en"><p><a href="#fnref-en-3">3.</a> We include brief discussions of axiomatic semantics here and elsewhere in the paper because of its importance in helping to explain concepts. However, a full discussion of the semantics of concurrent computation is beyond the scope of this paper.</p></div><div lang="zh-CN"><p><a href="#fnref-zh-3">3.</a> 本文在这里及其他地方简要讨论公理语义，因为它对解释概念十分重要。全面讨论并发计算的语义则超出了本文的范围。</p></div></div>

<div class="bilingual-unit" id="fn-4"><div lang="en"><p><a href="#fnref-en-4">4.</a> This sometimes is called an asserted program.</p></div><div lang="zh-CN"><p><a href="#fnref-zh-4">4.</a> 有时也称为带断言的程序。</p></div></div>

<div class="bilingual-unit" id="fn-5"><div lang="en"><p><a href="#fnref-en-5">5.</a> This should be construed as specifying what assertions must be included in the proof rather than as a restriction on how statements are actually executed.</p></div><div lang="zh-CN"><p><a href="#fnref-zh-5">5.</a> 应把这一假设理解为规定哪些断言必须写进证明，而并非限制语句实际如何执行。</p></div></div>

<div class="bilingual-unit" id="fn-6"><div lang="en"><p><a href="#fnref-en-6">6.</a> UNIX is a trademark of Bell Laboratories.</p></div><div lang="zh-CN"><p><a href="#fnref-zh-6">6.</a> UNIX 是贝尔实验室的商标。</p></div></div>

<div class="bilingual-unit" id="fn-7"><div lang="en"><p><a href="#fnref-en-7">7.</a> This was first called parbegin by Dijkstra [1968b].</p></div><div lang="zh-CN"><p><a href="#fnref-zh-7">7.</a> Dijkstra［1968b］最早称之为 parbegin。</p></div></div>

<div class="bilingual-unit" id="fn-8"><div lang="en"><p><a href="#fnref-en-8">8.</a> Execution of a concurrent program can be represented by a process flow graph: an acyclic, directed graph having one node for each process and an arc from one node to another if the second cannot execute until the first has terminated [Shaw, 1974]. Without introducing extra processes or idle time, cobegin and sequencing can only represent series-parallel (properly nested) process flow graphs. Using fork and join, the computation represented by any process flow graph can be specified directly. Furthermore, fork can be used to create an arbitrary number of concurrent processes, whereas cobegin as defined in any existing language, can be used only to activate a fixed number of processes.</p></div><div lang="zh-CN"><p><a href="#fnref-zh-8">8.</a> 并发程序的执行可以用进程流图表示。这是一张有向无环图，每个进程对应一个结点。若第二个进程必须等第一个进程终止后才能执行，就从第一个结点向第二个结点连一条弧［Shaw，1974］。在不引入额外进程或空闲时间的情况下，cobegin 和顺序组合只能表示串并联（恰当嵌套的）进程流图。使用 fork 和 join 则能直接规定任何进程流图所表示的计算。此外，fork 可以创建任意数目的并发进程，而现有各种语言所定义的 cobegin 只能激活固定数目的进程。</p></div></div>

<div class="bilingual-unit" id="fn-9"><div lang="en"><p><a href="#fnref-en-9">9.</a> Unfortunately, there is no commonly agreed upon term for this.</p></div><div lang="zh-CN"><p><a href="#fnref-zh-9">9.</a> 遗憾的是，这种同步还没有公认的名称。</p></div></div>

<div class="bilingual-unit" id="fn-10"><div lang="en"><p><a href="#fnref-en-10">10.</a> A more complete discussion of fairness appears in Lehmann et al. [1981].</p></div><div lang="zh-CN"><p><a href="#fnref-zh-10">10.</a> 对公平性更全面的讨论见 Lehmann 等［1981］。</p></div></div>

<div class="bilingual-unit" id="fn-11"><div lang="en"><p><a href="#fnref-en-11">11.</a> P is the first letter of the Dutch word “passeren,” which means “to pass”; V is the first letter of “vrygeven,” the Dutch word for “to release” [Dijkstra, 1981b]. Reflecting on the definitions of P and V, Dijkstra and his group observed the P might better stand for “prolagen” formed from the Dutch words “proberen” (meaning “to try”) and “verlagen” (meaning “to decrease”) and V for the Dutch word “verhogen” meaning “to increase.” Some authors use wait for P and signal for V.</p></div><div lang="zh-CN"><p><a href="#fnref-zh-11">11.</a> P 是荷兰语单词“passeren”的首字母，意为“通过”；V 是荷兰语中表示“释放”的单词“vrygeven”的首字母［Dijkstra，1981b］。Dijkstra 和他的小组在思考 P 和 V 的定义时指出，用 P 表示由荷兰语“proberen”（意为“尝试”）和“verlagen”（意为“减少”）组成的“prolagen”，用 V 表示荷兰语中意为“增加”的“verhogen”，也许更合适。有些作者用 wait 表示 P，用 signal 表示 V。</p></div></div>

<div class="bilingual-unit" id="fn-12"><div lang="en"><p><a href="#fnref-en-12">12.</a> In this solution, careful implementation of the operations on the buffers obviates the need for semaphores in_mutex and out_mutex. The semaphores that implement condition synchronization are sufficient to ensure mutually exclusive access to individual buffer slots.</p></div><div lang="zh-CN"><p><a href="#fnref-zh-12">12.</a> 在这个解法中，仔细实现对缓冲区的操作就可以省掉信号量 in_mutex 和 out_mutex。实现条件同步的信号量足以保证对各个缓冲区槽位的互斥访问。</p></div></div>

<div class="bilingual-unit" id="fn-13"><div lang="en"><p><a href="#fnref-en-13">13.</a> Our notation combines aspects of those proposed by Hoare [1972] and by Brinch Hansen [1972, 1973b].</p></div><div lang="zh-CN"><p><a href="#fnref-zh-13">13.</a> 我们的记法结合了 Hoare［1972］和 Brinch Hansen［1972，1973b］提出的记法的某些特点。</p></div></div>

<div class="bilingual-unit" id="fn-14"><div lang="en"><p><a href="#fnref-en-14">14.</a> When delayed, a process could instead place condition evaluating code in an area of memory accessible to other processes, but this too is costly.</p></div><div lang="zh-CN"><p><a href="#fnref-zh-14">14.</a> 进程被推迟时，另一种办法是把条件求值代码放到其他进程可以访问的存储区域，但这样做的代价也很高。</p></div></div>

<div class="bilingual-unit" id="fn-15"><div lang="en"><p><a href="#fnref-en-15">15.</a> This is in contrast to short-term scheduling, which is concerned with how processors are assigned to ready processes, and long-term scheduling, which refers to how jobs are selected to be processed.</p></div><div lang="zh-CN"><p><a href="#fnref-zh-15">15.</a> 与此相对，短程调度关心如何把处理器分配给就绪的进程，长程调度则涉及如何选出要处理的作业。</p></div></div>

<div class="bilingual-unit" id="fn-16"><div lang="en"><p><a href="#fnref-en-16">16.</a> The limitations of condition variables discussed in this section also apply to queue variables.</p></div><div lang="zh-CN"><p><a href="#fnref-zh-16">16.</a> 本节讨论的条件变量的局限性也适用于队列变量。</p></div></div>

<div class="bilingual-unit" id="fn-17"><div lang="en"><p><a href="#fnref-en-17">17.</a> Of course, it is prudent to perform notify operations only when there is reason to believe that the awakened process will actually be able to proceed; but the burden of checking the condition is on the waiting process.</p></div><div lang="zh-CN"><p><a href="#fnref-zh-17">17.</a> 当然，谨慎的做法是只在有理由相信被唤醒的进程确实能继续时才执行 notify 操作，但检查条件的责任在等待进程。</p></div></div>

<div class="bilingual-unit" id="fn-18"><div lang="en"><p><a href="#fnref-en-18">18.</a> Once signaled, the process will need to reacquire exclusive access to all monitors along the call chain before resuming execution. However, if permanent monitor variables were not passed as reference parameters in any of the calls, the process could reacquire exclusive access incrementally, as it returns to each monitor.</p></div><div lang="zh-CN"><p><a href="#fnref-zh-18">18.</a> 收到信号后，进程必须先重新取得对调用链上所有管程的独占访问权，才能恢复执行。不过，如果没有在任何调用中以引用参数传递管程的常驻变量，那么进程在逐一返回各管程时，可以逐步重新取得独占访问权。</p></div></div>

<div class="bilingual-unit" id="fn-19"><div lang="en"><p><a href="#fnref-en-19">19.</a> A broadcast can be modeled by the concurrent execution of a collection of sends, each sending the message to a different destination. A nondestructive receive can be modeled by a receive, immediately followed by a send.</p></div><div lang="zh-CN"><p><a href="#fnref-zh-19">19.</a> 可以用并发执行的一组 send 模拟广播，每个 send 把消息发往不同的目的地。可以用一次 receive 紧接一次 send 模拟非破坏性接收。</p></div></div>

<div class="bilingual-unit" id="fn-20"><div lang="en"><p><a href="#fnref-en-20">20.</a> Although in UNIX most commands read from and write to the user’s terminal, one can specify that a command read its input from a file or write its output to a file. Also, one can specify that commands be connected in a pipeline. These options are provided by a dynamic channel-naming scheme that is transparent to the implementation of each command.</p></div><div lang="zh-CN"><p><a href="#fnref-zh-20">20.</a> 尽管 UNIX 中大多数命令都从用户终端读入并向它写出，但可以指定一条命令从文件读取输入或把输出写入文件。还可以指定若干命令连成一条流水线。这些选择由动态通道命名方案提供，该方案对每条命令的实现都是透明的。</p></div></div>

<div class="bilingual-unit" id="fn-21"><div lang="en"><p><a href="#fnref-en-21">21.</a> Correspondence is determined by the source and destination designators.</p></div><div lang="zh-CN"><p><a href="#fnref-zh-21">21.</a> 这种对应关系由源指示符和目的指示符决定。</p></div></div>

<div class="bilingual-unit" id="fn-22"><div lang="en"><p><a href="#fnref-en-22">22.</a> Even if message passing is asynchronous, such a buffer may still be required if there are multiple producers or consumers.</p></div><div lang="zh-CN"><p><a href="#fnref-zh-22">22.</a> 即使消息传递是异步的，如果有多个生产者或消费者，仍可能需要这样的缓冲区。</p></div></div>

<div class="bilingual-unit" id="fn-23"><div lang="en"><p><a href="#fnref-en-23">23.</a> Also note that allowing only send statements in guards is not very useful.</p></div><div lang="zh-CN"><p><a href="#fnref-zh-23">23.</a> 还要注意，只允许 send 语句出现在守卫中用处不大。</p></div></div>

<div class="bilingual-unit" id="fn-24"><div lang="en"><p><a href="#fnref-en-24">24.</a> This is another reason this kind of interaction is termed “remote procedure call.”</p></div><div lang="zh-CN"><p><a href="#fnref-zh-24">24.</a> 这也是把这种交互称为“远程过程调用”的另一个原因。</p></div></div>

<div class="bilingual-unit" id="fn-25"><div lang="en"><p><a href="#fnref-en-25">25.</a> Different semantics result depending on whether the reply message is sent by a synchronous or by an asynchronous send. A synchronous send delays the server until the results have been received by the caller. Therefore, when the server continues, it can assert that the reply message has been received and that the result parameters have been assigned to the result arguments. Use of asynchronous send does not allow this, but does not delay the server, either.</p></div><div lang="zh-CN"><p><a href="#fnref-zh-25">25.</a> 应答消息用同步 send 还是异步 send 发送，会产生不同的语义。同步 send 使服务器等待，直到调用者接收到结果。因此，服务器继续执行时可以断言，应答消息已经收到，结果形参已经赋给了结果实参。异步 send 不允许作这样的断言，但也不会使服务器等待。</p></div></div>

<div class="bilingual-unit" id="fn-26"><div lang="en"><p><a href="#fnref-en-26">26.</a> For a general discussion, the interested reader is referred to Kohler 1981.</p></div><div lang="zh-CN"><p><a href="#fnref-zh-26">26.</a> 读者若有兴趣了解一般性的讨论，可参阅 Kohler 1981。</p></div></div>

<div class="bilingual-unit" id="fn-27"><div lang="en"><p><a href="#fnref-en-27">27.</a> Ada is a trademark of the U. S. Department of Defense.</p></div><div lang="zh-CN"><p><a href="#fnref-zh-27">27.</a> Ada 是美国国防部的商标。</p></div></div>

<div class="bilingual-unit" id="fn-28"><div lang="en"><p><a href="#fnref-en-28">28.</a> SR’s resources are not to be confused with resources in conditional critical regions.</p></div><div lang="zh-CN"><p><a href="#fnref-zh-28">28.</a> 不要将 SR 的资源与条件临界区中的资源混淆。</p></div></div>

<a id="paper-s397"></a>

## REFERENCES｜参考文献

<div class="bilingual-unit"><div lang="en"><p>AKKOYUNLU, E. A., BERNSTEIN, A. J., SCHNEIDER, F. B., AND SILBERSCHATZ, A. “Conditions for the equivalence of synchronous and asynchronous systems.” IEEE Trans. Softw. Eng. SE-4, 6 (Nov. 1978), 507-516.</p></div><div lang="zh-CN"><p>AKKOYUNLU, E. A., BERNSTEIN, A. J., SCHNEIDER, F. B., 和 SILBERSCHATZ, A. 《同步系统与异步系统等价的条件》 IEEE Trans. Softw. Eng. SE-4, 6 (Nov. 1978), 507-516.</p></div></div>

<div class="bilingual-unit"><div lang="en"><p>ANDLER, S. “Predicate path expressions.” In Proc. 6th ACM Symp. Principles of Programming Languages (San Antonio, Tex. Jan. 1979). ACM, New York, 1979, pp. 226-236.</p></div><div lang="zh-CN"><p>ANDLER, S. 《谓词路径表达式》 载于 Proc. 6th ACM Symp. Principles of Programming Languages (San Antonio, Tex. Jan. 1979). ACM, New York, 1979, pp. 226-236.</p></div></div>

<div class="bilingual-unit"><div lang="en"><p>ANDREWS, G. R. “The design of a message switching system: An application and evaluation of Modula.” IEEE Trans. Softw. Eng. SE-5, 2 (March 1979), 138-147.</p></div><div lang="zh-CN"><p>ANDREWS, G. R. 《消息交换系统的设计：Modula 的应用与评价》 IEEE Trans. Softw. Eng. SE-5, 2 (March 1979), 138-147.</p></div></div>

<div class="bilingual-unit"><div lang="en"><p>ANDREWS, G. R. “Synchronizing resources.” ACM Trans. Prog. Lang. Syst. 3, 4 (Oct. 1981), 405-430.</p></div><div lang="zh-CN"><p>ANDREWS, G. R. 《同步资源》 ACM Trans. Prog. Lang. Syst. 3, 4 (Oct. 1981), 405-430.</p></div></div>

<div class="bilingual-unit"><div lang="en"><p>ANDREWS, G. R. “The distributed programming language SR—Mechanisms, design, and implementation.” Softw. Pract. Exper. 12, 8 (Aug. 1982), 719-754.</p></div><div lang="zh-CN"><p>ANDREWS, G. R. 《分布式程序设计语言 SR：机制、设计与实现》 Softw. Pract. Exper. 12, 8 (Aug. 1982), 719-754.</p></div></div>

<div class="bilingual-unit"><div lang="en"><p>ANDREWS, G. R., AND MCGRAW, J. R. “Language features for process interaction.” In Proc. ACM Conf. Language Design for Reliable Software, SIGPLAN Not. 12, 3 (March 1977), 114-127.</p></div><div lang="zh-CN"><p>ANDREWS, G. R., 和 MCGRAW, J. R. 《用于进程交互的语言特性》 载于 Proc. ACM Conf. Language Design for Reliable Software, SIGPLAN Not. 12, 3 (March 1977), 114-127.</p></div></div>

<div class="bilingual-unit"><div lang="en"><p>APT, K. R., FRANCEZ, N., AND DE ROEVER, W. P. “A proof system for communicating sequential processes.” ACM Trans. Prog. Lang. Syst. 2, 3 (July 1980), 359-385.</p></div><div lang="zh-CN"><p>APT, K. R., FRANCEZ, N., 和 DE ROEVER, W. P. 《通信顺序进程的证明系统》 ACM Trans. Prog. Lang. Syst. 2, 3 (July 1980), 359-385.</p></div></div>

<div class="bilingual-unit"><div lang="en"><p>ASCHCROFT, E. A. “Proving assertions about parallel programs.” J. Comput. Syst. 10 (Jan. 1975), 110-135.</p></div><div lang="zh-CN"><p>ASCHCROFT, E. A. 《证明关于并行程序的断言》 J. Comput. Syst. 10 (Jan. 1975), 110-135.</p></div></div>

<div class="bilingual-unit"><div lang="en"><p>BALL, E., FELDMAN, J., LOW, J., RASHID, R., AND ROVNER, P. “RIG, Rochester’s intelligent gateway: System overview.” IEEE Trans. Softw. Eng. SE-2, 4 (Dec. 1976), 321-328.</p></div><div lang="zh-CN"><p>BALL, E., FELDMAN, J., LOW, J., RASHID, R., 和 ROVNER, P. 《RIG，罗切斯特的智能网关：系统概述》 IEEE Trans. Softw. Eng. SE-2, 4 (Dec. 1976), 321-328.</p></div></div>

<div class="bilingual-unit"><div lang="en"><p>BALZER, R. M. “PORTS—A method for dynamic interprogram communication and job control.” In Proc. AFIPS Spring Jt. Computer Conf. (Atlantic City, N. J., May 18-20, 1971), vol. 38. AFIPS Press, Arlington, Va., 1971, pp. 485-489.</p></div><div lang="zh-CN"><p>BALZER, R. M. 《PORTS：一种动态程序间通信与作业控制方法》 载于 Proc. AFIPS Spring Jt. Computer Conf. (Atlantic City, N. J., May 18-20, 1971), vol. 38. AFIPS Press, Arlington, Va., 1971, pp. 485-489.</p></div></div>

<div class="bilingual-unit"><div lang="en"><p>BARRINGER, H., AND MEARNS, I. “Axioms and proof rules for Ada tasks.” IEE Proc. 129, Pt. E, 2 (March 1982), 38-48.</p></div><div lang="zh-CN"><p>BARRINGER, H., 和 MEARNS, I. 《Ada 任务的公理与证明规则》 IEE Proc. 129, Pt. E, 2 (March 1982), 38-48.</p></div></div>

<div class="bilingual-unit"><div lang="en"><p>BASKETT, F., HOWARD, J. H., AND MONTAGUE, J. T. “Task communication in DEMOS.” In Proc. 6th Symp. Operating Systems Principles (West Lafayette, Indiana, Nov. 16-18, 1977). ACM, New York, 1977, pp. 28-31.</p></div><div lang="zh-CN"><p>BASKETT, F., HOWARD, J. H., 和 MONTAGUE, J. T. 《DEMOS 中的任务通信》 载于 Proc. 6th Symp. Operating Systems Principles (West Lafayette, Indiana, Nov. 16-18, 1977). ACM, New York, 1977, pp. 28-31.</p></div></div>

<div class="bilingual-unit"><div lang="en"><p>BEN-ARI, M. Principles of Concurrent Programming. Prentice-Hall, Englewood Cliffs, N. J., 1982.</p></div><div lang="zh-CN"><p>BEN-ARI, M. 《并发编程原理》. Prentice-Hall, Englewood Cliffs, N. J., 1982.</p></div></div>

<div class="bilingual-unit"><div lang="en"><p>BERNSTEIN, A. J. “Output guards and nondeterminism in communicating sequential processes.” ACM Trans. Prog. Lang. Syst. 2, 2 (Apr. 1980), 234-238.</p></div><div lang="zh-CN"><p>BERNSTEIN, A. J. 《通信顺序进程中的输出守卫与非确定性》 ACM Trans. Prog. Lang. Syst. 2, 2 (Apr. 1980), 234-238.</p></div></div>

<div class="bilingual-unit"><div lang="en"><p>BERNSTEIN, A. J., AND ENSOR, J. R. “A modification of Modula.” Softw. Pract. Exper. 11 (1981), 237-255.</p></div><div lang="zh-CN"><p>BERNSTEIN, A. J., 和 ENSOR, J. R. 《对 Modula 的一种修改》 Softw. Pract. Exper. 11 (1981), 237-255.</p></div></div>

<div class="bilingual-unit"><div lang="en"><p>BERNSTEIN, A. J., AND SCHNEIDER, F. B. “On language restrictions to ensure deterministic behavior in concurrent systems.” In J. Moneta (Ed.), Proc. 3rd Jerusalem Conf. Information Technology JCIT3. North-Holland Publ., Amsterdam, 1978, pp. 537-541.</p></div><div lang="zh-CN"><p>BERNSTEIN, A. J., 和 SCHNEIDER, F. B. 《论确保并发系统具有确定性行为的语言限制》 In J. Moneta (Ed.), Proc. 3rd Jerusalem Conf. Information Technology JCIT3. North-Holland Publ., Amsterdam, 1978, pp. 537-541.</p></div></div>

<div class="bilingual-unit"><div lang="en"><p>BERNSTEIN, P. A., AND GOODMAN, N. “Concurrency control in distributed database systems.” ACM Comput. Surv. 13, 2 (June 1981), 185-221.</p></div><div lang="zh-CN"><p>BERNSTEIN, P. A., 和 GOODMAN, N. 《分布式数据库系统中的并发控制》 ACM Comput. Surv. 13, 2 (June 1981), 185-221.</p></div></div>

<div class="bilingual-unit"><div lang="en"><p>BEST, E. “Relational semantics of concurrent programs (with some applications).” In Proc. IFIP WG2.2 Conf. North-Holland Publ., Amsterdam, 1982.</p></div><div lang="zh-CN"><p>BEST, E. 《并发程序的关系语义（及其若干应用）》 载于 Proc. IFIP WG2.2 Conf. North-Holland Publ., Amsterdam, 1982.</p></div></div>

<div class="bilingual-unit"><div lang="en"><p>BLOOM, T. “Evaluating synchronization mechanisms.” In Proc. 7th Symp. Operating Systems Principles (Pacific Grove, Calif., Dec. 10-12, 1979). ACM, New York, 1979, pp. 24-32.</p></div><div lang="zh-CN"><p>BLOOM, T. 《同步机制的评价》 载于 Proc. 7th Symp. Operating Systems Principles (Pacific Grove, Calif., Dec. 10-12, 1979). ACM, New York, 1979, pp. 24-32.</p></div></div>

<div class="bilingual-unit"><div lang="en"><p>BRINCH HANSEN, P. “Structured multiprogramming.” Commun. ACM 15, 7 (July 1972), 574-578.</p></div><div lang="zh-CN"><p>BRINCH HANSEN, P. 《结构化多道程序设计》 Commun. ACM 15, 7 (July 1972), 574-578.</p></div></div>

<div class="bilingual-unit"><div lang="en"><p>BRINCH HANSEN, P. Operating System Principles. Prentice-Hall, Englewood Cliffs, N. J., 1973. (a)</p></div><div lang="zh-CN"><p>BRINCH HANSEN, P. 《操作系统原理》. Prentice-Hall, Englewood Cliffs, N. J., 1973. (a)</p></div></div>

<div class="bilingual-unit"><div lang="en"><p>BRINCH HANSEN, P. “Concurrent programming concepts.” ACM Comput. Surv. 5, 4 (Dec. 1973), 223-245. (b)</p></div><div lang="zh-CN"><p>BRINCH HANSEN, P. 《并发编程概念》 ACM Comput. Surv. 5, 4 (Dec. 1973), 223-245. (b)</p></div></div>

<div class="bilingual-unit"><div lang="en"><p>BRINCH HANSEN, P. “The programming language Concurrent Pascal.” IEEE Trans Softw. Eng. SE-1, 2 (June 1975), 199-206.</p></div><div lang="zh-CN"><p>BRINCH HANSEN, P. 《Concurrent Pascal 程序设计语言》 IEEE Trans Softw. Eng. SE-1, 2 (June 1975), 199-206.</p></div></div>

<div class="bilingual-unit"><div lang="en"><p>BRINCH HANSEN, P. “The Solo operating system: Job interface.” Softw. Pract. Exper. 6 (1976), 151-164. (a)</p></div><div lang="zh-CN"><p>BRINCH HANSEN, P. 《Solo 操作系统：作业接口》 Softw. Pract. Exper. 6 (1976), 151-164. (a)</p></div></div>

<div class="bilingual-unit"><div lang="en"><p>BRINCH HANSEN, P. “The Solo operating system: Processes, monitors, and classes.” Softw. Pract. Exper. 6 (1976), 165-200. (b)</p></div><div lang="zh-CN"><p>BRINCH HANSEN, P. 《Solo 操作系统：进程、管程与类》 Softw. Pract. Exper. 6 (1976), 165-200. (b)</p></div></div>

<div class="bilingual-unit"><div lang="en"><p>BRINCH HANSEN, P. The Architecture of Concurrent Programs. Prentice-Hall, Englewood Cliffs, N. J., 1977.</p></div><div lang="zh-CN"><p>BRINCH HANSEN, P. 《并发程序的体系结构》. Prentice-Hall, Englewood Cliffs, N. J., 1977.</p></div></div>

<div class="bilingual-unit"><div lang="en"><p>BRINCH HANSEN, P. “Distributed processes: A concurrent programming concept.” Commun. ACM 21, 11 (Nov. 1978), 934-941.</p></div><div lang="zh-CN"><p>BRINCH HANSEN, P. 《分布式进程：一个并发编程概念》 Commun. ACM 21, 11 (Nov. 1978), 934-941.</p></div></div>

<div class="bilingual-unit"><div lang="en"><p>BRINCH HANSEN, P. “Edison: A multiprocessor language.” Softw. Pract. Exper. 11, 4 (Apr. 1981), 325-361.</p></div><div lang="zh-CN"><p>BRINCH HANSEN, P. 《Edison：一种多处理器语言》 Softw. Pract. Exper. 11, 4 (Apr. 1981), 325-361.</p></div></div>

<div class="bilingual-unit"><div lang="en"><p>CAMPBELL, R. H. “Path expressions: A technique for specifying process synchronization.” Ph.D. dissertation, Computing Laboratory, University of Newcastle upon Tyne, Aug. 1976.</p></div><div lang="zh-CN"><p>CAMPBELL, R. H. 《路径表达式：一种规定进程同步的技术》 Ph.D. dissertation, Computing Laboratory, University of Newcastle upon Tyne, Aug. 1976.</p></div></div>

<div class="bilingual-unit"><div lang="en"><p>CAMPBELL, R. H., AND HABERMANN, A. N. “The specification of process synchronization by path expressions.” Lecture Notes in Computer Science, vol. 16. Springer-Verlag, New York, 1974, pp. 89-102.</p></div><div lang="zh-CN"><p>CAMPBELL, R. H., 和 HABERMANN, A. N. 《用路径表达式规定进程同步》 Lecture Notes in Computer Science, vol. 16. Springer-Verlag, New York, 1974, pp. 89-102.</p></div></div>

<div class="bilingual-unit"><div lang="en"><p>CAMPBELL, R. H., AND KOLSTAD, R. B. “Path expressions in Pascal.” In Proc. 4th Int. Conf. on Software Eng. (Munich, Sept. 17-19, 1979). IEEE, New York, 1979, pp. 212-219.</p></div><div lang="zh-CN"><p>CAMPBELL, R. H., 和 KOLSTAD, R. B. 《Pascal 中的路径表达式》 载于 Proc. 4th Int. Conf. on Software Eng. (Munich, Sept. 17-19, 1979). IEEE, New York, 1979, pp. 212-219.</p></div></div>

<div class="bilingual-unit"><div lang="en"><p>CONWAY, M. E. “Design of a separable transition-diagram compiler.” Commun. ACM 6, 7 (July 1963), 396-408. (a)</p></div><div lang="zh-CN"><p>CONWAY, M. E. 《可分离的转换图编译器的设计》 Commun. ACM 6, 7 (July 1963), 396-408. (a)</p></div></div>

<div class="bilingual-unit"><div lang="en"><p>CONWAY, M. E. “A multiprocessor system design.” In Proc. AFIPS Fall Jt. Computer Conf. (Las Vegas, Nev., Nov., 1963), vol. 24. Spartan Books, Baltimore, Maryland, pp. 139-146. (b)</p></div><div lang="zh-CN"><p>CONWAY, M. E. 《一种多处理器系统设计》 载于 Proc. AFIPS Fall Jt. Computer Conf. (Las Vegas, Nev., Nov., 1963), vol. 24. Spartan Books, Baltimore, Maryland, pp. 139-146. (b)</p></div></div>

<div class="bilingual-unit"><div lang="en"><p>COOK, R. P. “*MOD—A language for distributed programming.” IEEE Trans. Softw. Eng. SE-6, 6 (Nov. 1980), 563-571.</p></div><div lang="zh-CN"><p>COOK, R. P. 《*MOD：一种分布式程序设计语言》 IEEE Trans. Softw. Eng. SE-6, 6 (Nov. 1980), 563-571.</p></div></div>

<div class="bilingual-unit"><div lang="en"><p>COURTOIS, P. J., HEYMANS, F., AND PARNAS, D. L. “Concurrent control with ‘readers’ and ‘writers’.” Commun. ACM 14, 10 (Oct. 1971), 667-668.</p></div><div lang="zh-CN"><p>COURTOIS, P. J., HEYMANS, F., 和 PARNAS, D. L. 《“读者”和“写者”的并发控制》 Commun. ACM 14, 10 (Oct. 1971), 667-668.</p></div></div>

<div class="bilingual-unit"><div lang="en"><p>COUSOT, P., AND COUSOT, R. “Semantic analysis of communicating sequential processes.” In Proc. 7th Int. Colloquium Automata, Languages and Programming (ICALP80), Lecture Notes in Computer Science, vol. 85. Springer-Verlag, New York, 1980, pp. 119-133.</p></div><div lang="zh-CN"><p>COUSOT, P., 和 COUSOT, R. 《通信顺序进程的语义分析》 载于 Proc. 7th Int. Colloquium Automata, Languages and Programming (ICALP80), Lecture Notes in Computer Science, vol. 85. Springer-Verlag, New York, 1980, pp. 119-133.</p></div></div>

<div class="bilingual-unit"><div lang="en"><p>DENNIS, J. B., AND VAN HORN, E. C. “Programming semantics for multiprogrammed computations.” Commun. ACM 9, 3 (March 1966), 143-155.</p></div><div lang="zh-CN"><p>DENNIS, J. B., 和 VAN HORN, E. C. 《多道程序计算的程序设计语义》 Commun. ACM 9, 3 (March 1966), 143-155.</p></div></div>

<div class="bilingual-unit"><div lang="en"><p>DIJKSTRA, E. W. “The structure of the ‘THE’ multiprogramming system.” Commun. ACM 11, 5 (May 1968), 341-346. (a)</p></div><div lang="zh-CN"><p>DIJKSTRA, E. W. 《“THE”多道程序设计系统的结构》 Commun. ACM 11, 5 (May 1968), 341-346. (a)</p></div></div>

<div class="bilingual-unit"><div lang="en"><p>DIJKSTRA, E. W. “Cooperating sequential processes.” In F. Genuys (Ed.), Programming Languages. Academic Press, New York, 1968. (b)</p></div><div lang="zh-CN"><p>DIJKSTRA, E. W. 《相互协作的顺序进程》 In F. Genuys (Ed.), Programming Languages. Academic Press, New York, 1968. (b)</p></div></div>

<div class="bilingual-unit"><div lang="en"><p>DIJKSTRA, E. W. “Guarded commands, nondeterminacy, and formal derivation of programs.” Commun. ACM 18, 8 (Aug. 1975), 453-457.</p></div><div lang="zh-CN"><p>DIJKSTRA, E. W. 《守卫命令、非确定性与程序的形式化推导》 Commun. ACM 18, 8 (Aug. 1975), 453-457.</p></div></div>

<div class="bilingual-unit"><div lang="en"><p>DIJKSTRA, E. W. A Discipline of Programming. Prentice-Hall, Englewood Cliffs, N. J., 1976.</p></div><div lang="zh-CN"><p>DIJKSTRA, E. W. 《程序设计的规范》. Prentice-Hall, Englewood Cliffs, N. J., 1976.</p></div></div>

<div class="bilingual-unit"><div lang="en"><p>DIJKSTRA, E. W. “An assertional proof of a program by G. L. Peterson.” EWD 779 (Feb. 1979), Nuenen, The Netherlands. (a)</p></div><div lang="zh-CN"><p>DIJKSTRA, E. W. 《G. L. Peterson 一个程序的断言式证明》 EWD 779 (Feb. 1979), Nuenen, The Netherlands. (a)</p></div></div>

<div class="bilingual-unit"><div lang="en"><p>DIJKSTRA, E. W. Personal communication, Oct. 1981. (b)</p></div><div lang="zh-CN"><p>DIJKSTRA, E. W. 私人通信，1981 年 10 月。（b）</p></div></div>

<div class="bilingual-unit"><div lang="en"><p>FELDMAN, J. A. “High level programming for distributed computing.” Commun. ACM 22, 6 (June 1979), 353-368.</p></div><div lang="zh-CN"><p>FELDMAN, J. A. 《分布式计算的高级程序设计》 Commun. ACM 22, 6 (June 1979), 353-368.</p></div></div>

<div class="bilingual-unit"><div lang="en"><p>FLON, L., AND HABERMANN, A. N. “Towards the construction of verifiable software systems.” In Proc. ACM Conf. Data, SIGPLAN Not. 8, 2 (March 1976), 141-148.</p></div><div lang="zh-CN"><p>FLON, L., 和 HABERMANN, A. N. 《迈向可验证软件系统的构造》 载于 Proc. ACM Conf. Data, SIGPLAN Not. 8, 2 (March 1976), 141-148.</p></div></div>

<div class="bilingual-unit"><div lang="en"><p>FLOYD, R. W. “Assigning meanings to programs.” In Proc. Am. Math. Soc. Symp. Applied Mathematics, vol. 19, pp. 19-31, 1967.</p></div><div lang="zh-CN"><p>FLOYD, R. W. 《赋予程序以意义》 载于 Proc. Am. Math. Soc. Symp. Applied Mathematics, vol. 19, pp. 19-31, 1967.</p></div></div>

<div class="bilingual-unit"><div lang="en"><p>GELERNTER, D., AND BERNSTEIN, A. J. “Distributed communication via global buffer.” In Proc. Symp. Principles of Distributed Computing (Ottawa, Canada, Aug. 18-20, 1982). ACM, New York, 1982, pp. 10-18.</p></div><div lang="zh-CN"><p>GELERNTER, D., 和 BERNSTEIN, A. J. 《通过全局缓冲区实现分布式通信》 载于 Proc. Symp. Principles of Distributed Computing (Ottawa, Canada, Aug. 18-20, 1982). ACM, New York, 1982, pp. 10-18.</p></div></div>

<div class="bilingual-unit"><div lang="en"><p>GERTH, R. “A sound and complete Hoare axiomatization of the Ada-rendezvous.” In Proc. 9th Int. Colloquium Automata, Languages and Programming (ICALP82), Lecture Notes in Computer Science, vol. 140. Springer-Verlag, New York, 1982, pp. 252-264.</p></div><div lang="zh-CN"><p>GERTH, R. 《Ada 会合的可靠且完备的 Hoare 公理化》 载于 Proc. 9th Int. Colloquium Automata, Languages and Programming (ICALP82), Lecture Notes in Computer Science, vol. 140. Springer-Verlag, New York, 1982, pp. 252-264.</p></div></div>

<div class="bilingual-unit"><div lang="en"><p>GERTH, R., DE ROEVER, W. P., AND RONCKEN, M. “Procedures and concurrency: A study in proof.” In 5th Int. Symp. Programming, Lecture Notes in Computer Science, vol. 137. Springer-Verlag, New York, 1982, pp. 132-163.</p></div><div lang="zh-CN"><p>GERTH, R., DE ROEVER, W. P., 和 RONCKEN, M. 《过程与并发：关于证明的研究》 In 5th Int. Symp. Programming, Lecture Notes in Computer Science, vol. 137. Springer-Verlag, New York, 1982, pp. 132-163.</p></div></div>

<div class="bilingual-unit"><div lang="en"><p>GOOD, D. I., COHEN, R. M., AND KEETON-WILLIAMS, J. “Principles of proving concurrent programs in Gypsy.” In Proc. 6th ACM Symp. Principles of Programming Languages (San Antonio, Texas, Jan., 29-31, 1979). ACM, New York, 1979, pp. 42-52.</p></div><div lang="zh-CN"><p>GOOD, D. I., COHEN, R. M., 和 KEETON-WILLIAMS, J. 《Gypsy 并发程序的证明原理》 载于 Proc. 6th ACM Symp. Principles of Programming Languages (San Antonio, Texas, Jan., 29-31, 1979). ACM, New York, 1979, pp. 42-52.</p></div></div>

<div class="bilingual-unit"><div lang="en"><p>HABERMANN, A. N. “Path expressions.” Dep. of Computer Science, Carnegie-Mellon Univ., Pittsburgh, Pennsylvania, June, 1975.</p></div><div lang="zh-CN"><p>HABERMANN, A. N. 《路径表达式》 Dep. of Computer Science, Carnegie-Mellon Univ., Pittsburgh, Pennsylvania, June, 1975.</p></div></div>

<div class="bilingual-unit"><div lang="en"><p>HABERMANN, A. N., AND NASSI, I. R. “Efficient implementation of Ada tasks.” Tech. Rep. CMU-CS-80-103, Carnegie-Mellon Univ., Jan. 1980.</p></div><div lang="zh-CN"><p>HABERMANN, A. N., 和 NASSI, I. R. 《Ada 任务的高效实现》 Tech. Rep. CMU-CS-80-103, Carnegie-Mellon Univ., Jan. 1980.</p></div></div>

<div class="bilingual-unit"><div lang="en"><p>HADDON, B. K. “Nested monitor calls.” Oper. Syst. Rev. 11, 4 (Oct. 1977), 18-23.</p></div><div lang="zh-CN"><p>HADDON, B. K. 《嵌套管程调用》 Oper. Syst. Rev. 11, 4 (Oct. 1977), 18-23.</p></div></div>

<div class="bilingual-unit"><div lang="en"><p>HANSON, D. R., AND GRISWOLD, R. E. “The SL5 procedure mechanism.” Commun. ACM 21, 5 (May 1978), 392-400.</p></div><div lang="zh-CN"><p>HANSON, D. R., AND GRISWOLD, R. E. 《SL5 的过程机制》 Commun. ACM 21, 5 (May 1978), 392-400.</p></div></div>

<div class="bilingual-unit"><div lang="en"><p>HOARE, C. A. R. “An axiomatic basis for computer programming.” Commun. ACM. 12, 10 (Oct. 1969), 576-580, 583.</p></div><div lang="zh-CN"><p>HOARE, C. A. R. 《计算机程序设计的公理化基础》 Commun. ACM. 12, 10 (Oct. 1969), 576-580, 583.</p></div></div>

<div class="bilingual-unit"><div lang="en"><p>HOARE, C. A. R. “Towards a theory of parallel programming.” In C. A. R. Hoare and R. H. Perrott (Eds.), Operating Systems Techniques. Academic Press, New York, 1972, pp. 61-71.</p></div><div lang="zh-CN"><p>HOARE, C. A. R. 《迈向并行程序设计理论》 In C. A. R. Hoare and R. H. Perrott (Eds.), Operating Systems Techniques. Academic Press, New York, 1972, pp. 61-71.</p></div></div>

<div class="bilingual-unit"><div lang="en"><p>HOARE, C. A. R. “Monitors: An operating system structuring concept.” Commun. ACM 17, 10 (Oct. 1974), 549-557.</p></div><div lang="zh-CN"><p>HOARE, C. A. R. 《管程：一种操作系统的结构化概念》 Commun. ACM 17, 10 (Oct. 1974), 549-557.</p></div></div>

<div class="bilingual-unit"><div lang="en"><p>HOARE, C. A. R. “Communicating sequential processes.” Commun. ACM 21, 8 (Aug. 1978), 666-677.</p></div><div lang="zh-CN"><p>HOARE, C. A. R. 《通信顺序进程》 Commun. ACM 21, 8 (Aug. 1978), 666-677.</p></div></div>

<div class="bilingual-unit"><div lang="en"><p>HOARE, C. A. R. “The emperor’s old clothes.” Commun. ACM 24, 2 (Feb. 1981), 75-83.</p></div><div lang="zh-CN"><p>HOARE, C. A. R. 《皇帝的旧衣》 Commun. ACM 24, 2 (Feb. 1981), 75-83.</p></div></div>

<div class="bilingual-unit"><div lang="en"><p>HOLDEN, J., AND WAND, I. C. “An assessment of Modula.” Softw. Pract. Exper. 10 (1980), 593-621.</p></div><div lang="zh-CN"><p>HOLDEN, J., 和 WAND, I. C. 《对 Modula 的评估》 Softw. Pract. Exper. 10 (1980), 593-621.</p></div></div>

<div class="bilingual-unit"><div lang="en"><p>HOLT, R. C., GRAHAM, G. S., LAZOWSKA, E. D., AND SCOTT, M. A. Structured Concurrent Programming with Operating Systems Applications. Addison-Wesley, Reading, Mass., 1978.</p></div><div lang="zh-CN"><p>HOLT, R. C., GRAHAM, G. S., LAZOWSKA, E. D., 和 SCOTT, M. A. 《结构化并发编程及其操作系统应用》. Addison-Wesley, Reading, Mass., 1978.</p></div></div>

<div class="bilingual-unit"><div lang="en"><p>HOWARD, J. H. “Proving monitors.” Commun. ACM 19, 5 (May 1976), 273-279. (a)</p></div><div lang="zh-CN"><p>HOWARD, J. H. 《管程的证明》 Commun. ACM 19, 5 (May 1976), 273-279. (a)</p></div></div>

<div class="bilingual-unit"><div lang="en"><p>HOWARD, J. H. “Signaling in monitors.” In Proc. 2nd Int. Conf. Software Engineering (San Francisco, Oct. 13-15, 1976). IEEE, New York, 1976, pp. 47-52. (b)</p></div><div lang="zh-CN"><p>HOWARD, J. H. 《管程中的信号传递》 载于 Proc. 2nd Int. Conf. Software Engineering (San Francisco, Oct. 13-15, 1976). IEEE, New York, 1976, pp. 47-52. (b)</p></div></div>

<div class="bilingual-unit"><div lang="en"><p>JAZAYERI, M., et al. “CSP/80: A language for communicating processes.” In Proc. Fall IEEE COMPCON80 (Sept. 1980). IEEE, New York, 1980, pp. 736-740.</p></div><div lang="zh-CN"><p>JAZAYERI, M., 等 《CSP/80：一种用于通信进程的语言》 载于 Proc. Fall IEEE COMPCON80 (Sept. 1980). IEEE, New York, 1980, pp. 736-740.</p></div></div>

<div class="bilingual-unit"><div lang="en"><p>JONES, A. K., AND SCHWARZ, P. “Experience using multiprocessor systems—A status report.” ACM Comput. Surv. 12, 2 (June 1980), 121-165.</p></div><div lang="zh-CN"><p>JONES, A. K., 和 SCHWARZ, P. 《使用多处理器系统的经验：现状报告》 ACM Comput. Surv. 12, 2 (June 1980), 121-165.</p></div></div>

<div class="bilingual-unit"><div lang="en"><p>KAUBISCH, W. H., PERROTT, R. H., AND HOARE, C. A. R. “Quasiparallel programming.” Softw. Pract. Exper. 6 (1976), 341-356.</p></div><div lang="zh-CN"><p>KAUBISCH, W. H., PERROTT, R. H., 和 HOARE, C. A. R. 《准并行程序设计》 Softw. Pract. Exper. 6 (1976), 341-356.</p></div></div>

<div class="bilingual-unit"><div lang="en"><p>KEEDY, J. L. “On structuring operating systems with monitors.” Aust. Comput. J. 10, 1 (Feb. 1978), 23-27. Reprinted in Oper. Syst. Rev. 13, 1 (Jan. 1979), 5-9.</p></div><div lang="zh-CN"><p>KEEDY, J. L. 《论用管程组织操作系统》 Aust. Comput. J. 10, 1 (Feb. 1978), 23-27. Reprinted in Oper. Syst. Rev. 13, 1 (Jan. 1979), 5-9.</p></div></div>

<div class="bilingual-unit"><div lang="en"><p>KELLER, R. M. “Formal verification of parallel programs.” Commun. ACM 19, 7 (July 1976), 371-384.</p></div><div lang="zh-CN"><p>KELLER, R. M. 《并行程序的形式化验证》 Commun. ACM 19, 7 (July 1976), 371-384.</p></div></div>

<div class="bilingual-unit"><div lang="en"><p>KESSELS, J. L. W. “An alternative to event queues for synchronization in monitors.” Commun. ACM 20, 7 (July 1977), 500-503.</p></div><div lang="zh-CN"><p>KESSELS, J. L. W. 《管程同步中替代事件队列的一种方法》 Commun. ACM 20, 7 (July 1977), 500-503.</p></div></div>

<div class="bilingual-unit"><div lang="en"><p>KIEBURTZ, R. B., AND SILBERSCHATZ, A. “Comments on ‘communicating sequential processes.’ ” ACM Trans. Program. Lang. Syst. 1, 2 (Oct. 1979), 218-225.</p></div><div lang="zh-CN"><p>KIEBURTZ, R. B., 和 SILBERSCHATZ, A. 《评《通信顺序进程》》 ACM Trans. Program. Lang. Syst. 1, 2 (Oct. 1979), 218-225.</p></div></div>

<div class="bilingual-unit"><div lang="en"><p>KOHLER, W. H. “A survey of techniques for synchronization and recovery in decentralized computer systems.” ACM Comput. Surv. 13, 2 (June 1981), 149-183.</p></div><div lang="zh-CN"><p>KOHLER, W. H. 《分散式计算机系统同步与恢复技术综述》 ACM Comput. Surv. 13, 2 (June 1981), 149-183.</p></div></div>

<div class="bilingual-unit"><div lang="en"><p>LAMPORT, L. “Proving the correctness of multiprocess programs.” IEEE Trans. Softw. Eng. SE-3, 2 (March 1977), 125-143.</p></div><div lang="zh-CN"><p>LAMPORT, L. 《证明多进程程序的正确性》 IEEE Trans. Softw. Eng. SE-3, 2 (March 1977), 125-143.</p></div></div>

<div class="bilingual-unit"><div lang="en"><p>LAMPORT, L. “The ‘Hoare logic’ of concurrent programs.” Acta Inform. 14, 21-37. (a)</p></div><div lang="zh-CN"><p>LAMPORT, L. 《并发程序的“Hoare 逻辑”》 Acta Inform. 14, 21-37. (a)</p></div></div>

<div class="bilingual-unit"><div lang="en"><p>LAMPORT, L. “The mutual exclusion problem.” Op. 56, SRI International, Menlo Park, Calif., Oct. 1980. (b)</p></div><div lang="zh-CN"><p>LAMPORT, L. 《互斥问题》 Op. 56, SRI International, Menlo Park, Calif., Oct. 1980. (b)</p></div></div>

<div class="bilingual-unit"><div lang="en"><p>LAMPORT, L., AND SCHNEIDER, F. B. “The ‘Hoare logic’ of CSP, and all that.” Tech. Rep. TR 82-490, Dep. Computer Sci., Cornell Univ., May, 1982.</p></div><div lang="zh-CN"><p>LAMPORT, L., 和 SCHNEIDER, F. B. 《CSP 的“Hoare 逻辑”及其他》 Tech. Rep. TR 82-490, Dep. Computer Sci., Cornell Univ., May, 1982.</p></div></div>

<div class="bilingual-unit"><div lang="en"><p>LAMPSON, B. W. “Atomic transactions.” In Distributed Systems—Architecture and Implementation, Lecture Notes in Computer Science, vol. 105. Springer-Verlag, New York, 1981.</p></div><div lang="zh-CN"><p>LAMPSON, B. W. 《原子事务》 In Distributed Systems—Architecture and Implementation, Lecture Notes in Computer Science, vol. 105. Springer-Verlag, New York, 1981.</p></div></div>

<div class="bilingual-unit"><div lang="en"><p>LAMPSON, B. W., AND REDELL, D. D. “Experience with processes and monitors in Mesa.” Commun. ACM 23, 2 (Feb. 1980), 105-117.</p></div><div lang="zh-CN"><p>LAMPSON, B. W., 和 REDELL, D. D. 《在 Mesa 中使用进程和管程的经验》 Commun. ACM 23, 2 (Feb. 1980), 105-117.</p></div></div>

<div class="bilingual-unit"><div lang="en"><p>LAMPSON, B. W., AND STURGIS, H. E. “Crash recovery in a distributed data storage system.” Xerox Palo Alto Research Center, Apr. 1979.</p></div><div lang="zh-CN"><p>LAMPSON, B. W., 和 STURGIS, H. E. 《分布式数据存储系统的崩溃恢复》 Xerox Palo Alto Research Center, Apr. 1979.</p></div></div>

<div class="bilingual-unit"><div lang="en"><p>LAUER, H. C., AND NEEDHAM, R. M. “On the duality of operating system structures.” In Proc. 2nd Int. Symp. Operating Systems (IRIA, Paris, Oct. 1978); reprinted in Oper. Syst. Rev. 13, 2 (Apr. 1979), 3-19.</p></div><div lang="zh-CN"><p>LAUER, H. C., 和 NEEDHAM, R. M. 《论操作系统结构的对偶性》 载于 Proc. 2nd Int. Symp. Operating Systems (IRIA, Paris, Oct. 1978); reprinted in Oper. Syst. Rev. 13, 2 (Apr. 1979), 3-19.</p></div></div>

<div class="bilingual-unit"><div lang="en"><p>LAUER, P. E., AND CAMPBELL, R. H. “Formal semantics of a class of high level primitives for coordinating concurrent processes.” Acta Inform. 5 (1975), 297-332.</p></div><div lang="zh-CN"><p>LAUER, P. E., 和 CAMPBELL, R. H. 《一类协调并发进程的高级原语的形式语义》 Acta Inform. 5 (1975), 297-332.</p></div></div>

<div class="bilingual-unit"><div lang="en"><p>LAUER, P. E., AND SHIELDS, M. W. “Abstract specification of resource accessing disciplines: Adequacy, starvation, priority and interrupts.” SIGPLAN Not. 13, 12 (Dec. 1978), 41-59.</p></div><div lang="zh-CN"><p>LAUER, P. E., 和 SHIELDS, M. W. 《资源访问规程的抽象规约：充分性、饥饿、优先级与中断》 SIGPLAN Not. 13, 12 (Dec. 1978), 41-59.</p></div></div>

<div class="bilingual-unit"><div lang="en"><p>LEHMANN, D., PNUELI, A., AND STAVI, J. “Impartiality, justice and fairness: The ethics of concurrent termination.” Automata, Languages and Programming, Lecture Notes in Computer Science, vol. 115. Springer-Verlag, New York, 1981, pp. 264-277.</p></div><div lang="zh-CN"><p>LEHMANN, D., PNUELI, A., 和 STAVI, J. 《无偏性、公正性与公平性：并发终止的伦理》 Automata, Languages and Programming, Lecture Notes in Computer Science, vol. 115. Springer-Verlag, New York, 1981, pp. 264-277.</p></div></div>

<div class="bilingual-unit"><div lang="en"><p>LEVIN, G. M., AND GRIES, D. “A proof technique for communicating sequential processes.” Acta Inform. 15 (1981), 281-302.</p></div><div lang="zh-CN"><p>LEVIN, G. M., 和 GRIES, D. 《通信顺序进程的一种证明技术》 Acta Inform. 15 (1981), 281-302.</p></div></div>

<div class="bilingual-unit"><div lang="en"><p>LISKOV, B. L. “On linguistic support for distributed programs.” In Proc. IEEE Symp. Reliability in Distributed Software and Database Systems (Pittsburgh, July 21-22, 1981). IEEE, New York, 1981, pp. 53-60.</p></div><div lang="zh-CN"><p>LISKOV, B. L. 《论对分布式程序的语言支持》 载于 Proc. IEEE Symp. Reliability in Distributed Software and Database Systems (Pittsburgh, July 21-22, 1981). IEEE, New York, 1981, pp. 53-60.</p></div></div>

<div class="bilingual-unit"><div lang="en"><p>LISKOV, B. L., AND SCHEIFLER, R. “Guardians and actions: Linguistic support for robust, distributed programs.” In Proc. 9th ACM Symp. Principles of Programming Languages (Albuquerque, New Mexico, Jan. 25-27, 1982). ACM, New York, 1982, pp. 7-19.</p></div><div lang="zh-CN"><p>LISKOV, B. L., 和 SCHEIFLER, R. 《守护者与动作：对健壮分布式程序的语言支持》 载于 Proc. 9th ACM Symp. Principles of Programming Languages (Albuquerque, New Mexico, Jan. 25-27, 1982). ACM, New York, 1982, pp. 7-19.</p></div></div>

<div class="bilingual-unit"><div lang="en"><p>LISTER, A. “The problem of nested monitor calls.” Oper. Syst. Rev. 11, 3 (July 1977), 5-7.</p></div><div lang="zh-CN"><p>LISTER, A. 《嵌套管程调用问题》 Oper. Syst. Rev. 11, 3 (July 1977), 5-7.</p></div></div>

<div class="bilingual-unit"><div lang="en"><p>LOEHR, K.-P. “Beyond Concurrent Pascal.” In Proc. 6th ACM Symp. Operating Systems Principles (West Lafayette, Ind., Nov. 16-18, 1977). ACM, New York, 1977, pp. 173-180.</p></div><div lang="zh-CN"><p>LOEHR, K.-P. 《超越 Concurrent Pascal》 载于 Proc. 6th ACM Symp. Operating Systems Principles (West Lafayette, Ind., Nov. 16-18, 1977). ACM, New York, 1977, pp. 173-180.</p></div></div>

<div class="bilingual-unit"><div lang="en"><p>LOMET, D. B. “Process structuring, synchronization, and recovery using atomic transactions.” In Proc. ACM Conf. Language Design for Reliable Software, SIGPLAN Not. 12, 3 (March 1977), 128-137.</p></div><div lang="zh-CN"><p>LOMET, D. B. 《使用原子事务进行进程结构化、同步与恢复》 载于 Proc. ACM Conf. Language Design for Reliable Software, SIGPLAN Not. 12, 3 (March 1977), 128-137.</p></div></div>

<div class="bilingual-unit"><div lang="en"><p>LYNCH, N. A. “Multilevel atomicity—A new correctness criterion for distributed databases.” Tech. Rep. GIT-ICS-81/05, School of Information and Computer Sciences, Georgia Tech., May 1981.</p></div><div lang="zh-CN"><p>LYNCH, N. A. 《多层原子性：分布式数据库的一种新正确性准则》 Tech. Rep. GIT-ICS-81/05, School of Information and Computer Sciences, Georgia Tech., May 1981.</p></div></div>

<div class="bilingual-unit"><div lang="en"><p>MAO, T. W., AND YEH, R. T. “Communication port: A language concept for concurrent programming.” IEEE Trans. Softw. Eng. SE-6, 2 (March 1980), 194-204.</p></div><div lang="zh-CN"><p>MAO, T. W., 和 YEH, R. T. 《通信端口：一个并发编程的语言概念》 IEEE Trans. Softw. Eng. SE-6, 2 (March 1980), 194-204.</p></div></div>

<div class="bilingual-unit"><div lang="en"><p>MISRA, J., AND CHANDY, K. “Proofs of networks of processes.” IEEE Trans. Softw. Eng. SE-7, 4 (July 1981), 417-426.</p></div><div lang="zh-CN"><p>MISRA, J., 和 CHANDY, K. 《进程网络的证明》 IEEE Trans. Softw. Eng. SE-7, 4 (July 1981), 417-426.</p></div></div>

<div class="bilingual-unit"><div lang="en"><p>MISRA, J., CHANDY, K. M., AND SMITH, T. “Proving safety and liveness of communicating processes with examples.” In Proc. Symp. Principles of Distributed Computing (Ottawa, Canada, Aug. 18-20, 1982). ACM, New York, 1982, pp. 201-208.</p></div><div lang="zh-CN"><p>MISRA, J., CHANDY, K. M., 和 SMITH, T. 《通信进程的安全性与活性证明及其实例》 载于 Proc. Symp. Principles of Distributed Computing (Ottawa, Canada, Aug. 18-20, 1982). ACM, New York, 1982, pp. 201-208.</p></div></div>

<div class="bilingual-unit"><div lang="en"><p>MITCHELL, J. G., MAYBURY, W., AND SWEET, R. “Mesa language manual, version 5.0.” Rep. CSL-79-3, Xerox Palo Alto Research Center, Apr. 1979.</p></div><div lang="zh-CN"><p>MITCHELL, J. G., MAYBURY, W., 和 SWEET, R. 《Mesa 语言手册，第 5.0 版》 Rep. CSL-79-3, Xerox Palo Alto Research Center, Apr. 1979.</p></div></div>

<div class="bilingual-unit"><div lang="en"><p>NELSON, B. J. “Remote procedure call.” Ph.D. thesis. Rep. CMU-CS-81-119, Dep. of Computer Science, Carnegie-Mellon Univ., May 1981.</p></div><div lang="zh-CN"><p>NELSON, B. J. 《远程过程调用》 Ph.D. thesis. Rep. CMU-CS-81-119, Dep. of Computer Science, Carnegie-Mellon Univ., May 1981.</p></div></div>

<div class="bilingual-unit"><div lang="en"><p>NYGAARD, K., AND DAHL, O. J. “The development of the SIMULA languages.” Preprints ACM SIGPLAN History of Programming Languages Conference, SIGPLAN Not. 13, 8 (Aug. 1978), 245-272.</p></div><div lang="zh-CN"><p>NYGAARD, K., 和 DAHL, O. J. 《SIMULA 语言的发展》 Preprints ACM SIGPLAN History of Programming Languages Conference, SIGPLAN Not. 13, 8 (Aug. 1978), 245-272.</p></div></div>

<div class="bilingual-unit"><div lang="en"><p>OWICKI, S. S., AND GRIES, D. “An axiomatic proof technique for parallel programs.” Acta Inform. 6 (1976), 319-340. (a)</p></div><div lang="zh-CN"><p>OWICKI, S. S., 和 GRIES, D. 《并行程序的一种公理化证明技术》 Acta Inform. 6 (1976), 319-340. (a)</p></div></div>

<div class="bilingual-unit"><div lang="en"><p>OWICKI, S. S., AND GRIES, D. “Verifying properties of parallel programs: an axiomatic approach.” Commun. ACM 19, 5 (May 1976), 279-285. (b)</p></div><div lang="zh-CN"><p>OWICKI, S. S., 和 GRIES, D. 《验证并行程序的性质：一种公理化方法》 Commun. ACM 19, 5 (May 1976), 279-285. (b)</p></div></div>

<div class="bilingual-unit"><div lang="en"><p>PARNAS, D. L. “On the criteria to be used in decomposing systems into modules.” Commun. ACM 15, 12 (Dec. 1972), 1053-1058.</p></div><div lang="zh-CN"><p>PARNAS, D. L. 《论将系统分解成模块所用的准则》 Commun. ACM 15, 12 (Dec. 1972), 1053-1058.</p></div></div>

<div class="bilingual-unit"><div lang="en"><p>PARNAS, D. L. “The non-problem of nested monitor calls.” Oper. Syst. Rev. 12, 1 (Jan. 1978), 12-14.</p></div><div lang="zh-CN"><p>PARNAS, D. L. 《嵌套管程调用并不成问题》 Oper. Syst. Rev. 12, 1 (Jan. 1978), 12-14.</p></div></div>

<div class="bilingual-unit"><div lang="en"><p>PETERSON, G. L. “Myths about the mutual exclusion problem.” Inform. Process. Lett. 12, 3 (June 1981), 115-116.</p></div><div lang="zh-CN"><p>PETERSON, G. L. 《关于互斥问题的误解》 Inform. Process. Lett. 12, 3 (June 1981), 115-116.</p></div></div>

<div class="bilingual-unit"><div lang="en"><p>REED, D. P. “Implementing atomic actions on decentralized data.” ACM Trans. Comput. Syst. 1, 1 (Feb. 1983), 3-23.</p></div><div lang="zh-CN"><p>REED, D. P. 《在分散式数据上实现原子动作》 ACM Trans. Comput. Syst. 1, 1 (Feb. 1983), 3-23.</p></div></div>

<div class="bilingual-unit"><div lang="en"><p>REID, L. G. “Control and communication in programmed systems.” Ph.D. thesis, Rep. CMU-CS-80-142, Dep. of Computer Science, Carnegie-Mellon Univ., Sept. 1980.</p></div><div lang="zh-CN"><p>REID, L. G. 《程序控制系统中的控制与通信》 Ph.D. thesis, Rep. CMU-CS-80-142, Dep. of Computer Science, Carnegie-Mellon Univ., Sept. 1980.</p></div></div>

<div class="bilingual-unit"><div lang="en"><p>REIF, J. H., AND SPIRAKIS, P. G. “Unbounded speed variability in distributed communications systems.” In Proc. 9th ACM Conf. Principles of Programming Languages (Albuquerque, N. M., Jan. 25-27, 1982). ACM, New York, 1982, pp. 46-56.</p></div><div lang="zh-CN"><p>REIF, J. H., 和 SPIRAKIS, P. G. 《分布式通信系统中无界的速度变化》 载于 Proc. 9th ACM Conf. Principles of Programming Languages (Albuquerque, N. M., Jan. 25-27, 1982). ACM, New York, 1982, pp. 46-56.</p></div></div>

<div class="bilingual-unit"><div lang="en"><p>RITCHIE, D. M., AND THOMPSON, K. “The UNIX timesharing system. Commun. ACM 17, 7 (July 1974), 365-375.</p></div><div lang="zh-CN"><p>RITCHIE, D. M., 和 THOMPSON, K. 《UNIX 分时系统》 Commun. ACM 17, 7 (July 1974), 365-375.</p></div></div>

<div class="bilingual-unit"><div lang="en"><p>ROPER, T. J., AND BARTER, C. J. “A communicating sequential process language and implementation.” Softw. Pract. Exper. 11 (1981), 1215-1234.</p></div><div lang="zh-CN"><p>ROPER, T. J., 和 BARTER, C. J. 《一种通信顺序进程语言及其实现》 Softw. Pract. Exper. 11 (1981), 1215-1234.</p></div></div>

<div class="bilingual-unit"><div lang="en"><p>SCHLICHTING, R. D., AND SCHNEIDER, F. B. “An approach to designing fault-tolerant computing systems.” Tech. Rep. TR 81-479, Dep. of Computer Sci., Cornell Univ., Nov. 1981.</p></div><div lang="zh-CN"><p>SCHLICHTING, R. D., 和 SCHNEIDER, F. B. 《设计容错计算系统的一种方法》 Tech. Rep. TR 81-479, Dep. of Computer Sci., Cornell Univ., Nov. 1981.</p></div></div>

<div class="bilingual-unit"><div lang="en"><p>SCHLICHTING, R. D., AND SCHNEIDER, F. B. “Using message passing for distributed programming: Proof rules and disciplines.” Tech. Rep. TR 82-491, Dep. of Computer Science, Cornell Univ., May 1982. (a)</p></div><div lang="zh-CN"><p>SCHLICHTING, R. D., 和 SCHNEIDER, F. B. 《用消息传递进行分布式编程：证明规则与规程》 Tech. Rep. TR 82-491, Dep. of Computer Science, Cornell Univ., May 1982. (a)</p></div></div>

<div class="bilingual-unit"><div lang="en"><p>SCHLICHTING, R. D., AND SCHNEIDER, F. B. “Understanding and using asynchronous message passing primitives.” In Proc. Symp. Principles of Distributed Computing (Ottawa, Canada, Aug. 18-20, 1982). ACM, New York, 1982, pp. 141-147. (b)</p></div><div lang="zh-CN"><p>SCHLICHTING, R. D., 和 SCHNEIDER, F. B. 《理解和使用异步消息传递原语》 载于 Proc. Symp. Principles of Distributed Computing (Ottawa, Canada, Aug. 18-20, 1982). ACM, New York, 1982, pp. 141-147. (b)</p></div></div>

<div class="bilingual-unit"><div lang="en"><p>SCHNEIDER, F. B. “Synchronization in distributed programs.” ACM Trans. Program. Lang. Syst. 4, 2 (Apr. 1982), 125-148.</p></div><div lang="zh-CN"><p>SCHNEIDER, F. B. 《分布式程序中的同步》 ACM Trans. Program. Lang. Syst. 4, 2 (Apr. 1982), 125-148.</p></div></div>

<div class="bilingual-unit"><div lang="en"><p>SCHNEIDER, F. B., AND BERNSTEIN, A. J. “Scheduling in Concurrent Pascal.” Oper. Syst. Rev. 12, 2 (Apr. 1978), 15-20.</p></div><div lang="zh-CN"><p>SCHNEIDER, F. B., 和 BERNSTEIN, A. J. 《Concurrent Pascal 中的调度》 Oper. Syst. Rev. 12, 2 (Apr. 1978), 15-20.</p></div></div>

<div class="bilingual-unit"><div lang="en"><p>SCHWARTZ, J. S. “Distributed synchronization of communicating sequential processes.” Tech. Rep., Dep. of Artificial Intelligence, Univ. of Edinburgh, July 1978.</p></div><div lang="zh-CN"><p>SCHWARTZ, J. S. 《通信顺序进程的分布式同步》 Tech. Rep., Dep. of Artificial Intelligence, Univ. of Edinburgh, July 1978.</p></div></div>

<div class="bilingual-unit"><div lang="en"><p>SHAW, A. C. The Logical Design of Operating Systems. Prentice-Hall, Englewood Cliffs, N. J., 1974.</p></div><div lang="zh-CN"><p>SHAW, A. C. 《操作系统的逻辑设计》. Prentice-Hall, Englewood Cliffs, N. J., 1974.</p></div></div>

<div class="bilingual-unit"><div lang="en"><p>SHAW, A. C. “Software specification languages based on regular expressions.” In W. E. Riddle and R. E. Fairley (Eds.), Software Development Tools. Springer-Verlag, New York, 1980, pp. 148-175.</p></div><div lang="zh-CN"><p>SHAW, A. C. 《基于正则表达式的软件规约语言》 In W. E. Riddle and R. E. Fairley (Eds.), Software Development Tools. Springer-Verlag, New York, 1980, pp. 148-175.</p></div></div>

<div class="bilingual-unit"><div lang="en"><p>SHIELDS, M. W. “Adequate path expressions.” In Proc. Int. Symp. Semantics of Concurrent Computation, Lecture Notes in Computer Science, vol. 70. Springer-Verlag, New York, pp. 249-265.</p></div><div lang="zh-CN"><p>SHIELDS, M. W. 《充分的路径表达式》 载于 Proc. Int. Symp. Semantics of Concurrent Computation, Lecture Notes in Computer Science, vol. 70. Springer-Verlag, New York, pp. 249-265.</p></div></div>

<div class="bilingual-unit"><div lang="en"><p>SILBERSCHATZ, A. “On the input/output mechanism in Concurrent Pascal.” In Proc. COMPSAC ’77—IEEE Computer Society Computer Software and Applications Conference (Chicago, Ill., Nov. 1977). IEEE, New York, 1977, pp. 514-518.</p></div><div lang="zh-CN"><p>SILBERSCHATZ, A. 《论 Concurrent Pascal 中的输入／输出机制》 载于 Proc. COMPSAC ’77—IEEE Computer Society Computer Software and Applications Conference (Chicago, Ill., Nov. 1977). IEEE, New York, 1977, pp. 514-518.</p></div></div>

<div class="bilingual-unit"><div lang="en"><p>SILBERSCHATZ, A. “Communication and synchronization in distributed programs.” IEEE Trans. Softw. Eng. SE-5, 6 (Nov. 1979), 542-546.</p></div><div lang="zh-CN"><p>SILBERSCHATZ, A. 《分布式程序中的通信与同步》 IEEE Trans. Softw. Eng. SE-5, 6 (Nov. 1979), 542-546.</p></div></div>

<div class="bilingual-unit"><div lang="en"><p>SILBERSCHATZ, A., KIEBURTZ, R. B., AND BERNSTEIN, A. J. “Extending Concurrent Pascal to allow dynamic resource management.” IEEE Trans. Softw. Eng. SE-3, 3 (May 1977), 210-217.</p></div><div lang="zh-CN"><p>SILBERSCHATZ, A., KIEBURTZ, R. B., 和 BERNSTEIN, A. J. 《扩展 Concurrent Pascal 以支持动态资源管理》 IEEE Trans. Softw. Eng. SE-3, 3 (May 1977), 210-217.</p></div></div>

<div class="bilingual-unit"><div lang="en"><p>SOLOMON, M. H., AND FINKEL, R. A. “The Roscoe distributed operating system.” In Proc. 7th Symp. Operating System Principles (Pacific Grove, Calif., Dec. 10-12, 1979). ACM, New York, 1979, pp. 108-114.</p></div><div lang="zh-CN"><p>SOLOMON, M. H., 和 FINKEL, R. A. 《Roscoe 分布式操作系统》 载于 Proc. 7th Symp. Operating System Principles (Pacific Grove, Calif., Dec. 10-12, 1979). ACM, New York, 1979, pp. 108-114.</p></div></div>

<div class="bilingual-unit"><div lang="en"><p>SOUNDARARAJAN, N. “Axiomatic semantics of communicating sequential processes.” Tech. Rep., Dep. of Computer and Information Science, Ohio State Univ., 1981.</p></div><div lang="zh-CN"><p>SOUNDARARAJAN, N. 《通信顺序进程的公理语义》 Tech. Rep., Dep. of Computer and Information Science, Ohio State Univ., 1981.</p></div></div>

<div class="bilingual-unit"><div lang="en"><p>SPECTOR, A. Z. “Performing remote operations efficiently on a local computer network.” Commun. ACM 25, 4 (Apr. 1982), 246-260.</p></div><div lang="zh-CN"><p>SPECTOR, A. Z. 《在局部计算机网络上高效执行远程操作》 Commun. ACM 25, 4 (Apr. 1982), 246-260.</p></div></div>

<div class="bilingual-unit"><div lang="en"><p>U.S. DEPARTMENT OF DEFENSE. Programming Language Ada: Reference Manual, vol. 106, Lecture Notes in Computer Science. Springer-Verlag, New York, 1981.</p></div><div lang="zh-CN"><p>U.S. DEPARTMENT OF DEFENSE. 《Ada 程序设计语言参考手册》, vol. 106, Lecture Notes in Computer Science. Springer-Verlag, New York, 1981.</p></div></div>

<div class="bilingual-unit"><div lang="en"><p>VAN DE SNEPSCHEUT, J. L. A. “Synchronous communication between synchronization components.” Inform. Process. Lett. 13, 3 (Dec. 1981), 127-130.</p></div><div lang="zh-CN"><p>VAN DE SNEPSCHEUT, J. L. A. 《同步部件之间的同步通信》 Inform. Process. Lett. 13, 3 (Dec. 1981), 127-130.</p></div></div>

<div class="bilingual-unit"><div lang="en"><p>VAN WIJNGAARDEN, A., MAILLOUX, B. J., PECK, J. L., KOSTER, C. H. A., SINTZOFF, M., LINDSEY, C. H., MEERTENS, L. G. L. T., AND FISKER, R. G. “Revised report on the algorithm language ALGOL68.” Acta Inform. 5, 1-3 (1975), 1-236.</p></div><div lang="zh-CN"><p>VAN WIJNGAARDEN, A., MAILLOUX, B. J., PECK, J. L., KOSTER, C. H. A., SINTZOFF, M., LINDSEY, C. H., MEERTENS, L. G. L. T., 和 FISKER, R. G. 《算法语言 ALGOL68 修订报告》 Acta Inform. 5, 1-3 (1975), 1-236.</p></div></div>

<div class="bilingual-unit"><div lang="en"><p>WEGNER, P., AND SMOLKA, S. A. “Processes, tasks and monitors: A comparative study of concurrent programming primitives.” IEEE Trans. Softw. Eng., to appear, 1983.</p></div><div lang="zh-CN"><p>WEGNER, P., 和 SMOLKA, S. A. 《进程、任务与管程：并发编程原语的比较研究》 IEEE Trans. Softw. Eng., to appear, 1983.</p></div></div>

<div class="bilingual-unit"><div lang="en"><p>WELSH, J., AND BUSTARD, D. W. “Pascal-Plus—Another language for modular multiprogramming.” Softw. Pract. Exper. 9 (1979), 947-957.</p></div><div lang="zh-CN"><p>WELSH, J., 和 BUSTARD, D. W. 《Pascal-Plus：另一种用于模块化多道程序设计的语言》 Softw. Pract. Exper. 9 (1979), 947-957.</p></div></div>

<div class="bilingual-unit"><div lang="en"><p>WELSH, J., AND LISTER, A. “A comparative study of task communication in Ada.” Softw. Pract. Exper. 11 (1981), 257-290.</p></div><div lang="zh-CN"><p>WELSH, J., 和 LISTER, A. 《Ada 中任务通信的比较研究》 Softw. Pract. Exper. 11 (1981), 257-290.</p></div></div>

<div class="bilingual-unit"><div lang="en"><p>WETTSTEIN, H. “The problem of nested monitor cells revisited.” Oper. Syst. Rev. 12, 1 (Jan. 1978), 19-23.</p></div><div lang="zh-CN"><p>WETTSTEIN, H. 《再论嵌套管程调用问题》 Oper. Syst. Rev. 12, 1 (Jan. 1978), 19-23.</p></div></div>

<div class="bilingual-unit"><div lang="en"><p>WIRTH, N. “Modula: A language for modular multiprogramming.” Softw. Pract. Exper. 7 (1977), 3-35. (a)</p></div><div lang="zh-CN"><p>WIRTH, N. 《Modula：一种用于模块化多道程序设计的语言》 Softw. Pract. Exper. 7 (1977), 3-35. (a)</p></div></div>

<div class="bilingual-unit"><div lang="en"><p>WIRTH, N. “The use of Modula.” Softw. Pract. Exper. 7 (1977), 37-65. (b)</p></div><div lang="zh-CN"><p>WIRTH, N. 《Modula 的使用》 Softw. Pract. Exper. 7 (1977), 37-65. (b)</p></div></div>

<div class="bilingual-unit"><div lang="en"><p>WIRTH, N. “Design and implementation of Modula.” Softw. Pract. Exper. 7 (1977), 67-84. (c)</p></div><div lang="zh-CN"><p>WIRTH, N. 《Modula 的设计与实现》 Softw. Pract. Exper. 7 (1977), 67-84. (c)</p></div></div>

<div class="bilingual-unit"><div lang="en"><p>WIRTH, N. “Toward a discipline of real-time programming.” Commun. ACM 20, 8 (Aug. 1977), 577-583. (d)</p></div><div lang="zh-CN"><p>WIRTH, N. 《迈向实时程序设计规范》 Commun. ACM 20, 8 (Aug. 1977), 577-583. (d)</p></div></div>

<div class="bilingual-unit"><div lang="en"><p>WIRTH, N. Programming in Modula-2. Springer-Verlag, New York, 1982.</p></div><div lang="zh-CN"><p>WIRTH, N. 《用 Modula-2 编程》. Springer-Verlag, New York, 1982.</p></div></div>

<div class="bilingual-unit"><div lang="en"><p>WULF, W. A., RUSSELL, D. B., AND HABERMANN, A. N. BLISS: A language for systems programming. Commun. ACM 14, 12 (Dec. 1971), 780-790.</p></div><div lang="zh-CN"><p>WULF, W. A., RUSSELL, D. B., 和 HABERMANN, A. N. 《BLISS：一种系统程序设计语言》. Commun. ACM 14, 12 (Dec. 1971), 780-790.</p></div></div>

<div class="bilingual-unit"><div lang="en"><p>Received September 1982; final revision accepted February 1983</p></div><div lang="zh-CN"><p>1982 年 9 月收到稿件，1983 年 2 月接受最后修订稿。</p></div></div>
