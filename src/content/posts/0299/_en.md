---
author: "Edsger W. Dijkstra"
pubDatetime: 2026-12-12T13:30:03+00:00
timezone: "UTC"
title: "Cooperating Sequential Processes"
contentType: "paper-translation"
area: "concurrent-programming"
lang: "en"
draft: false
featured: false
tags: ["Paper", "Concurrent Programming", "Semaphores", "Mutual Exclusion", "Deadlock"]
description: "Mutual exclusion, semaphores, cooperation between processes, bounded buffers, and deadlock."
sourceDigest: "5dc3ead3b5f75e9ecd0fe9803afe5e74419795024725183c292f8e33bbfa7908"
---

<aside class="source-note">

- Edsger W. Dijkstra · [Cooperating Sequential Processes](https://www.cs.utexas.edu/~EWD/ewd01xx/EWD123.PDF)
- EWD123, 1965 · Programming Languages, 1968, 43–112
- [E. W. Dijkstra Archive](https://www.cs.utexas.edu/~EWD/transcriptions/EWD01xx/EWD123.html) · Transcription by Nick James and Ham Richards · 2007-12-04
- © E. W. Dijkstra · [Original PDF](/reposts/0299/original.pdf)

</aside>

<p><strong>Table of Contents.</strong></p>

<nav aria-label="Table of Contents"><ol style="list-style:none;padding-inline-start:0"><li style="padding-inline-start:0em"><a href="#ewd123-0">Preface.</a></li><li style="padding-inline-start:0em"><a href="#ewd123-5">0. Introduction</a> · 0</li><li style="padding-inline-start:0em"><a href="#ewd123-10">1. On the Nature of Sequential Processes.</a> · 1</li><li style="padding-inline-start:0em"><a href="#ewd123-62">2. Loosely Connected Processes.</a> · 10</li><li style="padding-inline-start:1em"><a href="#ewd123-68">2.1. A Simple Example.</a> · 11</li><li style="padding-inline-start:1em"><a href="#ewd123-94">2.2. The Generalized Mutual Exclusion Problem.</a> · 19</li><li style="padding-inline-start:1em"><a href="#ewd123-123">2.3. A Linguistic Interlude.</a> · 22</li><li style="padding-inline-start:0em"><a href="#ewd123-146">3. The Mutual Exclusion Problem Revisited.</a> · 26</li><li style="padding-inline-start:1em"><a href="#ewd123-148">3.1. The Need for a More Realistic Solution.</a> · 26</li><li style="padding-inline-start:1em"><a href="#ewd123-156">3.2. The Synchronizing Primitives.</a> · 28</li><li style="padding-inline-start:1em"><a href="#ewd123-165">3.3. The Synchronizing Primitives Applied to the Mutual Exclusion Problem.</a> · 30</li><li style="padding-inline-start:0em"><a href="#ewd123-170">4. The General Semaphore.</a> · 31</li><li style="padding-inline-start:1em"><a href="#ewd123-171">4.1. Typical Uses of the General Semaphore.</a> · 31</li><li style="padding-inline-start:1em"><a href="#ewd123-184">4.2. The Superfluity of the General Semaphore.</a> · 35</li><li style="padding-inline-start:1em"><a href="#ewd123-199">4.3. The Bounded Buffer.</a> · 39</li><li style="padding-inline-start:0em"><a href="#ewd123-202">5. Cooperation via Status Variables.</a> · 40</li><li style="padding-inline-start:1em"><a href="#ewd123-210">5.1. An Example of a Priority Rule.</a> · 41</li><li style="padding-inline-start:1em"><a href="#ewd123-241">5.2. An Example of Conversations</a> · 48</li><li style="padding-inline-start:2em"><a href="#ewd123-304">5.2.1. Improvements of the Previous Program.</a> · 61</li><li style="padding-inline-start:2em"><a href="#ewd123-339">5.2.2. Proving the Correctness.</a> · 68</li><li style="padding-inline-start:0em"><a href="#ewd123-362">6. The Problem of the Deadly Embrace.</a> · 73</li><li style="padding-inline-start:1em"><a href="#ewd123-376">6.1. The Banker's Algorithm.</a> · 75</li><li style="padding-inline-start:1em"><a href="#ewd123-404">6.2. The Banker's Algorithm Applied</a> · 77</li><li style="padding-inline-start:0em"><a href="#ewd123-418">7. Concluding Remarks.</a> · 82</li></ol></nav>

<span id="ewd123-0"></span>

## Preface

<p>The main purpose of this preface is to explain the specification "Preliminary Version", appearing on the title page of these lecture notes. They have been prepared under considerable time pressure, circumstances under which I was unable to have my use of the English language corrected by a native, circumstances under which I was unable first to try out different methods of presentation. As they stand, I hope that they will serve their two primary purposes: to give my students a guide as to what I am telling and to give my Friends and Relations an idea of what I am doing.</p>

<p>The future fate of this manuscript, that may prove to be a monograph in statu nascendi, will greatly depend on their reactions to it. I am greatly indebted, in advance, to any reader who is so kind as to take the trouble to give his comments, either in the form of suggestions how the presentation or the material itself could be improved, or in the form of an appreciation. From the latter comments I will try to get an idea whether it is worth-while to pursue this effort any further and to prepare a publication fit for and agreeable to a wider public.</p>

<p>Already at this stage I should like to express my gratitude to many: to my collaborators C.Bron (in particular for his scrutinous screening of the typed version), to A.N.Habermann, F.J.A.Hendriks, C.Ligtmans and P.A. Voorhoeve for many stimulating and clarifying discussions on the subject itself, to the Department of Mathematics of the Technological University, Eindhoven, for the opportunity to spend my time on the problems dealt with and to lecture on their solutions and also —trivial as it may seem, this is nevertheless vital:— for putting at my private disposal a type writer with a character set in complete accordance with my personal wishes.</p>

<p>E.W.Dijkstra<br>Department of Mathematics<br>Technological University<br>P.O. Box 513<br>EINDHOVEN<br>The Netherlands</p>

<span id="ewd123-5"></span>

## 0. Introduction.

<p>These lectures are intended for all those that expect that in their future activities they will become seriously involved in the problems that arise in either the design or the more advanced applications of digital information processing equipment; they are further intended for all those that are just interested.</p>

<p>The applications I have in mind are those in which the activity of a computer must include the proper reacting to a possibly great variety of messages that can be sent to it at unpredictable moments, a situation which occurs in process control, traffic control, stock control, banking applications, automization of information flow in large organizations, centralized computer service and, finally, all information systems in which a number of computers are coupled to each other.</p>

<p>The desire to apply computers in the ways sketched above has often a strong economic motivation, but in these lectures the not unimportant question of efficiency will not be stressed too much. We shall occupy ourselves much more with the logical problems which arise, for example, when speed ratios are unknown, communication possibilities restricted etc. We intend to do so in order to create a clearer insight into the origin of the difficulties we shall meet and into the nature of our solutions. To decide whether under given circumstances the application of our techniques is economically attractive or not falls outside the scope of these lectures.</p>

<p>I regret that I cannot offer a fully worked out theory, complete with Greek letter formulae, so to speak. The only thing I can do under the present circumstances is to offer a variety of problems, together with solutions. And in discussing these, we can only hope to bring as much system into it as we possibly can, to find which concepts are relevant, as we go along. May everyone that follows me along this road enjoy the fascination of these intriguing problems as much as I do!</p>

<span id="ewd123-10"></span>

## 1. On the Nature of Sequential Processes.

<p>Our problem field proper is the cooperation between two or more sequential processes. Before we can enter this field, however, we have to know quite clearly what we call "a sequential process". To this preliminary question the present section is devoted.</p>

<p>I should like to start my elucidation with the comparison of two machines to do the same example job, the one a non-sequential machine, the other a sequential one.</p>

<p>Let us assume that of each of four quantities, named "<var>a</var>[1]", "<var>a</var>[2]", "<var>a</var>[3]" and "<var>a</var>[4]" respectively, the value is given. Our machine has to process these values in such a way that, as its reaction, it "tells" us, which of the four quantities has the largest value. E.g. in the case:</p>

<p><var>a</var>[1] = 7, <var>a</var>[2] = 12, <var>a</var>[3] = 2, <var>a</var>[4] = 9</p>

<p>the answer to be produced is "<var>a</var>[2]" (or only "2". giving the index value pointing to the maximum element).</p>

<p>Note that the desired answer would become incompletely defined if the set of values were —in order— "7, 12, 2, 12". for then there is no unique largest element and the answer "<var>a</var>[2]" would have been as good (or as bad) as "<var>a</var>[4]". This is remedied by the further assumption, that of the four values given, no two are equal.</p>

<p>Remark 1. If the required answer would have been the maximum value occuring among the given ones, then the last restriction would have been superfluous, for then the answer corresponding to the value set "7, 12, 2, 12" would have been "12".</p>

<p>Remark 2. Our restriction "Of the four values no two are equal" is still somewhat loosely formulated, for what do we mean by "equal"? In the processes to be constructed pairs of values will be compared with one another and what is really meant is, that every two values will be sufficiently different, so that the comparator will unambiguously decide, which of the two is the largest one. In other words, the difference between any two must be large compared with "the resolving power" of our comparators.</p>

<p>We shall first construct our non-sequential machine. When we assume our given values to be represented by currents, we can imagine a comparator consisting of a two-way switch, the position of which is schematically controlled by the currents in the coils of electromagnets as in Fig.1 and Fig.2.</p>

<figure><a href="/reposts/0299/redrawn-01.png"><img src="/reposts/0299/redrawn-01.png" alt="Fig. 1" loading="lazy" width="420" style="height:auto;max-width:100%;margin-inline:auto"></a><figcaption><p>Fig. 1. <var>x</var> &lt; <var>y</var></p></figcaption></figure>

<figure><a href="/reposts/0299/redrawn-02.png"><img src="/reposts/0299/redrawn-02.png" alt="Fig. 2" loading="lazy" width="420" style="height:auto;max-width:100%;margin-inline:auto"></a><figcaption><p>Fig. 2. <var>y</var> &lt; <var>x</var></p></figcaption></figure>

<p>When current <var>y</var> is larger than current <var>x</var>, the left electromagnet pulls harder than the right one and the switch switches to the left (Fig.1) and the input <var>A</var> is connected to output <var>B</var>; if current <var>x</var> is the larger one, we shall get the situation (Fig.2) where the input <var>A</var> is connected to output <var>C</var>.</p>

<p>In our diagrams we shall omit the coils and shall represent such a comparator by a small box</p>

<figure><a href="/reposts/0299/redrawn-08.png"><img src="/reposts/0299/redrawn-08.png" alt="Comparison of y and x" loading="lazy" width="275" style="height:auto;max-width:100%;margin-inline:auto"></a></figure>

<p>only representing at the top side the input and at the bottom side the two outputs. The currents to be led through the coils are identified in the question written inside the box and the convention is, that the input will be connected to the right hand side output when the answer to the question is "Yes", to the left hand side output when the answer is "No".</p>

<figure><a href="/reposts/0299/redrawn-03.png"><img src="/reposts/0299/redrawn-03.png" alt="Fig. 3" loading="lazy" width="660" style="height:auto;max-width:100%;margin-inline:auto"></a><figcaption><p>Fig. 3.</p></figcaption></figure>

<p>Now we can construct our machine as indicated in Fig.3. At the output side we have drawn four indicator lamps, one of which will light up to indicate the answer.</p>

<p>In Fig.4 we indicate the position of the switches when the value set "7, 12, 2, 9" is applied to it. In the boxes the positions of the switches are indicated, wires not connected to the input are drawn blotted.</p>

<figure><a href="/reposts/0299/redrawn-04.png"><img src="/reposts/0299/redrawn-04.png" alt="Fig. 4" loading="lazy" width="600" style="height:auto;max-width:100%;margin-inline:auto"></a><figcaption><p>Fig.4.</p></figcaption></figure>

<p>We draw the reader's attention to the fact that now only the positions of the three switches that connect output 2 to the input, matter; the reader is invited to convince himself that the position of the other three switches is indeed immaterial.</p>

<p>It is also good to give a moment attention to see what happens in time when our machine of Fig.3 is fed with four "value currents". Obviously it cannot be expected to give the correct answer before the four value currents are going through the coils. But one cannot even expect it to indicate the correct answer as soon as the currents are applied, for the switches must get into their correct position and this may take some time. In other words: as soon as the currents are applied (simultaneously or the one after the other) we must wait a period of time —characteristic for the machine— and after that the correct answer will be shown at the output side. What happens in this waiting time is immaterial, provided that it is long enough for all the switches to find their final position. They may start switching simultaneously, the exact order in which they attain their final position is immaterial and, therefore, we shall not pay any attention to it any more.</p>

<p>From the logical point of view the switching time can be regarded as a marker on the time axis: before it the input data have to be supplied, after it the answer is available.</p>

<p>In the use of our machine the progress of time is only reflected in the obvious "before - after" relation, which tells us, that we cannot expect an answer before the question has been properly put. This sequence relation is so obvious (and fundamental) that it cannot be regarded as a characteristic property of our machine. And our machine is therefore called a "non-sequential machine" to distinguish it from the kind of equipment —or processes that can be performed by it— to be described now.</p>

<p>Up till now we have interpreted the diagram of Fig.3 as the (schematic) picture of a machine to be built in space. But we can interpret this same diagram in a very different manner if we place ourselves in the mind of the electron entering at the top input and wondering where to go. First it finds itself faced with the question whether "<var>a</var>[1] &lt; <var>a</var>[2]" holds. Having found the answer to this question, it can proceed. Depending on the previous answer it will enter one of the two boxes "<var>a</var>[1] &lt; <var>a</var>[3]" or "<var>a</var>[2] &lt; <var>a</var>[3]", i.e. it will only know what to investigate next, after the first question has been answered. Having found the answer to the question selected from the second line, it will know which question to ask from the third line and having found this last answer it will now know which bulb should start to glow. Instead of regarding the diagram of Fig.3 as that of a machine, the parts of which are spread out in space, we have regarded it as rules of behaviour, to be followed in time.</p>

<p>With respect to our earlier interpretation two differences are highly significant. In the first interpretation all six comparators started working simultaneously, although finally only three switch positions matter. In the second interpretation only three comparisons are actually evaluated —the wondering electron asks itself three questions— but the price of this gain is that they have to be performed the one after the other, as the outcome of the previous one decides what to ask next. In the second interpretation three questions have to be asked in <em>sequence</em>, the one after the other. The existence of such an order relation is the distinctive feature of the second interpretation which in contrast to the first one is therefore called "a sequential process". We should like to make two remarks.</p>

<p>Remark 3. In actual fact, the three comparisons will each take a finite amount of time (switching time", "decision time" or, to use the jargon, "execution time") and as a result the total time taken will at least be equal to the sum of these three execution times. We stress once more, that for many investigations these executions can be regarded as ordered markers on a scaleless time axis and that it is only the relative ordering that matters from this (logical) point of view.</p>

<p>Remark 4. As a small side line we note that the two interpretations (call them "simultaneous comparisons" and "sequential comparisons") are only extremes. There is a way of, again, only performing three comparisons, in which two of them can be done independently from one another, i.e. simultaneously; the third one, however, can only be done, after the other two have been completed. It can be represented with the aid of a box in which two questions are put and which, as a result, has four possible exits, as in Fig.5.</p>

<figure><a href="/reposts/0299/redrawn-05.png"><img src="/reposts/0299/redrawn-05.png" alt="Fig. 5" loading="lazy" width="700" style="height:auto;max-width:100%;margin-inline:auto"></a><figcaption><p>Fig.5.</p></figcaption></figure>

<p>The total time taken will be at least the sum of the comparison execution times. The process is of the first kind in the sense that the first two comparisons can be performed simultaneously, it is of sequential nature as the third comparison can only be selected from the second line when the first two have both been completed.</p>

<p>We return to our purely sequential interpretation. Knowing that the diagram is meant for purely sequential interpretation we can take advantage of this circumstance make the description of the "rules of behaviour" more compact. The idea is, that the two questions on the second line —only one of which will be actually asked— are highly similar: the questions on the same line only differ in the subscript value of the left operand of the comparison. And we may ask ourselves: "Can we map the questions on the same line of Fig.3 on a single question ?"</p>

<p>This can be done, but it implies that the part that varies along a line —i.e. the subscript value in the left operand— must be regarded as a parameter, the task of which is to determine which of the questions mapped on each other is meant, when its turn to be executed has come. Obviously the value of this parameter must be defined by the past history of the process.</p>

<p>Such parameters, in which past history can be condensed for future use are called <i>variables</i>. To indicate that a new value has to be assigned to it we use the so-called assignment operator ":=" (read: "becomes"), a kind of directed equality sign which defines the value of the left hand side in terms of the value of the right hand side.</p>

<p>We hope that the previous paragraph is sufficient for the reader to recognize also in the diagram of Fig.6 a set of "rules of behaviour". Our variable is called <i>i</i>; if the reader wonders, why the first question, which is invariably "<var>a</var>[1] &lt; <var>a</var>[2] ?" is not written that way, he is kindly requested to have some patience.</p>

<figure><a href="/reposts/0299/redrawn-06.png"><img src="/reposts/0299/redrawn-06.png" alt="Fig. 6" loading="lazy" width="360" style="height:auto;max-width:100%;margin-inline:auto"></a><figcaption><p>Fig.6</p></figcaption></figure>

<p>When we have followed the rules of Fig.6 as intended from top till bottom, the final value of <var>i</var> will identify the maximum value, viz. <var>a</var>[<var>i</var>].</p>

<p>The transition from the scheme of Fig.3 to the one of Fig.6 is a drastic change, for the last "rules of behaviour" can only be interpreted sequentially. And this is due to the introduction of the variable <var>i</var>: having only <var>a</var>[1], <var>a</var>[2], <var>a</var>[3] and <var>a</var>[4] available as values to be compared, the question "<var>a</var>[i] &lt; <var>a</var>[2] ?" is meaningless, unless it is known for which value of <var>i</var> this comparison has to be made.</p>

<p>Remark 5. It is somewhat unhappy that the jargon of the trade calls the thing denoted by <var>i</var> a variable, because in normal mathematics, the concept of a variable is a completely timeless concept. Time has nothing to do with the <var>x</var> in the relation</p>

<p>sin(2 * <var>x</var>) = 2 * sin(<var>x</var>) * cos(<var>x</var>) ;</p>

<p>if such a variable ever denotes a value, it denotes "any value".</p>

<p>Each time, however, that a variable in a sequential process is used —such as <var>i</var> in "<var>a</var>[<var>i</var>]"— it denotes a very specific value, viz. the last value assigned to it, and nothing else! As long as no new value is assigned to a variable, it denotes a constant value!</p>

<p>I am, however, only too hesitant to coin new terms: firstly it would make this monograph unintendedly pretentious, secondly I feel that the (fashionable!) coining of new terms often adds as much to the confusion in one way as it removes in the other. I shall therefore stick to the term "variable".</p>

<p>Remark 6. One may well ask, what we are actually doing, when we introduce a variable without specifying, for instance, a domain for it, i.e. a set of values which is guaranteed to comprise all its future actual values. We shall not pursue this any further here.</p>

<p>Now we are going to subject our scheme to a next transformation. In Fig.3 we have "wrapped up" the lines, now we are going to wrap up the scheme of Fig.6 in the other direction, an operation to wich we are invited by the repetitive nature of it and which can be performed at the price of a next variable, "<code>j</code>" say.</p>

<figure><a href="/reposts/0299/redrawn-07.png"><img src="/reposts/0299/redrawn-07.png" alt="Fig. 7" loading="lazy" width="440" style="height:auto;max-width:100%;margin-inline:auto"></a><figcaption><p>Fig.7</p></figcaption></figure>

<p>The change is a dramatic one, for the fact that the original problem was to identify the maximum value among <em>four</em> given values is no longer reflected in the "topology" of the rules of behaviour: in Fig.7 we only find the number "4" mentioned once. By introducing another variable, say <var>n</var>, and replacing the "4" in Fig.7 by <var>n</var> we have suddenly the rules of behaviour to identify the maximum occurring among the <var>n</var> elements <var>a</var>[1], <var>a</var>[2], .......,<var>a</var>[<var>n</var>] and this practically only for the price that before application, the variable <var>n</var> must be put to its proper value.</p>

<p>I called the change a dramatic one, for now we have not only given rules of behaviour which must be interpreted sequentially —this was already the case with Fig.6— but we have devised a single mechanism for identifying the maximum value among any number of given elements, whereas our original non-sequential machine could only be built for a previously well-defined number of elements. We have mapped our comparisons in time instead of in space, and if we wish to compare the two methods, it is as if the sequential machine "extends itself" in terms of Fig.3 as the need arises. It is our last transition which displays the sequential processes in their full glory.</p>

<p>The technical term for what we have called "rules of behaviour" is an algorithm or a program. (It is not customary to call it "a sequential program" although this name would be fully correct.) Equipment able to follow such rules, "to execute such a program" is called "a general purpose sequential computer" or "computer" for short; what happens during such a program execution is called "a sequential process".</p>

<p>There is a commonly accepted technique of writing algorithms without the need of such pictures as we have used, viz. ALGOL 60 ("ALGOL" being short for Algorithmic Language). For a detailed discussion of ALGOL 60 I must refer the reader to the existing literature. We shall use it in future, whenever convenient for our purposes.</p>

<p>For the sake of illustration we shall describe the algorithm of Fig.7 (but for <var>n</var> instead of "4") by a sequence of ALGOL statements:</p>

<pre data-language="ALGOL 60"><code>      i:= 1; j:= 1;
back: <u>if</u> j ≠ n <u>then</u>
        <u>begin</u> j:= j + 1;
              <u>if</u> a[i] &lt; a[j] <u>then</u> i:= j;
              <u>goto</u> back
        <u>end</u>.</code></pre>

<p>The first two statements: "<code>i:= 1; j:= 1</code>" are —I hope— self-explanatory. Then comes "<code>back:</code>", a so-called label, used to identify this place in the program. Then comes "<code><u>if</u> j ≠ n <u>then</u></code>", a so-called conditional clause. If the condition expressed by it is satisfied, the following statement will be performed, otherwise it will be skipped. (Another example of it can be found two lines lower.) When the extent of the program which may have to be skipped presents itself primarily as a sequence of more than one statement, then one puts the so-called statement brackets "<code><u>begin</u></code>" and "<code><u>end</u></code>" around this sequence, thereby making it into a single statement as far as its surroundings are concerned. (This is entirely analogous to the effect of parentheses in algebraic formulae, such as "<var>a</var> * (<var>b</var> + <var>c</var>)" where the parenthesis pair indicates that the whole expression contained within it is to be taken as factor.) The last statement "<code><u>goto</u> back</code>" means that the process should be continued at the point thus labeled; it does exactly the same thing for us as the upward leading line of Fig.7.</p>

<span id="ewd123-62"></span>

## 2. Loosely Connected Processes.

<p>The subject matter of this monograph is the cooperation between loosely connected sequential processes and this section will be devoted to a thorough discussion of a simple, but representative problem, in order to give the reader some feeling for the problems in this area.</p>

<p>In the previous section we have described the nature of a single sequential process, performing its sequence of actions autonomously, i.e. independent of its surroundings as soon as it has been started.</p>

<p>When two or more of such processes have to cooperate with each other, they must be connected, i.e. they must be able to communicate with each other in order to exchange information. As we shall see below, the properties of these means of intercommunication play a vital role.</p>

<p>Furthermore, we have stipulated that the processes should be connected loosely; by this we mean that apart from the (rare) moments of explicit intercommunication, the individual processes themselves are to be regarded as completely independent of each other. In particular we disallow any assumption about the relative speeds of the different processes. (Such an assumption —say"processes geared to the same clock"— could be regarded as implicit intercommunication.) This independence of speed ratios is in strict accordance with our appreciation of the single sequential process: its only essential feature is, that its elementary steps are performed in sequence. If we prefer to observe the performance with a chronometer in our hand, we may do so, but the process itself remains remarkably unaffected by this observation.</p>

<p>I warn the reader that my consistent refusal to make any assumptions about the speed ratios will at first sight appear as a mean trick to make things more difficult than they already are. I feel, however, fully justified in my refusal. Firstly, we may have to cope with situations in which, indeed, very little is known about the speeds. For instance, part of the system may be a manually operated input station, another part of the system might be such, that it can be stopped externally for any period of time, thus reducing its speed temporarily to zero. Secondly —and this is much more important— when we think that we can rely upon certain speed ratios, we shall discover that we have been "pound foolish and penny wise". True that certain mechanisms can be made simpler under the assumption of speed ratio restrictions. The verification, however, that such an assumption is always justified, is in general extremely tricky and the task to make, in a reliable manner, a well behaved structure out of many interlinked components is seriously aggravated when such "analogue interferences" have to be taken into account as well. (For one thing: it will make the proper working a rather unstable equilibrium, sensitive to any change in the different speeds, as may easily arise by replacement of a component by another —say, replacement of a line printer by a faster model— or reprogramming of a certain portion.)</p>

<span id="ewd123-68"></span>

### 2.1. A Simple Example.

<p>After these introductory remarks I shall discuss the first problem.</p>

<p>We consider two sequential processes, "process 1" and "process 2", which for our purposes can be regarded as cyclic. In each cycle a so-called "critical section" occurs, critical in the sense that the processes have to be constructed in such a way, that at any moment at most one of the two is engaged in its critical section. In order to effectuate this mutual exclusion the two processes have access to a number of common variables. We postulate, that inspecting the present value of such a common variable and assigning a new value to such a common variable are to be regarded as indivisible, non-interfering actions. I.e. when the two processes assign a new value to the same common variable "simultaneously", then the assignments are to be regarded as done the one after the other, the final value of the variable will be one of the two values assigned, but never a "mixture" of the two. Similarly, when one process inspects the value of a common variable "simultaneously" with the assignment to it by the other one, then the first process will find either the old or the new value, but never a mixture.</p>

<p>For our purposes ALGOL 60 as it stands is not suited, as ALGOL 60 has been designed to describe one single sequential process. We therefore propose the following extension to enable us to describe parallellism of execution. When a sequence of statements —separated by semicolons as usual in ALGOL 60— is surrounded by the special statement bracket pair "<code><u>parbegin</u></code>" and "<code><u>parend</u></code>", this is to be interpreted as parallel execution of the constituent statements. The whole construction —let us call it "a parallel compound"— can be regarded as a statement. Initiation of a parallel compound implies simultaneous initiation of all its constituent statements, its execution is completed after the completion of the execution of all its constituent statements. E.g.:</p>

<pre data-language="ALGOL 60"><code><u>begin</u> S1; <u>parbegin</u> S2; S3; S4 <u>parend</u>; S5 <u>end</u></code></pre>

<p>(in which <code>S1</code>, <code>S2</code>, <code>S3</code>. <code>S4</code> and <code>S5</code> are used to indicate statements) means that after the completion of <code>S1</code>, the statements <code>S2</code>. <code>S3</code> and <code>S4</code> will be executed in parallel, and only when they are all finished, then the execution of statement <code>S5</code> will be initiated.</p>

<p>With the above conventions we can describe our first solution:</p>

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

<p>(Note for the inexperienced ALGOL 60 reader. After "<u><code>begin</code></u>" in the first line we find the so-called declaration "<code><u>integer</u></code> <code>turn</code>", thereby sticking to the rule of ALGOL 60 that program text is not allowed to refer to variables without having introduced them with the aid of a declaration. As this declaration occurs after the "<code><u>begin</u></code>" of the outermost statement bracket pair it means that for the whole duration of the program a variable has been introduced that will only take on integer values and to which the program text can refer by means of the name "<code>turn</code>".)</p>

<p>The two processes communicate with each other via the common integer "<code>turn</code>", the value of which indicates which of the two processes is the first to perform (or rather: to finish) its critical section. From the program it is clear that after the first assignment, the only possible values of the variable "<code>turn</code>" are 1 and 2. The condition for process 2 to enter its critical section is that it finds at some moment "<code>turn ≠ 1</code>", i.e. "<code>turn = 2</code>". But the only way in which the variable "<code>turn</code>" can get this value is by the assignment "<code>turn:= 2</code>" in process 1. As process 1 performs this assignment only at the completion of its critical section, process 2 can only initiate its critical section after the completion of critical section 1. And critical section 1 could indeed be initiated, because the initial condition "<code>turn = 1</code>" implied "<code>turn ≠ 2</code>", so that the potential wait cycle, labeled <code>L1</code>, was initially inactive. After the assignment "<code>turn:= 2</code>" the roles of the two processes are interchanged. (N.B. It is assumed that the only references to the variable "<code>turn</code>" are the ones explicitly shown in the program.)</p>

<p>Our solution, though correct, is, however, unnecessarily restrictive: after the completion of critical section 1, the value of the variable "<code>turn</code>" becomes "2", and it must be =1 again, before the next entrance into critical section 1. As a result the only admissible succession of critical sections is the strictly alternating one "1,2,1,2,1,2,1,.....", in other words, the two processes are synchronized. In order to stress explicitly that this is not the kind of solution we wanted, we impose the further condition "If one of the processes is stopped well outside its critical section, this is not allowed to lead to potential blocking of the other process.". This makes our previous solution unacceptable and we have to look for another.</p>

<p>Our second effort works with two integers "<code>c1</code>" and "<code>c2</code>", where c = 0 / 1 respectively will indicate that the corresponding process in inside / outside its critical section respectively. We may try the following construction:</p>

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

<p>The first assignments set both <code>c</code>'s = 1, in accordance with the fact that the processes are started outside their critical sections. During the entire execution of critical section 1 the relation "<code>c1</code> = 0" holds and the first line of process 2 is effectively a wait "Wait as long as process 1 is in its critical section.". The trial solution gives indeed some protection against simultaneity of critical section execution, but is, alas, too simple, because it is wrong. Let first process 1 find that <code>c2</code> = 1; let process 2 inspect <code>c1</code> immediately afterwards, then it will (still) find <code>c1</code> = 1. Both processes, having found that the other is not in its critical section, will conclude that they can enter their own section safely!</p>

<p>We have been too optimistic, we must play a safer game. Let us invert, at the beginning of the parallel processes, the inspection of the "<code>c</code>" of the other and the setting of the own "<code>c</code>". We then get the construction:</p>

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

<p>It is worth while to verify that this solution is at least completely safe. Let us focus our attention on the moment that process 1 finds <code>c2</code> = 1 and therefore decides to enter its critical section. At this moment we can conclude<br>     1) that the relation "<code>c1</code> = 0" already holds and will continue to hold until process 1 has completed the execution of its critical section,<br>     2) that, as "<code>c2</code> = 1" holds, process 2 is well outside its critical section, which it cannot enter as long as "<code>c1</code> = 0" holds, i.e. as long as process 1 is still engaged in its critical section.<br>Thus the mutual exclusion is indeed guaranteed.</p>

<p>But this solution, alas, must also be rejected: in its safety measures it has been too drastic, for it contains the danger of definite mutual blocking. When after the assignment "<code>c1:= 0</code>" but yet before the inspection of <code>c2</code> (both by process 1) process 2 performs the assignment "<code>c2:= 0</code>" then both processes have arrived at label <code>L1</code> or <code>L2</code> respectively and both relations "<code>c1</code> = 0" and "<code>c2</code> = 0" hold, with the result that both processes will wait upon each other until eternity. Therefore also this solution must be rejected.</p>

<p>It was OK to set one's own "<code>c</code>" before inspecting the "<code>c</code>" of the other, but it was wrong to stick to one's own <code>c</code>-setting and just to wait. This is (somewhat) remedied in the following construction:</p>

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

<p>This construction is as safe as the previous one and, when the assignments "<code>c1:= 0</code>" and "<code>c2:= 0</code>" are performed "simultaneously" it will not necessarily lead to mutual blocking ad infinitum, because both processes will reset their own "<code>c</code>" back to 1 before restarting the entry rites, thereby enabling the other process to catch the opportunity. But our principles force us to reject also this solution, for the refusal to make any assumptions about the speed ratio implies that we have to cater for all speeds, and the last solution admits the speeds to be so carefully adjusted that the processes inspect the other's "<code>c</code>" only in those periods of time that its value is = 0. To make clear that we reject such solutions that only work with some luck, we state our next requirement: "If the two processes are about to enter their critical sections, it must be impossible to devise for them such finite speeds, that the decision which one of the two is the first to enter its critical section is postponed until eternity.".</p>

<p>In passing we note, that the solution just rejected is quite acceptable everyday life. E.g., when two people are talking over the telephone and they are suddenly disconnected, as a rule both try to reestablish the connection. They both dial and if they get the signal "Number Engaged", they put down the receiver and, if not already called, they try "some" seconds later. Of course, this may coincide with the next effort of the other party, but as a rule the connection is reestablished succesfully after very few trials. In our mechanical circumstances, however, we cannot accept this pattern of behaviour: our parties might very well be identical!</p>

<p>Quite a collection of trial solutions have been shown to be incorrect and at some moment people that had played with the problem started to doubt whether it could be solved at all. To the Dutch mathematician Th.J.Dekker the credit is due for the first correct solution. It is, in fact, a mixture of our previous efforts: it uses the "safe sluice" of our last constructions, together with the integer "<code>turn</code>" of the first one, but only to resolve the indeterminateness when neither of the two immediately succeeds. The initial value of "<code>turn</code>" could have been 2 as well.</p>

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

<p>We shall now prove the correctness of this solution. Our first observation is that each process only operates on its own "<code>c</code>". As a result process 1 inspects "<code>c2</code>" only while "<code>c1</code> = 0", it will only enter its critical section provided it finds "<code>c2</code> = 1"; for process 2 the analogous observation can be made.</p>

<p>In short, we recognize the safe sluice of our last constructions and the solution is safe in the sense that the two processes can never be in their critical sections simultaneously. The second part of the proof has to show that in case of doubt the decision which of the two will be the first to enter cannot be postponed until eternity. Now we should pay some attention to the integer "<code>turn</code>": we note that assignment to this variable only occurs at the end —or, if you wish: as part— of critical sections and therefore we can regard the variable "<code>turn</code>" as a constant during this decision process. Suppose that "<code>turn</code> = 1". Then process 1 can only cycle via <code>L1</code>, that is with "<code>c1</code> = 0" and only as long as it finds "<code>c2</code> = 0". But if "<code>turn</code> = 1" then process 2 can only cycle via <code>B2</code>, but this state implies "<code>c2</code> = 1", so that process 1 cannot and is bound to enter its critical section. For "<code>turn</code> = 2" the mirrored reasoning applies. As third and final part of the proof we observe that stopping, say, process 1 in "<code>remainder of cycle 1</code>" will not restrict process 2: the relation "<code>c1</code> = 1" will then hold and process 2 can enter its critical section gaily, quite independent of the current value of "<code>turn</code>". And this completes the proof of the correctness of Dekker's solution. Those readers that fail to appreciate its ingenuity are kindly asked to realize, that for them I have prepared the ground by means of a carefully selected set of rejected constructions.</p>

<span id="ewd123-94"></span>

### 2.2. The Generalized Mutual Exclusion Problem.

<p>The problem of section 2.1 has a natural generalization: given <var>N</var> cyclic processes, each with a critical section, can we construct them in such a way, that at any moment at most one of them is engaged in its critical section? We assume the same means of intercommunication available, i.e. a set of commonly accessible variables. Furthermore our solution has to satisfy the same requirements, that stopping one process well outside its critical section may in no way restrict the freedom of the others, and that if more than one process is about to enter its critical section, it must be impossible to devise for them such finite speeds, that the decision which one of them is the first one to enter its critical section, can be postponed until eternity.</p>

<p>In order to be able to describe the solution in ALGOL 60, we need the concept of the array. In section 2.1 we had to introduce a "<code>c</code>" for each of the two processes and we did so by declaring</p>

<pre data-language="ALGOL 60"><code><u>integer</u> c1, c2 .</code></pre>

<p>Instead of enumerating the quantities, we can declare —under the assumption that "<code>N</code>" has a well defined positive value—</p>

<pre data-language="ALGOL 60"><code><u>integer</u> <u>array</u> c[1 : N]</code></pre>

<p>which means, that at one stroke we have introduced <var>N</var> integers, accessible under the names</p>

<pre data-language="ALGOL 60"><code>c[subscript],</code></pre>

<p>where "<code>subscript</code>" might take the values 1, 2, ....... <var>N</var>.</p>

<p>The next new ALGOL 60 feature we shall use is the so-called "for clause", which we shall use in the following form:</p>

<pre data-language="ALGOL 60"><code><u>for</u> j:= 1 <u>step</u> 1 <u>until</u> N <u>do</u> statement S ,</code></pre>

<p>and which enables us to express repetition of "<code><var>statement S</var></code>" quite conveniently. In principle, the <code>for</code> clause implies that "<code><var>statement S</var></code>" will be executed <var>N</var> times, with "<code>j</code>" in succession = 1, = 2, ......, = <var>N</var>. (We have added "in principle", for via a goto statement as constituent part of <var><code>statement S</code></var> and leading out of it, the repetition can be ended earlier.)</p>

<p>Finally we need the logical operator that in this monograph is denoted by "and". We have met the conditional clause in the form:</p>

<p><code><u>if</u> <var>condition</var> <u>then</u> <var>statement</var> .</code></p>

<p>We shall now meet:</p>

<p><code><u>if</u> <var>condition</var> 1 <u>and</u> <var>condition</var> 2 <u>then</u> <var>statement S</var> .</code></p>

<p>meaning that <var><code>statement S</code></var> will only be executed if "<var><code>condition</code></var> 1" and "<code><var>condition</var></code> 2" are both satisfied. (Once more we should like to stress that this monograph is not an ALGOL 60 programming manual: the above —loose!— explanations of ALGOL 60 have only been introduced to make this monograph as self-contained as possible.)</p>

<p>With the notational aids just sketched we can describe our solution for fixed <var>N</var> as follows.</p>

<p>The overall structure is:</p>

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

<p>The first declaration introduces two arrays with <var>N</var> + 1 elements each, the next declaration introduces a single integer "<code>turn</code>". In the following <u><code>for</code></u> clause this variable "<code>turn</code>" is used to take on the successive values 1, 2, 3,......, <var>N</var>, so that the two arrays are initialized with all elements = 1. Then "<code>turn</code>" is set = 0 (i.e. none of the processes, numbered from 1 onwards, is privileged). After this the <var>N</var> processes are started simultaneously.</p>

<p>The <var>N</var> processes are all similar. The structure of the <var>i</var>-th process is as follows (1 ≤ <var>i</var> ≤ <var>N</var>) :</p>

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

<p>Remark. The description of the <var>N</var> individual processes starts with declaration <code>"<u>integer</u> j</code>". According to the rules of ALGOL 60 this means that each process introduces its own, private integer "<code>j</code>" (a so-called "local quantity").</p>

<p>We leave the proof to the reader. It has to show again:<br>1) that at any moment at most one of the processes is engaged in its critical section<br>2) that the decision which of the processes is the first to enter its critical section cannot be postponed until eternity<br>3) that stopping a process in its "remainder of cycle" has no effect upon the others.</p>

<p>Of these parts, the second one is the most difficult one. (Hint: as soon as one of the processes has performed the assignment "<code>turn:= i</code>", no new processes can decide to assign their number to <code>turn</code> before a critical section has been completed. Mind that two processes can decide "simultaneously" to assign their<var> </var><code>i</code>-value to <code>turn</code>!)</p>

<p>(Remark, that can be skipped at first reading.) The program just described inspects the value of "<code>b[turn]</code>" where both the array "<code>b</code>" and the integer "<code>turn</code>" are in common store. We have stated that inspecting a single variable is an indivisible action and inspecting "<code>b[turn]</code>" can therefore only mean: inspect the value of "<code>turn</code>", and if this happens to be = 5, well, then inspect "<code>b[5]</code>". Or, in more explicit ALGOL:</p>

<pre data-language="ALGOL 60"><code>process i: <u>begin</u> <u>integer</u> j, k;
                      .
                      .
                      .
                      .
                  k:= turn; <u>if</u> b[k] = 1 <u>then</u>........ ,</code></pre>

<p>implying that by the time that "<code>b[k]</code>" is inspected, "<code>turn</code>" may already have a value different from the current one of "<code>k</code>".<br>Without the stated limitations in communicating with the common store, a possible interpretation of "the value of <code>b[turn]</code>" would have been "the value of the element of the array <code>b</code> as indicated by the current value of <code>turn</code>". In so-called uniprogramming —i.e. a single sequential process operating on quantities local to it— the two interpretations are equivalent. In multiprogramming, where other active processes may access and change the same common information, the two interpretations make a great difference: In particular for the reader with extensive experience in uniprogramming this remark has been inserted as an indication of the subtleties of the games we are playing.</p>

<span id="ewd123-123"></span>

### 2.3. A Linguistic Interlude.

<p>(This section may be skipped at first reading.)</p>

<p>In section 2.2. we described the cooperation of <var>N</var> processes; in the overall structure we used a vertical sequence of dots between the brackets "<code><u>parbegin</u></code>" and "<code><u>parend</u></code>". This is nothing but a loose formalism, suggesting to the human reader how to compose in our notation a set of <var>N</var> cooperating sequential processes, under the condition that the value of <var>N</var> has been fixed beforehand. It is a suggestion for the construction of 3, 4 or 5071 cooperating processes, it does not give a formal description of <var>N</var> such cooperating processes in which <var>N</var> occurs as a parameter, i.e. it is not a description, valid for amy value of <var>N</var>.</p>

<p>It is the purpose of this section to show that the concept of the so-called "recursive procedure" of ALGOL 60 caters for this. This concept will be sketched briefly.</p>

<p>We have seen, how after "<code><u>begin</u></code>" declarations could occur in order to introduce and to name either single varibles (by enumeration of their names) or whole ordered sets of variables (viz. in the array declaration). With the so-called "procedure declaration" we can define and name a certain action; such an action may then be invoked by using its name as a statement, thereby supplying the parameters, to which the action should be applied.</p>

<p>As an illustration we consider the following ALGOL 60 program:</p>

<pre data-language="ALGOL 60"><code><u>begin</u> <u>integer</u> a, b;
      <u>procedure</u> square(u, v); <u>integer</u> u, v;
           <u>begin</u> u:= v * v <u>end</u>;
   L: square(a, 3); square(b, a); square(a, b)
<u>end</u> .</code></pre>

<p>In the first line the integer named "<code>a</code>" and "<code>b</code>" are declared. The next line declares the procedure named "<code>square</code>", operating on two parameters, which are specified to be single integers (and not, say, complete arrays). This line is called "the procedure heading". The immediately following statement —the so-called "procedure body"— describes by definition the action named: in the third line —in which the bracket pair "<code><u>begin</u>....<u>end</u></code>" is superfluous— it is told that the action of "<code>square</code>" is to assign to the first parameter the square of the value of the second one. Then, labeled "<code>L</code>", comes the first statement. Before its execution the values of both "<code>a</code>" and "<code>b</code>" are undefined, after its execution "<code>a</code> = 9". After the execution of the next statement, the value of "<code>b</code>" is therefore = 81, after the execution of the last statement, the value of "<code>a</code>" is =6561, the value of "<code>b</code>" is still = 81.</p>

<p>In the previous example the procedure mechanism was essentially introduced as a means for abreviation, a means for avoiding to have to write down the "body" three times, although we could have done so quite easily:</p>

<pre data-language="ALGOL 60"><code><u>begin</u> <u>integer</u> a, b;
    L: a:= 3 * 3; b:= a * a; a:= b * b
<u>end</u>.</code></pre>

<p>When the body is much more complicated than in this example, a program along the latter lines tends indeed to be much more lengthy.</p>

<p>This technique of "substituting for the call the appropriate version of the body" is, however, no longer possible as soon as the procedure is a so-called recursive one, i.e. may call itself. It is then, that the procedure really enlarges the expressive power of the programming language.</p>

<p>A simple example might illustrate the recursive procedure. The greatest common divisor of two given natural numbers is<br>1) if they have the same value equal to this value<br>2) if they have different values equal to the greatest common divisor of the smallest of the two and their difference.</p>

<p>In other words, if the greatest common divisor is not trivial (first case) the problem is replaced by finding the greatest common divisor of two smaller numbers.<br>(In the following program the insertion "<code><u>value</u> v, w;</code>" can be skipped by the reader as being irrelevant for our present purposes; it indicates that for the parameters listed the body is only interested in the numerical value of the actual parameter, as supplied by the call.)</p>

<pre data-language="ALGOL 60"><code><u>begin</u> <u>integer</u> a;
      <u>procedure</u> GCD(u, v, w); <u>value</u> v, w; <u>integer</u> u, v, w;
      <u>begin</u> <u>if</u> v = w <u>then</u> u:= v
                     <u>else</u>
                <u>begin</u> <u>if</u> v &lt; w <u>then</u> GCD(u, v, w - v)
                               <u>else</u> GCD(u, v - w, w)
                <u>end</u>;
      GCD(a, 12, 33)
<u>end</u>.</code></pre>

<p>(In this example the more elaborate form of the conditional statement is used, viz.:</p>

<p><code><u>if</u> <var>condition</var> <u>then</u> <var>statement 1</var> <u>else</u> <var>statement 2</var>  </code> ,</p>

<p>meaning that if "<var><code>condition</code></var>" is satisfied,"<code><var>statement 1</var></code>" will be executed and "<code><var>statement 2</var></code>" will be skipped, and that if "<var><code>condition</code></var>" is not satisfied, "<code><var>statement 1</var></code>" will be skipped and "<code><var>statement 2</var></code>" will be executed.)</p>

<p>The reader is invited to follow the pattern of calls of GCD and to see, how the variable "<code>a</code>" becomes = 3; he is also invited to convince himself of the fact that the (dynamic) pattern of calls depends on the parameters supplied and that the substitution technique —replace call by body— as applied in the previous example would lead to difficulties here.</p>

<p>We shall now write a program to perform a matrix * vector multiplication in which<br>1) the order of the <var>M</var> scalar * scalar products to be summed is indeed prescribed (the rows of the matrix will be scanned from left to right)<br>2) the <var>N</var> rows of the matrix can be processed in parallel.</p>

<p>(Where we do not wish to impose the restriction of purely integer values, we have used to declarator "<code><u>real</u></code>" instead of the declarator "<code><u>integer</u></code>"; furthermore we have introduced an array with two subscripts in a, we hope, obvious manner.)</p>

<p>It is assumed that, upon entry of this block of program, the integers "<code>M</code>" and "<code>N</code>" have positive values.</p>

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

## 3. The Mutual Exclusion Problem Revisited.

<p>We return to the problem of mutual exclusion in time of critical sections, as introduced in section 2.1 and generalized in section 2.2. This section deals with a more efficient technique for solving this problem; only after having done so, we have adequate means for the description of examples, with which I hope to convince the reader of the rather fundamental importance of the mutual exclusion problem. In other words, I must appeal to the patience of the wondering reader (suffering, as I am, from the sequential nature of human communication!)</p>

<span id="ewd123-148"></span>

### 3.1. The Need for a More Realistic Solution.

<p>The solution given in section 2.2 is interesting in as far as it shows that the restricted means of communication provided are, from a theoretical point of view, sufficient to solve the problem. From other points of view, which are just as dear to my heart, it is hopelessly inadequate.</p>

<p>To start with, it gives rise to a rather cumbersome description of the individual processes, in which it is all but transparent that the overall behaviour is in accordance with the conceptually so simple requirement of the mutual exclusion. In other words, in some way or another this solution is a tremendous mystification. Let us try to isolate in our minds in which respect this solution represents indeed a mystification, for this investigation could give the clue to improvement.</p>

<p>Let us take the period of time during which one of the processes is in its critical section. We all know, that during that period, no other processes can enter their critical section and that, if they want to do so, they have to wait until the current critical section execution has been completed. For the remainder of that period hardly any activity is required from them: they have to wait anyhow, and as far as we are concerned "they could go to sleep".</p>

<p>Our solution does not reflect this at all: we keep the processes busy setting and inspecting common variables all the time, as if no price has to be paid for this activity. But if our implementation —i.e. the ways in which or the means by which these processes are carried out— is such, that "sleeping" is a less expensive activity than this busy way of waiting, then we are fully justified (now also from an economic point of view) to call our solution misleading.</p>

<p>In present day computers, there are at least two ways in which this active way of waiting can be very expensive. Let me sketch them briefly. These computers have two distinct parts, usually called "the processor" and "the store". The processor is the active part, in which the arithmetic and logical operations are performed, it is "active and small"; in the store, which is "passive and large" resides at any moment the information, which is not processed at that very moment but only kept there for future reference. In the total computational process information is transported from store to processor as soon as it has to play an active role, the information in store can be changed by transportation in the inverse direction.</p>

<p>Such a computer is a very flexible tool for the implementation of sequential processes. Even a computer with only one single processor can be used to implement a number of concurrent sequential processes. From a macroscopic point of view it will seem, as though all these processes are carried out simultaneously, a more closer inspection will reveal, however, that at any "microscopic" moment the processor helps along only one single program, and the overall picture only results, because at well chosen moments the processor will switch over from one process to another. In such an implementation the different processes share the same processor and activity of one of the processes (i.e. a non-zero speed) will imply a zero speed for the others and it is then undesirable, that precious processor time is consumed by processes, which cannot go on anyhow.</p>

<p>Apart from processor sharing, the store sharing could make the unnecessary activity of a waiting process undesirable. Let us assume that inspection of or assignment to a "common variable" implies the access to an information unit —a so-called "word"— in a ferrite core store. Access to a word in a core store takes a finite time and for technical reasons only one word can be accessed at a time. When more than one active process may wish access to words of the same core store, the usual arrangement is that in the case of immanent coincidence, the storage access requests from the different active processes are granted according to a built in priority rule: the lower priority process is automatically held up. (The literature refers to this situation when it describes "a communication channel stealing a memory cycle from the processor.) The result is that frequent inspection of common variables may slow down the process, the local quantities of which are stored in the same core store.</p>

<span id="ewd123-156"></span>

### 3.2. The Synchronizing Primitives.

<p>The origin of the complications, which lead to such intricate solutions as the one described in section 2.2 is the fact that the indivisible accesses to common variables are always "one-way information traffic": an individual process can either assign a new value or inspect a current value. Such an inspection itself, however, leaves no trace for the other processes and the consequence is that, when a process want to react to the current value of a common variable, its value may be changed by the other processes between the moment of its inspection and the following effectuation of the reaction to it. In other words: the previous set of communication facilities must be regarded as inadequate for the problem at hand and we should look for better adapted alternatives.</p>

<p>Such an alternative is given by introducing<br>a) among the common variables special purpose integers, which we shall call "semaphores".<br>b) among the repertoire of actions, from which the individual processes have to be constructed, two new primitives, which we call the "P-operation" and the "V-operation" respectively. The latter operations always operate upon a semaphore and represent the only way in which the concurrent processes may access the semaphores.</p>

<p>The semaphores are essentially non-negative integers; when only used to solve the mutual exclusion problem, the range of their values will even be restricted to "0" and "1". It is the merit of the Dutch physicist and computer designer Drs.C.S.Scholten to have demonstrated a considerable field of applicability for semaphores that can also take on larger values. When there is a need for distinction, we shall talk about "binary semaphores" and "general semaphores" respectively. The definition of the P- and V-operation that I shall give now, is insensitive to this distinction.</p>

<p><u>Definition</u>. The V-operation is an operation with one argument, which must be the identification of a semaphore. (If "<var>S</var>1" and "<var>S</var>2" denote semaphores, we can write "V(<var>S</var>1)" and "V(<var>S</var>2)".) Its function is to increase the value of its argument semaphore by 1; this increase is to be regarded as an indivisible operation.</p>

<p>Note, that this last sentence makes "V(<var>S</var>1)" inequivalent to "<var>S</var>1 := <var>S</var>1 + 1".<br>For suppose, that two processes <var>A</var> and <var>B</var> both contain the statement "V(<var>S</var>1)" and that both should like to perform this statement at a moment when, say, "<var>S</var>1 = 6". Excluding interference with <var>S</var>1 from other processes, <var>A</var> and <var>B</var> will perform their V-operations in an unspecified order —at least: outside our control— and after the completion of the second V-operation the final value of <var>S</var>1 will be = 8. If <var>S</var>1 had not been a semaphore but just an ordinary common integer, and if processes <var>A</var> and <var>B</var> had contained the statement "<var>S</var>1:= <var>S</var>1 + 1" instead of the V-operation on <var>S</var>1, then the following could happen. Process <var>A</var> evaluates "<var>S</var>1 + 1" and computes "7"; before effecting, however, the assignment of this new value, process <var>B</var> has reached the same stage and also evaluates "<var>S</var>1 + 1", computing "7". Thereafter both processes assign the value "7" to <var>S</var>1 and one of the desired increases has been lost. The requirement of the "indivisible operation" is meant to exclude this occurrence, when the V-operation is used.</p>

<p><u>Definition</u>. The P-operation is an operation with one argument, which must be the identification of a semaphore. (If "<var>S</var>1" and "<var>S</var>2" denote semaphores, we can write "P(<var>S</var>1)" and "P(<var>S</var>2)".) Its function is to decrease the value of its argument semaphore by 1 as soon as the resulting value would be non-negative. The completion of the P-operation —i.e. the decision that this is the appropriate moment to effectuate the decrease and the subsequent decrease itself— is to be regarded as an indivisible operation.</p>

<p>It is the P-operation, which represents the potential delay, viz. when a process initiates a P-operation on a semaphore, that at that moment is = 0, in that case this P-operation cannot be completed until another process has performed a V-operation on the same semaphore and has given it the value "1". At that moment, more than one process may have initiated a P-operation on that very same semaphore. The clause that completion of a P-operation is an indivisible action means that when the semaphore has got the value "1", only one of the initiated P-operations on it is allowed to be completed. Which one, again, is left unspecified, i,e, at least outside our control.</p>

<p>At the present stage of our discussions we shall take the implementability of the P-and V-operations for granted.</p>

<span id="ewd123-165"></span>

### 3.3. The Synchronizing Primitives Applied to the Mutual Exclusion Problem.

<p>The solution of the <var>N</var> processes, each with a critical section, the executions of which must exclude one another in time (see section 2.2) is now trivial. It can be done with the aid of a single binary semaphore, say "<code>free</code>". The value of "<code>free</code>" equals the number of processes allowed to enter their critical section now, or:<br>"<code>free</code> = 1" means: none of the processes is engaged in its critical section<br>"<code>free</code> = 0" means: one of the processes is engaged in its critical section.<br>The overall structure of the solution becomes:</p>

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

<p><code>with the i-th process of the form:<br></code></p>

<pre data-language="ALGOL 60"><code>process i: <u>begin</u>
             Li: P(free); critical section i; V(free);
                 remainder of cycle i; <u>goto</u> Li
           <u>end</u></code></pre>

<span id="ewd123-170"></span>

## 4. The General Semaphore.

<span id="ewd123-171"></span>

### 4.1. Typical Uses of the General Semaphore.

<p>We consider two processes, which are called the "producer" and the "consumer" respectively. The producer is a cyclic process and each time it goes through its cycle it produces a certain portion of information, that has to be processed by the consumer. The consumer is also a cyclic process and each time it goes through its cycle, it can process the next portion of information, as has been produced by the producer. A simple example is given by a computing process, producing as "portions of information" punched cards images to be punched out by a card punch, which plays the role of the consumer.</p>

<p>The producer-consumer relation implies a one-way communication channel between the two processes, along which the portions of information can be transmitted. We assume the two processes to be connected for this purpose via a buffer with unbounded capacity, i.e. the portions produced need not to be consumed immediately, but they may queue in the buffer. The fact that no upper bound has been given for the capacity of the buffer makes this example slightly unrealistic, but this should not trouble us too much now.</p>

<p>(The origin of the name "buffer" becomes understandable as soon as we investigate the consequences of its absence, viz. when the producer can only offer its next portion after the previous portion has been actually consumed. In the computer - card punch example, we may assume that the card punch can punch cards at a constant speed, say 4 cards per second. Let us assume, that this output speed is well matched with the production speed, i.e. that the computer can perform the card image production process with the same average speed. If the connection between computing process and card punch is unbuffered, then the couple will only work continuously at full speed when the card production process produces a card every quarter of a second. If, however, the nature of the computing process is such, that after one or two seconds vigorous computing it produces 4 to 8 card images in a single burst, then unbuffered connection will result in a period of time, in which the punch will stand idle (for lack of information), followed by a period in which the computing process has to stand idle, because it cannot get rid of the next card image before the preceding one has been actually punched. Such irregularities in production speed, however, can be smoothed out by a buffer of sufficient size and that is, why such a queuing device is called "a buffer".)</p>

<p>In this section we shall not deal with the various techniques of implementing a buffer. It must be able to contain successive portions of information, it must therefore be a suitable storage medium, accessible to both processes. Furthermore, it must not only contain the portions themselves, it must also represent their linear ordering. (In the literature two well-known techniques are described by "cyclic buffering" and "chaining" respectively.) When the producer has prepared its next portion to be added to the buffer, we shall indicate this action simply by "add portion to buffer", without going into further details; similarly, the consumer will "take portion from buffer", where it is understood that it will be the oldest portion, still in the buffer. (Another name of a buffer is a "first-In-first-Out-Memory.)</p>

<p>Omitting in the outermost block any declarations for the buffer, we can now construct the two processes with the aid of a single general semaphore, called "number of queuing portions".</p>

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

<p>The first line of the producer represents the coding of the process which forms the next portion of information; it can be conceived —it has a meaning— quite independent of the buffer for which this portion is intended; when it has been executed the next portion has been succesfully completed, the completion of its construction can no longer be dependent on other (unmentioned) conditions. The second line of coding represents the actions, which define the finished portions as the next one in the buffer; after its execution the new portion has been added completely to the buffer, apart from the fact that the consumer does not know it yet. The V-operation finally confirms its presence, i.e. signals it to the consumer. Note, that it is absolutely essential, that the V-operation is preceded by the <u>complete</u> addition of the portion. About the structure of the consumer analogous remarks can be made.</p>

<p>Particularly in the case of buffer implementation by means of chaining it is not unusual that the operations "add portion to buffer" and "take portion from buffer" —operating as they are on the same clerical status information of the buffer— could interfere with each other in a most undesirable fashion, unless we see to it, that they exclude each other in time. This can be catered for by a binary semaphore, called "buffer manipulation", the values of which mean:<br>= 0 : either adding to or taking from the buffer is taking place<br>= 1 : neither adding to nor taking from the buffer is taking place.</p>

<p>The program is as follows:</p>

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

<p>The reader is requested to convince himself that<br>a) the order of the two V-operations in the producer is immaterial<br>b) the order of the two P-operations in the consumer is essential.</p>

<p>Remark. The presence of the binary semaphore "buffer manipulation" has another consequence. We have given the program for one producer and one consumer, but now the extension to more producers and/or more consumers is straightforward: the same semaphore sees to it that two or more additions of new portions will never get mixed up and the same applies to two or more takings of a portion by different consumers. The reader is requested to verify that the order of the two V-operations in the producer is still immaterial.</p>

<span id="ewd123-184"></span>

### 4.2. The Superfluity of the General Semaphore.

<p>In this section we shall show the superfluity of the general semaphore and we shall do so by rewriting the last program of the previous section, using binary semaphores only. (Intentionally I have written "we shall show" and not "we shall prove the superfluity". We do not have at our disposal the mathematical apparatus that would be needed to give such a proof and I do not feel inclined to develop such mathematical apparatus now. Nevertheless I hope that my show will be convincing!) We shall first give a solution and postpone the discussion till afterwards.</p>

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

<p>Relevant in the dynamic behaviour of this program are the periods of time during which the buffer is empty. (As long as the buffer is not empty, the consumer can go on happily at its maximum speed.) Such a period can only be initiated by the consumer (by taking the last portion present from the buffer), it can only be terminated by the producer (by adding a portion to an empty buffer). These two events can be detected unambiguously, thanks to the binary semaphore "buffer manipulation", that guarantees the mutual exclusion necessary for this detection. Each such period is accompanied by a P- and a V-operation on the new binary semaphore "consumer delay". Finally we draw attention to the local variable "<code>oldnumqueupor</code>" of the consumer: its value is set during the taking of the portion and fixes, whether it was the last portion then present. (The more expert ALGOL readers will be aware that we only need to store a single bit of information, viz. whether the decrease of <code>numqueupor</code> resulted in a value = 0; we could have used a local variable of type <u>Boolean</u> for this purpose.) When the consumer decides to go to "<code>wait</code>" i.e. finds "<code>oldnumqueupor</code> = 0", at that moment "<code>numqueupor</code>" itself could already be greater than zero again!</p>

<p>In the previous program the relevant occurrence was the period with empty buffer. One can remark that emptiness is, in itself, rather irrelevant: it only matters, when the consumer should like to take a next portion, which is still absent. We shall program this version as well. In its dynamic behaviour we may expect less P- and V-operations on "consumer delay", viz. not when the buffer has been empty for a short while, but is filled again in time to make delay of the consumer unnecessary. Again we shall first give the program and then its discussion.</p>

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

<p>Again, the semaphore "buffer manipulation" caters for the mutual exclusion of critical sections. The last six lines of the producer could have been formulated as follows:</p>

<pre data-language="ALGOL 60"><code><u>if</u> numqueupor = 0 <u>then</u> V(consumer delay);
V(buffer manipulation); <u>goto</u> again 1</code></pre>

<p>In not doing so I have followed a personal taste, viz. to avoid P- and V-operations within critical sections; a personal taste to which the reader should not pay too much attention.</p>

<p>The range of possible values of "<code>numqueupor</code>" has been extended with the value "-1", meaning (outside critical section execution) "the buffer is not only empty, but its emptyness has already been detected by the consumer, which has decided to wait". This fact can be detected by the producer when, after the addition of one, "<code>numqueupor</code> = 0" holds.</p>

<p>Note how, in the case of "<code>numqueupor</code> = -1" the critical section of the consumer is dynamically broken into two parts: this is most essential, for otherwise the producer would never get the opportunity to add the portion that is already so much wanted by the consumer.</p>

<p>(The program just described is known as "The Sleeping Barber". There is a barbershop with a separate waiting room. The waiting room has an entry and next to it an exit to the room with the barber's chair, entry and exit sharing the same sliding door which always closes one of them; furthermore the entry is so small that only one customer can enter it at a time, thus fixing their order of entry. The mutual exclusions are thus guaranteed.</p>

<figure><a href="/reposts/0299/redrawn-09.png"><img src="/reposts/0299/redrawn-09.png" alt="Waiting room and barber’s chair" loading="lazy" width="600" style="height:auto;max-width:100%;margin-inline:auto"></a></figure>

<p>When the barber has finished a haircut, he opens the door to the waiting room and inspects it. If the waiting room is not empty, he invites the next customer, otherwise he goes to sleep in one of the chairs in the waiting room. The complementary behaviour of the customers is as follows: when they find zero or more customers in the waiting room, they just wait their turn, when they find, however, the Sleeping Barber —"<code>numqueupor</code> = -1"— they wake him up.)</p>

<p>The two programs given present a strong hint to the conclusion that the general semaphore is, indeed, superfluous. Nevertheless we shaal not try to abolish the general semaphore: the one-sided synchronisation restriction expressible by it is a very common one and comparison of the solutions with and without general semaphore shows convincingly that it should be regarded as an adequate tool.</p>

<span id="ewd123-199"></span>

### 4.3. The Bounded Buffer.

<p>I shall give a last simple example to illustrate the use of the general semaphore. In section 4.1 we have studied a producer and a consumer coupled via a buffer with unbounded capacity. This is a typically one-sided restriction: the producer can be arbitrarily far ahead of the consumer, on the other hand the consumer can never be ahead of the producer. The relation becomes symmetric, if the two are coupled via a buffer of finite size, say <var>N</var> portions. We give the program without any further discussion; we ask the reader to convince himself of the complete symmetry. ("The consumer produces and the producer consumes empty positions in the buffer".) The value <var>N</var>, as the buffer, is supposed to be defined in the surrounding universe into which the following program should be embedded.</p>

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

## 5. Cooperation via Status Variables.

<p>In sections 4.1 and 4.3 we have illustrated the use of the general semaphore. It proved an adequate tool, be it as implementation of a rather trivial form of interaction. The rules for the consumer are very simple: if there is something in the buffer, consume it. They are of the same simplicity as the behaviour rules of the wage earner who spends all his money as soon as he has been paid and is broke until the next pay day.</p>

<p>In other words: when a group of cooperating sequential processes have to be constructed and the overall behaviour of these processes combined has to satisfy more elaborate requirements —the community, formed by them, has, as a whole, to be well-behaved in some sense— we can only expect to be able to do so, if the individual processes themselves and the ways in which they can interact will get more refined. We can no longer expect a ready made solution as the general semaphore to do the job. In general, we need the flexibility as can be expressed in a program for a general purpose computer.</p>

<p>We now have the raw material, we can define the individual processes, they can communicate with each other via the common variables and finally we have the synchronizing primitives. How we can compose from it what we might want is, however, by no means obvious. We must now train ourselves to use the tools, we must develop a style of programming, a style of "parallel programming" I might say.</p>

<p>In advance I should like to stress two points.</p>

<p>We shall be faced with a great amount of freedom. Interaction may imply decisions bearing upon more than one process and it is not always obvious, which of the processes should do it. If we cannot find a guiding priciple (e.g. efficiency considerations), then we must have the courage to impose some rule in the name of clarity.</p>

<p>Secondly, if we are interested in systems that really work, we should be able to convince ourselves and anybody else who takes the trouble to doubt, of the correctness of our constructions. In uniprogramming one is already faced with the task of program verification —a task, the difficulty of which is often underestimated— but there one can hope to debug by testing of the actual program. In our case the system will often have to work under irreproducible circumstances and from field tests we can hardly expect any serious help. The duty of verification should concern us right from the start.</p>

<p>We shall attack a more complicated example in the hope that this will give us some of the experience which might be used as guiding principle.</p>

<span id="ewd123-210"></span>

### 5.1. An Example of a Priority Rule.

<p>In section 4.3 we have used the general semaphore to couple a producer and a consumer via a bounded buffer. The solution given there is extendable to more producers and/or more consumers; it is applicable when the "portion" is at the same time a convenient unit of information, i.e. when we can regard the different portions as all being of the same size.</p>

<p>In the present problem we consider producers that offer portions of different sizes; we assume the size of these portions to be expressed in portions units. The consumers, again, will process the successive portions from the buffer and will, therefore, have to be able to process portions, the size of which is not given a priori. A maximum portion size, however, will be known.</p>

<p>The size of the portions is given in information units, we assume also that the maximum capacity of the buffer is given in information units: the question whether the buffer will be able to accomodate the next portion will therefore depend on the size of the portion offered. The requirement, that "adding a portion to" and "taking a portion from the buffer" are still conceivable operations implies that the size of the buffer is not less than the maximum portion size.</p>

<p>We have a bounded buffer and therefore a producer may have to wait before it can offer a portion. With fixed size portions this could only occur when the buffer was full to the brim, now it can happen, because free space in the buffer, although present, is insufficient for the portion concerned.</p>

<p>Furthermore, when we have more than one producer and one of them is waiting, then the other ones may go on and reach the state that they wish to offer a portion. Such a portion from a next producer may also be too large or it may be smaller and it may fit in the available free space of the buffer.</p>

<p>Somewhat arbitrarily, we impose on our solution the requirement, that the producer wishing to offer the larger portion gets priority over the producer wishing to offer the smaller portion to the buffer. (When two or more producers are offering portions that happen to be of the same size, we just don't care.)</p>

<p>When a producer has to wait, because the buffer cannot accomodate its portion, no other producers can therefore add their portions until further notice: they cannot when the new portion is larger (for then it will also not fit), they may not when the new portion is smaller, for then they have a lower priority and must leave the buffer for the earlier request.</p>

<p>Suppose at a moment a completely filled buffer and three producers, waiting to offer portions of 1, 2 and 3 units respectively. When a consumer now consumes a five-unit portion, the priority rule implies that the producers with the 2-unit portion and the 3-unit portion respectively will get the opportunity to go on and not the one offering the 1-unit portion. It is <em>not</em> meant to imply, that then the 3-unit portion will actually be offered before the 2-unit portion!</p>

<p>We shall now try to introduce so-called "status variables" for the different components of the system, with the aid of which we can characterize the state of the system at any moment. Let us try.</p>

<p>For each producer we introduce a variable named "<code>desire</code>": this variable will denote the number of buffer units needed for the portion it could not add to the buffer. As this number is always positive, we can attach to "<code>desire</code> = 0" the meaning, that no request from this buffer is pending. Furthermore we shall introduce for each producer a private binary "<code>producer semaphore</code>".</p>

<p>For the buffer we introduce the binary semaphore "<code>bufman</code>", which takes care of the mutual exclusion of buffer manipulations in the widest sense (i.e. not only the adding to and taking from the buffer, but also inspection and modification of the status variables concerned.)</p>

<p>Next we need a mechanism to signal the presence of a next portion to the consumers. As soon as a next portion is in the buffer, it can be consumed and as we do not care, which of the consumers takes it, we can hope, that a general semaphore "<code>number of queuing portions</code>" will do the job. (Note, that it counts portions queuing in the buffer and not number of filled information units in the buffer.)</p>

<p>Freecoming buffer space must be signalled back to the producers, but the possible consequences of free coming buffer space are more intricate and we cannot expect that a general semaphore will be adequate. Tentatively we introduce an integer status variable "<code>number of free buffer units</code>". Note, that this variable counts units and not portions.</p>

<p><u>Remark</u>. The value of "<code>number of free buffer units</code>" will at most be equal to the size of the buffer diminished by the total size of the portions counted in "<code>number of queuing portions</code>", but it may be less! I refer to the program given in section 4.3; there the sum</p>

<p><code>number of queuing portions + number of empty positions</code></p>

<p>is initially (and usually) = <var>N</var>, but it may be = <var>N</var> -1, because the P-operation on one of the semaphores always precedes the V-operation on the other. (Verify, that in the program of section 4.3 the sum can even be = <var>N</var> - 2 and that this value can even be lower, when we have more producers and/or consumers.) Here we may expect the same phenomenon: the semaphore "<code>number of queuing portions</code>" will count the portions actually and completely filled and still unnoticed by the consumers, "<code>number of free buffer units</code>" will count the completely free, unallocated units in the buffer. But the units which have been reserved for filling, which have been granted to a (waiting) producer, without already being filled, will not be counted in either of them,</p>

<p>Finally we introduce the integer "<code>buffer blocking</code>", the value of which equals the number of quantities "<code>desire</code>"? that are positive. Obviously, this variable is superfluous; it has been introduced as a recognition of one of our earlier remarks, that as soon as one of the desires is positive, no further additions to the buffer can be made, until further notice. At the same time this variable may act as a warning to the consumers, that such a "further notice" is wanted.</p>

<p>We now propose the following program, written for <var>N</var> producers and <var>M</var> consumers. ("<code>N</code>", "<code>M</code>", "<code>Buffer size</code>" and all that concerns the buffer is assumed to be declared in the surroundings of this program.)</p>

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

<p>In the outermost block the common variables are declared and initialized; I hope -and trust that this part of the program presents no difficulties to the reader that has followed me until here.</p>

<p>Let us first try to understand the behaviour of the producer. When it wishes to add a new portion to the buffer, there are essentially two cases: either it can do so directly, or not. It can add directly under the combined condition:</p>

<pre data-language="ALGOL 60"><code>buffer blocking = 0 <u>and</u>
number of free buffer units ≥ portion size;</code></pre>

<p>if so, it will decrease "number of free buffer units" and —dynamically speaking in the same critical section— it will add the portion to the buffer. The two following V-operations (the order of which is immaterial) close the critical section and signal the presence of the next portion to the combined consumers. If it cannot add directly, i.e. if (either)</p>

<p>"<code>buffer blocking</code> &gt; 0 <u>or</u><br><code>number of free buffer units</code> &lt; <code>portion size</code>"</p>

<p>(or both), then the producer decides to wait, "to go to sleep", and delegates to the combined consumers the task to wake it up again in due time. The fact that it is waiting is coded by "<code>desire[n]</code> &gt; 0", "<code>buffer blocking</code>" is increased by 1 accordingly. After all clerical operations on the common variables have been carried out, the critical section is left (by "<code>V(bufman)</code>") and the producer initiates a P-operation on its private semaphore. When it has completed this P-operation, it reenters the critical section, merges dynamically with the first case and adds the portion to the buffer. (See also the consumer in the second program of section 4.2, where we have already met the cutting open of a critical section.) Note that in the case of waiting, the producer has skipped the decrease of "<code>number of free buffer units</code>". Note also, that the producer initiates the P-operation on its private semaphore at a moment, that the latter may already be = 1, i.e. this P-operation, again, is only a potential delay.</p>

<p>Let us now inspect, whether the combined consumers fulfill the tasks delegated to them. The presence of a next portion is correctly signalled to them via the general semaphore "<code>number of queuing portions</code>" and as the P-operation on it occurs outside any critical section, there is no danger of consumers not initiating it. After this P-operation, the consumer enters its critical section, takes a portion and increases the number of free buffer units. If "<code>buffer blocking</code> = 0" holds, the following compound statement is skipped completely and the critical section is left immediately; this is correct, for "<code>buffer blocking</code> = 0" means that none of the quantities "<code>desire</code>" is positive, i.e. that none of the producers is waiting for the free space just created in the buffer. If, however, it finds "<code>buffer blocking</code> &gt; 0", it knows that at least one of the producers has gone to sleep and it will inspect, whether one or more producers have to be woken up. It looks for the maximum value of "<code>desire</code>". If this is not too large, it decides, that the corresponding producer has to go on. This decision has three effects:</p>

<p>the "number of free buffer units" is decreased by the number of units desired. Thus we guarantee that the same free space in the buffer cannot be granted to more than one producer. Furthermore this decrease is in accordance with the producer behaviour.</p>

<p>"desire" of the producer in question is set to zero; this is correct, for its request has now been granted; buffer blocking is decreased by 1 accordingly.</p>

<p>a V-operation on the producer semaphore concerned wakes the sleeping producer.</p>

<p>After that, control of the consumer returns to "<code>test</code>" to inspect, whether more sleeping producers should be woken up. The inspection process can end in one of two ways: either there are no sleeping producers anymore ("<code>buffer blocking</code> = 0) or there are still sleeping processes, but the free space is insufficient to accommodate the maximum desire. The final value of "<code>buffer blocking</code>" is correct in both cases. After the waking up of the producers is done, the critical section is left.</p>

<span id="ewd123-241"></span>

### 5.2. An Example of Conversations.

<p>In this section we shall discuss a more complicated example, in which one of the cooperating processes is not a machine but a human being, the "operator".</p>

<p>The operator is connected with the processes via a so-called "semi-duplex channel" (say "telex connection"). It is called a duplex channel because it conveys information in either direction: the operator can use a keyboard to type in a message for the processes, the processes can use the teleprinter to type out a message for the operator. It is called a semi-duplex channel, because it can only transmit information in one direction at a time.</p>

<p>Let us now consider the requirements to the total construction. (I admit, that they are somewhat simplified. I hope, that they are sufficiently complicated to pose to us a real problem, yet sufficiently simple as not to drown the basic pattern of our solution in a host of inessential details. The trees should not prevent us from seeing the forest!)</p>

<p>We have <var>N</var> identical processes (numbered from 1 through <var>N</var>) and essentially they can ask a single question, called "Q1", meaning "How shall I go on?", to which the operator may give one of two possible answers, called "A1" and "A2". We assume, that the operator must know, which of the processes is asking the question —as his answer might depend on this knowledge— and we therefore specify, that the <var>i</var>-th process identifies itself when posing the question; we indicate this by saying that it transmits the question "Q1(<var>i</var>)". In a sense this is a consequence of the fact, that all <var>N</var> processes use the same communication channel.</p>

<p>A next consequence of this channel sharing between the different processes is that no two processes can ask their question simultaneously: behind the scenes some form of mutual exclusion must see to this. If only Q1-questions are mutually exclusive, the operator may meet the following situation: a question —say "Q1(3)"— is posed, but before he has decided how to answer it, a next question —say "Q1(7)"— is put to him. Then the single answer "A1" is no longer sufficient, because now it is no longer clear, whether this answer is intended for "process 7" or for "process 3". This could be overcome by adding to the answers the identification of the process concerned, say, "A1(<var>i</var>)" and "A2(<var>i</var>)" with the appropriate value of <var>i</var>.</p>

<p>But this is only one way of doing it: an alternative solution is to make the question, followed by its answer, together a critical occurence: it relieves the operator from the task to identify the process and we therefore select the latter arrangement. So we stick to the answers "A1" and "A2". We have two kinds of conversations "Q1(<var>i</var>), A1" and "Q1(<var>i</var>), A2" and the next conversation can only be initiated when the previous one has been completed.</p>

<p>We shall now complicate the requirements threefold.</p>

<p>Firstly, the individual processes may wish to use the communication channel for single-shot messages —"M(<var>i</var>)" say— which do not require any answer from the operator.</p>

<p>Secondly, we wish to give the operator the possibility to postpone an answer. Of course, he can do so by just not answering, but this would have the undesirable effect, that the communication channel remains blocked for the other <var>N</var>-1 processes. We introduce a next answer "A3", meaning: "The channel becomes free again, but the conversation with the process concerned remains unfinished." Obviously, the operator must have the opportunity to reopen the conversation again. He can do so via "A4(<var>i</var>)" or "A5(<var>i</var>)", where "<var>i</var>" runs from 1 through <var>N</var> and identifies the process concerned, where "A4" indicates that the process should continue in the same way as after "A1", while "A5" prescribes the reaction as to "A2". Possible forms of conversation are now:<br>a) "Q1(<var>i</var>), A1"<br>b) "Q1(<var>i</var>), A2"<br>c) "Q1(<var>i</var>), A3" - - - "A4(<var>i</var>)"<br>d) "Q1(<var>i</var>), A3" - - - "A5(<var>i</var>)"<br>As far as process <var>i</var> is concerned a) is equivalent with c) and b) is equivalent with d).</p>

<p>The second requirement has a profound influence: without it —i.e. only<br>"A1" and "A2" permissible answers— the process of incoming message interpretation can always be subordinate to one of the <var>N</var> processes, viz. the one, that has put the question: this can wait for an answer and can act accordingly. We do not know beforehand, however, when the message "A4(<var>i</var>)" or "A5(<var>i</var>)" comes and we cannot delegate the interpretation of it to the <var>i</var>-th process, because the discovery that this incoming message is concerned with the <var>i</var>-th process is part of the message interpretation itself!</p>

<p>Thirdly, A4-and A5-messages must have priority over Q1- and M-messages, i.e. while the communication channel is occupied (in a Q1-or M-message), processes might reach the state, that they want to use the channel, but also the operator might come to this conclusion. As soon as the channel becomes available, we wish, that the operator can use it and that it won't be snatched away by one of the processes. This implies that the operator has a means to express this desire —a rudimentary form of input— even if the channel itself is engaged in output.</p>

<p>We assume that</p>

<p>a) the operator can give externally a</p>

<p><code>V(incoming message)</code>,</p>

<p>which he can use to announce a message (A1, A2, A3, A4, or A5)</p>

<p>b) can detect by the machines reaction, whether the message is accepted or ignored.</p>

<p>Remark. The situation is not unlike the school teacher shouting "Now children, listen!". If this is regarded as a normal message, it is nonsensical: either the children are listening and it is therefore superfluous, or they are not listening, and therefore they do not hear it. It is, in fact a kind of "meta-message", which only tells, that a normal message is coming and which should also penetrate if the children are not listening (talking, for instance).</p>

<p>This priority rule may make the communication channel reserved for an announced A4 - or A5 message. By the time that the operator gets the opportunity to give it, the situation or his mood may have changed, and therefore we extend the list of answers with "A6" —the dummy opening— which enables the operator to withhold, upon further consideration, the A4 or A5.</p>

<p>A final feature of the message interpreter is the applicability test. The operator is a human being and we may be sure that he will make mistakes. The states of the message interpreter are such that at any moment, not all incoming messages are applicable; when a message has been rejected as non-applicable, the interpreter should return to such a state that the operator can now give the correct version.</p>

<p>Our attack will be along the following lines:<br>1)    Besides the <var>N</var> processes we introduce another process, called "message interpreter"; this is done because it is difficult to make the interpretation of the messages "A4", "A5" and "A6" subordinate to one of the <var>N</var> processes.<br>2)    Interpretation of a message always implies, besides the message itself, a state of the interpreter. (In the trivial case this is a constant state, viz. the willingness to understand the message.) We have seen that not all incoming messages are always acceptable, so our message interpreter will be in different states. We shall code them via the (common) state variable "<code>comvar</code>". The private semaphore, which can delay the action of the message interpreter, is the semaphore "<code>incoming message</code>", already mentioned.<br>3)    For the <var>N</var> processes we shall introduce an array "<var>procsem</var>" of private semaphores and an array "<code>procvar</code>" of state variables, through which the the different processes can communicate with each other, with the message interpreter and vice versa.<br>4)    Finally we introduce a single binary semaphore "<code>mutex</code>" which caters for the mutual exclusion during inspection and/or modification of the common variables.<br>5)    We shall use the binary semaphore "<code>mutex</code>" only for the purpose just described and never, say, will "<code>mutex</code> = 0" be used to code, that the channel is occupied. Such a convention would be a dead alley in the sense that the technique used would fall into pieces as soon as the <var>N</var> processes would have two channels (and two operators) at their disposal. We aim to make the critical sections, governed by "<code>mutex</code>" rather short and we won't shed a tear if some critical section is shorter than necessary.</p>

<p>Well, the above five points, articles of faith, I might say, are of some help and I hope that in view of our previous experiences they seem a set of reasonable principles. I do one part of my job if I present a solution along the lines just given and show that it is correct. I would do a better job if I could show as well, how such a solution is found. Admittedly by trial and error, but even so, we could try to make the then prevailing guiding principle (in mathematics usually called "The feeling of the genius") somewhat more explicit. For we are still faced with problems:<br>a)    what structure should we give to the <var>N</var> + 1 processes?<br>b)    what states should we introduce (i.e. how many possible values should the state variables have and what should be their meanings)?</p>

<p>The problem (both in constructing and in presenting the solution) is, that the two points just mentioned are interdependent. For the values of the state variables have only an unambiguous, describable meaning, when "<code>mutex</code> = 1" holds, i.e. none of the processes is inside a critical section, in which they are subject to change. In other words: the conditions under which the meaning of the state variable values should be applicable is only known, when the programs are finished, but we can only make the programs if we know what inspections of and operations on the state variables are to be performed. In my experience one starts with a rough picture of both programs and state variables, one then starts to enumerate the different states and then tries to build the programs. Then two different things may happen: either one finds that one has introduced too many states or one finds that —having overlooked a need for cutting a critical section into parts— one has not introduced enough of them. One modifies the states and then the program and with luck and care the design process converges. Usually I found myself content with a working solution and I did not bother to minimize the number of states introduced.</p>

<p>In my experience it is easier to conceive first the states (being statically interpretable) and then the programs. In conceiving the states we have to bear three points in mind.</p>

<p>a)    State variables should have a meaning when <code>mutex</code> is = 0; on the other hand a process must leave the critical section before it starts to wait for a private semaphore. We must be very keen on all those points where a process may have to wait for something more complicated than permission to complete "<code>P(mutex)</code>",</p>

<p>b)    The combined state variables specify the total state of the system. Nevertheless it helps a great deal if we can regard some state variable as "belonging to that and that process". If some aspect of the total state increases linearly with <var>N</var>, it is easier to conceive that part as equally divided among the <var>N</var> processes.</p>

<p>c)    If a process decides to wait on account of a certain (partial) state, each process that makes the system leave this partial state should inspect whether on account of this change, some waiting process should go on. (This is only a generalization of the principle, already illustrated in The Sleeping Barber.)</p>

<p>The first two points are mainly helpful in the conception of the different states, the last one is an aid to make the programs correct.</p>

<p>Let us now try to find a set of appropriate states. We starts with the element "<code>procvar[i]</code>", describing the state of process <code>i</code>.</p>

<p><code>procvar[i] = 0</code></p>

<p>This we call "the homing position". It will indicate that none of the following situations applies, that process <code>i</code> does not require any special service from either the message interpreter or one of the other processes.</p>

<p><code>procvar[i] = 1</code></p>

<p>"On account of non-availability of the communication channel, process <code>i</code> has decided to wait on its private semaphore." This decision can be taken independently in each process, it is therefore reasonable to represent it in the state of the process. Up till now there is no obvious reason to distinguish between waiting upon availability for a M-message and for a Q1-question, so let us try to do it without this distinction.</p>

<p><code>procvar[i] = 2</code></p>

<p>"Question "<code>Q1(i)</code>" has been answered by "<code>A3</code>", viz. with respect to process <code>i</code> the operator has postponed his final decision." The fact of the postponement must be represented because it can hold for an undefinitely long period of time (observation a); it should be regarded as a state variable of the process in question as it can hold in <var>N</var>-fold (observation b). Simultaneously, "<code>procvar[i] = 2</code>" will act as applicability criterion for the operator messages "<code>A4[i]</code>"and "<code>A5[i]</code>".</p>

<p><code>procvar[i] = 3</code></p>

<p>""<code>Q1[i]</code>" has been answered by "<code>A1</code>" or by "<code>A3</code>"- - -"<code>A4[i]</code>"."</p>

<p><code>procvar[i] = 4</code></p>

<p>""<code>Q1[i]</code>" has been answered by "<code>A2</code>" or by "<code>A3</code>"- - -"<code>A5[i]</code>"."</p>

<p>First of all we remark, that it is of no concern to the individual process, whether the operator has postponed his final answer or not. The reader may wonder, however, that the answer given is coded in "<code>procvar</code>", while only one answer is given at a time. The reason is that we do not know how long it will take the individual process to react to this answer: before it has done so, a next process may have received its final answer to the <code>Q1</code>- question.</p>

<p>Let us now try to list the possible states of the communication organisation. We introduce a single variable, called "<code>comvar</code>" to distinguish between these states. We have to bear in mind three different aspects<br>1)    availability of the communication possibility for M-messages, Q1-questions and the spontaneous message of the operator.<br>2)    acceptability —more general: interpretability— of the incoming messages.<br>3)    operator priority for incoming messages.<br>In order not to complicate matters immediately too much, we shall start by ignoring the third point. Without operator priority we can see the following states.</p>

<p><code>comvar = 0</code></p>

<p>"The communication facility is idle", i.e. equally available for both processes and operator. For the processes "<code>comvar = 0</code>" means that the communication facility is available, for the message interpreter it means that an incoming message need not be ignored, but must be of type A4, A5 or A6.</p>

<p><code>comvar = 1</code></p>

<p>"The communication facility is used for a M-message or a Q1-question".<br>In this period of time the value of "<code>comvar</code>" must be ≠ 0, because the communication facility is not available for the processes; for the message interpreter it means, that incoming messages have to be ignored.</p>

<p><code>comvar = 2</code></p>

<p>"The communication facility is reserved for an A1-,A2- or A3-answer." When the M-message has been finished, the communication facility becomes available again, after a Q1-question, however, it must remain reserved. During this period, characterized by "<code>comvar = 2</code>", the message interpreter must know to which process the operator answer applies. At the end of the answer, the communication facility becomes again available.</p>

<p>Let us now take the third requirement into consideration. This will lead to a duplication of (certain) states. When "<code>comvar = 0</code>" holds, an incoming message is accepted, when "<code>comvar = 1</code>", an incoming message must be ignored. This occurence must be noted down, because at the end of this occupation of the communication facility, the operator must get his priority. We can introduce a new state:</p>

<p><code>comvar = 3</code></p>

<p>"As "<code>comvar = 1</code>" with operator priority requested."</p>

<p>When the transition to "<code>comvar = 3</code>" occurred during a M-message, the operator could get his opportunity immediately at the end of it; if, however, the transition to "<code>comvar = 3</code>" took place during a Q1-question, the priority can only be given to the operator after the answer to the Q1-question. Therefore, also state 2 is duplicated:</p>

<p><code>comvar = 4</code></p>

<p>"As "<code>comvar = 2</code>", with operator priority requested."</p>

<p>Finally we have the state:</p>

<p><code>comvar = 5</code></p>

<p>"The communication facility is reserved for, or used upon instigation of the operator." For the processes this means non-availability, for the message interpreter the acceptability of the incoming messages of type A4, A5 and A6. Usually, these messages will be announced to the message interpreter while "<code>comvar</code>" is = 0. If we do not wish that the entire collection and interpretation of these messages is done within the same critical section, the message interpreter can break it open.It is then necessary, that "<code>comvar</code>" is ≠ 0. We may try to use the same value 5 for this purpose: for the processes it just means non-availability, while the control of the message interpreter knows very well, whether it is waiting for a spontaneous operator message (i.e. "reserved for..") or interpreting such a message (i.e. "used upon instigation of. .").</p>

<p>Before starting to try to make the program, we must bear in mind point c: remembering that availability of the communication facility is the great (and only) bottleneck, we must see to it, that every process that ends a communication facility occupation decides upon its future usage. This is in the processes at the end of the M-message (and not so much at the end of the Q1-question, for then the communication facility remains reserved for the answer) and in the message interpreter at the end of each message interpretation.</p>

<p>The proof of the pudding is the eating, let us try, whether we can make the program. (In the program, the sequence of characters starting with "<code>comment</code>" and up to and including the first semicolon are inserted for explanatory purposes only. In ALGOL 60, such a comment is only admitted only immediately after "<code>begin</code>" but I do not promise, to respect this (superfluous) restriction. The following program should be interpreted to be embedded in a universe in which the operator, the communication facility and the semaphore "incoming message" —initially = 0— are defined.</p>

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

<p><u>Remark 1.</u> If the operator, while "<code>comvar = 0</code>" or "<code>comvar = 5</code>" originally holds, gives an uninterpretable (or inappropriate) message, the communication facility will remain reserved for his next trial.</p>

<p><u>Remark 2.</u> The final interpretation of the A4 and A5 messages is done within the critical section, as their admissibility depends on the state of the process concerned. If we have only one communication channel and one operator, this precaution is rather superfluous.</p>

<p><u>Remark 3</u>. The for-loops in the program scan the processes in order, starting by process 1; by scanning them cyclically, starting at an arbitrary process (selected by means of a (pseudo) random number generator) we could have made the solution more symmetrical in the <var>N</var> processes.</p>

<p><u>Remark 4.</u> In this section we have first given a rather thorough exploration of the possible states and then the program. The reader might be interested to know that this is the true picture —"a life recording"— of the birth of this solution. When I started to write this section, the problem posed was for me as new as for the reader: the program given is my first version, constructed on account of the considerations and explorations given. I hope that this section may thus give a hint as how one may find such solutions.</p>

<span id="ewd123-304"></span>

#### 5.2.1. Improvements of the Previous Program.

<p>In section 5.2 we have given a first version of the program; this version has been included in the text, not because we are content with it, but because its inclusion completes the picture of the birth of a solution. Let us now try to embellish, in the name of greater conciseness, clarity and, may be, efficiency. Let us try to discover in what respects we have made a mess of it.</p>

<p>Let us compare the information flows from a process to the message interpreter and vice versa. In the one direction we have the common variable "<code>asknum</code>" to tell the message interpreter, which process is asking the question. The setting and the inspection of "<code>asknum</code>" can safely take place outside the critical sections, governed by "<code>mutex</code>", because at any moment at most one of the <var>N</var> + 1 processes will try to access "<code>asknum</code>". In the inverse information flow, where the message interpreter has to signal back to the <var>i</var>-th process the nature of the final operator answer, this answer is coded in "<code>procvar</code>". This is mixing things up, as is shown<br>a) by the "<code>procvar</code>"-inspection (whether <code>procvar</code> is = 3 or = 4), which is suddenly allowed to take place outside a critical section<br>b) by the superfluity of its being reset to zero.</p>

<p>The suggestion is to introduce a new</p>

<p><code><u>integer</u> <u>array</u> operanswer[1:N]</code>   ,</p>

<p>the elements of which will be used in a similar fashion as "<code>asknum</code>". (An attractive consequence is that the number of possible values of "<code>procvar</code>" —the more fundamental quantity(see below)— does not increase any more, if the number of possible answers to the question Q1 is increased.)</p>

<p>I should like to investigate whether we can achieve a greater clarity by separating the common variables into two (or perhaps more?) distinct groups, in order to reflect an observable hierarchy in the way in which they are used. Let us try to order them in terms of "basicness".</p>

<p>The semaphore "<code>incoming message</code>" seems at first sight a fairly basic one, being defined by the surrounding universe. This is, however, an illusion: within the parallel compound we should have programmed (as <var>N</var> + 2nd process) the operator himself, and the semaphore "<code>incoming message</code>" is the private semaphore for the message interpreter just as "<code>procsem[i]</code>" is for the <var>i</var>-th process.)</p>

<p>Thus the most basic quantity is the semaphore "<code>mutex</code>" taking care of the mutual exclusion of the critical sections.</p>

<p>Then come the state variables "<code>comvar</code>" and "<code>procvar</code>" which are inspected and can be modified within the critical sections.</p>

<p>The quantities just mentioned share the property that their values must be set before entering the parallel compound. This property is also shared by the semaphores "<code>procsem</code>" (and "<code>incoming message</code>" see above), if we stick to the rules that parallel statements will access common semaphores via P- and V-operations exclusively.</p>

<p>(Without this restriction, request for the communication facility by process n could start with</p>

<pre data-language="ALGOL 60"><code>P(mutex);
<u>if</u> comvar = 0 <u>then</u>
<u>begin</u> comvar:= 1; V(mutex) <u>end</u>
              <u>else</u>
<u>begin</u> procvar[n]:= 1; procsem[n]:= 0;
      V(mutex); P(procsem[n]) <u>end</u> .</code></pre>

<p>We reject this solution on the further observation, that the assignment "<code>procsem[n]</code>" is void, except for the first time that it is executed; the initialization of <code>procsem</code>'s outside the parallel compound seems therefore appropriate).</p>

<p>For the common variables, listed thus far I should like to reserve the name "status variables", to distinguish them from the remaining ones, "<code>asknum</code>" and "<code>operanswer</code>", which I should like to call "transmission variables".</p>

<p>I call the latter "transmission variables" because, whenever one of the processes assigns a value to such a variable, the information just stored is destinated for a well known "receiving party". They are used to transmit information between well-known parties.</p>

<p>Let us now turn our attention from the common variables towards the programs. Within the programs we have learnt to distinguish the so-called "critical sections", for which the semaphore "<code>mutex</code>" caters for the mutual exclusion. Besides these, we can distinguish regions, in which relevant actions occur, such as:</p>

<p>in the i-th process:<br>Region 1: sending an M-message<br>Region 2: sending a <code>Q1(i)</code>-question<br>Region 3: reacting to <code>operanswer[i]</code> (this region is somewhat open-ended)</p>

<p>and in the message interpreter:<br>Region 4: ignoring incoming messages<br>Region 5: expecting <code>A1</code>, <code>A2</code> or <code>A3</code><br>Region 6: expecting <code>A4(i)</code>, <code>A5(i)</code> or <code>A6</code></p>

<p>We come now to the following picture. In the programs we have critical sections, mutually excluded by the semaphore "<code>mutex</code>". The purpose of the critical sections is to resolve any ambiguity in the inspection and modification of the remaining state variables, inspection and modification performed for the purpose of more intricate "sequencing patterns" of the regions, sequencing patterns, that make the unambiguous use of the transmission variables possible. (If one process has to transmit information to another, it can now do so via a transmission variable, provided that the execution of the assigning region is always followed by that of the inspecting region before that of the next assigning region!)</p>

<p>In the embellished version of the program we shall stick to the rule that the true state variables will only be accessed in critical sections (if they are not semaphores) or via P- and V-operations (if they are semaphores), while the transmission variables will only be accessed in the regions. (In more complicated examples this rule might prove too rigid and duplication might be avoided by allowing transmission variables at least to be inspected within the critical section. In this example, however, we shall stick to it.)</p>

<p>The remaining program improvements are less fundamental.</p>

<p>Coding goes more smoothly if we represent the fact of requested operator priority not in additional values of "<code>comvar</code>" but in an additional two-valued state variable:</p>

<p><u>Boolean</u> operator priority</p>

<p>(Quantities of type "Boolean" can take on the two values denoted by "<u>true</u>" and "<u>false</u>" respectively, viz. the same domain as "conditions" such as we have met in the if-clause.)</p>

<p>Furthermore we shall introduce two procedures; they are declared outside the compound and therefore at the disposal of the different constituents of the parallel compound.</p>

<p>We shall first give a short description of the new meanings of the values of the state variables "<code>procvar</code>" and "<code>comvar</code>":</p>

<table><tbody><tr><td><code>procvar[i] = 0</code></td><td>homing position</td></tr><tr><td><code>procvar[i] = 1</code></td><td>waiting for availability of the communication facility for <code>M</code> or <code>Q1(i)</code></td></tr><tr><td><code>procvar[i] = 2</code></td><td>waiting for the answer "<code>A4(i)</code>" or "<code>A5(i)</code>".</td></tr><tr><td><code>comvar = 0</code></td><td>homing position (communication facility free)</td></tr><tr><td><code>comvar = 1</code></td><td>communication facility for <code>M</code> or <code>Q1</code></td></tr><tr><td><code>comvar = 2</code></td><td>communication facility for <code>A1</code>, <code>A2</code> or <code>A3</code></td></tr><tr><td><code>comvar = 3</code></td><td>communication facility for <code>A4</code>, <code>A5</code> or <code>A6</code>.</td></tr></tbody></table>

<p>We give the program without comments and shall do it in two stages: first the program outside the parallel compound and then the constituents of the parallel compound.</p>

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

<p>Here the <var>n</var>-th process will be of the form</p>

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

<p>When the message interpreter decides to enter Region 6 it copies, before doing so, the array "<code>procvar</code>": if an answer <code>A4(i)</code> should be acceptable, then "<code>procvar[i] = 2</code>" should already hold at the moment of announcement of the answer.</p>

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

<p>As an exercise we leave to the reader the version, where pending requests for Q1-questions have priority over those for M-messages. As a next extension we suggest a two console configuration with the additional restriction that an A4- or A5-message is only acceptable via the console over which the conversation has been initiated. (Otherwise we have to exclude simultaneous, contradicting messages "<code>A4(i)</code>" and "<code>A5(i)</code>" via the two different consoles. The solution without this restriction is left for the really fascinated reader.)</p>

<span id="ewd123-339"></span>

#### 5.2.2. Proving the Correctness.

<p>In this section title I have used the word "proving" in an informal way. I have not defined what formal conditions must be satisfied by a "legal proof" and I do not intend to do so. When I can find a way to discuss the program of section 5.2.1, by which I can convince myself —and hopefully anybody else that takes the trouble to doubt!— of the correctness of the overall performance of this aggregate of processes, I am content.</p>

<p>In the following "state picture" we make a diagram of all the states in which a process may find itself "for any length of time", i.e. outside sections, critical to mutex. In arrows we describe the transitions taking place within the critical sections; accompanying these arrows, we give the modifications of comvar or the conditions, under which the transition from one state to another is made.</p>

<p>Calling the neutral region of a process before entry into a Region 1 or Region 2: "Region 0", we can give the state picture</p>

<figure><a href="/reposts/0299/redrawn-10.png"><img src="/reposts/0299/redrawn-10.png" alt="Region 0 to Region 1 or 2" loading="lazy" width="460" style="height:auto;max-width:100%;margin-inline:auto"></a></figure>

<p>Leaving Region 1 can be pictured as:</p>

<figure><a href="/reposts/0299/redrawn-11.png"><img src="/reposts/0299/redrawn-11.png" alt="Region 1 to Region 0" loading="lazy" width="680" style="height:auto;max-width:100%;margin-inline:auto"></a></figure>

<p>Leaving Region 2, with the possibility of a delayed answer, can be pictured as:</p>

<figure><a href="/reposts/0299/redrawn-12.png"><img src="/reposts/0299/redrawn-12.png" alt="Region 2, waiting for an answer, Region 3, and Region 0" loading="lazy" width="590" style="height:auto;max-width:100%;margin-inline:auto"></a></figure>

<p>We can try to do the same for the message interpreter. Here we indicate along the arrows the relevant occurrences, such as changes of a procvar and the kind of message. We use "WIM" as abreviation for "Waiting for Incoming Message".</p>

<figure><a href="/reposts/0299/redrawn-13.png"><img src="/reposts/0299/redrawn-13.png" alt="State transitions of the message interpreter" loading="lazy" width="760" style="height:auto;max-width:100%;margin-inline:auto"></a></figure>

<p>These schemes, of course, teach us nothing new, but they may be a powerful aid in the program inspection.</p>

<p>We verify first, that "<code>comvar = 0</code>" represents indeed the homing position of the communication facility, i.e. available for either entrance into Region 1 or Region 2 (by one of the processes) or entrance into Region 6 (by the message interpreter, as result of an incoming message for which it is waiting).</p>

<p>If <code>comvar</code> = 0 and one of the processes wants to enter Region 1 or Region 2, or a message comes from the operator, Region 1, 2 or 6 is entered; furthermore this entrance is accompanied by either "<code>comvar:= 1</code>" or "<code>comvar:= 3</code>" and in this way care is taken of the mutual exclusion of the Regions 1, 2 and 6.</p>

<p>The mutual exclusion implies that processes may fail to enter Region 1 or 2 immediately, or that an incoming message must be rejected, coming at an inacceptable moment. In the first case, the process sets "<code>procvar:= 1</code>", in the second case (in Region 4) the message interpreter sets "<code>operator priority:= <u>true</u></code>".</p>

<p>These assignments are only performed under the condition "<code>comvar ≠ 0</code>"; furthermore the assignment "<code>comvar:= 0</code>" —only occurring in the procedure "select new comvar value"— is only performed provided "<code><u>non</u> operator priority <u>and</u> all procvar ≠ 1</code>". From these two observations and the initial values, we can conclude:</p>

<p>"<code>comvar = 0</code>" excludes "<code>operator priority</code>" as well as the occurrence of one<br>                       or more "<code>procvar = 1</code>".</p>

<p>As all ends of occupation of the communication facility (i.e. the end of Region 1, 5 and 6) call "<code>select new comvar value</code>" we have established<br>a) that entrance into the Region 1, 2 and 6 is only delayed when necessary<br>b) that such a delay is guaranteed to be resolved at the earliest opportunity.</p>

<p>The structure of the message interpreter shows clearly that<br>a)   it can execute Region 5 only if "<code>comvar = 2</code>"<br>b)   it can only execute Region 5 if "<code>comvar = 2</code>"<br>c)   execution of Region 5 is the only way to make <code>comvar</code> again ≠ 2.</p>

<p>The only assignment "<code>comvar:= 2</code>" occurs at the end of Region 2. As a result each Region 2 can only be followed by a Region 5 and, conversely, each Region 5 must be preceded by a Region 2. This sequencing allows us to use the transmission variable "<code>asknum</code>", which is set in Region 2 and inspected in Region 5.</p>

<p>For the uses of the transmission variables "<code>operanswer</code>" an analogous analysis can be made. Region 2 will be followed by Region 5 (see above); if here the final answer (A1 or A2) is interpreted, <code>operanswer[i]</code> is set before "<code>V(procsem[i])</code>", so that the transmission variable has been set properly before the process can (and will) enter Region 3, where its "<code>operanswer</code>" will be inspected. If in Region 5 the answer A3 is detected, the message interpreter set for this process "<code>procvar[i]:= 2</code>", thus allowing <em>once</em> in Region 6 the answer A4 or A5 for this process. Again "<code>V(procsem[i])</code>" is only performed after the assignment to <code>operanswer</code>. Thus we have verified that<br>a) <code>operanswer</code> is only set once by the message interpreter after a request in Region 2.<br>b) this <code>operanswer</code> will only be inspected in the following Region 3 after the request to set it has been fulfilled (in Region 5 or Region 6).<br>This completes the soundness of the use of the transmission variables "operanswer".</p>

<p>Inspection of the message interpreter (particularly the scheme of its states) shows<br>a) that a rejected message (Region 4) sooner or later is bound to give rise to Region 6<br>b) that wrong messages are ignored, giving the operator the opportunity to correct.</p>

<p>By the above analysis we hope to have created sufficient confidence in the correctness of our construction. The analysis followed the steps already hinted at in section 5.2.1: after creation of the critical sections (with the aid of <code>mutex</code>), the latter are used to sequence Regions properly, thanks to which sequencing the transmission variables can be used unambiguously.</p>

<span id="ewd123-362"></span>

## 6. The Problem of the Deadly Embrace.

<p>In the introductory part of this section I shall draw attention to a rather logical problem that arises in the cooperation between various processes, when they have to share the same facilities. We have selected this problem for various reasons. Firstly it is a straightforward extension of the sound principle that no two persons can use a single compartment of a revolving door simultaneously. Seondly, its solution, which I regard as non-trivial and that will be given in section 6.1, gives us a nice example of more subtle cooperation rules than we have met before. Thirdly. it gives us the opportunity to illustrate (in section 6.2) a programming technique by which a further gain in clarity can be achieved.</p>

<p>Let me first give an example of the kind of sharing I have in mind.</p>

<p>As "processes" we might take "programs", describing some computational process to be performed by a computer. Execution of such a computational process takes time, during which information must be stored in the computer. We restrict ourselves to thoses processes of which is known in advance<br>1)  the maximum demand on storage space and<br>2)  that the computational process will end, provided that storage space requested by the process will be put at the disposal of the computational process. The ending of the computational process will imply that its demand on storage space will reduce to zero.</p>

<p>We assume that the available store has been subdivided into fixed size "pages" which, from the point of view of the programs can be regarded as equivalent.</p>

<p>The actual demand on storage space, needed by a process, may be a function varying in time as the process proceeds —subject, of course, to the a priori known upper bound. We assume that the individual processes request from and return to "available store" in single page units. With "equivalence" (see the last word of the previous paragraph) is meant that a process, requiring a new page only asks for "a new page" but never for a special one or one out of a special group.</p>

<p>We now request that a process, once initiated, will get the opportunity —sooner or later— to complete its action and reject any organization in which it may happen that a process may have to be killed half way its activity, thereby throwing away the computation time already invested in it.</p>

<p>If the computer has to perform the different processes one after the other, the only condition that must be satisfied by a process is that its maximum demand does not exceed the total storage capacity.</p>

<p>If, however, the computer can serve more than one process simultaneously, one can adhere to the rule that one only admits programs as long as the sum of their maximum demands does not exceed the total storage capacity. This rule, safe though it is, is unnecessarily restrictive, for it means that each process effectively occupies its maximum demand during the complete time of its execution. When we consider the following table (in which we regard the processes as "borrowing" pages from available store)</p>

<table><thead><tr><th scope="col">process</th><th scope="col">maximum demand</th><th scope="col">present loan</th><th scope="col">further claim</th></tr></thead><tbody><tr><td>P1</td><td>80</td><td>40</td><td>40</td></tr><tr><td>P2</td><td>60</td><td><u> 20 + </u></td><td>40</td></tr><tr><td></td><td>available store = 100</td><td>-  60</td><td>= 40</td></tr></tbody></table>

<p>(a total store of 100 pages is assumed), we have a situation in which is still nothing wrong. If, however, both process request their next page and they should both get it, we should get the following situation:</p>

<table><thead><tr><th scope="col">process</th><th scope="col">maximum demand</th><th scope="col">present loan</th><th scope="col">further claim</th></tr></thead><tbody><tr><td>P1</td><td>80</td><td>41</td><td>39</td></tr><tr><td>P2</td><td>60</td><td><u> 21 + </u></td><td>39</td></tr><tr><td></td><td>available store = 100</td><td>-  62</td><td>= 38</td></tr></tbody></table>

<p>This is an unsafe situation, for both processes might want to realize their full further claim before returning a single page to available store. So each of them may first need a further 39 pages, while there are only 38 available.</p>

<p>This situation, when one process can only continue provided the other one is killed first, is called "The Deadly Embrace". The problem to be solved is: how can we avoid the danger of the Deadly Embrace without being unnecessarily restrictive.</p>

<span id="ewd123-376"></span>

### 6.1. The Banker's Algorithm.

<p>A banker has a finite capital expressed in florins. He is willing to accept customers, that may borrow florins from him on the following conditions.</p>

<p>1. The customer makes the loan for a transaction that will be completed in a finite period of time.</p>

<p>2. The customer must specify in advance his maximum "need" for florins for this transaction.</p>

<p>3. As long as the "loan" does not exceed the "need" stated in advance, the customer can increase or decrease his loan florin wise.</p>

<p>4. A customer may not complain, if he asks for an increase of the current loan and receives from the banker the answer "If I gave you the florin you ask for you would not exceed your stated need and therefore you are entitled to a next florin. At present, however, it is somewhat inconvenient for me to pay you, but I promise to send you the florin in due time."</p>

<p>5. His guarantee that this moment will indeed arrive is founded on the banker's cautiousness and the fact that his co-customers are subjected to the same condition as he: that as soon as a customer has got the florin he asked for he will proceed with his transactions at a non-zero speed, i.e. within a finite period of time he will ask for a next florin or will return a florin or will finish the transaction, which implies that his complete loan has been returned (florin by florin).</p>

<p>The primary questions are</p>

<p>a) under which conditions can the banker make the contract with a new customer?</p>

<p>b) under which conditions can the banker pay a (next) florin to a requesting customer without running into the danger of the Deadly Embrace?</p>

<p>The answer to question a) is simple: he can accept any customer, whose stated need does not exceed the banker's capital.</p>

<p>To answer question b) we introduce the following terminology.</p>

<p>The banker has a fixed "capital" at his disposal; each new customer states in advance his maximum "need" and for each customer will hold</p>

<p><code>need[i] ≤ capital     </code>(for all <code>i</code>).</p>

<p>The current situation for each customer is characterized by his "<code>loan</code>". Each <code>loan</code> is initially = 0 and shall satisfy at any instant</p>

<p><code>0 ≤ loan[i] ≤ need[i]    </code> (for all <code>i</code>).</p>

<p>A useful quantity to be derived from this is the maximum further "<code>claim</code>", given by</p>

<p><code>claim[i] = need[i] - loan[i]</code> (for all <code>i</code>).</p>

<p>Finally the banker notes the amount in "cash", given by</p>

<p><code>cash = capital - sum of the loans</code>.</p>

<p>Obviously</p>

<p><code>0 ≤ cash ≤ capital</code></p>

<p>has to hold.</p>

<p>In order to decide, whether a requested florin can be paid to the customer, the banker essentially inspects the situation that would arise if he had paid it. If this situation is "safe", then he pays the florin, if the situation is not "safe", he has to say: "Sorry, but you have to wait.".</p>

<p>Inspection, whether a situation is safe amounts to inspection, whether all customer transactions can be guaranteed to be able to finish. The algorithm starts to investigate whether at least one customer has a claim not exceeding <code>cash</code>. If so, this customer can complete his transactions and therefore the algorithm investigates the remaining customers as if the first one had finished and returned its complete loan. Safety of the situation means, that all transactions can be finished, i.e. that the banker sees a way of getting all his money back.</p>

<p>If the customers are numbered from 1 through <var>N</var>, the routine inspecting a situation can be written as follows:</p>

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

<p>The above routine inspects any situation. An improvement of the Algorithm has been given by L.Zwanenburg, who takes into account that the only situations to be investigated are those, where, starting from a <u>safe</u> situation, a florin has been tentatively given to <code>customer[j]</code>. As soon as "<code>finish doubtful[j]:= <u>false</u></code>" can be executed the algorithm can decide directly on safety of the situation, for apparently this tempted payment was reversible: This short cut will be implemented in the program in the next section.</p>

<span id="ewd123-404"></span>

### 6.2. The Banker's Algorithm Applied.

<p>In this example, the florins are processes as well. (Each florin, say, represents the use of a magnetic tape deck; the loan of a florin is then the permission to use one of the tape decks.)</p>

<p>We assume, that the customers are numbered from 1 through <var>N</var> and that the florins are numbered from 1 through <var>M</var>. Each customer has a variable "florin number" in which, after each granting of a florin, it can find the number of the florin it has just borrowed; also each florin has a variable "customer number" in which it can find by which customer it has been borrowed.</p>

<p>Each customer has a state variable "<code>cusvar</code>", where "<code>cusvar</code> = 1" means "I am anxious to borrow." (otherwise "<code>cusvar</code> = 0); each florin has a state variable "<code>flovar</code>", where "<code>flovar</code> = 1" means "I am anxious to get borrowed, i.e. I am in cash." (otherwise "<code>flovar</code>= 0"). Each customer has a binary semaphore "<code>cussem</code>", each florin has a binary semaphore "<code>flosem</code>", which will be used in the usual manner.</p>

<p>We assume that each florin is borrowed and returned upon customer indication, but that he cannot finish the loan of a florin immediately. After the customer has indicated that he has no further use for this florin, the florin may not be instantaneously available for a next use. It is, as if the customer can say to a borrowed florin "run home to the banker". The actual loan will only be ended after the florin has indeed returned into cash: of its return into the banker's cash it will signal the customer from which it came via a customer semaphore "<code>florin returned</code>". A P-operation on this semaphore should guard the customer for an inconscious overdraft. Before each florin request the customer will perform a P-operation on its "<code>florin returned</code>"; the initial value of "<code>florin returned</code>" will be "= <code>need</code>".</p>

<p>We assume that the constant integers "<code>N</code>" and "<code>M</code>" (=<code>capital</code>) and the constant integer array "<code>need</code>" are declared and defined in the universe in which the following program is embedded.</p>

<p>The procedure "<code>try to give to</code>" is made into a Boolean procedure, the value of which indicates whether a delayed request for a florin has been granted. In the florin program it is exploited that returning a florin may at most give rise to a single delayed request now being granted. (If more than one type of facility is shared under control of the banker, this will no longer hold. Jumping out of the for loop to the statement labeled "leave" at the end of the florin program is then not permissible.)</p>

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

<p>In customer "<code>n</code>", the request for a new florin consists of the following sequence of statements:</p>

<pre data-language="ALGOL 60"><code>P(florin returned[n]);
P(mutex);
cusvar[n]:= 1; try to give to (n);
V(mutex);
P(cussem[n]) ;</code></pre>

<p>after completion of the last statement "<code>florin number[n]</code>" gives the identity of the florin just borrowed, the customer has the opportunity to use it and the duty to return it in due time to the banker.</p>

<p>The structure of a florin is as follows:</p>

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

<p><u>Remark.</u> Roughly speaking a successful loan can only take place when two conditions are satisfied: the <code>florin</code> must be requested and the <code>florin</code> must be available. In this program the mechanism of <code>cusvar</code> and <code>cussem</code> is also used (by the customer), when the requested <code>florin</code> is immediately available, likewise the mechanism of <code>flovar</code> and <code>flosem</code> is also used (by the <code>florin</code>) if, after its return to cash, it can immediately be borrowed again by a waiting customer. This programming technique has been suggested by C.Ligtmans and P.A.Voorhoeve, and I mention it because in the case of more intricate rules of cooperation it has given rise to a simplification that proved to be indispensable. The underlying cause of this increase in simplicity it that the dynamic way through the topological structure of the program no longer distinguishes between an actual delay or not, just as in the case of the P-operation itself.</p>

<span id="ewd123-418"></span>

## 7. Concluding Remarks.

<p>In the literature one sometimes finds a sharp distinction between "concurrent programming" —more than one central processor operating on the same job— and "multiprogramming" —a single processor dividing its time between different jobs—. I have always felt that this distinction was rather artificial and therefore confusing. In both cases we have, macroscopically speaking, a number of sequential processes that have to cooperate with each other and our discussions on this cooperation apply equally well to "concurrent programming" as to "multiprogramming" or any mixture of the two. What in concurrent programming is spread out in space (c.q. equipment) is in multiprogramming spread out in time: the two present themselves as different implementations of the same logical structure and I regard the development of a tool to describe and form such structures themselves, i.e. independent of these implementational differences, as one of the major contributions of the work from which this monograph has been born. As a specific example of this unifying train of thought I should like to mention —for those that are only meekly interested in multiprocessors, multiprogramming and the like— the complete symmetry between a normal sequential computer on the one hand and its periferal gear on the other (as displayed, for instance, in Section 4.3: "The Bounded Buffer").</p>

<p>Finally I should like to express, once more, my concern about the correctness of programs, because I am not too sure, whether all of it is duly reflected in what I have written.</p>

<p>If I suggest methods by which we could try to attain a greater security, then this is of course more psychology than, say, mathematics. I have the feeling that for the Human Mind it is just terribly hard to think in terms of processing evolving in time and that our greatest aid in controling them is by attaching meanings to the values of identified quantities. For instance, in the program section</p>

<pre data-language="ALGOL 60"><code>    i:= 10;
L0: x:= sqrt(x); i:=i - 1;
    <u>if</u> i &gt; 0 <u>then</u> <u>goto</u> L0</code></pre>

<p>we conclude that the operation "<code>x:=sqrt(x)</code>" is repeated ten times, but I have the impression that we can do so by attaching to "<code>i</code>" the meaning of "the number of times that the operation "<code>x:=sqrt(x)</code>" still has to be repeated". (I know that in discussing program verification, Dr.P.Naur has introduced the term "the general snapshot"; in all probability we have here a trivial example of it.) But we should be aware of the fact that such a timeless meaning (a statement of fact or relation) is not permanently correct: immediately after the execution of "<code>x:=sqrt(x)</code>" but before that of the subsequent "<code>i:= i - 1</code>" the value of "<code>i</code>" is "one more than the number of times that the operation "<code>x:= sqrt(x)</code>" still has to be repeated". In other words: we have to specify at what stages of the process such a meaning is applicable and, of course, it must be applicable in every situation where we rely on this meaning in the reasoning that convinces us of the desired overall performance of the program.</p>

<p>In purely sequential programming, as in the above example, the regions of applicability of such meanings are usually closely connected with places in the program text (if not, we have just a tricky and probably messy program). In multiprogramming we have seen —in particular in Section 5.2.1— that it is a worth-while effort to create such regions of applicability of meaning very consciously. The recognition of the hierarchical difference between the presence of a message and the message itself, here forced upon us, might give a clue even to clearer uniprogramming.</p>

<p>For example. if I am married to one out of ten wives, numbered from 1 through 10, this fact may be represented by the value of a variable "<var>wife number</var>", associated with me. If I may also be single, it is a commonly used programmer's device to code the state of the bachelor as an eleventh value, say "<var>wife number</var> = 0". The meaning of the value of this variable then becomes 'If my <var>wife number</var> is = 0, then I am single, otherwise it gives the number of my wife." The moral is that the introduction of a separate Boolean variable "<var>married</var>" might have been more honest.</p>

<p>We know that the von Neumann type machine derives its power and flexibility from the fact that it treats all words in store on the same footing. It is often insufficiently realized that, thereby, it gives the user the duty to impose structure wherever recognizable.</p>

<p>Sometimes it is. It has often been quoted as The Great Feature of the Von Neumann type machine that it can modify its own instructions, but most modern algorithmic translators, however, create an object program that remains in its entire execution phase just as constant as the original source text. Instead of chaotically modifying its own instructions just before or after their execution, creation of instructions and execution of these instructions now occur in different sequenced regions: the translation phase and the execution phase. And this for the benefit of us all.</p>

<p>It is my firm belief that in each process of some complexity the variables occurring in it admit analogous hierarchical orderings and that, when these hierarchies are clearly recognizable in the program text, the gain in clarity of the program and in efficiency of the implementation will be considerable. If this monograph gives any reader a clearer indication of what kind of hierarchical ordering can be expected to be relevant, I have reached one of my dearest goals. And may we not hope, that a confrontation with the intricacies of Multiprogramming gives us a clearer understanding of what Uniprogramming is all about?</p>
