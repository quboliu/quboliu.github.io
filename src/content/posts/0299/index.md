---
author: "Edsger W. Dijkstra"
pubDatetime: 2026-12-12T13:30:03+00:00
timezone: "UTC"
title: "Cooperating Sequential Processes｜相互协作的顺序进程"
contentType: "paper-translation"
area: "concurrent-programming"
lang: "zh-CN"
draft: false
featured: false
tags: ["论文", "并发编程", "信号量", "互斥", "死锁"]
description: "从顺序进程的协作问题出发，讨论临界区、信号量、有限缓冲区和死锁。"
bilingual: true
---

<aside class="source-note">

- Edsger W. Dijkstra · [Cooperating Sequential Processes](https://www.cs.utexas.edu/~EWD/ewd01xx/EWD123.PDF)
- EWD123, 1965 · Programming Languages, 1968, 43–112
- [E. W. Dijkstra Archive](https://www.cs.utexas.edu/~EWD/transcriptions/EWD01xx/EWD123.html) · 转录 Nick James、Ham Richards · 2007-12-04
- © E. W. Dijkstra · [原版 PDF](/reposts/0299/original.pdf)

</aside>

<div class="bilingual-unit"><div lang="en"><p><strong>Table of Contents.</strong></p></div><div lang="zh-CN"><p><strong>目录</strong></p></div></div>

<nav aria-label="Table of Contents"><ol style="list-style:none;padding-inline-start:0"><li style="padding-inline-start:0em"><a href="#ewd123-0"><span lang="en">Preface.</span> · <span lang="zh-CN">前言</span></a></li><li style="padding-inline-start:0em"><a href="#ewd123-5"><span lang="en">0. Introduction</span> · <span lang="zh-CN">0. 引言</span></a> · 0</li><li style="padding-inline-start:0em"><a href="#ewd123-10"><span lang="en">1. On the Nature of Sequential Processes.</span> · <span lang="zh-CN">1. 论顺序进程的性质</span></a> · 1</li><li style="padding-inline-start:0em"><a href="#ewd123-62"><span lang="en">2. Loosely Connected Processes.</span> · <span lang="zh-CN">2. 松散连接的进程</span></a> · 10</li><li style="padding-inline-start:1em"><a href="#ewd123-68"><span lang="en">2.1. A Simple Example.</span> · <span lang="zh-CN">2.1. 一个简单的例子</span></a> · 11</li><li style="padding-inline-start:1em"><a href="#ewd123-94"><span lang="en">2.2. The Generalized Mutual Exclusion Problem.</span> · <span lang="zh-CN">2.2. 推广的互斥问题</span></a> · 19</li><li style="padding-inline-start:1em"><a href="#ewd123-123"><span lang="en">2.3. A Linguistic Interlude.</span> · <span lang="zh-CN">2.3. 关于语言的一段插曲</span></a> · 22</li><li style="padding-inline-start:0em"><a href="#ewd123-146"><span lang="en">3. The Mutual Exclusion Problem Revisited.</span> · <span lang="zh-CN">3. 重访互斥问题</span></a> · 26</li><li style="padding-inline-start:1em"><a href="#ewd123-148"><span lang="en">3.1. The Need for a More Realistic Solution.</span> · <span lang="zh-CN">3.1. 为什么需要一个更切实的解法</span></a> · 26</li><li style="padding-inline-start:1em"><a href="#ewd123-156"><span lang="en">3.2. The Synchronizing Primitives.</span> · <span lang="zh-CN">3.2. 同步原语</span></a> · 28</li><li style="padding-inline-start:1em"><a href="#ewd123-165"><span lang="en">3.3. The Synchronizing Primitives Applied to the Mutual Exclusion Problem.</span> · <span lang="zh-CN">3.3. 把同步原语用于互斥问题</span></a> · 30</li><li style="padding-inline-start:0em"><a href="#ewd123-170"><span lang="en">4. The General Semaphore.</span> · <span lang="zh-CN">4. 一般信号量</span></a> · 31</li><li style="padding-inline-start:1em"><a href="#ewd123-171"><span lang="en">4.1. Typical Uses of the General Semaphore.</span> · <span lang="zh-CN">4.1. 一般信号量的典型用法</span></a> · 31</li><li style="padding-inline-start:1em"><a href="#ewd123-184"><span lang="en">4.2. The Superfluity of the General Semaphore.</span> · <span lang="zh-CN">4.2. 一般信号量的可省性</span></a> · 35</li><li style="padding-inline-start:1em"><a href="#ewd123-199"><span lang="en">4.3. The Bounded Buffer.</span> · <span lang="zh-CN">4.3. 有界缓冲区</span></a> · 39</li><li style="padding-inline-start:0em"><a href="#ewd123-202"><span lang="en">5. Cooperation via Status Variables.</span> · <span lang="zh-CN">5. 通过状态变量协作</span></a> · 40</li><li style="padding-inline-start:1em"><a href="#ewd123-210"><span lang="en">5.1. An Example of a Priority Rule.</span> · <span lang="zh-CN">5.1. 优先规则的一个例子</span></a> · 41</li><li style="padding-inline-start:1em"><a href="#ewd123-241"><span lang="en">5.2. An Example of Conversations</span> · <span lang="zh-CN">5.2. 一个会话的例子</span></a> · 48</li><li style="padding-inline-start:2em"><a href="#ewd123-304"><span lang="en">5.2.1. Improvements of the Previous Program.</span> · <span lang="zh-CN">5.2.1. 对前一个程序的改进</span></a> · 61</li><li style="padding-inline-start:2em"><a href="#ewd123-339"><span lang="en">5.2.2. Proving the Correctness.</span> · <span lang="zh-CN">5.2.2. 证明正确性</span></a> · 68</li><li style="padding-inline-start:0em"><a href="#ewd123-362"><span lang="en">6. The Problem of the Deadly Embrace.</span> · <span lang="zh-CN">6. 死锁问题</span></a> · 73</li><li style="padding-inline-start:1em"><a href="#ewd123-376"><span lang="en">6.1. The Banker's Algorithm.</span> · <span lang="zh-CN">6.1. 银行家算法</span></a> · 75</li><li style="padding-inline-start:1em"><a href="#ewd123-404"><span lang="en">6.2. The Banker's Algorithm Applied</span> · <span lang="zh-CN">6.2. 银行家算法的应用</span></a> · 77</li><li style="padding-inline-start:0em"><a href="#ewd123-418"><span lang="en">7. Concluding Remarks.</span> · <span lang="zh-CN">7. 结束语</span></a> · 82</li></ol></nav>

<span id="ewd123-0"></span>

## Preface｜前言

<div class="bilingual-unit"><div lang="en"><p>The main purpose of this preface is to explain the specification "Preliminary Version", appearing on the title page of these lecture notes. They have been prepared under considerable time pressure, circumstances under which I was unable to have my use of the English language corrected by a native, circumstances under which I was unable first to try out different methods of presentation. As they stand, I hope that they will serve their two primary purposes: to give my students a guide as to what I am telling and to give my Friends and Relations an idea of what I am doing.</p></div><div lang="zh-CN"><p>这篇前言的主要用意，是解释讲义扉页上“初稿”二字。这份讲义是在时间相当紧迫的情况下写成的。我来不及请母语为英语的人替我订正英文，也来不及事先试验几种不同的讲法。就目前的样子，我希望它能达到两个主要目的：让我的学生在听讲时有个指引，也让我的亲友知道我在做些什么。</p></div></div>

<div class="bilingual-unit"><div lang="en"><p>The future fate of this manuscript, that may prove to be a monograph in statu nascendi, will greatly depend on their reactions to it. I am greatly indebted, in advance, to any reader who is so kind as to take the trouble to give his comments, either in the form of suggestions how the presentation or the material itself could be improved, or in the form of an appreciation. From the latter comments I will try to get an idea whether it is worth-while to pursue this effort any further and to prepare a publication fit for and agreeable to a wider public.</p></div><div lang="zh-CN"><p>这份手稿或许是一本专著的雏形。它今后的命运，很大程度上要看他们的反应。凡是肯费心提出意见的读者，无论是对讲法或材料本身提出改进建议，还是给出评价，我都预先深表谢意。我想从后一类意见中判断，是否值得继续下功夫，把它写成一本适合更广泛的读者、也为他们所乐于阅读的书。</p></div></div>

<div class="bilingual-unit"><div lang="en"><p>Already at this stage I should like to express my gratitude to many: to my collaborators C.Bron (in particular for his scrutinous screening of the typed version), to A.N.Habermann, F.J.A.Hendriks, C.Ligtmans and P.A. Voorhoeve for many stimulating and clarifying discussions on the subject itself, to the Department of Mathematics of the Technological University, Eindhoven, for the opportunity to spend my time on the problems dealt with and to lecture on their solutions and also —trivial as it may seem, this is nevertheless vital:— for putting at my private disposal a type writer with a character set in complete accordance with my personal wishes.</p></div><div lang="zh-CN"><p>写到这里，我已经要感谢许多人了。感谢我的合作者 C. Bron（尤其要感谢他仔细审阅了打字稿），也感谢 A. N. Habermann、F. J. A. Hendriks、C. Ligtmans 和 P. A. Voorhoeve，同他们就这个课题本身所作的多次讨论，既给了我启发，也澄清了不少问题。感谢埃因霍温理工大学数学系给我机会，把时间用在这些问题上，并讲授它们的解法。还要感谢数学系专门给我配备了一台打字机，字符集完全合乎我的心意。这件事看似微不足道，对我却至关重要。</p></div></div>

<div class="bilingual-unit"><div lang="en"><p>E.W.Dijkstra<br>Department of Mathematics<br>Technological University<br>P.O. Box 513<br>EINDHOVEN<br>The Netherlands</p></div><div lang="zh-CN"><p>E. W. Dijkstra<br>荷兰埃因霍温理工大学数学系<br>邮政信箱 513 号</p></div></div>

<span id="ewd123-5"></span>

## 0. Introduction.｜0. 引言

<div class="bilingual-unit"><div lang="en"><p>These lectures are intended for all those that expect that in their future activities they will become seriously involved in the problems that arise in either the design or the more advanced applications of digital information processing equipment; they are further intended for all those that are just interested.</p></div><div lang="zh-CN"><p>这些讲座是为这样一些人开设的：他们预料自己今后的工作将深入涉及数字信息处理设备的设计，或这类设备较为高深的应用所提出的问题。此外，凡是单纯对此有兴趣的人，也都是我心目中的听众。</p></div></div>

<div class="bilingual-unit"><div lang="en"><p>The applications I have in mind are those in which the activity of a computer must include the proper reacting to a possibly great variety of messages that can be sent to it at unpredictable moments, a situation which occurs in process control, traffic control, stock control, banking applications, automization of information flow in large organizations, centralized computer service and, finally, all information systems in which a number of computers are coupled to each other.</p></div><div lang="zh-CN"><p>我所想到的，是计算机在工作中必须对各种各样的消息作出适当反应的应用。消息可能种类繁多，送来的时刻也无法预测。过程控制、交通控制、库存管理、银行业务、大型组织的信息流自动化、集中式计算机服务，以及一切把多台计算机连接在一起的信息系统，都会遇到这种情况。</p></div></div>

<div class="bilingual-unit"><div lang="en"><p>The desire to apply computers in the ways sketched above has often a strong economic motivation, but in these lectures the not unimportant question of efficiency will not be stressed too much. We shall occupy ourselves much more with the logical problems which arise, for example, when speed ratios are unknown, communication possibilities restricted etc. We intend to do so in order to create a clearer insight into the origin of the difficulties we shall meet and into the nature of our solutions. To decide whether under given circumstances the application of our techniques is economically attractive or not falls outside the scope of these lectures.</p></div><div lang="zh-CN"><p>人们想按上述方式使用计算机，往往有很强的经济动机。不过在这些讲座中，效率问题虽有相当的重要性，我却不会过多地强调它。我们更关心的是诸如速度之比未知、通信手段受限等情况所引起的逻辑问题。这样做，是为了更清楚地看出我们将遇到的困难源于何处，以及解法具有什么性质。在给定条件下采用我们的技术在经济上是否合算，超出了这些讲座的范围。</p></div></div>

<div class="bilingual-unit"><div lang="en"><p>I regret that I cannot offer a fully worked out theory, complete with Greek letter formulae, so to speak. The only thing I can do under the present circumstances is to offer a variety of problems, together with solutions. And in discussing these, we can only hope to bring as much system into it as we possibly can, to find which concepts are relevant, as we go along. May everyone that follows me along this road enjoy the fascination of these intriguing problems as much as I do!</p></div><div lang="zh-CN"><p>很遗憾，我拿不出一套已经推演完备、连希腊字母公式都一应俱全的理论，姑且这么说吧。目前我所能做的，只是提出各式各样的问题，连同它们的解法。讨论这些问题时，我们所能期望的，也只是尽可能有条理地来谈，一路找出哪些概念与问题有关。愿每个沿这条路与我同行的人，都能像我一样领略这些有趣问题的魅力！</p></div></div>

<span id="ewd123-10"></span>

## 1. On the Nature of Sequential Processes.｜1. 论顺序进程的性质

<div class="bilingual-unit"><div lang="en"><p>Our problem field proper is the cooperation between two or more sequential processes. Before we can enter this field, however, we have to know quite clearly what we call "a sequential process". To this preliminary question the present section is devoted.</p></div><div lang="zh-CN"><p>我们真正要研究的是两个或更多顺序进程之间的协作。不过在进入这个领域之前，我们必须十分清楚，什么叫作“顺序进程”。这一节就专门讨论这个预备问题。</p></div></div>

<div class="bilingual-unit"><div lang="en"><p>I should like to start my elucidation with the comparison of two machines to do the same example job, the one a non-sequential machine, the other a sequential one.</p></div><div lang="zh-CN"><p>我想从比较两台机器入手来说明。让它们完成同一个示例任务，一台是非顺序机器，另一台是顺序机器。</p></div></div>

<div class="bilingual-unit"><div lang="en"><p>Let us assume that of each of four quantities, named "<var style="font-style:normal">a</var>[1]", "<var style="font-style:normal">a</var>[2]", "<var style="font-style:normal">a</var>[3]" and "<var style="font-style:normal">a</var>[4]" respectively, the value is given. Our machine has to process these values in such a way that, as its reaction, it "tells" us, which of the four quantities has the largest value. E.g. in the case:</p></div><div lang="zh-CN"><p>假定有四个量，分别叫作 a[1]、a[2]、a[3] 和 a[4]，每个量的值都已给定。机器要对这些值进行处理，处理的结果是“告诉”我们，四个量中哪一个值最大。例如，若给定</p></div></div>

<p><var style="font-style:normal">a</var>[1] = 7, <var style="font-style:normal">a</var>[2] = 12, <var style="font-style:normal">a</var>[3] = 2, <var style="font-style:normal">a</var>[4] = 9</p>

<div class="bilingual-unit"><div lang="en"><p>the answer to be produced is "<var style="font-style:normal">a</var>[2]" (or only "2". giving the index value pointing to the maximum element).</p></div><div lang="zh-CN"><p>那么应当给出的答案是“a[2]”（或者只给出“2”，即指向最大元素的下标值）。</p></div></div>

<div class="bilingual-unit"><div lang="en"><p>Note that the desired answer would become incompletely defined if the set of values were —in order— "7, 12, 2, 12". for then there is no unique largest element and the answer "<var style="font-style:normal">a</var>[2]" would have been as good (or as bad) as "<var style="font-style:normal">a</var>[4]". This is remedied by the further assumption, that of the four values given, no two are equal.</p></div><div lang="zh-CN"><p>请注意，如果这组值依次是“7、12、2、12”，那么我们想要的答案就没有定义完全。因为这时最大元素不唯一，回答“a[2]”与回答“a[4]”一样好（或者一样坏）。只要再假定四个给定值两两不等，就可以补上这个缺口。</p></div></div>

<div class="bilingual-unit"><div lang="en"><p>Remark 1. If the required answer would have been the maximum value occuring among the given ones, then the last restriction would have been superfluous, for then the answer corresponding to the value set "7, 12, 2, 12" would have been "12".</p></div><div lang="zh-CN"><p>注 1。如果所求的答案是给定各值中出现的最大值，那么最后这个限制就是多余的，因为对于“7、12、2、12”这组值，答案便是“12”。</p></div></div>

<div class="bilingual-unit"><div lang="en"><p>Remark 2. Our restriction "Of the four values no two are equal" is still somewhat loosely formulated, for what do we mean by "equal"? In the processes to be constructed pairs of values will be compared with one another and what is really meant is, that every two values will be sufficiently different, so that the comparator will unambiguously decide, which of the two is the largest one. In other words, the difference between any two must be large compared with "the resolving power" of our comparators.</p></div><div lang="zh-CN"><p>注 2。我们说“四个值两两不等”，表述依然有些宽泛，因为我们所谓的“相等”究竟是什么意思呢？在即将构造的过程中，我们将把值两两比较。真正的意思是，任何两个值都必须相差得足够多，使比较器能毫不含糊地判定二者之中哪一个较大。换句话说，与比较器的“分辨能力”相比，任意两个值之差都必须足够大。</p></div></div>

<div class="bilingual-unit"><div lang="en"><p>We shall first construct our non-sequential machine. When we assume our given values to be represented by currents, we can imagine a comparator consisting of a two-way switch, the position of which is schematically controlled by the currents in the coils of electromagnets as in Fig.1 and Fig.2.</p></div><div lang="zh-CN"><p>我们先来构造非顺序机器。假定给定的值用电流表示，我们可以设想一个由双向开关组成的比较器。开关的位置由电磁铁线圈中的电流控制，其示意图见图 1 和图 2。</p></div></div>

<figure><a href="/reposts/0299/redrawn-01.png"><img src="/reposts/0299/redrawn-01.png" alt="Fig. 1 · 图 1" loading="lazy" width="420" style="height:auto;max-width:100%;margin-inline:auto"></a><figcaption><div class="bilingual-unit bilingual-caption"><div lang="en"><p>Fig. 1. <var style="font-style:normal">x</var> &lt; <var style="font-style:normal">y</var></p></div><div lang="zh-CN"><p>图 1 <var style="font-style:normal">x</var> &lt; <var style="font-style:normal">y</var></p></div></div></figcaption></figure>

<figure><a href="/reposts/0299/redrawn-02.png"><img src="/reposts/0299/redrawn-02.png" alt="Fig. 2 · 图 2" loading="lazy" width="420" style="height:auto;max-width:100%;margin-inline:auto"></a><figcaption><div class="bilingual-unit bilingual-caption"><div lang="en"><p>Fig. 2. <var style="font-style:normal">y</var> &lt; <var style="font-style:normal">x</var></p></div><div lang="zh-CN"><p>图 2 <var style="font-style:normal">y</var> &lt; <var style="font-style:normal">x</var></p></div></div></figcaption></figure>

<div class="bilingual-unit"><div lang="en"><p>When current <var style="font-style:normal">y</var> is larger than current <var style="font-style:normal">x</var>, the left electromagnet pulls harder than the right one and the switch switches to the left (Fig.1) and the input <var style="font-style:normal">A</var> is connected to output <var style="font-style:normal">B</var>; if current <var style="font-style:normal">x</var> is the larger one, we shall get the situation (Fig.2) where the input <var style="font-style:normal">A</var> is connected to output <var style="font-style:normal">C</var>.</p></div><div lang="zh-CN"><p>当电流 y 大于电流 x 时，左边电磁铁的吸力大于右边，开关就拨向左边（图 1），输入端 A 接通输出端 B。如果电流 x 较大，就会出现图 2 的情形，输入端 A 接通输出端 C。</p></div></div>

<div class="bilingual-unit"><div lang="en"><p>In our diagrams we shall omit the coils and shall represent such a comparator by a small box</p></div><div lang="zh-CN"><p>在以后的图里，我们将略去线圈，用一个小方框表示这样一个比较器。</p></div></div>

<figure><a href="/reposts/0299/redrawn-08.png"><img src="/reposts/0299/redrawn-08.png" alt="Comparison of y and x · 比较 y 与 x" loading="lazy" width="275" style="height:auto;max-width:100%;margin-inline:auto"></a></figure>

<div class="bilingual-unit"><div lang="en"><p>only representing at the top side the input and at the bottom side the two outputs. The currents to be led through the coils are identified in the question written inside the box and the convention is, that the input will be connected to the right hand side output when the answer to the question is "Yes", to the left hand side output when the answer is "No".</p></div><div lang="zh-CN"><p>方框上面只画一个输入端，下面只画两个输出端。应该通入两只线圈的电流，由方框内所写的问题指明。我们约定，若问题的答案是“是”，输入端便接通右边的输出端；若答案是“否”，便接通左边的输出端。</p></div></div>

<figure><a href="/reposts/0299/redrawn-03.png"><img src="/reposts/0299/redrawn-03.png" alt="Fig. 3 · 图 3" loading="lazy" width="660" style="height:auto;max-width:100%;margin-inline:auto"></a><figcaption><div class="bilingual-unit bilingual-caption"><div lang="en"><p>Fig. 3.</p></div><div lang="zh-CN"><p>图 3</p></div></div></figcaption></figure>

<div class="bilingual-unit"><div lang="en"><p>Now we can construct our machine as indicated in Fig.3. At the output side we have drawn four indicator lamps, one of which will light up to indicate the answer.</p></div><div lang="zh-CN"><p>现在可以按图 3 所示构造机器了。我们在输出端画了四盏指示灯，其中有一盏会亮起来，指示答案。</p></div></div>

<div class="bilingual-unit"><div lang="en"><p>In Fig.4 we indicate the position of the switches when the value set "7, 12, 2, 9" is applied to it. In the boxes the positions of the switches are indicated, wires not connected to the input are drawn blotted.</p></div><div lang="zh-CN"><p>图 4 标出了给机器输入“7、12、2、9”这组值时各开关的位置。开关的位置画在方框里，与输入端不相通的导线用虚线表示。</p></div></div>

<figure><a href="/reposts/0299/redrawn-04.png"><img src="/reposts/0299/redrawn-04.png" alt="Fig. 4 · 图 4" loading="lazy" width="600" style="height:auto;max-width:100%;margin-inline:auto"></a><figcaption><div class="bilingual-unit bilingual-caption"><div lang="en"><p>Fig.4.</p></div><div lang="zh-CN"><p>图 4</p></div></div></figcaption></figure>

<div class="bilingual-unit"><div lang="en"><p>We draw the reader's attention to the fact that now only the positions of the three switches that connect output 2 to the input, matter; the reader is invited to convince himself that the position of the other three switches is indeed immaterial.</p></div><div lang="zh-CN"><p>请读者注意，现在起作用的只有把输出端 2 接通到输入端的那三个开关的位置。请读者自己验证，其余三个开关的位置确实无关紧要。</p></div></div>

<div class="bilingual-unit"><div lang="en"><p>It is also good to give a moment attention to see what happens in time when our machine of Fig.3 is fed with four "value currents". Obviously it cannot be expected to give the correct answer before the four value currents are going through the coils. But one cannot even expect it to indicate the correct answer as soon as the currents are applied, for the switches must get into their correct position and this may take some time. In other words: as soon as the currents are applied (simultaneously or the one after the other) we must wait a period of time —characteristic for the machine— and after that the correct answer will be shown at the output side. What happens in this waiting time is immaterial, provided that it is long enough for all the switches to find their final position. They may start switching simultaneously, the exact order in which they attain their final position is immaterial and, therefore, we shall not pay any attention to it any more.</p></div><div lang="zh-CN"><p>还值得花一点时间看看，给图 3 的机器通入四股“表示数值的电流”后，事情在时间上怎样展开。显然，在四股电流都流过线圈之前，不能指望机器给出正确答案。即使刚刚通上电流，也不能指望机器立刻指示出正确答案，因为开关得先到达各自应在的位置，这可能需要一些时间。换句话说，一旦通上各股电流（同时也好，陆续也好），我们就得等一段由这台机器的特性决定的时间，之后输出端才会显示正确答案。只要这段时间长到足以让所有开关到达最终位置，等待期间发生了什么就无关紧要。各开关可以同时开始动作，它们到达最终位置的确切顺序无关紧要，因此我们往后也就不再理会它了。</p></div></div>

<div class="bilingual-unit"><div lang="en"><p>From the logical point of view the switching time can be regarded as a marker on the time axis: before it the input data have to be supplied, after it the answer is available.</p></div><div lang="zh-CN"><p>从逻辑上看，开关动作的时刻可以当作时间轴上的一个标记。此前须供给输入数据，此后便可取得答案。</p></div></div>

<div class="bilingual-unit"><div lang="en"><p>In the use of our machine the progress of time is only reflected in the obvious "before - after" relation, which tells us, that we cannot expect an answer before the question has been properly put. This sequence relation is so obvious (and fundamental) that it cannot be regarded as a characteristic property of our machine. And our machine is therefore called a "non-sequential machine" to distinguish it from the kind of equipment —or processes that can be performed by it— to be described now.</p></div><div lang="zh-CN"><p>在使用这台机器时，时间的推移只体现为一目了然的“先后”关系。它告诉我们，问题还没有妥善提出，就不能指望得到答案。这种先后关系如此显然（也如此根本），以至于不能算作这台机器特有的性质。因此，我们称它为“非顺序机器”，以便与下面要描述的那类设备（或设备所能执行的过程）区别开来。</p></div></div>

<div class="bilingual-unit"><div lang="en"><p>Up till now we have interpreted the diagram of Fig.3 as the (schematic) picture of a machine to be built in space. But we can interpret this same diagram in a very different manner if we place ourselves in the mind of the electron entering at the top input and wondering where to go. First it finds itself faced with the question whether "<var style="font-style:normal">a</var>[1] &lt; <var style="font-style:normal">a</var>[2]" holds. Having found the answer to this question, it can proceed. Depending on the previous answer it will enter one of the two boxes "<var style="font-style:normal">a</var>[1] &lt; <var style="font-style:normal">a</var>[3]" or "<var style="font-style:normal">a</var>[2] &lt; <var style="font-style:normal">a</var>[3]", i.e. it will only know what to investigate next, after the first question has been answered. Having found the answer to the question selected from the second line, it will know which question to ask from the third line and having found this last answer it will now know which bulb should start to glow. Instead of regarding the diagram of Fig.3 as that of a machine, the parts of which are spread out in space, we have regarded it as rules of behaviour, to be followed in time.</p></div><div lang="zh-CN"><p>到目前为止，我们把图 3 理解为一台要在空间中造出来的机器的示意图。不过，假如我们设身处地为一个从顶端输入口进入、正琢磨该往哪里走的电子想一想，同一张图就可以有截然不同的解释。它先遇到的问题是“a[1] &lt; a[2]”是否成立。得到答案后，它便可继续前进。根据上一个答案，它将进入“a[1] &lt; a[3]”和“a[2] &lt; a[3]”两个方框中的一个。也就是说，只有第一个问题有了答案，它才知道下一步要考察什么。等第二行选中的问题有了答案，它才知道该问第三行中的哪个问题。有了最后这个答案，它就知道哪只灯泡该亮起来了。原先我们把图 3 看作一台各部分分布在空间中的机器，现在则把它看作一套要依时间先后遵循的行为规则。</p></div></div>

<div class="bilingual-unit"><div lang="en"><p>With respect to our earlier interpretation two differences are highly significant. In the first interpretation all six comparators started working simultaneously, although finally only three switch positions matter. In the second interpretation only three comparisons are actually evaluated —the wondering electron asks itself three questions— but the price of this gain is that they have to be performed the one after the other, as the outcome of the previous one decides what to ask next. In the second interpretation three questions have to be asked in <em>sequence</em>, the one after the other. The existence of such an order relation is the distinctive feature of the second interpretation which in contrast to the first one is therefore called "a sequential process". We should like to make two remarks.</p></div><div lang="zh-CN"><p>与先前的解释相比，有两点差别极为重要。按第一种解释，六个比较器同时开始工作，尽管到头来只有三个开关的位置起作用。按第二种解释，实际上只作三次比较，那个踌躇的电子向自己提出三个问题。但为此付出的代价是，这三次比较必须一个接一个地进行，因为前一次的结果决定下一次该问什么。在第二种解释下，三个问题必须依次提出。存在这样一种次序关系，正是第二种解释的特征。为与第一种解释相区别，我们就称之为“顺序进程”。这里有两点要说明。</p></div></div>

<div class="bilingual-unit"><div lang="en"><p>Remark 3. In actual fact, the three comparisons will each take a finite amount of time (switching time", "decision time" or, to use the jargon, "execution time") and as a result the total time taken will at least be equal to the sum of these three execution times. We stress once more, that for many investigations these executions can be regarded as ordered markers on a scaleless time axis and that it is only the relative ordering that matters from this (logical) point of view.</p></div><div lang="zh-CN"><p>注 3。实际上，三次比较各需一段有限的时间（“开关动作时间”“判定时间”，或用行话说，“执行时间”），因此总耗时至少等于三次执行时间之和。我们再次强调，在许多研究中，可以把这些执行看成一条没有刻度的时间轴上的有序标记。从这种逻辑观点看，重要的只是它们的相对次序。</p></div></div>

<div class="bilingual-unit"><div lang="en"><p>Remark 4. As a small side line we note that the two interpretations (call them "simultaneous comparisons" and "sequential comparisons") are only extremes. There is a way of, again, only performing three comparisons, in which two of them can be done independently from one another, i.e. simultaneously; the third one, however, can only be done, after the other two have been completed. It can be represented with the aid of a box in which two questions are put and which, as a result, has four possible exits, as in Fig.5.</p></div><div lang="zh-CN"><p>注 4。顺便提一句，上述两种解释（姑且称为“同时比较”和“顺序比较”）只是两个极端。还有一种办法，同样只作三次比较，其中两次可以彼此独立地进行，也就是可以同时进行，第三次却必须等前两次都完成后才能进行。我们可以借助一个方框来表示这种办法，框里提出两个问题，因而有四个可能的出口，见图 5。</p></div></div>

<figure><a href="/reposts/0299/redrawn-05.png"><img src="/reposts/0299/redrawn-05.png" alt="Fig. 5 · 图 5" loading="lazy" width="700" style="height:auto;max-width:100%;margin-inline:auto"></a><figcaption><div class="bilingual-unit bilingual-caption"><div lang="en"><p>Fig.5.</p></div><div lang="zh-CN"><p>图 5</p></div></div></figcaption></figure>

<div class="bilingual-unit"><div lang="en"><p>The total time taken will be at least the sum of the comparison execution times. The process is of the first kind in the sense that the first two comparisons can be performed simultaneously, it is of sequential nature as the third comparison can only be selected from the second line when the first two have both been completed.</p></div><div lang="zh-CN"><p>总耗时至少为比较执行时间之和。由于头两次比较可以同时进行，这个过程具有第一类过程的性质。又由于必须等头两次比较都完成后，才能从第二行选出第三次比较，它也具有顺序性质。</p></div></div>

<div class="bilingual-unit"><div lang="en"><p>We return to our purely sequential interpretation. Knowing that the diagram is meant for purely sequential interpretation we can take advantage of this circumstance make the description of the "rules of behaviour" more compact. The idea is, that the two questions on the second line —only one of which will be actually asked— are highly similar: the questions on the same line only differ in the subscript value of the left operand of the comparison. And we may ask ourselves: "Can we map the questions on the same line of Fig.3 on a single question ?"</p></div><div lang="zh-CN"><p>现在回到纯粹按顺序来解释的情形。既然知道这幅图只打算按顺序来解释，我们就可以利用这一点，把“行为规则”写得更紧凑些。想法是这样的：第二行那两个问题（实际只会问其中一个）极为相似。同一行的问题，只有比较式左操作数的下标值不同。于是我们可以问自己：“能不能把图 3 同一行的各个问题都映射到一个问题上？”</p></div></div>

<div class="bilingual-unit"><div lang="en"><p>This can be done, but it implies that the part that varies along a line —i.e. the subscript value in the left operand— must be regarded as a parameter, the task of which is to determine which of the questions mapped on each other is meant, when its turn to be executed has come. Obviously the value of this parameter must be defined by the past history of the process.</p></div><div lang="zh-CN"><p>可以。不过这意味着，在同一行中有所变化的那一部分，即左操作数的下标值，必须被看作一个参数。轮到执行时，这个参数负责确定，映射到一起的诸多问题中，究竟指的是哪一个。显然，这个参数的值必须由进程过去的经历来确定。</p></div></div>

<div class="bilingual-unit"><div lang="en"><p>Such parameters, in which past history can be condensed for future use are called <i>variables</i>. To indicate that a new value has to be assigned to it we use the so-called assignment operator ":=" (read: "becomes"), a kind of directed equality sign which defines the value of the left hand side in terms of the value of the right hand side.</p></div><div lang="zh-CN"><p>我们把这种可将过去的经历凝缩起来留待后用的参数称为变量。为了表示要赋给它一个新值，我们使用所谓的赋值运算符“:=”（读作“变为”）。它是一种有方向的等号，用右边的值来定义左边的值。</p></div></div>

<div class="bilingual-unit"><div lang="en"><p>We hope that the previous paragraph is sufficient for the reader to recognize also in the diagram of Fig.6 a set of "rules of behaviour". Our variable is called <i>i</i>; if the reader wonders, why the first question, which is invariably "<var style="font-style:normal">a</var>[1] &lt; <var style="font-style:normal">a</var>[2] ?" is not written that way, he is kindly requested to have some patience.</p></div><div lang="zh-CN"><p>我希望上一段已经足以让读者也在图 6 中认出一套“行为规则”。我们的变量叫作 i。至于第一个问题既然总是“a[1] &lt; a[2]？”，为什么不直接这样写，倘若读者对此感到奇怪，还请稍待片刻。</p></div></div>

<figure><a href="/reposts/0299/redrawn-06.png"><img src="/reposts/0299/redrawn-06.png" alt="Fig. 6 · 图 6" loading="lazy" width="360" style="height:auto;max-width:100%;margin-inline:auto"></a><figcaption><div class="bilingual-unit bilingual-caption"><div lang="en"><p>Fig.6</p></div><div lang="zh-CN"><p>图 6</p></div></div></figcaption></figure>

<div class="bilingual-unit"><div lang="en"><p>When we have followed the rules of Fig.6 as intended from top till bottom, the final value of <var style="font-style:normal">i</var> will identify the maximum value, viz. <var style="font-style:normal">a</var>[<var style="font-style:normal">i</var>].</p></div><div lang="zh-CN"><p>按原意从上到下执行完图 6 的规则，i 的最终值就会指明最大值，即 a[i]。</p></div></div>

<div class="bilingual-unit"><div lang="en"><p>The transition from the scheme of Fig.3 to the one of Fig.6 is a drastic change, for the last "rules of behaviour" can only be interpreted sequentially. And this is due to the introduction of the variable <var style="font-style:normal">i</var>: having only <var style="font-style:normal">a</var>[1], <var style="font-style:normal">a</var>[2], <var style="font-style:normal">a</var>[3] and <var style="font-style:normal">a</var>[4] available as values to be compared, the question "<var style="font-style:normal">a</var>[i] &lt; <var style="font-style:normal">a</var>[2] ?" is meaningless, unless it is known for which value of <var style="font-style:normal">i</var> this comparison has to be made.</p></div><div lang="zh-CN"><p>从图 3 的方案过渡到图 6 的方案，是一次根本性的变化，因为后一套“行为规则”只能按顺序解释。原因就在于引入了变量 i。可供比较的值只有 a[1]、a[2]、a[3] 和 a[4]，如果不知道该取 i 的哪个值来作比较，问题“a[i] &lt; a[2]？”就毫无意义。</p></div></div>

<div class="bilingual-unit"><div lang="en"><p>Remark 5. It is somewhat unhappy that the jargon of the trade calls the thing denoted by <var style="font-style:normal">i</var> a variable, because in normal mathematics, the concept of a variable is a completely timeless concept. Time has nothing to do with the <var style="font-style:normal">x</var> in the relation</p></div><div lang="zh-CN"><p>注 5。行话把 i 所表示的东西称为变量，这多少有些不妥，因为在通常的数学里，变量是一个完全与时间无关的概念。时间同下列关系式里的 x 毫不相干。</p></div></div>

<p>sin(2 * <var style="font-style:normal">x</var>) = 2 * sin(<var style="font-style:normal">x</var>) * cos(<var style="font-style:normal">x</var>) ;</p>

<div class="bilingual-unit"><div lang="en"><p>if such a variable ever denotes a value, it denotes "any value".</p></div><div lang="zh-CN"><p>这种变量若说表示某个值，那也就是“任意值”。</p></div></div>

<div class="bilingual-unit"><div lang="en"><p>Each time, however, that a variable in a sequential process is used —such as <var style="font-style:normal">i</var> in "<var style="font-style:normal">a</var>[<var style="font-style:normal">i</var>]"— it denotes a very specific value, viz. the last value assigned to it, and nothing else! As long as no new value is assigned to a variable, it denotes a constant value!</p></div><div lang="zh-CN"><p>然而，顺序进程中的变量每次被使用时（例如“a[i]”中的 i），它所表示的都是一个十分确定的值，即最后一次赋给它的那个值，绝不是别的值！只要没有给变量赋新值，它所表示的就是一个常量！</p></div></div>

<div class="bilingual-unit"><div lang="en"><p>I am, however, only too hesitant to coin new terms: firstly it would make this monograph unintendedly pretentious, secondly I feel that the (fashionable!) coining of new terms often adds as much to the confusion in one way as it removes in the other. I shall therefore stick to the term "variable".</p></div><div lang="zh-CN"><p>不过，我实在很不愿意另造术语。第一，这会使这本专著无意间显得故作高深；第二，我觉得，创造新术语（这可是时髦事！）往往在一方面消除了多少混乱，就在另一方面增添了多少混乱。所以我仍然沿用“变量”这个词。</p></div></div>

<div class="bilingual-unit"><div lang="en"><p>Remark 6. One may well ask, what we are actually doing, when we introduce a variable without specifying, for instance, a domain for it, i.e. a set of values which is guaranteed to comprise all its future actual values. We shall not pursue this any further here.</p></div><div lang="zh-CN"><p>注 6。我们大可追问，引入一个变量，却连它的取值域都不指明，也就是说，连一个保证包含它今后一切实际取值的集合都不给出，我们究竟在做什么呢？这里就不再追究了。</p></div></div>

<div class="bilingual-unit"><div lang="en"><p>Now we are going to subject our scheme to a next transformation. In Fig.3 we have "wrapped up" the lines, now we are going to wrap up the scheme of Fig.6 in the other direction, an operation to wich we are invited by the repetitive nature of it and which can be performed at the price of a next variable, "<code>j</code>" say.</p></div><div lang="zh-CN"><p>现在要对方案作下一步变换了。我们已经把图 3 中的各行“折叠”起来，现在再沿另一个方向把图 6 的方案折叠起来。它的重复性自然使我们想到这一步。代价是再引入一个变量，姑且叫它 j。</p></div></div>

<figure><a href="/reposts/0299/redrawn-07.png"><img src="/reposts/0299/redrawn-07.png" alt="Fig. 7 · 图 7" loading="lazy" width="440" style="height:auto;max-width:100%;margin-inline:auto"></a><figcaption><div class="bilingual-unit bilingual-caption"><div lang="en"><p>Fig.7</p></div><div lang="zh-CN"><p>图 7</p></div></div></figcaption></figure>

<div class="bilingual-unit"><div lang="en"><p>The change is a dramatic one, for the fact that the original problem was to identify the maximum value among <em>four</em> given values is no longer reflected in the "topology" of the rules of behaviour: in Fig.7 we only find the number "4" mentioned once. By introducing another variable, say <var style="font-style:normal">n</var>, and replacing the "4" in Fig.7 by <var style="font-style:normal">n</var> we have suddenly the rules of behaviour to identify the maximum occurring among the <var style="font-style:normal">n</var> elements <var style="font-style:normal">a</var>[1], <var style="font-style:normal">a</var>[2], .......,<var style="font-style:normal">a</var>[<var style="font-style:normal">n</var>] and this practically only for the price that before application, the variable <var style="font-style:normal">n</var> must be put to its proper value.</p></div><div lang="zh-CN"><p>这是一次引人注目的变化。原来的问题是从四个给定值中找出最大值，这一点已经不再反映在行为规则的“拓扑结构”上了。图 7 中数字“4”只出现一次。再引入一个变量，譬如 n，把图 7 中的“4”换成 n，我们就一下子得到了从 n 个元素 a[1]、a[2]、……、a[n] 中找出最大值的行为规则。实际付出的代价不过是应用前须把变量 n 置为适当的值。</p></div></div>

<div class="bilingual-unit"><div lang="en"><p>I called the change a dramatic one, for now we have not only given rules of behaviour which must be interpreted sequentially —this was already the case with Fig.6— but we have devised a single mechanism for identifying the maximum value among any number of given elements, whereas our original non-sequential machine could only be built for a previously well-defined number of elements. We have mapped our comparisons in time instead of in space, and if we wish to compare the two methods, it is as if the sequential machine "extends itself" in terms of Fig.3 as the need arises. It is our last transition which displays the sequential processes in their full glory.</p></div><div lang="zh-CN"><p>我说这是一次引人注目的变化，因为现在我们不仅给出了一套必须按顺序解释的行为规则（图 6 已经做到了这一点），还设计出了一种单一的机制，能在任意多个给定元素中找出最大值，而我们原来的非顺序机器只能按事先确定的元素个数来建造。我们把各次比较映射到了时间上，原先则是映射到空间上。若要比较这两种办法，就图 3 而言，顺序机器仿佛能随需要而“自行扩展”。正是最后这一步过渡，充分展现了顺序进程的妙处。</p></div></div>

<div class="bilingual-unit"><div lang="en"><p>The technical term for what we have called "rules of behaviour" is an algorithm or a program. (It is not customary to call it "a sequential program" although this name would be fully correct.) Equipment able to follow such rules, "to execute such a program" is called "a general purpose sequential computer" or "computer" for short; what happens during such a program execution is called "a sequential process".</p></div><div lang="zh-CN"><p>我们所谓的“行为规则”，用技术术语说就是算法或程序。（通常不称之为“顺序程序”，尽管这个名称完全正确。）能遵照这种规则行事、即“执行这种程序”的设备，叫作“通用顺序计算机”，简称“计算机”。执行这样一个程序期间所发生的事情，就叫作“顺序进程”。</p></div></div>

<div class="bilingual-unit"><div lang="en"><p>There is a commonly accepted technique of writing algorithms without the need of such pictures as we have used, viz. ALGOL 60 ("ALGOL" being short for Algorithmic Language). For a detailed discussion of ALGOL 60 I must refer the reader to the existing literature. We shall use it in future, whenever convenient for our purposes.</p></div><div lang="zh-CN"><p>有一种公认的算法书写方法，无须借助我们刚才使用的这类图示，那就是 ALGOL 60（ALGOL 是 Algorithmic Language 的缩写）。关于 ALGOL 60 的详细论述，我得请读者参阅已有文献。今后只要适合我们的目的，我们就会用它。</p></div></div>

<div class="bilingual-unit"><div lang="en"><p>For the sake of illustration we shall describe the algorithm of Fig.7 (but for <var style="font-style:normal">n</var> instead of "4") by a sequence of ALGOL statements:</p></div><div lang="zh-CN"><p>为了说明起见，我们用一串 ALGOL 语句来描述图 7 的算法（把“4”换成 n）。</p></div></div>

<pre data-language="ALGOL 60"><code>      i:= 1; j:= 1;
back: <u>if</u> j ≠ n <u>then</u>
        <u>begin</u> j:= j + 1;
              <u>if</u> a[i] &lt; a[j] <u>then</u> i:= j;
              <u>goto</u> back
        <u>end</u>.</code></pre>

<div class="bilingual-unit"><div lang="en"><p>The first two statements: "<code>i:= 1; j:= 1</code>" are —I hope— self-explanatory. Then comes "<code>back:</code>", a so-called label, used to identify this place in the program. Then comes "<code><u>if</u> j ≠ n <u>then</u></code>", a so-called conditional clause. If the condition expressed by it is satisfied, the following statement will be performed, otherwise it will be skipped. (Another example of it can be found two lines lower.) When the extent of the program which may have to be skipped presents itself primarily as a sequence of more than one statement, then one puts the so-called statement brackets "<code><u>begin</u></code>" and "<code><u>end</u></code>" around this sequence, thereby making it into a single statement as far as its surroundings are concerned. (This is entirely analogous to the effect of parentheses in algebraic formulae, such as "<var style="font-style:normal">a</var> * (<var style="font-style:normal">b</var> + <var style="font-style:normal">c</var>)" where the parenthesis pair indicates that the whole expression contained within it is to be taken as factor.) The last statement "<code><u>goto</u> back</code>" means that the process should be continued at the point thus labeled; it does exactly the same thing for us as the upward leading line of Fig.7.</p></div><div lang="zh-CN"><p>头两条语句“i:= 1; j:= 1”，我希望已经不言自明。接下来是“<code>back:</code>”，即所谓的标号，用来标识程序中的这个位置。再下来是“<code>if j ≠ n then</code>”，即所谓的条件子句。如果它所表示的条件成立，就执行紧随其后的语句，否则就跳过这条语句。（向下两行还可以找到一个例子。）如果可能需要跳过的那段程序本来是由多条语句组成的序列，就用所谓的语句括号“<code>begin</code>”和“<code>end</code>”把这个序列括起来，这样从外面看它就是一条语句了。（这同代数公式中的括号完全类似，例如在“<code>a * (b + c)</code>”中，那一对括号表明里面的整个表达式要作为一个因子。）最后一条语句“<code>goto back</code>”表示进程应当从这个标号所标识的位置继续下去。它起的作用与图 7 中那条朝上的连线完全相同。</p></div></div>

<span id="ewd123-62"></span>

## 2. Loosely Connected Processes.｜2. 松散连接的进程

<div class="bilingual-unit"><div lang="en"><p>The subject matter of this monograph is the cooperation between loosely connected sequential processes and this section will be devoted to a thorough discussion of a simple, but representative problem, in order to give the reader some feeling for the problems in this area.</p></div><div lang="zh-CN"><p>本书的主题是松散连接的顺序进程之间的协作。这一节将透彻地讨论一个简单而有代表性的问题，让读者对这个领域的问题有些切身的体会。</p></div></div>

<div class="bilingual-unit"><div lang="en"><p>In the previous section we have described the nature of a single sequential process, performing its sequence of actions autonomously, i.e. independent of its surroundings as soon as it has been started.</p></div><div lang="zh-CN"><p>上一节描述了单个顺序进程的性质。它自主地执行一连串动作，也就是说，一经启动便独立于周围环境。</p></div></div>

<div class="bilingual-unit"><div lang="en"><p>When two or more of such processes have to cooperate with each other, they must be connected, i.e. they must be able to communicate with each other in order to exchange information. As we shall see below, the properties of these means of intercommunication play a vital role.</p></div><div lang="zh-CN"><p>两个或更多这样的进程若要彼此协作，就得有所连接，也就是说，它们必须能彼此通信，以交换信息。下面我们将看到，这些通信手段的性质至关重要。</p></div></div>

<div class="bilingual-unit"><div lang="en"><p>Furthermore, we have stipulated that the processes should be connected loosely; by this we mean that apart from the (rare) moments of explicit intercommunication, the individual processes themselves are to be regarded as completely independent of each other. In particular we disallow any assumption about the relative speeds of the different processes. (Such an assumption —say"processes geared to the same clock"— could be regarded as implicit intercommunication.) This independence of speed ratios is in strict accordance with our appreciation of the single sequential process: its only essential feature is, that its elementary steps are performed in sequence. If we prefer to observe the performance with a chronometer in our hand, we may do so, but the process itself remains remarkably unaffected by this observation.</p></div><div lang="zh-CN"><p>我们还规定，进程之间的连接应当是松散的。我们的意思是，除了明确进行相互通信的那些（难得的）时刻，各进程本身都应当看作彼此完全独立。尤其是，我们不允许对各个进程的相对速度作任何假设。（这样的假设，譬如“各进程受同一个时钟驱动”，可以看作一种隐含的通信。）这种对速度比的独立性，完全符合我们对单个顺序进程的理解。它唯一必不可少的特征是各个基本步骤依次执行。要是我们喜欢手里拿块秒表观察执行情况，尽管可以这么做，但进程本身丝毫不会因此而受到影响。</p></div></div>

<div class="bilingual-unit"><div lang="en"><p>I warn the reader that my consistent refusal to make any assumptions about the speed ratios will at first sight appear as a mean trick to make things more difficult than they already are. I feel, however, fully justified in my refusal. Firstly, we may have to cope with situations in which, indeed, very little is known about the speeds. For instance, part of the system may be a manually operated input station, another part of the system might be such, that it can be stopped externally for any period of time, thus reducing its speed temporarily to zero. Secondly —and this is much more important— when we think that we can rely upon certain speed ratios, we shall discover that we have been "pound foolish and penny wise". True that certain mechanisms can be made simpler under the assumption of speed ratio restrictions. The verification, however, that such an assumption is always justified, is in general extremely tricky and the task to make, in a reliable manner, a well behaved structure out of many interlinked components is seriously aggravated when such "analogue interferences" have to be taken into account as well. (For one thing: it will make the proper working a rather unstable equilibrium, sensitive to any change in the different speeds, as may easily arise by replacement of a component by another —say, replacement of a line printer by a faster model— or reprogramming of a certain portion.)</p></div><div lang="zh-CN"><p>我要提醒读者，我一贯拒绝对速度比作任何假设，乍看起来似乎是在故意刁难，让原已困难的事情更困难。可是我觉得这样做完全有理由。第一，我们可能确实得应付对速度知之甚少的情形。譬如系统的一部分可能是人工操作的输入站，另一部分则可能由外界使它停顿任意长的时间，因而其速度会暂时降到零。第二，也是重要得多的一点，当我们以为某些速度比可以靠得住时，就会发现自己“因小失大”了。的确，假定速度比受到某些限制，就能简化某些机制。然而，要验证这样的假设始终有根据，一般说来是件极为棘手的事。用许多互相连接的部件可靠地构造出一个行为良好的结构，若还得顾及这种“模拟量的干扰”，任务就艰巨得多了。（单举一点：这样一来，正常工作就成了一种颇不稳定的平衡，对各种速度的任何变化都很敏感。而把一个部件换成另一个，譬如把行式打印机换成更快的型号，或者重写某一部分程序，都很容易引起这类变化。）</p></div></div>

<span id="ewd123-68"></span>

### 2.1. A Simple Example.｜2.1. 一个简单的例子

<div class="bilingual-unit"><div lang="en"><p>After these introductory remarks I shall discuss the first problem.</p></div><div lang="zh-CN"><p>作了以上这些开场白之后，我来讨论第一个问题。</p></div></div>

<div class="bilingual-unit"><div lang="en"><p>We consider two sequential processes, "process 1" and "process 2", which for our purposes can be regarded as cyclic. In each cycle a so-called "critical section" occurs, critical in the sense that the processes have to be constructed in such a way, that at any moment at most one of the two is engaged in its critical section. In order to effectuate this mutual exclusion the two processes have access to a number of common variables. We postulate, that inspecting the present value of such a common variable and assigning a new value to such a common variable are to be regarded as indivisible, non-interfering actions. I.e. when the two processes assign a new value to the same common variable "simultaneously", then the assignments are to be regarded as done the one after the other, the final value of the variable will be one of the two values assigned, but never a "mixture" of the two. Similarly, when one process inspects the value of a common variable "simultaneously" with the assignment to it by the other one, then the first process will find either the old or the new value, but never a mixture.</p></div><div lang="zh-CN"><p>我们考虑两个顺序进程“进程 1”和“进程 2”，就这里的目的而言，可以把它们看作循环进程。每个循环中都有一段所谓的“临界区”。说它是临界的，意思是构造这两个进程时，必须做到在任何时刻至多有一个进程在执行自己的临界区。为了实现这种互斥，两个进程可以访问若干共享变量。我们规定，查看这样一个共享变量的当前值，以及给这样一个共享变量赋新值，都应当看作不可分割、互不干扰的动作。也就是说，若两个进程“同时”给同一个共享变量赋新值，就得把两次赋值看作先后进行。变量的最终值将是所赋两个值中的一个，决不会是两者的“混合物”。同样，若一个进程查看共享变量的值时，另一个进程“同时”给它赋值，那么前一个进程看到的要么是旧值，要么是新值，决不会是两者的混合物。</p></div></div>

<div class="bilingual-unit"><div lang="en"><p>For our purposes ALGOL 60 as it stands is not suited, as ALGOL 60 has been designed to describe one single sequential process. We therefore propose the following extension to enable us to describe parallellism of execution. When a sequence of statements —separated by semicolons as usual in ALGOL 60— is surrounded by the special statement bracket pair "<code><u>parbegin</u></code>" and "<code><u>parend</u></code>", this is to be interpreted as parallel execution of the constituent statements. The whole construction —let us call it "a parallel compound"— can be regarded as a statement. Initiation of a parallel compound implies simultaneous initiation of all its constituent statements, its execution is completed after the completion of the execution of all its constituent statements. E.g.:</p></div><div lang="zh-CN"><p>现有的 ALGOL 60 不适合我们的目的，因为设计 ALGOL 60 是为了描述单个顺序进程。因此，我们提出以下扩充，使我们能够描述执行上的并行性。若用一对特殊的语句括号“<code>parbegin</code>”和“<code>parend</code>”把一串语句括起来（按 ALGOL 60 的惯例，各语句之间用分号分隔），就应当把它解释为其中各条语句并行执行。整个构造，姑且称为一个“并行复合语句”，本身可以看作一条语句。启动一个并行复合语句，意味着同时启动它所包含的全部语句。等其中所有语句执行完毕，这个复合语句才算执行完毕。例如</p></div></div>

<pre data-language="ALGOL 60"><code><u>begin</u> S1; <u>parbegin</u> S2; S3; S4 <u>parend</u>; S5 <u>end</u></code></pre>

<div class="bilingual-unit"><div lang="en"><p>(in which <code>S1</code>, <code>S2</code>, <code>S3</code>. <code>S4</code> and <code>S5</code> are used to indicate statements) means that after the completion of <code>S1</code>, the statements <code>S2</code>. <code>S3</code> and <code>S4</code> will be executed in parallel, and only when they are all finished, then the execution of statement <code>S5</code> will be initiated.</p></div><div lang="zh-CN"><p>（其中 S1、S2、S3、S4 和 S5 代表语句）表示，在 S1 执行完毕后，并行执行 S2、S3 和 S4，只有等它们全都完成了，才开始执行语句 S5。</p></div></div>

<div class="bilingual-unit"><div lang="en"><p>With the above conventions we can describe our first solution:</p></div><div lang="zh-CN"><p>有了上面的约定，就能写出我们的第一个解法了。</p></div></div>

<pre data-language="ALGOL 60"><code><u>begin</u> <u>integer</u> turn; turn:= 1;
      <u>parbegin</u>
      process 1: <u>begin</u> L1: <u>if</u> turn = 2 <u>then</u> <u>goto</u> L1;
                           critical section 1;
                           turn:= 2;
                           remainder of cycle 1; <u>goto</u> L1
                 <u>end</u>;
      process 2: <u>begin</u> L2: <u>if</u> turn = 1 <u>then</u> <u>goto</u> L2;
                           critical section 2;
                           turn:= 1;
                           remainder of cycle 2; <u>goto</u> L2
                  <u>end</u>
      <u>parend</u>
<u>end</u>.</code></pre>

<div class="bilingual-unit"><div lang="en"><p>(Note for the inexperienced ALGOL 60 reader. After "<u><code>begin</code></u>" in the first line we find the so-called declaration "<code><u>integer</u></code> <code>turn</code>", thereby sticking to the rule of ALGOL 60 that program text is not allowed to refer to variables without having introduced them with the aid of a declaration. As this declaration occurs after the "<code><u>begin</u></code>" of the outermost statement bracket pair it means that for the whole duration of the program a variable has been introduced that will only take on integer values and to which the program text can refer by means of the name "<code>turn</code>".)</p></div><div lang="zh-CN"><p>（给不熟悉 ALGOL 60 的读者的说明。第一行的“<code>begin</code>”之后是所谓的声明“<code>integer turn</code>”。这遵守了 ALGOL 60 的一条规则，即程序文本不得引用未经声明引入的变量。由于这条声明出现在最外层一对语句括号的“<code>begin</code>”之后，它的意思是，为程序运行的整个期间引入了一个只能取整数值的变量，程序文本可以用名字“<code>turn</code>”来引用它。）</p></div></div>

<div class="bilingual-unit"><div lang="en"><p>The two processes communicate with each other via the common integer "<code>turn</code>", the value of which indicates which of the two processes is the first to perform (or rather: to finish) its critical section. From the program it is clear that after the first assignment, the only possible values of the variable "<code>turn</code>" are 1 and 2. The condition for process 2 to enter its critical section is that it finds at some moment "<code>turn ≠ 1</code>", i.e. "<code>turn = 2</code>". But the only way in which the variable "<code>turn</code>" can get this value is by the assignment "<code>turn:= 2</code>" in process 1. As process 1 performs this assignment only at the completion of its critical section, process 2 can only initiate its critical section after the completion of critical section 1. And critical section 1 could indeed be initiated, because the initial condition "<code>turn = 1</code>" implied "<code>turn ≠ 2</code>", so that the potential wait cycle, labeled <code>L1</code>, was initially inactive. After the assignment "<code>turn:= 2</code>" the roles of the two processes are interchanged. (N.B. It is assumed that the only references to the variable "<code>turn</code>" are the ones explicitly shown in the program.)</p></div><div lang="zh-CN"><p>两个进程通过共享整数变量“<code>turn</code>”相互通信。它的值指明两个进程中哪一个会先执行（更确切些说，先完成）自己的临界区。从程序可以清楚看出，第一次赋值以后，“<code>turn</code>”唯一可能取的值就是 1 和 2。进程 2 进入临界区的条件是，它在某一时刻发现“<code>turn ≠ 1</code>”，即“<code>turn = 2</code>”。但变量“<code>turn</code>”取得这个值的唯一途径，是进程 1 中的赋值“<code>turn:= 2</code>”。进程 1 只有在临界区结束时才执行这次赋值，因而进程 2 也只有在临界区 1 执行完毕后才能开始自己的临界区。而临界区 1 确实能够开始执行，因为初始条件“<code>turn = 1</code>”意味着“<code>turn ≠ 2</code>”，所以标号为 L1 的潜在等待循环起初并不起作用。赋值“<code>turn:= 2</code>”以后，两个进程就互换角色了。（注意，我们假定程序中对变量“<code>turn</code>”的引用只有明确写出的这些。）</p></div></div>

<div class="bilingual-unit"><div lang="en"><p>Our solution, though correct, is, however, unnecessarily restrictive: after the completion of critical section 1, the value of the variable "<code>turn</code>" becomes "2", and it must be =1 again, before the next entrance into critical section 1. As a result the only admissible succession of critical sections is the strictly alternating one "1,2,1,2,1,2,1,.....", in other words, the two processes are synchronized. In order to stress explicitly that this is not the kind of solution we wanted, we impose the further condition "If one of the processes is stopped well outside its critical section, this is not allowed to lead to potential blocking of the other process.". This makes our previous solution unacceptable and we have to look for another.</p></div><div lang="zh-CN"><p>然而，这个解法虽然正确，却施加了不必要的限制。临界区 1 完成后，变量“<code>turn</code>”的值变为 2，在下次进入临界区 1 之前，它必须重新等于 1。因而临界区只容许按“1、2、1、2、1、2、1、……”这样严格交替的顺序执行。换句话说，两个进程被同步起来了。为了明确强调这并非我们所求的解法，我们再加上一个条件：“若一个进程在远离自己临界区的地方停下来，不能因此使另一个进程有被阻塞的可能。”这样一来，刚才的解法就不能接受了，我们得另找办法。</p></div></div>

<div class="bilingual-unit"><div lang="en"><p>Our second effort works with two integers "<code>c1</code>" and "<code>c2</code>", where c = 0 / 1 respectively will indicate that the corresponding process in inside / outside its critical section respectively. We may try the following construction:</p></div><div lang="zh-CN"><p>第二次尝试用两个整数变量“<code>c1</code>”和“<code>c2</code>”。c = 0 或 1 分别表示相应进程在临界区之内或之外。可以试试下面这个构造。</p></div></div>

<pre data-language="ALGOL 60"><code><u>begin</u> <u>integer</u> c1, c2;
      c1:= 1; c2:= 1;
      <u>parbegin</u>
      process1: <u>begin</u> L1: <u>if</u> c2 = 0 <u>then</u> <u>goto</u> L1;
                          c1:= 0;
                          critical section 1;
                          c1:= 1;
                          remainder of cycle 1; <u>goto</u> L1
                <u>end</u>;
      process2: <u>begin</u> L2: <u>if</u> c1 = 0 <u>then</u> <u>goto</u> L2;
                          c2:= 0;
                          critical section 2;
                          c2:= 1;
                          remainder of cycle 2; <u>goto</u> L2
                <u>end</u>
      <u>parend</u>
<u>end</u> .</code></pre>

<div class="bilingual-unit"><div lang="en"><p>The first assignments set both <code>c</code>'s = 1, in accordance with the fact that the processes are started outside their critical sections. During the entire execution of critical section 1 the relation "<code>c1</code> = 0" holds and the first line of process 2 is effectively a wait "Wait as long as process 1 is in its critical section.". The trial solution gives indeed some protection against simultaneity of critical section execution, but is, alas, too simple, because it is wrong. Let first process 1 find that <code>c2</code> = 1; let process 2 inspect <code>c1</code> immediately afterwards, then it will (still) find <code>c1</code> = 1. Both processes, having found that the other is not in its critical section, will conclude that they can enter their own section safely!</p></div><div lang="zh-CN"><p>最初的赋值把两个 c 都置为 1，符合两个进程都从临界区之外启动这一事实。临界区 1 执行的整个期间，“<code>c1 = 0</code>”始终成立。进程 2 的第一行实际上就是一句等待指令：“只要进程 1 还在临界区内，就等着。”这个试探性的解法确实能在某种程度上防止两个临界区同时执行。可惜它太简单了，因而是错的。先让进程 1 发现 c2 = 1，紧接着让进程 2 查看 c1，它就会发现 c1（仍然）等于 1。两个进程都发现对方不在临界区内，于是各自得出结论，以为自己可以安全地进去了！</p></div></div>

<div class="bilingual-unit"><div lang="en"><p>We have been too optimistic, we must play a safer game. Let us invert, at the beginning of the parallel processes, the inspection of the "<code>c</code>" of the other and the setting of the own "<code>c</code>". We then get the construction:</p></div><div lang="zh-CN"><p>我们太乐观了，得采取更稳妥的做法。试把两个并行进程开头查看对方的“c”和设置自己的“c”这两个动作的次序倒过来。这样就得到下面这个构造。</p></div></div>

<pre data-language="ALGOL 60"><code><u>begin</u> <u>integer</u> c1, c2;
      c1:= 1; c2:= 1;
      <u>parbegin</u>
      process 1: <u>begin</u> A1: c1:= 0;
                       L1: <u>if</u> c2 = 0 <u>then</u> <u>goto</u> L1;
                           critical section 1;
                           c1:= 1;
                           remainder of cycle 1; <u>goto</u> A1
                 <u>end</u>;
      process 2: <u>begin</u> A2: c2:= 0;
                       L2: <u>if</u> c1 = 0 <u>then</u> <u>goto</u> L2;
                           critical section 2;
                           c2:= 1;
                           remainder of cycle 2; <u>goto</u> A2
                  <u>end</u>
      <u>parend</u>
<u>end</u>.</code></pre>

<div class="bilingual-unit"><div lang="en"><p>It is worth while to verify that this solution is at least completely safe. Let us focus our attention on the moment that process 1 finds <code>c2</code> = 1 and therefore decides to enter its critical section. At this moment we can conclude<br>     1) that the relation "<code>c1</code> = 0" already holds and will continue to hold until process 1 has completed the execution of its critical section,<br>     2) that, as "<code>c2</code> = 1" holds, process 2 is well outside its critical section, which it cannot enter as long as "<code>c1</code> = 0" holds, i.e. as long as process 1 is still engaged in its critical section.<br>Thus the mutual exclusion is indeed guaranteed.</p></div><div lang="zh-CN"><p>不妨验证一下，这个解法至少在安全性上是万无一失的。让我们把注意力集中在进程 1 发现 c2 = 1，因而决定进入临界区的那一刻。这时我们可以断定：<br>1）“<code>c1 = 0</code>”已经成立，并将一直成立到进程 1 执行完自己的临界区。<br>2）既然“<code>c2 = 1</code>”成立，进程 2 还远在自己的临界区之外。只要“<code>c1 = 0</code>”还成立，即只要进程 1 还在临界区内，进程 2 就进不去。<br>这样一来，互斥确实得到了保证。</p></div></div>

<div class="bilingual-unit"><div lang="en"><p>But this solution, alas, must also be rejected: in its safety measures it has been too drastic, for it contains the danger of definite mutual blocking. When after the assignment "<code>c1:= 0</code>" but yet before the inspection of <code>c2</code> (both by process 1) process 2 performs the assignment "<code>c2:= 0</code>" then both processes have arrived at label <code>L1</code> or <code>L2</code> respectively and both relations "<code>c1</code> = 0" and "<code>c2</code> = 0" hold, with the result that both processes will wait upon each other until eternity. Therefore also this solution must be rejected.</p></div><div lang="zh-CN"><p>然而，很遗憾，这个解法也必须舍弃。它在安全措施上走得太远了，有使双方永久相互阻塞的危险。如果在进程 1 执行了赋值“<code>c1:= 0</code>”之后、查看 c2 之前，进程 2 执行了赋值“<code>c2:= 0</code>”，那么两个进程就分别到达了标号 L1 和 L2，而“<code>c1 = 0</code>”和“<code>c2 = 0</code>”又都成立。结果是两个进程将永远互相等下去。因此这个解法也必须舍弃。</p></div></div>

<div class="bilingual-unit"><div lang="en"><p>It was OK to set one's own "<code>c</code>" before inspecting the "<code>c</code>" of the other, but it was wrong to stick to one's own <code>c</code>-setting and just to wait. This is (somewhat) remedied in the following construction:</p></div><div lang="zh-CN"><p>先设置自己的“c”再查看对方的“c”，这一步是对的。错在坚持自己给 c 设置的值，光在那里等。下面的构造对这一点作了（某种程度的）补救。</p></div></div>

<pre data-language="ALGOL 60"><code><u>begin</u> <u>integer</u> c1, c2;
      c1:= 1; c2:= 1;
      <u>parbegin</u>
      process 1: <u>begin</u> L1: c1:= 0;
                           <u>if</u> c2 = 0 <u>then</u>
                               <u>begin</u> c1:= 1; <u>goto</u> L1 <u>end</u>;
                           critical section 1;
                           c1:= 1;
                           remainder of cycle 1; <u>goto</u> L1
                 <u>end</u>;
      process 2: <u>begin</u> L2: c2:= 0;
                           <u>if</u> c1 = 0 <u>then</u>
                               <u>begin</u> c2:= 1; <u>goto</u> L2 <u>end</u>;
                           critical section 2;
                           c2:= 1;
                           remainder of cycle 2; <u>goto</u> L2
                 <u>end</u>
      <u>parend</u>
<u>end</u>.</code></pre>

<div class="bilingual-unit"><div lang="en"><p>This construction is as safe as the previous one and, when the assignments "<code>c1:= 0</code>" and "<code>c2:= 0</code>" are performed "simultaneously" it will not necessarily lead to mutual blocking ad infinitum, because both processes will reset their own "<code>c</code>" back to 1 before restarting the entry rites, thereby enabling the other process to catch the opportunity. But our principles force us to reject also this solution, for the refusal to make any assumptions about the speed ratio implies that we have to cater for all speeds, and the last solution admits the speeds to be so carefully adjusted that the processes inspect the other's "<code>c</code>" only in those periods of time that its value is = 0. To make clear that we reject such solutions that only work with some luck, we state our next requirement: "If the two processes are about to enter their critical sections, it must be impossible to devise for them such finite speeds, that the decision which one of the two is the first to enter its critical section is postponed until eternity.".</p></div><div lang="zh-CN"><p>这个构造与上一个同样安全，而且在“<code>c1:= 0</code>”和“<code>c2:= 0</code>”两次赋值“同时”执行时，也未必就使两个进程永远相互阻塞。因为在重新举行进入临界区的仪式之前，两个进程都会先把各自的“c”重新置为 1，给对方留下一个可乘之机。不过，我们的原则迫使我们也放弃这个解法。拒绝对速度比作任何假设，意味着我们必须照顾到所有速度。而在刚才这个解法中，速度完全可能被调得如此巧妙，使得双方每次查看对方的“c”时，它的值恰好都等于 0。为了表明我们拒绝这种要靠几分运气才能奏效的解法，再提出一条要求：“如果两个进程都将进入各自的临界区，就不应当有可能为它们安排这样一对有限的速度，使谁先进入临界区的决定可以被无限期地推迟。”</p></div></div>

<div class="bilingual-unit"><div lang="en"><p>In passing we note, that the solution just rejected is quite acceptable everyday life. E.g., when two people are talking over the telephone and they are suddenly disconnected, as a rule both try to reestablish the connection. They both dial and if they get the signal "Number Engaged", they put down the receiver and, if not already called, they try "some" seconds later. Of course, this may coincide with the next effort of the other party, but as a rule the connection is reestablished succesfully after very few trials. In our mechanical circumstances, however, we cannot accept this pattern of behaviour: our parties might very well be identical!</p></div><div lang="zh-CN"><p>顺便说，刚刚舍弃的解法在日常生活中倒是完全可以接受的。譬如两人正在通电话，线路突然中断，通常双方都会设法重新接通。两人都拨号码，若听到“对方占线”的信号，便放下听筒。过上“几”秒钟，要是还没接到对方的电话，就再试一次。当然，这次重试仍可能与对方的下一次尝试撞在一起，不过通常只消试很少几次，电话就重新接通了。然而，在我们讨论的机器环境中，这种行为方式不能接受，因为我们的双方很可能一模一样！</p></div></div>

<div class="bilingual-unit"><div lang="en"><p>Quite a collection of trial solutions have been shown to be incorrect and at some moment people that had played with the problem started to doubt whether it could be solved at all. To the Dutch mathematician Th.J.Dekker the credit is due for the first correct solution. It is, in fact, a mixture of our previous efforts: it uses the "safe sluice" of our last constructions, together with the integer "<code>turn</code>" of the first one, but only to resolve the indeterminateness when neither of the two immediately succeeds. The initial value of "<code>turn</code>" could have been 2 as well.</p></div><div lang="zh-CN"><p>已经有相当多的试探性解法被证明是错误的。一度，摆弄过这个问题的人甚至开始怀疑它究竟有没有解。第一个正确解法应归功于荷兰数学家 Th. J. Dekker。实际上，它把我们前面的几次尝试结合在了一起。它既用了最后几个构造中的“安全闸门”，也用了第一个构造中的整数变量“<code>turn</code>”，但后者只在双方都未能立刻成功进入时，才用来消除不确定性。“<code>turn</code>”的初值同样可以取 2。</p></div></div>

<pre data-language="ALGOL 60"><code><u>begin</u> <u>integer</u> c1, c2, turn;
      c1:= 1; c2:= 1; turn:= 1;
      <u>parbegin</u>
      process 1: <u>begin</u> A1: c1:= 0;
                       L1: <u>if</u> c2 = 0 <u>then</u>
                               <u>begin</u> <u>if</u> turn = 1 <u>then</u> <u>goto</u> L1;
                                     c1:= 1;
                                 B1: <u>if</u> turn = 2 <u>then</u> <u>goto</u> B1;
                                     <u>goto</u> A1
                               <u>end</u>;
                           critical section 1;
                           turn:= 2; c1:= 1;
                           remainder of cycle 1; <u>goto</u> A1
                 <u>end</u>;
      process 2: <u>begin</u> A2: c2:= 0;
                       L2: <u>if</u> c1 = 0 <u>then</u>
                              <u>begin</u> <u>if</u> turn = 2 <u>then</u> <u>goto</u> L2;
                                    c2:= 1;
                                B2: <u>if</u> turn = 1 <u>then</u> <u>goto</u> B2;
                                    <u>goto</u> A2
                              <u>end</u>;
                           critical section 2;
                           turn:= 1; c2:= 1;
                           remainder of cycle 2; <u>goto</u> A2
                 <u>end</u>
      <u>parend</u>
<u>end</u> .</code></pre>

<div class="bilingual-unit"><div lang="en"><p>We shall now prove the correctness of this solution. Our first observation is that each process only operates on its own "<code>c</code>". As a result process 1 inspects "<code>c2</code>" only while "<code>c1</code> = 0", it will only enter its critical section provided it finds "<code>c2</code> = 1"; for process 2 the analogous observation can be made.</p></div><div lang="zh-CN"><p>现在来证明这个解法的正确性。首先注意，每个进程只对自己的“c”动手。因此，进程 1 只有在“<code>c1 = 0</code>”时才查看“<code>c2</code>”，也只有在发现“<code>c2 = 1</code>”时才会进入临界区。对进程 2 也可以作出相应的观察。</p></div></div>

<div class="bilingual-unit"><div lang="en"><p>In short, we recognize the safe sluice of our last constructions and the solution is safe in the sense that the two processes can never be in their critical sections simultaneously. The second part of the proof has to show that in case of doubt the decision which of the two will be the first to enter cannot be postponed until eternity. Now we should pay some attention to the integer "<code>turn</code>": we note that assignment to this variable only occurs at the end —or, if you wish: as part— of critical sections and therefore we can regard the variable "<code>turn</code>" as a constant during this decision process. Suppose that "<code>turn</code> = 1". Then process 1 can only cycle via <code>L1</code>, that is with "<code>c1</code> = 0" and only as long as it finds "<code>c2</code> = 0". But if "<code>turn</code> = 1" then process 2 can only cycle via <code>B2</code>, but this state implies "<code>c2</code> = 1", so that process 1 cannot and is bound to enter its critical section. For "<code>turn</code> = 2" the mirrored reasoning applies. As third and final part of the proof we observe that stopping, say, process 1 in "<code>remainder of cycle 1</code>" will not restrict process 2: the relation "<code>c1</code> = 1" will then hold and process 2 can enter its critical section gaily, quite independent of the current value of "<code>turn</code>". And this completes the proof of the correctness of Dekker's solution. Those readers that fail to appreciate its ingenuity are kindly asked to realize, that for them I have prepared the ground by means of a carefully selected set of rejected constructions.</p></div><div lang="zh-CN"><p>简言之，这里可以认出前几个构造中的安全闸门。就两个进程绝不可能同时处在各自临界区内而言，这个解法是安全的。证明的第二部分须说明，在归属未定的情况下，决定谁先进入这件事不可能无限期推迟。此时应当留意整数变量“<code>turn</code>”。对它的赋值只发生在临界区结束时（或者也可以说，本身就是临界区的一部分），因此在作决定的过程中，可以把“<code>turn</code>”看作常量。假设“<code>turn = 1</code>”。那么进程 1 只可能经由 L1 循环，即“<code>c1 = 0</code>”，而且只有在发现“<code>c2 = 0</code>”期间才会这样循环。可是当“<code>turn = 1</code>”时，进程 2 只可能经由 B2 循环，这种状态又意味着“<code>c2 = 1</code>”，于是进程 1 就无法继续循环，必定进入临界区。对于“<code>turn = 2</code>”，作对称的推理即可。证明的第三部分也是最后一部分。注意，假如在“循环 1 的其余部分”让进程 1 停下来，并不会限制进程 2。这时“<code>c1 = 1</code>”成立，不管“<code>turn</code>”当前的值是多少，进程 2 都可以轻轻松松地进入临界区。至此，Dekker 解法的正确性就证明完了。凡是未能体会其中巧妙之处的读者，还请记住，我已经用一批精心挑选出来又被逐一舍弃的构造，替诸位铺好了路。</p></div></div>

<span id="ewd123-94"></span>

### 2.2. The Generalized Mutual Exclusion Problem.｜2.2. 推广的互斥问题

<div class="bilingual-unit"><div lang="en"><p>The problem of section 2.1 has a natural generalization: given <var style="font-style:normal">N</var> cyclic processes, each with a critical section, can we construct them in such a way, that at any moment at most one of them is engaged in its critical section? We assume the same means of intercommunication available, i.e. a set of commonly accessible variables. Furthermore our solution has to satisfy the same requirements, that stopping one process well outside its critical section may in no way restrict the freedom of the others, and that if more than one process is about to enter its critical section, it must be impossible to devise for them such finite speeds, that the decision which one of them is the first one to enter its critical section, can be postponed until eternity.</p></div><div lang="zh-CN"><p>第 2.1 节的问题有一个自然的推广。给定 N 个循环进程，每个都有一个临界区，能否把它们构造得在任何时刻至多只有一个进程在执行自己的临界区？假定可用的通信手段相同，即一组可共同访问的变量。此外，解法必须满足同样的要求：让一个进程停在远离其临界区的地方，丝毫不能限制其余进程的自由。如果有不止一个进程将要进入临界区，就不应当有可能给它们安排这样的有限速度，使决定谁先进入临界区这件事可以无限期地推迟。</p></div></div>

<div class="bilingual-unit"><div lang="en"><p>In order to be able to describe the solution in ALGOL 60, we need the concept of the array. In section 2.1 we had to introduce a "<code>c</code>" for each of the two processes and we did so by declaring</p></div><div lang="zh-CN"><p>为了能用 ALGOL 60 描述解法，我们需要用到数组的概念。在第 2.1 节中，我们必须为两个进程各引入一个“c”，当时是用下面的声明来做的。</p></div></div>

<pre data-language="ALGOL 60"><code><u>integer</u> c1, c2 .</code></pre>

<div class="bilingual-unit"><div lang="en"><p>Instead of enumerating the quantities, we can declare —under the assumption that "<code>N</code>" has a well defined positive value—</p></div><div lang="zh-CN"><p>我们可以不逐一列举这些量，在假定“N”有一个确定的正值的条件下，作如下声明。</p></div></div>

<pre data-language="ALGOL 60"><code><u>integer</u> <u>array</u> c[1 : N]</code></pre>

<div class="bilingual-unit"><div lang="en"><p>which means, that at one stroke we have introduced <var style="font-style:normal">N</var> integers, accessible under the names</p></div><div lang="zh-CN"><p>这意味着，一下子引入了 N 个整数，可以用下述形式的名字访问它们。</p></div></div>

<pre data-language="ALGOL 60"><code>c[subscript],</code></pre>

<div class="bilingual-unit"><div lang="en"><p>where "<code>subscript</code>" might take the values 1, 2, ....... <var style="font-style:normal">N</var>.</p></div><div lang="zh-CN"><p>其中“<code>subscript</code>”可以取 1、2、……、N。</p></div></div>

<div class="bilingual-unit"><div lang="en"><p>The next new ALGOL 60 feature we shall use is the so-called "for clause", which we shall use in the following form:</p></div><div lang="zh-CN"><p>接下来要用到的 ALGOL 60 的另一个新特性是所谓的“for 子句”。我们将用到它的下列形式。</p></div></div>

<pre data-language="ALGOL 60"><code><u>for</u> j:= 1 <u>step</u> 1 <u>until</u> N <u>do</u> statement S ,</code></pre>

<div class="bilingual-unit"><div lang="en"><p>and which enables us to express repetition of "<code><var style="font-style:normal">statement S</var></code>" quite conveniently. In principle, the <code>for</code> clause implies that "<code><var style="font-style:normal">statement S</var></code>" will be executed <var style="font-style:normal">N</var> times, with "<code>j</code>" in succession = 1, = 2, ......, = <var style="font-style:normal">N</var>. (We have added "in principle", for via a goto statement as constituent part of <var style="font-style:normal"><code>statement S</code></var> and leading out of it, the repetition can be ended earlier.)</p></div><div lang="zh-CN"><p>这样就能很方便地表示“语句 S”的重复执行。原则上，for 子句意味着“语句 S”会执行 N 次，“j”依次取值 1、2、……、N。（之所以加上“原则上”三个字，是因为语句 S 中若包含一条跳到它外面的 goto 语句，就可以提早结束重复执行。）</p></div></div>

<div class="bilingual-unit"><div lang="en"><p>Finally we need the logical operator that in this monograph is denoted by "and". We have met the conditional clause in the form:</p></div><div lang="zh-CN"><p>最后，还需要本书中用“<code>and</code>”表示的逻辑运算符。我们见过如下形式的条件子句。</p></div></div>

<div class="bilingual-unit"><div lang="en"><p><code><u>if</u> <var style="font-style:normal">condition</var> <u>then</u> <var style="font-style:normal">statement</var> .</code></p></div><div lang="zh-CN"><p>如果条件成立，就执行语句。</p></div></div>

<div class="bilingual-unit"><div lang="en"><p>We shall now meet:</p></div><div lang="zh-CN"><p>现在我们将见到</p></div></div>

<div class="bilingual-unit"><div lang="en"><p><code><u>if</u> <var style="font-style:normal">condition</var> 1 <u>and</u> <var style="font-style:normal">condition</var> 2 <u>then</u> <var style="font-style:normal">statement S</var> .</code></p></div><div lang="zh-CN"><p>如果条件 1 和条件 2 都成立，就执行语句 S。</p></div></div>

<div class="bilingual-unit"><div lang="en"><p>meaning that <var style="font-style:normal"><code>statement S</code></var> will only be executed if "<var style="font-style:normal"><code>condition</code></var> 1" and "<code><var style="font-style:normal">condition</var></code> 2" are both satisfied. (Once more we should like to stress that this monograph is not an ALGOL 60 programming manual: the above —loose!— explanations of ALGOL 60 have only been introduced to make this monograph as self-contained as possible.)</p></div><div lang="zh-CN"><p>这就是说，只有在“条件 1”和“条件 2”同时满足时，才执行语句 S。（我们还要再强调一遍，这本专著不是 ALGOL 60 编程手册。上面对 ALGOL 60 所作的说明是很不严格的！加上这些说明，只为使这本书尽可能自成一体。）</p></div></div>

<div class="bilingual-unit"><div lang="en"><p>With the notational aids just sketched we can describe our solution for fixed <var style="font-style:normal">N</var> as follows.</p></div><div lang="zh-CN"><p>有了刚才介绍的记号工具，对于固定的 N，就可以把解法描述如下。</p></div></div>

<div class="bilingual-unit"><div lang="en"><p>The overall structure is:</p></div><div lang="zh-CN"><p>总体结构是</p></div></div>

<pre data-language="ALGOL 60"><code><u>begin</u> <u>integer</u> <u>array</u> b, c[0 : N];
       <u>integer</u> turn;
      <u>for</u> turn:= 0 <u>step</u> 1 <u>until</u> N <u>do</u>
            <u>begin</u> b[turn]:= 1; c[turn]:= 1 <u>end</u>;
      turn:= 0;
      <u>parbegin</u>
      process 1: <u>begin</u>.....................<u>end</u>;
      process 2: <u>begin</u>.....................<u>end</u>;
         .
         .
         .
         .
         .
         .
         .
      process N: <u>begin</u>.....................<u>end</u>
      <u>parend</u>
<u>end</u> .</code></pre>

<div class="bilingual-unit"><div lang="en"><p>The first declaration introduces two arrays with <var style="font-style:normal">N</var> + 1 elements each, the next declaration introduces a single integer "<code>turn</code>". In the following <u><code>for</code></u> clause this variable "<code>turn</code>" is used to take on the successive values 1, 2, 3,......, <var style="font-style:normal">N</var>, so that the two arrays are initialized with all elements = 1. Then "<code>turn</code>" is set = 0 (i.e. none of the processes, numbered from 1 onwards, is privileged). After this the <var style="font-style:normal">N</var> processes are started simultaneously.</p></div><div lang="zh-CN"><p>第一条声明引入两个各有 N + 1 个元素的数组，下一条声明引入一个整数变量“<code>turn</code>”。接下来的 for 子句让“<code>turn</code>”依次取值 1、2、3、……、N，从而把两个数组的元素都初始化为 1。然后把“<code>turn</code>”置为 0（即从 1 起编号的进程中，没有一个享有优先权）。此后，N 个进程同时启动。</p></div></div>

<div class="bilingual-unit"><div lang="en"><p>The <var style="font-style:normal">N</var> processes are all similar. The structure of the <var style="font-style:normal">i</var>-th process is as follows (1 ≤ <var style="font-style:normal">i</var> ≤ <var style="font-style:normal">N</var>) :</p></div><div lang="zh-CN"><p>这 N 个进程都很相似。第 i 个进程的结构如下（1 ≤ i ≤ N）。</p></div></div>

<pre data-language="ALGOL 60"><code>process i: <u>begin</u> <u>integer</u> j;
              Ai: b[i]:= 0;
             Li: <u>if</u> turn ≠ i <u>then</u>
                 <u>begin</u> c[i]:= 1;
                       <u>if</u> b[turn] = 1 <u>then</u> turn:= i;
                       <u>goto</u> Li
                 <u>end</u>;
                 c[i]:= 0;
                 <u>for</u> j:= 1 <u>step</u> 1 <u>until</u> N <u>do</u>
                    <u>begin</u> <u>if</u> j ≠ i <u>and</u> c[j] = 0 <u>then</u> <u>goto</u> Li <u>end</u>;
                 critical section i;
                 turn:= 0; c[i]:= 1; b[i]:= 1;
                 remainder of cycle i; <u>goto</u> Ai
           <u>end</u> .</code></pre>

<div class="bilingual-unit"><div lang="en"><p>Remark. The description of the <var style="font-style:normal">N</var> individual processes starts with declaration <code>"<u>integer</u> j</code>". According to the rules of ALGOL 60 this means that each process introduces its own, private integer "<code>j</code>" (a so-called "local quantity").</p></div><div lang="zh-CN"><p>注。对这 N 个进程中的每一个，描述都从声明“<code>integer j</code>”开始。按 ALGOL 60 的规则，这意味着每个进程都引入了专属自己的整数变量“j”（即所谓的“局部量”）。</p></div></div>

<div class="bilingual-unit"><div lang="en"><p>We leave the proof to the reader. It has to show again:<br>1) that at any moment at most one of the processes is engaged in its critical section<br>2) that the decision which of the processes is the first to enter its critical section cannot be postponed until eternity<br>3) that stopping a process in its "remainder of cycle" has no effect upon the others.</p></div><div lang="zh-CN"><p>证明留给读者。仍须证明以下三点：<br>1）任何时刻至多有一个进程在执行自己的临界区。<br>2）决定哪个进程先进入临界区这件事不可能被无限期推迟。<br>3）让一个进程停在它的“循环的其余部分”，对别的进程没有影响。</p></div></div>

<div class="bilingual-unit"><div lang="en"><p>Of these parts, the second one is the most difficult one. (Hint: as soon as one of the processes has performed the assignment "<code>turn:= i</code>", no new processes can decide to assign their number to <code>turn</code> before a critical section has been completed. Mind that two processes can decide "simultaneously" to assign their<var style="font-style:normal"> </var><code>i</code>-value to <code>turn</code>!)</p></div><div lang="zh-CN"><p>这几部分中，第二部分最难。（提示：只要有一个进程执行了赋值“<code>turn:= i</code>”，在某个临界区执行完毕以前，就再也不会有新的进程能决定把自己的编号赋给 turn。请注意，两个进程可能“同时”决定把各自的 i 值赋给 turn！）</p></div></div>

<div class="bilingual-unit"><div lang="en"><p>(Remark, that can be skipped at first reading.) The program just described inspects the value of "<code>b[turn]</code>" where both the array "<code>b</code>" and the integer "<code>turn</code>" are in common store. We have stated that inspecting a single variable is an indivisible action and inspecting "<code>b[turn]</code>" can therefore only mean: inspect the value of "<code>turn</code>", and if this happens to be = 5, well, then inspect "<code>b[5]</code>". Or, in more explicit ALGOL:</p></div><div lang="zh-CN"><p>（初读时可以跳过的一条说明。）刚才描述的程序要查看“b[turn]”的值，其中数组“b”和整数变量“<code>turn</code>”都在共享存储器里。我们规定，查看单个变量是一个不可分割的动作。因此，查看“b[turn]”只能理解为：先查看“<code>turn</code>”的值，如果它碰巧等于 5，那就再查看“b[5]”。用更明确的 ALGOL 写出来就是</p></div></div>

<pre data-language="ALGOL 60"><code>process i: <u>begin</u> <u>integer</u> j, k;
                      .
                      .
                      .
                      .
                  k:= turn; <u>if</u> b[k] = 1 <u>then</u>........ ,</code></pre>

<div class="bilingual-unit"><div lang="en"><p>implying that by the time that "<code>b[k]</code>" is inspected, "<code>turn</code>" may already have a value different from the current one of "<code>k</code>".<br>Without the stated limitations in communicating with the common store, a possible interpretation of "the value of <code>b[turn]</code>" would have been "the value of the element of the array <code>b</code> as indicated by the current value of <code>turn</code>". In so-called uniprogramming —i.e. a single sequential process operating on quantities local to it— the two interpretations are equivalent. In multiprogramming, where other active processes may access and change the same common information, the two interpretations make a great difference: In particular for the reader with extensive experience in uniprogramming this remark has been inserted as an indication of the subtleties of the games we are playing.</p></div><div lang="zh-CN"><p>这意味着，等到查看“b[k]”时，“<code>turn</code>”的值可能已经不同于“k”的当前值了。<br>如果没有前面规定的与共享存储器通信的限制，所谓“b[turn] 的值”，就有可能解释为“数组 b 中由 turn 的当前值指明的那个元素的值”。在所谓的单道程序设计中，即只有一个顺序进程对自己的局部量进行操作时，两种解释是等价的。在多道程序设计中，其他活动进程可能访问并改变同一份共享信息，这两种解释就大不相同了。这里特地加上这段说明，尤其是为了让有丰富单道程序设计经验的读者，体会一下我们所玩游戏的微妙之处。</p></div></div>

<span id="ewd123-123"></span>

### 2.3. A Linguistic Interlude.｜2.3. 关于语言的一段插曲

<div class="bilingual-unit"><div lang="en"><p>(This section may be skipped at first reading.)</p></div><div lang="zh-CN"><p>（初读时可以略去这一节。）</p></div></div>

<div class="bilingual-unit"><div lang="en"><p>In section 2.2. we described the cooperation of <var style="font-style:normal">N</var> processes; in the overall structure we used a vertical sequence of dots between the brackets "<code><u>parbegin</u></code>" and "<code><u>parend</u></code>". This is nothing but a loose formalism, suggesting to the human reader how to compose in our notation a set of <var style="font-style:normal">N</var> cooperating sequential processes, under the condition that the value of <var style="font-style:normal">N</var> has been fixed beforehand. It is a suggestion for the construction of 3, 4 or 5071 cooperating processes, it does not give a formal description of <var style="font-style:normal">N</var> such cooperating processes in which <var style="font-style:normal">N</var> occurs as a parameter, i.e. it is not a description, valid for amy value of <var style="font-style:normal">N</var>.</p></div><div lang="zh-CN"><p>第 2.2 节描述了 N 个进程的协作。在总体结构中，我们在“<code>parbegin</code>”和“<code>parend</code>”这对括号之间竖着写了一串点。这只是一种不严格的写法，向读者提示，在 N 的值预先固定的条件下，怎样用我们的记法把 N 个相互协作的顺序进程凑成一组。这是对构造 3 个、4 个或者 5071 个协作进程的提示。它没有给出以 N 为参数的 N 个这样的协作进程的形式描述，也就是说，这份描述还不能适用于 N 的任意取值。</p></div></div>

<div class="bilingual-unit"><div lang="en"><p>It is the purpose of this section to show that the concept of the so-called "recursive procedure" of ALGOL 60 caters for this. This concept will be sketched briefly.</p></div><div lang="zh-CN"><p>本节要说明，ALGOL 60 中所谓的“递归过程”概念正好能满足这个需要。下面简要介绍一下这个概念。</p></div></div>

<div class="bilingual-unit"><div lang="en"><p>We have seen, how after "<code><u>begin</u></code>" declarations could occur in order to introduce and to name either single varibles (by enumeration of their names) or whole ordered sets of variables (viz. in the array declaration). With the so-called "procedure declaration" we can define and name a certain action; such an action may then be invoked by using its name as a statement, thereby supplying the parameters, to which the action should be applied.</p></div><div lang="zh-CN"><p>我们已经看到，在“<code>begin</code>”之后可以写出声明，以引入并命名单个变量（逐一列举它们的名字），或者一整组有序的变量（即用数组声明）。借助所谓的“过程声明”，我们可以定义某个动作，给它起个名字。以后，把这个名字当作一条语句使用，并同时给出动作所要施加的参数，就能调用这个动作。</p></div></div>

<div class="bilingual-unit"><div lang="en"><p>As an illustration we consider the following ALGOL 60 program:</p></div><div lang="zh-CN"><p>以如下 ALGOL 60 程序为例。</p></div></div>

<pre data-language="ALGOL 60"><code><u>begin</u> <u>integer</u> a, b;
      <u>procedure</u> square(u, v); <u>integer</u> u, v;
           <u>begin</u> u:= v * v <u>end</u>;
   L: square(a, 3); square(b, a); square(a, b)
<u>end</u> .</code></pre>

<div class="bilingual-unit"><div lang="en"><p>In the first line the integer named "<code>a</code>" and "<code>b</code>" are declared. The next line declares the procedure named "<code>square</code>", operating on two parameters, which are specified to be single integers (and not, say, complete arrays). This line is called "the procedure heading". The immediately following statement —the so-called "procedure body"— describes by definition the action named: in the third line —in which the bracket pair "<code><u>begin</u>....<u>end</u></code>" is superfluous— it is told that the action of "<code>square</code>" is to assign to the first parameter the square of the value of the second one. Then, labeled "<code>L</code>", comes the first statement. Before its execution the values of both "<code>a</code>" and "<code>b</code>" are undefined, after its execution "<code>a</code> = 9". After the execution of the next statement, the value of "<code>b</code>" is therefore = 81, after the execution of the last statement, the value of "<code>a</code>" is =6561, the value of "<code>b</code>" is still = 81.</p></div><div lang="zh-CN"><p>第一行声明了名为“a”和“b”的两个整数。下一行声明了名为“<code>square</code>”的过程，它作用于两个参数，两个参数都指定为单个整数（而非譬如整个数组）。这一行叫作“过程首部”。紧接着的语句，即所谓的“过程体”，按定义描述了这个名字所指的动作。第三行说，“<code>square</code>”的动作是把第二个参数的值的平方赋给第一个参数，这一行里的“begin……end”括号其实是多余的。接下来，标号“L”之后便是第一条语句。执行之前，“a”和“b”的值都未定义。执行之后，“<code>a = 9</code>”。因此再执行下一条语句，“b”的值便等于 81。执行最后一条语句后，“a”的值等于 6561，“b”的值仍等于 81。</p></div></div>

<div class="bilingual-unit"><div lang="en"><p>In the previous example the procedure mechanism was essentially introduced as a means for abreviation, a means for avoiding to have to write down the "body" three times, although we could have done so quite easily:</p></div><div lang="zh-CN"><p>在上例中，引入过程机制主要是为了简写，免得把同一个“过程体”写三遍。其实在这个例子里，写三遍也很容易。</p></div></div>

<pre data-language="ALGOL 60"><code><u>begin</u> <u>integer</u> a, b;
    L: a:= 3 * 3; b:= a * a; a:= b * b
<u>end</u>.</code></pre>

<div class="bilingual-unit"><div lang="en"><p>When the body is much more complicated than in this example, a program along the latter lines tends indeed to be much more lengthy.</p></div><div lang="zh-CN"><p>当过程体比这个例子复杂得多时，照后一种方式写出的程序确实往往要长得多。</p></div></div>

<div class="bilingual-unit"><div lang="en"><p>This technique of "substituting for the call the appropriate version of the body" is, however, no longer possible as soon as the procedure is a so-called recursive one, i.e. may call itself. It is then, that the procedure really enlarges the expressive power of the programming language.</p></div><div lang="zh-CN"><p>然而，一旦过程可以调用自身，即成为所谓的递归过程，这种“把调用替换为过程体相应版本”的技巧便不再可行。这时过程才真正扩充了程序设计语言的表达能力。</p></div></div>

<div class="bilingual-unit"><div lang="en"><p>A simple example might illustrate the recursive procedure. The greatest common divisor of two given natural numbers is<br>1) if they have the same value equal to this value<br>2) if they have different values equal to the greatest common divisor of the smallest of the two and their difference.</p></div><div lang="zh-CN"><p>举个简单的例子来说明递归过程。两个给定自然数的最大公约数，<br>1）若两数相等，就等于这个共同的值；<br>2）若两数不同，就等于较小的数与两数之差的最大公约数。</p></div></div>

<div class="bilingual-unit"><div lang="en"><p>In other words, if the greatest common divisor is not trivial (first case) the problem is replaced by finding the greatest common divisor of two smaller numbers.<br>(In the following program the insertion "<code><u>value</u> v, w;</code>" can be skipped by the reader as being irrelevant for our present purposes; it indicates that for the parameters listed the body is only interested in the numerical value of the actual parameter, as supplied by the call.)</p></div><div lang="zh-CN"><p>换句话说，如果求最大公约数这件事并非一目了然（第一种情况），就把问题换成求两个更小的数的最大公约数。<br>（在下面的程序中，读者可以跳过插入的“value v, w;”，它与我们眼下的目的无关。它表示，对列出的各个参数，过程体只关心调用时提供的实参的数值。）</p></div></div>

<pre data-language="ALGOL 60"><code><u>begin</u> <u>integer</u> a;
      <u>procedure</u> GCD(u, v, w); <u>value</u> v, w; <u>integer</u> u, v, w;
      <u>begin</u> <u>if</u> v = w <u>then</u> u:= v
                     <u>else</u>
                <u>begin</u> <u>if</u> v &lt; w <u>then</u> GCD(u, v, w - v)
                               <u>else</u> GCD(u, v - w, w)
                <u>end</u>;
      GCD(a, 12, 33)
<u>end</u>.</code></pre>

<div class="bilingual-unit"><div lang="en"><p>(In this example the more elaborate form of the conditional statement is used, viz.:</p></div><div lang="zh-CN"><p>（本例用到了形式更为完备的条件语句，即</p></div></div>

<div class="bilingual-unit"><div lang="en"><p><code><u>if</u> <var style="font-style:normal">condition</var> <u>then</u> <var style="font-style:normal">statement 1</var> <u>else</u> <var style="font-style:normal">statement 2</var>  </code> ,</p></div><div lang="zh-CN"><p>如果条件成立，则执行语句 1，否则执行语句 2。</p></div></div>

<div class="bilingual-unit"><div lang="en"><p>meaning that if "<var style="font-style:normal"><code>condition</code></var>" is satisfied,"<code><var style="font-style:normal">statement 1</var></code>" will be executed and "<code><var style="font-style:normal">statement 2</var></code>" will be skipped, and that if "<var style="font-style:normal"><code>condition</code></var>" is not satisfied, "<code><var style="font-style:normal">statement 1</var></code>" will be skipped and "<code><var style="font-style:normal">statement 2</var></code>" will be executed.)</p></div><div lang="zh-CN"><p>意思是，如果“条件”满足，就执行“语句 1”，跳过“语句 2”；如果“条件”不满足，就跳过“语句 1”，执行“语句 2”。）</p></div></div>

<div class="bilingual-unit"><div lang="en"><p>The reader is invited to follow the pattern of calls of GCD and to see, how the variable "<code>a</code>" becomes = 3; he is also invited to convince himself of the fact that the (dynamic) pattern of calls depends on the parameters supplied and that the substitution technique —replace call by body— as applied in the previous example would lead to difficulties here.</p></div><div lang="zh-CN"><p>请读者跟踪一下 GCD 的调用过程，看看变量“a”怎样变成了 3。也请读者自己验证，调用的（动态）格局取决于所提供的参数，上一个例子采用的替换技巧，即用过程体替换调用，在这里会碰到困难。</p></div></div>

<div class="bilingual-unit"><div lang="en"><p>We shall now write a program to perform a matrix * vector multiplication in which<br>1) the order of the <var style="font-style:normal">M</var> scalar * scalar products to be summed is indeed prescribed (the rows of the matrix will be scanned from left to right)<br>2) the <var style="font-style:normal">N</var> rows of the matrix can be processed in parallel.</p></div><div lang="zh-CN"><p>我们现在写一个程序来完成矩阵乘向量，其中<br>1）规定了对 M 个标量与标量的乘积进行求和的次序（从左向右扫描矩阵的各行）；<br>2）矩阵的 N 行可以并行处理。</p></div></div>

<div class="bilingual-unit"><div lang="en"><p>(Where we do not wish to impose the restriction of purely integer values, we have used to declarator "<code><u>real</u></code>" instead of the declarator "<code><u>integer</u></code>"; furthermore we have introduced an array with two subscripts in a, we hope, obvious manner.)</p></div><div lang="zh-CN"><p>（在不想把取值限制为整数的地方，我们把声明符“<code>integer</code>”换成了“<code>real</code>”。此外，我们用一种希望读者一看就明白的方式引入了有两个下标的数组。）</p></div></div>

<div class="bilingual-unit"><div lang="en"><p>It is assumed that, upon entry of this block of program, the integers "<code>M</code>" and "<code>N</code>" have positive values.</p></div><div lang="zh-CN"><p>假定进入这段程序时，整数变量“M”和“N”的值都为正。</p></div></div>

<pre data-language="ALGOL 60"><code><u>begin</u> <u>real</u> <u>array</u> matrix[1 : N, 1 : M];
      <u>real</u> <u>array</u> vector[1 : M];
      <u>real</u> <u>array</u> product[1 : N];
      <u>procedure</u> rowmult(k); <u>value</u> k; <u>integer</u> k;
          <u>begin</u> <u>if</u> k &gt; 0 <u>then</u>
                <u>parbegin</u>
                   <u>begin</u> <u>real</u> s; <u>integer</u> j;
                         s:= 0;
                         <u>for</u> j:= 1 <u>step</u> 1 <u>until</u> M <u>do</u>
                             s:= s + matrix[k, j] * vector[j];
                         product[k]:= s
                   <u>end</u>;
                   rowmult(k -1)
                <u>parend</u>
          <u>end</u>;
      .
      .
      .
      .
      .
      rowmult(N);
      .
      .
<u>end</u></code></pre>

<span id="ewd123-146"></span>

## 3. The Mutual Exclusion Problem Revisited.｜3. 重访互斥问题

<div class="bilingual-unit"><div lang="en"><p>We return to the problem of mutual exclusion in time of critical sections, as introduced in section 2.1 and generalized in section 2.2. This section deals with a more efficient technique for solving this problem; only after having done so, we have adequate means for the description of examples, with which I hope to convince the reader of the rather fundamental importance of the mutual exclusion problem. In other words, I must appeal to the patience of the wondering reader (suffering, as I am, from the sequential nature of human communication!)</p></div><div lang="zh-CN"><p>现在回到各临界区的执行在时间上必须互斥的问题。第 2.1 节引入了这个问题，第 2.2 节又作了推广。本节讨论一种效率更高的解法。只有在这之后，我们才有适当的手段来描述一些例子，我希望借助这些例子使读者相信互斥问题具有相当根本的重要性。换句话说，我得请仍在纳闷的读者耐心等一等（读者同我一样，也在饱受人类交流的顺序性之苦！）。</p></div></div>

<span id="ewd123-148"></span>

### 3.1. The Need for a More Realistic Solution.｜3.1. 为什么需要一个更切实的解法

<div class="bilingual-unit"><div lang="en"><p>The solution given in section 2.2 is interesting in as far as it shows that the restricted means of communication provided are, from a theoretical point of view, sufficient to solve the problem. From other points of view, which are just as dear to my heart, it is hopelessly inadequate.</p></div><div lang="zh-CN"><p>第 2.2 节的解法有趣之处在于，它表明从理论上讲，所提供的有限通信手段足以解决这个问题。从我同样看重的其他角度看，它就实在太不合用了。</p></div></div>

<div class="bilingual-unit"><div lang="en"><p>To start with, it gives rise to a rather cumbersome description of the individual processes, in which it is all but transparent that the overall behaviour is in accordance with the conceptually so simple requirement of the mutual exclusion. In other words, in some way or another this solution is a tremendous mystification. Let us try to isolate in our minds in which respect this solution represents indeed a mystification, for this investigation could give the clue to improvement.</p></div><div lang="zh-CN"><p>首先，它使各个进程的描述相当繁琐。从这些描述中，几乎看不出整体行为怎么就符合互斥这个概念上如此简单的要求。换句话说，从某种意义上看，这个解法实在是大大地把事情弄玄了。让我们仔细辨明它究竟在哪一点上弄玄了，因为这一考察也许会给我们改进的线索。</p></div></div>

<div class="bilingual-unit"><div lang="en"><p>Let us take the period of time during which one of the processes is in its critical section. We all know, that during that period, no other processes can enter their critical section and that, if they want to do so, they have to wait until the current critical section execution has been completed. For the remainder of that period hardly any activity is required from them: they have to wait anyhow, and as far as we are concerned "they could go to sleep".</p></div><div lang="zh-CN"><p>取一个进程正在执行自己临界区的那段时间来看。我们都知道，在这段时间里，别的进程都不能进入各自的临界区。如果它们想进去，就得等到当前临界区执行完毕。在这段时间余下的部分里，它们几乎什么都不用做。反正得等，就我们而言，“它们尽可以睡上一觉”。</p></div></div>

<div class="bilingual-unit"><div lang="en"><p>Our solution does not reflect this at all: we keep the processes busy setting and inspecting common variables all the time, as if no price has to be paid for this activity. But if our implementation —i.e. the ways in which or the means by which these processes are carried out— is such, that "sleeping" is a less expensive activity than this busy way of waiting, then we are fully justified (now also from an economic point of view) to call our solution misleading.</p></div><div lang="zh-CN"><p>我们的解法丝毫没有反映出这一点。我们让这些进程一刻不停地设置和查看共享变量，仿佛这种活动无须付出代价。然而，如果在我们所采用的实现中（即执行这些进程的方式或手段），“睡觉”比这样忙忙碌碌地等待代价更小，那我们就完全有理由（这回从经济上看也是如此）说这个解法会误导人。</p></div></div>

<div class="bilingual-unit"><div lang="en"><p>In present day computers, there are at least two ways in which this active way of waiting can be very expensive. Let me sketch them briefly. These computers have two distinct parts, usually called "the processor" and "the store". The processor is the active part, in which the arithmetic and logical operations are performed, it is "active and small"; in the store, which is "passive and large" resides at any moment the information, which is not processed at that very moment but only kept there for future reference. In the total computational process information is transported from store to processor as soon as it has to play an active role, the information in store can be changed by transportation in the inverse direction.</p></div><div lang="zh-CN"><p>在今天的计算机上，这样主动地等待至少有两方面的代价可能很高。我来简略地说一说。这些计算机有两个不同的部分，通常称为“处理器”和“存储器”。处理器是活动的部分，算术运算和逻辑运算都在其中进行，它“小而主动”。存储器“大而被动”，任何时刻，凡当时未在处理、只是保存起来留待日后查用的信息，都放在这里。在整个计算过程中，信息一旦要起主动作用，就从存储器送往处理器。向相反方向传送，则可以改变存储器中的信息。</p></div></div>

<div class="bilingual-unit"><div lang="en"><p>Such a computer is a very flexible tool for the implementation of sequential processes. Even a computer with only one single processor can be used to implement a number of concurrent sequential processes. From a macroscopic point of view it will seem, as though all these processes are carried out simultaneously, a more closer inspection will reveal, however, that at any "microscopic" moment the processor helps along only one single program, and the overall picture only results, because at well chosen moments the processor will switch over from one process to another. In such an implementation the different processes share the same processor and activity of one of the processes (i.e. a non-zero speed) will imply a zero speed for the others and it is then undesirable, that precious processor time is consumed by processes, which cannot go on anyhow.</p></div><div lang="zh-CN"><p>这样的计算机是实现顺序进程的极为灵活的工具。即使只有一个处理器的计算机，也可以用来实现若干并发的顺序进程。从宏观上看，所有进程似乎都在同时执行。可是仔细观察就会发现，在每一个“微观”的时刻，处理器只在推动一个程序前进。之所以出现那幅整体景象，仅仅是因为处理器在适当选定的时刻从一个进程切换到了另一个进程。在这样的实现中，不同进程共享同一个处理器。一个进程的活动（即速度非零），意味着其他进程的速度为零。这时，让反正无法继续前进的进程耗费宝贵的处理器时间，显然并不合宜。</p></div></div>

<div class="bilingual-unit"><div lang="en"><p>Apart from processor sharing, the store sharing could make the unnecessary activity of a waiting process undesirable. Let us assume that inspection of or assignment to a "common variable" implies the access to an information unit —a so-called "word"— in a ferrite core store. Access to a word in a core store takes a finite time and for technical reasons only one word can be accessed at a time. When more than one active process may wish access to words of the same core store, the usual arrangement is that in the case of immanent coincidence, the storage access requests from the different active processes are granted according to a built in priority rule: the lower priority process is automatically held up. (The literature refers to this situation when it describes "a communication channel stealing a memory cycle from the processor.) The result is that frequent inspection of common variables may slow down the process, the local quantities of which are stored in the same core store.</p></div><div lang="zh-CN"><p>除了共享处理器以外，共享存储器也可能使等待进程的多余活动变得不合宜。假定查看一个“共享变量”或给它赋值，都意味着访问磁芯存储器中的一个信息单位，即所谓的“字”。访问磁芯存储器里的一个字需要一段有限的时间，而且由于技术上的原因，一次只能访问一个字。当不止一个活动进程可能要访问同一磁芯存储器中的字时，通常的安排是，若访问请求即将撞在一起，就按照内置的优先规则来批准各个活动进程的存储访问请求。优先级低的进程会自动被延迟。（文献中说“通信通道从处理器那里窃取一个存储周期”，指的正是这种情形。）结果，频繁查看共享变量，可能会拖慢其局部量存放在同一磁芯存储器里的进程。</p></div></div>

<span id="ewd123-156"></span>

### 3.2. The Synchronizing Primitives.｜3.2. 同步原语

<div class="bilingual-unit"><div lang="en"><p>The origin of the complications, which lead to such intricate solutions as the one described in section 2.2 is the fact that the indivisible accesses to common variables are always "one-way information traffic": an individual process can either assign a new value or inspect a current value. Such an inspection itself, however, leaves no trace for the other processes and the consequence is that, when a process want to react to the current value of a common variable, its value may be changed by the other processes between the moment of its inspection and the following effectuation of the reaction to it. In other words: the previous set of communication facilities must be regarded as inadequate for the problem at hand and we should look for better adapted alternatives.</p></div><div lang="zh-CN"><p>导致第 2.2 节那样复杂解法的根本原因在于，对共享变量的不可分割访问总是“单向的信息流通”。一个进程或者赋予一个新值，或者查看一个当前值。可是，查看这件事本身并不给其他进程留下任何痕迹。结果是，一个进程想对共享变量的当前值作出反应时，从它查看的那一刻到它随后实际作出反应的那一刻之间，变量的值可能已经被其他进程改变了。换句话说，就手头的问题而言，我们必须承认先前那套通信手段并不够用，应该另找更合适的办法。</p></div></div>

<div class="bilingual-unit"><div lang="en"><p>Such an alternative is given by introducing<br>a) among the common variables special purpose integers, which we shall call "semaphores".<br>b) among the repertoire of actions, from which the individual processes have to be constructed, two new primitives, which we call the "P-operation" and the "V-operation" respectively. The latter operations always operate upon a semaphore and represent the only way in which the concurrent processes may access the semaphores.</p></div><div lang="zh-CN"><p>有一种办法是引入以下两样东西：<br>a）在共享变量中引入一些有专门用途的整数变量，称为“信号量”。<br>b）在可用来构造各个进程的动作集合中引入两种新原语，分别叫作“P 操作”和“V 操作”。它们的操作对象总是信号量，也是并发进程访问信号量的唯一途径。</p></div></div>

<div class="bilingual-unit"><div lang="en"><p>The semaphores are essentially non-negative integers; when only used to solve the mutual exclusion problem, the range of their values will even be restricted to "0" and "1". It is the merit of the Dutch physicist and computer designer Drs.C.S.Scholten to have demonstrated a considerable field of applicability for semaphores that can also take on larger values. When there is a need for distinction, we shall talk about "binary semaphores" and "general semaphores" respectively. The definition of the P- and V-operation that I shall give now, is insensitive to this distinction.</p></div><div lang="zh-CN"><p>信号量实质上是非负整数。若只用来解决互斥问题，它的取值范围甚至可以限于“0”和“1”。荷兰物理学家兼计算机设计师 C. S. Scholten 的贡献，在于他指出了还可以取更大值的信号量具有相当广泛的用途。需要加以区别时，我们将分别称之为“二元信号量”和“一般信号量”。我现在要给出的 P、V 操作的定义，对这两类信号量同样适用。</p></div></div>

<div class="bilingual-unit"><div lang="en"><p><u>Definition</u>. The V-operation is an operation with one argument, which must be the identification of a semaphore. (If "<var style="font-style:normal">S</var>1" and "<var style="font-style:normal">S</var>2" denote semaphores, we can write "V(<var style="font-style:normal">S</var>1)" and "V(<var style="font-style:normal">S</var>2)".) Its function is to increase the value of its argument semaphore by 1; this increase is to be regarded as an indivisible operation.</p></div><div lang="zh-CN"><p>定义。V 操作有一个参数，这个参数必须指明一个信号量。（如果“<code>S1</code>”和“<code>S2</code>”代表信号量，就可以写“V(S1)”和“V(S2)”。）它的作用是把作为参数的信号量的值增加 1。这一增加必须看作一个不可分割的操作。</p></div></div>

<div class="bilingual-unit"><div lang="en"><p>Note, that this last sentence makes "V(<var style="font-style:normal">S</var>1)" inequivalent to "<var style="font-style:normal">S</var>1 := <var style="font-style:normal">S</var>1 + 1".<br>For suppose, that two processes <var style="font-style:normal">A</var> and <var style="font-style:normal">B</var> both contain the statement "V(<var style="font-style:normal">S</var>1)" and that both should like to perform this statement at a moment when, say, "<var style="font-style:normal">S</var>1 = 6". Excluding interference with <var style="font-style:normal">S</var>1 from other processes, <var style="font-style:normal">A</var> and <var style="font-style:normal">B</var> will perform their V-operations in an unspecified order —at least: outside our control— and after the completion of the second V-operation the final value of <var style="font-style:normal">S</var>1 will be = 8. If <var style="font-style:normal">S</var>1 had not been a semaphore but just an ordinary common integer, and if processes <var style="font-style:normal">A</var> and <var style="font-style:normal">B</var> had contained the statement "<var style="font-style:normal">S</var>1:= <var style="font-style:normal">S</var>1 + 1" instead of the V-operation on <var style="font-style:normal">S</var>1, then the following could happen. Process <var style="font-style:normal">A</var> evaluates "<var style="font-style:normal">S</var>1 + 1" and computes "7"; before effecting, however, the assignment of this new value, process <var style="font-style:normal">B</var> has reached the same stage and also evaluates "<var style="font-style:normal">S</var>1 + 1", computing "7". Thereafter both processes assign the value "7" to <var style="font-style:normal">S</var>1 and one of the desired increases has been lost. The requirement of the "indivisible operation" is meant to exclude this occurrence, when the V-operation is used.</p></div><div lang="zh-CN"><p>请注意，最后这一句话使得“V(S1)”与“<code>S1 := S1 + 1</code>”不再等价。<br>假设两个进程 A 和 B 中都有语句“V(S1)”，并且都想在譬如“<code>S1 = 6</code>”的某一时刻执行这条语句。排除其他进程对 S1 的干扰，A 和 B 将按某种未规定的次序（至少是我们所不能控制的次序）执行各自的 V 操作。第二个 V 操作完成后，S1 的最终值将等于 8。要是 S1 只是普通的共享整数变量，进程 A 和 B 中对 S1 的 V 操作换成语句“<code>S1:= S1 + 1</code>”，就可能发生以下情况。进程 A 对“<code>S1 + 1</code>”求值，算出“7”。可是，还没来得及把这个新值赋进去，进程 B 就到了同一阶段，也对“<code>S1 + 1</code>”求值，同样算出“7”。随后两个进程都把“7”赋给 S1，我们所希望的两次增加就丢了一次。使用 V 操作时，提出“不可分割的操作”这项要求，就是为了排除这种情况。</p></div></div>

<div class="bilingual-unit"><div lang="en"><p><u>Definition</u>. The P-operation is an operation with one argument, which must be the identification of a semaphore. (If "<var style="font-style:normal">S</var>1" and "<var style="font-style:normal">S</var>2" denote semaphores, we can write "P(<var style="font-style:normal">S</var>1)" and "P(<var style="font-style:normal">S</var>2)".) Its function is to decrease the value of its argument semaphore by 1 as soon as the resulting value would be non-negative. The completion of the P-operation —i.e. the decision that this is the appropriate moment to effectuate the decrease and the subsequent decrease itself— is to be regarded as an indivisible operation.</p></div><div lang="zh-CN"><p>定义。P 操作有一个参数，这个参数必须指明一个信号量。（如果“<code>S1</code>”和“<code>S2</code>”代表信号量，就可以写“P(S1)”和“P(S2)”。）它的作用是，一旦减 1 所得的结果能为非负数，就把作为参数的信号量的值减 1。P 操作的完成，即判定现在正是可以执行减法的时刻，以及随后实行减法这两件事，必须合起来看作一个不可分割的操作。</p></div></div>

<div class="bilingual-unit"><div lang="en"><p>It is the P-operation, which represents the potential delay, viz. when a process initiates a P-operation on a semaphore, that at that moment is = 0, in that case this P-operation cannot be completed until another process has performed a V-operation on the same semaphore and has given it the value "1". At that moment, more than one process may have initiated a P-operation on that very same semaphore. The clause that completion of a P-operation is an indivisible action means that when the semaphore has got the value "1", only one of the initiated P-operations on it is allowed to be completed. Which one, again, is left unspecified, i,e, at least outside our control.</p></div><div lang="zh-CN"><p>可能引起延迟的是 P 操作。也就是说，如果一个进程对某个信号量发起 P 操作，而此时信号量等于 0，那么这个 P 操作就必须等另一个进程对同一信号量执行了 V 操作、使它取得值“1”之后，才有可能完成。到那时，可能已有不止一个进程在这个信号量上发起了 P 操作。P 操作的完成是不可分割的动作，这项规定意味着，当信号量取得值“1”时，只允许其上已经发起的 P 操作中的一个完成。至于是哪一个，同样不作规定，也就是说，至少不在我们的控制之中。</p></div></div>

<div class="bilingual-unit"><div lang="en"><p>At the present stage of our discussions we shall take the implementability of the P-and V-operations for granted.</p></div><div lang="zh-CN"><p>讨论到目前这个阶段，我们暂且把 P 操作和 V 操作的可实现性看作理所当然。</p></div></div>

<span id="ewd123-165"></span>

### 3.3. The Synchronizing Primitives Applied to the Mutual Exclusion Problem.｜3.3. 把同步原语用于互斥问题

<div class="bilingual-unit"><div lang="en"><p>The solution of the <var style="font-style:normal">N</var> processes, each with a critical section, the executions of which must exclude one another in time (see section 2.2) is now trivial. It can be done with the aid of a single binary semaphore, say "<code>free</code>". The value of "<code>free</code>" equals the number of processes allowed to enter their critical section now, or:<br>"<code>free</code> = 1" means: none of the processes is engaged in its critical section<br>"<code>free</code> = 0" means: one of the processes is engaged in its critical section.<br>The overall structure of the solution becomes:</p></div><div lang="zh-CN"><p>现在，N 个进程各有一个临界区、各临界区的执行在时间上必须互斥这个问题（见第 2.2 节），解起来已经很简单了。用一个二元信号量就够了，姑且叫它“<code>free</code>”。“<code>free</code>”的值就等于此刻获准进入自己临界区的进程数。也就是说，<br>“<code>free = 1</code>”表示没有进程正在执行它的临界区。<br>“<code>free = 0</code>”表示有一个进程正在执行它的临界区。<br>解法的总体结构就成了</p></div></div>

<pre data-language="ALGOL 60"><code><u>begin</u> <u>integer</u> free; free:= 1;
    <u>parbegin</u>
    process 1: <u>begin</u>...............<u>end</u>;
    process 2: <u>begin</u>...............<u>end</u>;
      .
      .
      .
      .
    process N: <u>begin</u>...............<u>end</u>;
    <u>parend</u>
<u>end</u></code></pre>

<div class="bilingual-unit"><div lang="en"><p><code>with the i-th process of the form:<br></code></p></div><div lang="zh-CN"><p>其中第 i 个进程的形式是</p></div></div>

<pre data-language="ALGOL 60"><code>process i: <u>begin</u>
             Li: P(free); critical section i; V(free);
                 remainder of cycle i; <u>goto</u> Li
           <u>end</u></code></pre>

<span id="ewd123-170"></span>

## 4. The General Semaphore.｜4. 一般信号量

<span id="ewd123-171"></span>

### 4.1. Typical Uses of the General Semaphore.｜4.1. 一般信号量的典型用法

<div class="bilingual-unit"><div lang="en"><p>We consider two processes, which are called the "producer" and the "consumer" respectively. The producer is a cyclic process and each time it goes through its cycle it produces a certain portion of information, that has to be processed by the consumer. The consumer is also a cyclic process and each time it goes through its cycle, it can process the next portion of information, as has been produced by the producer. A simple example is given by a computing process, producing as "portions of information" punched cards images to be punched out by a card punch, which plays the role of the consumer.</p></div><div lang="zh-CN"><p>我们考虑两个进程，分别叫作“生产者”和“消费者”。生产者是一个循环进程，每循环一次就产生一份有待消费者处理的信息。消费者也是一个循环进程，每循环一次，就能处理生产者已经产生的下一份信息。举一个简单的例子，计算进程产生待穿孔的卡片映像，每张映像就是一“份信息”。卡片穿孔机负责把它们打在卡片上，在这里扮演消费者的角色。</p></div></div>

<div class="bilingual-unit"><div lang="en"><p>The producer-consumer relation implies a one-way communication channel between the two processes, along which the portions of information can be transmitted. We assume the two processes to be connected for this purpose via a buffer with unbounded capacity, i.e. the portions produced need not to be consumed immediately, but they may queue in the buffer. The fact that no upper bound has been given for the capacity of the buffer makes this example slightly unrealistic, but this should not trouble us too much now.</p></div><div lang="zh-CN"><p>生产者与消费者之间的这种关系，意味着两个进程之间有一条单向通信通道，各份信息可以沿这条通道传送。为此，我们假定两个进程通过一个容量无上限的缓冲区连接起来。也就是说，生产出的各份信息无须立即被消费，可以在缓冲区中排队。没有给缓冲区的容量规定上限，使这个例子稍有些脱离实际，不过眼下大可不必为此烦恼。</p></div></div>

<div class="bilingual-unit"><div lang="en"><p>(The origin of the name "buffer" becomes understandable as soon as we investigate the consequences of its absence, viz. when the producer can only offer its next portion after the previous portion has been actually consumed. In the computer - card punch example, we may assume that the card punch can punch cards at a constant speed, say 4 cards per second. Let us assume, that this output speed is well matched with the production speed, i.e. that the computer can perform the card image production process with the same average speed. If the connection between computing process and card punch is unbuffered, then the couple will only work continuously at full speed when the card production process produces a card every quarter of a second. If, however, the nature of the computing process is such, that after one or two seconds vigorous computing it produces 4 to 8 card images in a single burst, then unbuffered connection will result in a period of time, in which the punch will stand idle (for lack of information), followed by a period in which the computing process has to stand idle, because it cannot get rid of the next card image before the preceding one has been actually punched. Such irregularities in production speed, however, can be smoothed out by a buffer of sufficient size and that is, why such a queuing device is called "a buffer".)</p></div><div lang="zh-CN"><p>（只要考察一下没有缓冲区的后果，就能明白“缓冲区”这个名称的由来。这时，生产者必须等上一份信息确已被消费，才能送出下一份。在计算机与卡片穿孔机的例子中，假定穿孔机可以按恒定的速度打卡，譬如每秒 4 张。再假定这个输出速度恰好与生产速度相配，即计算机能以同样的平均速度生成卡片映像。如果计算进程与穿孔机之间的连接没有缓冲，只有当卡片生产进程每隔四分之一秒就产生一张卡片时，二者才能一直全速工作。可是，如果计算进程的特点是紧张计算一两秒钟后，一口气生成 4 到 8 张卡片映像，那么没有缓冲的连接就会使穿孔机先因没有信息而闲置一段时间，随后又轮到计算进程闲置，因为上一张卡片还没有真正打好，它就送不出下一张卡片的映像。不过，只要缓冲区足够大，就能把生产速度的这类起伏平抑下来。这也就是把这种排队装置称为“缓冲区”的原因。）</p></div></div>

<div class="bilingual-unit"><div lang="en"><p>In this section we shall not deal with the various techniques of implementing a buffer. It must be able to contain successive portions of information, it must therefore be a suitable storage medium, accessible to both processes. Furthermore, it must not only contain the portions themselves, it must also represent their linear ordering. (In the literature two well-known techniques are described by "cyclic buffering" and "chaining" respectively.) When the producer has prepared its next portion to be added to the buffer, we shall indicate this action simply by "add portion to buffer", without going into further details; similarly, the consumer will "take portion from buffer", where it is understood that it will be the oldest portion, still in the buffer. (Another name of a buffer is a "first-In-first-Out-Memory.)</p></div><div lang="zh-CN"><p>本节不讨论实现缓冲区的各种技术。缓冲区必须能容纳接连到来的各份信息，因而必须是两个进程都能访问的合适的存储介质。此外，它既要保存各份信息本身，还要表示出它们的线性次序。（文献中介绍过两种众所周知的技术，分别叫作“循环缓冲”和“链接”。）生产者准备好下一份要放入缓冲区的信息后，我们就把放入这个动作简单写成“向缓冲区添加一份信息”，不再详述。同样，消费者将“从缓冲区取出一份信息”，按约定，取出的是仍在缓冲区中的各份信息中最早的那一份。（缓冲区还有一个名称，叫作“先进先出存储器”。）</p></div></div>

<div class="bilingual-unit"><div lang="en"><p>Omitting in the outermost block any declarations for the buffer, we can now construct the two processes with the aid of a single general semaphore, called "number of queuing portions".</p></div><div lang="zh-CN"><p>略去最外层程序块中有关缓冲区的一切声明，现在只需一个名为“<code>number of queuing portions</code>”（排队的信息份数）的一般信号量，就可以构造这两个进程。</p></div></div>

<pre data-language="ALGOL 60"><code><u>begin</u> <u>integer</u> number of queuing portions;
      number of queuing portions:= 0;
      <u>parbegin</u>
      producer: <u>begin</u>
              again 1: produce the next portion;
                       add portion to buffer;
                       V(number of queuing portions);
                       <u>goto</u> again 1
                <u>end</u>;
      consumer: <u>begin</u>
              again 2: P(number of queuing portions);
                       take portion from buffer;
                       process portion taken;
                       <u>goto</u> again 2
                <u>end</u>
      <u>parend</u>
<u>end</u></code></pre>

<div class="bilingual-unit"><div lang="en"><p>The first line of the producer represents the coding of the process which forms the next portion of information; it can be conceived —it has a meaning— quite independent of the buffer for which this portion is intended; when it has been executed the next portion has been succesfully completed, the completion of its construction can no longer be dependent on other (unmentioned) conditions. The second line of coding represents the actions, which define the finished portions as the next one in the buffer; after its execution the new portion has been added completely to the buffer, apart from the fact that the consumer does not know it yet. The V-operation finally confirms its presence, i.e. signals it to the consumer. Note, that it is absolutely essential, that the V-operation is preceded by the <u>complete</u> addition of the portion. About the structure of the consumer analogous remarks can be made.</p></div><div lang="zh-CN"><p>生产者的第一行代表生成下一份信息的程序。完全可以撇开这份信息要送往的缓冲区来理解这段程序，它本身就有意义。一旦执行完这一行，下一份信息就已成功生成，生成工作的完成不能再取决于其他未曾提及的条件。第二行程序代表把已经生成的这份信息定为缓冲区中下一份信息的那些动作。执行完这一行，新的一份信息便已完整地加入缓冲区，只是消费者还不知道。最后，V 操作确认这份信息已经存在，即把这个情况通知消费者。请注意，必须先把这份信息完整地加入缓冲区，才能执行 V 操作，这一点至关重要。对消费者的结构也可以作类似的说明。</p></div></div>

<div class="bilingual-unit"><div lang="en"><p>Particularly in the case of buffer implementation by means of chaining it is not unusual that the operations "add portion to buffer" and "take portion from buffer" —operating as they are on the same clerical status information of the buffer— could interfere with each other in a most undesirable fashion, unless we see to it, that they exclude each other in time. This can be catered for by a binary semaphore, called "buffer manipulation", the values of which mean:<br>= 0 : either adding to or taking from the buffer is taking place<br>= 1 : neither adding to nor taking from the buffer is taking place.</p></div><div lang="zh-CN"><p>“向缓冲区添加一份信息”和“从缓冲区取出一份信息”这两个操作，都要处理缓冲区的同一份记账状态信息。如果不设法使二者在时间上互斥，它们就可能以极为不利的方式相互干扰。尤其是用链接方式实现缓冲区时，这种情形并不少见。用一个叫作“<code>buffer manipulation</code>”（缓冲区操作）的二元信号量就能照顾到这一点。它的值有如下含义：<br>= 0：正在往缓冲区里添加信息，或正在从中取出信息。<br>= 1：既没有往缓冲区里添加信息，也没有从中取出信息。</p></div></div>

<div class="bilingual-unit"><div lang="en"><p>The program is as follows:</p></div><div lang="zh-CN"><p>程序如下。</p></div></div>

<pre data-language="ALGOL 60"><code><u>begin</u> <u>integer</u> number of queuing portions, buffer manipulation;
      number of queuing portions:= 0;
      buffer manipulation:= 1;
      <u>parbegin</u>
      producer: <u>begin</u>
              again 1: produce next portion;
                       P(buffer manipulation) ;
                       add portion to buffer;
                       V(buffer manipulation);
                       V(number of queuing portions);
                       <u>goto</u> again 1
               <u>end</u>;
      consumer: <u>begin</u>
              again 2: P(number of queuing portions);
                       P(buffer manipulation);
                       take portion from buffer;
                       V(buffer manipulation);
                       process portion taken;
                       <u>goto</u> again 2
               <u>end</u>
      <u>parend</u>
<u>end</u></code></pre>

<div class="bilingual-unit"><div lang="en"><p>The reader is requested to convince himself that<br>a) the order of the two V-operations in the producer is immaterial<br>b) the order of the two P-operations in the consumer is essential.</p></div><div lang="zh-CN"><p>请读者自己验证以下两点：<br>a）生产者中两次 V 操作的先后次序无关紧要。<br>b）消费者中两次 P 操作的先后次序至关重要。</p></div></div>

<div class="bilingual-unit"><div lang="en"><p>Remark. The presence of the binary semaphore "buffer manipulation" has another consequence. We have given the program for one producer and one consumer, but now the extension to more producers and/or more consumers is straightforward: the same semaphore sees to it that two or more additions of new portions will never get mixed up and the same applies to two or more takings of a portion by different consumers. The reader is requested to verify that the order of the two V-operations in the producer is still immaterial.</p></div><div lang="zh-CN"><p>注。引入二元信号量“<code>buffer manipulation</code>”还有一个后果。我们给出的程序只有一个生产者和一个消费者，现在却很容易把它推广到多个生产者或多个消费者，或者两者都有多个。同一个信号量就能保证，两次或更多次添加新信息的操作绝不会彼此搅在一起。不同消费者取出信息的两次或更多次操作也一样。请读者验证，生产者中两次 V 操作的次序依然无关紧要。</p></div></div>

<span id="ewd123-184"></span>

### 4.2. The Superfluity of the General Semaphore.｜4.2. 一般信号量的可省性

<div class="bilingual-unit"><div lang="en"><p>In this section we shall show the superfluity of the general semaphore and we shall do so by rewriting the last program of the previous section, using binary semaphores only. (Intentionally I have written "we shall show" and not "we shall prove the superfluity". We do not have at our disposal the mathematical apparatus that would be needed to give such a proof and I do not feel inclined to develop such mathematical apparatus now. Nevertheless I hope that my show will be convincing!) We shall first give a solution and postpone the discussion till afterwards.</p></div><div lang="zh-CN"><p>本节将说明一般信号量可以省去。办法是只用二元信号量，把上一节最后一个程序重写一遍。（我特意写的是“将说明”，没有写“将证明可以省去”。我们手头没有作这种证明所需的数学工具，我现在也无意发展这样一套数学工具。尽管如此，我还是希望我的演示能有说服力！）我们先给出解法，讨论留到后面。</p></div></div>

<pre data-language="ALGOL 60"><code><u>begin</u> <u>integer</u> numqueupor, buffer manipulation, consumer delay;
      numqueupor:= 0; buffer manipulation:= 1; consumer delay:= 0;
      <u>parbegin</u>
      producer: <u>begin</u>
              again 1: produce next portion;
                       P(buffer manipulation);
                       add portion to buffer;
                       numqueupor:= numqueupor + 1;
                       <u>if</u> numqueupor = 1 <u>then</u> V(consumer delay);
                       V(buffer manipulation);
                       <u>goto</u> again 1
               <u>end</u>;
      consumer: <u>begin</u>  <u>integer</u> oldnumqueupor;
                wait:  P(consumer delay);
                go on: P(buffer manipulation);
                       take portion from buffer;
                       numqueupor:= numqueupor -1;
                       oldnumqueupor:= numquepor;
                       V(buffer manipulation) ;
                       process portion taken;
                       <u>if</u> oldnumqueupor = 0 <u>then</u> <u>goto</u> wait <u>else</u> <u>goto</u> go on
                <u>end</u>
      <u>parend</u>
<u>end</u> .</code></pre>

<div class="bilingual-unit"><div lang="en"><p>Relevant in the dynamic behaviour of this program are the periods of time during which the buffer is empty. (As long as the buffer is not empty, the consumer can go on happily at its maximum speed.) Such a period can only be initiated by the consumer (by taking the last portion present from the buffer), it can only be terminated by the producer (by adding a portion to an empty buffer). These two events can be detected unambiguously, thanks to the binary semaphore "buffer manipulation", that guarantees the mutual exclusion necessary for this detection. Each such period is accompanied by a P- and a V-operation on the new binary semaphore "consumer delay". Finally we draw attention to the local variable "<code>oldnumqueupor</code>" of the consumer: its value is set during the taking of the portion and fixes, whether it was the last portion then present. (The more expert ALGOL readers will be aware that we only need to store a single bit of information, viz. whether the decrease of <code>numqueupor</code> resulted in a value = 0; we could have used a local variable of type <u>Boolean</u> for this purpose.) When the consumer decides to go to "<code>wait</code>" i.e. finds "<code>oldnumqueupor</code> = 0", at that moment "<code>numqueupor</code>" itself could already be greater than zero again!</p></div><div lang="zh-CN"><p>在这个程序的动态行为中，值得注意的是缓冲区为空的那些时段。（只要缓冲区不空，消费者就能尽兴地以最高速度继续工作。）这样的时段只能由消费者开启（它从缓冲区取走最后一份信息），也只能由生产者结束（它往空缓冲区中添加一份信息）。借助二元信号量“<code>buffer manipulation</code>”，这两件事都可以明确无误地检测出来，因为它保证了检测所必需的互斥。每一个这样的时段都伴随着对新二元信号量“<code>consumer delay</code>”（消费者延迟）的一次 P 操作和一次 V 操作。最后，请注意消费者的局部变量“<code>oldnumqueupor</code>”。它的值是在取走那份信息时设置的，记下所取走的那份是否为当时的最后一份。（更熟悉 ALGOL 的读者想必已经看出来，我们只需保存一位信息，即 numqueupor 减少后的值是否等于 0。为此本可以用一个布尔型局部变量。）当消费者决定转到“<code>wait</code>”，也就是发现“<code>oldnumqueupor = 0</code>”时，“<code>numqueupor</code>”本身可能已经重新大于零了！</p></div></div>

<div class="bilingual-unit"><div lang="en"><p>In the previous program the relevant occurrence was the period with empty buffer. One can remark that emptiness is, in itself, rather irrelevant: it only matters, when the consumer should like to take a next portion, which is still absent. We shall program this version as well. In its dynamic behaviour we may expect less P- and V-operations on "consumer delay", viz. not when the buffer has been empty for a short while, but is filled again in time to make delay of the consumer unnecessary. Again we shall first give the program and then its discussion.</p></div><div lang="zh-CN"><p>在上一个程序中，要紧的是缓冲区为空的时段。不过也可以说，空本身并没有多大关系。只有在消费者想取下一份信息而那份信息仍未到来时，空才有关系。这个版本我们也来编个程序。从动态行为上看，可以预期它对“<code>consumer delay</code>”执行的 P、V 操作会少一些。具体说来，如果缓冲区只空了片刻，随后又及时填上，消费者无须等待，就不必执行这些操作。照旧先给程序，再作讨论。</p></div></div>

<pre data-language="ALGOL 60"><code><u>begin</u> <u>integer</u> numqueupor, buffer manipulation, consumer delay;
      numqueupor:= 0; buffer manipulation:= 1; consumer delay:= 0;
      <u>parbegin</u>
      producer: <u>begin</u>
              again 1: produce next portion;
                       P(buffer manipulation);
                       add portion to buffer;
                       numqueupor:= numqueupor + 1;
                       <u>if</u> numqueupor = 0 <u>then</u>
                          <u>begin</u> V(buffer manipulation);
                                V( consumer delay) <u>end</u>
                                  <u>else</u>
                          V(buffer manipulation);
                       <u>goto</u> again 1
                <u>end</u>;
      consumer: <u>begin</u>
              again 2: P(buffer manipulation);
                       numqueupor:= numqueupor -1;
                       <u>if</u> numqueupor = -1 <u>then</u>
                          <u>begin</u> V(buffer manipulation);
                                P(consumer delay);
                                P(buffer manipulation) <u>end</u>;
                       take portion from buffer;
                       V(buffer manipulation);
                       process portion taken;
                       <u>goto</u> again 2
                <u>end</u>
      <u>parend</u>
<u>end</u></code></pre>

<div class="bilingual-unit"><div lang="en"><p>Again, the semaphore "buffer manipulation" caters for the mutual exclusion of critical sections. The last six lines of the producer could have been formulated as follows:</p></div><div lang="zh-CN"><p>这里仍由信号量“<code>buffer manipulation</code>”保证临界区互斥。生产者的最后六行原也可以写成这样。</p></div></div>

<pre data-language="ALGOL 60"><code><u>if</u> numqueupor = 0 <u>then</u> V(consumer delay);
V(buffer manipulation); <u>goto</u> again 1</code></pre>

<div class="bilingual-unit"><div lang="en"><p>In not doing so I have followed a personal taste, viz. to avoid P- and V-operations within critical sections; a personal taste to which the reader should not pay too much attention.</p></div><div lang="zh-CN"><p>没有这样写，出于我个人的偏好，即尽量避免在临界区内执行 P 操作和 V 操作。读者不必太在意我这一点个人偏好。</p></div></div>

<div class="bilingual-unit"><div lang="en"><p>The range of possible values of "<code>numqueupor</code>" has been extended with the value "-1", meaning (outside critical section execution) "the buffer is not only empty, but its emptyness has already been detected by the consumer, which has decided to wait". This fact can be detected by the producer when, after the addition of one, "<code>numqueupor</code> = 0" holds.</p></div><div lang="zh-CN"><p>“<code>numqueupor</code>”的取值范围增加了一个值“−1”。它的意思是（在执行临界区期间以外），“缓冲区是空的，消费者也已经发现它是空的，并且已决定等待”。生产者若发现加 1 之后“<code>numqueupor = 0</code>”成立，就能察觉这一事实。</p></div></div>

<div class="bilingual-unit"><div lang="en"><p>Note how, in the case of "<code>numqueupor</code> = -1" the critical section of the consumer is dynamically broken into two parts: this is most essential, for otherwise the producer would never get the opportunity to add the portion that is already so much wanted by the consumer.</p></div><div lang="zh-CN"><p>请注意，在“<code>numqueupor = −1</code>”时，消费者的临界区在执行过程中怎样被切成了两部分。这一点至关重要，否则生产者就永远没有机会放入消费者早已翘首以待的那份信息了。</p></div></div>

<div class="bilingual-unit"><div lang="en"><p>(The program just described is known as "The Sleeping Barber". There is a barbershop with a separate waiting room. The waiting room has an entry and next to it an exit to the room with the barber's chair, entry and exit sharing the same sliding door which always closes one of them; furthermore the entry is so small that only one customer can enter it at a time, thus fixing their order of entry. The mutual exclusions are thus guaranteed.</p></div><div lang="zh-CN"><p>（刚才描述的程序有个名字，叫作“睡着的理发师”。一家理发店设有单独的等候室。等候室有一个入口，紧挨着它的是一个通往理发椅所在房间的出口。出入口共用一扇推拉门，两个口总有一个是关着的。此外，入口很窄，一次只能进来一位顾客，从而确定了顾客进门的先后次序。这样，各处的互斥就都有了保证。</p></div></div>

<figure><a href="/reposts/0299/redrawn-09.png"><img src="/reposts/0299/redrawn-09.png" alt="Waiting room and barber’s chair · 等候室和理发椅" loading="lazy" width="600" style="height:auto;max-width:100%;margin-inline:auto"></a></figure>

<div class="bilingual-unit"><div lang="en"><p>When the barber has finished a haircut, he opens the door to the waiting room and inspects it. If the waiting room is not empty, he invites the next customer, otherwise he goes to sleep in one of the chairs in the waiting room. The complementary behaviour of the customers is as follows: when they find zero or more customers in the waiting room, they just wait their turn, when they find, however, the Sleeping Barber —"<code>numqueupor</code> = -1"— they wake him up.)</p></div><div lang="zh-CN"><p>理发师给一位顾客理完发，便打开通往等候室的门，朝里面看一看。若等候室里有人，他就请下一位顾客进来。否则，他就在等候室的一把椅子上睡下。顾客与之相配合的行为如下：如果他们在等候室里看到的是零个或更多个顾客，就只管等着轮到自己。可是，若看到的是睡着的理发师，即“<code>numqueupor = −1</code>”，就把他叫醒。）</p></div></div>

<div class="bilingual-unit"><div lang="en"><p>The two programs given present a strong hint to the conclusion that the general semaphore is, indeed, superfluous. Nevertheless we shaal not try to abolish the general semaphore: the one-sided synchronisation restriction expressible by it is a very common one and comparison of the solutions with and without general semaphore shows convincingly that it should be regarded as an adequate tool.</p></div><div lang="zh-CN"><p>上面两个程序强烈地提示我们，一般信号量确实可以省去。尽管如此，我们不会试图废除它。它所能表达的单向同步约束极为常见，而只要比较一下使用和不使用一般信号量时的解法，就能令人信服地看出，应当把它看作一种合用的工具。</p></div></div>

<span id="ewd123-199"></span>

### 4.3. The Bounded Buffer.｜4.3. 有界缓冲区

<div class="bilingual-unit"><div lang="en"><p>I shall give a last simple example to illustrate the use of the general semaphore. In section 4.1 we have studied a producer and a consumer coupled via a buffer with unbounded capacity. This is a typically one-sided restriction: the producer can be arbitrarily far ahead of the consumer, on the other hand the consumer can never be ahead of the producer. The relation becomes symmetric, if the two are coupled via a buffer of finite size, say <var style="font-style:normal">N</var> portions. We give the program without any further discussion; we ask the reader to convince himself of the complete symmetry. ("The consumer produces and the producer consumes empty positions in the buffer".) The value <var style="font-style:normal">N</var>, as the buffer, is supposed to be defined in the surrounding universe into which the following program should be embedded.</p></div><div lang="zh-CN"><p>我再举最后一个简单例子来说明一般信号量的用法。在第 4.1 节里，我们研究了通过一个容量无上限的缓冲区连接起来的生产者和消费者。这是个典型的单向约束：生产者可以领先消费者任意远，反过来消费者却永远不能走到生产者前面去。如果把两者用一个容量有限的缓冲区连接起来，譬如能装 N 份信息，那么关系就成为对称的了。下面给出程序，不再详加讨论。请读者自己验证这里的完全对称性。（“消费者生产缓冲区里的空位，生产者消费缓冲区里的空位。”）假定 N 的值同缓冲区一样，已在下列程序所嵌入的外部环境中定义。</p></div></div>

<pre data-language="ALGOL 60"><code><u>begin</u> <u>integer</u> number of queuing portions, number of empty positions,
      buffer manipulation;
      number of queuing portions:= 0;
      number of empty positions:= N;
      buffer manipulation:= 1;
      <u>parbegin</u>
      producer: <u>begin</u>
              again 1: produce next portion;
                       P(number of empty positions);
                       P(buffer manipulation);
                       add portion to buffer;
                       V(buffer manipulation);
                       V(number of queuing portions); <u>goto</u> again 1 <u>end</u>;
      consumer: <u>begin</u>
              again 2: P(number of queuing portions);
                       P(buffer manipulation);
                       take portion from buffer;
                       V(buffer manipulation) ;
                       V(number of empty positions);
                       process portion taken; <u>goto</u> again 2 <u>end</u>
      <u>parend</u>
<u>end</u></code></pre>

<span id="ewd123-202"></span>

## 5. Cooperation via Status Variables.｜5. 通过状态变量协作

<div class="bilingual-unit"><div lang="en"><p>In sections 4.1 and 4.3 we have illustrated the use of the general semaphore. It proved an adequate tool, be it as implementation of a rather trivial form of interaction. The rules for the consumer are very simple: if there is something in the buffer, consume it. They are of the same simplicity as the behaviour rules of the wage earner who spends all his money as soon as he has been paid and is broke until the next pay day.</p></div><div lang="zh-CN"><p>在第 4.1 和 4.3 节，我们举例说明了一般信号量的用法。它确实是合用的工具，尽管它实现的只是颇为简单的一种交互。消费者的规则很简单：缓冲区里有东西，就把它消费掉。这些规则同那种领到工资就把钱花光、随后一直身无分文地等到下一个发薪日的工薪族的行为规则一样简单。</p></div></div>

<div class="bilingual-unit"><div lang="en"><p>In other words: when a group of cooperating sequential processes have to be constructed and the overall behaviour of these processes combined has to satisfy more elaborate requirements —the community, formed by them, has, as a whole, to be well-behaved in some sense— we can only expect to be able to do so, if the individual processes themselves and the ways in which they can interact will get more refined. We can no longer expect a ready made solution as the general semaphore to do the job. In general, we need the flexibility as can be expressed in a program for a general purpose computer.</p></div><div lang="zh-CN"><p>换句话说，如果我们要构造一组相互协作的顺序进程，而这些进程合在一起的总体行为又必须满足更复杂的要求，即它们组成的共同体作为一个整体，必须在某种意义上行为良好，那么只有把各个进程本身以及它们相互作用的方式设计得更精细些，才有望做到这一点。不能再指望一般信号量这样的现成解法包办一切。一般说来，我们需要的是通用计算机的程序所能表达的那种灵活性。</p></div></div>

<div class="bilingual-unit"><div lang="en"><p>We now have the raw material, we can define the individual processes, they can communicate with each other via the common variables and finally we have the synchronizing primitives. How we can compose from it what we might want is, however, by no means obvious. We must now train ourselves to use the tools, we must develop a style of programming, a style of "parallel programming" I might say.</p></div><div lang="zh-CN"><p>现在我们有了原材料。我们能定义各个进程，它们能通过共享变量彼此通信，最后我们还有了同步原语。然而，怎样用这些材料拼出我们想要的东西，远非显而易见。现在我们必须训练自己使用这些工具，必须发展出一种编程风格，或者可以说，一种“并行程序设计”的风格。</p></div></div>

<div class="bilingual-unit"><div lang="en"><p>In advance I should like to stress two points.</p></div><div lang="zh-CN"><p>我想预先强调两点。</p></div></div>

<div class="bilingual-unit"><div lang="en"><p>We shall be faced with a great amount of freedom. Interaction may imply decisions bearing upon more than one process and it is not always obvious, which of the processes should do it. If we cannot find a guiding priciple (e.g. efficiency considerations), then we must have the courage to impose some rule in the name of clarity.</p></div><div lang="zh-CN"><p>首先，我们将面对很大的自由度。交互可能意味着要作出涉及多个进程的决定，而究竟该由哪个进程来作决定，却并非总是一目了然。要是找不到一条可以遵循的原则（譬如效率上的考虑），我们就必须有勇气为了清晰起见，自己规定一条规则。</p></div></div>

<div class="bilingual-unit"><div lang="en"><p>Secondly, if we are interested in systems that really work, we should be able to convince ourselves and anybody else who takes the trouble to doubt, of the correctness of our constructions. In uniprogramming one is already faced with the task of program verification —a task, the difficulty of which is often underestimated— but there one can hope to debug by testing of the actual program. In our case the system will often have to work under irreproducible circumstances and from field tests we can hardly expect any serious help. The duty of verification should concern us right from the start.</p></div><div lang="zh-CN"><p>其次，倘若我们关心的是确实能工作的系统，我们就应该能够使自己，也使任何肯费心提出疑问的人，确信我们的构造是正确的。在单道程序设计中，人们就已经面临程序验证的任务，而且这个任务的难度常常被低估。不过在那里，人们还可以指望通过测试实际程序来排除错误。在这里，系统往往必须在无法重现的条件下工作，我们几乎不能指望现场测试能帮上多大的忙。从一开始，我们就该把验证的责任放在心上。</p></div></div>

<div class="bilingual-unit"><div lang="en"><p>We shall attack a more complicated example in the hope that this will give us some of the experience which might be used as guiding principle.</p></div><div lang="zh-CN"><p>下面来对付一个更复杂的例子，希望借此获得一些可以用作指导原则的经验。</p></div></div>

<span id="ewd123-210"></span>

### 5.1. An Example of a Priority Rule.｜5.1. 优先规则的一个例子

<div class="bilingual-unit"><div lang="en"><p>In section 4.3 we have used the general semaphore to couple a producer and a consumer via a bounded buffer. The solution given there is extendable to more producers and/or more consumers; it is applicable when the "portion" is at the same time a convenient unit of information, i.e. when we can regard the different portions as all being of the same size.</p></div><div lang="zh-CN"><p>第 4.3 节里，我们用一般信号量把一个生产者和一个消费者通过有界缓冲区连接起来。那里的解法可以推广到多个生产者、多个消费者，或两者都有多个的情形。当“份”本身正好也是一种方便的信息计量单位，即可以把各份信息都看作一样大时，它就适用。</p></div></div>

<div class="bilingual-unit"><div lang="en"><p>In the present problem we consider producers that offer portions of different sizes; we assume the size of these portions to be expressed in portions units. The consumers, again, will process the successive portions from the buffer and will, therefore, have to be able to process portions, the size of which is not given a priori. A maximum portion size, however, will be known.</p></div><div lang="zh-CN"><p>在眼下的问题中，我们考虑的是送来大小不等的各份信息的生产者。我们假定每一份的大小用份量单位表示。消费者仍然依次处理缓冲区中的各份信息，因而必须能处理大小事先不确定的信息。不过，每份信息的大小上限是已知的。</p></div></div>

<div class="bilingual-unit"><div lang="en"><p>The size of the portions is given in information units, we assume also that the maximum capacity of the buffer is given in information units: the question whether the buffer will be able to accomodate the next portion will therefore depend on the size of the portion offered. The requirement, that "adding a portion to" and "taking a portion from the buffer" are still conceivable operations implies that the size of the buffer is not less than the maximum portion size.</p></div><div lang="zh-CN"><p>各份信息的大小用信息单位表示，我们还假定缓冲区的最大容量也用信息单位表示。因此，缓冲区能否容纳下一份信息，就要看送来的那份信息有多大。既然仍要求“向缓冲区添加一份信息”和“从缓冲区取出一份信息”是可以实行的操作，就意味着缓冲区的大小不能小于单份信息的最大尺寸。</p></div></div>

<div class="bilingual-unit"><div lang="en"><p>We have a bounded buffer and therefore a producer may have to wait before it can offer a portion. With fixed size portions this could only occur when the buffer was full to the brim, now it can happen, because free space in the buffer, although present, is insufficient for the portion concerned.</p></div><div lang="zh-CN"><p>由于缓冲区有界，生产者可能得先等一等，才能送出一份信息。各份信息大小固定时，只有在缓冲区满得再也装不下时才会出现这种情况。现在则可能还有空余空间，只是容不下要送来的这一份。</p></div></div>

<div class="bilingual-unit"><div lang="en"><p>Furthermore, when we have more than one producer and one of them is waiting, then the other ones may go on and reach the state that they wish to offer a portion. Such a portion from a next producer may also be too large or it may be smaller and it may fit in the available free space of the buffer.</p></div><div lang="zh-CN"><p>再者，如果生产者不止一个，其中有一个正在等待，其余的仍然可以继续前进，直到自己也想送出一份信息。下一个生产者送来的那一份可能同样太大，也可能小些，恰好能放进缓冲区剩余的空间里。</p></div></div>

<div class="bilingual-unit"><div lang="en"><p>Somewhat arbitrarily, we impose on our solution the requirement, that the producer wishing to offer the larger portion gets priority over the producer wishing to offer the smaller portion to the buffer. (When two or more producers are offering portions that happen to be of the same size, we just don't care.)</p></div><div lang="zh-CN"><p>我们多少有些任意地给解法加上一条要求：想要送入较大一份信息的生产者，优先于想要送入较小一份的生产者。（如果两个或更多生产者所要送来的信息恰巧一样大，那么谁先谁后我们毫不在意。）</p></div></div>

<div class="bilingual-unit"><div lang="en"><p>When a producer has to wait, because the buffer cannot accomodate its portion, no other producers can therefore add their portions until further notice: they cannot when the new portion is larger (for then it will also not fit), they may not when the new portion is smaller, for then they have a lower priority and must leave the buffer for the earlier request.</p></div><div lang="zh-CN"><p>因此，一旦某个生产者因为缓冲区容不下它的那份信息而不得不等待，其他生产者在接到进一步通知以前也就都不能向缓冲区添加信息了。新来的一份若更大，就放不进去，因为同样没有足够的空间。若更小，就不准放进去，因为优先级较低，得把缓冲区让给先前的请求。</p></div></div>

<div class="bilingual-unit"><div lang="en"><p>Suppose at a moment a completely filled buffer and three producers, waiting to offer portions of 1, 2 and 3 units respectively. When a consumer now consumes a five-unit portion, the priority rule implies that the producers with the 2-unit portion and the 3-unit portion respectively will get the opportunity to go on and not the one offering the 1-unit portion. It is <em>not</em> meant to imply, that then the 3-unit portion will actually be offered before the 2-unit portion!</p></div><div lang="zh-CN"><p>假定在某一时刻，缓冲区已完全填满，有三个生产者正在等待，分别要送出大小为 1、2 和 3 个单位的三份信息。若这时一个消费者消费了大小为 5 个单位的一份，按优先规则，获准继续前进的是要送出 2 个和 3 个单位的两个生产者，送出 1 个单位的那个则不在其内。这并不意味着实际送入时，3 个单位的那份一定在 2 个单位的那份之前！</p></div></div>

<div class="bilingual-unit"><div lang="en"><p>We shall now try to introduce so-called "status variables" for the different components of the system, with the aid of which we can characterize the state of the system at any moment. Let us try.</p></div><div lang="zh-CN"><p>现在我们试着为系统的各个组成部分引入所谓的“状态变量”，借助它们来刻画系统在任意时刻的状态。我们来试试看。</p></div></div>

<div class="bilingual-unit"><div lang="en"><p>For each producer we introduce a variable named "<code>desire</code>": this variable will denote the number of buffer units needed for the portion it could not add to the buffer. As this number is always positive, we can attach to "<code>desire</code> = 0" the meaning, that no request from this buffer is pending. Furthermore we shall introduce for each producer a private binary "<code>producer semaphore</code>".</p></div><div lang="zh-CN"><p>对每个生产者，引入一个名为“<code>desire</code>”（需求量）的变量。它表示这个生产者未能加入缓冲区的那份信息所需的缓冲区单位数。由于这个数总是正的，我们可以让“<code>desire = 0</code>”表示没有从这个缓冲区发出的请求尚待满足。此外，还为每个生产者引入一个私有的二元“<code>producer semaphore</code>”（生产者信号量）。</p></div></div>

<div class="bilingual-unit"><div lang="en"><p>For the buffer we introduce the binary semaphore "<code>bufman</code>", which takes care of the mutual exclusion of buffer manipulations in the widest sense (i.e. not only the adding to and taking from the buffer, but also inspection and modification of the status variables concerned.)</p></div><div lang="zh-CN"><p>对缓冲区，引入一个名为“<code>bufman</code>”的二元信号量。它负责保证最广义的缓冲区操作互斥，即除了放入和取出之外，还包括查看和修改有关状态变量。</p></div></div>

<div class="bilingual-unit"><div lang="en"><p>Next we need a mechanism to signal the presence of a next portion to the consumers. As soon as a next portion is in the buffer, it can be consumed and as we do not care, which of the consumers takes it, we can hope, that a general semaphore "<code>number of queuing portions</code>" will do the job. (Note, that it counts portions queuing in the buffer and not number of filled information units in the buffer.)</p></div><div lang="zh-CN"><p>接着需要一种机制，把下一份信息已经到达的情况通知消费者。只要缓冲区里有了下一份信息，它就可以被消费。既然我们并不在意究竟由哪个消费者取走它，就有理由期望一般信号量“<code>number of queuing portions</code>”能够胜任。（注意，它数的是缓冲区里排队的信息有多少份，并非缓冲区里已占用的信息单位有多少个。）</p></div></div>

<div class="bilingual-unit"><div lang="en"><p>Freecoming buffer space must be signalled back to the producers, but the possible consequences of free coming buffer space are more intricate and we cannot expect that a general semaphore will be adequate. Tentatively we introduce an integer status variable "<code>number of free buffer units</code>". Note, that this variable counts units and not portions.</p></div><div lang="zh-CN"><p>缓冲区里腾出了空间，必须回过头去通知生产者。但是腾出空间可能引起的后果更为复杂，不能指望用一个一般信号量就能对付。我们暂且引入一个整数型状态变量“<code>number of free buffer units</code>”（空闲缓冲区单位数）。请注意，这个变量计的是单位数，不是份数。</p></div></div>

<div class="bilingual-unit"><div lang="en"><p><u>Remark</u>. The value of "<code>number of free buffer units</code>" will at most be equal to the size of the buffer diminished by the total size of the portions counted in "<code>number of queuing portions</code>", but it may be less! I refer to the program given in section 4.3; there the sum</p></div><div lang="zh-CN"><p>注。“<code>number of free buffer units</code>”的值，至多等于缓冲区的容量减去“<code>number of queuing portions</code>”所计入的各份信息的大小之和，但也可能更小！请回顾第 4.3 节给出的程序。在那里，下列两项之和</p></div></div>

<p><code>number of queuing portions + number of empty positions</code></p>

<div class="bilingual-unit"><div lang="en"><p>is initially (and usually) = <var style="font-style:normal">N</var>, but it may be = <var style="font-style:normal">N</var> -1, because the P-operation on one of the semaphores always precedes the V-operation on the other. (Verify, that in the program of section 4.3 the sum can even be = <var style="font-style:normal">N</var> - 2 and that this value can even be lower, when we have more producers and/or consumers.) Here we may expect the same phenomenon: the semaphore "<code>number of queuing portions</code>" will count the portions actually and completely filled and still unnoticed by the consumers, "<code>number of free buffer units</code>" will count the completely free, unallocated units in the buffer. But the units which have been reserved for filling, which have been granted to a (waiting) producer, without already being filled, will not be counted in either of them,</p></div><div lang="zh-CN"><p>在最初（通常也一样）等于 N，却可能等于 N − 1，因为对其中一个信号量的 P 操作总是先于对另一个信号量的 V 操作。（请验证，第 4.3 节的程序中，这个和甚至可能等于 N − 2；如果有多个生产者或消费者，或两者都有多个，这个值还可能更低。）这里也可以预期同样的现象。信号量“<code>number of queuing portions</code>”数的是实际已经完整填入、而消费者还未曾注意到的份数，“<code>number of free buffer units</code>”数的是缓冲区中完全空闲、尚未分配的单位数。那些已预留出来供填入之用、已分给某个（等待中的）生产者却尚未填入的单位，两边都没有计入。</p></div></div>

<div class="bilingual-unit"><div lang="en"><p>Finally we introduce the integer "<code>buffer blocking</code>", the value of which equals the number of quantities "<code>desire</code>"? that are positive. Obviously, this variable is superfluous; it has been introduced as a recognition of one of our earlier remarks, that as soon as one of the desires is positive, no further additions to the buffer can be made, until further notice. At the same time this variable may act as a warning to the consumers, that such a "further notice" is wanted.</p></div><div lang="zh-CN"><p>最后，引入一个整数变量“<code>buffer blocking</code>”，它的值等于取正值的“<code>desire</code>”的个数。显然，这个变量是多余的。引入它是为了体现前面提过的一点：只要有一个需求量为正，在接到进一步通知前，就不能再往缓冲区里添加信息。同时，这个变量也可以提醒消费者，眼下正有人等着这样的“进一步通知”。</p></div></div>

<div class="bilingual-unit"><div lang="en"><p>We now propose the following program, written for <var style="font-style:normal">N</var> producers and <var style="font-style:normal">M</var> consumers. ("<code>N</code>", "<code>M</code>", "<code>Buffer size</code>" and all that concerns the buffer is assumed to be declared in the surroundings of this program.)</p></div><div lang="zh-CN"><p>现在我们提出如下程序，供 N 个生产者和 M 个消费者使用。（假定“N”“M”“<code>Buffer size</code>”以及一切与缓冲区有关的量都已在程序的外部环境中声明。）</p></div></div>

<pre data-language="ALGOL 60"><code><u>begin</u> <u>integer</u> <u>array</u> desire, producer semaphore [1 : N];
      <u>integer</u> number of queuing portions, number of free buffer units,
              buffer blocking, bufman, loop;
      <u>for</u> loop:= 1 <u>step</u> 1 <u>until</u> N <u>do</u>
           <u>begin</u> desire[loop]:= 0; producer semaphore[loop]:= 0 <u>end</u>;
      number of queuing portions:= 0;
      number of free buffer units:= Buffer size;
      buffer blocking:= 0; bufman:= 1;
      <u>parbegin</u>
      producer 1: <u>begin</u>.........................<u>end</u>;
                    .
                    .
                    .
                    .
                    .
      producer n: <u>begin</u> <u>integer</u> portion size;
              again n: produce next portion <u>and</u> set portion size;
                       P(bufman);
                       <u>if</u> buffer blocking = 0 <u>and</u>
                             number of free buffer units ≥ portion size
                                 <u>then</u>
                          number of free buffer units:=
                             number of free buffer units - portion size
                                        <u>else</u>
                          <u>begin</u> buffer blocking:= buffer blocking - 1;
                                desire[n]:= portion size; V(bufman);
                                P(producer semaphore[n]); P(bufman) <u>end</u>;
                          add portion to buffer; V(bufman);
                          V(number of queuing portions); <u>goto</u> again n
                  <u>end</u>;
                   .
                   .
                   .
      producer N: <u>begin</u>.................<u>end</u>;
      consumer 1: <u>begin</u>.................<u>end</u>;
                    .
                    .
                    .
      consumer m: <u>begin</u> <u>integer</u> portion size, n, max, nmax;
               again m: P(number of queuing portions); P(bufman);
                        take portion from buffer <u>and</u> set portion size;
                        number of free buffer units:=
                            number of free buffer units + portion size;
               test:    <u>if</u> buffer blocking &gt; 0 <u>then</u>
                        <u>begin</u> max:= 0;
                              <u>for</u> n:= 1 <u>step</u> 1 <u>until</u> N <u>do</u>
                              <u>begin</u> <u>if</u> max &lt; desire[n] <u>then</u>
                                <u>begin</u> max:= desire[n]; nmax:= n <u>end</u> <u>end</u>;
                              <u>if</u> max ≤ number of free buffer units <u>then</u>
                              <u>begin</u> number of free buffer units:=
                                       number of free buffer units - max;
                                    desire[nmax]:= 0;
                                    buffer blocking:= buffer blocking - 1;
                                    V(producer semaphore[nmax]); <u>goto</u> test
                              <u>end</u>
                        <u>end</u>;
                        V(bufman); process portion taken; <u>goto</u> again m
                  <u>end</u>;
                   .
                   .
                   .
      consumer M: <u>begin</u>.................<u>end</u>
      <u>parend</u>
<u>end</u></code></pre>

<div class="bilingual-unit"><div lang="en"><p>In the outermost block the common variables are declared and initialized; I hope -and trust that this part of the program presents no difficulties to the reader that has followed me until here.</p></div><div lang="zh-CN"><p>最外层程序块声明了各个共享变量，并赋给它们初值。对一路读到这里的读者，我希望也相信，这部分程序不会有什么难处。</p></div></div>

<div class="bilingual-unit"><div lang="en"><p>Let us first try to understand the behaviour of the producer. When it wishes to add a new portion to the buffer, there are essentially two cases: either it can do so directly, or not. It can add directly under the combined condition:</p></div><div lang="zh-CN"><p>先试着弄清生产者的行为。它想往缓冲区里加入新的一份信息时，基本上有两种情况：能够直接加入，或不能直接加入。能直接加入的条件是以下两项同时成立。</p></div></div>

<pre data-language="ALGOL 60"><code>buffer blocking = 0 <u>and</u>
number of free buffer units ≥ portion size;</code></pre>

<div class="bilingual-unit"><div lang="en"><p>if so, it will decrease "number of free buffer units" and —dynamically speaking in the same critical section— it will add the portion to the buffer. The two following V-operations (the order of which is immaterial) close the critical section and signal the presence of the next portion to the combined consumers. If it cannot add directly, i.e. if (either)</p></div><div lang="zh-CN"><p>若条件满足，生产者就把“<code>number of free buffer units</code>”减去相应的数目，并且（从执行过程上说，仍在同一个临界区内）把这份信息加入缓冲区。接着的两次 V 操作（先后次序无关紧要）结束临界区，并把下一份信息已到达的情况通知全体消费者。若不能直接加入，即以下任意一个条件成立</p></div></div>

<div class="bilingual-unit"><div lang="en"><p>"<code>buffer blocking</code> &gt; 0 <u>or</u><br><code>number of free buffer units</code> &lt; <code>portion size</code>"</p></div><div lang="zh-CN"><p>缓冲区处于阻塞状态（buffer blocking &gt; 0），或空闲缓冲区单位数小于这一份的大小。</p></div></div>

<div class="bilingual-unit"><div lang="en"><p>(or both), then the producer decides to wait, "to go to sleep", and delegates to the combined consumers the task to wake it up again in due time. The fact that it is waiting is coded by "<code>desire[n]</code> &gt; 0", "<code>buffer blocking</code>" is increased by 1 accordingly. After all clerical operations on the common variables have been carried out, the critical section is left (by "<code>V(bufman)</code>") and the producer initiates a P-operation on its private semaphore. When it has completed this P-operation, it reenters the critical section, merges dynamically with the first case and adds the portion to the buffer. (See also the consumer in the second program of section 4.2, where we have already met the cutting open of a critical section.) Note that in the case of waiting, the producer has skipped the decrease of "<code>number of free buffer units</code>". Note also, that the producer initiates the P-operation on its private semaphore at a moment, that the latter may already be = 1, i.e. this P-operation, again, is only a potential delay.</p></div><div lang="zh-CN"><p>（也可能两者都成立），那么生产者便决定等待，即“睡觉”，把适时唤醒自己的任务委托给全体消费者。它正在等待这一事实用“<code>desire[n] &gt; 0</code>”来表示，“<code>buffer blocking</code>”也相应地增加 1。对共享变量的各项记账操作做完以后，生产者便退出临界区（执行 V(bufman)），并在自己的私有信号量上发起一次 P 操作。这次 P 操作完成后，它重新进入临界区，在执行过程中与第一种情况汇合，把这份信息加入缓冲区。（另见第 4.2 节第二个程序里的消费者。我们在那里已经见过把临界区从中切开的做法。）注意，在需要等待的情况下，生产者跳过了减少“<code>number of free buffer units</code>”这一步。还要注意，生产者在私有信号量上发起 P 操作时，该信号量的值可能已经等于 1。也就是说，这个 P 操作同样只是有可能引起延迟。</p></div></div>

<div class="bilingual-unit"><div lang="en"><p>Let us now inspect, whether the combined consumers fulfill the tasks delegated to them. The presence of a next portion is correctly signalled to them via the general semaphore "<code>number of queuing portions</code>" and as the P-operation on it occurs outside any critical section, there is no danger of consumers not initiating it. After this P-operation, the consumer enters its critical section, takes a portion and increases the number of free buffer units. If "<code>buffer blocking</code> = 0" holds, the following compound statement is skipped completely and the critical section is left immediately; this is correct, for "<code>buffer blocking</code> = 0" means that none of the quantities "<code>desire</code>" is positive, i.e. that none of the producers is waiting for the free space just created in the buffer. If, however, it finds "<code>buffer blocking</code> &gt; 0", it knows that at least one of the producers has gone to sleep and it will inspect, whether one or more producers have to be woken up. It looks for the maximum value of "<code>desire</code>". If this is not too large, it decides, that the corresponding producer has to go on. This decision has three effects:</p></div><div lang="zh-CN"><p>现在来检查全体消费者有没有完成委托给它们的任务。一般信号量“<code>number of queuing portions</code>”正确地向它们发出了下一份信息已到达的信号，而且由于对它的 P 操作发生在一切临界区之外，消费者不会面临无法发起这个操作的危险。完成 P 操作后，消费者进入临界区，取走一份信息，增加空闲缓冲区单位数。若“<code>buffer blocking = 0</code>”成立，就把接下来的整个复合语句跳过去，立即退出临界区。这样做是正确的，因为“<code>buffer blocking = 0</code>”意味着所有“<code>desire</code>”都不为正，也就是说，没有生产者在等待刚刚腾出的这块空间。如果发现“<code>buffer blocking &gt; 0</code>”，消费者就知道至少有一个生产者已睡着，于是要检查是否有一个或多个生产者需要唤醒。它查找“<code>desire</code>”的最大值。如果这个值不太大，就决定让对应的生产者继续前进。这项决定有三个后果。</p></div></div>

<div class="bilingual-unit"><div lang="en"><p>the "number of free buffer units" is decreased by the number of units desired. Thus we guarantee that the same free space in the buffer cannot be granted to more than one producer. Furthermore this decrease is in accordance with the producer behaviour.</p></div><div lang="zh-CN"><p>从“<code>number of free buffer units</code>”中减去所需的单位数。这样就能保证，缓冲区中同一块空闲空间不会分给一个以上的生产者。此外，这一减法也正好与生产者的行为相配合。</p></div></div>

<div class="bilingual-unit"><div lang="en"><p>"desire" of the producer in question is set to zero; this is correct, for its request has now been granted; buffer blocking is decreased by 1 accordingly.</p></div><div lang="zh-CN"><p>把有关生产者的“<code>desire</code>”置零。这是正确的，因为它的请求现在已获满足。相应地，“<code>buffer blocking</code>”减 1。</p></div></div>

<div class="bilingual-unit"><div lang="en"><p>a V-operation on the producer semaphore concerned wakes the sleeping producer.</p></div><div lang="zh-CN"><p>对有关生产者的信号量执行一次 V 操作，唤醒睡着的生产者。</p></div></div>

<div class="bilingual-unit"><div lang="en"><p>After that, control of the consumer returns to "<code>test</code>" to inspect, whether more sleeping producers should be woken up. The inspection process can end in one of two ways: either there are no sleeping producers anymore ("<code>buffer blocking</code> = 0) or there are still sleeping processes, but the free space is insufficient to accommodate the maximum desire. The final value of "<code>buffer blocking</code>" is correct in both cases. After the waking up of the producers is done, the critical section is left.</p></div><div lang="zh-CN"><p>此后，消费者的控制回到“<code>test</code>”，检查是否还要唤醒更多睡着的生产者。检查可以在两种情况下结束：或者已没有睡着的生产者（“<code>buffer blocking = 0</code>”），或者还有进程睡着，可是空闲空间不足以容纳最大的需求量。在这两种情况下，“<code>buffer blocking</code>”的最终值都是正确的。唤醒生产者的工作做完后，就退出临界区。</p></div></div>

<span id="ewd123-241"></span>

### 5.2. An Example of Conversations.｜5.2. 一个会话的例子

<div class="bilingual-unit"><div lang="en"><p>In this section we shall discuss a more complicated example, in which one of the cooperating processes is not a machine but a human being, the "operator".</p></div><div lang="zh-CN"><p>本节要讨论一个比较复杂的例子，其中有一个参加协作的进程是人，即“操作员”，其余的才是机器。</p></div></div>

<div class="bilingual-unit"><div lang="en"><p>The operator is connected with the processes via a so-called "semi-duplex channel" (say "telex connection"). It is called a duplex channel because it conveys information in either direction: the operator can use a keyboard to type in a message for the processes, the processes can use the teleprinter to type out a message for the operator. It is called a semi-duplex channel, because it can only transmit information in one direction at a time.</p></div><div lang="zh-CN"><p>操作员通过一条所谓的“半双工通道”（譬如电传打字线路）同各进程相连。之所以称为双工通道，是因为它可以向两个方向传递信息。操作员可以用键盘打进一条消息给进程，进程也可以用电传打字机打出一条消息给操作员。之所以说是半双工通道，是因为在同一时刻它只能朝一个方向传送信息。</p></div></div>

<div class="bilingual-unit"><div lang="en"><p>Let us now consider the requirements to the total construction. (I admit, that they are somewhat simplified. I hope, that they are sufficiently complicated to pose to us a real problem, yet sufficiently simple as not to drown the basic pattern of our solution in a host of inessential details. The trees should not prevent us from seeing the forest!)</p></div><div lang="zh-CN"><p>现在来考虑对整个构造提出的要求。（我承认，这些要求作了些简化。我希望它们既复杂到足以给我们提出一个真正的问题，又简单到不致让一大堆无关紧要的细节淹没我们的基本解法。可别让一棵棵树挡住了整片森林！）</p></div></div>

<div class="bilingual-unit"><div lang="en"><p>We have <var style="font-style:normal">N</var> identical processes (numbered from 1 through <var style="font-style:normal">N</var>) and essentially they can ask a single question, called "Q1", meaning "How shall I go on?", to which the operator may give one of two possible answers, called "A1" and "A2". We assume, that the operator must know, which of the processes is asking the question —as his answer might depend on this knowledge— and we therefore specify, that the <var style="font-style:normal">i</var>-th process identifies itself when posing the question; we indicate this by saying that it transmits the question "Q1(<var style="font-style:normal">i</var>)". In a sense this is a consequence of the fact, that all <var style="font-style:normal">N</var> processes use the same communication channel.</p></div><div lang="zh-CN"><p>我们有 N 个相同的进程（编号从 1 到 N）。它们基本上只会提一个问题，叫作“<code>Q1</code>”，意思是“我该怎样继续下去？”操作员可以给出两个可能的答案之一，分别叫作“<code>A1</code>”和“<code>A2</code>”。我们假定，操作员必须知道是哪个进程在提问，因为他的回答可能取决于这一点。因此规定，第 i 个进程在提问时要表明自己的身份。我们用它发送问题“<code>Q1(i)</code>”来表示这一点。从某种意义上说，这是全部 N 个进程使用同一条通信通道的结果。</p></div></div>

<div class="bilingual-unit"><div lang="en"><p>A next consequence of this channel sharing between the different processes is that no two processes can ask their question simultaneously: behind the scenes some form of mutual exclusion must see to this. If only Q1-questions are mutually exclusive, the operator may meet the following situation: a question —say "Q1(3)"— is posed, but before he has decided how to answer it, a next question —say "Q1(7)"— is put to him. Then the single answer "A1" is no longer sufficient, because now it is no longer clear, whether this answer is intended for "process 7" or for "process 3". This could be overcome by adding to the answers the identification of the process concerned, say, "A1(<var style="font-style:normal">i</var>)" and "A2(<var style="font-style:normal">i</var>)" with the appropriate value of <var style="font-style:normal">i</var>.</p></div><div lang="zh-CN"><p>各进程共享这条通道的另一个后果，是不能有两个进程同时提问。幕后必须有某种互斥安排保证这一点。若要求互斥的仅仅是 Q1 提问，那么操作员可能遇到这样的情况：一个问题，譬如“<code>Q1(3)</code>”，已经提了出来，可他还没有决定怎样回答，又有人向他提出了下一个问题，譬如“<code>Q1(7)</code>”。这时仅答一声“<code>A1</code>”就不够了，因为已经弄不清这个答案是给“进程 7”还是给“进程 3”的。一个办法是在答案中加上有关进程的标识，譬如“<code>A1(i)</code>”和“<code>A2(i)</code>”，并给 i 取相应的值。</p></div></div>

<div class="bilingual-unit"><div lang="en"><p>But this is only one way of doing it: an alternative solution is to make the question, followed by its answer, together a critical occurence: it relieves the operator from the task to identify the process and we therefore select the latter arrangement. So we stick to the answers "A1" and "A2". We have two kinds of conversations "Q1(<var style="font-style:normal">i</var>), A1" and "Q1(<var style="font-style:normal">i</var>), A2" and the next conversation can only be initiated when the previous one has been completed.</p></div><div lang="zh-CN"><p>不过这只是一种办法。另一种解法是把提问和随后的回答合起来当作一次临界事件。这样就免去了操作员标明进程身份的麻烦，因此我们选择后一种安排。于是答案仍用“<code>A1</code>”和“<code>A2</code>”。我们有两种会话，“<code>Q1(i), A1</code>”和“<code>Q1(i), A2</code>”。只有前一场会话结束，才能开始下一场。</p></div></div>

<div class="bilingual-unit"><div lang="en"><p>We shall now complicate the requirements threefold.</p></div><div lang="zh-CN"><p>现在我们从三个方面把要求变得复杂一些。</p></div></div>

<div class="bilingual-unit"><div lang="en"><p>Firstly, the individual processes may wish to use the communication channel for single-shot messages —"M(<var style="font-style:normal">i</var>)" say— which do not require any answer from the operator.</p></div><div lang="zh-CN"><p>第一，各个进程可能还想用通信通道发送一次性的消息，姑且记作“M(i)”，这种消息无须操作员作任何回答。</p></div></div>

<div class="bilingual-unit"><div lang="en"><p>Secondly, we wish to give the operator the possibility to postpone an answer. Of course, he can do so by just not answering, but this would have the undesirable effect, that the communication channel remains blocked for the other <var style="font-style:normal">N</var>-1 processes. We introduce a next answer "A3", meaning: "The channel becomes free again, but the conversation with the process concerned remains unfinished." Obviously, the operator must have the opportunity to reopen the conversation again. He can do so via "A4(<var style="font-style:normal">i</var>)" or "A5(<var style="font-style:normal">i</var>)", where "<var style="font-style:normal">i</var>" runs from 1 through <var style="font-style:normal">N</var> and identifies the process concerned, where "A4" indicates that the process should continue in the same way as after "A1", while "A5" prescribes the reaction as to "A2". Possible forms of conversation are now:<br>a) "Q1(<var style="font-style:normal">i</var>), A1"<br>b) "Q1(<var style="font-style:normal">i</var>), A2"<br>c) "Q1(<var style="font-style:normal">i</var>), A3" - - - "A4(<var style="font-style:normal">i</var>)"<br>d) "Q1(<var style="font-style:normal">i</var>), A3" - - - "A5(<var style="font-style:normal">i</var>)"<br>As far as process <var style="font-style:normal">i</var> is concerned a) is equivalent with c) and b) is equivalent with d).</p></div><div lang="zh-CN"><p>第二，希望操作员可以推迟回答。当然，他只要不回答就可以这么做，但这样会有一个不受欢迎的后果：通信通道会一直被占着，其他 N − 1 个进程都无法使用。我们再引入一个答案“<code>A3</code>”，意思是：“通道重新空出来了，但同有关进程的会话尚未结束。”显然，操作员必须有机会重新接续这场会话。他可以用“<code>A4(i)</code>”或“<code>A5(i)</code>”来做到这一点。这里的 i 取值从 1 到 N，用来标识有关进程。“<code>A4</code>”表示进程应当按收到“<code>A1</code>”后的方式继续执行，“<code>A5</code>”则规定它作出与收到“<code>A2</code>”时相同的反应。现在可能的会话形式有：<br>a）“<code>Q1(i), A1</code>”<br>b）“<code>Q1(i), A2</code>”<br>c）“<code>Q1(i), A3</code>” - - - “<code>A4(i)</code>”<br>d）“<code>Q1(i), A3</code>” - - - “<code>A5(i)</code>”<br>就进程 i 而言，a）与 c）等价，b）与 d）等价。</p></div></div>

<div class="bilingual-unit"><div lang="en"><p>The second requirement has a profound influence: without it —i.e. only<br>"A1" and "A2" permissible answers— the process of incoming message interpretation can always be subordinate to one of the <var style="font-style:normal">N</var> processes, viz. the one, that has put the question: this can wait for an answer and can act accordingly. We do not know beforehand, however, when the message "A4(<var style="font-style:normal">i</var>)" or "A5(<var style="font-style:normal">i</var>)" comes and we cannot delegate the interpretation of it to the <var style="font-style:normal">i</var>-th process, because the discovery that this incoming message is concerned with the <var style="font-style:normal">i</var>-th process is part of the message interpretation itself!</p></div><div lang="zh-CN"><p>第二条要求影响深远。没有这一条，即只允许回答“<code>A1</code>”和“<code>A2</code>”时，解释传入消息的工作总可以从属于 N 个进程中的某一个，也就是刚才提出问题的那个进程。它可以等着回答，随后照办。可是我们事先并不知道消息“<code>A4(i)</code>”或“<code>A5(i)</code>”会在什么时候到来，也不能把解释消息的工作委托给第 i 个进程，因为判明这条传入消息涉及第 i 个进程，本身就是解释消息这项工作的一部分！</p></div></div>

<div class="bilingual-unit"><div lang="en"><p>Thirdly, A4-and A5-messages must have priority over Q1- and M-messages, i.e. while the communication channel is occupied (in a Q1-or M-message), processes might reach the state, that they want to use the channel, but also the operator might come to this conclusion. As soon as the channel becomes available, we wish, that the operator can use it and that it won't be snatched away by one of the processes. This implies that the operator has a means to express this desire —a rudimentary form of input— even if the channel itself is engaged in output.</p></div><div lang="zh-CN"><p>第三，A4 和 A5 消息必须优先于 Q1 和 M 消息。也就是说，在通信通道被一个 Q1 问题或一条 M 消息占用期间，某些进程可能发展到想用通道的地步，操作员也可能有此需要。我们希望通道一旦可用，操作员就能用上，不能让哪个进程抢了去。这意味着，即使通道本身正在输出，操作员也有办法表达这个愿望，即进行一种最起码的输入。</p></div></div>

<div class="bilingual-unit"><div lang="en"><p>We assume that</p></div><div lang="zh-CN"><p>我们作如下假定。</p></div></div>

<div class="bilingual-unit"><div lang="en"><p>a) the operator can give externally a</p></div><div lang="zh-CN"><p>a）操作员可以从外部发出一次</p></div></div>

<p><code>V(incoming message)</code>,</p>

<div class="bilingual-unit"><div lang="en"><p>which he can use to announce a message (A1, A2, A3, A4, or A5)</p></div><div lang="zh-CN"><p>借此预告一条消息（A1、A2、A3、A4 或 A5）。</p></div></div>

<div class="bilingual-unit"><div lang="en"><p>b) can detect by the machines reaction, whether the message is accepted or ignored.</p></div><div lang="zh-CN"><p>b）他可以根据机器的反应判断消息是被接受了，还是被忽略了。</p></div></div>

<div class="bilingual-unit"><div lang="en"><p>Remark. The situation is not unlike the school teacher shouting "Now children, listen!". If this is regarded as a normal message, it is nonsensical: either the children are listening and it is therefore superfluous, or they are not listening, and therefore they do not hear it. It is, in fact a kind of "meta-message", which only tells, that a normal message is coming and which should also penetrate if the children are not listening (talking, for instance).</p></div><div lang="zh-CN"><p>注。这种情况颇像教师在课堂上喊：“孩子们，现在听我说！”如果把它当作一条普通消息，那就毫无道理了。孩子们要么已经在听，这句话就是多余的；要么没有在听，那他们就听不见这句话。其实这是一种“元消息”，它只告诉人们马上有一条普通消息要来，而且即使孩子们没有在听（譬如在说话），它也应该能传到他们耳朵里。</p></div></div>

<div class="bilingual-unit"><div lang="en"><p>This priority rule may make the communication channel reserved for an announced A4 - or A5 message. By the time that the operator gets the opportunity to give it, the situation or his mood may have changed, and therefore we extend the list of answers with "A6" —the dummy opening— which enables the operator to withhold, upon further consideration, the A4 or A5.</p></div><div lang="zh-CN"><p>这条优先规则可能使通信通道被预留给一条预告过的 A4 或 A5 消息。然而等操作员有机会发出它时，情况或者他的心情也许已经变了。因此我们在答案清单里再添上“<code>A6</code>”，即一次空的开场。它让操作员在重新考虑之后，可以不发原先打算发的 A4 或 A5。</p></div></div>

<div class="bilingual-unit"><div lang="en"><p>A final feature of the message interpreter is the applicability test. The operator is a human being and we may be sure that he will make mistakes. The states of the message interpreter are such that at any moment, not all incoming messages are applicable; when a message has been rejected as non-applicable, the interpreter should return to such a state that the operator can now give the correct version.</p></div><div lang="zh-CN"><p>消息解释器的最后一个特性是适用性检查。操作员是人，我们可以断定他会出错。消息解释器有不同的状态，使得在任一时刻，并非所有传入消息都适用。若一条消息因不适用而遭拒绝，解释器应回到这样一种状态，让操作员现在可以给出正确的消息。</p></div></div>

<div class="bilingual-unit"><div lang="en"><p>Our attack will be along the following lines:<br>1)    Besides the <var style="font-style:normal">N</var> processes we introduce another process, called "message interpreter"; this is done because it is difficult to make the interpretation of the messages "A4", "A5" and "A6" subordinate to one of the <var style="font-style:normal">N</var> processes.<br>2)    Interpretation of a message always implies, besides the message itself, a state of the interpreter. (In the trivial case this is a constant state, viz. the willingness to understand the message.) We have seen that not all incoming messages are always acceptable, so our message interpreter will be in different states. We shall code them via the (common) state variable "<code>comvar</code>". The private semaphore, which can delay the action of the message interpreter, is the semaphore "<code>incoming message</code>", already mentioned.<br>3)    For the <var style="font-style:normal">N</var> processes we shall introduce an array "<var style="font-style:normal">procsem</var>" of private semaphores and an array "<code>procvar</code>" of state variables, through which the the different processes can communicate with each other, with the message interpreter and vice versa.<br>4)    Finally we introduce a single binary semaphore "<code>mutex</code>" which caters for the mutual exclusion during inspection and/or modification of the common variables.<br>5)    We shall use the binary semaphore "<code>mutex</code>" only for the purpose just described and never, say, will "<code>mutex</code> = 0" be used to code, that the channel is occupied. Such a convention would be a dead alley in the sense that the technique used would fall into pieces as soon as the <var style="font-style:normal">N</var> processes would have two channels (and two operators) at their disposal. We aim to make the critical sections, governed by "<code>mutex</code>" rather short and we won't shed a tear if some critical section is shorter than necessary.</p></div><div lang="zh-CN"><p>我们准备沿着以下思路来解决问题。<br>1）除 N 个进程外，再引入一个叫作“消息解释器”的进程。这样做是因为对“<code>A4</code>”“<code>A5</code>”“<code>A6</code>”这些消息的解释很难从属于那 N 个进程中的某一个。<br>2）解释一条消息，除消息本身以外，总还涉及解释器所处的某个状态。（在最简单的情形下，这个状态是恒定的，即随时准备理解消息。）我们已经看到，并非所有传入消息在任何时候都可以接受，因此消息解释器会处在不同状态。我们用一个（共享的）状态变量“<code>comvar</code>”给这些状态编码。能使消息解释器推迟行动的私有信号量，就是前面提过的“<code>incoming message</code>”。<br>3）为那 N 个进程引入一个私有信号量数组“<code>procsem</code>”和一个状态变量数组“<code>procvar</code>”。通过它们，各进程可以彼此通信，也可以同消息解释器双向通信。<br>4）最后，引入一个二元信号量“<code>mutex</code>”，在查看或修改共享变量时保证互斥。<br>5）二元信号量“<code>mutex</code>”只用于刚才所说的目的。例如，决不用“<code>mutex = 0</code>”表示通道正在被占用。那样的约定会走进死胡同，因为一旦那 N 个进程有两条通道（以及两名操作员）可用，这个办法就会全盘瓦解。我们打算把受“<code>mutex</code>”管辖的临界区做得相当短。某个临界区若比必要的长度还短，我们也不会为此掉一滴眼泪。</p></div></div>

<div class="bilingual-unit"><div lang="en"><p>Well, the above five points, articles of faith, I might say, are of some help and I hope that in view of our previous experiences they seem a set of reasonable principles. I do one part of my job if I present a solution along the lines just given and show that it is correct. I would do a better job if I could show as well, how such a solution is found. Admittedly by trial and error, but even so, we could try to make the then prevailing guiding principle (in mathematics usually called "The feeling of the genius") somewhat more explicit. For we are still faced with problems:<br>a)    what structure should we give to the <var style="font-style:normal">N</var> + 1 processes?<br>b)    what states should we introduce (i.e. how many possible values should the state variables have and what should be their meanings)?</p></div><div lang="zh-CN"><p>好了，上面五点，或者我可以称之为五条信条，多少能帮上点忙。我希望从我们已有的经验来看，这一组原则还算合情合理。如果我能沿着刚才说的思路给出一个解法，并说明它是正确的，那就算尽到了我的一部分责任。要是还能说明这样的解法是怎样找出来的，我的工作就做得更好了。诚然，靠的是反复试错。即便如此，我们也可以设法把当时起作用的指导原则（在数学上通常称作“天才的直觉”）说得更明确些。因为我们仍面临着这样的问题：<br>a）该给这 N + 1 个进程安排什么结构？<br>b）该引入哪些状态（也就是说，各状态变量应有多少个可能值，各是什么含义）？</p></div></div>

<div class="bilingual-unit"><div lang="en"><p>The problem (both in constructing and in presenting the solution) is, that the two points just mentioned are interdependent. For the values of the state variables have only an unambiguous, describable meaning, when "<code>mutex</code> = 1" holds, i.e. none of the processes is inside a critical section, in which they are subject to change. In other words: the conditions under which the meaning of the state variable values should be applicable is only known, when the programs are finished, but we can only make the programs if we know what inspections of and operations on the state variables are to be performed. In my experience one starts with a rough picture of both programs and state variables, one then starts to enumerate the different states and then tries to build the programs. Then two different things may happen: either one finds that one has introduced too many states or one finds that —having overlooked a need for cutting a critical section into parts— one has not introduced enough of them. One modifies the states and then the program and with luck and care the design process converges. Usually I found myself content with a working solution and I did not bother to minimize the number of states introduced.</p></div><div lang="zh-CN"><p>无论在构造还是在介绍解法时，困难都在于刚才提到的两点彼此依赖。只有“<code>mutex = 1</code>”成立，即没有进程处在可能改变状态变量的临界区里时，状态变量的值才有可以毫不含糊地说清楚的含义。换句话说，要等程序写完，才知道状态变量各个取值的含义应当在什么条件下适用。可是，要写程序又得知道该对状态变量作哪些检查和操作。以我的经验，开始时对程序和状态变量都先有个粗略的设想，然后着手逐一列出不同的状态，再来试着构造程序。接下来可能发生两种情况：要么发现引入的状态太多，要么发现先前没有想到某个临界区需要切成几段，因而引入的状态不够。于是先改状态，再改程序。只要有几分运气，再加上小心谨慎，设计过程就能收敛。通常我有了一个行得通的解法就满足了，并不费心去把引入的状态数减到最少。</p></div></div>

<div class="bilingual-unit"><div lang="en"><p>In my experience it is easier to conceive first the states (being statically interpretable) and then the programs. In conceiving the states we have to bear three points in mind.</p></div><div lang="zh-CN"><p>以我的经验，先构思状态（它们可以静态地解释），再构思程序，比较容易。构思状态时，有三点必须记在心上。</p></div></div>

<div class="bilingual-unit"><div lang="en"><p>a)    State variables should have a meaning when <code>mutex</code> is = 0; on the other hand a process must leave the critical section before it starts to wait for a private semaphore. We must be very keen on all those points where a process may have to wait for something more complicated than permission to complete "<code>P(mutex)</code>",</p></div><div lang="zh-CN"><p>a）当 mutex 等于 0 时，状态变量应该有意义。另一方面，一个进程在开始等待私有信号量之前，必须先退出临界区。对所有可能需要等待的地方，我们必须格外留意，尤其当进程所等的比获准完成“P(mutex)”更为复杂时。</p></div></div>

<div class="bilingual-unit"><div lang="en"><p>b)    The combined state variables specify the total state of the system. Nevertheless it helps a great deal if we can regard some state variable as "belonging to that and that process". If some aspect of the total state increases linearly with <var style="font-style:normal">N</var>, it is easier to conceive that part as equally divided among the <var style="font-style:normal">N</var> processes.</p></div><div lang="zh-CN"><p>b）全体状态变量合在一起规定了系统的总状态。尽管如此，若能把某个状态变量看作“属于某某进程”，仍大有帮助。如果总状态的某个方面随 N 线性增长，把这一部分设想为由 N 个进程平均分担，就容易些。</p></div></div>

<div class="bilingual-unit"><div lang="en"><p>c)    If a process decides to wait on account of a certain (partial) state, each process that makes the system leave this partial state should inspect whether on account of this change, some waiting process should go on. (This is only a generalization of the principle, already illustrated in The Sleeping Barber.)</p></div><div lang="zh-CN"><p>c）如果某一进程由于某个（局部）状态而决定等待，那么，每一个使系统脱离这个局部状态的进程，都应当检查是否有某个正在等待的进程应当因这次变化而继续前进。（这不过是把“睡着的理发师”中已经说明过的原则加以推广。）</p></div></div>

<div class="bilingual-unit"><div lang="en"><p>The first two points are mainly helpful in the conception of the different states, the last one is an aid to make the programs correct.</p></div><div lang="zh-CN"><p>头两点主要有助于构思各种状态，最后一点有助于把程序写对。</p></div></div>

<div class="bilingual-unit"><div lang="en"><p>Let us now try to find a set of appropriate states. We starts with the element "<code>procvar[i]</code>", describing the state of process <code>i</code>.</p></div><div lang="zh-CN"><p>现在来试着找出一组合适的状态。我们从描述进程 i 状态的元素“<code>procvar[i]</code>”开始。</p></div></div>

<p><code>procvar[i] = 0</code></p>

<div class="bilingual-unit"><div lang="en"><p>This we call "the homing position". It will indicate that none of the following situations applies, that process <code>i</code> does not require any special service from either the message interpreter or one of the other processes.</p></div><div lang="zh-CN"><p>我们称它为“初始位置”。它表示以下几种情形都不适用，进程 i 既不需要消息解释器，也不需要其他进程为它提供任何特别服务。</p></div></div>

<p><code>procvar[i] = 1</code></p>

<div class="bilingual-unit"><div lang="en"><p>"On account of non-availability of the communication channel, process <code>i</code> has decided to wait on its private semaphore." This decision can be taken independently in each process, it is therefore reasonable to represent it in the state of the process. Up till now there is no obvious reason to distinguish between waiting upon availability for a M-message and for a Q1-question, so let us try to do it without this distinction.</p></div><div lang="zh-CN"><p>“由于通信通道不可用，进程 i 已决定在自己的私有信号量上等待。”每个进程都能独立作出这个决定，因此把它表示在该进程的状态中是合理的。到目前为止，还看不出有什么明显的理由非要区分是在等待发送 M 消息，还是在等待提出 Q1 问题。我们就试着不作这种区分。</p></div></div>

<p><code>procvar[i] = 2</code></p>

<div class="bilingual-unit"><div lang="en"><p>"Question "<code>Q1(i)</code>" has been answered by "<code>A3</code>", viz. with respect to process <code>i</code> the operator has postponed his final decision." The fact of the postponement must be represented because it can hold for an undefinitely long period of time (observation a); it should be regarded as a state variable of the process in question as it can hold in <var style="font-style:normal">N</var>-fold (observation b). Simultaneously, "<code>procvar[i] = 2</code>" will act as applicability criterion for the operator messages "<code>A4[i]</code>"and "<code>A5[i]</code>".</p></div><div lang="zh-CN"><p>“问题 Q1(i) 得到了回答 A3，也就是说，就进程 i 而言，操作员已推迟作出最后决定。”推迟这一事实必须表示出来，因为它可能维持一段长短不定的时间（观察 a）。它又应当被看作有关进程的一个状态变量，因为这一情形可能同时出现 N 次（观察 b）。与此同时，“<code>procvar[i] = 2</code>”还将充当操作员消息“<code>A4[i]</code>”和“<code>A5[i]</code>”的适用性判据。</p></div></div>

<p><code>procvar[i] = 3</code></p>

<div class="bilingual-unit"><div lang="en"><p>""<code>Q1[i]</code>" has been answered by "<code>A1</code>" or by "<code>A3</code>"- - -"<code>A4[i]</code>"."</p></div><div lang="zh-CN"><p>“Q1[i] 得到了 A1 的回答，或先后得到了 A3 和 A4[i] 的回答。”</p></div></div>

<p><code>procvar[i] = 4</code></p>

<div class="bilingual-unit"><div lang="en"><p>""<code>Q1[i]</code>" has been answered by "<code>A2</code>" or by "<code>A3</code>"- - -"<code>A5[i]</code>"."</p></div><div lang="zh-CN"><p>“Q1[i] 得到了 A2 的回答，或先后得到了 A3 和 A5[i] 的回答。”</p></div></div>

<div class="bilingual-unit"><div lang="en"><p>First of all we remark, that it is of no concern to the individual process, whether the operator has postponed his final answer or not. The reader may wonder, however, that the answer given is coded in "<code>procvar</code>", while only one answer is given at a time. The reason is that we do not know how long it will take the individual process to react to this answer: before it has done so, a next process may have received its final answer to the <code>Q1</code>- question.</p></div><div lang="zh-CN"><p>首先要指出的是，操作员是否推迟过最后回答，单个进程并不关心。不过读者也许会奇怪，既然一次只给一个答案，为什么还要把给出的答案编码在“<code>procvar</code>”里？原因在于，我们不知道单个进程要过多久才会对这个答案作出反应。在它作出反应之前，下一个进程可能已经收到了自己提出的 Q1 问题的最终答案。</p></div></div>

<div class="bilingual-unit"><div lang="en"><p>Let us now try to list the possible states of the communication organisation. We introduce a single variable, called "<code>comvar</code>" to distinguish between these states. We have to bear in mind three different aspects<br>1)    availability of the communication possibility for M-messages, Q1-questions and the spontaneous message of the operator.<br>2)    acceptability —more general: interpretability— of the incoming messages.<br>3)    operator priority for incoming messages.<br>In order not to complicate matters immediately too much, we shall start by ignoring the third point. Without operator priority we can see the following states.</p></div><div lang="zh-CN"><p>现在试着列出通信组织可能处于的各个状态。引入一个变量，叫作“<code>comvar</code>”，用它来区分这些状态。这里必须顾及三个不同的方面：<br>1）可否利用通信设施来发送 M 消息、提出 Q1 问题，以及传递操作员主动发出的消息。<br>2）能否接受，或更一般地说，能否解释传入的消息。<br>3）操作员在传入消息时的优先权。<br>为了不在一开始就把事情弄得太复杂，先把第三点放在一边。暂不考虑操作员的优先权，可以看到以下几个状态。</p></div></div>

<p><code>comvar = 0</code></p>

<div class="bilingual-unit"><div lang="en"><p>"The communication facility is idle", i.e. equally available for both processes and operator. For the processes "<code>comvar = 0</code>" means that the communication facility is available, for the message interpreter it means that an incoming message need not be ignored, but must be of type A4, A5 or A6.</p></div><div lang="zh-CN"><p>“通信设施空闲”，即进程和操作员都同样可以使用它。对各进程而言，“<code>comvar = 0</code>”意味着通信设施可用。对消息解释器而言，它意味着传入消息无须忽略，但必须是 A4、A5 或 A6 型。</p></div></div>

<p><code>comvar = 1</code></p>

<div class="bilingual-unit"><div lang="en"><p>"The communication facility is used for a M-message or a Q1-question".<br>In this period of time the value of "<code>comvar</code>" must be ≠ 0, because the communication facility is not available for the processes; for the message interpreter it means, that incoming messages have to be ignored.</p></div><div lang="zh-CN"><p>“通信设施正用于发送一条 M 消息或提出一个 Q1 问题。”<br>在这段时间里，“<code>comvar</code>”的值必须不等于 0，因为通信设施对各进程不可用。对消息解释器而言，它意味着必须忽略传入消息。</p></div></div>

<p><code>comvar = 2</code></p>

<div class="bilingual-unit"><div lang="en"><p>"The communication facility is reserved for an A1-,A2- or A3-answer." When the M-message has been finished, the communication facility becomes available again, after a Q1-question, however, it must remain reserved. During this period, characterized by "<code>comvar = 2</code>", the message interpreter must know to which process the operator answer applies. At the end of the answer, the communication facility becomes again available.</p></div><div lang="zh-CN"><p>“通信设施预留给 A1、A2 或 A3 型回答。”M 消息发完以后，通信设施就再次可用。可是提出 Q1 问题后，仍须把通信设施预留下来。在这段以“<code>comvar = 2</code>”为特征的时间里，消息解释器必须知道操作员的回答适用于哪个进程。回答完毕，通信设施便再次可用。</p></div></div>

<div class="bilingual-unit"><div lang="en"><p>Let us now take the third requirement into consideration. This will lead to a duplication of (certain) states. When "<code>comvar = 0</code>" holds, an incoming message is accepted, when "<code>comvar = 1</code>", an incoming message must be ignored. This occurence must be noted down, because at the end of this occupation of the communication facility, the operator must get his priority. We can introduce a new state:</p></div><div lang="zh-CN"><p>现在把第三条要求考虑进来。这会使（某些）状态一分为二。“<code>comvar = 0</code>”时，传入消息会被接受。“<code>comvar = 1</code>”时，传入消息必须忽略。发生过这件事必须记下来，因为等到这一次对通信设施的占用结束，操作员就必须得到他的优先权。可以引入一个新状态。</p></div></div>

<p><code>comvar = 3</code></p>

<div class="bilingual-unit"><div lang="en"><p>"As "<code>comvar = 1</code>" with operator priority requested."</p></div><div lang="zh-CN"><p>“同 comvar = 1，但操作员已请求优先权。”</p></div></div>

<div class="bilingual-unit"><div lang="en"><p>When the transition to "<code>comvar = 3</code>" occurred during a M-message, the operator could get his opportunity immediately at the end of it; if, however, the transition to "<code>comvar = 3</code>" took place during a Q1-question, the priority can only be given to the operator after the answer to the Q1-question. Therefore, also state 2 is duplicated:</p></div><div lang="zh-CN"><p>如果向“<code>comvar = 3</code>”的转变发生在发送一条 M 消息期间，操作员在消息结束时就可以立即得到机会。可是如果向“<code>comvar = 3</code>”的转变发生在提出 Q1 问题期间，就要等 Q1 问题得到回答，才能把优先权交给操作员。因此，状态 2 也得一分为二。</p></div></div>

<p><code>comvar = 4</code></p>

<div class="bilingual-unit"><div lang="en"><p>"As "<code>comvar = 2</code>", with operator priority requested."</p></div><div lang="zh-CN"><p>“同 comvar = 2，但操作员已请求优先权。”</p></div></div>

<div class="bilingual-unit"><div lang="en"><p>Finally we have the state:</p></div><div lang="zh-CN"><p>最后还有这个状态。</p></div></div>

<p><code>comvar = 5</code></p>

<div class="bilingual-unit"><div lang="en"><p>"The communication facility is reserved for, or used upon instigation of the operator." For the processes this means non-availability, for the message interpreter the acceptability of the incoming messages of type A4, A5 and A6. Usually, these messages will be announced to the message interpreter while "<code>comvar</code>" is = 0. If we do not wish that the entire collection and interpretation of these messages is done within the same critical section, the message interpreter can break it open.It is then necessary, that "<code>comvar</code>" is ≠ 0. We may try to use the same value 5 for this purpose: for the processes it just means non-availability, while the control of the message interpreter knows very well, whether it is waiting for a spontaneous operator message (i.e. "reserved for..") or interpreting such a message (i.e. "used upon instigation of. .").</p></div><div lang="zh-CN"><p>“通信设施已为操作员预留，或正应操作员的要求而被使用。”对各进程而言，这表示设施不可用。对消息解释器而言，这表示可以接受 A4、A5、A6 型的传入消息。通常，消息解释器会在“<code>comvar</code>”等于 0 时得到这些消息的预告。如果我们不愿意把这些消息的接收和解释全放在同一个临界区内完成，消息解释器可以把临界区切开。这时就有必要使“<code>comvar</code>”不等于 0。我们不妨试试仍用数值 5 来表示这种情况。对各进程而言，它只表示设施不可用，而消息解释器的控制流程自己清楚得很，它究竟是在等待操作员主动发来消息（即“为……预留”），还是正在解释这样一条消息（即“应……的要求而被使用”）。</p></div></div>

<div class="bilingual-unit"><div lang="en"><p>Before starting to try to make the program, we must bear in mind point c: remembering that availability of the communication facility is the great (and only) bottleneck, we must see to it, that every process that ends a communication facility occupation decides upon its future usage. This is in the processes at the end of the M-message (and not so much at the end of the Q1-question, for then the communication facility remains reserved for the answer) and in the message interpreter at the end of each message interpretation.</p></div><div lang="zh-CN"><p>着手编写程序之前，必须牢记 c 点。记住，通信设施能否使用是最大的（也是唯一的）瓶颈。因此必须做到，凡是结束一次对通信设施的占用的进程，都要决定该设施下一步的用途。在各进程中，这个时刻是 M 消息结束时（提出 Q1 问题结束时倒不尽然，因为那时通信设施仍预留给回答）；在消息解释器中，则是每一次消息解释结束时。</p></div></div>

<div class="bilingual-unit"><div lang="en"><p>The proof of the pudding is the eating, let us try, whether we can make the program. (In the program, the sequence of characters starting with "<code>comment</code>" and up to and including the first semicolon are inserted for explanatory purposes only. In ALGOL 60, such a comment is only admitted only immediately after "<code>begin</code>" but I do not promise, to respect this (superfluous) restriction. The following program should be interpreted to be embedded in a universe in which the operator, the communication facility and the semaphore "incoming message" —initially = 0— are defined.</p></div><div lang="zh-CN"><p>布丁的好坏，吃了才知道。我们试试看，能不能把程序写出来。（程序中，从“<code>comment</code>”开始，直到并包括其后第一个分号的那串字符，只是为了说明才插进去的。ALGOL 60 只容许这样的注释紧跟在“<code>begin</code>”之后，但我不保证一定遵守这条多余的限制。下面这个程序应当理解为嵌入了这样一个环境，其中已经定义好操作员、通信设施和初值为 0 的信号量“<code>incoming message</code>”。</p></div></div>

<pre data-language="ALGOL 60"><code><u>begin</u> <u>integer</u> mutex, comvar, asknum, loop;
      <u>comment</u> The integer "asknum" is a state variable of the message
      interpreter, primarily during interpretation of the answers A1, A2
      and A3. It is a common variable, as its value is set by the asking
      process.;
      <u>integer</u> <u>array</u> procvar, procsem [1 : N];
      <u>for</u> loop:= 1 <u>step</u> 1 <u>until</u> N <u>do</u>
      <u>begin</u> procvar[loop]:= 0; procsem[loop]:= 0 <u>end</u>;
      comvar:= 0; mutex:= 1;
      <u>parbegin</u>
process 1: <u>begin</u>....................<u>end</u>;
             .
             .
             .
process n: <u>begin</u> <u>integer</u> i; <u>comment</u> The integer "i" is a local variable,
                 very much like "loop".;
                   .
                   .
                   .
      M message:P(mutex);
                <u>if</u> comvar = 0 <u>then</u>
                <u>begin</u> <u>comment</u> When the communication facility is available,
                      it is taken.;
                      comvar:= 1; V(mutex) <u>end</u>
                              <u>else</u>
                <u>begin</u> <u>comment</u> Otherwise the process books itself as sleeping
                      and goes to sleep.;
                      procvar[n]:= 1; V(mutex); P(procsem[n])
                      <u>comment</u> At the completion of this P-operation,
                      "procsem[n]" will again be = 0, but comvar -still
                      untouched by this process- will be =1 or =3.; <u>end</u>;
                send M message;
                <u>comment</u> Now the process has to analyse, whether the operator
                (first!) or one of the other processes should get the communication facility or not.; P(mutex);
                <u>if</u> comvar = 3 <u>then</u> comvar:= 5
                              <u>else</u>
                <u>begin</u> <u>comment</u> Otherwise "comvar = 1" will hold and process n
                      has to look whether one of the other processes is waiting.
                      Note that "procvar[n] = 0" holds.;
                      <u>for</u> i:= 1 <u>step</u> 1 <u>until</u> N <u>do</u>
                      <u>begin</u> <u>if</u> procvar[i]= 1 <u>then</u>
                            <u>begin</u> procvar[i]:= 0; V(procsem[i]); <u>goto</u> ready
                            <u>end</u>
                      <u>end</u>;
                      comvar:= 0
                <u>end</u>
         ready: V(mutex);
                .
                .
                .
   Q1 Question: P(mutex);
                <u>if</u> comvar = 0 <u>then</u>
                <u>begin</u> comvar:= 1; V(mutex) <u>end</u>
                               <u>else</u>
                <u>begin</u> procvar[n]:= 1; V(mutex); P(procsem[n]) <u>end</u>;
                <u>comment</u> This entry is identical to that of the M message.
                Note that we are out of the critical section, nevertheless
                this process will set "asknum". It can do so safely, for no
                other process, nor the message interpreter, will access
                "asknum" as long as "comvar = 1 " holds.;
                asknum:= n; send question Q1(n);
                P(mutex);
                <u>comment</u> "comvar" will be = 1 or = 3.;
                <u>if</u> comvar = 1 <u>then</u> comvar:= 2 <u>else</u> comvar:= 4;
                V(mutex); P(procsem[n]);
                <u>comment</u> After completion of this P-operation, procvar[n]
                will be = 3 or = 4. This process can now inspect and reset
                its procvar, although we are outside a critical section.;
                <u>if</u> procvar[n] = 3 <u>then</u> Reaction 1 <u>else</u> Reaction 2;
                procvar[n]:= 0;
                <u>comment</u> This last assignment is superfluous.;
                .
                .
                .
           <u>end</u>;
           .
           .
           .
process N: <u>begin</u>....................<u>end</u>;
message interpreter:
           <u>begin</u> <u>integer</u> i;
           wait: P(incoming message);
                 P(mutex);
                 <u>if</u> comvar = 1 <u>then</u> comvar:= 3;
                 <u>if</u> comvar = 3 <u>then</u>
                 <u>begin</u> <u>comment</u> The message interpreter ignores the incoming
                 message, but in due time the operator will get the
                 opportunity.;
                 V(mutex); <u>goto</u> wait <u>end</u>;
                 <u>if</u> comvar = 2 <u>or</u> comvar = 4 <u>then</u>
                 <u>begin</u> <u>comment</u> Only A1, A2 and A3 are admissible. The interpretation of the message need not be done inside a
                       critical section;
                       V(mutex);
                       interpretation of the message coming in;
                       <u>if</u> message = A1 <u>then</u>
                       <u>begin</u> procvar[asknum]:= 3; V(procsem[asknum]);
                             <u>goto</u> after correct answer <u>end</u>;
                       <u>if</u> message = A2 <u>then</u>
                       <u>begin</u> procvar[asknum]:= 4; V(procsem[asknum]);
                             <u>goto</u> after correct answer <u>end</u>;
                       <u>if</u> message = A3 <u>then</u>
                       <u>begin</u> procvar[asknum]:= 2; <u>goto</u> after correct answer <u>end</u>;
                       <u>comment</u> The operator has given an erroneous answer
                       and should repeat the message; <u>goto</u> wait;
after correct answer: P(mutex);
                       <u>if</u> comvar = 4 <u>then</u>
                       <u>begin</u> <u>comment</u> The operator should now get his opportunity;
                             comvar:= 5; V(mutex); <u>goto</u> wait <u>end</u>;
perhaps comvar to zero:<u>for</u> i:=1 <u>step</u> 1 <u>until</u> N <u>do</u>
                       <u>begin</u> <u>if</u> procvar[i] = 1 <u>then</u>
                             <u>begin</u> procvar[i]:= 0; comvar:= 1;
                                   V(procsem[i]); <u>goto</u> ready <u>end</u>
                       <u>end</u>;
                       comvar:= 0;
                ready: V(mutex); <u>goto</u> wait
                 <u>end</u>;
                 <u>comment</u> The cases "comvar = 0" and "comvar = 5" remain.
                 Messages A4, A5 and A6 are admissible.;
                 <u>if</u> comvar = 0 <u>then</u> comvar:= 5;
                 <u>comment</u> See Remark 1 after the program.;
                 V(mutex);
                 interpretation of the message coming in;
                 P(mutex);
                 <u>if</u> message = A4[process number] <u>then</u>
                 <u>begin</u> i:= "process number given in the message";
                       <u>if</u> procvar[i] = 2 <u>then</u>
                       <u>begin</u> procvar[i]:= 3; V(procsem[i]);
                             <u>goto</u> perhaps comvar to zero <u>end</u>;
                       <u>comment</u> Otherwise process not waiting for postponed
                       answer.; <u>goto</u> wrong message
                 <u>end</u>;
                 <u>if</u> message = A5[process number] <u>then</u>
                 <u>begin</u> i:= "process number given in the message";
                       <u>if</u> procvar[i] = 2 <u>then</u>
                       <u>begin</u> procvar[i]:= 4; V(procsem[i]);
                             <u>goto</u> perhaps comvar to zero <u>end</u>;
                       <u>comment</u> Otherwise process not waiting for postponed
                       answer.; <u>goto</u> wrong message
                 <u>end</u>;
                 <u>if</u> message = A6 <u>then</u> <u>goto</u> perhaps comvar to zero;
wrong message:   <u>comment</u>"comvar = 5" holds, giving priority to the operator
                 to repeat his message.;
                 V(mutex); <u>goto</u> wait
           <u>end</u>
       <u>parend</u>
<u>end</u></code></pre>

<div lang="zh-CN"><p><strong>程序注释译文</strong></p><ol><li><p>整数“<code>asknum</code>”是消息解释器的状态变量，主要用于解释回答 A1、A2 和 A3。它是共享变量，因为它的值由提出问题的进程设置。</p></li><li><p>整数“i”是个局部变量，同“<code>loop</code>”很相似。</p></li><li><p>通信设施可用时，就占用它。</p></li><li><p>否则，进程把自己登记为正在睡眠，然后睡去。</p></li><li><p>这个 P 操作完成时，“<code>procsem[n]</code>”将重新等于 0，但进程还没有碰过 comvar，它将等于 1 或 3。</p></li><li><p>现在，进程必须分析一下，是否应当让操作员（优先！）或其他某个进程取得通信设施。</p></li><li><p>否则，“<code>comvar = 1</code>”就成立，进程 n 必须查看其他进程中有没有正在等待的。注意，“<code>procvar[n] = 0</code>”成立。</p></li><li><p>这个入口和 M 消息的入口相同。注意，尽管已在临界区外，这个进程仍将设置“<code>asknum</code>”。这样做是安全的，因为只要“<code>comvar = 1</code>”成立，其他进程和消息解释器就都不会访问“<code>asknum</code>”。</p></li><li><p>“<code>comvar</code>”将等于 1 或 3。</p></li><li><p>这个 P 操作完成后，procvar[n] 将等于 3 或 4。尽管我们在临界区外，进程现在也可以检查并重置自己的 procvar。</p></li><li><p>最后这次赋值是多余的。</p></li><li><p>消息解释器忽略传入消息，但操作员到时候会得到机会。</p></li><li><p>只有 A1、A2 和 A3 是可接受的。消息的解释无须在临界区内进行。</p></li><li><p>操作员给出了错误的回答，应当重发消息。</p></li><li><p>现在应当给操作员机会。</p></li><li><p>还剩下“<code>comvar = 0</code>”和“<code>comvar = 5</code>”两种情形。消息 A4、A5 和 A6 可以接受。</p></li><li><p>参见程序后的注 1。</p></li><li><p>否则，进程并未等待延期的回答。</p></li><li><p>否则，进程并未等待延期的回答。</p></li><li><p>“<code>comvar = 5</code>”成立，使操作员可以优先重发消息。</p></li></ol></div>

<div class="bilingual-unit"><div lang="en"><p><u>Remark 1.</u> If the operator, while "<code>comvar = 0</code>" or "<code>comvar = 5</code>" originally holds, gives an uninterpretable (or inappropriate) message, the communication facility will remain reserved for his next trial.</p></div><div lang="zh-CN"><p>注 1。若起初“<code>comvar = 0</code>”或“<code>comvar = 5</code>”成立，而操作员给出了一条无法解释（或不合适）的消息，通信设施仍会为他的下一次尝试预留。</p></div></div>

<div class="bilingual-unit"><div lang="en"><p><u>Remark 2.</u> The final interpretation of the A4 and A5 messages is done within the critical section, as their admissibility depends on the state of the process concerned. If we have only one communication channel and one operator, this precaution is rather superfluous.</p></div><div lang="zh-CN"><p>注 2。A4 和 A5 消息的最终解释在临界区内进行，因为它们是否允许接受，取决于有关进程的状态。如果我们只有一条通信通道和一名操作员，这项防备就颇为多余了。</p></div></div>

<div class="bilingual-unit"><div lang="en"><p><u>Remark 3</u>. The for-loops in the program scan the processes in order, starting by process 1; by scanning them cyclically, starting at an arbitrary process (selected by means of a (pseudo) random number generator) we could have made the solution more symmetrical in the <var style="font-style:normal">N</var> processes.</p></div><div lang="zh-CN"><p>注 3。程序中的 for 循环从进程 1 开始，依次扫描各个进程。如果从任意一个进程（借助某种伪随机数或随机数发生器选定）开始循环扫描，本可以使解法对这 N 个进程更加对称。</p></div></div>

<div class="bilingual-unit"><div lang="en"><p><u>Remark 4.</u> In this section we have first given a rather thorough exploration of the possible states and then the program. The reader might be interested to know that this is the true picture —"a life recording"— of the birth of this solution. When I started to write this section, the problem posed was for me as new as for the reader: the program given is my first version, constructed on account of the considerations and explorations given. I hope that this section may thus give a hint as how one may find such solutions.</p></div><div lang="zh-CN"><p>注 4。本节先对各种可能的状态作了相当彻底的探查，然后才给出程序。读者也许有兴趣知道，这确实是这个解法诞生时的实况，是一次“现场录音”。开始写这一节时，提出的问题对我和对读者一样陌生。这里给出的程序就是我依据前述考虑和探查构造出的第一个版本。我希望，本节多少能给人一点启示，让人知道怎样才可能找出这样的解法。</p></div></div>

<span id="ewd123-304"></span>

#### 5.2.1. Improvements of the Previous Program.｜5.2.1. 对前一个程序的改进

<div class="bilingual-unit"><div lang="en"><p>In section 5.2 we have given a first version of the program; this version has been included in the text, not because we are content with it, but because its inclusion completes the picture of the birth of a solution. Let us now try to embellish, in the name of greater conciseness, clarity and, may be, efficiency. Let us try to discover in what respects we have made a mess of it.</p></div><div lang="zh-CN"><p>第 5.2 节给出了程序的第一个版本。把这个版本收入正文，是为了使一个解法诞生的全过程得以完整地呈现出来，并非因为我们对它已经满意。现在就来试着修饰一番，使它更简洁、更清楚，或许也更有效率。让我们看看，究竟在哪些地方把事情搞乱了。</p></div></div>

<div class="bilingual-unit"><div lang="en"><p>Let us compare the information flows from a process to the message interpreter and vice versa. In the one direction we have the common variable "<code>asknum</code>" to tell the message interpreter, which process is asking the question. The setting and the inspection of "<code>asknum</code>" can safely take place outside the critical sections, governed by "<code>mutex</code>", because at any moment at most one of the <var style="font-style:normal">N</var> + 1 processes will try to access "<code>asknum</code>". In the inverse information flow, where the message interpreter has to signal back to the <var style="font-style:normal">i</var>-th process the nature of the final operator answer, this answer is coded in "<code>procvar</code>". This is mixing things up, as is shown<br>a) by the "<code>procvar</code>"-inspection (whether <code>procvar</code> is = 3 or = 4), which is suddenly allowed to take place outside a critical section<br>b) by the superfluity of its being reset to zero.</p></div><div lang="zh-CN"><p>比较一下从进程到消息解释器的信息流和反方向的信息流。一个方向上，我们用共享变量“<code>asknum</code>”告诉消息解释器是哪个进程在提问。在“<code>mutex</code>”所管辖的临界区以外，设置和查看“<code>asknum</code>”也很安全，因为在任何时刻，N + 1 个进程中至多有一个会试图访问它。反方向上，消息解释器必须把操作员最后给了哪一种回答通知第 i 个进程，而这个回答却编码在“<code>procvar</code>”里。这里把事情混在了一起，以下两点可以说明这一点：<br>a）突然又允许在临界区外查看“<code>procvar</code>”了（查看 procvar 等于 3 还是 4）。<br>b）把它重新置零这一动作是多余的。</p></div></div>

<div class="bilingual-unit"><div lang="en"><p>The suggestion is to introduce a new</p></div><div lang="zh-CN"><p>建议另外引入一个</p></div></div>

<div class="bilingual-unit"><div lang="en"><p><code><u>integer</u> <u>array</u> operanswer[1:N]</code>   ,</p></div><div lang="zh-CN"><p>整数数组 operanswer[1:N]，</p></div></div>

<div class="bilingual-unit"><div lang="en"><p>the elements of which will be used in a similar fashion as "<code>asknum</code>". (An attractive consequence is that the number of possible values of "<code>procvar</code>" —the more fundamental quantity(see below)— does not increase any more, if the number of possible answers to the question Q1 is increased.)</p></div><div lang="zh-CN"><p>其中各元素的用法与“<code>asknum</code>”相似。（这样做还有一个可喜的结果：即使增加问题 Q1 的可能答案数，也不必再增加“<code>procvar</code>”这个较为基本的量所能取的值的个数了。见下文。）</p></div></div>

<div class="bilingual-unit"><div lang="en"><p>I should like to investigate whether we can achieve a greater clarity by separating the common variables into two (or perhaps more?) distinct groups, in order to reflect an observable hierarchy in the way in which they are used. Let us try to order them in terms of "basicness".</p></div><div lang="zh-CN"><p>我想考察一下，把共享变量分成两个（或许更多？）不同的组，以反映其使用方式中可以观察到的层次关系，能否把事情说得更清楚些。让我们试着按这些量的“基本程度”来排一排。</p></div></div>

<div class="bilingual-unit"><div lang="en"><p>The semaphore "<code>incoming message</code>" seems at first sight a fairly basic one, being defined by the surrounding universe. This is, however, an illusion: within the parallel compound we should have programmed (as <var style="font-style:normal">N</var> + 2nd process) the operator himself, and the semaphore "<code>incoming message</code>" is the private semaphore for the message interpreter just as "<code>procsem[i]</code>" is for the <var style="font-style:normal">i</var>-th process.)</p></div><div lang="zh-CN"><p>信号量“<code>incoming message</code>”由外围环境定义，乍看之下似乎相当基本。不过这只是一种错觉。我们本来应该在并行复合语句里把操作员本人也写成一个进程（第 N + 2 个进程）。“<code>incoming message</code>”是消息解释器的私有信号量，正如“<code>procsem[i]</code>”是第 i 个进程的私有信号量一样。</p></div></div>

<div class="bilingual-unit"><div lang="en"><p>Thus the most basic quantity is the semaphore "<code>mutex</code>" taking care of the mutual exclusion of the critical sections.</p></div><div lang="zh-CN"><p>因而，最基本的量是负责保证各临界区互斥的信号量“<code>mutex</code>”。</p></div></div>

<div class="bilingual-unit"><div lang="en"><p>Then come the state variables "<code>comvar</code>" and "<code>procvar</code>" which are inspected and can be modified within the critical sections.</p></div><div lang="zh-CN"><p>其次是状态变量“<code>comvar</code>”和“<code>procvar</code>”，它们在临界区内接受查看，也可以在那里被修改。</p></div></div>

<div class="bilingual-unit"><div lang="en"><p>The quantities just mentioned share the property that their values must be set before entering the parallel compound. This property is also shared by the semaphores "<code>procsem</code>" (and "<code>incoming message</code>" see above), if we stick to the rules that parallel statements will access common semaphores via P- and V-operations exclusively.</p></div><div lang="zh-CN"><p>刚才列出的量有一个共同性质：进入并行复合语句之前，必须给它们赋初值。如果我们坚持并行语句只能通过 P 操作和 V 操作访问共享信号量这条规则，那么各个信号量“<code>procsem</code>”（以及上面提到的“<code>incoming message</code>”）也有这个性质。</p></div></div>

<div class="bilingual-unit"><div lang="en"><p>(Without this restriction, request for the communication facility by process n could start with</p></div><div lang="zh-CN"><p>（若无此限制，进程 n 请求使用通信设施时就可以这样开头：</p></div></div>

<pre data-language="ALGOL 60"><code>P(mutex);
<u>if</u> comvar = 0 <u>then</u>
<u>begin</u> comvar:= 1; V(mutex) <u>end</u>
              <u>else</u>
<u>begin</u> procvar[n]:= 1; procsem[n]:= 0;
      V(mutex); P(procsem[n]) <u>end</u> .</code></pre>

<div class="bilingual-unit"><div lang="en"><p>We reject this solution on the further observation, that the assignment "<code>procsem[n]</code>" is void, except for the first time that it is executed; the initialization of <code>procsem</code>'s outside the parallel compound seems therefore appropriate).</p></div><div lang="zh-CN"><p>我们舍弃这个解法还有一个理由。注意，给“<code>procsem[n]</code>”的赋值，除了第一次执行之外，都不起作用。因此，在并行复合语句之外给各个 procsem 赋初值，看来是合适的。）</p></div></div>

<div class="bilingual-unit"><div lang="en"><p>For the common variables, listed thus far I should like to reserve the name "status variables", to distinguish them from the remaining ones, "<code>asknum</code>" and "<code>operanswer</code>", which I should like to call "transmission variables".</p></div><div lang="zh-CN"><p>我想把“状态变量”这个名称留给迄今为止列出的这些共享变量，以区别于余下的“<code>asknum</code>”和“<code>operanswer</code>”。后两者我想称为“传递变量”。</p></div></div>

<div class="bilingual-unit"><div lang="en"><p>I call the latter "transmission variables" because, whenever one of the processes assigns a value to such a variable, the information just stored is destinated for a well known "receiving party". They are used to transmit information between well-known parties.</p></div><div lang="zh-CN"><p>我把后两者叫作“传递变量”，因为每当有一个进程给这样的变量赋值时，刚刚存入的信息都有一个明确的“接收方”。这些变量用来在明确的双方之间传递信息。</p></div></div>

<div class="bilingual-unit"><div lang="en"><p>Let us now turn our attention from the common variables towards the programs. Within the programs we have learnt to distinguish the so-called "critical sections", for which the semaphore "<code>mutex</code>" caters for the mutual exclusion. Besides these, we can distinguish regions, in which relevant actions occur, such as:</p></div><div lang="zh-CN"><p>现在把注意力从共享变量转向程序。在程序中，我们已经学会了辨认所谓的“临界区”，信号量“<code>mutex</code>”负责保证它们互斥。此外，我们还可以辨认出一些区域，某些有关的动作就在这些区域中发生，例如</p></div></div>

<div class="bilingual-unit"><div lang="en"><p>in the i-th process:<br>Region 1: sending an M-message<br>Region 2: sending a <code>Q1(i)</code>-question<br>Region 3: reacting to <code>operanswer[i]</code> (this region is somewhat open-ended)</p></div><div lang="zh-CN"><p>在第 i 个进程中，<br>区域 1：发送 M 消息。<br>区域 2：提出 Q1(i) 问题。<br>区域 3：对 operanswer[i] 作出反应（这个区域的终点不十分确定）。</p></div></div>

<div class="bilingual-unit"><div lang="en"><p>and in the message interpreter:<br>Region 4: ignoring incoming messages<br>Region 5: expecting <code>A1</code>, <code>A2</code> or <code>A3</code><br>Region 6: expecting <code>A4(i)</code>, <code>A5(i)</code> or <code>A6</code></p></div><div lang="zh-CN"><p>而在消息解释器中，<br>区域 4：忽略传入的消息。<br>区域 5：等待 A1、A2 或 A3。<br>区域 6：等待 A4(i)、A5(i) 或 A6。</p></div></div>

<div class="bilingual-unit"><div lang="en"><p>We come now to the following picture. In the programs we have critical sections, mutually excluded by the semaphore "<code>mutex</code>". The purpose of the critical sections is to resolve any ambiguity in the inspection and modification of the remaining state variables, inspection and modification performed for the purpose of more intricate "sequencing patterns" of the regions, sequencing patterns, that make the unambiguous use of the transmission variables possible. (If one process has to transmit information to another, it can now do so via a transmission variable, provided that the execution of the assigning region is always followed by that of the inspecting region before that of the next assigning region!)</p></div><div lang="zh-CN"><p>现在我们得到这样一幅图景。程序中有一些临界区，由信号量“<code>mutex</code>”使它们互斥。临界区的作用是消除查看和修改其余状态变量时的一切歧义。查看和修改这些变量，是为了给各个区域安排更复杂的“执行次序模式”。正是这些次序模式，使得传递变量可以得到无歧义的使用。（若一个进程要向另一个进程传递信息，现在就可以通过传递变量来做。条件是，每次执行赋值区域之后，在下一次执行赋值区域之前，总要接着执行一次查看区域！）</p></div></div>

<div class="bilingual-unit"><div lang="en"><p>In the embellished version of the program we shall stick to the rule that the true state variables will only be accessed in critical sections (if they are not semaphores) or via P- and V-operations (if they are semaphores), while the transmission variables will only be accessed in the regions. (In more complicated examples this rule might prove too rigid and duplication might be avoided by allowing transmission variables at least to be inspected within the critical section. In this example, however, we shall stick to it.)</p></div><div lang="zh-CN"><p>在经过修饰的程序版本中，我们将坚持这样一条规则：真正的状态变量若不是信号量，就只能在临界区内访问，若是信号量，就只能通过 P、V 操作访问。而传递变量只能在各个区域内访问。（在较复杂的例子里，这条规则可能显得太死板。若至少允许在临界区内查看传递变量，就有可能避免重复。不过在这个例子中，我们将坚持这条规则。）</p></div></div>

<div class="bilingual-unit"><div lang="en"><p>The remaining program improvements are less fundamental.</p></div><div lang="zh-CN"><p>程序其余的改进没有这么根本。</p></div></div>

<div class="bilingual-unit"><div lang="en"><p>Coding goes more smoothly if we represent the fact of requested operator priority not in additional values of "<code>comvar</code>" but in an additional two-valued state variable:</p></div><div lang="zh-CN"><p>表示操作员已经请求优先权这一事实时，与其给“<code>comvar</code>”增添几个取值，不如另设一个只有两个取值的状态变量，这样写程序更顺手些。</p></div></div>

<div class="bilingual-unit"><div lang="en"><p><u>Boolean</u> operator priority</p></div><div lang="zh-CN"><p>布尔变量 operator priority（操作员优先权）。</p></div></div>

<div class="bilingual-unit"><div lang="en"><p>(Quantities of type "Boolean" can take on the two values denoted by "<u>true</u>" and "<u>false</u>" respectively, viz. the same domain as "conditions" such as we have met in the if-clause.)</p></div><div lang="zh-CN"><p>（“<code>Boolean</code>”型的量可以取两个值，分别记作“<code>true</code>”和“<code>false</code>”。这同我们在 if 子句中见过的“条件”的取值域相同。）</p></div></div>

<div class="bilingual-unit"><div lang="en"><p>Furthermore we shall introduce two procedures; they are declared outside the compound and therefore at the disposal of the different constituents of the parallel compound.</p></div><div lang="zh-CN"><p>此外，我们将引入两个过程。它们在复合语句之外声明，因此并行复合语句的各个组成部分都能使用它们。</p></div></div>

<div class="bilingual-unit"><div lang="en"><p>We shall first give a short description of the new meanings of the values of the state variables "<code>procvar</code>" and "<code>comvar</code>":</p></div><div lang="zh-CN"><p>先简短说明一下状态变量“<code>procvar</code>”和“<code>comvar</code>”各个取值的新含义。</p></div></div>

<table><tbody><tr><td><code>procvar[i] = 0</code></td><td><span lang="en">homing position</span><br><span lang="zh-CN">初始位置</span></td></tr><tr><td><code>procvar[i] = 1</code></td><td><span lang="en">waiting for availability of the communication facility for <code>M</code> or <code>Q1(i)</code></span><br><span lang="zh-CN">等待通信设施可供发送 M 或提出 Q1(i)</span></td></tr><tr><td><code>procvar[i] = 2</code></td><td><span lang="en">waiting for the answer "<code>A4(i)</code>" or "<code>A5(i)</code>".</span><br><span lang="zh-CN">等待回答“A4(i)”或“A5(i)”。</span></td></tr><tr><td><code>comvar = 0</code></td><td><span lang="en">homing position (communication facility free)</span><br><span lang="zh-CN">初始位置（通信设施空闲）</span></td></tr><tr><td><code>comvar = 1</code></td><td><span lang="en">communication facility for <code>M</code> or <code>Q1</code></span><br><span lang="zh-CN">通信设施供 M 或 Q1 使用</span></td></tr><tr><td><code>comvar = 2</code></td><td><span lang="en">communication facility for <code>A1</code>, <code>A2</code> or <code>A3</code></span><br><span lang="zh-CN">通信设施供 A1、A2 或 A3 使用</span></td></tr><tr><td><code>comvar = 3</code></td><td><span lang="en">communication facility for <code>A4</code>, <code>A5</code> or <code>A6</code>.</span><br><span lang="zh-CN">通信设施供 A4、A5 或 A6 使用。</span></td></tr></tbody></table>

<div class="bilingual-unit"><div lang="en"><p>We give the program without comments and shall do it in two stages: first the program outside the parallel compound and then the constituents of the parallel compound.</p></div><div lang="zh-CN"><p>程序中不加注释。我们分两步给出程序，先写并行复合语句以外的程序，再写并行复合语句的各个组成部分。</p></div></div>

<pre data-language="ALGOL 60"><code><u>begin</u> <u>integer</u> mutex, comvar, asknum, loop;
      <u>Boolean</u> operator priority;
      <u>integer</u> <u>array</u> procvar, procsem, operanswer[1:N];
      <u>procedure</u> M <u>or</u> Q entry(u); <u>value</u> u; <u>integer</u> u;
      <u>begin</u> P(mutex);
            <u>if</u> comvar = 0 <u>then</u>
            <u>begin</u> comvar:= 1; V(mutex) <u>end</u>
                           <u>else</u>
            <u>begin</u> procvar[u]:= 1; V(mutex); P(procsem[u]) <u>end</u>
      <u>end</u>;
      <u>procedure</u> select new comvar <u>value</u>;
      <u>begin</u> <u>integer</u> i;
            <u>if</u> operator priority <u>then</u>
            <u>begin</u> operator priority:= <u>false</u>; comvar:= 3 <u>end</u>
                                  <u>else</u>
            <u>begin</u> <u>for</u> i:=1 <u>step</u> 1 <u>until</u> N <u>do</u>
                  <u>begin</u> <u>if</u> procvar[i] = 1 <u>then</u>
                        <u>begin</u> procvar[i]:= 0; comvar:= 1;
                              V(procsem[i]); <u>goto</u> ready <u>end</u>
                  <u>end</u>;
                  comvar:= 0;
     ready: <u>end</u>
      <u>end</u>;
      <u>for</u> loop:= 1 <u>step</u> 1 <u>until</u> N <u>do</u>
         <u>begin</u> procvar[loop]:= 0; procsem[loop]:= 0 <u>end</u>;
      comvar:= 0; mutex:= 1; operator priority:= <u>false</u>;
      <u>parbegin</u>
      process 1: <u>begin</u>....................<u>end</u>;
                   .
                   .
                   .
                   .
                   .
      process N: <u>begin</u>....................<u>end</u>;
      message interpreter:
                 <u>begin</u>....................<u>end</u>;
      <u>parend</u>
<u>end</u></code></pre>

<div class="bilingual-unit"><div lang="en"><p>Here the <var style="font-style:normal">n</var>-th process will be of the form</p></div><div lang="zh-CN"><p>这里，第 n 个进程具有如下形式。</p></div></div>

<pre data-language="ALGOL 60"><code>process n: <u>begin</u>
             .
             .
             .
             .
             .
M message: M <u>or</u> Q entry(n);
Region 1: send M message;
          P(mutex); select new comvar <u>value</u>; V(mutex);
            .
            .
            .
            .
            .
Q1 question:M <u>or</u> Q entry(n);
Region 2:   asknum:= n;
            send Q1(n);
            P(mutex); comvar:= 2; V(mutex); P(procsem[n]);
Region 3:   <u>if</u> operanswer[n] = 1 <u>then</u> Reaction 1
                                 <u>else</u> Reaction 2;
              .
              .
              .
              .
              .
            <u>end</u></code></pre>

<div class="bilingual-unit"><div lang="en"><p>When the message interpreter decides to enter Region 6 it copies, before doing so, the array "<code>procvar</code>": if an answer <code>A4(i)</code> should be acceptable, then "<code>procvar[i] = 2</code>" should already hold at the moment of announcement of the answer.</p></div><div lang="zh-CN"><p>消息解释器决定进入区域 6 时，要先复制一份数组“<code>procvar</code>”。因为一条回答 A4(i) 若是可以接受的，那么在这条回答被预告的那一刻，“<code>procvar[i] = 2</code>”就应当已经成立。</p></div></div>

<pre data-language="ALGOL 60"><code>      message interpreter:
      <u>begin</u> <u>integer</u> i; <u>integer</u> <u>array</u> pvcopy[1:N];
wait:       P(incoming message); P(mutex);
            <u>if</u> comvar = 1 <u>then</u>
Region 4:   <u>begin</u> operator priority:= <u>true</u>;
leave:            V(mutex); <u>goto</u> wait <u>end</u>;
            <u>if</u> comvar ≠ 2 <u>then</u> <u>goto</u> Region 6;
Region 5:   V(mutex); collect message;
            <u>if</u> message ≠ A1 <u>and</u> message ≠ A2 <u>and</u> message ≠ A3 <u>then</u> <u>goto</u> wait;
            i:= asknum;
            <u>if</u> message = A1 <u>then</u> operanswer[i]:= 1 <u>else</u>
            <u>if</u> message = A2 <u>then</u> operanswer[i]:= 2;
            P(mutex);
            <u>if</u> message = A3 <u>then</u> procvar[i]:= 2 <u>else</u>
signal to i:   V(procsem[i]);
preleave:   select new comvar <u>value</u>; <u>goto</u> leave;
Region 6:   <u>if</u> comvar = 0 <u>then</u> comvar:= 3;
            <u>for</u> i:= 1 <u>step</u> 1 <u>until</u> N <u>do</u> pvcopy[i]:= procvar[i];
            V(mutex); collect message;
            <u>if</u> message = A6 <u>then</u> <u>begin</u> P(mutex); <u>goto</u> preleave <u>end</u>;
            <u>if</u> message ≠ A4(process number) <u>and</u> message ≠ A5(process number) <u>then</u>
                                                                <u>goto</u> wait;
            i:= "process number given in the message";
            <u>if</u> pvcopy[i] ≠ 2 <u>then</u> <u>goto</u> wait;
            operanswer[i]:= <u>if</u> message = A4 <u>then</u> 1 <u>else</u> 2;
            P(mutex); procvar[i]:= 0; <u>goto</u> signal to i
      <u>end</u></code></pre>

<div class="bilingual-unit"><div lang="en"><p>As an exercise we leave to the reader the version, where pending requests for Q1-questions have priority over those for M-messages. As a next extension we suggest a two console configuration with the additional restriction that an A4- or A5-message is only acceptable via the console over which the conversation has been initiated. (Otherwise we have to exclude simultaneous, contradicting messages "<code>A4(i)</code>" and "<code>A5(i)</code>" via the two different consoles. The solution without this restriction is left for the really fascinated reader.)</p></div><div lang="zh-CN"><p>留给读者一道练习：另写一个版本，使等待中的 Q1 提问请求优先于等待中的 M 消息请求。再作一步扩充，我们建议考虑一套有两个控制台的配置，另加一条限制，即 A4 或 A5 消息只能通过当初发起这场会话的那个控制台来接受。（否则，我们就必须排除两台控制台同时传来相互矛盾的“<code>A4(i)</code>”和“<code>A5(i)</code>”的可能性。不加这条限制的解法，就留给真正入了迷的读者吧。）</p></div></div>

<span id="ewd123-339"></span>

#### 5.2.2. Proving the Correctness.｜5.2.2. 证明正确性

<div class="bilingual-unit"><div lang="en"><p>In this section title I have used the word "proving" in an informal way. I have not defined what formal conditions must be satisfied by a "legal proof" and I do not intend to do so. When I can find a way to discuss the program of section 5.2.1, by which I can convince myself —and hopefully anybody else that takes the trouble to doubt!— of the correctness of the overall performance of this aggregate of processes, I am content.</p></div><div lang="zh-CN"><p>本节标题里的“证明”一词，我用的是非形式化的含义。我没有规定一个“合法的证明”必须满足什么形式条件，也不打算作这样的规定。倘若能找到一种讨论第 5.2.1 节程序的办法，使我自己（也希望能使其他每个肯费心提出疑问的人！）确信这一组进程的整体行为是正确的，我就满意了。</p></div></div>

<div class="bilingual-unit"><div lang="en"><p>In the following "state picture" we make a diagram of all the states in which a process may find itself "for any length of time", i.e. outside sections, critical to mutex. In arrows we describe the transitions taking place within the critical sections; accompanying these arrows, we give the modifications of comvar or the conditions, under which the transition from one state to another is made.</p></div><div lang="zh-CN"><p>在下面的“状态图”里，我们画出一个进程可以停留“任意长时间”的一切状态，即它处在以 mutex 为互斥手段的临界区之外时的状态。临界区内发生的转换用箭头表示，箭头旁标出对 comvar 所作的修改，或者从一个状态转到另一个状态所需满足的条件。</p></div></div>

<div class="bilingual-unit"><div lang="en"><p>Calling the neutral region of a process before entry into a Region 1 or Region 2: "Region 0", we can give the state picture</p></div><div lang="zh-CN"><p>把一个进程进入区域 1 或区域 2 之前所处的中性区域叫作“区域 0”，就能画出如下状态图。</p></div></div>

<figure><a href="/reposts/0299/redrawn-10.png"><img src="/reposts/0299/redrawn-10.png" alt="Region 0 to Region 1 or 2 · 从区域 0 到区域 1 或 2" loading="lazy" width="460" style="height:auto;max-width:100%;margin-inline:auto"></a></figure>

<div class="bilingual-unit"><div lang="en"><p>Leaving Region 1 can be pictured as:</p></div><div lang="zh-CN"><p>离开区域 1 的情形可以画成这样。</p></div></div>

<figure><a href="/reposts/0299/redrawn-11.png"><img src="/reposts/0299/redrawn-11.png" alt="Region 1 to Region 0 · 从区域 1 到区域 0" loading="lazy" width="680" style="height:auto;max-width:100%;margin-inline:auto"></a></figure>

<div class="bilingual-unit"><div lang="en"><p>Leaving Region 2, with the possibility of a delayed answer, can be pictured as:</p></div><div lang="zh-CN"><p>离开区域 2 时，考虑到回答可能推迟，可以画成这样。</p></div></div>

<figure><a href="/reposts/0299/redrawn-12.png"><img src="/reposts/0299/redrawn-12.png" alt="Region 2, waiting for an answer, Region 3, and Region 0 · 区域 2、等待回答、区域 3 和区域 0" loading="lazy" width="590" style="height:auto;max-width:100%;margin-inline:auto"></a></figure>

<div class="bilingual-unit"><div lang="en"><p>We can try to do the same for the message interpreter. Here we indicate along the arrows the relevant occurrences, such as changes of a procvar and the kind of message. We use "WIM" as abreviation for "Waiting for Incoming Message".</p></div><div lang="zh-CN"><p>对消息解释器也可以试着画出同样的图。这里沿着箭头标出有关事件，例如某个 procvar 的变化和消息的种类。我们用“<code>WIM</code>”作为“等待传入消息”（Waiting for Incoming Message）的缩写。</p></div></div>

<figure><a href="/reposts/0299/redrawn-13.png"><img src="/reposts/0299/redrawn-13.png" alt="State transitions of the message interpreter · 消息解释器的状态转换" loading="lazy" width="760" style="height:auto;max-width:100%;margin-inline:auto"></a></figure>

<div class="bilingual-unit"><div lang="en"><p>These schemes, of course, teach us nothing new, but they may be a powerful aid in the program inspection.</p></div><div lang="zh-CN"><p>这些图式当然并没有告诉我们什么新东西，但在检查程序时，它们可能大有帮助。</p></div></div>

<div class="bilingual-unit"><div lang="en"><p>We verify first, that "<code>comvar = 0</code>" represents indeed the homing position of the communication facility, i.e. available for either entrance into Region 1 or Region 2 (by one of the processes) or entrance into Region 6 (by the message interpreter, as result of an incoming message for which it is waiting).</p></div><div lang="zh-CN"><p>先来验证“<code>comvar = 0</code>”确实代表通信设施的初始位置。也就是说，这时某一个进程可以进入区域 1 或区域 2，或者消息解释器可以在它所等待的消息到来时进入区域 6。</p></div></div>

<div class="bilingual-unit"><div lang="en"><p>If <code>comvar</code> = 0 and one of the processes wants to enter Region 1 or Region 2, or a message comes from the operator, Region 1, 2 or 6 is entered; furthermore this entrance is accompanied by either "<code>comvar:= 1</code>" or "<code>comvar:= 3</code>" and in this way care is taken of the mutual exclusion of the Regions 1, 2 and 6.</p></div><div lang="zh-CN"><p>若 comvar = 0，某个进程想进入区域 1 或区域 2，或者操作员送来一条消息，那么相应地就会进入区域 1、2 或 6。而且在进入的同时，还会执行“<code>comvar:= 1</code>”或“<code>comvar:= 3</code>”。这样便照顾到了区域 1、2 和 6 之间的互斥。</p></div></div>

<div class="bilingual-unit"><div lang="en"><p>The mutual exclusion implies that processes may fail to enter Region 1 or 2 immediately, or that an incoming message must be rejected, coming at an inacceptable moment. In the first case, the process sets "<code>procvar:= 1</code>", in the second case (in Region 4) the message interpreter sets "<code>operator priority:= <u>true</u></code>".</p></div><div lang="zh-CN"><p>互斥意味着进程可能无法立即进入区域 1 或 2，也可能有一条消息在不宜接受的时刻传来，必须予以拒绝。在第一种情况下，进程执行“<code>procvar:= 1</code>”。在第二种情况下，消息解释器（在区域 4 中）执行“<code>operator priority:= true</code>”。</p></div></div>

<div class="bilingual-unit"><div lang="en"><p>These assignments are only performed under the condition "<code>comvar ≠ 0</code>"; furthermore the assignment "<code>comvar:= 0</code>" —only occurring in the procedure "select new comvar value"— is only performed provided "<code><u>non</u> operator priority <u>and</u> all procvar ≠ 1</code>". From these two observations and the initial values, we can conclude:</p></div><div lang="zh-CN"><p>只有“<code>comvar ≠ 0</code>”成立时才会执行这些赋值。此外，赋值“<code>comvar:= 0</code>”只出现在过程“<code>select new comvar value</code>”里，也只在“不具有操作员优先权且所有 procvar ≠ 1”时才执行。由这两点以及各变量的初值，我们可以得出结论：</p></div></div>

<div class="bilingual-unit"><div lang="en"><p>"<code>comvar = 0</code>" excludes "<code>operator priority</code>" as well as the occurrence of one<br>                       or more "<code>procvar = 1</code>".</p></div><div lang="zh-CN"><p>“<code>comvar = 0</code>”既排除了“<code>operator priority</code>”成立的可能，也排除了有一个或多个“<code>procvar = 1</code>”的可能。</p></div></div>

<div class="bilingual-unit"><div lang="en"><p>As all ends of occupation of the communication facility (i.e. the end of Region 1, 5 and 6) call "<code>select new comvar value</code>" we have established<br>a) that entrance into the Region 1, 2 and 6 is only delayed when necessary<br>b) that such a delay is guaranteed to be resolved at the earliest opportunity.</p></div><div lang="zh-CN"><p>由于每次结束对通信设施的占用时（即区域 1、5 和 6 结束时）都要调用“<code>select new comvar value</code>”，我们便已经确立了以下两点：<br>a）只有在必要时才会推迟进入区域 1、2 或 6。<br>b）一旦发生这种延迟，保证会在最早的机会消除它。</p></div></div>

<div class="bilingual-unit"><div lang="en"><p>The structure of the message interpreter shows clearly that<br>a)   it can execute Region 5 only if "<code>comvar = 2</code>"<br>b)   it can only execute Region 5 if "<code>comvar = 2</code>"<br>c)   execution of Region 5 is the only way to make <code>comvar</code> again ≠ 2.</p></div><div lang="zh-CN"><p>从消息解释器的结构可以清楚看出：<br>a）它能执行区域 5，只有在“<code>comvar = 2</code>”的情况下才行。<br>b）当“<code>comvar = 2</code>”时，它只能执行区域 5。<br>c）要使 comvar 再次不等于 2，唯一的办法是执行区域 5。</p></div></div>

<div class="bilingual-unit"><div lang="en"><p>The only assignment "<code>comvar:= 2</code>" occurs at the end of Region 2. As a result each Region 2 can only be followed by a Region 5 and, conversely, each Region 5 must be preceded by a Region 2. This sequencing allows us to use the transmission variable "<code>asknum</code>", which is set in Region 2 and inspected in Region 5.</p></div><div lang="zh-CN"><p>唯一的一处赋值“<code>comvar:= 2</code>”发生在区域 2 的末尾。结果，每次执行区域 2 之后只能接着执行区域 5。反过来，每次执行区域 5 之前也必定先执行过区域 2。这种次序允许我们使用传递变量“<code>asknum</code>”，在区域 2 中设置它，在区域 5 中查看它。</p></div></div>

<div class="bilingual-unit"><div lang="en"><p>For the uses of the transmission variables "<code>operanswer</code>" an analogous analysis can be made. Region 2 will be followed by Region 5 (see above); if here the final answer (A1 or A2) is interpreted, <code>operanswer[i]</code> is set before "<code>V(procsem[i])</code>", so that the transmission variable has been set properly before the process can (and will) enter Region 3, where its "<code>operanswer</code>" will be inspected. If in Region 5 the answer A3 is detected, the message interpreter set for this process "<code>procvar[i]:= 2</code>", thus allowing <em>once</em> in Region 6 the answer A4 or A5 for this process. Again "<code>V(procsem[i])</code>" is only performed after the assignment to <code>operanswer</code>. Thus we have verified that<br>a) <code>operanswer</code> is only set once by the message interpreter after a request in Region 2.<br>b) this <code>operanswer</code> will only be inspected in the following Region 3 after the request to set it has been fulfilled (in Region 5 or Region 6).<br>This completes the soundness of the use of the transmission variables "operanswer".</p></div><div lang="zh-CN"><p>对传递变量“<code>operanswer</code>”的使用，可以作类似的分析。区域 2 之后将接着执行区域 5（见上文）。如果在这里解释的是最终回答（A1 或 A2），那么设置 operanswer[i] 先于“V(procsem[i])”。这样，在该进程能够（也必将）进入区域 3 查看自己的“<code>operanswer</code>”以前，传递变量就已经妥善设置了。如果在区域 5 中发现回答是 A3，消息解释器便替这个进程设置“<code>procvar[i]:= 2</code>”，从而允许在区域 6 中对这个进程作一次 A4 或 A5 的回答。这里也同样要等给 operanswer 赋值以后才执行“V(procsem[i])”。这样，我们已经验证了：<br>a）在区域 2 中提出一次请求以后，消息解释器只给 operanswer 赋一次值。<br>b）只有在设置它的请求已得到满足（在区域 5 或区域 6 中）以后，才会在随后的区域 3 中查看这个 operanswer。<br>至此，对传递变量“<code>operanswer</code>”的使用就有了充分的根据。</p></div></div>

<div class="bilingual-unit"><div lang="en"><p>Inspection of the message interpreter (particularly the scheme of its states) shows<br>a) that a rejected message (Region 4) sooner or later is bound to give rise to Region 6<br>b) that wrong messages are ignored, giving the operator the opportunity to correct.</p></div><div lang="zh-CN"><p>检查消息解释器（特别是它的状态图）可以看出：<br>a）一条遭拒绝的消息（区域 4）迟早必定会引起区域 6 的执行。<br>b）错误的消息会被忽略，从而给操作员以改正的机会。</p></div></div>

<div class="bilingual-unit"><div lang="en"><p>By the above analysis we hope to have created sufficient confidence in the correctness of our construction. The analysis followed the steps already hinted at in section 5.2.1: after creation of the critical sections (with the aid of <code>mutex</code>), the latter are used to sequence Regions properly, thanks to which sequencing the transmission variables can be used unambiguously.</p></div><div lang="zh-CN"><p>经过上述分析，希望读者对这一构造的正确性已有足够的信心。分析所循的步骤在第 5.2.1 节里已经有所提示。先借助 mutex 建立临界区，再利用临界区妥善安排各个区域的执行次序。正是有了这种次序，传递变量才可以得到无歧义的使用。</p></div></div>

<span id="ewd123-362"></span>

## 6. The Problem of the Deadly Embrace.｜6. 死锁问题

<div class="bilingual-unit"><div lang="en"><p>In the introductory part of this section I shall draw attention to a rather logical problem that arises in the cooperation between various processes, when they have to share the same facilities. We have selected this problem for various reasons. Firstly it is a straightforward extension of the sound principle that no two persons can use a single compartment of a revolving door simultaneously. Seondly, its solution, which I regard as non-trivial and that will be given in section 6.1, gives us a nice example of more subtle cooperation rules than we have met before. Thirdly. it gives us the opportunity to illustrate (in section 6.2) a programming technique by which a further gain in clarity can be achieved.</p></div><div lang="zh-CN"><p>本节开头，我想请读者注意一个相当合乎逻辑的问题。各个进程彼此协作、需要共享同一批设施时，就会出现这个问题。选择它有几个理由。第一，它是这样一条可靠原则的直接推广：两个人不能同时使用一扇旋转门的同一格。第二，它的解法（我认为并不平凡，将在第 6.1 节给出）给我们提供了一个很好的例子，其中的协作规则比先前遇到的更为微妙。第三，它使我们有机会（在第 6.2 节）说明一种可使程序进一步清晰起来的编程技巧。</p></div></div>

<div class="bilingual-unit"><div lang="en"><p>Let me first give an example of the kind of sharing I have in mind.</p></div><div lang="zh-CN"><p>先举一个我心目中这类共享的例子。</p></div></div>

<div class="bilingual-unit"><div lang="en"><p>As "processes" we might take "programs", describing some computational process to be performed by a computer. Execution of such a computational process takes time, during which information must be stored in the computer. We restrict ourselves to thoses processes of which is known in advance<br>1)  the maximum demand on storage space and<br>2)  that the computational process will end, provided that storage space requested by the process will be put at the disposal of the computational process. The ending of the computational process will imply that its demand on storage space will reduce to zero.</p></div><div lang="zh-CN"><p>可以把“程序”拿来当“进程”，每个程序描述一个将由计算机执行的计算过程。执行这种计算过程需要时间，在这段时间内必须把信息保存在计算机中。我们只考虑事先知道以下两点的进程：<br>1）它对存储空间的最大需求。<br>2）只要把它所请求的存储空间交给它使用，这个计算过程就会结束。计算过程的结束意味着它对存储空间的需求将降为零。</p></div></div>

<div class="bilingual-unit"><div lang="en"><p>We assume that the available store has been subdivided into fixed size "pages" which, from the point of view of the programs can be regarded as equivalent.</p></div><div lang="zh-CN"><p>假定可用存储器已划分成大小固定的“页”。从程序的角度看，这些页可以认为是等价的。</p></div></div>

<div class="bilingual-unit"><div lang="en"><p>The actual demand on storage space, needed by a process, may be a function varying in time as the process proceeds —subject, of course, to the a priori known upper bound. We assume that the individual processes request from and return to "available store" in single page units. With "equivalence" (see the last word of the previous paragraph) is meant that a process, requiring a new page only asks for "a new page" but never for a special one or one out of a special group.</p></div><div lang="zh-CN"><p>一个进程实际需要的存储空间，可能随着进程的推进而随时间变化，当然还要受事先已知的上限约束。假定各进程向“可用存储器”申请和归还空间，都以单页为单位。所谓“等价”（见上段最后一个词），是说需要新的一页时，进程只要求给它“新的一页”，从不指明要某一页，或某一特定组中的一页。</p></div></div>

<div class="bilingual-unit"><div lang="en"><p>We now request that a process, once initiated, will get the opportunity —sooner or later— to complete its action and reject any organization in which it may happen that a process may have to be killed half way its activity, thereby throwing away the computation time already invested in it.</p></div><div lang="zh-CN"><p>现在我们要求，一个进程一经启动，迟早要有机会把自己的工作做完。凡有可能不得不把某个进程中途终止、因而把已经花在它身上的计算时间白白丢掉的组织方式，我们一概不接受。</p></div></div>

<div class="bilingual-unit"><div lang="en"><p>If the computer has to perform the different processes one after the other, the only condition that must be satisfied by a process is that its maximum demand does not exceed the total storage capacity.</p></div><div lang="zh-CN"><p>如果计算机必须逐个执行各进程，那么一个进程所须满足的唯一条件，就是它的最大需求不超过存储器的总容量。</p></div></div>

<div class="bilingual-unit"><div lang="en"><p>If, however, the computer can serve more than one process simultaneously, one can adhere to the rule that one only admits programs as long as the sum of their maximum demands does not exceed the total storage capacity. This rule, safe though it is, is unnecessarily restrictive, for it means that each process effectively occupies its maximum demand during the complete time of its execution. When we consider the following table (in which we regard the processes as "borrowing" pages from available store)</p></div><div lang="zh-CN"><p>然而，如果计算机能同时为不止一个进程服务，我们可以遵守这样一条规则：只有在各程序的最大需求之和不超过存储器总容量时，才接纳它们。这条规则安全固然安全，却作了不必要的限制，因为实际上它使每个进程在整个执行期间都占据了自己所需的最大空间。来看下表（我们把进程取得存储页看作向可用存储器“借”页）。</p></div></div>

<table><thead><tr><th scope="col"><span lang="en">process</span><br><span lang="zh-CN">进程</span></th><th scope="col"><span lang="en">maximum demand</span><br><span lang="zh-CN">最大需求量</span></th><th scope="col"><span lang="en">present loan</span><br><span lang="zh-CN">当前借款额</span></th><th scope="col"><span lang="en">further claim</span><br><span lang="zh-CN">还可请求的数额</span></th></tr></thead><tbody><tr><td>P1</td><td>80</td><td>40</td><td>40</td></tr><tr><td>P2</td><td>60</td><td><u> 20 + </u></td><td>40</td></tr><tr><td></td><td><span lang="en">available store = 100</span><br><span lang="zh-CN">可用存储空间 = 100</span></td><td>-  60</td><td>= 40</td></tr></tbody></table>

<div class="bilingual-unit"><div lang="en"><p>(a total store of 100 pages is assumed), we have a situation in which is still nothing wrong. If, however, both process request their next page and they should both get it, we should get the following situation:</p></div><div lang="zh-CN"><p>（假定存储器总共只有 100 页。）到这一步，情况仍然没有什么不妥。可是，如果两个进程都请求再借一页，而且都如愿以偿，我们就会得到下面这种局面。</p></div></div>

<table><thead><tr><th scope="col"><span lang="en">process</span><br><span lang="zh-CN">进程</span></th><th scope="col"><span lang="en">maximum demand</span><br><span lang="zh-CN">最大需求量</span></th><th scope="col"><span lang="en">present loan</span><br><span lang="zh-CN">当前借款额</span></th><th scope="col"><span lang="en">further claim</span><br><span lang="zh-CN">还可请求的数额</span></th></tr></thead><tbody><tr><td>P1</td><td>80</td><td>41</td><td>39</td></tr><tr><td>P2</td><td>60</td><td><u> 21 + </u></td><td>39</td></tr><tr><td></td><td><span lang="en">available store = 100</span><br><span lang="zh-CN">可用存储空间 = 100</span></td><td>-  62</td><td>= 38</td></tr></tbody></table>

<div class="bilingual-unit"><div lang="en"><p>This is an unsafe situation, for both processes might want to realize their full further claim before returning a single page to available store. So each of them may first need a further 39 pages, while there are only 38 available.</p></div><div lang="zh-CN"><p>这种局面不安全，因为两个进程都可能要先把自己剩余的全部额度借足，才肯向可用存储器归还哪怕一页。于是它们可能各自都还要先借 39 页，而可供借用的却只有 38 页。</p></div></div>

<div class="bilingual-unit"><div lang="en"><p>This situation, when one process can only continue provided the other one is killed first, is called "The Deadly Embrace". The problem to be solved is: how can we avoid the danger of the Deadly Embrace without being unnecessarily restrictive.</p></div><div lang="zh-CN"><p>这种只有先终止另一个进程，一个进程才能继续下去的局面，叫作“致命的拥抱”（死锁）。有待解决的问题是，怎样才能避免死锁的危险，又不施加不必要的限制。</p></div></div>

<span id="ewd123-376"></span>

### 6.1. The Banker's Algorithm.｜6.1. 银行家算法

<div class="bilingual-unit"><div lang="en"><p>A banker has a finite capital expressed in florins. He is willing to accept customers, that may borrow florins from him on the following conditions.</p></div><div lang="zh-CN"><p>一位银行家有一笔数额有限的资本，以弗罗林为单位。他愿意按以下条件接纳来向他借钱的客户。</p></div></div>

<div class="bilingual-unit"><div lang="en"><p>1. The customer makes the loan for a transaction that will be completed in a finite period of time.</p></div><div lang="zh-CN"><p>1．客户借款是为了办理一笔能在有限时间内完成的交易。</p></div></div>

<div class="bilingual-unit"><div lang="en"><p>2. The customer must specify in advance his maximum "need" for florins for this transaction.</p></div><div lang="zh-CN"><p>2．客户必须事先说明，为这笔交易最多“需要”（need）多少弗罗林。</p></div></div>

<div class="bilingual-unit"><div lang="en"><p>3. As long as the "loan" does not exceed the "need" stated in advance, the customer can increase or decrease his loan florin wise.</p></div><div lang="zh-CN"><p>3．只要“借款余额”（loan）不超过事先声明的“需要量”，客户可以逐枚弗罗林地增加或减少自己的借款。</p></div></div>

<div class="bilingual-unit"><div lang="en"><p>4. A customer may not complain, if he asks for an increase of the current loan and receives from the banker the answer "If I gave you the florin you ask for you would not exceed your stated need and therefore you are entitled to a next florin. At present, however, it is somewhat inconvenient for me to pay you, but I promise to send you the florin in due time."</p></div><div lang="zh-CN"><p>4．当客户要求增加现有借款时，如果银行家这样回答，他不得抱怨：“把你要的这枚弗罗林给你，你也不会超过事先声明的需要量，所以你有权再借一枚。不过眼下我付给你有些不方便，我答应到时候一定把这枚弗罗林送到你手上。”</p></div></div>

<div class="bilingual-unit"><div lang="en"><p>5. His guarantee that this moment will indeed arrive is founded on the banker's cautiousness and the fact that his co-customers are subjected to the same condition as he: that as soon as a customer has got the florin he asked for he will proceed with his transactions at a non-zero speed, i.e. within a finite period of time he will ask for a next florin or will return a florin or will finish the transaction, which implies that his complete loan has been returned (florin by florin).</p></div><div lang="zh-CN"><p>5．客户之所以能确信这个时刻一定会到来，靠的是银行家的谨慎，以及其他客户也都要遵守同他一样的条件。也就是说，一旦客户拿到所请求的那枚弗罗林，他就要以非零的速度继续自己的交易。在一段有限的时间以内，他或者再要一枚弗罗林，或者归还一枚，或者结束交易。结束交易意味着他已把全部借款（一枚一枚地）还清。</p></div></div>

<div class="bilingual-unit"><div lang="en"><p>The primary questions are</p></div><div lang="zh-CN"><p>首先要问的是</p></div></div>

<div class="bilingual-unit"><div lang="en"><p>a) under which conditions can the banker make the contract with a new customer?</p></div><div lang="zh-CN"><p>a）在什么条件下，银行家可以同一位新客户签订契约？</p></div></div>

<div class="bilingual-unit"><div lang="en"><p>b) under which conditions can the banker pay a (next) florin to a requesting customer without running into the danger of the Deadly Embrace?</p></div><div lang="zh-CN"><p>b）在什么条件下，银行家可以应客户的请求（再）付给他一枚弗罗林，而不致冒死锁的危险？</p></div></div>

<div class="bilingual-unit"><div lang="en"><p>The answer to question a) is simple: he can accept any customer, whose stated need does not exceed the banker's capital.</p></div><div lang="zh-CN"><p>问题 a）的答案很简单：只要客户声明的需要量不超过银行家的资本，银行家就可以接纳他。</p></div></div>

<div class="bilingual-unit"><div lang="en"><p>To answer question b) we introduce the following terminology.</p></div><div lang="zh-CN"><p>为了回答问题 b），引入以下术语。</p></div></div>

<div class="bilingual-unit"><div lang="en"><p>The banker has a fixed "capital" at his disposal; each new customer states in advance his maximum "need" and for each customer will hold</p></div><div lang="zh-CN"><p>银行家手头有数额固定的“资本”（capital）。每位新客户都事先声明自己的最大“需要量”（need）。对每位客户都有</p></div></div>

<div class="bilingual-unit"><div lang="en"><p><code>need[i] ≤ capital     </code>(for all <code>i</code>).</p></div><div lang="zh-CN"><p>need[i] ≤ capital（对所有 i 成立）。</p></div></div>

<div class="bilingual-unit"><div lang="en"><p>The current situation for each customer is characterized by his "<code>loan</code>". Each <code>loan</code> is initially = 0 and shall satisfy at any instant</p></div><div lang="zh-CN"><p>每位客户的当前情况由他的“借款余额”（loan）来刻画。每笔借款的初值都等于 0，并且在任何时刻都应满足</p></div></div>

<div class="bilingual-unit"><div lang="en"><p><code>0 ≤ loan[i] ≤ need[i]    </code> (for all <code>i</code>).</p></div><div lang="zh-CN"><p>0 ≤ loan[i] ≤ need[i]（对所有 i 成立）。</p></div></div>

<div class="bilingual-unit"><div lang="en"><p>A useful quantity to be derived from this is the maximum further "<code>claim</code>", given by</p></div><div lang="zh-CN"><p>由此可以推导出一个有用的量，即最多还可能提出多少“要求”（claim）。它由下式给出。</p></div></div>

<div class="bilingual-unit"><div lang="en"><p><code>claim[i] = need[i] - loan[i]</code> (for all <code>i</code>).</p></div><div lang="zh-CN"><p><code>claim[i] = need[i] - loan[i]</code>（对所有 <code>i</code> 成立）。</p></div></div>

<div class="bilingual-unit"><div lang="en"><p>Finally the banker notes the amount in "cash", given by</p></div><div lang="zh-CN"><p>最后，银行家还记下手头的“现金”（cash）数额，由下式给出。</p></div></div>

<div class="bilingual-unit"><div lang="en"><p><code>cash = capital - sum of the loans</code>.</p></div><div lang="zh-CN"><p>现金 = 资本 − 各笔借款余额之和。</p></div></div>

<div class="bilingual-unit"><div lang="en"><p>Obviously</p></div><div lang="zh-CN"><p>显然，</p></div></div>

<p><code>0 ≤ cash ≤ capital</code></p>

<div class="bilingual-unit"><div lang="en"><p>has to hold.</p></div><div lang="zh-CN"><p>必须成立。</p></div></div>

<div class="bilingual-unit"><div lang="en"><p>In order to decide, whether a requested florin can be paid to the customer, the banker essentially inspects the situation that would arise if he had paid it. If this situation is "safe", then he pays the florin, if the situation is not "safe", he has to say: "Sorry, but you have to wait.".</p></div><div lang="zh-CN"><p>为了决定能否把客户所要的那枚弗罗林付给他，银行家的办法实质上是考察假如已经付给了他，会出现什么局面。若这种局面“安全”，就把这枚弗罗林付给他。若“不安全”，银行家就得说：“对不起，你得等一等。”</p></div></div>

<div class="bilingual-unit"><div lang="en"><p>Inspection, whether a situation is safe amounts to inspection, whether all customer transactions can be guaranteed to be able to finish. The algorithm starts to investigate whether at least one customer has a claim not exceeding <code>cash</code>. If so, this customer can complete his transactions and therefore the algorithm investigates the remaining customers as if the first one had finished and returned its complete loan. Safety of the situation means, that all transactions can be finished, i.e. that the banker sees a way of getting all his money back.</p></div><div lang="zh-CN"><p>检查一种局面是否安全，归根结底就是检查能否保证所有客户的交易都可以完成。算法先查一查，是否至少有一位客户的剩余最大要求不超过手头的现金。若有，这位客户就能完成交易，因此算法在考察其余客户时，可以当作这位客户已经完成了交易，并把所借款项全部归还。局面安全意味着所有交易都能完成，也就是说，银行家看得到一条把钱全部收回来的途径。</p></div></div>

<div class="bilingual-unit"><div lang="en"><p>If the customers are numbered from 1 through <var style="font-style:normal">N</var>, the routine inspecting a situation can be written as follows:</p></div><div lang="zh-CN"><p>如果客户从 1 编号到 N，那么检查一种局面的例程可以写成如下形式。</p></div></div>

<pre data-language="ALGOL 60"><code><u>integer</u> free money; <u>Boolean</u> safe; <u>Boolean</u> <u>array</u> finish doubtful[1:N];
free money:= cash;
<u>for</u> i:= 1 <u>step</u> 1 <u>until</u> N <u>do</u> finish doubtful[i]:= <u>true</u>;
L:<u>for</u> i:= 1 <u>step</u> 1 <u>until</u> N <u>do</u>
<u>begin</u> <u>if</u> finish doubtful[i] <u>and</u> claim[i] ≤ free money <u>then</u>
      <u>begin</u> finish doubtful[i]:= <u>false</u>;
            free money:= free money + loan[i]; <u>goto</u> L
      <u>end</u>
<u>end</u>;
<u>if</u> free money = capital <u>then</u> safe:= <u>true</u> <u>else</u> safe:= <u>false</u>.</code></pre>

<div class="bilingual-unit"><div lang="en"><p>The above routine inspects any situation. An improvement of the Algorithm has been given by L.Zwanenburg, who takes into account that the only situations to be investigated are those, where, starting from a <u>safe</u> situation, a florin has been tentatively given to <code>customer[j]</code>. As soon as "<code>finish doubtful[j]:= <u>false</u></code>" can be executed the algorithm can decide directly on safety of the situation, for apparently this tempted payment was reversible: This short cut will be implemented in the program in the next section.</p></div><div lang="zh-CN"><p>上述例程可以检查任意一种局面。L. Zwanenburg 对算法作了改进。他考虑到，实际需要检查的局面，全都是从一个安全局面出发，试着付给客户 j 一枚弗罗林后得到的。只要可以执行“<code>finish doubtful[j]:= false</code>”，算法就可以直接判定这个局面是安全的，因为显然这笔试付款可以收回。下一节的程序会采用这条捷径。</p></div></div>

<span id="ewd123-404"></span>

### 6.2. The Banker's Algorithm Applied.｜6.2. 银行家算法的应用

<div class="bilingual-unit"><div lang="en"><p>In this example, the florins are processes as well. (Each florin, say, represents the use of a magnetic tape deck; the loan of a florin is then the permission to use one of the tape decks.)</p></div><div lang="zh-CN"><p>在这个例子里，每枚弗罗林本身也是一个进程。（譬如说，每枚弗罗林代表一台磁带机的使用权，那么借到一枚弗罗林，就是获准使用其中的一台磁带机。）</p></div></div>

<div class="bilingual-unit"><div lang="en"><p>We assume, that the customers are numbered from 1 through <var style="font-style:normal">N</var> and that the florins are numbered from 1 through <var style="font-style:normal">M</var>. Each customer has a variable "florin number" in which, after each granting of a florin, it can find the number of the florin it has just borrowed; also each florin has a variable "customer number" in which it can find by which customer it has been borrowed.</p></div><div lang="zh-CN"><p>假定客户的编号从 1 到 N，弗罗林的编号从 1 到 M。每位客户有一个变量“<code>florin number</code>”。每次银行家准予借出一枚弗罗林后，客户都可以从这个变量中查到刚借到的那一枚的编号。同样，每枚弗罗林都有一个变量“<code>customer number</code>”，可以从中查到借走自己的是哪位客户。</p></div></div>

<div class="bilingual-unit"><div lang="en"><p>Each customer has a state variable "<code>cusvar</code>", where "<code>cusvar</code> = 1" means "I am anxious to borrow." (otherwise "<code>cusvar</code> = 0); each florin has a state variable "<code>flovar</code>", where "<code>flovar</code> = 1" means "I am anxious to get borrowed, i.e. I am in cash." (otherwise "<code>flovar</code>= 0"). Each customer has a binary semaphore "<code>cussem</code>", each florin has a binary semaphore "<code>flosem</code>", which will be used in the usual manner.</p></div><div lang="zh-CN"><p>每位客户都有一个状态变量“<code>cusvar</code>”。“<code>cusvar = 1</code>”表示“我急着要借钱”（否则“<code>cusvar = 0</code>”）。每枚弗罗林也有一个状态变量“<code>flovar</code>”。“<code>flovar = 1</code>”表示“我急着要被借出去，也就是说，我在现金里”（否则“<code>flovar = 0</code>”）。每位客户都有一个二元信号量“<code>cussem</code>”，每枚弗罗林都有一个二元信号量“<code>flosem</code>”，用法同往常一样。</p></div></div>

<div class="bilingual-unit"><div lang="en"><p>We assume that each florin is borrowed and returned upon customer indication, but that he cannot finish the loan of a florin immediately. After the customer has indicated that he has no further use for this florin, the florin may not be instantaneously available for a next use. It is, as if the customer can say to a borrowed florin "run home to the banker". The actual loan will only be ended after the florin has indeed returned into cash: of its return into the banker's cash it will signal the customer from which it came via a customer semaphore "<code>florin returned</code>". A P-operation on this semaphore should guard the customer for an inconscious overdraft. Before each florin request the customer will perform a P-operation on its "<code>florin returned</code>"; the initial value of "<code>florin returned</code>" will be "= <code>need</code>".</p></div><div lang="zh-CN"><p>我们假定，每枚弗罗林的借出和归还都由客户发出指示，但客户不能立即结束一枚弗罗林的借期。客户即使已经表明自己不再需要这枚弗罗林，它也未必能马上投入下一次使用。情形仿佛是，客户可以对借来的一枚弗罗林说：“跑回银行家那里去吧。”要等它确实回到现金里，这笔借款才真正结束。弗罗林回到银行家的现金里时，会通过一个属于客户的信号量“<code>florin returned</code>”（弗罗林已归还），向刚才借用它的客户发出信号。在这个信号量上执行一次 P 操作，就可以防止客户不知不觉地透支。每次请求一枚弗罗林之前，客户都要在自己的“<code>florin returned</code>”上执行一次 P 操作。“<code>florin returned</code>”的初值将等于 need。</p></div></div>

<div class="bilingual-unit"><div lang="en"><p>We assume that the constant integers "<code>N</code>" and "<code>M</code>" (=<code>capital</code>) and the constant integer array "<code>need</code>" are declared and defined in the universe in which the following program is embedded.</p></div><div lang="zh-CN"><p>我们假定，整数常量“N”和“M”（等于 capital）以及整数常量数组“<code>need</code>”，都已经在下面这段程序所嵌入的外部环境中声明并定义。</p></div></div>

<div class="bilingual-unit"><div lang="en"><p>The procedure "<code>try to give to</code>" is made into a Boolean procedure, the value of which indicates whether a delayed request for a florin has been granted. In the florin program it is exploited that returning a florin may at most give rise to a single delayed request now being granted. (If more than one type of facility is shared under control of the banker, this will no longer hold. Jumping out of the for loop to the statement labeled "leave" at the end of the florin program is then not permissible.)</p></div><div lang="zh-CN"><p>我们把过程“<code>try to give to</code>”写成了一个布尔过程，它的值指明一个曾被推迟的借款请求是否已得到满足。弗罗林的程序利用了这样一个事实：归还一枚弗罗林，至多能使一个先前被推迟的请求现在得到满足。（如果由银行家控制共享的设施有不止一种，这一点就不再成立。那时就不能在弗罗林程序末尾跳出 for 循环，转到标号为“<code>leave</code>”的语句了。）</p></div></div>

<pre data-language="ALGOL 60"><code><u>begin</u> <u>integer</u> <u>array</u> loan, claim, cussem, cusvar, florin number, florin
                    returned[1 :N],
                    flosem, flovar, customer number[1:M];
      <u>integer</u> mutex, cash, k;
      <u>Boolean</u> <u>procedure</u> try to give to (j); <u>value</u> j; <u>integer</u> j;
      <u>begin</u> <u>if</u> cusvar[j] = 1 <u>then</u>
            <u>begin</u> <u>integer</u> i, free money;
                  <u>Boolean</u> <u>array</u> finish doubtful[1:N];
                  free money:= cash - 1;
                  claim[j]:= claim[j] - 1; loan[j]:= loan[j] + 1;
                  <u>for</u> i:= 1 <u>step</u> 1 <u>until</u> N <u>do</u> finish doubtful[i]:= <u>true</u>;
              L0: <u>for</u> i:= 1 <u>step</u> 1 <u>until</u> N <u>do</u>
                  <u>begin</u> <u>if</u> finish doubtful[i] <u>and</u> claim[i] ≤ free money <u>then</u>
                        <u>begin</u> <u>if</u> i ≠ j <u>then</u>
                              <u>begin</u> finish doubtful[i]:= <u>false</u>;
                                    free money:= free money + loan[i];
                                    <u>goto</u> L0
                              <u>end</u>
                                     <u>else</u>
                              <u>begin</u> <u>comment</u> Here more sophisticated ways for
                                    selecting a free florin may be implemented;
                                    i:= 0;
                                L1: i:= i + 1; <u>if</u> flovar[i] = 0 <u>then</u> <u>goto</u> L1;
                                    florin number[j]:= i;
                                    customer number[i]:= j;
                                    cusvar[j]:= 0; flovar[i]:= 0:
                                    cash:= cash - 1;
                                    try to give to:= <u>true</u>;
                                    V(cussem[j]); V(flosem[i]); <u>goto</u> L2
                              <u>end</u>
                        <u>end</u>
                  <u>end</u>;
                  claim[j]:= claim[j] + 1; loan[j]:= loan[j] -1
            <u>end</u>;
            try to give to:= <u>false</u>;
L2:   <u>end</u>;
      mutex:= 1; cash:= M;
      <u>for</u> k:= 1 <u>step</u> 1 <u>until</u> N <u>do</u>
      <u>begin</u> loan[k]:= 0; cussem[k]:= 0; cusvar[k]:= 0; claim[k]:= need[k];
            florin returned[k]:= need[k]
      <u>end</u>;
      <u>for</u> k:= 1 <u>step</u> 1 <u>until</u> M <u>do</u>
      <u>begin</u> flosem[k]:= 0; flovar[k]:= 1 <u>end</u>;
      <u>parbegin</u>
customer 1: <u>begin</u>....................<u>end</u>;
              .
              .
              .
              .
              .
customer N: <u>begin</u>....................<u>end</u>;
florin 1:   <u>begin</u>....................<u>end</u>;
              .
              .
              .
              .
              .
florin M: <u>begin</u>....................<u>end</u>
      <u>parend</u>
<u>end</u></code></pre>

<div lang="zh-CN"><p><strong>程序注释译文</strong></p><p>这里可以实现一些更精巧的方法，选出一枚空闲的弗罗林。</p></div>

<div class="bilingual-unit"><div lang="en"><p>In customer "<code>n</code>", the request for a new florin consists of the following sequence of statements:</p></div><div lang="zh-CN"><p>在客户“n”的程序中，请求再借一枚弗罗林由下面这一串语句组成。</p></div></div>

<pre data-language="ALGOL 60"><code>P(florin returned[n]);
P(mutex);
cusvar[n]:= 1; try to give to (n);
V(mutex);
P(cussem[n]) ;</code></pre>

<div class="bilingual-unit"><div lang="en"><p>after completion of the last statement "<code>florin number[n]</code>" gives the identity of the florin just borrowed, the customer has the opportunity to use it and the duty to return it in due time to the banker.</p></div><div lang="zh-CN"><p>最后一条语句执行完毕后，“<code>florin number[n]</code>”就指明了刚借到的是哪一枚弗罗林。客户有机会使用它，也有义务适时把它还给银行家。</p></div></div>

<div class="bilingual-unit"><div lang="en"><p>The structure of a florin is as follows:</p></div><div lang="zh-CN"><p>一枚弗罗林的程序结构如下。</p></div></div>

<pre data-language="ALGOL 60"><code>florin m:
<u>begin</u> <u>integer</u> h;
start:P(flosem[m]);
      "Now "customer number[m]" identifies the customer that has borrowed it.
      The florin can serve that customer until it has finished the task
      required from it during this loan. To return itself to the cash, the
      florin proceeds as follows:"
      claim[customer number[m]]:= claim[customer number[m]] + 1;
      loan[customer number[m]]:= loan[customer number[m]] - 1;
      flovar[m]:= 1 ; cash:= cash + 1;
      V(florin returned[customer number[m]]);
      <u>for</u> h:= 1 <u>step</u> 1 <u>until</u> N <u>do</u>
            <u>begin</u> <u>if</u> try to give to(h) <u>then</u> <u>goto</u> leave <u>end</u>;
leave:V(mutex);
      <u>goto</u> start
<u>end</u></code></pre>

<div lang="zh-CN"><p><strong>程序注释译文</strong></p><p>现在，“<code>customer number[m]</code>”指明借走这枚弗罗林的客户。它可以一直为这位客户服务，直到完成本次借出期间交给它的任务。为使自己回到现金里，这枚弗罗林按如下步骤行事。</p></div>

<div class="bilingual-unit"><div lang="en"><p><u>Remark.</u> Roughly speaking a successful loan can only take place when two conditions are satisfied: the <code>florin</code> must be requested and the <code>florin</code> must be available. In this program the mechanism of <code>cusvar</code> and <code>cussem</code> is also used (by the customer), when the requested <code>florin</code> is immediately available, likewise the mechanism of <code>flovar</code> and <code>flosem</code> is also used (by the <code>florin</code>) if, after its return to cash, it can immediately be borrowed again by a waiting customer. This programming technique has been suggested by C.Ligtmans and P.A.Voorhoeve, and I mention it because in the case of more intricate rules of cooperation it has given rise to a simplification that proved to be indispensable. The underlying cause of this increase in simplicity it that the dynamic way through the topological structure of the program no longer distinguishes between an actual delay or not, just as in the case of the P-operation itself.</p></div><div lang="zh-CN"><p>注。粗略说来，借款要成功，必须满足两个条件：有人要借这枚弗罗林，并且有这枚弗罗林可借。在这个程序里，即使所求的那枚弗罗林立刻就可借到，客户也照样使用 cusvar 和 cussem 这套机制。同样，弗罗林即使一回到现金里就能立即被某位等待中的客户重新借走，也照样使用 flovar 和 flosem 这套机制。这种编程技巧是 C. Ligtmans 和 P. A. Voorhoeve 提出来的。我之所以提起它，是因为在协作规则更复杂的情形下，它所带来的简化已被证明不可或缺。之所以变得比较简单，根本原因在于，不论实际有没有发生等待，执行时穿过程序拓扑结构的路径都不再有所区别，正如 P 操作本身一样。</p></div></div>

<span id="ewd123-418"></span>

## 7. Concluding Remarks.｜7. 结束语

<div class="bilingual-unit"><div lang="en"><p>In the literature one sometimes finds a sharp distinction between "concurrent programming" —more than one central processor operating on the same job— and "multiprogramming" —a single processor dividing its time between different jobs—. I have always felt that this distinction was rather artificial and therefore confusing. In both cases we have, macroscopically speaking, a number of sequential processes that have to cooperate with each other and our discussions on this cooperation apply equally well to "concurrent programming" as to "multiprogramming" or any mixture of the two. What in concurrent programming is spread out in space (c.q. equipment) is in multiprogramming spread out in time: the two present themselves as different implementations of the same logical structure and I regard the development of a tool to describe and form such structures themselves, i.e. independent of these implementational differences, as one of the major contributions of the work from which this monograph has been born. As a specific example of this unifying train of thought I should like to mention —for those that are only meekly interested in multiprocessors, multiprogramming and the like— the complete symmetry between a normal sequential computer on the one hand and its periferal gear on the other (as displayed, for instance, in Section 4.3: "The Bounded Buffer").</p></div><div lang="zh-CN"><p>在文献中，有时会看到人们把“并发程序设计”（一个以上的中央处理器在同一项作业上工作）和“多道程序设计”（一个处理器把时间分给不同作业）截然分开。我一直觉得，这种区分颇为人为，因而容易引起混乱。在这两种情况下，从宏观上说，我们都有若干个必须相互协作的顺序进程。我们对这种协作的讨论同样适用于“并发程序设计”“多道程序设计”，也适用于二者的任意组合。并发程序设计在空间上铺开的东西（例如设备），在多道程序设计中则铺开在时间上。两者呈现为同一种逻辑结构的不同实现。我认为，孕育这本专著的工作有一项主要贡献，就是发展出一种工具，可以撇开这些实现上的差别，直接描述和构造这种结构本身。为了给这种统一的思路举个具体的例子，我想向那些对多处理器、多道程序设计之类的事情兴趣不大的读者指出，普通的顺序计算机与它的外围设备之间存在着完全的对称性（例如第 4.3 节“有界缓冲区”所示）。</p></div></div>

<div class="bilingual-unit"><div lang="en"><p>Finally I should like to express, once more, my concern about the correctness of programs, because I am not too sure, whether all of it is duly reflected in what I have written.</p></div><div lang="zh-CN"><p>最后，我想再次表达我对程序正确性的关切，因为我不大有把握，我写下的这些文字是否已把这种关切充分表达出来。</p></div></div>

<div class="bilingual-unit"><div lang="en"><p>If I suggest methods by which we could try to attain a greater security, then this is of course more psychology than, say, mathematics. I have the feeling that for the Human Mind it is just terribly hard to think in terms of processing evolving in time and that our greatest aid in controling them is by attaching meanings to the values of identified quantities. For instance, in the program section</p></div><div lang="zh-CN"><p>如果我提出一些办法，让我们可以试着获得更大的把握，那当然更属于心理学的范畴，而离譬如数学远一些。我感到，要人脑去思考随时间展开的处理过程，实在是难极了。控制这些过程时，对我们帮助最大的，是给一些明确指定的量的各个取值赋予含义。例如，对于下面这段程序</p></div></div>

<pre data-language="ALGOL 60"><code>    i:= 10;
L0: x:= sqrt(x); i:=i - 1;
    <u>if</u> i &gt; 0 <u>then</u> <u>goto</u> L0</code></pre>

<div class="bilingual-unit"><div lang="en"><p>we conclude that the operation "<code>x:=sqrt(x)</code>" is repeated ten times, but I have the impression that we can do so by attaching to "<code>i</code>" the meaning of "the number of times that the operation "<code>x:=sqrt(x)</code>" still has to be repeated". (I know that in discussing program verification, Dr.P.Naur has introduced the term "the general snapshot"; in all probability we have here a trivial example of it.) But we should be aware of the fact that such a timeless meaning (a statement of fact or relation) is not permanently correct: immediately after the execution of "<code>x:=sqrt(x)</code>" but before that of the subsequent "<code>i:= i - 1</code>" the value of "<code>i</code>" is "one more than the number of times that the operation "<code>x:= sqrt(x)</code>" still has to be repeated". In other words: we have to specify at what stages of the process such a meaning is applicable and, of course, it must be applicable in every situation where we rely on this meaning in the reasoning that convinces us of the desired overall performance of the program.</p></div><div lang="zh-CN"><p>我们得出结论，操作“x:= sqrt(x)”要重复十次。不过依我看，我们之所以能得出这个结论，是因为赋予了“i”这样一个含义：“操作 x:= sqrt(x) 还须重复的次数”。（我知道 P. Naur 博士在讨论程序验证时引入了“通用快照”这个术语。我们这里很可能就是一个简单的例子。）可是我们应当意识到，这样一种不带时间的含义（对某个事实或关系的陈述），并非永远正确。刚执行完“x:= sqrt(x)”、还没有执行接下来的“i:= i − 1”时，“i”的值比“操作 x:= sqrt(x) 还须重复的次数”多一。换句话说，我们必须指明，在进程的哪些阶段，这种含义才适用。当然，在我们为确信程序整体行为符合期望而进行的推理中，凡是依赖这种含义的场合，它都必须适用。</p></div></div>

<div class="bilingual-unit"><div lang="en"><p>In purely sequential programming, as in the above example, the regions of applicability of such meanings are usually closely connected with places in the program text (if not, we have just a tricky and probably messy program). In multiprogramming we have seen —in particular in Section 5.2.1— that it is a worth-while effort to create such regions of applicability of meaning very consciously. The recognition of the hierarchical difference between the presence of a message and the message itself, here forced upon us, might give a clue even to clearer uniprogramming.</p></div><div lang="zh-CN"><p>在纯粹的顺序程序设计中，正如上例所示，这种含义的适用范围通常同程序文本中的位置密切相关（要是没有这种联系，那多半是碰上了一个刁钻、很可能还乱七八糟的程序）。在多道程序设计中，我们已经看到，尤其是在第 5.2.1 节里看到，十分自觉地为各种含义创造这样的适用范围，是值得下功夫的。这里迫使我们认识到，“有一条消息”与“消息本身”在层次上有所区别。这一点或许还能给我们一些启示，使单道程序也写得更清楚。</p></div></div>

<div class="bilingual-unit"><div lang="en"><p>For example. if I am married to one out of ten wives, numbered from 1 through 10, this fact may be represented by the value of a variable "<var style="font-style:normal">wife number</var>", associated with me. If I may also be single, it is a commonly used programmer's device to code the state of the bachelor as an eleventh value, say "<var style="font-style:normal">wife number</var> = 0". The meaning of the value of this variable then becomes 'If my <var style="font-style:normal">wife number</var> is = 0, then I am single, otherwise it gives the number of my wife." The moral is that the introduction of a separate Boolean variable "<var style="font-style:normal">married</var>" might have been more honest.</p></div><div lang="zh-CN"><p>举例说，如果我娶了编号从 1 到 10 的十位妻子中的一位，就可以用同我关联的一个变量“<code>wife number</code>”（妻子编号）的值来表示这个事实。如果我也可能是单身，程序员惯用的手法是用第十一个值，譬如“<code>wife number = 0</code>”，给单身汉这种状态编码。于是这个变量的值的含义就变成了：“如果我的妻子编号等于 0，我就是单身，否则它给出我妻子的编号。”这个例子给人的教益是，另行引入一个布尔变量“<code>married</code>”（已婚），或许更为诚实。</p></div></div>

<div class="bilingual-unit"><div lang="en"><p>We know that the von Neumann type machine derives its power and flexibility from the fact that it treats all words in store on the same footing. It is often insufficiently realized that, thereby, it gives the user the duty to impose structure wherever recognizable.</p></div><div lang="zh-CN"><p>我们知道，冯·诺依曼型机器的威力和灵活性来自它对存储器中的所有字一视同仁。人们往往没有充分意识到，这也就把一种责任交给了使用者：凡是能辨认出结构的地方，都要赋予相应的结构。</p></div></div>

<div class="bilingual-unit"><div lang="en"><p>Sometimes it is. It has often been quoted as The Great Feature of the Von Neumann type machine that it can modify its own instructions, but most modern algorithmic translators, however, create an object program that remains in its entire execution phase just as constant as the original source text. Instead of chaotically modifying its own instructions just before or after their execution, creation of instructions and execution of these instructions now occur in different sequenced regions: the translation phase and the execution phase. And this for the benefit of us all.</p></div><div lang="zh-CN"><p>有时人们确实意识到了这一点。人们常把能够修改自身指令称为冯·诺依曼型机器的一大特色。可是，现代大多数算法语言翻译程序生成的目标程序，在整个执行阶段中，都同最初的源文本一样恒定。现在，指令的生成和这些指令的执行分属先后有序的两个不同区域，即翻译阶段和执行阶段。过去那种在指令执行前后杂乱无章地改写自身指令的做法也就用不着了。这对我们大家都有好处。</p></div></div>

<div class="bilingual-unit"><div lang="en"><p>It is my firm belief that in each process of some complexity the variables occurring in it admit analogous hierarchical orderings and that, when these hierarchies are clearly recognizable in the program text, the gain in clarity of the program and in efficiency of the implementation will be considerable. If this monograph gives any reader a clearer indication of what kind of hierarchical ordering can be expected to be relevant, I have reached one of my dearest goals. And may we not hope, that a confrontation with the intricacies of Multiprogramming gives us a clearer understanding of what Uniprogramming is all about?</p></div><div lang="zh-CN"><p>我坚信，在每个稍有复杂性的进程中，其中的变量都容许作类似的层次安排。当这些层次能够在程序文本中清楚地辨认出来时，程序的清晰程度和实现的效率都会有可观的提高。如果这本专著能使哪怕一位读者更清楚地看出，什么样的层次安排有望切中要害，我就已经达到了自己最为珍视的目标之一。我们是否还可以希望，同多道程序设计的种种复杂性正面交锋，会使我们对单道程序设计究竟是怎么一回事有更清楚的理解呢？</p></div></div>
