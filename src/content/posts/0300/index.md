---
author: "C. A. R. Hoare"
pubDatetime: 2026-12-12T13:30:02+00:00
timezone: "UTC"
title: "Monitors: An Operating System Structuring Concept｜管程：一种操作系统的结构化概念"
contentType: "paper-translation"
area: "concurrent-programming"
lang: "zh-CN"
draft: false
featured: false
tags: ["论文", "并发编程", "管程", "条件变量", "操作系统"]
description: "用管程封装共享数据及其操作，讨论条件变量的等待、唤醒与证明规则。"
bilingual: true
---

<aside class="source-note">

- C. A. R. Hoare · [Monitors: An Operating System Structuring Concept](https://web.cs.wpi.edu/~cs502/f07/Papers/Hoare%2C%20Monitors.pdf)
- Communications of the ACM 17(10), October 1974, 549–557 · [Correction, February 1975](/reposts/0300/original.pdf#page=10) · [DOI](https://doi.org/10.1145/355620.361161)
- © 1974 ACM · 经美国计算机协会（ACM）许可转载 · [原版 PDF](/reposts/0300/original.pdf)

</aside>

<div class="bilingual-unit"><div lang="en"><p>Operating Systems · C. Weissman, Editor</p></div><div lang="zh-CN"><p>操作系统专栏 · 编辑 C. Weissman</p></div></div>

<div class="bilingual-unit"><div lang="en"><p>C.A.R. Hoare · The Queen's University of Belfast</p></div><div lang="zh-CN"><p>C.A.R. Hoare，贝尔法斯特女王大学</p></div></div>

<div class="bilingual-unit"><div lang="en"><p>This paper develops Brinch-Hansen's concept of a monitor as a method of structuring an operating system. It introduces a form of synchronization, describes a possible method of implementation in terms of semaphores and gives a suitable proof rule. Illustrative examples include a single resource scheduler, a bounded buffer, an alarm clock, a buffer pool, a disk head optimizer, and a version of the problem of readers and writers.</p></div><div lang="zh-CN"><p>本文发展了 Brinch-Hansen 提出的管程概念，把它用作组织操作系统结构的一种方法。文中引入了一种同步形式，描述了一种用信号量实现它的可行方法，并给出了相应的证明规则。用来说明这些思想的例子包括单资源调度器、有界缓冲区、闹钟、缓冲池、磁盘磁头优化器，以及读者与写者问题的一种变体。</p></div></div>

<div class="bilingual-unit"><div lang="en"><p>Key Words and Phrases: monitors, operating systems, scheduling, mutual exclusion, synchronization, system implementation languages, structured multiprogramming</p></div><div lang="zh-CN"><p>关键词和短语：管程、操作系统、调度、互斥、同步、系统实现语言、结构化多道程序设计。</p></div></div>

<div class="bilingual-unit"><div lang="en"><p>CR Categories: 4.31, 4.22</p></div><div lang="zh-CN"><p>CR 分类：4.31、4.22。</p></div></div>

<div class="bilingual-unit"><div lang="en"><p>Copyright © 1974, Association for Computing Machinery, Inc. General permission to republish, but not for profit, all or part of this material is granted, provided that ACM's copyright notice is given and that reference is made to the publication, to its date of issue, and to the fact that reprinting privileges were granted by permission of the Association for Computing Machinery.</p></div><div lang="zh-CN"><p>版权 © 1974，Association for Computing Machinery, Inc.（ACM）。准予为非营利目的再版本文的全部或部分内容，条件是注明 ACM 的版权、原刊物及其出版日期，并说明转载权由 ACM 授予。</p></div></div>

<div class="bilingual-unit"><div lang="en"><p>This paper is based on an address delivered to IRIA, France, May 11, 1973. Author's address: Department of Computer Science, The Queen's University of Belfast, Belfast BT7 1NN, Northern Ireland.</p></div><div lang="zh-CN"><p>本文根据 1973 年 5 月 11 日在法国 IRIA 所作的演讲写成。作者地址：北爱尔兰贝尔法斯特女王大学计算机科学系，贝尔法斯特 BT7 1NN。</p></div></div>

## 1. Introduction｜1. 引言

<div class="bilingual-unit"><div lang="en"><p>A primary aim of an operating system is to share a computer installation among many programs making unpredictable demands upon its resources. A primary task of its designer is therefore to construct resource allocation (or scheduling) algorithms for resources of various kinds (main store, drum store, magnetic tape handlers, consoles, etc.). In order to simplify his task, he should try to construct separate schedulers for each class of resource. Each scheduler will consist of a certain amount of local administrative data, together with some procedures and functions which are called by programs wishing to acquire and release resources. Such a collection of associated data and procedures is known as a monitor; and a suitable notation can be based on the class notation of SIMULA67 [6].</p></div><div lang="zh-CN"><p>操作系统的一项首要目标，是让许多程序共享一套计算机设备，而这些程序对资源的需求无法预知。因此，操作系统设计者的一项首要任务就是为各种资源（主存、磁鼓存储器、磁带机、控制台等）构造资源分配（或调度）算法。为简化这项任务，设计者应尽量为每类资源分别构造调度器。每个调度器都包含一定量的局部管理数据，以及一些过程和函数，供希望获取和释放资源的程序调用。这样一组相互关联的数据和过程称为管程；可以根据 SIMULA67 [6] 的类记法为它设计合适的记法。</p></div></div>

```text
monitorname: monitor
  begin . . . declarations of data local to the monitor;
    procedure procname (. . . formal parameters . . .);
      begin . . . procedure body . . . end;
    . . . declarations of other procedures local to the monitor;
    . . . initialization of local data of the monitor . . .
  end;
```

<div class="bilingual-unit"><div lang="en"><p>Note that the procedure bodies may have local data, in the normal way.</p></div><div lang="zh-CN"><p>注意，过程体照常可以有自己的局部数据。</p></div></div>

<div class="bilingual-unit"><div lang="en"><p>In order to call a procedure of a monitor, it is necessary to give the name of the monitor as well as the name of the desired procedure, separating them by a dot:</p></div><div lang="zh-CN"><p>要调用管程的某个过程，必须同时给出管程名和所需的过程名，两者以点号分隔：</p></div></div>

```text
monitorname.procname(. . . actual parameters . . .);
```

<div class="bilingual-unit"><div lang="en"><p>In an operating system it is sometimes desirable to declare several monitors with identical structure and behavior, for example to schedule two similar resources. In such cases, the declaration shown above will be preceded by the word class, and the separate monitors will be declared to belong to this class:</p></div><div lang="zh-CN"><p>在操作系统中，有时希望声明几个结构和行为完全相同的管程，例如用来调度两项相似的资源。此时，要在上述声明前加上单词 class，再将各个管程声明为属于这个类：</p></div></div>

```text
monitor 1, monitor 2: classname;
```

<div class="bilingual-unit"><div lang="en"><p>Thus the structure of a class of monitors is identical to that described for a data representation in [13], except for addition of the basic word monitor. Brinch-Hansen uses the word shared for the same purpose [3].</p></div><div lang="zh-CN"><p>因此，管程类的结构与文献 [13] 中描述的数据表示结构完全相同，只是增加了基本词 monitor。Brinch-Hansen 用 shared 一词表达同样的意思 [3]。</p></div></div>

<div class="bilingual-unit"><div lang="en"><p>The procedures of a monitor are common to all running programs, in the sense that any program may at any time attempt to call such a procedure. However, it is essential that only one program at a time actually succeed in entering a monitor procedure, and any subsequent call must be held up until the previous call has been completed. Otherwise, if two procedure bodies were in simultaneous execution, the effects on the local variables of the monitor could be chaotic. The procedures local to a monitor should not access any nonlocal variables other than those local to the same monitor, and these variables of the monitor should be inaccessible from outside the monitor. If these restrictions are imposed, it is possible to guarantee against certain of the more obscure forms of time-dependent coding error; and this guarantee could be underwritten by a visual scan of the text of the program, which could readily be automated in a compiler.</p></div><div lang="zh-CN"><p>管程的过程为所有运行中的程序所共用，也就是说，任何程序在任何时候都可以尝试调用这样的过程。但是，必须保证任一时刻只有一个程序能够真正进入管程过程，并且在前一次调用完成前，后续调用都必须等待。否则，两个过程体若同时执行，对管程局部变量的影响就可能混乱不堪。管程内部的过程在访问非局部变量时，应当只能访问同一管程的局部变量，而管程外部应当无法访问这些变量。如果施加这些限制，就能够保证不会出现某些较为隐蔽的、与时序有关的编码错误；只要目视检查程序文本就能确认这一保证，而这项检查很容易由编译器自动完成。</p></div></div>

<div class="bilingual-unit"><div lang="en"><p>Any dynamic resource allocator will sometimes need to delay a program wishing to acquire a resource which is not currently available, and to resume that program after some other program has released the resource required. We therefore need: a "wait" operation, issued from inside a procedure of the monitor, which causes the calling program to be delayed; and a "signal" operation, also issued from inside a procedure of the same monitor, which causes exactly one of the waiting programs to be resumed immediately. If there are no waiting programs, the signal has no effect. In order to enable other programs to release resources during a wait, a wait operation must relinquish the exclusion which would otherwise prevent entry to the releasing procedure. However, we decree that a signal operation be followed immediately by resumption of a waiting program, without possibility of an intervening procedure call from yet a third program. It is only in this way that a waiting program has an absolute guarantee that it can acquire the resource just released by the signalling program without any danger that a third program will interpose a monitor entry and seize the resource instead.</p></div><div lang="zh-CN"><p>任何动态资源分配器有时都需要让某个试图获取当前不可用资源的程序等待，并在其他程序释放它所需的资源之后让它恢复执行。因此，我们需要两种操作：一种是从管程的某个过程内部发出的“等待”（wait）操作，使调用程序延迟执行；另一种是同样从这个管程的某个过程内部发出的“发信号”（signal）操作，使等待中的程序恰好有一个立即恢复执行。如果没有程序等待，信号就不起作用。为了使其他程序在等待期间能够释放资源，wait 操作必须放弃互斥权，否则其他程序就无法进入释放资源的过程。不过，我们规定，signal 操作之后必须紧接着恢复一个等待中的程序，第三个程序绝无可能在这中间插入一次过程调用。只有这样，等待的程序才能得到绝对保证，获得发信号的程序刚刚释放的资源，完全不必担心有第三个程序抢先进来，夺走资源。</p></div></div>

<div class="bilingual-unit"><div lang="en"><p>In many cases, there may be more than one reason for waiting, and these need to be distinguished by both the waiting and the signalling operation. We therefore introduce a new type of "variable" known as a "condition"; and the writer of a monitor should declare a variable of type condition for each reason why a program might have to wait. Then the wait and signal operations should be preceded by the name of the relevant condition variable, separated from it by a dot:</p></div><div lang="zh-CN"><p>许多场合下，等待的原因可能不止一个，等待操作和发信号操作都需要区分这些原因。因此，我们引入一种称为“条件”（condition）的新型“变量”；管程的编写者应当为程序可能必须等待的每个原因分别声明一个 condition 类型的变量。随后，在 wait 和 signal 操作前应冠以相应的条件变量名，中间以点号分隔：</p></div></div>

```text
condvariable.wait;
condvariable.signal;
```

<div class="bilingual-unit"><div lang="en"><p>Note that a condition "variable" is neither true nor false; indeed, it does not have any stored value accessible to the program. In practice, a condition variable will be represented by an (initially empty) queue of processes which are currently waiting on the condition; but this queue is invisible both to waiters and signallers. This design of the condition variable has been deliberately kept as primitive and rudimentary as possible, so that it may be implemented efficiently and used flexibly to achieve a wide variety of effects. There is a great temptation to introduce a more complex synchronization primitive, which may be easier to use for many purposes. We shall resist this temptation for a while.</p></div><div lang="zh-CN"><p>注意，条件“变量”既不为真，也不为假；实际上，它没有任何可供程序访问的存储值。在实际实现中，一个条件变量由一个（初始为空的）进程队列表示，其中的进程当前都在等待这个条件；但无论是等待者还是发信号者，都看不到这个队列。我们有意使条件变量的设计尽可能原始、简单，以便高效实现、灵活运用，取得各种不同的效果。人们很容易想引入一种更复杂的同步原语，因为它对许多用途而言可能更容易使用。我们暂且抵制这种诱惑。</p></div></div>

<div class="bilingual-unit"><div lang="en"><p>As the simplest example of a monitor, we will design a scheduling algorithm for a single resource, which is dynamically acquired and released by an unknown number of customer processes by calls on procedures</p></div><div lang="zh-CN"><p>作为管程最简单的例子，我们要为一项资源设计调度算法。数量未知的客户进程通过调用下列过程动态地获取和释放这项资源：</p></div></div>

```text
procedure acquire;
procedure release;
```

<div class="bilingual-unit"><div lang="en"><p>A variable<sup><a href="#fn-1">1</a></sup> busy: Boolean determines whether or not the resource is in use. If an attempt is made to acquire the resource when it is busy, the attempting program must be delayed by waiting on a variable nonbusy: condition which is signalled by the next subsequent release. The initial value of busy is false. These design decisions lead to the following code for the monitor:</p></div><div lang="zh-CN"><p>变量<sup><a href="#fn-1">1</a></sup> <code>busy: Boolean</code> 表示该资源是否正在使用。如果资源正忙时有程序试图获取它，就必须让该程序在变量 <code>nonbusy: condition</code> 上等待，直到下一次释放资源时给这个变量发出信号。busy 的初值为 false。由这些设计决定可得如下管程代码：</p></div></div>

```text
single resource: monitor
begin busy: Boolean;
      nonbusy: condition;
  procedure acquire;
    begin if busy then nonbusy.wait;
          busy := true
    end;
  procedure release;
    begin busy := false;
          nonbusy.signal
    end;
  busy := false; comment initial value;
end single resource
```

### Notes｜说明

<div class="bilingual-unit"><div lang="en"><p>1. In designing a monitor, it seems natural to design the procedure headings, the data, the conditions, and the procedure bodies, in that order. All subsequent examples will be designed in this way.</p></div><div lang="zh-CN"><p>1. 设计管程时，按过程首部、数据、条件、过程体的顺序进行设计，似乎很自然。下文所有例子都按这个顺序设计。</p></div></div>

<div class="bilingual-unit"><div lang="en"><p>2. The acquire procedure does not have to retest that busy has gone false when it resumes after its wait, since the release procedure has guaranteed that this is so; and as mentioned before, no other program can intervene between the signal and the continuation of exactly one waiting program.</p></div><div lang="zh-CN"><p>2. acquire 过程等待结束、恢复执行时，无须再次检查 busy 是否已变为 false，因为 release 过程已保证这一点；而且如前所述，从发出信号到恰好一个等待中的程序继续执行之间，其他程序无法插入。</p></div></div>

<div class="bilingual-unit"><div lang="en"><p>3. If more than one program is waiting on a condition, we postulate that the signal operation will reactivate the longest waiting program. This gives a simple neutral queuing discipline which ensures that every waiting program will eventually get its turn.</p></div><div lang="zh-CN"><p>3. 如果有多个程序在等待某个条件，我们规定 signal 操作将重新激活等待时间最长的程序。这样就有了一种简单、中立的排队规则，保证每个等待的程序最终都能轮到。</p></div></div>

<div class="bilingual-unit"><div lang="en"><p>4. The single resource monitor simulates a Boolean semaphore [7] with acquire and release used for P and V respectively. This is a simple proof that the monitor/condition concepts are not in principle less powerful than semaphores, and that they can be used for all the same purposes.</p></div><div lang="zh-CN"><p>4. 单资源管程模拟了布尔信号量 [7]，分别用 acquire 和 release 充当 P 和 V。这就简单地证明了，管程与条件这组概念在原则上并不比信号量弱，可以用来达到同样的各种目的。</p></div></div>

<div class="bilingual-unit" id="fn-1"><div lang="en"><p>1. As in PASCAL [15], a variable declaration is of the form: ⟨variable identifier⟩:⟨type⟩;</p></div><div lang="zh-CN"><p>1. 与 PASCAL [15] 一样，变量声明的形式为 <code>⟨变量标识符⟩:⟨类型⟩;</code>。</p></div></div>

## 2. Interpretation｜2. 解释

<div class="bilingual-unit"><div lang="en"><p>Having proved that semaphores can be implemented by a monitor, the next task is to prove that monitors can be implemented by semaphores.</p></div><div lang="zh-CN"><p>既已证明信号量可由管程来实现，接下来的任务就是证明管程也可由信号量来实现。</p></div></div>

<div class="bilingual-unit"><div lang="en"><p>Obviously, we shall require for each monitor a Boolean semaphore "mutex" to ensure that the bodies of the local procedures exclude each other. The semaphore is initialized to 1; a P(mutex) must be executed on entry to each local procedure, and a V(mutex) must usually be executed on exit from it.</p></div><div lang="zh-CN"><p>显然，每个管程都需要一个布尔信号量“mutex”，以保证各局部过程的过程体互斥。信号量的初值为 1；每次进入局部过程时都必须执行 P(mutex)，退出时通常必须执行 V(mutex)。</p></div></div>

<div class="bilingual-unit"><div lang="en"><p>When a process signals a condition on which another process is waiting, the signalling process must wait until the resumed process permits it to proceed. We therefore introduce for each monitor a second semaphore "urgent" (initialized to 0), on which signalling processes suspend themselves by the operation P(urgent). Before releasing exclusion, each process must test whether any other process is waiting on urgent, and if so, must release it instead by a V(urgent) instruction. We therefore need to count the number of processes waiting on urgent, in an integer "urgentcount" (initially zero). Thus each exit from a procedure of a monitor should be coded:</p></div><div lang="zh-CN"><p>当一个进程对另一个进程正在等待的条件发出信号时，发出信号的进程必须等待，直到恢复执行的进程允许它继续。因此，我们为每个管程引入第二个信号量“urgent”（初值为 0），发信号的进程通过 P(urgent) 操作将自己挂起在它上面。每个进程在放弃互斥权之前，都必须检查是否有其他进程在 urgent 上等待；如果有，就必须改用 V(urgent) 指令释放那个进程。因而我们还需要一个整数“urgentcount”（初值为零），记录在 urgent 上等待的进程数。这样，退出管程过程的每一处都应写成：</p></div></div>

```text
if urgentcount > 0 then V(urgent) else V(mutex)
```

<div class="bilingual-unit"><div lang="en"><p>Finally, for each condition local to the monitor, we introduce a semaphore "condsem" (initialized to 0), on which a process desiring to wait suspends itself by a P(condsem) operation. Since a process signalling this condition needs to know whether anybody is waiting, we also need a count of the number of waiting processes held in an integer variable "condcount" (initially 0). The operation "cond.wait" may now be implemented as follows (recall that a waiting program must release exclusion before suspending itself):</p></div><div lang="zh-CN"><p>最后，对管程局部的每个条件，我们都引入一个信号量“condsem”（初值为 0），希望等待的进程用 P(condsem) 操作把自己挂起在这个信号量上。由于对这个条件发信号的进程需要知道是否有人在等待，我们还需要把等待进程数记在整数变量“condcount”（初值为 0）中。现在就可以按照下述方式实现“cond.wait”操作（请记住，等待程序在挂起自己之前必须先放弃互斥权）：</p></div></div>

```text
condcount := condcount + 1;
if urgentcount > 0 then V(urgent) else V(mutex);
P(condsem);
comment This will always wait;
condcount := condcount − 1
```

<div class="bilingual-unit"><div lang="en"><p>The signal operation may be coded:</p></div><div lang="zh-CN"><p>signal 操作可以编写如下：</p></div></div>

```text
urgentcount := urgentcount + 1;
if condcount > 0 then {V(condsem); P(urgent)};
urgentcount := urgentcount − 1
```

<div class="bilingual-unit"><div lang="en"><p>In this implementation, possession of the monitor is regarded as a privilege which is explicitly passed from one process to another. Only when no one further wants the privilege is mutex finally released.</p></div><div lang="zh-CN"><p>在这种实现中，对管程的占有被视为一种特权，由一个进程明确地传给另一个进程。只有再也没有谁想要这项特权时，才最终释放 mutex。</p></div></div>

<div class="bilingual-unit"><div lang="en"><p>This solution is not intended to correspond to recommended "style" in the use of semaphores. The concept of a condition-variable is intended as a substitute for semaphores, and has its own style of usage, in the same way that while-loops or coroutines are intended as a substitute for jumps.</p></div><div lang="zh-CN"><p>本解法并不打算体现使用信号量时所推荐的“风格”。条件变量这一概念旨在代替信号量，有自己的用法风格，正如 while 循环或协程旨在代替跳转一样。</p></div></div>

<div class="bilingual-unit"><div lang="en"><p>In many cases, the generality of this solution is unnecessary, and a significant improvement in efficiency is possible.</p></div><div lang="zh-CN"><p>许多场合并不需要这种解法所具有的全部通用性，因此可以大幅提高效率。</p></div></div>

<div class="bilingual-unit"><div lang="en"><p>1. When a procedure body in a monitor contains no wait or signal, exit from the body can be coded by a simple V(mutex), since urgentcount cannot have changed during the execution of the body.</p></div><div lang="zh-CN"><p>1. 当管程中的某个过程体不含 wait 或 signal 时，退出该过程体只须执行一次 V(mutex)，因为在执行过程体期间 urgentcount 不可能发生变化。</p></div></div>

<div class="bilingual-unit"><div lang="en"><p>2. If a cond.signal is the last operation of a procedure body, it can be combined with monitor exit as follows:</p></div><div lang="zh-CN"><p>2. 若 cond.signal 是过程体的最后一个操作，就可把它与退出管程的操作合并如下：</p></div></div>

```text
   if condcount > 0 then V(condsem)
else if urgentcount > 0 then V(urgent)
                     else V(mutex)
```

<div class="bilingual-unit"><div lang="en"><p>3. If there is no other wait or signal in the procedure body, the second line shown above can also be omitted.</p></div><div lang="zh-CN"><p>3. 如果过程体中没有别的 wait 或 signal，还可以省去上面的第二行。</p></div></div>

<div class="bilingual-unit"><div lang="en"><p>4. If every signal occurs as the last operation of its procedure body, the variables urgentcount and urgent can be omitted, together with all operations upon them. This is such a simplification that O-J. Dahl suggests that signals should always be the last operation of a monitor procedure; in fact, this restriction is a very natural one, which has been unwittingly observed in all examples of this paper.</p></div><div lang="zh-CN"><p>4. 如果每次 signal 都是其所在过程体的最后一个操作，便可省去变量 urgentcount 和 urgent，以及对它们的所有操作。这一简化是如此显著，以至于 O-J. Dahl 建议始终把信号操作放在管程过程的末尾；事实上，这个限制很自然，本文的所有例子都在不知不觉中遵守了它。</p></div></div>

<div class="bilingual-unit"><div lang="en"><p>Significant improvements in efficiency may also be obtained by avoiding the use of semaphores, and by implementing conditions directly in hardware, or at the lowest and most uninterruptible level of software (e.g. supervisor mode). In this case, the following optimizations are possible.</p></div><div lang="zh-CN"><p>如果不用信号量，而直接在硬件中实现条件，或者在软件最低、最不易被中断的层次（例如管理态）实现条件，效率也可显著提高。这时可以做下列优化。</p></div></div>

<div class="bilingual-unit"><div lang="en"><p>1. urgentcount and condcount can be abolished, since the fact that someone is waiting can be established by examining the representation of the semaphore, which cannot change surreptitiously within noninterruptible mode.</p></div><div lang="zh-CN"><p>1. 可以取消 urgentcount 和 condcount，因为只需查看信号量的表示，就知道有没有人在等待。在不可中断模式下，这种表示不可能悄然改变。</p></div></div>

<div class="bilingual-unit"><div lang="en"><p>2. Many monitors are very short and contain no calls to other monitors. Such monitors can be executed wholly in noninterruptible mode, using, as it were, the common exclusion mechanism provided by hardware. This will often involve less time in noninterruptible mode than the establishment of separate exclusion for each monitor.</p></div><div lang="zh-CN"><p>2. 许多管程很短，也不调用其他管程。这样的管程可以完全在不可中断模式下执行，可说是利用了硬件提供的公共互斥机制。这样花在不可中断模式下的时间，往往比为每个管程分别建立互斥机制所需的时间还少。</p></div></div>

<div class="bilingual-unit"><div lang="en"><p>I am grateful to J. Bezivin, J. Horning, and R.M. McKeag for assisting in the discovery of this algorithm.</p></div><div lang="zh-CN"><p>感谢 J. Bezivin、J. Horning 和 R.M. McKeag 协助找出这个算法。</p></div></div>

## 3. Proof Rules｜3. 证明规则

<div class="bilingual-unit"><div lang="en"><p>The analogy between a monitor and a data representation has been noted in the introduction. The mutual exclusion on the code of a monitor ensures that procedure calls follow each other in time, just as they do in sequential programming; and the same restrictions are placed on access to nonlocal data. These are the reasons why the same proof rules can be applied to monitors as to data representations.</p></div><div lang="zh-CN"><p>引言中已经指出，管程与数据表示之间存在类似之处。对管程代码实行互斥，能保证过程调用在时间上依次发生，就像顺序程序中那样；访问非局部数据也受到同样的限制。这就是管程和数据表示可以使用相同证明规则的原因。</p></div></div>

<div class="bilingual-unit"><div lang="en"><p>As with a data representation, the programmer may associate an invariant 𝓘 with the local data of a monitor, to describe some condition which will be true of this data before and after every procedure call. 𝓘 must also be made true after initialization of the data, and before every wait instruction; otherwise the next following procedure call will not find the local data in a state which it expects.</p></div><div lang="zh-CN"><p>和使用数据表示一样，程序员可以为管程的局部数据关联一个不变式 𝓘，描述每次过程调用前后这些数据都满足的某个条件。初始化数据后及每条 wait 指令前，也都必须使 𝓘 成立；否则，紧随其后的过程调用就会发现局部数据并不处于它所预期的状态。</p></div></div>

<div class="bilingual-unit"><div lang="en"><p>With each condition variable b the programmer may associate an assertion B which describes the condition under which a program waiting on b wishes to be resumed. Since other programs may invoke a monitor procedure during a wait, a waiting program must ensure that the invariant 𝓘 for the monitor is true beforehand. This gives the proof rule for waits:</p></div><div lang="zh-CN"><p>对于每个条件变量 b，程序员可以关联一个断言 B，说明在 b 上等待的程序希望在什么条件下恢复执行。由于在等待期间其他程序可能调用管程过程，等待的程序必须事先确保管程的不变式 𝓘 成立。这样就得到了等待操作的证明规则：</p></div></div>

$$
\mathcal{I}\;\{b.\mathrm{wait}\}\;\mathcal{I}\mathbin{\&}B
$$

<div class="bilingual-unit"><div lang="en"><p>Since a signal can cause immediate resumption of a waiting program, the conditions 𝓘&amp;B which are expected by that program must be made true before the signal; and since B may be made false again by the resumed program, only 𝓘 may be assumed true afterwards. Thus the proof rule for a signal is:</p></div><div lang="zh-CN"><p>由于一个信号可以使一个等待中的程序立即恢复执行，发出信号之前就必须使该程序所期望的条件 𝓘 &amp; B 成立；而由于恢复执行的程序又可能使 B 变为假，发出信号后就只能假定 𝓘 成立。因此，发信号的证明规则为：</p></div></div>

$$
\mathcal{I}\mathbin{\&}B\;\{b.\mathrm{signal}\}\;\mathcal{I}
$$

<div class="bilingual-unit"><div lang="en"><p>This exhibits a pleasing symmetry with the rule for waiting.</p></div><div lang="zh-CN"><p>这条规则与等待规则呈现出令人愉悦的对称性。</p></div></div>

<div class="bilingual-unit"><div lang="en"><p>The introduction of condition variables makes it possible to write monitors subject to the risk of deadly embrace [7]. It is the responsibility of the programmer to avoid this risk, together with other scheduling disasters (thrashing, indefinitely repeated overtaking, etc. [11]). Assertion-oriented proof methods cannot prove absence of such risks; perhaps it is better to use less formal methods for such proofs.</p></div><div lang="zh-CN"><p>引入条件变量之后，编写出的管程就可能有死锁 [7] 的风险。程序员有责任避免这一风险，同时也要避免其他调度灾难（颠簸、无休止地被反复超越等 [11]）。面向断言的证明方法不能证明这些风险不存在；要作这类证明，也许最好采用形式化程度较低的方法。</p></div></div>

<div class="bilingual-unit"><div lang="en"><p>Finally, in many cases an operating system monitor constructs some "virtual" resource which is used in place of actual resources by its "customer" programs. This virtual resource is an abstraction from the set of local variables of the monitor. The program prover should therefore define this abstraction in terms of its concrete representation, and then express the intended effect of each of the procedure bodies in terms of the abstraction. This proof method is described in detail in [13].</p></div><div lang="zh-CN"><p>最后，在许多情况下，操作系统中的管程会构造某种“虚拟”资源，供它的“客户”程序用来代替实际资源。这种虚拟资源是从管程的局部变量集合中抽象出来的。因此，证明程序正确性的人应当先根据具体表示定义这一抽象，再用它来表达各过程体预期达到的效果。文献 [13] 详细描述了这种证明方法。</p></div></div>

## 4. Example: Bounded Buffer｜4. 示例：有界缓冲区

<div class="bilingual-unit"><div lang="en"><p>A bounded buffer is a concrete representation of the abstract idea of a sequence of portions. The sequence is accessible to two programs running in parallel: the first of these (the producer) updates the sequence by appending a new portion x at the end; and the second (the consumer) updates it by removing the first portion. The initial value of the sequence is empty. We thus require two operations:</p></div><div lang="zh-CN"><p>有界缓冲区是数据项序列这一抽象概念的具体表示。两个并行运行的程序可以访问这个序列：第一个程序（生产者）通过在序列末尾追加一个新数据项 x 来更新它；第二个程序（消费者）则通过移走第一个数据项来更新它。序列的初值为空。由此，我们需要两种操作：</p></div></div>

```text
(1)  append(x: portion);
```

<div class="bilingual-unit"><div lang="en"><p>which should be equivalent to the abstract operation</p></div><div lang="zh-CN"><p>它应当等价于如下抽象操作：</p></div></div>

$$
\mathit{sequence} := \mathit{sequence} \mathbin{\cap} \langle x\rangle;
$$

<div class="bilingual-unit"><div lang="en"><p>where ⟨x⟩ is the sequence whose only item is x and ∩ denotes concatenation of two sequences.</p></div><div lang="zh-CN"><p>其中，⟨x⟩ 是仅含一个元素 x 的序列，∩ 表示两个序列的连接。</p></div></div>

```text
(2)  remove(result x: portion);
```

<div class="bilingual-unit"><div lang="en"><p>which should be equivalent to the abstract operations</p></div><div lang="zh-CN"><p>它应当等价于如下抽象操作：</p></div></div>

```text
x := first(sequence); sequence := rest(sequence);
```

<div class="bilingual-unit"><div lang="en"><p>where first selects the first item of a sequence and rest denotes the sequence with its first item removed. Obviously, if the sequence is empty, first is undefined; and in this case we want to ensure that the consumer waits until the producer has made the sequence nonempty.</p></div><div lang="zh-CN"><p>其中，first 选出序列的第一个元素，rest 表示去掉第一个元素之后的序列。显然，如果序列为空，first 就没有定义；这时我们希望保证消费者一直等到生产者使序列变为非空。</p></div></div>

<div class="bilingual-unit"><div lang="en"><p>We shall assume that the amount of time taken to produce a portion or consume it is large in comparison with the time taken to append or remove it from the sequence. We may therefore be justified in making a design in which producer and consumer can both update the sequence, but not simultaneously.</p></div><div lang="zh-CN"><p>我们假定，生产或消费一个数据项所需的时间，远大于将其追加到序列或从序列中移走所需的时间。因此，采用这样一种设计或许是合理的：生产者和消费者都能更新序列，但不能同时更新。</p></div></div>

<div class="bilingual-unit"><div lang="en"><p>The sequence is represented by an array:</p></div><div lang="zh-CN"><p>序列用一个数组表示：</p></div></div>

```text
buffer: array 0..N − 1 of portion;
```

<div class="bilingual-unit"><div lang="en"><p>and two variables:</p></div><div lang="zh-CN"><p>还用到两个变量：</p></div></div>

```text
(1)  lastpointer: 0..N − 1;
```

<div class="bilingual-unit"><div lang="en"><p>which points to the buffer position into which the next append operation will put a new item, and</p></div><div lang="zh-CN"><p>它指向缓冲区中下一次 append 操作将要放入新元素的位置，以及</p></div></div>

```text
(2)  count: 0..N;
```

<div class="bilingual-unit"><div lang="en"><p>which always holds the length of the sequence (initially 0).</p></div><div lang="zh-CN"><p>它始终保存序列的长度（初值为 0）。</p></div></div>

<div class="bilingual-unit"><div lang="en"><p>We define the function</p></div><div lang="zh-CN"><p>我们定义函数</p></div></div>

$$
\begin{aligned}
\mathit{seq}\,(b,l,c) =_{df}\;&\mathbf{if}\ c=0\ \mathbf{then}\ \mathit{empty}\\
 &\mathbf{else}\ \mathit{seq}(b,l\ominus1,c-1)\mathbin{\cap}\langle b[l\ominus1]\rangle
\end{aligned}
$$

<div class="bilingual-unit"><div lang="en"><p>where the circled operations are taken modulo N. Note that if c ≠ 0,</p></div><div lang="zh-CN"><p>其中，带圆圈的运算都以 N 为模。注意，若 c ≠ 0，则</p></div></div>

$$
\mathit{first}(\mathit{seq}(b,l,c))=b[l\ominus c]
$$

<div class="bilingual-unit"><div lang="en"><p>and</p></div><div lang="zh-CN"><p>并且</p></div></div>

$$
\mathit{rest}(\mathit{seq}(b,l,c))=\mathit{seq}(b,l,c-1)
$$

<div class="bilingual-unit"><div lang="en"><p>The definition of the abstract sequence in terms of its concrete representation may now be given:</p></div><div lang="zh-CN"><p>现在可以利用具体表示给出抽象序列的定义：</p></div></div>

$$
\mathit{sequence}=_{df}\mathit{seq}(\mathit{buffer},\mathit{lastpointer},\mathit{count})
$$

<div class="bilingual-unit"><div lang="en"><p>Less formally, this may be written</p></div><div lang="zh-CN"><p>不那么形式化地，可以将它写成</p></div></div>

$$
\begin{aligned}
\mathit{sequence}=_{df}\;\langle &\mathit{buffer}[\mathit{lastpointer}\ominus \mathit{count}],\\
 &\mathit{buffer}[\mathit{lastpointer}\ominus \mathit{count}\oplus 1],\\
 &\ldots,\\
 &\mathit{buffer}[\mathit{lastpointer}\ominus1]\rangle
\end{aligned}
$$

<div class="bilingual-unit"><div lang="en"><p>Another way of conveying this information would be by an example and a picture, which would be even less formal.</p></div><div lang="zh-CN"><p>传达这些信息的另一种方式是举例并配图，那样的形式化程度还要低一些。</p></div></div>

<div class="bilingual-unit"><div lang="en"><p>The invariant for the monitor is:</p></div><div lang="zh-CN"><p>管程的不变式为：</p></div></div>

$$
0\leq\mathit{count}\leq N\mathbin{\&}0\leq\mathit{lastpointer}\leq N-1
$$

<div class="bilingual-unit"><div lang="en"><p>There are two reasons for waiting, which must be represented by condition variables:</p></div><div lang="zh-CN"><p>等待有两种原因，必须分别用条件变量表示：</p></div></div>

```text
nonempty: condition;
```

<div class="bilingual-unit"><div lang="en"><p>means that the count is greater than 0, and</p></div><div lang="zh-CN"><p>表示 count 大于 0，而</p></div></div>

```text
nonfull: condition;
```

<div class="bilingual-unit"><div lang="en"><p>means that the count is less than N.</p></div><div lang="zh-CN"><p>表示 count 小于 N。</p></div></div>

<div class="bilingual-unit"><div lang="en"><p>With this constructive approach to the design [8], it is relatively easy to code the monitor without error.</p></div><div lang="zh-CN"><p>采用这种构造性的设计方法 [8]，要写出无误的管程代码就相对容易了。</p></div></div>

```text
bounded buffer: monitor
  begin buffer: array 0..N − 1 of portion;
        lastpointer: 0..N − 1;
        count: 0..N;
        nonempty, nonfull: condition;
    procedure append(x: portion);
      begin if count = N then nonfull.wait;
            note 0 ≤ count < N;
            buffer[lastpointer] := x;
            lastpointer := lastpointer ⊕ 1;
            count := count + 1;
            nonempty.signal
      end append;
    procedure remove(result x: portion);
      begin if count = 0 then nonempty.wait;
            note 0 < count ≤ N;
            x := buffer[lastpointer⊖count];
            nonfull.signal
      end remove;
    count := 0; lastpointer := 0;
  end bounded buffer;
```

<div class="bilingual-unit"><div lang="en"><p>A formal proof of the correctness of this monitor with respect to the stated abstraction and invariant can be given if desired by techniques described in [13]. However, these techniques seem not capable of dealing with subsequent examples of this paper.</p></div><div lang="zh-CN"><p>如有需要，可以使用文献 [13] 中描述的技术，形式化地证明该管程相对于上述抽象和不变式的正确性。不过，这些技术似乎无法处理本文后面的例子。</p></div></div>

<div class="bilingual-unit"><div lang="en"><p>Single-buffered input and output may be regarded as a special case of the bounded buffer with N = 1. In this case, the array can be replaced by a single variable, the lastpointer is redundant, and we get:</p></div><div lang="zh-CN"><p>单缓冲输入和输出可以视为 N = 1 时有界缓冲区的特例。这时可以用一个变量替代数组，lastpointer 也就多余了，于是得到：</p></div></div>

```text
iostream: monitor
begin buffer: portion;
      count: 0..1;
      nonempty, nonfull: condition;
  procedure append(x: portion);
    begin if count = 1 then nonfull.wait;
          buffer := x;
          count := 1;
          nonempty.signal
    end append;
  procedure remove(result x: portion);
    begin if count = 0 then nonempty.wait;
          x := buffer;
          count := 0;
          nonfull.signal
    end remove;
  count := 0;
end iostream;
```

<div class="bilingual-unit"><div lang="en"><p>If physical output is carried out by a separate special purpose channel, then the interrupt from the channel should simulate a call of iostream.remove(x); and similarly for physical input, simulating a call of iostream.append(x).</p></div><div lang="zh-CN"><p>如果物理输出是由一条独立的专用通道完成的，那么来自该通道的中断应当模拟一次 iostream.remove(x) 调用；物理输入同理，应当模拟一次 iostream.append(x) 调用。</p></div></div>

## 5. Scheduled Waits｜5. 按调度策略等待

<div class="bilingual-unit"><div lang="en"><p>Up to this point, we have assumed that when more than one program is waiting for the same condition, a signal will cause the longest waiting program to be resumed. This is a good simple scheduling strategy, which precludes indefinite overtaking of a waiting process.</p></div><div lang="zh-CN"><p>至此，我们一直假定，当有多个程序等待同一条件时，一个信号将使等待时间最长的程序恢复执行。这是一种简单而良好的调度策略，能够防止某个等待中的进程被无休止地超越。</p></div></div>

<div class="bilingual-unit"><div lang="en"><p>However, in the design of an operating system, there are many cases when such simple scheduling on the basis of first-come-first-served is not adequate. In order to give a closer control over scheduling strategy, we introduce a further feature of a conditional wait, which makes it possible to specify as a parameter of the wait some indication of the priority of the waiting program, e.g.:</p></div><div lang="zh-CN"><p>然而，在操作系统设计中，有许多场合只按先到先服务的简单规则进行调度是不够的。为更精细地控制调度策略，我们为条件等待增加一项功能，允许通过等待操作的参数指明等待程序的优先级，例如：</p></div></div>

```text
busy.wait(p);
```

<div class="bilingual-unit"><div lang="en"><p>When the condition is signalled, it is the program that specified the lowest value of p that is resumed. In using this facility, the designer of a monitor must take care to avoid the risk of indefinite overtaking; and often it is advisable to make priority a nondecreasing function of the time at which the wait commences.</p></div><div lang="zh-CN"><p>当这个条件收到信号时，指定的 p 值最小的程序会恢复执行。管程设计者在使用这一功能时，必须注意防止进程被无休止地超越；通常宜使优先级成为开始等待时刻的非递减函数。</p></div></div>

<div class="bilingual-unit"><div lang="en"><p>This introduction of a "scheduled wait" concedes to the temptation to make the condition concept more elaborate. The main justifications are:</p></div><div lang="zh-CN"><p>引入“按调度策略等待”这一功能，是向把条件概念做得更复杂的诱惑作了让步。主要理由如下：</p></div></div>

<div class="bilingual-unit"><div lang="en"><p>1. It has no effect whatsoever on the logic of a program, or on the formal proof rules. Any program which works without a scheduled wait will work with it, but possibly with better timing characteristics.</p></div><div lang="zh-CN"><p>1. 它对程序的逻辑和形式化证明规则完全没有影响。凡是不用调度式等待就能正常工作的程序，改用它也能正常工作，而且时间特性可能会更好。</p></div></div>

<div class="bilingual-unit"><div lang="en"><p>2. The automatic ordering of the queue of waiting processes is a simple fast scheduling technique, except when the queue is exceptionally long—and when it is, central processor time is not the major bottleneck.</p></div><div lang="zh-CN"><p>2. 让等待进程队列自动排序是一种简单、快速的调度技术，除非队列特别长；而在队列特别长时，中央处理器时间也并非主要瓶颈。</p></div></div>

<div class="bilingual-unit"><div lang="en"><p>3. The maximum amount of storage required is one word per process. Without such a built-in scheduling method, each monitor may have to allocate storage proportional to the number of its customers; the alternative of dynamic storage allocation in small chunks is unattractive at the low level of an operating system where monitors are found.</p></div><div lang="zh-CN"><p>3. 最多只需为每个进程分配一个字的存储空间。若没有这样的内置调度方法，每个管程都可能必须分配与客户数成正比的存储空间；另一种办法是按小块动态分配存储空间，但在管程所处的操作系统底层，这种办法并不吸引人。</p></div></div>

<div class="bilingual-unit"><div lang="en"><p>I shall yield to one further temptation, to introduce a Boolean function of conditions:</p></div><div lang="zh-CN"><p>我还要再向另一种诱惑让步，引入一个以条件为对象的布尔函数：</p></div></div>

```text
condname.queue
```

<div class="bilingual-unit"><div lang="en"><p>which yields the value true if anyone is waiting on condname and false otherwise. This can obviously be easily implemented by a couple of instructions, and affords valuable information which could otherwise be obtained only at the expense of extra storage, time, and trouble.</p></div><div lang="zh-CN"><p>如果有人在 condname 上等待，它就返回 true，否则返回 false。显然，只需几条指令就能轻易实现它。它提供了有价值的信息，否则就得额外耗费存储空间、时间和精力才能获得这些信息。</p></div></div>

<div class="bilingual-unit"><div lang="en"><p>A trivially simple example is an alarmclock monitor, which enables a calling program to delay itself for a stated number n of time-units, or "ticks". There are two entries:</p></div><div lang="zh-CN"><p>一个极其简单的例子是闹钟管程，它让调用程序可以将自己延迟指定的 n 个时间单位，即 n 个“滴答”。它有两个入口：</p></div></div>

```text
procedure wakeme(n: integer);
procedure tick;
```

<div class="bilingual-unit"><div lang="en"><p>The second of these is invoked by hardware (e.g. an interrupt) at regular intervals, say ten times per second. Local variables are</p></div><div lang="zh-CN"><p>第二个入口由硬件（例如通过中断）按固定间隔调用，比如每秒十次。局部变量有</p></div></div>

```text
now: integer;
```

<div class="bilingual-unit"><div lang="en"><p>which records the current time (initially zero) and</p></div><div lang="zh-CN"><p>它记录当前时间（初值为零），以及</p></div></div>

```text
wakeup: condition;
```

<div class="bilingual-unit"><div lang="en"><p>on which sleeping programs wait. But the alarmsetting at which these programs will be aroused is known at the time when they start the wait; and this can be used to determine the correct sequence of waking up.</p></div><div lang="zh-CN"><p>休眠中的程序在它上面等待。不过，这些程序在什么设定时刻（alarmsetting）应当被唤醒，在它们开始等待时就已知晓；可据此确定正确的唤醒顺序。</p></div></div>

```text
alarmclock: monitor
begin now: integer;
      wakeup: condition;
  procedure wakeme(n: integer);
    begin alarmsetting: integer;
          alarmsetting := now + n;
          while now < alarmsetting do wakeup.wait(alarmsetting);
          wakeup.signal;
          comment In case the next process is due to wake up at the
                  same time;
    end;
  procedure tick;
    begin now := now + 1;
          wakeup.signal
    end;
  now := 0
end alarmclock
```

<div class="bilingual-unit"><div lang="en"><p>In the program given above, the next candidate for wakening is actually woken at every tick of the clock. This will not matter if the frequency of ticking is low enough, and the overhead of an accepted signal is not too high.</p></div><div lang="zh-CN"><p>在上面的程序中，每当时钟滴答一次，排在唤醒候选队列最前面的程序实际上都会被唤醒。若滴答频率足够低，且处理一次被接收的信号开销不太高，这样做也无妨。</p></div></div>

<div class="bilingual-unit"><div lang="en"><p>I am grateful to A. Ballard and J. Horning for posing this problem.</p></div><div lang="zh-CN"><p>感谢 A. Ballard 和 J. Horning 提出这个问题。</p></div></div>

## 6. Further Examples｜6. 更多示例

<div class="bilingual-unit"><div lang="en"><p>In proposing a new feature for a high level language it is very difficult to make a convincing case that the feature will be both easy to use efficiently and easy to implement efficiently. Quality of implementation can be proved by a single good example, but ease and efficiency of use require a great number of realistic examples; otherwise it can appear that the new feature has been specially designed to suit the examples, or vice versa. This section contains a number of additional examples of solutions of familiar problems. Further examples may be found in [14].</p></div><div lang="zh-CN"><p>为高级语言提出一项新功能时，很难令人信服地表明，这项功能既很容易用得高效，又很容易实现得高效。一个好例子就能证明实现的质量，但要证明使用起来既方便又高效，却需要大量贴近实际的例子；否则，可能会让人觉得新功能是专为这些例子设计的，或者反过来，例子是专为新功能设计的。本节再给出一些常见问题的解法。更多例子可见文献 [14]。</p></div></div>

### 6.1 Buffer Allocation｜6.1 缓冲区分配

<div class="bilingual-unit"><div lang="en"><p>The bounded buffer described in Section 4 was designed to be suitable only for sequences with small portions, for example, message queues. If the buffers contain high volume information (for example, files for pseudo offline input and output), the bounded buffer may still be used to store the addresses of the buffers which are being used to hold the information. In this way, the producer can be filling one buffer while the consumer is emptying another buffer of the same sequence. But this requires an allocator for dynamic acquisition and relinquishment of buffer addresses.</p></div><div lang="zh-CN"><p>第 4 节所述的有界缓冲区，原本只为数据项较小的序列设计，例如消息队列。如果缓冲区包含大量信息（例如用于伪脱机输入输出的文件），仍可利用有界缓冲区来存放那些实际保存信息的缓冲区的地址。这样，生产者可以在填充一个缓冲区的同时，由消费者清空同一序列的另一个缓冲区。但这需要有一个分配器，用于动态获取和归还缓冲区地址。</p></div></div>

<div class="bilingual-unit"><div lang="en"><p>These may be declared as a type</p></div><div lang="zh-CN"><p>可以把这些地址声明为一种类型：</p></div></div>

```text
type bufferaddress = 1..B;
```

<div class="bilingual-unit"><div lang="en"><p>where B is the number of buffers available for allocation. The buffer allocator has two entries:</p></div><div lang="zh-CN"><p>其中 B 是可供分配的缓冲区数。缓冲区分配器有两个入口：</p></div></div>

```text
procedure acquire (result b: bufferaddress);
```

<div class="bilingual-unit"><div lang="en"><p>which delivers a free buffer address b; and</p></div><div lang="zh-CN"><p>它给出一个空闲缓冲区地址 b；还有</p></div></div>

```text
procedure release(b: bufferaddress);
```

<div class="bilingual-unit"><div lang="en"><p>which returns a bufferaddress when it is no longer required. In order to keep a record of free buffer addresses the monitor will need:</p></div><div lang="zh-CN"><p>当不再需要某个缓冲区地址时，用它来归还该地址。为了记录空闲的缓冲区地址，该管程需要：</p></div></div>

```text
freepool: powerset bufferaddress;
```

<div class="bilingual-unit"><div lang="en"><p>which uses the PASCAL powerset facility to define a variable whose values range over all sets of buffer addresses, from the empty set to the set containing all buffer addresses. It should be implemented as a bitmap of B consecutive bits, where the ith bit is 1 if and only if i is in the set. There is only one condition variable needed:</p></div><div lang="zh-CN"><p>这里用 PASCAL 的幂集功能定义一个变量，它的取值范围是所有缓冲区地址集合，从空集到包含所有缓冲区地址的集合。它应实现为由 B 个连续位组成的位图，当且仅当 i 属于该集合时，第 i 位为 1。只需要一个条件变量：</p></div></div>

```text
nonempty: condition
```

<div class="bilingual-unit"><div lang="en"><p>which means that freepool ≠ empty. The code for the allocator is:</p></div><div lang="zh-CN"><p>它表示 freepool ≠ empty。分配器的代码如下：</p></div></div>

```text
buffer allocator: monitor
begin freepool: powerset bufferaddress;
      nonempty: condition;
  procedure acquire (result b: bufferaddress);
    begin if freepool = empty then nonempty.wait;
          b := first(freepool);
          comment Any one would do;
          freepool := freepool − {b};
          comment Set subtraction;
    end acquire;
  procedure release(b: bufferaddress);
    begin freepool := freepool − {b};
          nonempty.signal
    end release;
  freepool := all buffer addresses
end buffer allocator
```

<div class="bilingual-unit"><div lang="en"><p>The action of a producer and consumer may be summarized:</p></div><div lang="zh-CN"><p>生产者和消费者的动作可以概括如下：</p></div></div>

```text
producer: begin b: bufferaddress; . . .
            while not finished do
              begin bufferallocator.acquire(b);
                . . . fill buffer b . . .;
                bounded buffer.append(b)
              end; . . .
          end producer;
consumer: begin b: bufferaddress; . . .
            while not finished do
              begin bounded buffer.remove(b);
                . . . empty buffer b . . .;
                buffer allocator.release(b)
              end; . . .
          end consumer;
```

<div class="bilingual-unit"><div lang="en"><p>This buffer allocator would appear to be usable to share the buffers among several streams, each with its own producer and its own consumer, and its own instance of a bounded buffer monitor. Unfortunately, when the streams operate at widely varying speeds, and when the freepool is empty, the scheduling algorithm can exhibit persistent undesirable behavior. If two producers are competing for each buffer as it becomes free, a first-come-first-served discipline of allocation will ensure (apparently fairly) that each gets alternate buffers; and they will consequently begin to produce at equal speeds. But if one consumer is a 1000 lines/min printer and the other is a 10 lines/min teletype, the faster consumer will be eventually reduced to the speed of the slower, since it cannot forever go faster than its producer. At this stage nearly all buffers will belong to the slower stream, so the situation could take a long time to clear.</p></div><div lang="zh-CN"><p>这个缓冲区分配器似乎可以让若干个流共享缓冲区，每个流各有自己的生产者、消费者和有界缓冲区管程实例。遗憾的是，当各个流的运行速度相差悬殊而空闲池又已耗尽时，调度算法可能会持续表现出不合意的行为。如果有两个生产者在争抢每一个刚空闲下来的缓冲区，那么先到先服务的分配规则就会保证（看上去很公平）两者轮流得到缓冲区；结果，它们将开始以相同的速度生产。但是，如果一个消费者是每分钟打印 1000 行的打印机，另一个是每分钟打印 10 行的电传打字机，那么快的消费者最终就会降到慢的消费者的速度，因为它不可能永远比自己的生产者快。到这时，几乎所有的缓冲区都将属于较慢的流，因此要消除这种局面可能需要很长时间。</p></div></div>

<div class="bilingual-unit"><div lang="en"><p>A solution to this is to use a scheduled wait, to ensure that in heavy load conditions the available buffers will be shared reasonably fairly between the streams that are competing for them. Of course, inactive streams need not be considered, and streams for which the consumer is currently faster than the producer will never ask for more than two buffers anyway. In order to achieve fairness in allocation, it is sufficient to allocate a newly freed buffer to that one among the competing producers whose stream currently owns fewest buffers. Thus the system will seek a point as far away from the undesirable extreme as possible.</p></div><div lang="zh-CN"><p>一种解决办法是使用调度式等待，确保负载很重时，参与竞争的流能相当公平地分享可用缓冲区。当然，不活动的流无须考虑，而消费者目前比生产者快的那些流，无论如何都不会请求两个以上的缓冲区。要实现公平分配，只须把新释放的缓冲区分给参与竞争的生产者中其所属的流当前占有缓冲区最少的那一个。这样，系统就会趋向于尽可能远离上述不合意的极端情形。</p></div></div>

<div class="bilingual-unit"><div lang="en"><p>For this reason, the entries to the allocator should indicate for what stream the buffer is to be (or has been) used, and the allocator must keep a count of the current allocation to each stream in an array:</p></div><div lang="zh-CN"><p>为此，分配器的入口应指明缓冲区将用于（或曾用于）哪个流，分配器还必须在一个数组中记录当前分配给各个流的缓冲区数：</p></div></div>

```text
count: array stream of integer;
```

<div class="bilingual-unit"><div lang="en"><p>The new version of the allocator is:</p></div><div lang="zh-CN"><p>分配器的新版本如下：</p></div></div>

```text
bufferallocator: monitor
  begin freepool: powerset bufferaddress;
        nonempty: condition
        count: array stream of integer;
    procedure acquire(result b: bufferaddress; s: stream);
      begin if freepool = empty then nonempty.wait(count[s]);
            count[s] := count[s] + 1;
            b := first(freepool);
            freepool := freepool − {b}
      end acquire;
    procedure release(b: bufferaddress; s: stream)
      begin count[s] := count[s] − 1;
            freepool := freepool − {b};
            nonempty.signal
      end;
    freepool := all buffer addresses;
    for s: stream do count[s] := 0
  end bufferallocator
```

<div class="bilingual-unit"><div lang="en"><p>Of course, if a consumer stops altogether, perhaps owing to mechanical failure, the producer must also be halted before it has acquired too many buffers, even if no one else currently wants them. This can perhaps be most easily accomplished by appropriate fixing of the size of the bounded buffer for that stream and/or by ensuring that at least two buffers are reserved for each stream, even when inactive. It is an interesting comment on dynamic resource allocation that, as soon as resources are heavily loaded, the system must be designed to fall back toward a more static regime.</p></div><div lang="zh-CN"><p>当然，如果某个消费者完全停止工作了，例如因为机械故障，那么即使此时没有其他人需要缓冲区，也必须让生产者在取得过多缓冲区之前停下来。最简单的办法或许是为该流的有界缓冲区适当定容，或者确保为每个流至少保留两个缓冲区，即便它没有活动，或者两者兼用。关于动态资源分配，有一点值得玩味：一旦资源负载很重，系统在设计上就必须能够退回到较为静态的体制。</p></div></div>

<div class="bilingual-unit"><div lang="en"><p>I am grateful to E.W. Dijkstra for pointing out this problem and its solution [10].</p></div><div lang="zh-CN"><p>感谢 E.W. Dijkstra 指出这个问题及其解决办法 [10]。</p></div></div>

### 6.2 Disk Head Scheduler｜6.2 磁盘磁头调度器

<div class="bilingual-unit"><div lang="en"><p>On a moving head disk, the time taken to move the heads increases monotonically with the distance traveled. If several programs wish to move the heads, the average waiting time can be reduced by selecting, first, the program which wishes to move them the shortest distance. But unfortunately this policy is subject to an instability, since a program wishing to access a cylinder at one edge of the disk can be indefinitely overtaken by programs operating at the other edge or the middle.</p></div><div lang="zh-CN"><p>在活动磁头磁盘上，磁头移动所需的时间随移动距离单调增加。如果多个程序都希望移动磁头，优先选择所需移动距离最短的程序可以减少平均等待时间。遗憾的是，这一策略存在不稳定性，因为一个希望访问磁盘一端的某个柱面的程序，可能会被在另一端或中部操作的程序无休止地超越。</p></div></div>

<div class="bilingual-unit"><div lang="en"><p>A solution to this is to minimize the frequency of change of direction of movement of the heads. At any time, the heads are kept moving in a given direction, and they service the program requesting the nearest cylinder in that direction. If there is no such request, the direction changes, and the heads make another sweep across the surface of the disk. This may be called the "elevator" algorithm, since it simulates the behavior of a lift in a multi-storey building.</p></div><div lang="zh-CN"><p>一种解决办法是尽量降低磁头改变移动方向的频率。在任一时刻，让磁头沿给定方向持续移动，为请求该方向上最近柱面的程序服务。如果没有这样的请求，就反转方向，让磁头在盘面上再扫描一趟。这可以称为“电梯”算法，因为它模拟了多层楼房中电梯的行为。</p></div></div>

<div class="bilingual-unit"><div lang="en"><p>There are two entries to a disk head scheduler:</p></div><div lang="zh-CN"><p>磁头调度器有两个入口：</p></div></div>

```text
(1)  request(dest: cylinder);
```

<div class="bilingual-unit"><div lang="en"><p>where</p></div><div lang="zh-CN"><p>其中</p></div></div>

```text
type cylinder = 0..cylmax;
```

<div class="bilingual-unit"><div lang="en"><p>which is entered by a program just before issuing the instruction to move the heads to cylinder dest.</p></div><div lang="zh-CN"><p>程序就在发出把磁头移到柱面 dest 的指令之前进入这个入口。</p></div></div>

```text
(2)  release;
```

<div class="bilingual-unit"><div lang="en"><p>which is entered by a program when it has made all the transfers it needs on the current cylinder.</p></div><div lang="zh-CN"><p>程序在当前柱面上完成所需的全部传输之后，进入这个入口。</p></div></div>

<div class="bilingual-unit"><div lang="en"><p>The local data of the monitor must include a record of the current headposition, headpos, the current direction of sweep, and whether the disk is busy:</p></div><div lang="zh-CN"><p>管程的局部数据必须记录当前的磁头位置 headpos、当前的扫描方向，以及磁盘是否正忙：</p></div></div>

```text
headpos: cylinder;
direction: (up, down);
busy: Boolean
```

<div class="bilingual-unit"><div lang="en"><p>We need two conditions, one for requests waiting for an upsweep and the other for requests waiting for a downsweep:</p></div><div lang="zh-CN"><p>我们需要两个条件，一个供等待向上扫描的请求使用，另一个供等待向下扫描的请求使用：</p></div></div>

```text
upsweep, downsweep: condition
```

```text
dischead: monitor
begin headpos: cylinder;
      direction: (up, down);
      busy: Boolean;
      upsweep, downsweep: condition;
  procedure request(dest: cylinder);
    begin if busy then
            {if headpos < dest ∨ headpos = dest & direction = up
               then upsweep.wait(dest)
               else downsweep.wait(cylmax-dest)};
          busy := true; headpos := dest
    end request;
  procedure release;
    begin busy := false;
          if direction = up then
            {if upsweep.queue then upsweep.signal
                              else {direction := down;
                                    downsweep.signal}}
          else if downsweep.queue then downsweep.signal
                                  else {direction := up;
                                        upsweep.signal}
    end release;
    headpos := 0; direction := up; busy := false
end dischead;
```

### 6.3 Readers and Writers｜6.3 读者与写者

<div class="bilingual-unit"><div lang="en"><p>As a more significant example, we take a problem which arises in on-line real-time applications such as airspace control. Suppose that each aircraft is represented by a record, and that this record is kept up to date by a number of "writer" processes and accessed by a number of "reader" processes. Any number of "reader" processes may simultaneously access the same record, but obviously any process which is updating (writing) the individual components of the record must have exclusive access to it, or chaos will ensue. Thus we need a class of monitors; an instance of this class local to each individual aircraft record will enforce the required discipline for that record. If there are many aircraft, there is a strong motivation for minimizing local data of the monitor; and if each read or write operation is brief, we should also minimize the time taken by each monitor entry.</p></div><div lang="zh-CN"><p>作为一个更有分量的例子，我们来研究空域管制之类的联机实时应用中遇到的问题。假设每架飞机都用一条记录表示，这条记录由若干“写者”进程负责更新，供若干“读者”进程访问。任意多个“读者”进程都可以同时访问同一条记录，但显然，任何正在更新（写入）记录各个组成部分的进程都必须独占地访问该记录，否则便会发生混乱。因此，我们需要一类管程；为每架飞机的记录分别设置这类管程的一个局部实例，由它对该记录实施所需的访问规则。如果飞机很多，我们就有很强的理由尽量减少管程的局部数据；倘若每次读写操作都很短，我们还应尽量缩短每次进入管程所花的时间。</p></div></div>

<div class="bilingual-unit"><div lang="en"><p>When many readers are interested in a single aircraft record, there is a danger that a writer will be indefinitely prevented from keeping that record up to date. We therefore decide that a new reader should not be permitted to start if there is a writer waiting. Similarly, to avoid the danger of indefinite exclusion of readers, all readers waiting at the end of a write should have priority over the next writer. Note that this is a very different scheduling rule from that propounded in [4], and does not seem to require such subtlety in implementation. Nevertheless, it may be more suited to this kind of application, where it is better to read stale information than to wait indefinitely!</p></div><div lang="zh-CN"><p>当许多读者都对同一架飞机的记录感兴趣时，写者就有可能一直无法更新这条记录。因此，我们决定，只要有写者正在等待，就不允许新的读者开始读取。同样，为避免读者被无限期地排斥在外，一次写入结束时正在等待的所有读者，都应优先于下一位写者。注意，这条调度规则与文献 [4] 提出的规则十分不同，实现起来似乎也无须那么精巧。尽管如此，它也许更适合这一类应用，毕竟读到过时的信息总比无限期地等下去好！</p></div></div>

<div class="bilingual-unit"><div lang="en"><p>The monitor obviously requires four local procedures:</p></div><div lang="zh-CN"><p>显然，这个管程需要四个局部过程：</p></div></div>

<table><tbody><tr><th scope="row"><code>startread</code></th><td><div lang="en">entered by reader who wishes to read.</div><div lang="zh-CN">由希望读取的读者进入。</div></td></tr><tr><th scope="row"><code>endread</code></th><td><div lang="en">entered by reader who has finished reading.</div><div lang="zh-CN">由已经读完的读者进入。</div></td></tr><tr><th scope="row"><code>startwrite</code></th><td><div lang="en">entered by writer who wishes to write.</div><div lang="zh-CN">由希望写入的写者进入。</div></td></tr><tr><th scope="row"><code>endwrite</code></th><td><div lang="en">entered by writer who has finished writing.</div><div lang="zh-CN">由已经写完的写者进入。</div></td></tr></tbody></table>

<div class="bilingual-unit"><div lang="en"><p>We need to keep a count of the number of users who are reading, so that the last reader to finish will know this fact:</p></div><div lang="zh-CN"><p>我们需要记录正在读的用户数，以便最后一位读完的读者知道自己是最后一位：</p></div></div>

```text
readercount: integer
```

<div class="bilingual-unit"><div lang="en"><p>We also need a Boolean to indicate that someone is actually writing:</p></div><div lang="zh-CN"><p>还需要一个布尔量来指示当前是否确实有人在写：</p></div></div>

```text
busy: Boolean;
```

<div class="bilingual-unit"><div lang="en"><p>We introduce separate conditions for readers and writers to wait on:</p></div><div lang="zh-CN"><p>我们为读者和写者分别引入两个供它们等待的条件：</p></div></div>

```text
OKtoread, OKtowrite: condition;
```

<div class="bilingual-unit"><div lang="en"><p>The following annotation is relevant:</p></div><div lang="zh-CN"><p>这里需要下列注释：</p></div></div>

$$
\begin{aligned}
\mathit{OKtoread} &\equiv \neg\,\mathit{busy} \\
\mathit{OKtowrite} &\equiv \neg\,\mathit{busy}\mathbin{\&}\mathit{readercount}=0 \\
\textit{invariant: }\mathit{busy} &\Rightarrow\mathit{readercount}=0
\end{aligned}
$$

```text
class readers and writers: monitor
  begin readercount: integer;
        busy: Boolean;
        OKtoread, OKtowrite: condition;
    procedure startread;
      begin if busy ∨ OKtowrite.queue then OKtoread.wait;
            readercount := readercount + 1;
            OKtoread.signal;
            comment Once one reader can start, they all can;
      end startread;
    procedure endread;
      begin readercount := readercount − 1;
            if readercount = 0 then OKtowrite.signal
      end endread;
    procedure startwrite;
      begin
        if readercount ≠ 0 ∨ busy then OKtowrite.wait
        busy := true
      end startwrite;
    procedure endwrite;
      begin busy := false;
            if OKtoread.queue then OKtoread.signal
                              else OKtowrite.signal
      end endwrite;
    readercount := 0;
    busy := false;
  end readers and writers;
```

<div class="bilingual-unit"><div lang="en"><p>I am grateful to Dave Gorman for assisting in the discovery of this solution.</p></div><div lang="zh-CN"><p>感谢 Dave Gorman 协助找出这一解法。</p></div></div>

## 7. Conclusion｜7. 结论

<div class="bilingual-unit"><div lang="en"><p>This paper suggests that an appropriate structure for a module of an operating system, which schedules resources for parallel user processes, is very similar to that of a data representation used by a sequential program. However, in the case of monitors, the bodies of the procedures must be protected against re-entrance by being implemented as critical regions. The textual grouping of critical regions together with the data which they update seems much superior to critical regions scattered through the user program, as described in [7, 12]. It also corresponds to the traditional practice of the writers of operating system supervisors. It can be recommended without reservation.</p></div><div lang="zh-CN"><p>本文提出，操作系统中负责为并行用户进程调度资源的模块，适宜采用的结构与顺序程序中使用的数据表示结构非常相似。不过，对于管程，必须把过程体实现为临界区，以防止重入。把临界区和它们所更新的数据在程序文本中组织到一起，似乎远胜于文献 [7, 12] 所描述的、将临界区散布在用户程序中的做法。这也符合操作系统管理程序编写者的传统做法。可以毫无保留地推荐这种方法。</p></div></div>

<div class="bilingual-unit"><div lang="en"><p>However, it is much more difficult to be confident about the condition concept as a synchronizing primitive. The synchronizing facility which is easiest to use is probably the conditional wait [2, 12]:</p></div><div lang="zh-CN"><p>然而，对于把条件这一概念用作同步原语，就很难有同样的信心。最容易使用的同步机制大概是条件等待 [2, 12]：</p></div></div>

```text
wait(B);
```

<div class="bilingual-unit"><div lang="en"><p>where B is a general Boolean expression (it causes the given process to wait until B becomes true); but this may be too inefficient for general use in operating systems, because its implementation requires re-evaluation of the expression B after every exit from a procedure of the monitor. The condition variable gives the programmer better control over efficiency and over scheduling; it was designed to be very primitive, and to have a simple proof rule. But perhaps some other compromise between convenience and efficiency might be better. The question whether the signal should always be the last operation of a monitor procedure is still open. These problems will be studied in the design and implementation of a pilot project operating system, currently enjoying the support of the Science Research Council of Great Britain.</p></div><div lang="zh-CN"><p>其中 B 是一般的布尔表达式（这个操作使给定进程等待，直到 B 成为真）。但要在操作系统中普遍使用它，效率恐怕太低了，因为在它的实现中，管程的每个过程每退出一次，就必须重新计算表达式 B。条件变量让程序员能更好地控制效率和调度；其设计目标是使它非常简单，并具有一条简单的证明规则。然而，在便利与效率之间或许还能找到更好的折中。是否应当总把 signal 作为管程过程的最后一个操作，仍是一个悬而未决的问题。我们将通过设计和实现一个试验性操作系统来研究这些问题；这一项目目前正得到英国科学研究委员会的支持。</p></div></div>

<div class="bilingual-unit"><div lang="en"><p>Another question which will be studied will be that of the disjointness of monitors: Is it possible to design a separate isolated monitor for each kind of resource, so that it will make sensible scheduling decisions for that resource, using only the minimal information about the utilization of that resource, and using no information about the utilization of any resource administered by other monitors? In principle, it would seem that, when more knowledge of the status of the entire system is available, it should be easier to take decisions nearer to optimality. Furthermore, in principle, independent scheduling of different kinds of resource can lead to deadly embrace. These considerations would lead to the design of a traditional "monolithic" monitor, maintaining large system tables, all of which can be accessed and updated by any of the procedures of the monitor.</p></div><div lang="zh-CN"><p>还将研究的另一个问题是管程之间的互不相交性：能否为每一种资源设计一个独立、隔离的管程，使它只利用有关该资源使用情况的最少信息，完全不用其他管程所管理的任何资源的使用情况，就能为该资源作出合理的调度决定？原则上，似乎掌握的系统整体状态信息越多，就越容易作出接近最优的决定。而且，原则上，对不同种类的资源进行独立调度可能导致死锁。顺着这些考虑，就会设计出传统的“整体式”管程，维护一些大型系统表，管程的任一过程都能访问和更新所有这些表。</p></div></div>

<div class="bilingual-unit"><div lang="en"><p>There is no a priori reason why the attempt to split the functions of an operating system into a number of isolated disjoint monitors should succeed. It can be made to succeed only by discovering and implementing good scheduling algorithms in each monitor. In order to avoid undesirable interactions between the separate scheduling algorithms, it appears necessary to observe the following principles:</p></div><div lang="zh-CN"><p>试图把操作系统的功能划分给若干彼此隔离、互不相交的管程，并没有什么先验的理由保证一定成功。只有为每个管程找到并实现好的调度算法，这种尝试才能成功。为了避免各个调度算法之间产生不良的相互影响，似乎有必要遵循如下原则：</p></div></div>

<div class="bilingual-unit"><div lang="en"><p>1. Never seek to make an optimal decision; merely seek to avoid persistently pessimal decisions.</p></div><div lang="zh-CN"><p>1. 切勿一味寻求最优决定；只求避免持续作出最糟糕的决定。</p></div></div>

<div class="bilingual-unit"><div lang="en"><p>2. Do not seek to present the user with a virtual machine which is better than the actual hardware; merely seek to pass on the speed, size, and flat unopiniated structure of a simple hardware design.</p></div><div lang="zh-CN"><p>2. 不要求给用户提供一台比实际硬件更好的虚拟机；只求把简单硬件设计的速度、容量和扁平、不偏向特定用途的结构传递给用户。</p></div></div>

<div class="bilingual-unit"><div lang="en"><p>3. Use preemptive techniques in preference to nonpreemptive ones where possible.</p></div><div lang="zh-CN"><p>3. 在可能的情况下，优先采用抢占式技术。</p></div></div>

<div class="bilingual-unit"><div lang="en"><p>4. Use "grain of time" [9] methods to secure independence of scheduling strategies.</p></div><div lang="zh-CN"><p>4. 采用“时间粒度”[9] 方法，保证调度策略的独立性。</p></div></div>

<div class="bilingual-unit"><div lang="en"><p>5. Keep a low variance (as well as a low mean) on waiting times.</p></div><div lang="zh-CN"><p>5. 既要保持较低的平均等待时间，也要保持较低的等待时间方差。</p></div></div>

<div class="bilingual-unit"><div lang="en"><p>6. Avoid fixed priorities; instead, try to ensure that every program in the system makes reasonably steady progress. In particular, avoid indefinite overtaking.</p></div><div lang="zh-CN"><p>6. 避免采用固定优先级；要尽力确保系统内的每个程序都能相当平稳地取得进展。尤其要避免无休止地超越某一程序。</p></div></div>

<div class="bilingual-unit"><div lang="en"><p>7. Ensure that when demand for resources outstrips the supply (i.e. in overload conditions), the behavior of the scheduler is satisfactory (i.e. thrashing is avoided).</p></div><div lang="zh-CN"><p>7. 确保当资源需求超过供给时（即过载时），调度器仍有令人满意的表现（也就是避免颠簸）。</p></div></div>

<div class="bilingual-unit"><div lang="en"><p>8. Make rules for the correct and sensible use of monitor calls, and assume that user programs will obey them. Any checking which is necessary should be done not by a central shared monitor, but rather by an algorithm (called "user envelope") which is local to each process executing a user program. This algorithm should be implemented at least partially in the hardware (e.g. base and range registers, address translation mechanisms, capabilities, etc.).</p></div><div lang="zh-CN"><p>8. 为正确而合理地调用管程制定规则，并假设用户程序会遵守这些规则。任何必要的检查都应当交给执行用户程序的各进程所拥有的局部算法（称为“用户包络”）来做，不应由一个集中共享的管程来做。这种算法至少应当部分地由硬件实现（例如基址寄存器和范围寄存器、地址转换机制、权能等）。</p></div></div>

<div class="bilingual-unit"><div lang="en"><p>It is the possibility of constructing separate monitors for different purposes, and of separating the scheduling decisions embodied in monitors from the checking embodied in user envelopes, that may justify a hope that monitors are an appropriate concept for the structuring of an operating system.</p></div><div lang="zh-CN"><p>可以为不同用途构造各自独立的管程，也可以把体现在管程中的调度决定与体现在用户包络中的检查分开。正是这两点，让我们有理由期望管程这一概念适合用来组织操作系统的结构。</p></div></div>

<div class="bilingual-unit"><div lang="en"><p>Acknowledgments. The development of the monitor concept is due to frequent discussions and communications with E.W. Dijkstra and P. Brinch-Hansen. A monitor corresponds to the "secretary" described in [9], and is also described in [1, 3].</p></div><div lang="zh-CN"><p>致谢。管程概念的发展得益于我同 E.W. Dijkstra 和 P. Brinch-Hansen 的经常讨论与通信。管程对应于文献 [9] 中描述的“秘书”（secretary），文献 [1, 3] 中也有描述。</p></div></div>

<div class="bilingual-unit"><div lang="en"><p>Acknowledgment is also due to the support of IFIP WG.2.3., which provides a meeting place at which these and many other ideas have been germinated, fostered, and tested.</p></div><div lang="zh-CN"><p>也要感谢 IFIP WG.2.3. 的支持，它提供了一个交流场所，这些思想和许多其他思想都在那里萌芽、成长并受到检验。</p></div></div>

<div class="bilingual-unit"><div lang="en"><p>Received February 1973; revised April 1974</p></div><div lang="zh-CN"><p>1973 年 2 月收稿，1974 年 4 月修订。</p></div></div>

## References｜参考文献

<div class="bilingual-unit"><div lang="en"><p>1. Brinch-Hansen, P. Structured multiprogramming. Comm. ACM 15, 7 (July 1972), 574-577.</p></div><div lang="zh-CN"><p>1. Brinch-Hansen, P.《结构化多道程序设计》。Comm. ACM 15，第 7 期（1972 年 7 月），574–577 页。</p></div></div>

<div class="bilingual-unit"><div lang="en"><p>2. Brinch-Hansen, P. "A comparison of two synchronizing concepts," Acta Information 1 (1972), 190-199.</p></div><div lang="zh-CN"><p>2. Brinch-Hansen, P.《两种同步概念的比较》。Acta Information 1（1972 年），190–199 页。</p></div></div>

<div class="bilingual-unit"><div lang="en"><p>3. Brinch-Hansen, P. Operating System Principles. Prentice-Hall, Englewood Cliffs, N.J., 1973.</p></div><div lang="zh-CN"><p>3. Brinch-Hansen, P.《操作系统原理》。Prentice-Hall，新泽西州恩格尔伍德克利夫斯，1973 年。</p></div></div>

<div class="bilingual-unit"><div lang="en"><p>4. Courtois, P. J., Heymans, F., Parnas, D.L. Concurrent control with readers and writers. Comm. ACM 14, 10 (Oct. 1971), 667–668.</p></div><div lang="zh-CN"><p>4. Courtois, P. J.、Heymans, F.、Parnas, D.L.《读者与写者的并发控制》。Comm. ACM 14，第 10 期（1971 年 10 月），667–668 页。</p></div></div>

<div class="bilingual-unit"><div lang="en"><p>5. Courtois, P.J., Heymans, F., Parnas, D.L. Comments on [2]. Acta Informatica 1 (1972), 375-376.</p></div><div lang="zh-CN"><p>5. Courtois, P.J.、Heymans, F.、Parnas, D.L. 对文献 [2] 的评论。Acta Informatica 1（1972 年），375–376 页。</p></div></div>

<div class="bilingual-unit"><div lang="en"><p>6. Dahl, O.J. Hierarchical program structures. In Structured Programming, Academic Press, New York, 1972.</p></div><div lang="zh-CN"><p>6. Dahl, O.J.《层次式程序结构》，载《结构化程序设计》，Academic Press，纽约，1972 年。</p></div></div>

<div class="bilingual-unit"><div lang="en"><p>7. Dijkstra, E.W. Cooperating Sequential Processes. In Programming Languages (Ed. F. Genuys), Academic Press, New York, 1968.</p></div><div lang="zh-CN"><p>7. Dijkstra, E.W.《协作顺序进程》，载《程序设计语言》（F. Genuys 编），Academic Press，纽约，1968 年。</p></div></div>

<div class="bilingual-unit"><div lang="en"><p>8. Dijkstra, E.W. A constructive approach to the problem of program correctness. BIT 8 (1968), 174-186.</p></div><div lang="zh-CN"><p>8. Dijkstra, E.W.《程序正确性问题的一种构造性方法》。BIT 8（1968 年），174–186 页。</p></div></div>

<div class="bilingual-unit"><div lang="en"><p>9. Dijkstra, E.W. Hierarchical ordering of sequential processes. In Operating Systems Techniques, Academic Press, New York, 1972.</p></div><div lang="zh-CN"><p>9. Dijkstra, E.W.《顺序进程的层次排序》，载《操作系统技术》，Academic Press，纽约，1972 年。</p></div></div>

<div class="bilingual-unit"><div lang="en"><p>10. Dijkstra, E.W. Information streams sharing a finite buffer. Information Processing Letters 1, 5 (Oct. 1972), 179-180.</p></div><div lang="zh-CN"><p>10. Dijkstra, E.W.《多个信息流共享有限缓冲区》。Information Processing Letters 1，第 5 期（1972 年 10 月），179–180 页。</p></div></div>

<div class="bilingual-unit"><div lang="en"><p>11. Dijkstra, E.W. A class of allocation strategies inducing bounded delays only. Proc AFIPS 1972 SJCC, Vol. 40, AFIPS Press, Montvale, N.J., pp. 933-936.</p></div><div lang="zh-CN"><p>11. Dijkstra, E.W.《一类仅引起有界延迟的分配策略》。AFIPS 1972 年春季联合计算机会议论文集，第 40 卷，AFIPS Press，新泽西州蒙特维尔，933–936 页。</p></div></div>

<div class="bilingual-unit"><div lang="en"><p>12. Hoare, C.A.R. Towards a theory of parallel programming. In Operating Systems Techniques, Academic Press, New York, 1972.</p></div><div lang="zh-CN"><p>12. Hoare, C.A.R.《迈向并行程序设计理论》，载《操作系统技术》，Academic Press，纽约，1972 年。</p></div></div>

<div class="bilingual-unit"><div lang="en"><p>13. Hoare, C.A.R. Proof of correctness of data representations. Acta Informatica 1 (1972), 271-281.</p></div><div lang="zh-CN"><p>13. Hoare, C.A.R.《数据表示的正确性证明》。Acta Informatica 1（1972 年），271–281 页。</p></div></div>

<div class="bilingual-unit"><div lang="en"><p>14. Hoare, C.A.R. A structured paging system. Computer J. 16, 3 (1973), 209-215.</p></div><div lang="zh-CN"><p>14. Hoare, C.A.R.《结构化分页系统》。Computer J. 16，第 3 期（1973 年），209–215 页。</p></div></div>

<div class="bilingual-unit"><div lang="en"><p>15. Wirth, N. The programming language PASCAL. Acta Informatica 1, 1 (1971), 35-63.</p></div><div lang="zh-CN"><p>15. Wirth, N.《PASCAL 程序设计语言》。Acta Informatica 1，第 1 期（1971 年），35–63 页。</p></div></div>

## Operating Systems · February 1975｜操作系统专栏 · 1975 年 2 月勘误

<div class="bilingual-unit"><div lang="en"><p>In “Monitors: An Operating System Structuring Concept” by C.A.R. Hoare, Comm. ACM 17, 10 (Oct. 1974), 549–557, the author reports two errors pointed out to him by Peter Denning: (1) omission of “count := count + 1” from the first “procedure remove” on page 553; and (2) use of “−” instead of “+” in the “procedure release” on page 554.</p></div><div lang="zh-CN"><p>关于 C.A.R. Hoare 的《管程：一种组织操作系统结构的概念》（Comm. ACM 17，第 10 期，1974 年 10 月，549–557 页），作者报告了 Peter Denning 向他指出的两处错误：（1）第 553 页第一个“procedure remove”中漏掉了“count := count + 1”；（2）第 554 页“procedure release”中把“+”写成了“−”。</p></div></div>

<div class="bilingual-unit"><div lang="en"><p>Communications of the ACM · February 1975 · Volume 18 · Number 2</p></div><div lang="zh-CN"><p>《ACM 通讯》1975 年 2 月，第 18 卷第 2 期。</p></div></div>
