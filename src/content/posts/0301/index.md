---
author: "C. A. R. Hoare"
pubDatetime: 2026-12-12T13:30:01+00:00
timezone: "UTC"
title: "Communicating Sequential Processes｜通信顺序进程"
contentType: "paper-translation"
area: "concurrent-programming"
lang: "zh-CN"
draft: false
featured: false
tags: ["论文", "并发编程", "CSP", "消息传递"]
description: "把输入、输出和并行组合引入程序记法，通过示例说明顺序进程如何通信。"
bilingual: true
---

<aside class="source-note">

- C. A. R. Hoare · [Communicating Sequential Processes](https://www.cs.cmu.edu/~crary/819-f09/Hoare78.pdf)
- Communications of the ACM 21(8), August 1978, 666–677 · [DOI](https://doi.org/10.1145/359576.359585)
- © 1978 ACM · 经美国计算机协会（ACM）许可转载 · [原版 PDF](/reposts/0301/original.pdf)

</aside>

<div class="bilingual-unit"><div lang="en"><p>Programming Techniques · S. L. Graham, R. L. Rivest, Editors</p></div><div lang="zh-CN"><p>程序设计技术专栏 · 编辑 S. L. Graham、R. L. Rivest</p></div></div>

<div class="bilingual-unit"><div lang="en"><p>C.A.R. Hoare · The Queen’s University · Belfast, Northern Ireland</p></div><div lang="zh-CN"><p>C.A.R. Hoare · 北爱尔兰贝尔法斯特女王大学</p></div></div>

<div class="bilingual-unit"><div lang="en"><p>This paper suggests that input and output are basic primitives of programming and that parallel composition of communicating sequential processes is a fundamental program structuring method. When combined with a development of Dijkstra's guarded command, these concepts are surprisingly versatile. Their use is illustrated by sample solutions of a variety of familiar programming exercises.</p></div><div lang="zh-CN"><p>本文提出，输入与输出是程序设计的基本原语，而通信顺序进程的并行组合则是一种基本的程序组织方法。将这些概念与 Dijkstra 的卫式命令的一种扩展结合起来，用途之广令人惊讶。文中通过多道常见程序设计练习的示例解答，说明这些概念的用法。</p></div></div>

<div class="bilingual-unit"><div lang="en"><p>Key Words and Phrases: programming, programming languages, programming primitives, program structures, parallel programming, concurrency, input, output, guarded commands, nondeterminacy, coroutines, procedures, multiple entries, multiple exits, classes, data representations, recursion, conditional critical regions, monitors, iterative arrays</p></div><div lang="zh-CN"><p>关键词和短语：程序设计、程序设计语言、程序设计原语、程序结构、并行程序设计、并发、输入、输出、卫式命令、非确定性、协程、过程、多入口、多出口、类、数据表示、递归、条件临界区、管程、迭代阵列。</p></div></div>

<div class="bilingual-unit"><div lang="en"><p>CR Categories: 4.20, 4.22, 4.32</p></div><div lang="zh-CN"><p>CR 分类：4.20、4.22、4.32。</p></div></div>

<div class="bilingual-unit"><div lang="en"><p>General permission to make fair use in teaching or research of all or part of this material is granted to individual readers and to nonprofit libraries acting for them provided that ACM's copyright notice is given and that reference is made to the publication, to its date of issue, and to the fact that reprinting privileges were granted by permission of the Association for Computing Machinery. To otherwise reprint a figure, table, other substantial excerpt, or the entire work requires specific permission as does republication, or systematic or multiple reproduction.</p></div><div lang="zh-CN"><p>一般许可个人读者及代其行事的非营利图书馆，在教学或研究中合理使用本文的全部或部分内容，条件是注明 ACM 的版权、原刊物及出版日期，并说明转载权由 Association for Computing Machinery 授予。在其他情况下，转载插图、表格、其他大段摘录或全文，均须取得专门许可；再版以及系统性或多份复制也同样需要专门许可。</p></div></div>

<div class="bilingual-unit"><div lang="en"><p>This research was supported by a Senior Fellowship of the Science Research Council.</p></div><div lang="zh-CN"><p>本研究得到科学研究委员会高级研究员资助。</p></div></div>

<div class="bilingual-unit"><div lang="en"><p>Author's present address: Programming Research Group, 45, Banbury Road, Oxford, England.</p></div><div lang="zh-CN"><p>作者现址：英国牛津市班伯里路 45 号，程序设计研究组。</p></div></div>

<div class="bilingual-unit"><div lang="en"><p>© 1978 ACM 0001-0782/78/0800-0666 $00.75</p></div><div lang="zh-CN"><p>© 1978 ACM 0001-0782/78/0800-0666，0.75 美元。</p></div></div>

## 1. Introduction｜1. 引言

<div class="bilingual-unit"><div lang="en"><p>Among the primitive concepts of computer programming, and of the high level languages in which programs are expressed, the action of assignment is familiar and well understood. In fact, any change of the internal state of a machine executing a program can be modeled as an assignment of a new value to some variable part of that machine. However, the operations of input and output, which affect the external environment of a machine, are not nearly so well understood. They are often added to a programming language only as an afterthought.</p></div><div lang="zh-CN"><p>在计算机程序设计以及用来表达程序的高级语言的各种基本概念中，赋值动作是人们所熟悉并且充分理解的。事实上，一台正在执行程序的机器，其内部状态的任何变化都可以建模为把一个新值赋给机器的某个可变部分。然而，对于会影响机器外部环境的输入和输出操作，人们的理解就远没有这样透彻。它们往往是事后才想到要加进程序设计语言里去的。</p></div></div>

<div class="bilingual-unit"><div lang="en"><p>Among the structuring methods for computer programs, three basic constructs have received widespread recognition and use: A repetitive construct (e.g. the while loop), an alternative construct (e.g. the conditional if..then..else), and normal sequential program composition (often denoted by a semicolon). Less agreement has been reached about the design of other important program structures, and many suggestions have been made: Subroutines (Fortran), procedures (Algol 60 [15]), entries (PL/I), coroutines (UNIX [17]), classes (SIMULA 67 [5]), processes and monitors (Concurrent Pascal [2]), clusters (CLU [13]), forms (ALPHARD [19]), actors (Hewitt [1]).</p></div><div lang="zh-CN"><p>在计算机程序的各种组织方法中，三种基本构造得到了普遍认可和广泛使用：重复构造（如 while 循环）、选择构造（如条件语句 if..then..else），以及通常的顺序程序组合（常用分号表示）。至于其他重要程序结构的设计，人们的意见就远没有这么一致，提出的建议也很多：子程序（Fortran）、过程（Algol 60 [15]）、入口（PL/I）、协程（UNIX [17]）、类（SIMULA 67 [5]）、进程和管程（Concurrent Pascal [2]）、簇（CLU [13]）、形式（ALPHARD [19]）、行动者（Hewitt [1]）。</p></div></div>

<div class="bilingual-unit"><div lang="en"><p>The traditional stored program digital computer has been designed primarily for deterministic execution of a single sequential program. Where the desire for greater speed has led to the introduction of parallelism, every attempt has been made to disguise this fact from the programmer, either by hardware itself (as in the multiple function units of the CDC 6600) or by the software (as in an I/O control package, or a multiprogrammed operating system). However, developments of processor technology suggest that a multiprocessor machine, constructed from a number of similar self-contained processors (each with its own store), may become more powerful, capacious, reliable, and economical than a machine which is disguised as a monoprocessor.</p></div><div lang="zh-CN"><p>传统的存储程序式数字计算机在设计上主要用于确定性地执行单个顺序程序。当为了追求更高的速度而引入并行性时，人们想方设法向程序员隐瞒这个事实，或靠硬件本身（如 CDC 6600 的多个功能部件），或靠软件（如 I/O 控制程序包或多道程序操作系统）。然而，处理器技术的发展表明，由多个相似而独立完备的处理器（每个都有自己的存储器）构成的多处理器机器，有可能比伪装成单处理器的机器更强大、容量更大、更可靠，也更经济。</p></div></div>

<div class="bilingual-unit"><div lang="en"><p>In order to use such a machine effectively on a single task, the component processors must be able to communicate and to synchronize with each other. Many methods of achieving this have been proposed. A widely adopted method of communication is by inspection and updating of a common store (as in Algol 68 [18], PL/I, and many machine codes). However, this can create severe problems in the construction of correct programs and it may lead to expense (e.g. crossbar switches) and unreliability (e.g. glitches) in some technologies of hardware implementation. A greater variety of methods has been proposed for synchronization: semaphores [6], events (PL/I), conditional critical regions [10], monitors and queues (Concurrent Pascal [2]), and path expressions [3]. Most of these are demonstrably adequate for their purpose, but there is no widely recognized criterion for choosing between them.</p></div><div lang="zh-CN"><p>若要有效地利用这样的机器来完成单项任务，组成它的各个处理器就必须能够彼此通信和同步。人们已经为此提出许多方法。一种广为采用的通信方法是查看和更新公共存储区（如 Algol 68 [18]、PL/I 和许多机器指令系统中的做法）。然而，这会给构造正确的程序带来严重困难，并且在某些硬件实现技术下，可能导致成本高昂（如需使用纵横开关）和可靠性降低（如出现毛刺）。人们为同步提出的方法更是多种多样：信号量 [6]、事件（PL/I）、条件临界区 [10]、管程和队列（Concurrent Pascal [2]），以及路径表达式 [3]。其中大多数方法都可以证明足以达到各自的目的，但至今还没有广为认可的准则来指导我们如何在它们之间作选择。</p></div></div>

<div class="bilingual-unit"><div lang="en"><p>This paper makes an ambitious attempt to find a single simple solution to all these problems. The essential proposals are:</p></div><div lang="zh-CN"><p>本文作一个颇有雄心的尝试，希望找到一种简单的办法，一并解决上述所有问题。主要建议如下：</p></div></div>

<div class="bilingual-unit"><div lang="en"><p>(1) Dijkstra's guarded commands [8] are adopted (with a slight change of notation) as sequential control structures, and as the sole means of introducing and controlling nondeterminism.</p></div><div lang="zh-CN"><p>（1）采用 Dijkstra 的卫式命令 [8]（记法略有改动）作为顺序控制结构，并把它作为引入和控制非确定性的唯一手段。</p></div></div>

<div class="bilingual-unit"><div lang="en"><p>(2) A parallel command, based on Dijkstra's parbegin [6], specifies concurrent execution of its constituent sequential commands (processes). All the processes start simultaneously, and the parallel command ends only when they are all finished. They may not communicate with each other by updating global variables.</p></div><div lang="zh-CN"><p>（2）一种以 Dijkstra 的 parbegin [6] 为基础的并行命令，规定其各组成顺序命令（进程）并发执行。所有进程同时启动，只有等它们全部结束，并行命令才结束。各进程不得通过更新全局变量彼此通信。</p></div></div>

<div class="bilingual-unit"><div lang="en"><p>(3) Simple forms of input and output command are introduced. They are used for communication between concurrent processes.</p></div><div lang="zh-CN"><p>（3）引入简单形式的输入命令和输出命令，用于并发进程之间的通信。</p></div></div>

<div class="bilingual-unit"><div lang="en"><p>(4) Such communication occurs when one process names another as destination for output and the second process names the first as source for input. In this case, the value to be output is copied from the first process to the second. There is no automatic buffering: In general, an input or output command is delayed until the other process is ready with the corresponding output or input. Such delay is invisible to the delayed process.</p></div><div lang="zh-CN"><p>（4）当一个进程指定另一个进程为输出目的地，且后者指定前者为输入来源时，这样的通信就会发生。这时，要输出的值从第一个进程复制到第二个进程。这里没有自动缓冲：一般说来，输入或输出命令会被推迟，直到对方进程准备好执行相应的输出或输入。这种延迟对被推迟的进程是不可见的。</p></div></div>

<div class="bilingual-unit"><div lang="en"><p>(5) Input commands may appear in guards. A guarded command with an input guard is selected for execution only if and when the source named in the input command is ready to execute the corresponding output command. If several input guards of a set of alternatives have ready destinations, only one is selected and the others have no effect; but the choice between them is arbitrary. In an efficient implementation, an output command which has been ready for a long time should be favored; but the definition of a language cannot specify this since the relative speed of execution of the processes is undefined.</p></div><div lang="zh-CN"><p>（5）输入命令可以出现在卫式中。只有当输入命令指定的源进程准备好执行相应的输出命令时，带有输入卫式的卫式命令才会被选中执行。如果一组备选项中有几个输入卫式的目的地都已就绪，就只选其中一个，其余的都不起作用；至于选哪一个，则可以任意决定。在高效的实现中，应当优先照顾已经就绪很久的输出命令；但语言定义不能作此规定，因为进程执行的相对速度并无定义。</p></div></div>

<div class="bilingual-unit"><div lang="en"><p>(6) A repetitive command may have input guards. If all the sources named by them have terminated, then the repetitive command also terminates.</p></div><div lang="zh-CN"><p>（6）重复命令可以带有输入卫式。如果这些卫式所指定的源进程已全部终止，那么重复命令也随之终止。</p></div></div>

<div class="bilingual-unit"><div lang="en"><p>(7) A simple pattern-matching feature, similar to that of [16], is used to discriminate the structure of an input message, and to access its components in a secure fashion. This feature is used to inhibit input of messages that do not match the specified pattern.</p></div><div lang="zh-CN"><p>（7）使用与文献 [16] 类似的简单模式匹配功能，来辨别输入消息的结构并安全地访问其各个分量。这项功能用于阻止输入与指定模式不匹配的消息。</p></div></div>

<div class="bilingual-unit"><div lang="en"><p>The programs expressed in the proposed language are intended to be implementable both by a conventional machine with a single main store, and by a fixed network of processors connected by input/output channels (although very different optimizations are appropriate in the different cases). It is consequently a rather static language: The text of a program determines a fixed upper bound on the number of processes operating concurrently; there is no recursion and no facility for process-valued variables. In other respects also, the language has been stripped to the barest minimum necessary for explanation of its more novel features.</p></div><div lang="zh-CN"><p>用所提议的语言编写的程序，意在既能在只有一个主存储器的传统机器上实现，又能在由输入输出通道连接起来的固定处理器网络上实现（尽管在这两种情况下适用的优化方法相去甚远）。因此，这是一种相当静态的语言：程序文本为并发运行的进程数规定了一个固定的上界；没有递归，也没有以进程为值的变量。在其他方面，这种语言也精简到了仅够说明其中较新颖特性的最低限度。</p></div></div>

<div class="bilingual-unit"><div lang="en"><p>The concept of a communicating sequential process is shown in Sections 3–5 to provide a method of expressing solutions to many simple programming exercises which have previously been employed to illustrate the use of various proposed programming language features. This suggests that the process may constitute a synthesis of a number of familiar and new programming ideas. The reader is invited to skip the examples which do not interest him.</p></div><div lang="zh-CN"><p>第 3 至第 5 节将说明，通信顺序进程这一概念提供了一种方法，可用来表达许多简单程序设计练习的解法；这些练习过去曾用来说明人们提出的种种程序设计语言特性的用途。这表明，进程或许能把若干熟悉的和新颖的程序设计思想综合起来。读者可以跳过自己不感兴趣的例子。</p></div></div>

<div class="bilingual-unit"><div lang="en"><p>However, this paper also ignores many serious problems. The most serious is that it fails to suggest any proof method to assist in the development and verification of correct programs. Secondly, it pays no attention to the problems of efficient implementation, which may be particularly serious on a traditional sequential computer. It is probable that a solution to these problems will require (1) imposition of restrictions in the use of the proposed features; (2) reintroduction of distinctive notations for the most common and useful special cases; (3) development of automatic optimization techniques; and (4) the design of appropriate hardware.</p></div><div lang="zh-CN"><p>不过，本文也略过了许多严重的问题。最严重的是，它未能提出任何证明方法来帮助开发和验证正确的程序。其次，它完全没有考虑高效实现的问题，而在传统的顺序计算机上，这些问题可能尤为严重。解决这些问题可能需要：（1）对所提议特性的使用施加限制；（2）为最常见、最有用的特殊情形重新引入有区别的记法；（3）发展自动优化技术；（4）设计合适的硬件。</p></div></div>

<div class="bilingual-unit"><div lang="en"><p>Thus the concepts and notations introduced in this paper (although described in the next section in the form of a programming language fragment) should not be regarded as suitable for use as a programming language, either for abstract or for concrete programming. They are at best only a partial solution to the problems tackled. Further discussion of these and other points will be found in Section 7.</p></div><div lang="zh-CN"><p>因此，本文引入的概念和记法（虽然下一节用程序设计语言片段的形式描述它们），无论对抽象程序设计还是具体程序设计，都不应视为适于直接用作程序设计语言。它们至多只部分解决了所要处理的问题。第 7 节将进一步讨论这些问题以及其他一些问题。</p></div></div>

## 2. Concepts and Notations｜2. 概念与记法

<div class="bilingual-unit"><div lang="en"><p>The style of the following description is borrowed from Algol 60 [15]. Types, declarations, and expressions have not been treated; in the examples, a Pascal-like notation [20] has usually been adopted. The curly braces { } have been introduced into BNF to denote none or more repetitions of the enclosed material. (Sentences in parentheses refer to an implementation: they are not strictly part of a language definition.)</p></div><div lang="zh-CN"><p>下面的描述方式借鉴了 Algol 60 [15]。这里不讨论类型、声明和表达式；例子中通常采用类似 Pascal 的记法 [20]。在 BNF 中引入花括号 { }，表示其中的内容可重复零次或多次。（圆括号内的话涉及实现，严格说来不属于语言定义。）</p></div></div>

```text
<command> ::= <simple command>|<structured command>
<simple command> ::= <null command>|<assignment command>
        |<input command>|<output command>
<structured command> ::= <alternative command>
        |<repetitive command>|<parallel command>
<null command> ::= skip
<command list> ::= {<declaration>; |<command>;} <command>
```

<div class="bilingual-unit"><div lang="en"><p>A command specifies the behavior of a device executing the command. It may succeed or fail. Execution of a simple command, if successful, may have an effect on the internal state of the executing device (in the case of assignment), or on its external environment (in the case of output), or on both (in the case of input). Execution of a structured command involves execution of some or all of its constituent commands, and if any of these fail, so does the structured command. (In this case, whenever possible, an implementation should provide some kind of comprehensible error diagnostic message.)</p></div><div lang="zh-CN"><p>命令规定执行它的设备的行为。命令可能成功，也可能失败。简单命令若执行成功，可能对执行设备的内部状态产生影响（赋值时），或对其外部环境产生影响（输出时），或同时影响两者（输入时）。执行结构化命令要执行其组成命令中的一部分或全部，只要其中任何一个失败，结构化命令也就失败。（这时，只要有可能，实现就应提供某种可以理解的错误诊断信息。）</p></div></div>

<div class="bilingual-unit"><div lang="en"><p>A null command has no effect and never fails.</p></div><div lang="zh-CN"><p>空命令没有任何作用，也永不失败。</p></div></div>

<div class="bilingual-unit"><div lang="en"><p>A command list specifies sequential execution of its constituent commands in the order written. Each declaration introduces a fresh variable with a scope which extends from its declaration to the end of the command list.</p></div><div lang="zh-CN"><p>命令表规定其中的各条命令按书写顺序依次执行。每个声明引入一个新的变量，其作用域从声明处起，直到该命令表末尾。</p></div></div>

### 2.1 Parallel Commands｜2.1 并行命令

```text
<parallel command> ::= [<process>{||<process>}]
<process> ::= <process label> <command list>
<process label> ::= <empty>|<identifier> ::
        |<identifier>(<label subscript>{,<label subscript>}) ::
<label subscript> ::= <integer constant>|<range>
<integer constant> ::= <numeral>|<bound variable>
<bound variable> ::= <identifier>
<range> ::= <bound variable>:<lower bound>..<upper bound>
<lower bound> ::= <integer constant>
<upper bound> ::= <integer constant>
```

<div class="bilingual-unit"><div lang="en"><p>Each process of a parallel command must be disjoint from every other process of the command, in the sense that it does not mention any variable which occurs as a target variable (see Sections 2.2 and 2.3) in any other process.</p></div><div lang="zh-CN"><p>并行命令中的每个进程都必须与该命令的其他所有进程互不相交；这里的意思是，一个进程不得提及在任何其他进程中作为目标变量出现的变量（见第 2.2、2.3 节）。</p></div></div>

<div class="bilingual-unit"><div lang="en"><p>A process label without subscripts, or one whose label subscripts are all integer constants, serves as a name for the command list to which it is prefixed; its scope extends over the whole of the parallel command. A process whose label subscripts include one or more ranges stands for a series of processes, each with the same label and command list, except that each has a different combination of values substituted for the bound variables. These values range between the lower bound and the upper bound inclusive. For example, X(i:1..n) :: CL stands for</p></div><div lang="zh-CN"><p>没有下标或各个标号下标均为整型常量的进程标号，用来为其后的命令表命名；其作用域覆盖整个并行命令。一个进程如果在标号下标中包含一个或多个范围，就代表一系列进程。它们具有相同的标号和命令表，唯一的区别在于每个进程用不同的一组值来替换约束变量。取值从下界到上界，包括两端。例如，X(i:1..n) :: CL 代表</p></div></div>

$$
X(1)\mathbin{::}\mathrm{CL}_{1}\parallel X(2)\mathbin{::}\mathrm{CL}_{2}\parallel\cdots\parallel X(n)\mathbin{::}\mathrm{CL}_{n}
$$

<div class="bilingual-unit"><div lang="en"><p>where each CLⱼ is formed from CL by replacing every occurrence of the bound variable i by the numeral j. After all such expansions, each process label in a parallel command must occur only once and the processes must be well formed and disjoint.</p></div><div lang="zh-CN"><p>其中，每个 CLⱼ 都由 CL 生成，方法是将其中约束变量 i 的每一次出现都替换为数码 j。完成所有这些展开后，并行命令中的每个进程标号都必须恰好出现一次，各进程必须合乎构造规则并且互不相交。</p></div></div>

<div class="bilingual-unit"><div lang="en"><p>A parallel command specifies concurrent execution of its constituent processes. They all start simultaneously and the parallel command terminates successfully only if and when they have all successfully terminated. The relative speed with which they are executed is arbitrary.</p></div><div lang="zh-CN"><p>并行命令规定组成它的各个进程并发执行。它们全部同时启动，当且仅当所有进程均已成功终止时，并行命令才成功终止。各进程的相对执行速度任意。</p></div></div>

<div class="bilingual-unit"><div lang="en"><p>Examples:</p></div><div lang="zh-CN"><p>示例：</p></div></div>

```text
(1) [cardreader?cardimage||lineprinter!lineimage]
```

<div class="bilingual-unit"><div lang="en"><p>Performs the two constituent commands in parallel, and terminates only when both operations are complete. The time taken may be as low as the longer of the times taken by each constituent process, i.e. the sum of its computing, waiting, and transfer times.</p></div><div lang="zh-CN"><p>并行执行所包含的两条命令，仅在两项操作均完成时才终止。耗时最短可以等于两个组成进程各自所需时间中较长的那个。一个进程的耗时就是其计算、等待和传输时间之和。</p></div></div>

```text
(2) [west :: DISASSEMBLE||X :: SQUASH||east :: ASSEMBLE]
```

<div class="bilingual-unit"><div lang="en"><p>The three processes have the names "west," "X," and "east." The capitalized words stand for command lists which will be defined in later examples.</p></div><div lang="zh-CN"><p>这三个进程分别名为“west”“X”和“east”。大写的单词代表将在后面的例子中定义的命令表。</p></div></div>

```text
(3) [room :: ROOM||fork(i:0..4) :: FORK||phil(i:0..4) :: PHIL]
```

<div class="bilingual-unit"><div lang="en"><p>There are eleven processes. The behavior of "room" is specified by the command list ROOM. The behavior of the five processes fork(0), fork(1), fork(2), fork(3), fork(4), is specified by the command list FORK, within which the bound variable i indicates the identity of the particular fork. Similar remarks apply to the five processes PHIL.</p></div><div lang="zh-CN"><p>这里有十一个进程。“room”的行为由命令表 ROOM 规定。五个进程 fork(0)、fork(1)、fork(2)、fork(3)、fork(4) 的行为都由命令表 FORK 规定，其中的约束变量 i 指明具体是哪一把叉子。五个 PHIL 进程的情况与此类似。</p></div></div>

### 2.2 Assignment Commands｜2.2 赋值命令

```text
<assignment command> ::= <target variable> := <expression>
<expression> ::= <simple expression>|<structured expression>
<structured expression> ::= <constructor>(<expression list>)
<constructor> ::= <identifier>|<empty>
<expression list> ::= <empty>|<expression>{,<expression>}
<target variable> ::= <simple variable>|<structured target>
<structured target> ::= <constructor>(<target variable list>)
<target variable list> ::= <empty>|<target variable>
        {,<target variable>}
```

<div class="bilingual-unit"><div lang="en"><p>An expression denotes a value which is computed by an executing device by application of its constituent operators to the specified operands. The value of an expression is undefined if any of these operations are undefined. The value denoted by a simple expression may be simple or structured. The value denoted by a structured expression is structured; its constructor is that of the expression, and its components are the list of values denoted by the constituent expressions of the expression list.</p></div><div lang="zh-CN"><p>表达式表示一个值，执行设备通过把表达式中的各个运算符施加于指定的操作数来求得这个值。若其中任何一个运算未定义，则表达式的值也未定义。简单表达式所表示的值可以是简单值，也可以是结构化值。结构化表达式表示的值是结构化的，其构造子就是该表达式的构造子，其各分量则是表达式表中各组成表达式所表示的那一列值。</p></div></div>

<div class="bilingual-unit"><div lang="en"><p>An assignment command specifies evaluation of its expression, and assignment of the denoted value to the target variable. A simple target variable may have assigned to it a simple or a structured value. A structured target variable may have assigned to it a structured value, with the same constructor. The effect of such assignment is to assign to each constituent simpler variable of the structured target the value of the corresponding component of the structured value. Consequently, the value denoted by the target variable, if evaluated after a successful assignment, is the same as the value denoted by the expression, as evaluated before the assignment.</p></div><div lang="zh-CN"><p>赋值命令规定对其中的表达式求值，并把表达式表示的值赋给目标变量。可以给简单目标变量赋简单值或结构化值。可以给结构化目标变量赋一个具有相同构造子的结构化值。这种赋值的效果是，把结构化值中相应分量的值赋给结构化目标中每个较简单的组成变量。因此，在赋值成功后对目标变量求值，所得的值等于在赋值前对表达式求值所得的值。</p></div></div>

<div class="bilingual-unit"><div lang="en"><p>An assignment fails if the value of its expression is undefined, or if that value does not match the target variable, in the following sense: A simple target variable matches any value of its type. A structured target variable matches a structured value, provided that: (1) they have the same constructor, (2) the target variable list is the same length as the list of components of the value, (3) each target variable of the list matches the corresponding component of the value list. A structured value with no components is known as a "signal."</p></div><div lang="zh-CN"><p>如果表达式的值未定义，或者该值与目标变量不匹配，赋值就失败。这里“匹配”的含义如下：简单目标变量与其类型的任一值都匹配。结构化目标变量与结构化值匹配的条件是：（1）二者有相同的构造子；（2）目标变量表的长度与值的分量表的长度相同；（3）表中每个目标变量都与值表中相应的分量匹配。没有分量的结构化值称为“信号”。</p></div></div>

<div class="bilingual-unit"><div lang="en"><p>Examples:</p></div><div lang="zh-CN"><p>示例：</p></div></div>

<table><tbody><tr><td><code>(1) x := x + 1</code></td><td><div lang="en">the value of x after the assignment is the same as the value of x + 1 before.</div><div lang="zh-CN">赋值后 x 的值等于赋值前 x + 1 的值。</div></td></tr><tr><td><code>(2) (x, y) := (y, x)</code></td><td><div lang="en">exchanges the values of x and y.</div><div lang="zh-CN">交换 x 和 y 的值。</div></td></tr><tr><td><code>(3) x := cons(left, right)</code></td><td><div lang="en">constructs a structured value and assigns it to x.</div><div lang="zh-CN">构造一个结构化值并赋给 x。</div></td></tr><tr><td><code>(4) cons(left, right) := x</code></td><td><div lang="en">fails if x does not have the form cons(y, z); but if it does, then y is assigned to left, and z is assigned to right.</div><div lang="zh-CN">如果 x 不具有 cons(y, z) 的形式就失败；如果具有这种形式，就把 y 赋给 left，把 z 赋给 right。</div></td></tr><tr><td><code>(5) insert(n) := insert(2*x + 1)</code></td><td><div lang="en">equivalent to n := 2*x + 1.</div><div lang="zh-CN">等价于 n := 2*x + 1。</div></td></tr><tr><td><code>(6) c := P( )</code></td><td><div lang="en">assigns to c a “signal” with constructor P, and no components.</div><div lang="zh-CN">给 c 赋一个构造子为 P、不含分量的“信号”。</div></td></tr><tr><td><code>(7) P( ) := c</code></td><td><div lang="en">fails if the value of c is not P( ); otherwise has no effect.</div><div lang="zh-CN">如果 c 的值不是 P( ) 就失败；否则没有任何效果。</div></td></tr><tr><td><code>(8) insert(n) := has(n)</code></td><td><div lang="en">fails, due to mismatch.</div><div lang="zh-CN">因不匹配而失败。</div></td></tr></tbody></table>

<div class="bilingual-unit"><div lang="en"><p>Note: Successful execution of both (3) and (4) ensures the truth of the postcondition x = cons(left, right); but (3) does so by changing x and (4) does so by changing left and right. Example (4) will fail if there is no value of left and right which satisfies the postcondition.</p></div><div lang="zh-CN"><p>注：例（3）和例（4）成功执行后都保证后置条件 x = cons(left, right) 成立；不过，（3）通过改变 x 达到这一点，而（4）通过改变 left 和 right 达到这一点。如果不存在使后置条件成立的 left 和 right 的值，例（4）就会失败。</p></div></div>

### 2.3 Input and Output Commands｜2.3 输入与输出命令

```text
<input command> ::= <source>?<target variable>
<output command> ::= <destination>!<expression>
<source> ::= <process name>
<destination> ::= <process name>
<process name> ::= <identifier>|<identifier>(<subscripts>)
<subscripts> ::= <integer expression>{,<integer expression>}
```

<div class="bilingual-unit"><div lang="en"><p>Input and output commands specify communication between two concurrently operating sequential processes. Such a process may be implemented in hardware as a special-purpose device (e.g. cardreader or lineprinter), or its behavior may be specified by one of the constituent processes of a parallel command. Communication occurs between two processes of a parallel command whenever (1) an input command in one process specifies as its source the process name of the other process; (2) an output command in the other process specifies as its destination the process name of the first process; and (3) the target variable of the input command matches the value denoted by the expression of the output command. On these conditions, the input and output commands are said to correspond. Commands which correspond are executed simultaneously, and their combined effect is to assign the value of the expression of the output command to the target variable of the input command.</p></div><div lang="zh-CN"><p>输入和输出命令规定两个并发运行的顺序进程之间的通信。这样的进程可以用硬件实现为一台专用设备（如读卡机或行式打印机），其行为也可以由一条并行命令的某个组成进程来规定。并行命令中的两个进程在下列条件同时成立时发生通信：（1）一个进程中的输入命令指定另一进程的进程名为来源；（2）另一进程中的输出命令指定第一个进程的进程名为目的地；（3）输入命令的目标变量与输出命令中表达式所表示的值匹配。在这些条件下，称这两条输入和输出命令相互对应。相互对应的命令同时执行，合起来的效果是把输出命令中表达式的值赋给输入命令的目标变量。</p></div></div>

<div class="bilingual-unit"><div lang="en"><p>An input command fails if its source is terminated. An output command fails if its destination is terminated or if its expression is undefined.</p></div><div lang="zh-CN"><p>若输入命令的源进程已终止，输入命令就失败。若输出命令的目的进程已终止，或者其表达式未定义，输出命令就失败。</p></div></div>

<div class="bilingual-unit"><div lang="en"><p>(The requirement of synchronization of input and output commands means that an implementation will have to delay whichever of the two commands happens to be ready first. The delay is ended when the corresponding command in the other process is also ready, or when the other process terminates. In the latter case the first command fails. It is also possible that the delay will never be ended, for example, if a group of processes are attempting communication but none of their input and output commands correspond with each other. This form of failure is known as a deadlock.)</p></div><div lang="zh-CN"><p>（输入和输出命令必须同步，这意味着实现必须让两条命令中先就绪的那一条等待。待另一进程中的对应命令也就绪，或另一进程终止，等待才结束。若发生后一种情况，先就绪的命令便告失败。也可能永远等不到结束。例如，一组进程试图通信，但它们的输入命令和输出命令中没有任何一对相互对应。这种形式的失败称为死锁。）</p></div></div>

<div class="bilingual-unit"><div lang="en"><p>Examples:</p></div><div lang="zh-CN"><p>示例：</p></div></div>

<table><tbody><tr><td><code>(1) cardreader?cardimage</code></td><td><div lang="en">from cardreader, read a card and assign its value (an array of characters) to the variable cardimage</div><div lang="zh-CN">从 cardreader 读入一张卡片，并把它的值（一个字符数组）赋给变量 cardimage</div></td></tr><tr><td><code>(2) lineprinter!lineimage</code></td><td><div lang="en">to lineprinter, send the value of lineimage for printing</div><div lang="zh-CN">将 lineimage 的值发给 lineprinter 打印</div></td></tr><tr><td><code>(3) X?(x, y)</code></td><td><div lang="en">from process named X, input a pair of values and assign them to x and y</div><div lang="zh-CN">从名为 X 的进程输入一对值，并将它们分别赋给 x 和 y</div></td></tr><tr><td><code>(4) DIV!(3*a + b, 13)</code></td><td><div lang="en">to process DIV, output the two specified values.</div><div lang="zh-CN">向进程 DIV 输出所指定的两个值。</div></td></tr></tbody></table>

<div class="bilingual-unit"><div lang="en"><p>Note: If a process named DIV issues command (3), and a process named X issues command (4), these are executed simultaneously, and have the same effect as the assignment: (x, y) := (3*a + b, 13) (≡ x := 3*a + b; y := 13).</p></div><div lang="zh-CN"><p>注：如果名为 DIV 的进程发出命令（3），而名为 X 的进程发出命令（4），二者将同时执行，效果与赋值 <code>(x, y) := (3*a + b, 13)</code>（即 <code>x := 3*a + b; y := 13</code>）相同。</p></div></div>

<table><tbody><tr><td><code>(5) console(i)?c</code></td><td><div lang="en">from the ith element of an array of consoles, input a value and assign it to c</div><div lang="zh-CN">从控制台数组的第 i 个元素输入一个值，并赋给 c</div></td></tr><tr><td><code>(6) console(j − 1)!"A"</code></td><td><div lang="en">to the (j − 1)th console, output character “A”</div><div lang="zh-CN">向第 j − 1 个控制台输出字符“A”</div></td></tr><tr><td><code>(7) X(i)?V( )</code></td><td><div lang="en">from the ith of an array of processes X, input a signal V( ); refuse to input any other signal</div><div lang="zh-CN">从进程数组 X 中的第 i 个进程输入一个信号 V( )；拒绝输入其他任何信号</div></td></tr><tr><td><code>(8) sem!P( )</code></td><td><div lang="en">to sem output a signal P( )</div><div lang="zh-CN">向 sem 输出一个信号 P( )</div></td></tr></tbody></table>

### 2.4 Alternative and Repetitive Commands｜2.4 选择命令和重复命令

```text
<repetitive command> ::= *<alternative command>
<alternative command> ::= [<guarded command>
        {□<guarded command>}]
<guarded command> ::= <guard> → <command list>
        |(<range>{,<range>})<guard> → <command list>
<guard> ::= <guard list>|<guard list>;<input command>
        |<input command>
<guard list> ::= <guard element>{;<guard element>}
<guard element> ::= <boolean expression>|<declaration>
```

<div class="bilingual-unit"><div lang="en"><p>A guarded command with one or more ranges stands for a series of guarded commands, each with the same guard and command list, except that each has a different combination of values substituted for the bound variables. The values range between the lower bound and upper bound inclusive. For example, (i:1..n)G → CL stands for</p></div><div lang="zh-CN"><p>带有一个或多个范围的卫式命令代表一系列卫式命令。它们具有相同的卫式和命令表，区别只在于各自用不同的一组值替换约束变量。这些值可以从下界取到上界，包括两端。例如，(i:1..n)G → CL 代表</p></div></div>

$$
G_1\to\mathrm{CL}_1\mathbin{\square} G_2\to\mathrm{CL}_2\mathbin{\square}\cdots\mathbin{\square} G_n\to\mathrm{CL}_n
$$

<div class="bilingual-unit"><div lang="en"><p>where each Gⱼ → CLⱼ is formed from G → CL by replacing every occurrence of the bound variable i by the numeral j.</p></div><div lang="zh-CN"><p>其中，每个 Gⱼ → CLⱼ 都由 G → CL 生成，方法是把其中约束变量 i 的每一次出现都替换成数码 j。</p></div></div>

<div class="bilingual-unit"><div lang="en"><p>A guarded command is executed only if and when the execution of its guard does not fail. First its guard is executed and then its command list. A guard is executed by execution of its constituent elements from left to right. A Boolean expression is evaluated: If it denotes false, the guard fails; but an expression that denotes true has no effect. A declaration introduces a fresh variable with a scope that extends from the declaration to the end of the guarded command. An input command at the end of a guard is executed only if and when a corresponding output command is executed. (An implementation may test whether a guard fails simply by trying to execute it, and discontinuing execution if and when it fails. This is valid because such a discontinued execution has no effect on the state of the executing device.)</p></div><div lang="zh-CN"><p>仅当卫式的执行没有失败时，才执行相应的卫式命令。先执行卫式，再执行其命令表。执行卫式时，从左到右依次执行它的各个组成元素。碰到布尔表达式就求值：如果值为假，卫式便失败；值为真的表达式则不起作用。声明引入一个新变量，其作用域从声明处一直延伸到该卫式命令的末尾。卫式末尾的输入命令仅在相应的输出命令执行时才执行。（实现可以直接尝试执行卫式来检验它是否失败，一旦失败便中止执行。由于这种中止的执行对执行设备的状态没有影响，这样做是有效的。）</p></div></div>

<div class="bilingual-unit"><div lang="en"><p>An alternative command specifies execution of exactly one of its constituent guarded commands. Consequently, if all guards fail, the alternative command fails. Otherwise an arbitrary one with successfully executable guard is selected and executed. (An implementation should take advantage of its freedom of selection to ensure efficient execution and good response. For example, when input commands appear as guards, the command which corresponds to the earliest ready and matching output command should in general be preferred; and certainly, no executable and ready output command should be passed over unreasonably often.)</p></div><div lang="zh-CN"><p>选择命令规定，恰好执行组成它的卫式命令中的一条。因此，如果所有卫式都失败，选择命令就失败。否则，就从卫式可以成功执行的那些命令中任意选一条来执行。（实现应当利用这种选择自由，保证高效执行和良好响应。例如，当输入命令充当卫式时，一般应优先选择这样的命令：与它相对应且匹配的输出命令就绪最早。无论如何，不应过分频繁地跳过任何已就绪且可执行的输出命令。）</p></div></div>

<div class="bilingual-unit"><div lang="en"><p>A repetitive command specifies as many iterations as possible of its constituent alternative command. Consequently, when all guards fail, the repetitive command terminates with no effect. Otherwise, the alternative command is executed once and then the whole repetitive command is executed again. (Consider a repetitive command when all its true guard lists end in an input guard. Such a command may have to be delayed until either (1) an output command corresponding to one of the input guards becomes ready, or (2) all the sources named by the input guards have terminated. In case (2), the repetitive command terminates. If neither event ever occurs, the process fails (in deadlock.)</p></div><div lang="zh-CN"><p>重复命令规定，尽可能多次地重复执行构成它的那条选择命令。因此，当所有卫式都失败时，重复命令就终止，且不产生任何效果。否则，先执行一次选择命令，再重新执行整个重复命令。（考虑这样一条重复命令：所有值为真的卫式表都以输入卫式结束。这样的命令可能需要等待，直到（1）与某个输入卫式相对应的输出命令就绪，或者（2）输入卫式所指定的源进程全部终止。第（2）种情况下，重复命令终止。如果这两种情况始终都不发生，进程就失败了，即陷入死锁。）</p></div></div>

<div class="bilingual-unit"><div lang="en"><p>Examples:</p></div><div lang="zh-CN"><p>示例：</p></div></div>

```text
(1) [x ≥ y → m := x □ y ≥ x → m := y]
```

<div class="bilingual-unit"><div lang="en"><p>If x ≥ y, assign x to m; if y ≥ x assign y to m; if both x ≥ y and y ≥ x, either assignment can be executed.</p></div><div lang="zh-CN"><p>如果 x ≥ y，就把 x 赋给 m；如果 y ≥ x，就把 y 赋给 m；如果 x ≥ y 和 y ≥ x 同时成立，则两个赋值中的任一个都可以执行。</p></div></div>

```text
(2) i := 0; *[i < size; content(i) ≠ n → i := i + 1]
```

<div class="bilingual-unit"><div lang="en"><p>The repetitive command scans the elements content(i), for i = 0, 1, ... , until either i ≥ size, or a value equal to n is found.</p></div><div lang="zh-CN"><p>该重复命令依次扫描元素 content(i)，其中 i = 0, 1, …，直到 i ≥ size 或找到一个等于 n 的值。</p></div></div>

```text
(3) *[c:character; west?c → east!c]
```

<div class="bilingual-unit"><div lang="en"><p>This reads all the characters output by west, and outputs them one by one to east. The repetition terminates when the process west terminates.</p></div><div lang="zh-CN"><p>它读入 west 输出的所有字符，并将它们逐个输出给 east。进程 west 终止时，重复也终止。</p></div></div>

```text
(4) *[(i:1..10)continue(i); console(i)?c → X!(i, c); console(i)!ack( );
     continue(i) := (c ≠ sign off)]
```

<div class="bilingual-unit"><div lang="en"><p>This command inputs repeatedly from any of ten consoles, provided that the corresponding element of the Boolean array continue is true. The bound variable i identifies the originating console. Its value, together with the character just input, is output to X, and an acknowledgment signal is sent back to the originating console. If the character indicated "sign off," continue(i) is set false, to prevent further input from that console. The repetitive command terminates when all ten elements of continue are false. (An implementation should ensure that no console which is ready to provide input will be ignored unreasonably often.)</p></div><div lang="zh-CN"><p>这条命令反复从十个控制台中的任意一个输入，前提是布尔数组 continue 中相应的元素为真。约束变量 i 标明输入来自哪个控制台。它的值连同刚输入的字符一起输出给 X，并向发出该字符的控制台送回确认信号。若字符表示“签退”，则把 continue(i) 置为假，阻止再从该控制台输入。等到 continue 的十个元素全部为假时，重复命令就终止。（实现应确保任何已准备好提供输入的控制台都不会过于频繁地被忽略。）</p></div></div>

```text
(5) *[n:integer; X?insert(n) → INSERT
     □n:integer; X?has(n) → SEARCH; X!(i < size)
     ]
```

<div class="bilingual-unit"><div lang="en"><p>(Here, and elsewhere, capitalized words INSERT and SEARCH stand as abbreviations for program text defined separately.)</p></div><div lang="zh-CN"><p>（在这里及其他各处，大写的 INSERT 和 SEARCH 都是另行定义的程序文本的缩写。）</p></div></div>

<div class="bilingual-unit"><div lang="en"><p>On each iteration this command accepts from X either (a) a request to "insert(n)," (followed by INSERT) or (b) a question "has(n)," to which it outputs an answer back to X. The choice between (a) and (b) is made by the next output command in X. The repetitive command terminates when X does. If X sends a nonmatching message, deadlock will result.</p></div><div lang="zh-CN"><p>这条命令每次迭代从 X 接受下列两者之一：（a）一个“insert(n)”请求（随后执行 INSERT），或（b）一个“has(n)”询问，命令会把应答输出给 X。选择（a）还是（b），由 X 中下一条输出命令决定。X 终止时，重复命令也终止。如果 X 发出不匹配的消息，就会发生死锁。</p></div></div>

```text
(6) *[X?V( ) → val := val + 1
     □val > 0; Y?P( ) → val := val − 1
     ]
```

<div class="bilingual-unit"><div lang="en"><p>On each iteration, accept either a V( ) signal from X and increment val, or a P( ) signal from Y, and decrement val. But the second alternative cannot be selected unless val is positive (after which val will remain invariantly nonnegative). (When val &gt; 0, the choice depends on the relative speeds of X and Y, and is not determined.) The repetitive command will terminate when both X and Y are terminated, or when X is terminated and val ≤ 0.</p></div><div lang="zh-CN"><p>每次迭代，或者接受来自 X 的 V( ) 信号并将 val 加一，或者接受来自 Y 的 P( ) 信号并将 val 减一。不过，只有当 val 为正时才能选第二项（此后 val 将始终保持非负）。（当 val &gt; 0 时，选择取决于 X 和 Y 的相对速度，因而事先并不确定。）当 X 和 Y 都终止时，或当 X 已终止且 val ≤ 0 时，重复命令便终止。</p></div></div>

## 3. Coroutines｜3. 协程

<div class="bilingual-unit"><div lang="en"><p>In parallel programming coroutines appear as a more fundamental program structure than subroutines, which can be regarded as a special case (treated in the next section).</p></div><div lang="zh-CN"><p>在并行程序设计中，协程看来是比子程序更为基本的程序结构，子程序可以视为它的一个特例（下一节讨论）。</p></div></div>

### 3.1 COPY｜3.1 COPY（复制）

<div class="bilingual-unit"><div lang="en"><p>Problem: Write a process X to copy characters output by process west to process east.</p></div><div lang="zh-CN"><p>问题：编写一个进程 X，将进程 west 输出的字符复制到进程 east。</p></div></div>

<div class="bilingual-unit"><div lang="en"><p>Solution:</p></div><div lang="zh-CN"><p>解法：</p></div></div>

```text
X :: *[c:character; west?c → east!c]
```

<div class="bilingual-unit"><div lang="en"><p>Notes: (1) When west terminates, the input "west?c" will fail, causing termination of the repetitive command, and of process X. Any subsequent input command from east will fail. (2) Process X acts as a single-character buffer between west and east. It permits west to work on production of the next character, before east is ready to input the previous one.</p></div><div lang="zh-CN"><p>注：（1）west 终止时，输入“west?c”会失败，从而使重复命令和进程 X 终止。此后 east 发出的任何输入命令都会失败。（2）进程 X 在 west 和 east 之间起到单字符缓冲区的作用。它使 west 能够在 east 尚未准备好输入前一个字符时，就着手产生下一个字符。</p></div></div>

### 3.2 SQUASH｜3.2 SQUASH（压缩）

<div class="bilingual-unit"><div lang="en"><p>Problem: Adapt the previous program to replace every pair of consecutive asterisks "**" by an upward arrow "↑". Assume that the final character input is not an asterisk.</p></div><div lang="zh-CN"><p>问题：改写上一个程序，把每一对连续的星号“**”替换为一个向上箭头“↑”。假定输入的最后一个字符不是星号。</p></div></div>

<div class="bilingual-unit"><div lang="en"><p>Solution:</p></div><div lang="zh-CN"><p>解法：</p></div></div>

```text
X :: *[c:character; west?c →
       [c ≠ asterisk → east!c
       □c = asterisk → west?c;
            [c ≠ asterisk → east!asterisk; east!c
            □c = asterisk → east!upward arrow
       ] ]  ]
```

<div class="bilingual-unit"><div lang="en"><p>Notes: (1) Since west does not end with asterisk, the second "west?c" will not fail. (2) As an exercise, adapt this process to deal sensibly with input which ends with an odd number of asterisks.</p></div><div lang="zh-CN"><p>注：（1）由于 west 不以星号结束，第二个“west?c”不会失败。（2）作为练习，请改写这个进程，使它能够妥善处理以奇数个星号结尾的输入。</p></div></div>

### 3.3 DISASSEMBLE｜3.3 DISASSEMBLE（拆分）

<div class="bilingual-unit"><div lang="en"><p>Problem: to read cards from a cardfile and output to process X the stream of characters they contain. An extra space should be inserted at the end of each card.</p></div><div lang="zh-CN"><p>问题：从卡片文件读入卡片，把其中的字符流输出给进程 X。每张卡片的末尾应再插入一个空格。</p></div></div>

<div class="bilingual-unit"><div lang="en"><p>Solution:</p></div><div lang="zh-CN"><p>解法：</p></div></div>

```text
*[cardimage:(1..80)character; cardfile?cardimage →
    i:integer; i := 1;
    *[i ≤ 80 → X!cardimage(i); i := i + 1]
    X!space
]
```

<div class="bilingual-unit"><div lang="en"><p>Notes: (1) "(1..80)character" declares an array of 80 characters, with subscripts ranging between 1 and 80. (2) The repetitive command terminates when the cardfile process terminates.</p></div><div lang="zh-CN"><p>注：（1）“(1..80)character”声明一个包含 80 个字符的数组，下标从 1 到 80。（2）cardfile 进程终止时，重复命令也终止。</p></div></div>

### 3.4 ASSEMBLE｜3.4 ASSEMBLE（组装）

<div class="bilingual-unit"><div lang="en"><p>Problem: To read a stream of characters from process X and print them in lines of 125 characters on a lineprinter. The last line should be completed with spaces if necessary.</p></div><div lang="zh-CN"><p>问题：从进程 X 读入字符流，在行式打印机上以每行 125 个字符打印。必要时，最后一行用空格补齐。</p></div></div>

<div class="bilingual-unit"><div lang="en"><p>Solution:</p></div><div lang="zh-CN"><p>解法：</p></div></div>

```text
lineimage:(1..125)character;
i:integer; i := 1;
*[c:character; X?c →
    lineimage(i) := c;
    [i ≤ 124 → i := i + 1
    □i = 125 → lineprinter!lineimage; i := 1
]   ];
[i = 1 → skip
□i > 1 → *[i ≤ 125 → lineimage(i) := space; i := i + 1];
    lineprinter!lineimage
]
```

<div class="bilingual-unit"><div lang="en"><p>Note: (1) When X terminates, so will the first repetitive command of this process. The last line will then be printed, if it has any characters.</p></div><div lang="zh-CN"><p>注：（1）X 终止时，这个进程的第一条重复命令也将终止。只要最后一行含有字符，就会接着把它打印出来。</p></div></div>

### 3.5 Reformat｜3.5 重新编排格式

<div class="bilingual-unit"><div lang="en"><p>Problem: Read a sequence of cards of 80 characters each, and print the characters on a lineprinter at 125 characters per line. Every card should be followed by an extra space, and the last line should be completed with spaces if necessary.</p></div><div lang="zh-CN"><p>问题：读入一系列每张含 80 个字符的卡片，在行式打印机上按每行 125 个字符打印。每张卡片后应多加一个空格，必要时用空格补齐最后一行。</p></div></div>

<div class="bilingual-unit"><div lang="en"><p>Solution:</p></div><div lang="zh-CN"><p>解法：</p></div></div>

```text
[west::DISASSEMBLE||X::COPY||east::ASSEMBLE]
```

<div class="bilingual-unit"><div lang="en"><p>Notes: (1) The capitalized names stand for program text defined in previous sections. (2) The parallel command is designed to terminate after the cardfile has terminated. (3) This elementary problem is difficult to solve elegantly without coroutines.</p></div><div lang="zh-CN"><p>注：（1）大写的名称代表前面各节所定义的程序文本。（2）并行命令设计为在 cardfile 终止之后终止。（3）不用协程就很难优雅地解决这个初等问题。</p></div></div>

### 3.6 Conway’s Problem [4]｜3.6 Conway 问题 [4]

<div class="bilingual-unit"><div lang="en"><p>Problem: Adapt the above program to replace every pair of consecutive asterisks by an upward arrow.</p></div><div lang="zh-CN"><p>问题：改写上述程序，把每一对连续的星号替换成一个向上箭头。</p></div></div>

<div class="bilingual-unit"><div lang="en"><p>Solution:</p></div><div lang="zh-CN"><p>解法：</p></div></div>

```text
[west::DISASSEMBLE||X::SQUASH||east::ASSEMBLE]
```

## 4. Subroutines and Data Representations｜4. 子程序与数据表示

<div class="bilingual-unit"><div lang="en"><p>A conventional nonrecursive subroutine can be readily implemented as a coroutine, provided that (1) its parameters are called "by value" and "by result," and (2) it is disjoint from its calling program. Like a Fortran subroutine, a coroutine may retain the values of local variables (own variables, in Algol terms) and it may use input commands to achieve the effect of "multiple entry points" in a safer way than PL/I. Thus a coroutine can be used like a SIMULA class instance as a concrete representation for abstract data.</p></div><div lang="zh-CN"><p>只要满足两个条件，就很容易把一个传统的非递归子程序实现为协程：（1）它的参数按“值”和按“结果”传递；（2）它与调用它的程序互不相交。和 Fortran 子程序一样，协程可以保留局部变量的值（用 Algol 的术语来说，就是 own 变量），还可以利用输入命令，以比 PL/I 更安全的方式实现“多入口点”的效果。这样，协程就能像 SIMULA 的类实例一样，用作抽象数据的具体表示。</p></div></div>

<div class="bilingual-unit"><div lang="en"><p>A coroutine acting as a subroutine is a process operating concurrently with its user process in a parallel command: [subr::SUBROUTINE∥X::USER]. The SUBROUTINE will contain (or consist of) a repetitive command: *[X?(value params) → ... ; X!(result params)], where ... computes the results from the values input. The subroutine will terminate when its user does. The USER will call the subroutine by a pair of commands: subr!(arguments); ... ; subr?(results). Any commands between these two will be executed concurrently with the subroutine.</p></div><div lang="zh-CN"><p>充当子程序的协程是一个进程，在并行命令 <code>[subr::SUBROUTINE∥X::USER]</code> 中与其用户进程并发运行。SUBROUTINE 将包含一条重复命令（或者本身就由这条命令构成）：<code>*[X?(value params) → ... ; X!(result params)]</code>，其中省略号所代表的部分根据输入值算出结果。用户进程终止时，子程序也终止。USER 用一对命令调用子程序：<code>subr!(arguments); ... ; subr?(results)</code>。两条命令之间的任何命令都将与子程序并发执行。</p></div></div>

<div class="bilingual-unit"><div lang="en"><p>A multiple-entry subroutine, acting as a representation for data [11], will also contain a repetitive command which represents each entry by an alternative input to a structured target with the entry name as constructor. For example,</p></div><div lang="zh-CN"><p>充当数据表示 [11] 的多入口子程序同样包含一条重复命令，其中每个入口都用一种可选的输入表示。输入的目标是结构化目标，以入口名作构造子。例如，</p></div></div>

```text
*[X?entry1(value params) → ...
□X?entry2(value params) → ...
]
```

<div class="bilingual-unit"><div lang="en"><p>The calling process X will determine which of the alternatives is activated on each repetition. When X terminates, so does this repetitive command. A similar technique in the user program can achieve the effect of multiple exits.</p></div><div lang="zh-CN"><p>每次重复时，由调用进程 X 决定激活哪一个备选项。X 终止时，这条重复命令也终止。在用户程序中使用类似的技术，可以达到多出口的效果。</p></div></div>

<div class="bilingual-unit"><div lang="en"><p>A recursive subroutine can be simulated by an array of processes, one for each level of recursion. The user process is level zero. Each activation communicates its parameters and results with its predecessor and calls its successor if necessary:</p></div><div lang="zh-CN"><p>可以用一个进程数组来模拟递归子程序，每层递归对应一个进程。用户进程位于第零层。每个活动实例都与其前驱交换参数和结果，并在必要时调用其后继：</p></div></div>

```text
[recsub(0)::USER||recsub(i:1..reclimit)::RECSUB].
```

<div class="bilingual-unit"><div lang="en"><p>The user will call the first element of</p></div><div lang="zh-CN"><p>用户将调用 recsub 的第一个元素：</p></div></div>

```text
recsub: recsub(1)!(arguments); ... ; recsub(1)?(results);.
```

<div class="bilingual-unit"><div lang="en"><p>The imposition of a fixed upper bound on recursion depth is necessitated by the "static" design of the language.</p></div><div lang="zh-CN"><p>这种语言的“静态”设计，决定了必须为递归深度规定一个固定的上界。</p></div></div>

<div class="bilingual-unit"><div lang="en"><p>This clumsy simulation of recursion would be even more clumsy for a mutually recursive algorithm. It would not be recommended for conventional programming; it may be more suitable for an array of microprocessors for which the fixed upper bound is also realistic.</p></div><div lang="zh-CN"><p>这种模拟递归的办法已经很笨拙，对于相互递归的算法则会更为笨拙。不建议将它用于常规程序设计；它或许更适合微处理器阵列，因为固定上界对这类阵列也是切合实际的。</p></div></div>

<div class="bilingual-unit"><div lang="en"><p>In this section, we assume each subroutine is used only by a single user process (which may, of course, itself contain parallel commands).</p></div><div lang="zh-CN"><p>本节假定每个子程序只供一个用户进程使用（当然，该进程本身也可以包含并行命令）。</p></div></div>

### 4.1 Function: Division With Remainder｜4.1 函数：带余除法

<div class="bilingual-unit"><div lang="en"><p>Problem: Construct a process to represent a function-type subroutine, which accepts a positive dividend and divisor, and returns their integer quotient and remainder. Efficiency is of no concern.</p></div><div lang="zh-CN"><p>问题：构造一个进程来表示一个函数型子程序，接受正的被除数和除数，并返回两者相除的整数商和余数。效率不作考虑。</p></div></div>

<div class="bilingual-unit"><div lang="en"><p>Solution:</p></div><div lang="zh-CN"><p>解法：</p></div></div>

```text
[DIV::*[x,y:integer;X?(x,y) →
       quot,rem:integer;quot := 0; rem := x;
       *[rem ≥ y → rem := rem − y; quot := quot + 1];
       X!(quot,rem)
       ]
||X::USER
]
```

### 4.2 Recursion: Factorial｜4.2 递归：阶乘

<div class="bilingual-unit"><div lang="en"><p>Problem: Compute a factorial by the recursive method, to a given limit.</p></div><div lang="zh-CN"><p>问题：用递归法计算阶乘，递归深度有给定的上限。</p></div></div>

<div class="bilingual-unit"><div lang="en"><p>Solution:</p></div><div lang="zh-CN"><p>解法：</p></div></div>

```text
[fac(i:1..limit)::
 *[n:integer;fac(i − 1)?n →
    [n = 0 → fac(i − 1)!1
    □n > 0 → fac(i + 1)!n − 1;
       r:integer;fac(i + 1)?r;fac(i − 1)!(n * r)
    ] ]
||fac(0)::USER
]
```

<div class="bilingual-unit"><div lang="en"><p>Note: This unrealistic example introduces the technique of the "iterative array" which will be used to a better effect in later examples.</p></div><div lang="zh-CN"><p>注：这个不切实际的例子引出了“迭代阵列”技术，后面的例子将更好地运用它。</p></div></div>

### 4.3 Data Representation: Small Set of Integers [11]｜4.3 数据表示：小型整数集合 [11]

<div class="bilingual-unit"><div lang="en"><p>Problem: To represent a set of not more than 100 integers as a process, S, which accepts two kinds of instruction from its calling process X: (1) S!insert(n), insert the integer n in the set, and (2) S!has(n); ... ; S?b, b is set true if n is in the set, and false otherwise. The initial value of the set is empty.</p></div><div lang="zh-CN"><p>问题：用进程 S 表示一个至多含 100 个整数的集合。S 接受来自调用进程 X 的两种指令：（1）S!insert(n)，将整数 n 插入集合；（2）S!has(n); … ; S?b，如果 n 在集合中就把 b 置为真，否则把它置为假。集合初始为空。</p></div></div>

<div class="bilingual-unit"><div lang="en"><p>Solution:</p></div><div lang="zh-CN"><p>解法：</p></div></div>

```text
S::
content:(0..99)integer; size:integer; size := 0;
*[n:integer;X?has(n) → SEARCH;X!(i < size)
□n:integer; X?insert(n) → SEARCH;
    [i < size → skip
    □i = size; size < 100 →
        content (size) := n; size := size + 1
]   ]
```

<div class="bilingual-unit"><div lang="en"><p>where SEARCH is an abbreviation for:</p></div><div lang="zh-CN"><p>这里 SEARCH 是以下程序的缩写：</p></div></div>

```text
i:integer; i := 0;
*[i < size; content(i) ≠ n → i := i + 1]
```

<div class="bilingual-unit"><div lang="en"><p>Notes: (1) The alternative command with guard "size &lt; 100" will fail if an attempt is made to insert more than 100 elements. (2) The activity of insertion will in general take place concurrently with the calling process. However, any subsequent instruction to S will be delayed until the previous insertion is complete.</p></div><div lang="zh-CN"><p>注：（1）若试图插入超过 100 个元素，带有卫式“size &lt; 100”的选择命令就会失败。（2）一般情况下，插入活动与调用进程并发进行。不过，随后发给 S 的任何指令都要等前一次插入完成之后才能执行。</p></div></div>

### 4.4 Scanning a Set｜4.4 扫描集合

<div class="bilingual-unit"><div lang="en"><p>Problem: Extend the solution to 4.3 by providing a fast method for scanning all members of the set without changing the value of the set. The user program will contain a repetitive command of the form:</p></div><div lang="zh-CN"><p>问题：扩充第 4.3 节的解法，给出一种在不改变集合的值的前提下快速扫描其全部成员的方法。用户程序将包含一条形式如下的重复命令：</p></div></div>

```text
S!scan( ); more:boolean; more := true;
*[more;x:integer; S?next(x) → ... deal with x ....
□more; S?noneleft( ) → more := false
]
```

<div class="bilingual-unit"><div lang="en"><p>where S!scan( ) sets the representation into a scanning mode. The repetitive command serves as a for statement, inputting the successive members of x from the set and inspecting them until finally the representation sends a signal that there are no members left. The body of the repetitive command is not permitted to communicate with S in any way.</p></div><div lang="zh-CN"><p>其中 S!scan( ) 使数据表示进入扫描模式。重复命令起 for 语句的作用，把集合中的成员相继输入到 x 中，加以检查，直到数据表示最终发出信号，表明已无剩余成员。重复命令的命令体不得以任何方式同 S 通信。</p></div></div>

<div class="bilingual-unit"><div lang="en"><p>Solution: Add a third guarded command to the outer repetitive command of S:</p></div><div lang="zh-CN"><p>解法：给 S 的外层重复命令添加第三条卫式命令：</p></div></div>

```text
... □X?scan( ) → i:integer; i := 0;
                *[i < size → X!next(content(i)); i := i + 1];
                X!noneleft( )
```

### 4.5 Recursive Data Representation: Small Set of Integers｜4.5 递归数据表示：小型整数集合

<div class="bilingual-unit"><div lang="en"><p>Problem: Same as above, but an array of processes is to be used to achieve a high degree of parallelism. Each process should contain at most one number. When it contains no number, it should answer "false" to all inquiries about membership. On the first insertion, it changes to a second phase of behavior, in which it deals with instructions from its predecessor, passing some of them on to its successor. The calling process will be named S(0). For efficiency, the set should be sorted, i.e. the ith process should contain the ith largest number.</p></div><div lang="zh-CN"><p>问题：与上例相同，但要用进程数组来实现高度并行。每个进程至多保存一个数。它没有保存数时，应对所有关于集合成员资格的询问都回答“假”。第一次插入时，它转入第二个行为阶段，处理来自前驱的指令，并将其中一些转发给后继。调用进程命名为 S(0)。为提高效率，应对集合排序，即第 i 个进程应当保存第 i 大的数。</p></div></div>

<div class="bilingual-unit"><div lang="en"><p>Solution:</p></div><div lang="zh-CN"><p>解法：</p></div></div>

```text
S(i:1..100)::
*[n:integer; S(i − 1)?has(n) → S(0)!false
□n:integer; S(i − 1)?insert(n) →
    *[m:integer; S(i − 1)?has(m) →
        [m ≤ n → S(0)!(m = n)
        □m > n → S(i + 1)!has(m)
        ]
    □m:integer; S(i − 1)?insert(m) →
        [m < n → S(i + 1)!insert(n); n := m
        □m = n → skip
        □m > n → S(i + 1)!insert(m)
] ] ]
```

<div class="bilingual-unit"><div lang="en"><p>Notes: (1) The user process S(0) inquires whether n is a member by the commands S(1)!has(n); ... ; [(i:1..100)S(i)?b → skip]. The appropriate process will respond to the input command by the output command in line 2 or line 5. This trick avoids passing the answer back “up the chain.” (2) Many insertion operations can proceed in parallel, yet any subsequent “has” operation will be performed correctly. (3) All repetitive commands and all processes of the array will terminate after the user process S(0) terminates.</p></div><div lang="zh-CN"><p>注：（1）用户进程 S(0) 用命令 <code>S(1)!has(n); ... ; [(i:1..100)S(i)?b → skip]</code> 询问 n 是否为集合成员。相应的进程将以第 2 行或第 5 行的输出命令响应这条输入命令。这个技巧避免了把应答“沿链逐级向上”传回去。（2）许多次插入操作可以并行进行，而后续的任何“has”操作仍会正确执行。（3）用户进程 S(0) 终止后，所有重复命令及数组内的所有进程都会终止。</p></div></div>

### 4.6 Multiple Exits: Remove the Least Member｜4.6 多出口：移除最小成员

<div class="bilingual-unit"><div lang="en"><p>Exercise: Extend the above solution to respond to a command to yield the least member of the set and to remove it from the set. The user program will invoke the facility by a pair of commands:</p></div><div lang="zh-CN"><p>练习：扩展上述解法以响应一条新命令，给出集合中最小的成员并将它从集合中移除。用户程序通过一对命令调用这一功能：</p></div></div>

```text
S(1)!least( ); [x:integer;S(1)?x → ... deal with x ...
               □S(1)?noneleft( ) → ...
               ]
```

<div class="bilingual-unit"><div lang="en"><p>or, if he wishes to scan and empty the set, he may write:</p></div><div lang="zh-CN"><p>或者，若要扫描并清空集合，可以写成：</p></div></div>

```text
S(1)!least( );more:boolean; more := true;
              *[more; x:integer; S(1)?x → ... deal with x ... ; S(1)!least( )
              □more; S(1)?noneleft( ) → more := false
              ]
```

<div class="bilingual-unit"><div lang="en"><p>Hint: Introduce a Boolean variable, b, initialized to true, and prefix this to all the guards of the inner loop. After responding to a !least( ) command from its predecessor, each process returns its contained value n, asks its successor for its least, and stores the response in n. But if the successor returns "noneleft( )," b is set false and the inner loop terminates. The process therefore returns to its initial state (solution due to David Gries).</p></div><div lang="zh-CN"><p>提示：引入一个布尔变量 b，初值为真，将它加在内层循环所有卫式的最前面。每个进程响应前驱发来的 !least( ) 命令时，返回自己保存的值 n，向后继询问它的最小值，并把答复存入 n。但如果后继返回“noneleft( )”，则将 b 置为假，内层循环结束。于是该进程回到初始状态（解法由 David Gries 提出）。</p></div></div>

## 5. Monitors and Scheduling｜5. 管程与调度

<div class="bilingual-unit"><div lang="en"><p>This section shows how a monitor can be regarded as a single process which communicates with more than one user process. However, each user process must have a different name (e.g. producer, consumer) or a different subscript (e.g. X(i)) and each communication with a user must identify its source or destination uniquely.</p></div><div lang="zh-CN"><p>本节说明如何把管程看作一个与多个用户进程通信的单一进程。不过，每个用户进程必须有不同的名字（如 producer、consumer）或不同的下标（如 X(i)），而与用户的每次通信都必须唯一地指明其来源或目的地。</p></div></div>

<div class="bilingual-unit"><div lang="en"><p>Consequently, when a monitor is prepared to communicate with any of its user processes (i.e. whichever of them calls first) it will use a guarded command with a range. For example: *[(i:1..100)X(i)?(value parameters) → ... ; X(i)!(results)]. Here, the bound variable i is used to send the results back to the calling process. If the monitor is not prepared to accept input from some particular user (e.g. X(j)) on a given occasion, the input command may be preceded by a Boolean guard. For example, two successive inputs from the same process are inhibited by j = 0; *[(i:1..100)i ≠ j; X(i)?(values) → ... ; j := i]. Any attempted output from X(j) will be delayed until a subsequent iteration, after the output of some other process X(i) has been accepted and dealt with.</p></div><div lang="zh-CN"><p>因此，当管程准备好与任意一个用户进程通信时（即谁先调用就与谁通信），它会用一条带范围的卫式命令。例如：<code>*[(i:1..100)X(i)?(value parameters) → ... ; X(i)!(results)]</code>。这里用约束变量 i 将结果送回调用进程。如果在某次调用时管程还不准备接受某个特定用户（如 X(j)）的输入，就可以在输入命令前加一个布尔卫式。例如，<code>j = 0; *[(i:1..100)i ≠ j; X(i)?(values) → ... ; j := i]</code> 可以阻止连续两次从同一进程输入。X(j) 试图发出的任何输出都要推迟到以后的某次迭代，等到某个其他进程 X(i) 的输出被接受并处理之后。</p></div></div>

<div class="bilingual-unit"><div lang="en"><p>Similarly, conditions can be used to delay acceptance of inputs which would violate scheduling constraints— postponing them until some later occasion when some other process has brought the monitor into a state in which the input can validly be accepted. This technique is similar to a conditional critical region [10] and it obviates the need for special synchronizing variables such as events, queues, or conditions. However, the absence of these special facilities certainly makes it more difficult or less efficient to solve problems involving priorities—for example, the scheduling of head movement on a disk.</p></div><div lang="zh-CN"><p>类似地，可以用条件推迟接受那些会违反调度约束的输入，一直等到后来某个其他进程使管程进入可以合法地接受这一输入的状态为止。这一技术与条件临界区 [10] 相似，因而不再需要事件、队列或条件之类的专用同步变量。不过，缺少这些专门设施，确实会使涉及优先级的问题更难解决或解法的效率更低，例如磁盘上的磁头移动调度。</p></div></div>

### 5.1 Bounded Buffer｜5.1 有界缓冲区

<div class="bilingual-unit"><div lang="en"><p>Problem: Construct a buffering process X to smooth variations in the speed of output of portions by a producer process and input by a consumer process. The consumer contains pairs of commands X!more( ); X?p, and the producer contains commands of the form X!p. The buffer should contain up to ten portions.</p></div><div lang="zh-CN"><p>问题：构造一个缓冲进程 X，平滑生产者进程输出数据项和消费者进程输入数据项时的速度变化。消费者中含有成对的命令 <code>X!more( ); X?p</code>，生产者中则含有 <code>X!p</code> 形式的命令。缓冲区应当至多容纳十个数据项。</p></div></div>

<div class="bilingual-unit"><div lang="en"><p>Solution:</p></div><div lang="zh-CN"><p>解法：</p></div></div>

```text
X::
buffer:(0..9) portion;
in,out:integer; in := 0; out := 0;
comment 0 ≤ out ≤ in ≤ out + 10;
    *[in < out + 10; producer?buffer(in mod 10) → in := in + 1
    □out < in; consumer?more( ) → consumer!buffer(out mod 10);
        out := out + 1
    ]
```

<div class="bilingual-unit"><div lang="en"><p>Notes: (1) When out &lt; in &lt; out + 10, the selection of the alternative in the repetitive command will depend on whether the producer produces before the consumer consumes, or vice versa. (2) When out = in, the buffer is empty and the second alternative cannot be selected even if the consumer is ready with its command X!more(). However, after the producer has produced its next portion, the consumer's request can be granted on the next iteration. (3) Similar remarks apply to the producer, when in = out + 10. (4) X is designed to terminate when out = in and the producer has terminated.</p></div><div lang="zh-CN"><p>注：（1）当 out &lt; in &lt; out + 10 时，重复命令选择哪一项，取决于是生产者先生产，还是消费者先消费。（2）当 out = in 时，缓冲区为空，即使消费者已准备好执行其命令 X!more( )，也无法选择第二项。不过，生产者一旦生产出下一个数据项，消费者的请求就可在下一次迭代中得到满足。（3）当 in = out + 10 时，对生产者也有类似的说明。（4）X 设计为在 out = in 且生产者已终止时终止。</p></div></div>

### 5.2 Integer Semaphore｜5.2 整型信号量

<div class="bilingual-unit"><div lang="en"><p>Problem: To implement an integer semaphore, S, shared among an array X(i:1..100) of client processes. Each process may increment the semaphore by S!V() or decrement it by S!P(), but the latter command must be delayed if the value of the semaphore is not positive.</p></div><div lang="zh-CN"><p>问题：实现一个整型信号量 S，由一组客户进程组成的数组 X(i:1..100) 共享。各进程可用 S!V( ) 使信号量加一，或用 S!P( ) 使它减一，但如果信号量的值不为正，后一条命令必须等待。</p></div></div>

<div class="bilingual-unit"><div lang="en"><p>Solution:</p></div><div lang="zh-CN"><p>解法：</p></div></div>

```text
S::val:integer; val := 0;
    *[(i:1..100)X(i)?V( ) → val := val + 1
    □(i:1..100)val > 0; X(i)?P( ) → val := val − 1
    ]
```

<div class="bilingual-unit"><div lang="en"><p>Notes: (1) In this process, no use is made of knowledge of the subscript i of the calling process. (2) The semaphore terminates only when all hundred processes of the process array X have terminated.</p></div><div lang="zh-CN"><p>注：（1）这个进程没有利用调用进程的下标 i 所提供的信息。（2）只有进程数组 X 的全部一百个进程都终止时，信号量才终止。</p></div></div>

### 5.3 Dining Philosophers (Problem due to E.W. Dijkstra)｜5.3 哲学家就餐问题（由 E.W. Dijkstra 提出）

<div class="bilingual-unit"><div lang="en"><p>Problem: Five philosophers spend their lives thinking and eating. The philosophers share a common dining room where there is a circular table surrounded by five chairs, each belonging to one philosopher. In the center of the table there is a large bowl of spaghetti, and the table is laid with five forks (see Figure 1). On feeling hungry, a philosopher enters the dining room, sits in his own chair, and picks up the fork on the left of his place. Unfortunately, the spaghetti is so tangled that he needs to pick up and use the fork on his right as well. When he has finished, he puts down both forks, and leaves the room. The room should keep a count of the number of philosophers in it.</p></div><div lang="zh-CN"><p>问题：五位哲学家一生都在思考和进餐。他们共用一个餐厅，里面有一张圆桌，周围有五把椅子，每位哲学家各有一把。桌子中央有一大碗意大利面，桌上摆着五把叉子（见图 1）。哲学家感到饥饿时就走进餐厅，坐在自己的椅子上，拿起座位左边的叉子。遗憾的是，面条缠得这么厉害，他还得把右边的叉子也拿起来用。他吃完后便放下两把叉子，离开餐厅。餐厅应记录其中的哲学家人数。</p></div></div>

<div class="bilingual-unit"><div lang="en"><p>Fig. 1.</p></div><div lang="zh-CN"><p>图 1。</p></div></div>

<figure><a href="/reposts/0301/redrawn-01.png"><img loading="lazy" src="/reposts/0301/redrawn-01.png" alt="围坐圆桌的五位哲学家与五把叉子" width="360" style="max-width:100%;height:auto" /></a></figure>

<div class="bilingual-unit"><div lang="en"><p>Solution: The behavior of the ith philosopher may be described as follows:</p></div><div lang="zh-CN"><p>解法：第 i 位哲学家的行为可描述如下：</p></div></div>

```text
PHIL = *[... during ith lifetime ... →
         THINK;
         room!enter( );
         fork(i)!pickup( ); fork((i + 1) mod 5)!pickup( );
         EAT;
         fork(i)!putdown( ); fork((i + 1) mod 5)!putdown( );
         room!exit( )
         ]
```

<div class="bilingual-unit"><div lang="en"><p>The fate of the ith fork is to be picked up and put down by a philosopher sitting on either side of it</p></div><div lang="zh-CN"><p>第 i 把叉子的命运，就是被坐在它两侧之一的哲学家拿起又放下。</p></div></div>

```text
FORK =
  *[phil(i)?pickup( ) → phil(i)?putdown( )
  □phil((i − 1) mod 5)?pickup( ) → phil((i − 1) mod 5)?putdown( )
  ]
```

<div class="bilingual-unit"><div lang="en"><p>The story of the room may be simply told:</p></div><div lang="zh-CN"><p>餐厅的情形可以简单地描述如下：</p></div></div>

```text
ROOM = occupancy:integer; occupancy := 0;
  *[(i:0..4)phil(i)?enter( ) → occupancy := occupancy + 1
  □(i:0..4)phil(i)?exit( ) → occupancy := occupancy − 1
  ]
```

<div class="bilingual-unit"><div lang="en"><p>All these components operate in parallel:</p></div><div lang="zh-CN"><p>所有这些组成部分并行工作：</p></div></div>

```text
[room::ROOM||fork(i:0..4)::FORK||phil(i:0..4)::PHIL].
```

<div class="bilingual-unit"><div lang="en"><p>Notes: (1) The solution given above does not prevent all five philosophers from entering the room, each picking up his left fork, and starving to death because he cannot pick up his right fork. (2) Exercise: Adapt the above program to avert this sad possibility. Hint: Prevent more than four philosophers from entering the room. (Solution due to E. W. Dijkstra).</p></div><div lang="zh-CN"><p>注：（1）以上解法不能阻止五位哲学家都进入餐厅，各自拿起左边的叉子，然后因为拿不到右边的叉子而饿死。（2）练习：改写上述程序以避免这种可悲的可能性。提示：最多只允许四位哲学家进入餐厅。（解法由 E. W. Dijkstra 提出。）</p></div></div>

## 6. Miscellaneous｜6. 其他例子

<div class="bilingual-unit"><div lang="en"><p>This section contains further examples of the use of communicating sequential processes for the solution of some less familiar problems; a parallel version of the sieve of Eratosthenes, and the design of an iterative array. The proposed solutions are even more speculative than those of the previous sections, and in the second example, even the question of termination is ignored.</p></div><div lang="zh-CN"><p>本节再举几个例子，说明如何用通信顺序进程解决一些不那么常见的问题，即埃拉托斯特尼筛法的并行版本，以及迭代阵列的设计。这里提出的解法比前面几节的解法更具试探性；在第二个例子中，甚至连终止问题也忽略了。</p></div></div>

### 6.1 Prime Numbers: The Sieve of Eratosthenes [14]｜6.1 素数：埃拉托斯特尼筛法 [14]

<div class="bilingual-unit"><div lang="en"><p>Problem: To print in ascending order all primes less than 10000. Use an array of processes, SIEVE, in which each process inputs a prime from its predecessor and prints it. The process then inputs an ascending stream of numbers from its predecessor and passes them on to its successor, suppressing any that are multiples of the original prime.</p></div><div lang="zh-CN"><p>问题：按升序打印所有小于 10000 的素数。使用进程数组 SIEVE，其中每个进程从自己的前驱输入一个素数并打印它。然后，这个进程从前驱输入一个升序数流，把它们传给后继，同时滤去其中所有是最初那个素数的倍数的数。</p></div></div>

<div class="bilingual-unit"><div lang="en"><p>Solution:</p></div><div lang="zh-CN"><p>解法：</p></div></div>

```text
[SIEVE(i:1..100)::
    p,mp:integer;
    SIEVE(i − 1)?p;
    print!p;
    mp := p; comment mp is a multiple of p;
    *[m:integer; SIEVE(i − 1)?m →
        *[m > mp → mp := mp + p];
        [m = mp → skip
        □m < mp → SIEVE(i + 1)!m
    ]   ]
||SIEVE(0)::print!2; n:integer; n := 3;
    *[n < 10000 → SIEVE(1)!n; n := n + 2]
||SIEVE(101)::*[n:integer;SIEVE(100)?n → print!n]
||print::*[(i:0..101) n:integer; SIEVE(i)?n → ...]
]
```

<div class="bilingual-unit"><div lang="en"><p>Note: (1) This beautiful solution was contributed by David Gries. (2) It is algorithmically similar to the program developed in [7, pp. 27–32].</p></div><div lang="zh-CN"><p>注：（1）这个漂亮的解法由 David Gries 提供。（2）就算法而言，它类似于文献 [7，第 27–32 页] 中推导出的程序。</p></div></div>

### 6.2 An Iterative Array: Matrix Multiplication｜6.2 迭代阵列：矩阵乘法

<div class="bilingual-unit"><div lang="en"><p>Problem: A square matrix A of order 3 is given. Three streams are to be input, each stream representing a column of an array IN. Three streams are to be output, each representing a column of the product matrix IN × A. After an initial delay, the results are to be produced at the same rate as the input is consumed. Consequently, a high degree of parallelism is required. The solution should take the form shown in Figure 2. Each of the nine nonborder nodes inputs a vector component from the west and a partial sum from the north. Each node outputs the vector component to its east, and an updated partial sum to the south. The input data is produced by the west border nodes, and the desired results are consumed by south border nodes. The north border is a constant source of zeros and the east border is just a sink. No provision need be made for termination nor for changing the values of the array A.</p></div><div lang="zh-CN"><p>问题：给定一个三阶方阵 A。要输入三个流，每个流代表数组 IN 的一列。要输出三个流，每个流代表乘积矩阵 IN × A 的一列。经过初始延迟后，产生结果的速率应与消耗输入的速率相同。因此，需要高度并行。解法应采用图 2 所示的形式。九个非边界节点中的每一个都从西边输入一个向量分量，从北边输入一个部分和。每个节点将向量分量向东输出，将更新后的部分和向南输出。输入数据由西边界的节点产生，所需的结果由南边界的节点消费。北边界持续产生零，东边界只负责接收。无须考虑终止，也无须考虑如何改变数组 A 的值。</p></div></div>

<div class="bilingual-unit"><div lang="en"><p>Fig. 2.</p></div><div lang="zh-CN"><p>图 2。</p></div></div>

<figure><a href="/reposts/0301/redrawn-02.png"><img loading="lazy" src="/reposts/0301/redrawn-02.png" alt="计算 IN 与 A 乘积的迭代阵列" width="590" style="max-width:100%;height:auto" /></a></figure>

<div class="bilingual-unit"><div lang="en"><p>Solution: There are twenty-one nodes, in five groups, comprising the central square and the four borders:</p></div><div lang="zh-CN"><p>解法：共有二十一个节点，分成五组，即中央的方阵以及四条边界：</p></div></div>

```text
[M(i:1..3,0)::WEST
||M(0,j:1..3)::NORTH
||M(i:1..3,4)::EAST
||M(4,j:1..3)::SOUTH
||M(i:1..3,j:1..3)::CENTER
]
```

<div class="bilingual-unit"><div lang="en"><p>The WEST and SOUTH borders are processes of the user program; the remaining processes are:</p></div><div lang="zh-CN"><p>WEST 与 SOUTH 两条边界上的进程属于用户程序；其余进程如下：</p></div></div>

```text
NORTH = *[true → M(1,j)!0]
EAST = *[x:real; M(i,3)?x → skip]
CENTER = *[x:real; M(i,j − 1)?x →
            M(i,j + 1)!x; sum:real;
            M(i − 1,j)?sum; M(i + 1,j)!(A(i,j)*x + sum)
          ]
```

## 7. Discussion｜7. 讨论

<div class="bilingual-unit"><div lang="en"><p>A design for a programming language must necessarily involve a number of decisions which seem to be fairly arbitrary. The discussion of this section is intended to explain some of the underlying motivation and to mention some unresolved questions.</p></div><div lang="zh-CN"><p>设计一门程序设计语言，难免要作出若干看起来相当武断的决定。本节讨论的目的，是说明这些决定背后的部分动机，并提及一些尚未解决的问题。</p></div></div>

### 7.1 Notations｜7.1 记法

<div class="bilingual-unit"><div lang="en"><p>I have chosen single-character notations (e.g. !,?) to express the primitive concepts, rather than the more traditional boldface or underlined English words. As a result, the examples have an APL-like brevity, which some readers find distasteful. My excuse is that (in contrast to APL) there are only a very few primitive concepts and that it is standard practice of mathematics (and also good coding practice) to denote common primitive concepts by brief notations (e.g. +,×). When read aloud, these are replaced by words (e.g. plus, times).</p></div><div lang="zh-CN"><p>我选用单字符记号（如 ! 和 ?）来表达基本概念，舍弃了较为传统的、加粗或带下划线的英语单词。结果，例子有了一种 APL 式的简短，有些读者对此颇为反感。我的辩解是，（与 APL 不同）这里的基本概念只有寥寥几个，而且用简短的符号（如 +、×）表示常用的基本概念，是数学上的通行做法（也是良好的编码习惯）。朗读时，这些记号会换成相应的词（如“加”“乘”）。</p></div></div>

<div class="bilingual-unit"><div lang="en"><p>Some readers have suggested the use of assignment notation for input and output:</p></div><div lang="zh-CN"><p>有些读者建议用赋值记法表示输入和输出：</p></div></div>

```text
<target variable> := <source>
<destination> := <expression>
```

<div class="bilingual-unit"><div lang="en"><p>I find this suggestion misleading: it is better to regard input and output as distinct primitives, justifying distinct notations.</p></div><div lang="zh-CN"><p>我认为这个建议容易引起误解：最好把输入和输出视为不同的原语，因而有理由各用不同的记号。</p></div></div>

<div class="bilingual-unit"><div lang="en"><p>I have used the same pair of brackets ([...]) to bracket all program structures, instead of the more familiar variety of brackets (if..fi, begin..end, case...esac, etc.). In this I follow normal mathematical practice, but I must also confess to a distaste for the pronunciation of words like fi, od, or esac.</p></div><div lang="zh-CN"><p>我用同一对括号（[…]）括起所有程序结构，取代人们比较熟悉的各式括号（if..fi、begin..end、case...esac 等）。在这件事上我遵循的是通常的数学习惯，但我也必须承认，我不喜欢念 fi、od 或 esac 这类词。</p></div></div>

<div class="bilingual-unit"><div lang="en"><p>I am dissatisfied with the fact that my notation gives the same syntax for a structured expression and a subscripted variable. Perhaps tags should be distinguished from other identifiers by a special symbol (say #).</p></div><div lang="zh-CN"><p>我的记法对结构化表达式和带下标的变量采用同一套语法，对此我并不满意。也许应当用一个特殊符号（比方说 #）把标记和其他标识符区分开来。</p></div></div>

<div class="bilingual-unit"><div lang="en"><p>I was tempted to introduce an abbreviation for combined declaration and input, e.g. X?(n:integer) for n:integer; X?n.</p></div><div lang="zh-CN"><p>我一度想为把声明与输入合在一起的写法引入一种缩写，例如用 <code>X?(n:integer)</code> 代替 <code>n:integer; X?n</code>。</p></div></div>

### 7.2 Explicit Naming｜7.2 显式命名

<div class="bilingual-unit"><div lang="en"><p>My design insists that every input or output command must name its source or destination explicitly. This makes it inconvenient to write a library of processes which can be included in subsequent programs, independent of the process names used in that program. A partial solution to this problem is to allow one process (the main process) of a parallel command to have an empty label, and to allow the other processes in the command to use the empty process name as source or destination of input or output.</p></div><div lang="zh-CN"><p>我的设计坚持要求每条输入或输出命令都必须显式指明来源或目的地。这就不便于编写一种可以纳入以后各种程序、又独立于那些程序所用进程名的进程库。部分解决这个问题的一种办法是，允许并行命令中的一个进程（主进程）具有空标号，并允许该命令中的其他进程用空进程名作为输入来源或输出目的地。</p></div></div>

<div class="bilingual-unit"><div lang="en"><p>For construction of large programs, some more general technique will also be necessary. This should at least permit substitution of program text for names defined elsewhere—a technique which has been used informally throughout this paper. The Cobol COPY verb also permits a substitution for formal parameters within the copied text. But whatever facility is introduced, I would recommend the following principle: Every program, after assembly with its library routines, should be printable as a text expressed wholly in the language, and it is this printed text which should describe the execution of the program, independent of which parts were drawn from a library.</p></div><div lang="zh-CN"><p>要构造大型程序，还需要某种更通用的技术。它至少应当允许把在别处定义的名字替换为程序文本，本文一直在非正式地使用这一技术。Cobol 的 COPY 动词还允许在复制的文本中替换形式参数。无论引入什么样的设施，我都建议遵循以下原则：每个程序在同库例程组装之后，都应当可以完整地用该语言打印为一份文本；应当由这份打印出来的文本描述程序的执行，与哪些部分取自程序库无关。</p></div></div>

<div class="bilingual-unit"><div lang="en"><p>Since I did not intend to design a complete language, I have ignored the problem of libraries in order to concentrate on the essential semantic concepts of the program which is actually executed.</p></div><div lang="zh-CN"><p>由于我原本就无意设计一门完整的语言，所以略去了程序库问题，以便集中考察实际执行的程序所涉及的基本语义概念。</p></div></div>

### 7.3 Port Names｜7.3 端口名

<div class="bilingual-unit"><div lang="en"><p>An alternative to explicit naming of source and destination would be to name a port through which communication is to take place. The port names would be local to the processes, and the manner in which pairs of ports are to be connected by channels could be declared in the head of a parallel command.</p></div><div lang="zh-CN"><p>除了显式指定源进程和目的进程，还可以改为指定通信所通过的端口。端口名是各进程局部的；哪些端口通过通道成对连接以及如何连接，可以在并行命令的首部声明。</p></div></div>

<div class="bilingual-unit"><div lang="en"><p>This is an attractive alternative which could be designed to introduce a useful degree of syntactically checkable redundancy. But it is semantically equivalent to the present proposal, provided that each port is connected to exactly one other port in another process. In this case each channel can be identified with a tag, together with the name of the process at the other end. Since I wish to concentrate on semantics, I preferred in this paper to use the simplest and most direct notation, and to avoid raising questions about the possibility of connecting more than two ports by a single channel.</p></div><div lang="zh-CN"><p>这是一个很有吸引力的选择。它可以设计成引入一定程度的、有用的、可以通过语法检查的冗余。但只要每个端口都恰好与另一个进程的一个端口相连，它在语义上就与本文的提议等价。在这种情况下，一个标记连同另一端的进程名就可以标识每条通道。由于我希望集中讨论语义，所以本文宁可使用最简单、最直接的记法，并避免引出一条通道能否连接两个以上端口的问题。</p></div></div>

### 7.4 Automatic Buffering｜7.4 自动缓冲

<div class="bilingual-unit"><div lang="en"><p>As an alternative to synchronization of input and output, it is often proposed that an outputting process should be allowed to proceed even when the inputting process is not yet ready to accept the output. An implementation would be expected automatically to interpose a chain of buffers to hold output messages that have not yet been input.</p></div><div lang="zh-CN"><p>作为输入输出同步的替代方案，人们经常建议，即使输入进程还没有准备好接收输出，也应允许输出进程继续执行。实现应当自动在中间加入一串缓冲区，存放那些尚未被输入的输出消息。</p></div></div>

<div class="bilingual-unit"><div lang="en"><p>I have deliberately rejected this alternative, for two reasons: (1) It is less realistic to implement in multiple disjoint processors, and (2) when buffering is required on a particular channel, it can readily be specified using the given primitives. Of course, it could be argued equally well that synchronization can be specified when required by using a pair of buffered input and output commands.</p></div><div lang="zh-CN"><p>我有意舍弃这一方案，有两个理由：（1）在多个彼此分离的处理器上实现它，不那么切合实际；（2）当某个特定通道需要缓冲时，使用已有的原语很容易将其明确写出来。当然，人们也完全可以反过来主张，在需要同步时，用一对带缓冲的输入输出命令就能把同步明确写出来。</p></div></div>

### 7.5 Unbounded Process Activation｜7.5 无界的进程激活

<div class="bilingual-unit"><div lang="en"><p>The notation for an array of processes permits the same program text (like an Algol recursive procedure) to have many simultaneous "activations"; however, the exact number must be specified in advance. In a conventional single-processor implementation, this can lead to inconvenience and wastefulness, similar to the fixed-length array of Fortran. It would therefore be attractive to allow a process array with no a priori bound on the number of elements; and to specify that the exact number of elements required for a particular execution of the program should be determined dynamically, like the maximum depth of recursion of an Algol procedure or the number of iterations of a repetitive command.</p></div><div lang="zh-CN"><p>进程数组这种记法允许同一段程序文本（如同 Algol 递归过程一样）同时有多个“活动实例”；但是，确切数目必须预先指定。在传统的单处理器实现中，这会带来不便与浪费，类似于 Fortran 的定长数组。因此，若能允许进程数组的元素个数没有先验上界，并规定某次程序执行所需的确切元素数要动态确定，就很有吸引力，就像 Algol 过程的最大递归深度或重复命令的迭代次数一样。</p></div></div>

<div class="bilingual-unit"><div lang="en"><p>However, it is a good principle that every actual run of a program with unbounded arrays should be identical to the run of some program with all its arrays bounded in advance. Thus the unbounded program should be defined as the "limit" (in some sense) of a series of bounded programs with increasing bounds. I have chosen to concentrate on the semantics of the bounded case—which is necessary anyway and which is more realistic for implementation on multiple microprocessors.</p></div><div lang="zh-CN"><p>然而，有一条很好的原则：一个含无界数组的程序的每次实际运行，都应该与某个事先已为全部数组规定上界的程序的一次运行完全相同。因此，无界程序应定义为一系列上界不断增大的有界程序在某种意义上的“极限”。我选择集中讨论有界情形的语义，这种语义总归是必需的，而且对在多个微处理器上实现来说也更为切合实际。</p></div></div>

### 7.6 Fairness｜7.6 公平性

<div class="bilingual-unit"><div lang="en"><p>Consider the parallel command:</p></div><div lang="zh-CN"><p>考虑如下并行命令：</p></div></div>

```text
[X::Y!stop( )||Y::continue:boolean; continue := true;
       *[continue; X?stop( ) → continue := false
        □continue → n := n + 1
        ]
].
```

<div class="bilingual-unit"><div lang="en"><p>If the implementation always prefers the second alternative in the repetitive command of Y, it is said to be unfair, because although the output command in X could have been executed on an infinite number of occasions, it is in fact always passed over.</p></div><div lang="zh-CN"><p>若实现总是优先选择 Y 的重复命令中的第二项，就称它为不公平，因为 X 中的输出命令本来有无穷多次机会可以执行，实际上却每次都被跳过了。</p></div></div>

<div class="bilingual-unit"><div lang="en"><p>The question arises: Should a programming language definition specify that an implementation must be fair? Here, I am fairly sure that the answer is NO. Otherwise, the implementation would be obliged to successfully complete the example program shown above, in spite of the fact that its nondeterminism is unbounded. I would therefore suggest that it is the programmer's responsibility to prove that his program terminates correctly—without relying on the assumption of fairness in the implementation. Thus the program shown above is incorrect, since its termination cannot be proved.</p></div><div lang="zh-CN"><p>于是就有这样一个问题：程序设计语言的定义是否应该规定，其实现必须是公平的？在这一点上，我相当确信答案是否定的。否则，实现就有义务使上面这个示例程序成功完成，尽管它的非确定性是无界的。因此，我主张，程序员有责任证明自己的程序能正确终止，而不依赖于实现是公平的这一假设。所以，上述程序是不正确的，因为无法证明它会终止。</p></div></div>

<div class="bilingual-unit"><div lang="en"><p>Nevertheless, I suggest that an efficient implementation should try to be reasonably fair and should ensure that an output command is not delayed unreasonably often after it first becomes executable. But a proof of correctness must not rely on this property of an efficient implementation. Consider the following analogy with a sequential program: An efficient implementation of an alternative command will tend to favor the alternative which can be most efficiently executed, but the programmer must ensure that the logical correctness of his program does not depend on this property of his implementation.</p></div><div lang="zh-CN"><p>不过，我认为高效的实现应尽量做到合理的公平，并且应确保一条输出命令自首次可以执行后，不会过于频繁地遭到推迟。但正确性证明决不能依赖高效实现的这一性质。请作一个与顺序程序的类比：选择命令的一种高效实现会倾向于选择执行效率最高的备选项，但程序员必须保证，程序在逻辑上的正确性不取决于实现的这一性质。</p></div></div>

<div class="bilingual-unit"><div lang="en"><p>This method of avoiding the problem of fairness does not apply to programs such as operating systems which are intended to run forever because in this case termination proofs are not relevant. But I wonder whether it is ever advisable to write or to execute such programs. Even an operating system should be designed to bring itself to an orderly conclusion reasonably soon after it inputs a message instructing it to do so. Otherwise, the only way to stop it is to "crash" it.</p></div><div lang="zh-CN"><p>这种回避公平性问题的办法不适用于操作系统之类旨在永远运行的程序，因为在这种情况下终止性证明无关紧要。但我怀疑，编写或执行这样的程序是否真的可取。即使是操作系统，也应当设计成在收到指示它结束的消息后，能够在合理短的时间内有条不紊地自行结束。否则，唯一能让它停下来的办法就是使它“崩溃”。</p></div></div>

### 7.7 Functional Coroutines｜7.7 函数式协程

<div class="bilingual-unit"><div lang="en"><p>It is interesting to compare the processes described here with those proposed in [12]; the differences are most striking. There, coroutines are strictly deterministic: No choice is given between alternative sources of input. The output commands are automatically buffered to any required degree. The output of one process can be automatically fanned out to any number of processes (including itself!) which can consume it at differing rates. Finally, the processes there are designed to run forever, whereas my proposed parallel command is normally intended to terminate. The design in [12] is based on an elegant theory which permits proof of the properties of programs. These differences are not accidental—they seem to be natural consequences of the difference between the more abstract applicative (or functional) approach to programming and the more machine-oriented imperative (or procedural) approach, which is taken by communicating sequential processes.</p></div><div lang="zh-CN"><p>把这里描述的进程同文献 [12] 提出的进程作一比较，颇有意思；两者的差别极为显著。那里的协程是严格确定性的：不同输入来源之间没有选择的余地。输出命令按需要自动得到任意程度的缓冲。一个进程的输出可以自动扇出给任意多个进程（包括它自己！），它们可以按不同的速率消费这些输出。最后，那里的进程设计为永远运行，而我所提议的并行命令通常预期会终止。文献 [12] 的设计建立在一个优美的理论之上，可以用来证明程序的性质。这些差异并非偶然，它们似乎是两种程序设计方法之间差异的自然结果：一种是较为抽象的应用式（或函数式）方法，另一种是通信顺序进程所采用的、较面向机器的命令式（或过程式）方法。</p></div></div>

### 7.8 Output Guards｜7.8 输出卫式

<div class="bilingual-unit"><div lang="en"><p>Since input commands may appear in guards, it seems more symmetric to permit output commands as well. This would allow an obvious and useful simplification in some of the example programs, for example, in the bounded buffer (5.1). Perhaps a more convincing reason would be to ensure that the externally visible effect and behavior of every parallel command can be modeled by some sequential command. In order to model the parallel command</p></div><div lang="zh-CN"><p>既然输入命令可以出现在卫式中，似乎也允许输出命令出现才更对称。这样，一些示例程序就可以得到显而易见且有用的简化，例如有界缓冲区（5.1）。也许更有说服力的理由是，可以借此保证每条并行命令从外部可见的效果和行为都能够用某条顺序命令来建模。为了模拟并行命令</p></div></div>

```text
Z :: [X!2||Y!3]
```

<div class="bilingual-unit"><div lang="en"><p>we need to be able to write the sequential alternative command:</p></div><div lang="zh-CN"><p>我们需要能够写出如下顺序选择命令：</p></div></div>

```text
Z :: [X!2 → Y!3 □ Y!3 → X!2]
```

<div class="bilingual-unit"><div lang="en"><p>Note that this cannot be done by the command</p></div><div lang="zh-CN"><p>注意，下面的命令无法做到这一点：</p></div></div>

```text
Z :: [true → X!2; Y!3 □ true → Y!3; X!2]
```

<div class="bilingual-unit"><div lang="en"><p>which can fail if the process Z happens to choose the first alternative, but the processes Y and X are synchronized with each other in such a way that Y must input from Z before X does, e.g.</p></div><div lang="zh-CN"><p>如果进程 Z 恰好选择了第一项，而进程 Y 与 X 之间的同步方式又要求 Y 必须先于 X 从 Z 输入，那么该命令就可能失败。例如，</p></div></div>

```text
  Y :: Z?y; X!go( )
||X :: Y?go( ); Z?x
```

### 7.9 Restriction: Repetitive Command With Input Guard｜7.9 限制：带输入卫式的重复命令

<div class="bilingual-unit"><div lang="en"><p>In proposing an unfamiliar programming language feature, it seems wiser at first to specify a highly restrictive version rather than to propose extensions—especially when the language feature claims to be primitive. For example, it is clear that the multidimensional process array is not primitive, since it can readily be constructed in a language which permits only single-dimensional arrays. But I have a rather more serious misgiving about the repetitive command with input guards.</p></div><div lang="zh-CN"><p>在提出一项不为人熟悉的程序设计语言特性时，起初先给出一个限制很严的版本，似乎比先提出各种扩展更为明智，尤其当这项语言特性自称是原语时。例如，多维进程数组显然不是原语，因为在只允许一维数组的语言中就能轻易构造它。不过，对带输入卫式的重复命令，我有一个相当严重的疑虑。</p></div></div>

<div class="bilingual-unit"><div lang="en"><p>The automatic termination of a repetitive command on termination of the sources of all its input guards is an extremely powerful and convenient feature but it also involves some subtlety of specification to ensure that it is implementable; and it is certainly not primitive, since the required effect can be achieved (with considerable inconvenience) by explicit exchange of "end()" signals. For example, the subroutine DIV(4.1) could be rewritten:</p></div><div lang="zh-CN"><p>当全部输入卫式的源进程终止时，重复命令自动终止，这是一项极其强大而方便的特性，但要保证它可以实现，在规定其语义时还须仔细斟酌。它也肯定不是原语，因为可以通过显式交换“end()”信号达到所需效果（尽管非常不方便）。例如，子程序 DIV（4.1）可以改写为：</p></div></div>

```text
[DIV :: continue:boolean; continue := true;
  *[continue; X?end( ) → continue := false
   □continue; x,y:integer; X?(x,y) → ... ; X!(quot,rem)
||X :: USER PROG; DIV!end( )
  ]
```

<div class="bilingual-unit"><div lang="en"><p>Other examples would be even more inconvenient.</p></div><div lang="zh-CN"><p>其他例子会更加不方便。</p></div></div>

<div class="bilingual-unit"><div lang="en"><p>But the dangers of convenient facilities are notorious. For example, the repetitive commands with input guards may tempt the programmer to write them without making adequate plans for their termination; and if it turns out that the automatic termination is unsatisfactory, reprogramming for explicit termination will involve severe changes, affecting even the interfaces between the processes.</p></div><div lang="zh-CN"><p>不过，便利的设施所潜藏的危险是出了名的。例如，带输入卫式的重复命令可能诱使程序员在没有为终止作好充分安排时就写下这些命令；而一旦发现自动终止不能令人满意，若改写程序以便显式终止，就会涉及大幅度的修改，甚至波及进程之间的接口。</p></div></div>

## 8. Conclusion｜8. 结论

<div class="bilingual-unit"><div lang="en"><p>This paper has suggested that input, output, and concurrency should be regarded as primitives of programming, which underlie many familiar and less familiar programming concepts. However, it would be unjustified to conclude that these primitives can wholly replace the other concepts in a programming language. Where a more elaborate construction (such as a procedure or a monitor) is frequently useful, has properties which are more simply provable, and can also be implemented more efficiently than the general case, there is a strong reason for including in a programming language a special notation for that construction. The fact that the construction can be defined in terms of simpler underlying primitives is a useful guarantee that its inclusion is logically consistent with the remainder of the language.</p></div><div lang="zh-CN"><p>本文提出，输入、输出和并发应当视为程序设计的原语，许多熟悉的以及不太熟悉的程序设计概念都以它们为基础。然而，若据此断定这些原语能完全取代程序设计语言中的其他概念，那就缺乏依据了。如果某种较为复杂的构造（如过程或管程）经常有用，具有更容易证明的性质，并且也能比一般情形实现得更高效，那么就有充分理由在程序设计语言中为这种构造提供专门的记法。能够用更简单的底层原语来定义这种构造，本身就是一个有用的保证，说明引入它在逻辑上同语言的其余部分相容。</p></div></div>

<div class="bilingual-unit"><div lang="en"><p>Acknowledgments. The research reported in this paper has been encouraged and supported by a Senior Fellowship of the Science Research Council of Great Britain. The technical inspiration was due to Edsger W. Dijkstra [9], and the paper has been improved in presentation and content by valuable and painstaking advice from D. Gries, D. Q. M. Fay, Edsger W. Dijkstra, N. Wirth, Robert Milne, M. K. Harper, and its referees. The role of IFIP W.G.2.3 as a forum for presentation and discussion is acknowledged with pleasure and gratitude.</p></div><div lang="zh-CN"><p>致谢。本文所报告的研究得到英国科学研究委员会高级研究员资助的鼓励与支持。技术上的启发来自 Edsger W. Dijkstra [9]。D. Gries、D. Q. M. Fay、Edsger W. Dijkstra、N. Wirth、Robert Milne、M. K. Harper 和各位审稿人提出了宝贵而细致的意见，改进了本文的表述和内容。我也愉快而感激地感谢 IFIP W.G.2.3 提供了一个发表和讨论的平台。</p></div></div>

<div class="bilingual-unit"><div lang="en"><p>Received March 1977; revised August 1977</p></div><div lang="zh-CN"><p>1977 年 3 月收稿，1977 年 8 月修订。</p></div></div>

## References｜参考文献

<div class="bilingual-unit"><div lang="en"><p>1. Atkinson, R., and Hewitt, C. Synchronisation in actor systems. Working Paper 83, M.I.T., Cambridge, Mass., Nov. 1976.</p></div><div lang="zh-CN"><p>1. Atkinson, R.、Hewitt, C.《行动者系统中的同步》。工作论文第 83 号，麻省理工学院，马萨诸塞州剑桥，1976 年 11 月。</p></div></div>

<div class="bilingual-unit"><div lang="en"><p>2. Brinch Hansen, P. The programming language Concurrent Pascal. IEEE Trans. Software Eng. 1, 2 (June 1975), 199-207.</p></div><div lang="zh-CN"><p>2. Brinch Hansen, P.《程序设计语言 Concurrent Pascal》。IEEE Trans. Software Eng. 1，第 2 期（1975 年 6 月），199–207 页。</p></div></div>

<div class="bilingual-unit"><div lang="en"><p>3. Campbell, R.H., and Habermann, A.N. The specification of process synchronisation by path expressions. Lecture Notes in Computer Science 16, Springer, 1974, pp. 89-102.</p></div><div lang="zh-CN"><p>3. Campbell, R.H.、Habermann, A.N.《用路径表达式规定进程同步》。Lecture Notes in Computer Science 第 16 卷，Springer，1974 年，89–102 页。</p></div></div>

<div class="bilingual-unit"><div lang="en"><p>4. Conway, M.E. Design of a separable transition-diagram compiler. Comm. ACM 6, 7 (July 1963), 396-408.</p></div><div lang="zh-CN"><p>4. Conway, M.E.《可分离的状态转移图编译器设计》。Comm. ACM 6，第 7 期（1963 年 7 月），396–408 页。</p></div></div>

<div class="bilingual-unit"><div lang="en"><p>5. Dahl, O-J., et al. SIMULA 67, common base language. Norwegian Computing Centre, Forskningveien, Oslo, 1967.</p></div><div lang="zh-CN"><p>5. Dahl, O-J. 等。《SIMULA 67 公共基础语言》。挪威计算中心，Forskningveien，奥斯陆，1967 年。</p></div></div>

<div class="bilingual-unit"><div lang="en"><p>6. Dijkstra, E.W. Co-operating sequential processes. In Programming Languages, F. Genuys, Ed., Academic Press, New York, 1968, pp. 43-112.</p></div><div lang="zh-CN"><p>6. Dijkstra, E.W.《协作顺序进程》，载《程序设计语言》，F. Genuys 编，Academic Press，纽约，1968 年，43–112 页。</p></div></div>

<div class="bilingual-unit"><div lang="en"><p>7. Dijkstra, E.W. Notes on structured programming. In Structured Programming, Academic Press, New York 1972, pp. 1-82.</p></div><div lang="zh-CN"><p>7. Dijkstra, E.W.《结构化程序设计札记》，载《结构化程序设计》，Academic Press，纽约，1972 年，1–82 页。</p></div></div>

<div class="bilingual-unit"><div lang="en"><p>8. Dijkstra, E.W. Guarded commands, nondeterminacy, and formal derivation of programs. Comm. ACM 18, 8 (Aug. 1975), 453-457.</p></div><div lang="zh-CN"><p>8. Dijkstra, E.W.《卫式命令、非确定性与程序的形式推导》。Comm. ACM 18，第 8 期（1975 年 8 月），453–457 页。</p></div></div>

<div class="bilingual-unit"><div lang="en"><p>9. Dijkstra, E.W. Verbal communication, Marktoberdorf, Aug. 1975.</p></div><div lang="zh-CN"><p>9. Dijkstra, E.W. 口头交流，Marktoberdorf，1975 年 8 月。</p></div></div>

<div class="bilingual-unit"><div lang="en"><p>10. Hoare, C.A.R. Towards a theory of parallel programming. In Operating Systems Techniques, Academic Press, New York, 1972, pp. 61-71.</p></div><div lang="zh-CN"><p>10. Hoare, C.A.R.《迈向并行程序设计理论》，载《操作系统技术》，Academic Press，纽约，1972 年，61–71 页。</p></div></div>

<div class="bilingual-unit"><div lang="en"><p>11. Hoare, C.A.R. Proof of correctness of data representations. Acta Informatica 1, 4 (1972), 271-281.</p></div><div lang="zh-CN"><p>11. Hoare, C.A.R.《数据表示的正确性证明》。Acta Informatica 1，第 4 期（1972 年），271–281 页。</p></div></div>

<div class="bilingual-unit"><div lang="en"><p>12. Kahn, G. The semantics of a simple language for parallel programming. In Proc. IFIP Congress 74, North Holland, 1974.</p></div><div lang="zh-CN"><p>12. Kahn, G.《一种简单并行程序设计语言的语义》。载 IFIP 1974 年大会论文集，North Holland，1974 年。</p></div></div>

<div class="bilingual-unit"><div lang="en"><p>13. Liskov, B.H. A note on CLU. Computation Structures Group Memo. 112, M.I.T., Cambridge, Mass, 1974.</p></div><div lang="zh-CN"><p>13. Liskov, B.H.《关于 CLU 的札记》。计算结构组备忘录第 112 号，麻省理工学院，马萨诸塞州剑桥，1974 年。</p></div></div>

<div class="bilingual-unit"><div lang="en"><p>14. McIlroy, M.D. Coroutines. Bell Laboratories, Murray Hill, N.J., 1968.</p></div><div lang="zh-CN"><p>14. McIlroy, M.D.《协程》。贝尔实验室，新泽西州默里希尔，1968 年。</p></div></div>

<div class="bilingual-unit"><div lang="en"><p>15. Naur, P., Ed. Report on the algorithmic language ALGOL 60. Comm. ACM 3, 5 (May 1960), 299-314.</p></div><div lang="zh-CN"><p>15. Naur, P. 编。《算法语言 ALGOL 60 报告》。Comm. ACM 3，第 5 期（1960 年 5 月），299–314 页。</p></div></div>

<div class="bilingual-unit"><div lang="en"><p>16. Reynolds, J.C. COGENT. ANL-7022, Argonne Nat. Lab., Argonne, Ill., 1965.</p></div><div lang="zh-CN"><p>16. Reynolds, J.C.《COGENT》。ANL-7022，阿贡国家实验室，伊利诺伊州阿贡，1965 年。</p></div></div>

<div class="bilingual-unit"><div lang="en"><p>17. Thompson, K. The UNIX command language. In Structured Programming, Infotech, Nicholson House, Maidenhead, England, 1976, pp. 375-384.</p></div><div lang="zh-CN"><p>17. Thompson, K.《UNIX 命令语言》，载《结构化程序设计》，Infotech，Nicholson House，英格兰梅登黑德，1976 年，375–384 页。</p></div></div>

<div class="bilingual-unit"><div lang="en"><p>18. van Wijngaarden, A. Ed. Report on the algorithmic language ALGOL 68. Numer. Math. 14 (1969), 79-218.</p></div><div lang="zh-CN"><p>18. van Wijngaarden, A. 编。《算法语言 ALGOL 68 报告》。Numer. Math. 14（1969 年），79–218 页。</p></div></div>

<div class="bilingual-unit"><div lang="en"><p>19. Wulf, W.A., London, R.L., and Shaw, M. Abstraction and verification in ALPHARD. Dept. of Comptr. Sci., Carnegie-Mellon U., Pittsburgh, Pa., June 1976.</p></div><div lang="zh-CN"><p>19. Wulf, W.A.、London, R.L. 和 Shaw, M.《ALPHARD 中的抽象与验证》。卡内基梅隆大学计算机科学系，宾夕法尼亚州匹兹堡，1976 年 6 月。</p></div></div>

<div class="bilingual-unit"><div lang="en"><p>20. Wirth, N. The programming language PASCAL. Acta Informatica 1, 1 (1971), 35-63.</p></div><div lang="zh-CN"><p>20. Wirth, N.《PASCAL 程序设计语言》。Acta Informatica 1，第 1 期（1971 年），35–63 页。</p></div></div>
