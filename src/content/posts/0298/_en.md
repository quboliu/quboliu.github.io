---
author: "Fred B. Schneider & Gregory R. Andrews"
pubDatetime: 2026-12-12T13:30:04+00:00
timezone: "UTC"
title: "Concepts for Concurrent Programming"
contentType: "paper-translation"
area: "concurrent-programming"
lang: "en"
draft: false
featured: false
tags: ["Paper", "Concurrent Programming", "Program Verification", "Interference Freedom", "Safety"]
description: "Proof outlines, interference freedom, and safety proofs for concurrent programs."
sourceDigest: "df5e64990c8e1089571c19118809710ff269a27ce7178a37f70d1b70afa73d98"
---

<aside class="source-note">

- Fred B. Schneider & Gregory R. Andrews · [Concepts for Concurrent Programming](https://www.cs.cornell.edu/fbs/publications/concepts_espirit.pdf)
- Current Trends in Concurrency, LNCS 224, 1986, 669–716 · [DOI](https://doi.org/10.1007/BFb0027049)
- © 1986 Springer-Verlag Berlin Heidelberg · [Original PDF](/reposts/0298/original.pdf)

</aside>

<p>Fred B. Schneider¹ · Department of Computer Science · Cornell University · Ithaca, New York, U.S.A 14853</p>

<p>Gregory R. Andrews² · Department of Computer Science · University of Arizona · Tucson, Arizona, U.S.A. 85721</p>

<p><strong>Abstract.</strong> Techniques for reasoning about safety properties of concurrent programs are discussed and implications for program design noted. The relationship between interference freedom and synchronization mechanisms is described. The methods are illustrated with a number of examples, including partial correctness of a bank simulation, and mutual exclusion, non-blocking, and deadlock freedom of a solution to the critical section problem.</p>

<p><strong>Keywords:</strong> auxiliary variables, concurrency, condition synchronization, conditional and unconditional atomic actions, critical section problem, deadlock freedom, interference freedom, invariant, fairness, liveness property, mutual exclusion, proof outline logic, safety property, scheduling policy, synchronization.</p>

<p>These notes are excerpted from <em>Concurrent Programming: Centralized and Distributed</em>, by G.R. Andrews and F.B. Schneider, in preparation.</p>

<p>¹Supported by NSF grant DCR-8320274, a grant from the Office of Naval Research, and an IBM Faculty Development Award.</p>

<p>²Supported by NSF grant DCR-8402090.</p>

<h2 id="contents">Contents</h2>

<table><tbody><tr><td>1</td><td>Concurrent Programs</td></tr><tr><td>1.1</td><td>Communication and Synchronization</td></tr><tr><td>1.2</td><td>Understanding Concurrent Programs</td></tr><tr><td>2</td><td>Notation for Sequential Programs</td></tr><tr><td>2.1</td><td>Declarations and Variables</td></tr><tr><td>2.2</td><td>Statements</td></tr><tr><td>3</td><td>Proof Outline Logic</td></tr><tr><td>3.1</td><td>Formulas and Interpretation</td></tr><tr><td>3.2</td><td>Axioms and Inference Rules</td></tr><tr><td>3.3</td><td>Proofs in Proof Outline Logic</td></tr><tr><td>3.4</td><td>A Simple Validity Test</td></tr><tr><td>4</td><td>Specifying Concurrency</td></tr><tr><td>5</td><td>Interference</td></tr><tr><td>6</td><td>Synchronization</td></tr><tr><td>6.1</td><td>Specifying Synchronization</td></tr><tr><td>6.2</td><td>Scheduling Policies</td></tr><tr><td>6.3</td><td>Controlling Interference</td></tr><tr><td>7</td><td>Auxiliary Variables</td></tr><tr><td>7.1</td><td>Reasoning About the Hidden State</td></tr><tr><td>7.2</td><td>Example Revisited</td></tr><tr><td>8</td><td>Proof Outline Invariants</td></tr><tr><td>9</td><td>Verifying Safety Properties</td></tr><tr><td>10</td><td>Historical Survey</td></tr></tbody></table>

## 1. Concurrent Programs

<p>A <em>concurrent program</em> consists of a collection of processes and shared objects. Each process is defined by a sequential program; the shared objects allow these programs to cooperate in accomplishing some task. The processes can be implemented by <em>multiprogramming</em>, where all share a single processor and are executed one at a time in an interleaved manner, by <em>multiprocessing</em>, where each is executed on its own processor in parallel with the others, or by some combination of these approaches. The shared objects can be implemented in shared memory or might simply be a computer-communications network.</p>

<p>Operating systems are among the best known examples of concurrent programs. An operating system manages execution of user tasks and controls processors and input/output devices that operate in parallel. Consequently, it has a natural specification as a concurrent program, with a separate process controlling each user task and hardware resource. And, like any large system, an operating system must be organized so that it can be understood and modified. Structuring a system as a collection of processes and shared objects has proved to be an effective way to achieve this.</p>

<p>Concurrent programs are not the sole province of those who design operating systems, however. They are useful whenever an application involves real or apparent parallelism, as the following examples show.</p>

<p>• In order for a database system to service many terminals in a timely manner, transactions are processed concurrently. Implementing transactions so that they function correctly despite other transactions manipulating the database is a concurrent programming problem.</p>

<p>• The availability of inexpensive microprocessors has made possible construction of computing systems that previously were not economically feasible. For example, such systems are being employed to control nuclear reactors, chemical plants, and aircraft. The programs for these applications frequently are concurrent programs.</p>

<p>• Computer networks are becoming widespread. Such networks consist of a collection of processors interconnected by communications lines. The protocols that enable processors to exchange data are concurrent programs.</p>

### 1.1. Communication and Synchronization

<p>In order to cooperate, processes must communicate and synchronize. Communication allows one process to influence execution of another and can be accomplished using shared variables or message passing. When shared variables are used, a process writes to a variable that is read by another process; when message passing is used, a process sends a message to another process. Both modes of communication involve a delay between the sending of a piece of information and its receipt. This delay has profound consequences because information obtained by a process can reflect a past state of the sender. Orchestrating cooperation among processes when the exact state of the system is unavailable can make designing a concurrent program rather difficult.</p>

<p>To communicate, one process sets the state of a shared object and the other reads it. This works only if the shared object is read after it has been written—reading the object before it is written can return a meaningful, but erroneous, value. Thus, communication between asynchronous processes cannot occur without synchronization. Two forms of synchronization are useful in concurrent programs. The first, <em>mutual exclusion</em>, involves grouping actions into critical sections that are never interleaved during execution, thereby ensuring that inconsistent states of a given process are not visible to other processes. The second form, <em>condition synchronization</em>, delays a process until the system state satisfies some specified condition. Both forms of synchronization restrict interleavings of processes. Mutual exclusion restricts interleavings by eliminating control points in a process; condition synchronization restricts interleavings by causing a process to be delayed at a given control point.</p>

<p>A simple example illustrates these types of synchronization. Communication between a sender process and receiver process is often implemented using a shared buffer. The sender writes into the buffer; the receiver reads from the buffer. Mutual exclusion is used to ensure that a partially written message is not read—access to the buffer by the sender and receiver is made mutually exclusive. Condition synchronization is used to ensure that a message is not overwritten or read twice—the sender is prevented from writing into the buffer until the last message written has been read, and the receiver is prevented from rereading the buffer until a new message has been written.</p>

### 1.2. Understanding Concurrent Programs

<p>A program <em>state</em> associates a value with each variable. Variables include those explicitly defined by the programmer and those, like the program counter for each process, that are hidden. Execution of a sequential program results in a sequence of <em>atomic actions</em>, each of which transforms the state indivisibly. Execution of a concurrent program results in an interleaving of the sequences of atomic actions for each component process and can be viewed as a <em>history</em></p>

```text
     α₁    α₂        αᵢ    αᵢ₊₁
s₀   →  s₁  →  · · ·  →  sᵢ  →  · · ·
```

<p>where the sᵢ’s denote states, the αᵢ’s denote atomic actions, and the sequence α₁α₂… is an interleaving of the sequences of atomic actions resulting from execution of the processes. Note that even multiprocessing can be modeled in this way; the effects of executing a set of atomic actions in parallel is equivalent to executing them in some arbitrary, serial order, because the state transformation caused by an atomic action is indivisible and therefore cannot be affected by atomic actions executed in parallel with it.</p>

<p>In order to describe a history, it suffices to use either the sequence of states or the initial state s₀ and the sequence of atomic actions. Given a sequence of states, we can construct the sequence of atomic actions by looking at the program counters in pairs of adjacent states to see which atomic action was scheduled between them; given a sequence of atomic actions, we simulate execution to obtain the sequence of states.</p>

<p>There is good reason to prefer sequences of states to sequences of actions. Given a state, it is possible to determine the set of possible future states. We can determine which atomic actions are eligible for execution by looking at the values of the program counters in the state, and we can determine what each atomic action will do by looking at the values of variables. Thus, in a formalism based on sequences of states, only the last element in a sequence is needed to determine possible next states in the sequence. The future is defined by the present. In a formalism based on sequences of atomic actions, a state is defined by a sequence of atomic actions that leave the system in that state. Therefore, a sequence of atomic actions is required to determine possible next atomic actions in the sequence. This can be notationally burdensome, to say the least.</p>

<p>The effect of executing a concurrent program is defined by a set of histories, each history corresponding to one possible interleaving of the sequences of atomic actions that result from execution of its processes. For all but trivial concurrent programs, this set is apt to be quite large—so large that it might be impossible to enumerate, much less inspect, each of its elements in order to ascertain aspects of the behavior of the program. Therefore, the approach we will take for developing and analyzing concurrent programs is based on the use of abstraction; it is sometimes called <em>assertional reasoning</em>. Instead of enumerating sets of sequences of states, we characterize the elements (histories) in the set by describing their properties of interest. Instead of enumerating program states, we use <em>assertions</em>—formulas of predicate logic—to characterize sets of states. Finally, use of a <em>programming logic</em> allows programs to be understood as implementing a relation between assertions, rather than as an object that is executed.</p>

<p>When reasoning about concurrent programs, only properties that concern <em>all</em> executions of the program are of interest. This rules out properties that are described using “sometimes”, such as “the program sometimes terminates”. In practice, one is rarely interested in a program that exhibits desired behavior only sometimes, so this is not a real limitation. It also rules out properties of the program’s structure, such as the number of modules or lines of code, but then these can be checked in other ways (e.g. by a compiler).</p>

<p>Any property of all executions of a concurrent program can be formulated in terms of safety and liveness.</p>

<p>(1.1) <strong>Safety.</strong> A <em>safety property</em> asserts that nothing “bad” happens throughout execution.</p>

<p>(1.2) <strong>Liveness.</strong> A <em>liveness property</em> asserts that something “good” eventually does happen.</p>

<p>For example, the property that a program always produces the correct answer can be formulated using one safety property and one liveness property. The safety property is that the program never terminates with the wrong answer—terminating with the wrong answer is the “bad thing”. The liveness property is that the program eventually does terminate—termination is the “good thing”. We might also desire that a program generate answers in a timely manner. This is also a safety property, where the “bad thing” is that the clock (an hidden variable) has a certain value and the program counter (also an hidden variable) has not reached the statement that generates the answer.</p>

<p>The key attribute of safety properties is that once the proscribed “bad thing” happens, no subsequent execution can cause the safety property to hold. On the other hand, the key attribute of liveness properties is that no partial execution is irremediable: it always remains possible for the “good thing” to occur during subsequent execution.</p>

## 2. Notation for Sequential Programs

<p>A program consists of <em>declarations</em> followed by <em>statements</em>. Declarations define variables and associate a data type, and perhaps an initial value, with each; statements change the values of variables.</p>

### 2.1. Declarations and Variables

<p>The syntax of a declaration in our programming notation is:</p>

```text
var i̅d̅₁ : type₁;  · · ·  i̅d̅ₙ : typeₙ
```

<p>Each i̅d̅ᵢ is a list of identifiers separated by commas and each typeᵢ denotes a data type.</p>

<p>Simple data types, like integers and booleans are denoted simply by giving their names. An array data type is specified using</p>

```text
array[lb₁ .. ub₁,  · · ·  lbₙ .. ubₙ] of type
```

<p>where type can be any data type and each subscript specifier lbᵢ .. ubᵢ gives the range of permissible subscript values for the iᵗʰ dimension of the array. If lbᵢ&gt;ubᵢ then no subscript values are permissible for that dimension and the array is empty. Examples of array declarations are</p>

```text
var a, b : array[1..n] of integer;
    matrix : array[1..rows, 1..cols] of boolean
```

<p>which define a and b to be one-dimensional arrays of integers and matrix to be a two-dimensional array of booleans. To shorten array declarations, we place the range specifiers immediately after the variable name and omit the keywords array and of. Thus, the above array declarations would be shortened to</p>

```text
var a[1..n], b[1..n] : integer;
    matrix[1..rows, 1..cols] : booleans.
```

<p>To refer to an individual element of an array, the variable name is given, followed by an expression enclosed in brackets. For example, a[1], b[i+j], and matrix[rows, j+k] refer to elements of the arrays declared above.</p>

<p>Variables can be initialized by using the optional initial clause. An initial clause follows the data type in a declaration and specifies the value of each identifier that precedes it. For example,</p>

```text
var i, j : integer initial 1, 1;
```

<p>specifies that i and j are initialized to 1.</p>

### 2.2. Statements

<p>Execution of the skip statement has no effect on any program variable, but terminates promptly. Its syntax is:</p>

```text
skip
```

<p>Execution of the assignment statement</p>

```text
x₁, x₂, …, xₙ := e₁, e₂, …, eₙ
```

<p>where the <em>targets</em> of the assignment x₁, …, xₙ agree in number and data type with expressions e₁, …, eₙ, is performed as follows. The values of any expressions in the targets are computed. (An expression can appear in a target that denotes an element of a composite variable. For example, the target x[e] denotes an element of array x, and the value of e must be computed to determine which one.) Then, the values of e₁, …, eₙ are computed. Finally, x₁ is set to the value computed for e₁, then x₂ is set to the value computed for e₂, and so on. If any of the xᵢ is undefined (e.g. xᵢ is an array reference x[e] and the value of e is outside the range of permissible subscripts) or any of the eᵢ is undefined (e.g. evaluating a/b with b = 0), then the assignment statement does not terminate.</p>

<p>This form of assignment statement is called the <em>multiple assignment</em> because it allows the value of more than one variable to be changed at a time. It is more elegant than the <em>single-assignment</em> statement found in most programming notations. For example,</p>

```text
x, y := y, x
```

<p>interchanges the values of x and y. When single-assignment statements are used, three assignments and an additional variable are required.</p>

<p>The statement composition operator “;” allows two statements to be combined to form a new one. The new statement is executed by executing the first and, when (and if) it terminates, executing the second. For example, sequential execution of S₁ followed by S₂ is specified by</p>

```text
S₁; S₂.
```

<p>The syntax of the if statement is</p>

```text
if G₁ → S₁ ▯ G₂ → S₂ ▯ … ▯ Gₙ → Sₙ fi
```

<p>where each <em>guard</em> Gᵢ is a boolean-valued expression and each Sᵢ is a statement. Execution of the if proceeds as follows. If no guard is <em>true</em>, then the if does not terminate. Otherwise, one of the <em>guarded statements</em>³ Gᵢ → Sᵢ where Gᵢ is <em>true</em> is selected, and Sᵢ is executed.</p>

<p>³In the literature, these are sometimes called <em>guarded commands</em>.</p>

<p>Unlike the other statements discussed thus far, the if is <em>non-deterministic</em>—its execution may not be completely determined by the state in which it is started. This is because it is unspecified which guarded statement among those with true guards is actually selected for execution, and more than one guard might be true. An advantage of using non-deterministic control structures is that they do not force the programmer to overspecify a computation. For example, in</p>

```text
if x≤y → maxval := y ▯ x≥y → maxval := x fi
```

<p>which sets maxval to the maximum of x and y, either of the guarded statements can be selected when x = y.</p>

<p>The do statement is used to specify iteration. Whereas in an if one guarded statement with a true guard is selected and executed, in a do, this process is repeated until all the guards are false. Execution of</p>

```text
do G₁ → S₁ ▯ G₂ → S₂ ▯ … ▯ Gₙ → Sₙ od
```

<p>proceeds by performing the following, until no longer possible: Select a guarded statement Gᵢ → Sᵢ where Gᵢ is <em>true</em>, and execute Sᵢ. Different guards might be true on different iterations, and therefore a different statement might be selected for execution in each iteration. Note that do is non-deterministic if two or more guarded statements have true guards at the beginning of some iteration.</p>

<p>An example program written in our notation is given in Figure 2.1. The program stores in t the sum of the values in array b[0..n−1], assuming n≥0.</p>

```text
var t, i, b[0..n−1] : integer;
t, i := 0, 0;
do i≠n → t, i := t+b[i], i+1 od
```

<p><strong>Figure 2.1. Summing Elements of an Array</strong></p>

## 3. Proof Outline Logic

<p>Recall from §1.2 that the behavior of a program is described by a set of histories. Each history contains a sequence of states corresponding to a particular execution of the program. Computing the set of histories for a program is often an intractable task. Fortunately, we are usually interested only in establishing that the histories all satisfy some given property, rather than in the details of each history. Such reasoning can be accomplished using a programming logic to derive properties of program histories directly from the program text.</p>

### 3.1. Formulas and Interpretation

<p>Proof Outline Logic is a programming logic for reasoning about safety properties. It is an extension of Predicate Logic, and thus contains all the formulas, axioms, and inference rules of Predicate Logic. In addition, it contains formulas called <em>proof outlines</em> of the form</p>

```text
PO: {P} Ŝ {Q}
```

<p>where PO is an optional label, Ŝ is an <em>annotated program</em>—a program S in which each statement is preceded and followed by zero or more assertions—and P and Q are <em>assertions</em>. Assertions are Predicate Logic formulas and describe the program state at various points during execution. Thus, a formula of Proof Outline Logic describes the initial, final, and possibly some intermediate states of a program.</p>

<p>In proof outline PO above, P is called the <em>precondition</em>, denoted by pre(PO), and Q is called the <em>postcondition</em>, denoted by post(PO). In addition, the assertion immediately preceding a statement S′ in PO is considered the precondition of S′, denoted by pre<sub>PO</sub>(S′), and the assertion immediately following S′ is considered the postcondition of S′ and denoted by post<sub>PO</sub>(S′). When the subscript PO is clear from the context, it is omitted. This terminology is illustrated in the following example proof outlines, not all of which are theorems of Proof Outline Logic:</p>

```text
PO1: {x=0 ∧ y=3} skip {x=21 ∧ y=3}

PO2: {x=X}
     if x≥0 → {x≥0} skip {x=abs(X)}
     ▯  x≤0 → x := −x {x≥0} {x=abs(X)}
     fi
     {x=abs(X)}
```

<p>In them, we have:</p>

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

<p>To give a formal interpretation to proof outlines, we distinguish between two types of free variables.⁴ <em>Logical variables</em> are designated, free variables in assertions and do not appear in program statements. In these notes, logical variables are typeset using uppercase roman letters. All other free variables are called <em>program variables</em>. In PO1 and PO2 above, X is a logical variable; x and y are program variables. Program variables obtain their values from the state. Logical variables do not; instead they are implicitly universally quantified over the entire proof outline. This permits the following</p>

<p>⁴In addition to free variables, assertions can contain bound variables in quantified expressions.</p>

<p>(3.1) <strong>Interpretation for Proof Outlines.</strong> Let v̄ be a list of values, one for each of the logical variables. For a state s, let A(v̄, s) denote the value of assertion A with every logical variable replaced by its value from v̄ and every program variable replaced by its value from state s.</p>

<p>The interpretation of a proof outline</p>

```text
PO: {P} Ŝ {Q}
```

<p>is that for all v̄, if execution of annotated program Ŝ is started in some state s at the statement following any assertion A (including P or Q) in PO and A(v̄, s)=<em>true</em>, then if the state is s′ when the next assertion A′ in PO is encountered, A′(v̄, s′)=<em>true</em>. □</p>

<p>This interpretation of proof outlines is based on <em>partial correctness</em>, which is a safety property requiring that a program never reaches a “wrong” state when started in a “right” state. In this case, a “right” state is one that satisfies an assertion—usually, but not always—the precondition of the proof outline; a “wrong” state is one that does not satisfy an assertion encountered during execution—usually, but not always—the postcondition of the proof outline. Notice that partial correctness does not stipulate that the program terminates or that any given assertion is actually reached.</p>

### 3.2. Axioms and Inference Rules

<p>In addition to the axioms and inference rules of Predicate Logic, Proof Outline Logic has one axiom or inference rule for each type of statement, as well as some statement-independent inference rules. Each rule is defined so that it is sound with respect to interpretation of proof outlines (3.1) and the operational semantics of our programming notation.</p>

<p>The skip Axiom is simple, since skip has no effect on any program or logical variable.</p>

<p>(3.2) <strong>skip Axiom:</strong> {P} skip {P}</p>

<p>The axiom states that anything about the program and logical variables that holds before executing skip also holds after it has terminated.</p>

<p>To understand the Assignment Axiom, consider a multiple-assignment x̄ := ē where x̄ is a list x₁, x₂, …, xₙ of identifiers (i.e. not elements of arrays) and ē is a list e₁, e₂, …, eₙ of expressions. If execution of this multiple assignment does not terminate, then the axiom is valid for any choice of postcondition P. If execution terminates, then its only effect is to change the value denoted by each target xᵢ to that of the value denoted by the corresponding expression eᵢ before execution was begun. Thus, to be able to conclude that P is <em>true</em> when the multiple assignment terminates, execution must begin in a state in which the assertion obtained by replacing each occurrence of xᵢ in P by eᵢ holds. This means that if <math><msubsup><mi>P</mi><mi>ē</mi><mi>x̄</mi></msubsup></math> is <em>true</em> before the multiple assignment is executed and execution terminates, then P will be <em>true</em> of the resulting state. Thus, we have the</p>

<p>(3.3) <strong>Assignment Axiom:</strong> {<math><msubsup><mi>P</mi><mi>ē</mi><mi>x̄</mi></msubsup></math>} x̄ := ē {P}.</p>

<p>A proof outline for the composition of two statements can be derived from proof outlines for each of its components.</p>

<p>(3.4) <em>Statement Composition Rule</em>:</p>

```text
    {P} Ŝ₁ {Q},   {Q} Ŝ₂ {R}
    ─────────────────────────
         {P} Ŝ₁; {Q} Ŝ₂ {R}
```

<p>When executing S₁; S₂, anything that is true when S₁ terminates will hold when S₂ starts. From the first hypothesis of the Statement Composition Rule, we conclude that if execution is started at the beginning of S₁ in a state satisfying P then every assertion in Ŝ₁ encountered during execution will be <em>true</em>. Thus, if S₁ terminates, Q will be <em>true</em>. From the second hypothesis, we conclude that if execution of S₂ is begun in a state satisfying Q, then every assertion in Ŝ₂ encountered during execution will be <em>true</em>, and if S₂ terminates, R will hold. Therefore, if S₁; S₂ is started in a state satisfying P, then every assertion in Ŝ₁; {Q} Ŝ₂ encountered will be <em>true</em>, and the Statement Composition Rule is sound.</p>

<p>Execution of if ensures that a statement Sᵢ is executed only when its guard Gᵢ is <em>true</em>. Thus, if the if is executed in a state satisfying P, then P ∧ Gᵢ will hold just before Sᵢ is executed. Knowing that under these circumstances every assertion in Ŝᵢ encountered will be <em>true</em>—due to the iᵗʰ hypothesis of the rule—is sufficient to establish that Q will hold should the if terminate. Thus, we have</p>

<p>(3.5) <strong>if</strong> <em>Rule</em>:</p>

```text
            {P∧G₁} Ŝ₁ {Q},  …,  {P∧Gₙ} Ŝₙ {Q}
───────────────────────────────────────────────────────────
{P} if G₁ → {P∧G₁} Ŝ₁ {Q} ▯ ··· ▯ Gₙ → {P∧Gₙ} Ŝₙ {Q} fi {Q}
```

<p>The inference rule for do is based on a <em>loop invariant</em>—an assertion that holds both before and after every iteration of a loop.</p>

<p>(3.6) <strong>do</strong> <em>Rule</em>:</p>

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

<p>The hypotheses of the rule require that if execution of Sᵢ is begun in a state in which I and Gᵢ are <em>true</em>, every assertion in Ŝᵢ encountered will hold, and if execution terminates, I will again be <em>true</em>. Hence, if a do statement is executed starting in a state satisfying I, then every assertion encountered in Ŝᵢ will hold, and I will be <em>true</em> at the beginning and end of each iteration. Thus, I will hold if the do terminates. The do terminates when no guard is true, so ¬G₁ ∧ … ∧ ¬Gₙ will also hold at that time. Therefore, the inference rule is sound with respect to the interpretation of proof outlines (3.1) and the execution of do.</p>

<p>The Rule of Consequence allows the precondition of a proof outline to be strengthened and the postcondition to be weakened, based on deductions possible in Predicate Logic.</p>

<p>(3.7) <em>Rule of Consequence</em>:</p>

```text
P′ ⇒ P,   {P} Ŝ {Q},   Q ⇒ Q′
─────────────────────────────
      {P′}{P} Ŝ {Q}{Q′}
```

<p>Hypothesis {P} Ŝ {Q} requires that every assertion in Ŝ encountered during execution holds and that Q is true if S terminates. If P holds whenever P′ does, which is the case if P′ ⇒ P, then every assertion encountered during execution will hold if S is begun in a state satisfying P′. Thus, Q will be true should S terminate, so {P′}{P} Ŝ {Q} is valid. Similarly, from Q ⇒ Q′, whenever Q is true, so is Q′. Therefore, if S terminates and Q is true, Q′ will also hold, and the conclusion of the rule follows.</p>

<p>The Rule of Consequence is the only way to introduce adjacent assertions in a theorem of Proof Outline Logic, and therefore a pair of adjacent assertions {A} {A′} in a proof outline always means A ⇒ A′. Since hypotheses of the Rule of Consequence involve theorems of Predicate Logic, which is incomplete, Proof Outline Logic is incomplete. Proof Outline Logic, however, is <em>relatively complete</em> with respect to Predicate Logic. Failure to prove a valid formula in Proof Outline Logic must be attributed to the inabilities of the prover or to valid but unprovable formulas in Predicate Logic, rather than to a weakness in the axioms or inference rules of Proof Outline Logic.</p>

<p>The Logical Variable Rule allows a logical variable to be renamed or replaced by a specific value.⁵</p>

<p>(3.8) <em>Logical Variable Rule</em>:</p>

<p><span style="display:inline-block;max-width:100%"><span style="display:block;border-bottom:1px solid currentColor;text-align:left">{P} Ŝ {Q},<br>X a logical variable,<br>Y a constant or a logical variable</span><span style="display:block;text-align:center">{<math><msubsup><mi>P</mi><mi>Y</mi><mi>X</mi></msubsup></math>} <math><msubsup><mi>Ŝ</mi><mi>Y</mi><mi>X</mi></msubsup></math> {<math><msubsup><mi>Q</mi><mi>Y</mi><mi>X</mi></msubsup></math>}</span></span></p>

<p>The soundness of this rule is based on the interpretation of proof outlines, where a logical variable X becomes a bound variable whose scope is the entire proof outline.</p>

<p>⁵Even though logical variables cannot appear in program statements, they can appear in the assertions in an annotated program. This explains the reason for substituting Y for X in Ŝ of the conclusion of the Logical Variable Rule.</p>

<p>The Deletion Rule allows assertions in the annotated program of a proof outline to be deleted.</p>

<p>(3.9) <em>Deletion Rule</em>: Let Ŝ′ be the result of deleting one or more assertions from annotated program Ŝ.</p>

```text
{P} Ŝ  {Q}
──────────
{P} Ŝ′ {Q}
```

<p>To see that the rule is sound, notice that every assertion in Ŝ′ also appears in Ŝ and if an assertion encountered in Ŝ is true, then that assertion, if present in Ŝ′, must also be true when encountered.</p>

<p>We will frequently be concerned with a special class of proof outlines, called <em>triples</em>, that contain only two assertions: a single precondition and a single postcondition. The Deletion Rule provides a way to infer a triple {P} S {Q} from a proof outline {P} Ŝ {Q}.</p>

<p>The Conjunction and Disjunction Rules (3.10) and (3.11) allow proof outlines for the same program with assertions in corresponding positions to be combined into a single proof outline. Given two proof outlines for a program S, PO1(S) and PO2(S), in which a precondition (postcondition) for each statement S′ appears in PO1(S) if and only if a precondition (postcondition) for S′ appears in PO2(S), define PO1(S) <span style="display:inline-flex;vertical-align:middle;justify-content:center;align-items:center;border:1px solid currentColor;border-radius:50%;width:0.84em;height:0.84em">∧</span> PO2(S) to be the proof outline obtained by taking the point-wise conjunction of corresponding assertions in PO1(S) and PO2(S).⁶ For example, given</p>

```text
PO1: {x=5} x := x+1;  {x=6} y := y+1 {x=6}
PO2: {y=2} x := x+1;  {y=2} y := y+1 {y=3}
```

<p>then PO1 <span style="display:inline-flex;vertical-align:middle;justify-content:center;align-items:center;border:1px solid currentColor;border-radius:50%;width:0.84em;height:0.84em">∧</span> PO2 is:</p>

```text
{x=5 ∧ y=2} x := x+1; {x=6 ∧ y=2} y := y+1 {x=6 ∧ y=3}
```

<p>The following Conjunction Rule states that PO1(S) <span style="display:inline-flex;vertical-align:middle;justify-content:center;align-items:center;border:1px solid currentColor;border-radius:50%;width:0.84em;height:0.84em">∧</span> PO2(S) can be inferred from PO1(S) and PO2(S).</p>

<p>(3.10) <em>Conjunction Rule</em>:</p>

<p><span style="display:inline-grid;max-width:100%;text-align:center"><span style="border-bottom:1px solid currentColor;padding-block:0.25em">PO1(S),　PO2(S)</span><span style="padding-block:0.25em">PO1(S) <span style="display:inline-flex;vertical-align:middle;justify-content:center;align-items:center;border:1px solid currentColor;border-radius:50%;width:0.84em;height:0.84em">∧</span> PO2(S)</span></span></p>

<p>If execution is started at a statement S′ in S with pre<sub>PO1 <span style="display:inline-flex;vertical-align:middle;justify-content:center;align-items:center;border:1px solid currentColor;border-radius:50%;width:0.84em;height:0.84em">∧</span> PO2</sub>(S′)=<em>true</em> then by construction both pre<sub>PO1</sub>(S′) and pre<sub>PO2</sub>(S′) will hold. By the hypotheses, every subsequent assertion in both PO1 and PO2 will hold when encountered. Thus, by construction, every subsequent assertion in PO1 <span style="display:inline-flex;vertical-align:middle;justify-content:center;align-items:center;border:1px solid currentColor;border-radius:50%;width:0.84em;height:0.84em">∧</span> PO2 will hold when encountered, and the rule is sound.</p>

<p>Define PO1(S) <span style="display:inline-flex;vertical-align:middle;justify-content:center;align-items:center;border:1px solid currentColor;border-radius:50%;width:0.84em;height:0.84em">∨</span> PO2(S) to be the proof outline that results from the point-wise disjunction of corresponding assertions in PO1(S) and PO2(S). The Disjunction Rule allows PO1(S) <span style="display:inline-flex;vertical-align:middle;justify-content:center;align-items:center;border:1px solid currentColor;border-radius:50%;width:0.84em;height:0.84em">∨</span> PO2(S) to be inferred from PO1(S) and PO2(S).</p>

<p>(3.11) <em>Disjunction Rule</em>:</p>

<p><span style="display:inline-grid;max-width:100%;text-align:center"><span style="border-bottom:1px solid currentColor;padding-block:0.25em">PO1(S),　PO2(S)</span><span style="padding-block:0.25em">PO1(S) <span style="display:inline-flex;vertical-align:middle;justify-content:center;align-items:center;border:1px solid currentColor;border-radius:50%;width:0.84em;height:0.84em">∨</span> PO2(S)</span></span></p>

<p>To see that this rule is sound, suppose execution is started at a statement S′ in S with the state satisfying pre<sub>PO1 <span style="display:inline-flex;vertical-align:middle;justify-content:center;align-items:center;border:1px solid currentColor;border-radius:50%;width:0.84em;height:0.84em">∨</span> PO2</sub>(S′). By construction, this means that either pre<sub>PO1</sub>(S′) or pre<sub>PO2</sub>(S′) must hold. If pre<sub>PO1</sub>(S′) holds, then by the first hypothesis we conclude that the disjunct from PO1 will hold in next assertion in PO1 <span style="display:inline-flex;vertical-align:middle;justify-content:center;align-items:center;border:1px solid currentColor;border-radius:50%;width:0.84em;height:0.84em">∨</span> PO2 that is encountered. The second case follows in the same way from the other hypothesis. Thus, the inference rule is sound.</p>

<p>⁶Thus, for each statement S′ in S: pre<sub>PO1(S) <span style="display:inline-flex;vertical-align:middle;justify-content:center;align-items:center;border:1px solid currentColor;border-radius:50%;width:0.84em;height:0.84em">∧</span> PO2(S)</sub>(S′) = pre<sub>PO1</sub>(S′) ∧ pre<sub>PO2</sub>(S′) and post<sub>PO1(S) <span style="display:inline-flex;vertical-align:middle;justify-content:center;align-items:center;border:1px solid currentColor;border-radius:50%;width:0.84em;height:0.84em">∧</span> PO2(S)</sub>(S′) = post<sub>PO1</sub>(S′) ∧ post<sub>PO2</sub>(S′).</p>

<p>Tables 3.1 and 3.2 summarize the axioms and inference rules of Proof Outline Logic.</p>

### 3.3. Proofs in Proof Outline Logic

<p>Since a proof in Proof Outline Logic is merely a sequence of proof outlines and Predicate Logic formulas, where each is an axiom or can be derived from previous lines by using inference rules, the logic provides a mechanical way to check partial correctness properties of programs. In the following, we illustrate the use of Proof Outline Logic by proving partial correctness of the program of Figure 2.1. We prove that if the program is started in a state where 0≤n holds and execution terminates, then t will contain the sum of the values in b[0] through b[n−1].⁷</p>

<table><tbody><tr><th scope="row"><strong>skip</strong> <em>Axiom</em>:</th><td>{P} <strong>skip</strong> {P}</td></tr><tr><th scope="row"><em>Assignment Axiom</em>:</th><td>{<math><msubsup><mi>P</mi><mi>ē</mi><mi>x̄</mi></msubsup></math>} x̄ := ē {P}</td></tr><tr><th scope="row"><em>Statement Composition Rule</em>:</th><td><span style="display:inline-grid;max-width:100%;text-align:center"><span style="border-bottom:1px solid currentColor;padding-block:0.25em">{P} Ŝ₁ {Q},　{Q} Ŝ₂ {R}</span><span style="padding-block:0.25em">{P} Ŝ₁; {Q} Ŝ₂ {R}</span></span></td></tr><tr><th scope="row"><strong>if</strong> <em>Rule</em>:</th><td><span style="display:inline-grid;max-width:100%;text-align:center"><span style="border-bottom:1px solid currentColor;padding-block:0.25em">{P ∧ G₁} Ŝ₁ {Q},　⋯　{P ∧ Gₙ} Ŝₙ {Q}</span><span style="padding-block:0.25em">{P}<br><strong>if</strong> G₁ → {P ∧ G₁} Ŝ₁ {Q}<br>▯　⋯<br>▯ Gₙ → {P ∧ Gₙ} Ŝₙ {Q}<br><strong>fi</strong><br>{Q}</span></span></td></tr><tr><th scope="row"><strong>do</strong> <em>Rule</em>:</th><td><span style="display:inline-grid;max-width:100%;text-align:center"><span style="border-bottom:1px solid currentColor;padding-block:0.25em">{I ∧ G₁} Ŝ₁ {I},　⋯　{I ∧ Gₙ} Ŝₙ {I}</span><span style="padding-block:0.25em">{I}<br><strong>do</strong> G₁ → {I ∧ G₁} Ŝ₁ {I}<br>▯　⋯<br>▯ Gₙ → {I ∧ Gₙ} Ŝₙ {I}<br><strong>od</strong><br>{I ∧ ¬G₁ ∧ … ∧ ¬Gₙ}</span></span></td></tr></tbody></table>

<p><strong>Table 3.1. Proof Outline Logic: Axioms and Inference Rules for Statements</strong></p>

<table><tbody><tr><th scope="row"><em>Rule of Consequence</em>:</th><td><span style="display:inline-grid;max-width:100%;text-align:center"><span style="border-bottom:1px solid currentColor;padding-block:0.25em">P′ ⇒ P,　{P} Ŝ {Q},　Q ⇒ Q′</span><span style="padding-block:0.25em">{P′}{P} Ŝ {Q}{Q′}</span></span></td></tr><tr><th scope="row"><em>Logical Variable Rule</em>:</th><td><span style="display:inline-grid;max-width:100%;text-align:center"><span style="border-bottom:1px solid currentColor;padding-block:0.25em">{P} Ŝ {Q},<br>X a logical variable,<br>Y a constant or a logical variable</span><span style="padding-block:0.25em">{<math><msubsup><mi>P</mi><mi>Y</mi><mi>X</mi></msubsup></math>} <math><msubsup><mi>Ŝ</mi><mi>Y</mi><mi>X</mi></msubsup></math> {<math><msubsup><mi>Q</mi><mi>Y</mi><mi>X</mi></msubsup></math>}</span></span></td></tr><tr><th scope="row"><em>Deletion Rule</em>:</th><td>Let Ŝ′ be the result of deleting one or more assertions from annotated program Ŝ. Then,<br><span style="display:inline-grid;max-width:100%;text-align:center"><span style="border-bottom:1px solid currentColor;padding-block:0.25em">{P} Ŝ {Q}</span><span style="padding-block:0.25em">{P} Ŝ′ {Q}</span></span></td></tr><tr><th scope="row"><em>Conjunction Rule</em>:</th><td><span style="display:inline-grid;max-width:100%;text-align:center"><span style="border-bottom:1px solid currentColor;padding-block:0.25em">PO1(S),　PO2(S)</span><span style="padding-block:0.25em">PO1(S) <span style="display:inline-flex;vertical-align:middle;justify-content:center;align-items:center;border:1px solid currentColor;border-radius:50%;width:0.84em;height:0.84em">∧</span> PO2(S)</span></span></td></tr><tr><th scope="row"><em>Disjunction Rule</em>:</th><td><span style="display:inline-grid;max-width:100%;text-align:center"><span style="border-bottom:1px solid currentColor;padding-block:0.25em">PO1(S),　PO2(S)</span><span style="padding-block:0.25em">PO1(S) <span style="display:inline-flex;vertical-align:middle;justify-content:center;align-items:center;border:1px solid currentColor;border-radius:50%;width:0.84em;height:0.84em">∨</span> PO2(S)</span></span></td></tr></tbody></table>

<p><strong>Table 3.2. Proof Outline Logic: General Axioms and Inference Rules</strong></p>

<p>By the Assignment Axiom (3.3):</p>

```text
1. {0≤i+1≤n ∧ t+b[i]=(Σj: 0≤j≤i: b[j])}
   t, i := t+b[i], i+1
   {0≤i≤n ∧ t=(Σj: 0≤j≤i−1: b[j])}
```

<p>By Predicate Logic:</p>

```text
2. (0≤i≤n ∧ t=(Σj: 0≤j≤i−1: b[j]) ∧ i≠n)
       ⇒ 0≤i+1≤n ∧ t+b[i]=(Σj: 0≤j≤i: b[j])
```

<p>⁷Throughout, we use the notation (Σj: 1≤j≤n: b[j]) in place of <math><munder><mo>∑</mo><mrow><mi>j</mi><mo>=</mo><mn>1</mn><mo>,</mo><mi>n</mi></mrow></munder></math> b[j].</p>

<p>By the Rule of Consequence (3.7) with lines 1 and 2:</p>

```text
3. {0≤i≤n ∧ t=(Σj: 0≤j≤i−1: b[j]) ∧ i≠n}
   {0≤i+1≤n ∧ t+b[i]=(Σj: 0≤j≤i: b[j])}
   t, i := t+b[i], i+1
   {0≤i≤n ∧ t=(Σj: 0≤j≤i−1: b[j])}
```

<p>By the Deletion Rule (3.9) with line 3:</p>

```text
4. {0≤i≤n ∧ t=(Σj: 0≤j≤i−1: b[j]) ∧ i≠n}
   t, i := t+b[i], i+1
   {0≤i≤n ∧ t=(Σj: 0≤j≤i−1: b[j])}
```

<p>By the <strong>do</strong> Rule (3.6) with line 4:</p>

```text
5. {0≤i≤n ∧ t=(Σj: 0≤j≤i−1: b[j])}
   do i≠n → {0≤i≤n ∧ t=(Σj: 0≤j≤i−1: b[j]) ∧ i≠n}
            t, i := t+b[i], i+1
            {0≤i≤n ∧ t=(Σj: 0≤j≤i−1: b[j])}
   od
   {0≤i≤n ∧ t=(Σj: 0≤j≤i−1: b[j]) ∧ i=n}
```

<p>By the Assignment Axiom (3.3):</p>

```text
6. {0≤0≤n ∧ 0=(Σj: 0≤j≤−1: b[j])}
   t, i := 0, 0
   {0≤i≤n ∧ t=(Σj: 0≤j≤i−1: b[j])}
```

<p>By Predicate Logic:</p>

```text
7. 0≤n ⇒ (0≤0≤n ∧ 0=(Σj: 0≤j≤−1: b[j]))
```

<p>By the Rule of Consequence (3.7) with lines 6 and 7:</p>

```text
8. {0≤n}
   {0≤0≤n ∧ 0=(Σj: 0≤j≤−1: b[j])}
   t, i := 0, 0
   {0≤i≤n ∧ t=(Σj: 0≤j≤i−1: b[j])}
```

<p>By the Deletion Rule (3.9) with line 8:</p>

```text
9. {0≤n}
   t, i := 0, 0
   {0≤i≤n ∧ t=(Σj: 0≤j≤i−1: b[j])}
```

<p>By the Statement Composition Rule (3.4) with lines 5 and 9:</p>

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

<p>By Predicate Logic:</p>

```text
11. (0≤i≤n ∧ t=(Σj: 0≤j≤i−1: b[j]) ∧ i=n)
        ⇒ t=(Σj: 0≤j≤n−1: b[j])
```

<p>By the Rule of Consequence (3.7) with lines 10 and 11:</p>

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

### 3.4. A Simple Validity Test

<p>Proving theorems of Proof Outline Logic can be a tedious task, as illustrated above. Fortunately, it is not necessary to show that a proof outline is a theorem in order to establish that it is valid. The following test can be used instead. The test is based on the interpretation of proof outlines and involves showing that for any statement S′, if pre<sub>PO</sub>(S′) is present and execution of S′ is begun in a state where pre<sub>PO</sub>(S′) holds, then when the next assertion is encountered, it too will hold. Validity then follows by induction on the number of assertions that are encountered during execution.</p>

<p>(3.12) <strong>Simple Proof Outline Validity Test.</strong></p>

<p>(1) For each assertion Q in the proof outline, identify the preceding assertion on every execution path to Q. Let this set of assertions be pred(Q).</p>

<p>(2) For each assertion P in pred(Q), identify the code that is executed between the time control is at P and control is next at Q. Let this be exec(P,Q).</p>

<p>(a) If exec(P, Q) does not change any variable or involve evaluating any guard then check that P ⇒ Q is valid.</p>

<p>(b) If exec(P, Q) involves executing some statement S then check that {P} S {Q} is a theorem of Proof Outline Logic. For example, if exec(P, Q) is an assignment x̄ := ē then check that P ⇒ <math><msubsup><mi>Q</mi><mi>ē</mi><mi>x̄</mi></msubsup></math> is valid.</p>

<p>(c) If exec(P, Q) is evaluation of guard G that is <em>true</em> then check that P ∧ G ⇒ Q is valid.</p>

<p>(d) If exec(P, Q) is evaluation of guards G₁, G₂, …, Gₙ that are all <em>false</em> then check that<br>(P ∧ ¬G₁ ∧ ¬G₂ ∧ … ∧ ¬Gₙ) ⇒ Q<br>is valid. □</p>

<p>Checking the validity of a proof outline is quite simple and can be done by inspection provided the program is annotated with a loop invariant for each loop. We now illustrate validity test (3.12) on the proof outline of Figure 3.1, which is based on line 12 of the proof above. All the (gory) details are worked out only so you can be sure you understand how to perform the test.</p>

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

<p><strong>Figure 3.1. Example Proof Outline</strong></p>

<p><em>P1:</em> Assertion P1 has no predecessors. Therefore, no code is executed to reach it and no obligations need be satisfied.</p>

<p><em>P2:</em> Assertion P2 has one predecessor, P1. To go from P1 to P2, t, i := 0, 0 is executed. According to 2(b) of (3.12), P1 ⇒ <math><msubsup><mi>P2</mi><mi>0,0</mi><mi>t,i</mi></msubsup></math> must be valid. It is, because<br>(0≤n) ⇒ 0≤0≤n ∧ 0=(Σj: 0≤j≤−1: b[j])<br>is valid.</p>

<p><em>P3:</em> Assertion P3 has two predecessors, P2 and P4.</p>

<p>To go from P2 to P3, the guard in the <strong>do</strong> must be <em>true</em>. According to 2(c), (P2 ∧ i≠n) ⇒ P3 must be valid. It is.</p>

<p>To go from P4 to P3, i≠n must hold. Again by 2(c), (P4 ∧ i≠n) ⇒ P3 must be valid. It is.</p>

<p><em>P4:</em> Assertion P4 has one predecessor, P3. To go from P3 to P4, t, i := t+b[i], i+1 is executed. According to 2(b), P3 ⇒ <math><msubsup><mi>P4</mi><mi>t+b[i],i+1</mi><mi>t,i</mi></msubsup></math> must be valid. It is, because<br>(0≤i≤n ∧ t=(Σj: 0≤j≤i−1: b[j]) ∧ i≠n)<br>⇒ 0≤i+1≤n ∧ t+b[i]=(Σj: 0≤j≤i: b[j])<br>is valid.</p>

<p><em>P5:</em> Assertion P5 has two predecessors, P2 and P4. To go from P2 or P4 to P5, guard i≠n must be <em>false</em>. According to 2(d), (P2 ∧ i=n) ⇒ P5 and (P4 ∧ i=n) ⇒ P5 must be valid. Both are.</p>

<p><em>P6:</em> Assertion P6 has one predecessor, P5, and no code between them. According to 2(a), P5 ⇒ P6 must be valid. This follows by substituting n for i in P5.</p>

## 4. Specifying Concurrency

<p>Execution of the <strong>cobegin</strong> statement</p>

```text
(4.1)   cobegin S₁ // S₂ // ⋯ // Sₙ coend
```

<p>where S₁, …, Sₙ are sequential programs is equivalent to some interleaving of the atomic actions in processes S₁ through Sₙ and terminates after each process has terminated. Thus, to understand the behavior of (4.1), we must identify the atomic actions of its processes.</p>

<p>One way to identify the atomic actions in a program is by specifying the <em>control points</em> of that program—points in the program text that delimit its atomic actions. Unless otherwise stated, we assume</p>

<p>(4.2) <strong>Control Point Assumption.</strong> There is a control point before and after every statement□</p>

<p>For example, we assume that execution of an assignment statement is a single atomic action, independent of the number of target variables. In §6, we relax this assumption and introduce a notation to permit assignments to appear inside larger atomic actions.</p>

## 5. Interference

<p>Experience has shown that decomposition often provides an effective way to reason about a complex object. The object is first partitioned into its components, then the properties of each component are derived in isolation, and finally these properties are combined to obtain the properties of the whole. In this section, we show how to derive certain properties of a concurrent program from partial correctness properties of the sequential programs it comprises. In particular, we give an inference rule for Proof Outline Logic that permits derivation of a valid proof outline for a concurrent program from proof outlines for its processes.</p>

<p>Define a <em>complete proof outline</em> to be a proof outline that has an assertion at every control point. Given complete proof outlines PO₁, PO₂, …, POₙ for sequential programs S₁ through Sₙ, we desire conditions to ensure that</p>

```text
        {P}
(5.1)   cobegin  PO₁ // PO₂ // ⋯ // POₙ  coend
        {Q}
```

<p>is a valid and complete proof outline. Establishing that (5.1) is a complete proof outline is straightforward because PO₁, …, POₙ are complete proof outlines. Establishing that (5.1) is valid is more complex.</p>

<p>During execution, a control point in a process is considered <em>eligible</em> if it defines the next atomic action to be executed by that process. According to interpretation for proof outlines (3.1), establishing the validity of (5.1) is equivalent to showing</p>

<p>(5.2) Whenever a control point is eligible, the state satisfies the assertion associated with that control point.</p>

<p>Thus, to ensure validity of (5.1), it suffices to develop conditions on P, Q, and the assertions in PO₁, …, POₙ that ensure (5.2) holds initially and that prevent any process from invalidating it.</p>

<p>The first condition ensures that (5.2) is maintained when each process is started. If execution of (5.1) is started at the beginning, then due to the operational semantics of <strong>cobegin</strong> the control point at the start of each process Sᵢ is eligible. Since POᵢ is a complete proof outline, there is an assertion pre(POᵢ) associated with the control point at the start of Sᵢ. Thus, if P holds when (5.1) is started—and therefore (5.2) holds—then pre(POᵢ) must also hold in order for (5.2) to be maintained. Therefore, we must have</p>

```text
(5.3)   P ⇒ (pre(PO₁) ∧ pre(PO₂) ∧ ⋯ ∧ pre(POₙ)).
```

<p>The next condition ensures that (5.2) is maintained when each process terminates. The control point following the <strong>cobegin</strong> in (5.1) is eligible only after the last atomic action in every process has executed. POᵢ is a complete proof outline, so there is an assertion post(POᵢ) associated with the control point following the last atomic action in Sᵢ. According to (5.2), post(POᵢ) will hold after the last atomic action in process Sᵢ has executed. Thus, for (5.2) to remain valid, we must have</p>

```text
(5.4)   (post(PO₁) ∧ post(PO₂) ∧ ⋯ ∧ post(POₙ)) ⇒ Q,
```

<p>so that Q will hold when the control point at the end of the <strong>cobegin</strong> becomes eligible.</p>

<p>Finally, we give conditions to ensure that (5.2) holds while S₁, …, Sₙ execute. Suppose (5.2) holds and there is an eligible control point within one or more processes. We must ensure that if one atomic action of Sᵢ is executed, the assertion associated with the next eligible control point will then hold. By requiring that POᵢ be a complete proof outline, the existence of an assertion at the next control point is assured; by requiring that POᵢ is a valid proof outline, the invariance of (5.2) follows due to interpretation of proof outlines (3.1). Thus, one condition for preserving (5.2) is</p>

<p>(5.5) For all i, 1≤i≤n: POᵢ is complete and ⊢ POᵢ</p>

<p>where ⊢ POᵢ means that POᵢ is a theorem of Proof Outline Logic.</p>

<p>We must also ensure that executing the next atomic action in Sᵢ does not invalidate an assertion associated with an eligible control point in another process. This is called <em>interference freedom</em> and is established by proving that if an assertion A in one process holds, then execution of any other process leaves A <em>true</em>. Establishing interference freedom is simplified if we assume</p>

<p>(5.6) <strong>Assertion Restriction.</strong></p>

<p>(a) Assertions depend only on the values of program and logical variables.</p>

<p>(b) Executing an assignment statement is the only way a process can change the value of a program variable. □</p>

<p>Part (a) implies that when checking interference freedom we need only consider execution of statements that change the values of program variables—for example, it is unnecessary to consider statements, like <strong>skip</strong>, that change only the program counter. Part (b) implies that only assignment statements can invalidate an assertion in another process.</p>

<p>To show that an assignment statement α cannot invalidate A, it suffices to prove that</p>

<p>NI(α, A):　{pre<sub>POᵢ</sub>(α) ∧ A} α {A}</p>

<p>is a theorem of Proof Outline Logic. Thus, we have</p>

<p>(5.7) <strong>Interference freedom.</strong> Proof outlines PO₁, PO₂, …, POₙ are interference free if<br>For all i, 1≤i≤n:<br>　For all j, i≠j ∧ 1≤j≤n:<br>　　For every assignment statement α in POᵢ:<br>　　　For every assertion A in POⱼ: ⊢ NI(α, A). □</p>

<p>We have derived four conditions, (5.3)–(5.5) and (5.7), that together allow proof outlines for sequential programs to be combined to form a valid proof outline for a <strong>cobegin</strong>. Treating these conditions as hypotheses, we get our first inference rule in Proof Outline Logic for <strong>cobegin</strong>.</p>

<p>(5.8) <strong>cobegin</strong> <em>Rule</em>:</p>

<p><span style="display:inline-grid;max-width:100%;text-align:center"><span style="border-bottom:1px solid currentColor;padding-block:0.25em"><span style="display:block;text-align:start">(a) For all i,　1≤i≤n: POᵢ is complete and ⊢ POᵢ,<br>(b) P ⇒ (pre(PO₁) ∧ pre(PO₂) ∧ ⋯ ∧ pre(POₙ)),<br>(c) (post(PO₁) ∧ post(PO₂) ∧ ⋯ ∧ post(POₙ)) ⇒ Q,<br>(d) For every assignment statement α in POᵢ<br>　　For every assertion A in POⱼ, j≠i: ⊢ NI(α, A)</span></span><span style="padding-block:0.25em">{P} <strong>cobegin</strong> PO₁ // PO₂ // ⋯ // POₙ <strong>coend</strong> {Q}</span></span></p>

### An Example

<p>To illustrate the use of <strong>cobegin</strong> Rule (5.8), consider a concurrent program to increment x by 3:⁸</p>

```text
(5.9)   cobegin x := x+1 // x := x+2 coend
```

<p>Obviously, if initially x=0, then when the <strong>cobegin</strong> terminates, x=3.</p>

<p>To prove this, we first construct a proof outline for each of the processes in isolation.</p>

```text
{x=0} x := x+1 {x=1}
{x=0} x := x+2 {x=2}
```

<p>Each of these is a complete proof outline and a theorem, since each is an instance of Assignment Axiom (3.3). Hypothesis (a) of <strong>cobegin</strong> Rule (5.8) is now satisfied.</p>

<p>⁸Recall, according to (4.2) assignment statements are executed atomically.</p>

<p>Combining these, we obtain a (not necessarily interference-free) complete proof outline for (5.9).</p>

```text
{P: x=0}
cobegin
    {P1: x=0}  α₁: x := x+1  {Q1: x=1}
  //
    {P2: x=0}  α₂: x := x+2  {Q2: x=2}
coend
{Q: x=3}
```

<p>We must now check hypotheses (b), (c), and (d) of <strong>cobegin</strong> Rule (5.8). Hypothesis (b) is satisfied, since P ⇒ (P1 ∧ P2). Hypothesis (d) requires that NI(α₁, P2), NI(α₂, P1), NI(α₁, Q2), and NI(α₂, Q1) are theorems.</p>

<p>Expanding NI(α₁, P2) we get</p>

```text
  {pre(α₁) ∧ P2} α₁ {P2}
= {x=0} x := x+1 {x=0},
```

<p>which is not a theorem—executing α₁ interferes with P2. Somehow, this interference must be eliminated.</p>

<p>There are two general approaches to eliminating interference in a proof outline.</p>

<p>(5.10) <strong>Eliminating Interference by Strengthening Assertions.</strong> To eliminate interference of assignment statement α with assertion A, strengthen pre(α) making NI(α, A) a theorem because pre(NI(α, A)) = <em>false</em>. □</p>

<p>(5.11) <strong>Eliminating Interference by Weakening Assertions.</strong> To eliminate interference of assignment statement α with assertion A, weaken A making NI(α, A) a theorem. □</p>

<p>We reject (5.10) for NI(α₁, P2) because there is no way to strengthen pre(α₁) and still have it be implied by P, as required by hypothesis (b) of (5.8). So, we use (5.11), and weaken P2 by adding x=1 as a disjunct, then weaken Q2 in accordance with hypothesis (a), and obtain the following proof outline.</p>

```text
{P: x=0}
cobegin
    {P1: x=0}        α₁: x := x+1  {Q1: x=1}
  //
    {P2: x=0 ∨ x=1}  α₂: x := x+2  {Q2: x=2 ∨ x=3}
coend
{Q: x=3}
```

<p>Expanding NI(α₁, P2), we now get</p>

```text
  {x=0 ∧ (x=0 ∨ x=1)} x := x+1 {x=0 ∨ x=1}
= {x=0} x := x+1 {x=0 ∨ x=1}
```

<p>which is a theorem. Moreover, despite weakening P2, we still have P ⇒ (P1 ∧ P2), as required by hypothesis (b) of <strong>cobegin</strong> Rule (5.8). And, by construction, hypothesis (a) also remains satisfied.</p>

<p>The next part of the interference-freedom proof is to check whether NI(α₂, P1) is a theorem. NI(α₂, P1) is</p>

```text
  {pre(α₂) ∧ P1} α₂ {P2}
= {(x=0 ∨ x=1) ∧ x=0} x := x+2 {x=0}
= {x=0} x := x+2 {x=0}
```

<p>which is not a theorem. As above, we employ (5.11) and weaken P1 and then recompute Q1 so that hypothesis (a) is again satisfied.</p>

```text
        {P: x=0}
        cobegin
            {P1: x=0 ∨ x=2}  α₁: x := x+1  {Q1: x=1 ∨ x=3}
(5.12)    //
            {P2: x=0 ∨ x=1}  α₂: x := x+2  {Q2: x=2 ∨ x=3}
        coend
        {Q: x=3}
```

<p>Now, NI(α₂, P1) is</p>

```text
  {(x=0 ∨ x=1) ∧ (x=0 ∨ x=2)} x := x+2 {x=0 ∨ x=2}
= {x=0} x := x+2 {x=0 ∨ x=2}
```

<p>which is a theorem. Furthermore, weakening P1 leaves hypothesis (b) satisfied and leaves NI(α₁, P2) a theorem.</p>

<p>Expanding the last two interference-freedom formulas, we get:</p>

```text
NI(α₁, Q2):  {x=2} x := x+1 {x=2 ∨ x=3}
NI(α₂, Q1):  {x=1} x := x+2 {x=1 ∨ x=3}
```

<p>Both are theorems.</p>

<p>Finally, we check hypothesis (c) of the <strong>cobegin</strong> Rule (5.8).</p>

```text
  (Q1 ∧ Q2) ⇒ Q
= ((x=1 ∨ x=3) ∧ (x=2 ∨ x=3)) ⇒ x=3
```

<p>It is valid, so we have proved that (5.12) is a theorem of Proof Outline Logic and can conclude that (5.9) does increment x by 3.</p>

<p>While it might seem like an extraordinary amount of formal manipulation was required to deduce a simple fact about a trivial program, we shall see that the method is quite powerful and will enable us to deduce properties of concurrent programs too complex to understand simply by enumerating execution interleavings. And, the pattern followed in this simple example is typical. First, to satisfy hypothesis (a) of <strong>cobegin</strong> Rule (5.8), a proof outline for each process in isolation is constructed. Then, to satisfy hypothesis (b), we check that the precondition of each of these proof outlines is implied by the precondition of the <strong>cobegin</strong>. Next, to satisfy hypothesis (d), interference-freedom formulas are enumerated and checked. If interference is detected then proof outlines for processes are changed. When such a change is made, we check that the new proof outline for the process (in isolation) is a theorem, check that its precondition is still implied by the precondition of the <strong>cobegin</strong>, and recheck the other interference-freedom formulas. Finally, to satisfy hypothesis (b), the postcondition for the <strong>cobegin</strong> is formed from the conjunction of the postconditions of each proof outline.</p>

## 6. Synchronization

<p>Interference cannot always be eliminated simply by strengthening or weakening assertions in a proof outline, as described in (5.10) and (5.11). Some interference is an inevitable consequence of certain execution interleavings and can be prevented only by restricting the interleaving of processes. Synchronization mechanisms permit such control.</p>

### 6.1. Specifying Synchronization

<p>Synchronization mechanisms for both mutual exclusion and condition synchronization can be specified using angle brackets “⟨” and “⟩”. A program within angle brackets is treated as a single atomic action—it has no internal control points and is executed to completion before a process switch is permitted.</p>

<p>By removing the internal control points of a program, angle brackets specify mutual exclusion. For example,</p>

```text
⟨x := x+1;  x := x−1⟩
```

<p>defines a single atomic action that increments x by 1 and then decrements x by 1. It is not possible for a process that reads x concurrently with execution of this atomic action to obtain the value of x after it has been incremented but before it has been decremented.</p>

<p>Since, by definition, an atomic action cannot be interrupted before completion, it must not be started unless it will terminate. Thus, ⟨S⟩ must delay until the state is one that will lead to its termination. An atomic action that can cause delay is called a <em>conditional atomic action</em> and one that cannot an <em>unconditional atomic action</em>.</p>

<p>Conditional atomic actions permit mechanisms that implement condition synchronization to be specified. For example,</p>

```text
(6.1)   ⟨if sem>0 → sem := sem−1 fi⟩
```

<p>delays until decrementing sem would leave it non-negative and then does the decrement. The delay is a consequence of the <code>if</code>, which would not terminate when started in a state satisfying none of its guards. A somewhat more pathological statement having the same effect as (6.1) is</p>

```text
⟨sem := sem−1; do sem<0 → skip od⟩.
```

<p>Allowing anything to appear inside angle brackets could pose difficult implementation problems. Provided angle brackets are used only to describe synchronization mechanisms already available, such implementation problems need never be confronted. The question of what synchronization mechanisms are available depends on hardware and underlying support software.</p>

### 6.2. Scheduling Policies

<p>An atomic action α is eligible for execution if the control point at the beginning of α is eligible. More than one atomic action might be eligible at any point during the execution of a <code>cobegin</code>. A scheduling policy defines which among them is executed next.</p>

<p>The scheduling policy implemented by a <code>cobegin</code> is important when analyzing termination and other liveness properties. For example, if there is no scheduling policy then</p>

```text
(6.2)   ok := true;
        cobegin
            Loop: do ok → skip od
          //
            Stop: ok := false
        coend
```

<p>might never terminate, because the scheduler is not obliged to execute an atomic action from Stop, even though one is always eligible. A <code>cobegin</code> is unconditionally fair if every unconditional atomic action that becomes eligible is eventually executed. Clearly, (6.2) would terminate eventually with an unconditionally fair <code>cobegin</code>.</p>

<p>Even stronger assumptions about scheduling are necessary with conditional atomic actions. This is because two things are required for a conditional atomic action to be executed.</p>

<p>• It must be eligible.</p>

<p>• The state must be one that will lead to termination.</p>

<p>A <code>cobegin</code> is considered weakly fair if it is unconditionally fair and no eligible conditional atomic action awaiting a condition G is forever delayed even though G becomes true and thereafter remains true. In contrast, a <code>cobegin</code> is considered strongly fair provided it is unconditionally fair and no eligible conditional atomic action awaiting a condition G is forever delayed even though G is is infinitely-often true. The difference between weakly-fair and strongly-fair scheduling policies is illustrated by the following program.</p>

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

<p>If the <code>cobegin</code> is strongly-fair, then Loop will terminate; if it is only weakly-fair, then Loop need not terminate because the condition on which Stop is waiting is not continuously enabled.</p>

#### Revising Proof Outline Logic

<p>When angle brackets are permitted in programs, an assignment statement that is part of an angle-bracketed statement can be ignored in proving interference freedom because it is only part of an atomic action; it suffices to establish that the entire segment of code enclosed in angle brackets does not cause interference. For example, if α is an assignment statement in ⟨S⟩, then instead of checking that NI(α, A) is a theorem, it suffices to check that NI(⟨S⟩, A) is one.<sup><a href="#fn-9">9</a></sup> Enclosing groups of statements in angle brackets reduces the number of interference freedom formulas that must be checked, but eliminates concurrency.</p>

<p id="fn-9">9. Since only syntactically valid programs can be enclosed in angle brackets, NI(⟨S⟩, A) will be a formula of Proof Outline Logic.</p>

<p>Of course, checking NI(⟨S⟩, A) requires proving theorems of Proof Outline Logic about programs enclosed in angle brackets. The following inference rule permits this.</p>

<p>(6.3) <strong>Synchronization Rule:</strong></p>

```text
 {P} Ŝ {Q}
───────────
{P} ⟨Ŝ⟩ {Q}
```

<p>Enclosing a program in angle brackets also simplifies establishing interference freedom by eliminating some control points. ⟨S⟩ contains no internal control points, no matter how many control points S contains. Because ⟨S⟩ contains no internal control points, assertions appearing inside ⟨S⟩ cannot be invalidated by execution of other processes. This means that when showing interference freedom, it is never necessary to show NI(α, A) for an assertion A appearing within angle-brackets. Also note that since assertions appearing inside ⟨S⟩ are not associated with control points, they are, by definition, not part of a complete proof outline. Thus, we omit them in constructing a proof outline for a concurrent program.</p>

<p>We can now reformulate hypothesis (d) of <code>cobegin</code> Rule (5.8) to take advantage of these simplifications to the interference freedom obligations. Define an assignment action to be any assignment statement not in angle brackets or any angle-bracketed program containing an assignment statement. Then, we have</p>

<p>(6.4) <strong>cobegin Rule:</strong></p>

```text
(a) For all i, 1≤i≤n: POᵢ is complete and ⊢ POᵢ.
(b) P ⇒ (pre(PO₁) ∧ pre(PO₂) ∧ ··· ∧ pre(POₙ)),
(c) (post(PO₁) ∧ post(PO₂) ∧ ··· ∧ post(POₙ)) ⇒ Q,
(d) For every assignment action α in POᵢ
      For every assertion A in POⱼ, j≠i: ⊢ NI(α, A)
──────────────────────────────────────────────────
 {P} cobegin PO₁ // PO₂ // ··· // POₙ coend {Q}
```

### 6.3. Controlling Interference

<p>In order to understand how synchronization mechanisms can be used to prevent interference, suppose that interference freedom cannot be established in the following program because NI(α, A) is not a theorem.</p>

```text
cobegin
    Process₁: … {pre(α)} α …
  //
    Process₂: … S1 {A} S2 …
coend
```

<p>Moreover, suppose pre(α) cannot be strengthened nor A weakened so that interference is eliminated as prescribed by (5.10) and (5.11). Thus, α interferes with A and the only way to avoid that interference is to ensure that α is not executed when the control point between S1 and S2 is eligible.</p>

<p>Either mutual exclusion or condition synchronization can be used to prevent such undesirable interleavings. Mutual exclusion can be used to eliminate the control point between S1 and S2 by constructing a single atomic action,</p>

```text
⟨S1; S2⟩.
```

<p>Alternatively, condition synchronization can be used to delay α until the state is such that executing α could not interfere with A,</p>

```text
⟨if ¬A ∨ wp(α, A) → α fi⟩
```

<p>where wp(α, A) is the set of states in which executing α leads to termination in a state satisfying A. These two techniques are summarized by:</p>

<p>(6.5) <strong>Eliminating Interference by Mutual Exclusion.</strong> To eliminate interference of assignment action α with an assertion A, include the program text surrounding A in angle brackets. □</p>

<p>(6.6) <strong>Eliminating Interference by Condition Synchronization.</strong> To eliminate interference of assignment action α with an assertion A, construct a conditional atomic action that includes α and delays α when its execution would invalidate A. □</p>

#### Bank Example

<p>To illustrate these techniques, consider a concurrent program to model a bank. The bank manages a collection of accounts</p>

```text
var acnt[1..n] : integer,
```

<p>supports transactions to transfer money from one account to another, and has an auditor to check for embezzlement.</p>

<p>A transaction to transfer $20 from account gra to account fbs does not change the total deposits at the bank. Assuming 1≤gra≤n, 1≤fbs≤n, and that acnt[gra]≥20, a proof outline for a program to implement such a transfer of funds is given by</p>

```text
Transfer: {T=(Σi: 1≤i≤n: acnt[i]) ∧ acnt[gra]=G ∧ acnt[fbs]=F}
       α: acnt[gra], acnt[fbs] := acnt[gra]−20, acnt[fbs]+20
          {T=(Σi: 1≤i≤n: acnt[i]) ∧ acnt[gra]=G−20 ∧ acnt[fbs]=F+20}
```

<p>An auditor checks each account, accumulating the bank’s total deposits. If this total is not equal to totdeps, which we assume is initialized to the sum of the accounts, then funds have been embezzled and boolean program variable embzl is set accordingly. This is implemented by:</p>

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

<p>The proof outlines for Transfer and Auditor are not interference free: NI(α, A2) and NI(α, A3) are not theorems. The problem is that whenever gra≤j≤fbs or fbs≤j≤gra, executing α can change the value of (Σi: 1≤i≤j: acnt[i]) without changing the value of cash, thereby invalidating A2 and/or A3.</p>

<p>This interference can be avoided by using mutual exclusion as described by (6.5) to eliminate the control points at A2 and A3. We do this by enclosing the <code>do</code> in Auditor within angle brackets.</p>

```text
Auditor: {totdeps=T=(Σi: 1≤i≤n: acnt[i])}
         j, cash := 0, 0;
         {A1: j=0 ∧ cash=(Σi: 1≤i≤j: acnt[i]) ∧ totdeps=T}
         ⟨do j≠n → cash, j := cash+acnt[j+1], j+1 od⟩;
         {A4: cash=(Σi: 1≤i≤n: acnt[i]) ∧ totdeps=T}
         embzl := (cash≠totdeps)
         {A5: embzl ⇔ cash≠T}
```

<p>The result is a proof outline that is interference free and satisfies all the other requirements of <code>cobegin</code> Rule (6.4). Unfortunately, this change causes almost all of Auditor to be executed without interruption. This can delay execution of Transfer, which is undesirable.</p>

<p>Another way to prevent interference of α with A2 and A3 is by using condition synchronization, as described by (6.6). We prevent α from executing unless (gra&lt;j ∧ fbs&lt;j) ∨ (gra&gt;j ∧ fbs&gt;j) holds by defining a conditional atomic action:</p>

```text
α′: ⟨if (gra<j ∧ fbs<j) ∨ (gra>j ∧ fbs>j) → α fi⟩
```

<p>Now, α is no longer an assignment action, although α′ is. Showing interference freedom requires that NI(α′, A1) and NI(α′, A2) be theorems; they are. Transfer and Auditor are interference free and the resulting theorem of Proof Outline Logic, including initialization and declarations, is given in Figure 6.1.</p>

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

<p><strong>Figure 6.1.</strong> Bank Proof Outline</p>

## 7. Auxiliary Variables

<p>The logic we have presented for reasoning about programs containing <code>cobegin</code> statements is not complete. There exist proof outlines that are valid but not provable using Proof Outline Logic. To illustrate the problem, consider a program to increment x by 2.</p>

```text
(7.1)   cobegin  α₁: x := x+1  //  α₂: x := x+1  coend
```

<p>We start by constructing complete valid proof outlines for each process in isolation.</p>

```text
{x=X}  α₁: x := x+1  {x=X+1}

{x=X}  α₂: x := x+1  {x=X+1}
```

<p>Combining these yields a complete proof outline for the <code>cobegin</code>:</p>

```text
{P: x=X}
cobegin
    {P1: x=X} α₁: x := x+1 {Q1: x=X+1}
  //
    {P2: x=X} α₂: x := x+1 {Q2: x=X+1}
coend
{Q: x=X+1}
```

<p>Hypothesis (d) of <code>cobegin</code> Rule (6.4) requires that four interference-freedom formulas be proved: NI(α₁, P2), NI(α₁, Q2), NI(α₂, P1), and NI(α₂, Q1).</p>

<p>The first, NI(α₁, P2), is not a theorem. Since there is no way to strengthen pre(α₁) and still have it implied by P, we use (5.11) and weaken P2 to x=X ∨ x=X+1. This particular weakening was selected to account for possible execution of α₁ when x=X. We then recompute Q2 accordingly. A similar argument suggests that P1 and Q1 be weakened, resulting in a revised proof outline:</p>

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

<p>Q is still not as expected. Moreover, there is still interference! Weakening P1, Q1, P2, and Q2 again results in another proof outline:</p>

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

<p>Q is still not x=X+2 and there is still interference.</p>

<p>By now, it should be clear that additional weakening will not result in an interference-free proof outline. In fact, the strongest theorem of Proof Outline Logic that can be proved about (7.1) is:</p>

```text
(7.3)   {P: x=X}
        cobegin
            {P1: x≥X} x := x+1 {Q1: x>X}
          //
            {P2: x≥X} x := x+1 {Q2: x>X}
        coend
        {Q: x>X}
```

<p>Clearly, this is not satisfactory.</p>

<p>To understand the problem, return to (7.2) where we were required, but unable, to prove NI(α₁, P2). One might reason as follows that α₁ cannot interfere with P2.</p>

<p>If α₁ is eligible then it cannot have executed. Execution of α₁ interferes with P2 only if the control point at P2 is eligible, from which we conclude that α₁ can interfere with P2 only if α₂ has not yet executed. Thus, α₁ can interfere with P2 only if x=X. Executing α₁ in a state satisfying x=X terminates in a state satisfying x=X+1. So, α₁ cannot invalidate P2 of (7.2).</p>

<p>The crux of this operational argument is that in (7.2), x=X whenever α₁ is eligible and the control point with which P2 is associated is also eligible. By contrast, the precondition of NI(α₁, P2), which should characterize states in which α₁ can be executed while the control point with which P2 is associated is eligible, is x=X ∨ x=X+1, and this is too weak due to the second disjunct. We must strengthen pre(NI(α₁, P2)).</p>

### 7.1. Reasoning About the Hidden State

<p>Reasoning about (7.1) requires information about the values of program counters. In retrospect, it should not be surprising that program counters are required for reasoning about some programs, since the program counter is an integral part of the program state—it determines what can be executed next. We use the term hidden state for that portion of the program state not stored in program variables. The hidden state of a concurrent program includes the program counters of its processes. It can include other information, as well. For example, when message passing is used for communication, the hidden state includes information about messages that have been sent but not yet received, since that information is not stored in the program variable of any process, yet effects execution of the receiver.</p>

<p>The question, then, is how information about the hidden state can be included in assertions. One obvious approach is to define some predicates for this purpose. There are difficulties with this approach. First, inference rules must be devised for reasoning about assertions containing such predicates. Second, Assertion Restriction (5.6a) would no longer hold. Interference Freedom (5.7) would then require that NI(α, A) be proved for every text α between assertions in a proof outline, instead of just for assignment actions. Since NI(α, A) might not even be a formula of Proof Outline Logic—for example, if α were a fragment of a statement, such as a guard in a <code>do</code>—we would then have to extend Proof Outline Logic.</p>

<p>Another approach for including hidden-state information in assertions is based on auxiliary variables. An auxiliary variable is one that is added to a program solely for use in the assertions of a proof outline. The value of an auxiliary variable is altered by statements that are added to the program so that the auxiliary variable reflects the hidden state. This approach does not suffer the disadvantages of the previous one. Proof Outline Logic can be used to reason about the values of auxiliary variables, hence additional inference rules are not required to reason about the hidden state. And, since the value of an auxiliary variable can be changed only by executing an assignment statement, Assertion Restriction (5.6) remains satisfied. Therefore, the interference freedom obligations are unaltered.</p>

<p>It is important to be able to distinguish the auxiliary variables in a proof outline from the program variables. In these notes, names of auxiliary variables start with an upper-case letter and are typeset in italics; this distinguishes them from program variables, which always start with a lower-case letter, and from logical variables, which are typeset in roman.</p>

<p>Unrestricted use of auxiliary variables in proof outlines would destroy the soundness of Proof Outline Logic. Although we might use auxiliary variables when constructing a proof, a program is executed without the auxiliary variables present and therefore auxiliary variables must not influence the behavior of the program in which they are embedded. To ensure this, we require</p>

<p>(7.4) <strong>Auxiliary Variable Restriction.</strong> Auxiliary variables appear only in assignment statements x̄ := ē where if the i<sup>th</sup> expression in ē references an auxiliary variable, then the i<sup>th</sup> target in x̄ is an auxiliary variable. □</p>

<p>This prevents program variables from obtaining their values from auxiliary variables and therefore prevents auxiliary variables from influencing execution. Note that (7.4) is not really a restriction, since we use auxiliary variables only to make hidden-state information visible in assertions.</p>

<p>Since auxiliary variables are added to a program solely for purposes of constructing a proof outline, we must be able to delete them when extracting the program that was the subject of the proof. The following inference rule of Proof Outline Logic permits this.</p>

<p>(7.5) <strong>Auxiliary Variable Deletion Rule:</strong> Let AV be a set of auxiliary variables in annotated program Ŝ and let Ŝ∣<sub>AV</sub> be the annotated program that results when all assignments to variables in AV are deleted from S. If P, Q, and the assertions in Ŝ do not mention any variable in AV, then</p>

```text
  {P} Ŝ {Q}
──────────────
{P} Ŝ∣_AV {Q}
```

<p>The inference rule does not permit deletion of an auxiliary variable mentioned in an assertion because it would then be possible to infer the invalid proof outline</p>

```text
{Aux=0} skip {Aux=1}
```

<p>from the theorem</p>

```text
{Aux=0} Aux := 1 {Aux=1}.
```

### 7.2. Example Revisited

<p>Using auxiliary variables, it is a simple matter to prove that (7.1) increments x by 2. We define auxiliary variables Done1 and Done2 and modify (7.1) so that Done1 (Done2) is true only after the first (second) process has incremented x.</p>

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

<p>We now establish that this proof outline is a theorem. The proof outline</p>

```text
{x=X} Done1, Done2 := false, false {P}
```

<p>is a theorem due to Assignment Axiom (3.3). Both P ⇒ (P1 ∧ P2) and (Q1 ∧ Q2) ⇒ Q are valid as required by hypotheses (b) and (c) of <code>cobegin</code> Rule (6.4). Hypothesis (a) requires that the proof outline for each process in isolation be a theorem. This is easily established using Assignment Axiom (3.3) and then Rule of Consequence (3.7) and Deletion Rule (3.9).</p>

<p>Finally, to satisfy hypothesis (d), we must show interference freedom. Expanding and simplifying NI(α₁, P2) yields,</p>

```text
{x=X ∧ ¬Done1 ∧ ¬Done2}
x, Done1 := x+1, true
{(¬Done1 ⇒ x=X) ∧ (Done1 ⇒ x=X+1) ∧ ¬Done2}
```

<p>which is a theorem. NI(α₁, Q2), NI(α₂, P1), and NI(α₂, Q1) are also theorems. Thus, the proof is completed.</p>

## 8. Proof Outline Invariants

<p>Checking interference freedom involves proving that a collection of proof outlines are theorems. This can be a tedious task. For example, establishing interference freedom for</p>

```text
{P} cobegin PO₁ // PO₂ // ⋯ // POₙ coend {Q}
```

<p>requires that</p>

```text
  Σ     Σ   assig(POᵢ) × assert(POⱼ)
i=1,n j=1,n
```

<p>theorems be proved, where assig(PO) is the number of assignment actions in PO and assert(PO) is the number of assertions in PO. The value of this expression grows rapidly with the number and size of processes.</p>

<p>Fortunately, there is an easier way to prove interference freedom. The technique is based on using a proof outline invariant—an assertion that is true initially and remains true throughout execution of a program.</p>

<p>(8.1) <strong>Proof Outline Invariant.</strong> An assertion I is an invariant of a proof outline PO provided</p>

<p>(a) pre(PO) ⇒ I, and</p>

<p>(b) for every assignment action α in PO: {pre<sub>PO</sub>(α) ∧ I} α {I}. □</p>

<p>Observe that a proof outline invariant can be conjoined to every assertion in a proof outline without creating interference.</p>

<p>Suppose every assertion A in the proof outline for a concurrent program is of the form I ∧ L<sub>A</sub>, where all variables mentioned in L<sub>A</sub> are altered only by the process containing A. Moreover, suppose we have established that the proof outline for each process (in isolation) is a theorem of Proof Outline Logic and that I is an invariant of each. Let α be an assignment action in one process. Thus, we have</p>

```text
(8.2)   {I ∧ L_pre(α)} α {I ∧ L_post(α)}.
```

<p>Let A be an assertion in a different process from the one containing α. By assumption, A can be partitioned into the conjunction of invariant I and an assertion L<sub>A</sub> involving only variables altered by the process containing A. Moreover, no variable in L<sub>A</sub> affected by executing α.</p>

<p>Therefore,</p>

```text
(8.3)   {L_A} α {L_A}
```

<p>is valid and, due to the relative completeness of Proof Outline Logic, is a theorem.</p>

<p>Proving NI(α, A) is equivalent to proving NI(α, I∧L<sub>A</sub>),</p>

```text
(8.4)   {I ∧ L_pre(α) ∧ I ∧ L_A} α {I ∧ L_A}.
```

<p>However, (8.4) can be inferred directly from (8.2) and (8.3) using Conjunction Rule (3.10) and then Rule of Consequence (3.7) (and Deletion Rule (3.9)) to weaken the postcondition. Thus, there is no need to prove Proof Outline Logic theorems when establishing interference freedom if shared variables are related by an invariant. This allows <code>cobegin</code> Rule (6.4) to be simplified by changing hypothesis (d).</p>

<p>(8.5) <strong>cobegin Rule:</strong></p>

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

<p>When (8.5) is used, establishing interference freedom is trivial. However, structuring an assertion A in terms of an invariant I and a local part L<sub>A</sub> can lead to somewhat longer and more complex assertions than might otherwise be required. This, in turn, results in more complex sequential proofs for hypothesis (a) of the new <code>cobegin</code> Rule.</p>

### Example: Incrementing x

<p>To illustrate <code>cobegin</code> Rule (8.5), we return to program (7.1) to increment x by 2. During execution of (7.1), x contains the sum of three quantities: its initial value, the amount it has been incremented by the first process, and the amount it has been incremented by the second process. This can be formalized as an assertion,</p>

```text
I: x = X + Z1 + Z2
```

<p>where logical variable X is the initial value of x, auxiliary variable Z1 is the amount x has been incremented by the first process, and auxiliary variable Z2 is the amount x has been incremented by the second process. We now endeavor to construct a proof outline with I as an invariant.</p>

<p>Initially, neither process has incremented x, so we should have Z1=Z2=0. This is easily established by the assignment statement <code>Z1, Z2 := 0, 0</code> which we can add to the program because Z1 and Z2 are auxiliary variables. Next, we ensure that Z1 is incremented whenever the first process increments x and that Z2 is incremented whenever the second process increments x. This is achieved by changing α₁ (α₂) into an assignment that increments Z1 (Z2) as x is incremented. A proof outline for the resulting program follows. Notice that assertions in the first process are structured as a conjunction of a proof outline invariant I and an assertion about Z1 and that Z1 is changed only in the first process. Assertions in the second process are structured similarly.</p>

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

<p>Using <code>cobegin</code> Rule (8.5), it is easy to establish that this proof outline is a theorem.</p>

<p>This example also illustrates how auxiliary variables can encode hidden-state information in a way that simplifies rather than complicates construction of a proof outline. Auxiliary integer variables Z1 and Z2 encode the values of program counters for the processes in (7.1). In §7.2, auxiliary boolean variables Done1 and Done2 served the same purpose:</p>

```text
Done1 ⇔ Z1=1  ∧  ¬Done1 ⇔ Z1=0

Done2 ⇔ Z2=1  ∧  ¬Done2 ⇔ Z2=0.
```

<p>However, encoding the information in Z1 and Z2 permitted formulation of a simple invariant that related the value of x and the hidden state. It encoded just the right amount of information in just the right way.</p>

## 9. Verifying Safety Properties

<p>A safety property stipulates that some “bad thing” does not happen during execution. In addition to partial correctness, important safety properties of concurrent programs include mutual exclusion and deadlock freedom. In mutual exclusion the “bad thing” is more than one process executing designated program segments, called critical sections, at the same time. In deadlock freedom it is deadlock, a state where some subset of the processes are delayed awaiting conditions that will never occur.</p>

<p>Without loss of generality, we need only consider safety properties of the form</p>

<p>SP: P<sub>Bad</sub> never holds during execution.</p>

<p>where P<sub>Bad</sub> is a predicate on the program state. This is because any action a program performs must be based on its state. (Even actions performed in response to reading input can be viewed as being based on the state, since the sequence of input values available during a particular execution can be thought of as part of the initial state of the program.) So, showing that a state satisfying some P<sub>Bad</sub> never arises during execution is equivalent to showing that a “bad thing” cannot happen.</p>

<p>In order to prove that SP holds for a program S, we must show that for each possible execution, P<sub>Bad</sub> is not true initially, nor after the first atomic action, nor after the second, and so on. In short, we show that P<sub>Bad</sub> is true of no intermediate state of S. Since the assertions in a complete valid proof outline for a program characterize possible intermediate states of that program, SP can be proved by constructing a complete and valid proof outline for S and then checking that each assertion in that proof outline implies ¬P<sub>Bad</sub>. Theorems of Proof Outline Logic are valid proof outlines, so we have the following method for proving that a program satisfies a given safety property.</p>

<p>(9.1) <strong>Proving a Safety Property.</strong> To prove that SP holds for a program S, construct a theorem PO of Proof Outline Logic and show that for every assertion A in PO, A ⇒ ¬P<sub>Bad</sub>. □</p>

<p>Since, by definition, an invariant holds on every state of a program, we also have the following method, which is sometimes simpler to apply.</p>

<p>(9.2) <strong>Proving a Safety Property using an Invariant.</strong> To prove that SP holds for a program S, construct a theorem PO of Proof Outline Logic with invariant I such that I ⇒ ¬P<sub>Bad</sub>. □</p>

### Critical Section Problem

<p>We illustrate the techniques for proving safety properties by investigating a protocol that solves a classic concurrent programming exercise—the critical section problem. Consider a concurrent program with two processes, each of which repeatedly executes in a critical section and then a non-critical section. Desired is a protocol satisfying three properties.</p>

<p>(9.3) <strong>Mutual Exclusion.</strong> At most one process is executing in its critical section at a time.</p>

<p>(9.4) <strong>Non Blocking.</strong> A process executing in its non-critical section does not prevent another from entering its critical section.</p>

<p>(9.5) <strong>Deadlock Freedom.</strong> If multiple processes attempt entry to their critical sections at the same time, then one will gain entry.</p>

<p>If angle brackets can be used to make arbitrary statements atomic, devising a protocol that satisfies (9.3)—(9.5) is trivial. In the solution of Figure 9.1, angle brackets are used in a disciplined manner that makes the program amenable to translation into actual machine instructions.</p>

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

<p><strong>Figure 9.1.</strong> Mutual Exclusion Protocol</p>

<p>To establish that this proof outline is a theorem of Proof Outline Logic, we use <code>cobegin</code> Rule (6.4). Hypothesis (a) is easily demonstrated. Hypothesis (b) is satisfied, since P ⇒ (P1 ∧ Q1). Hypothesis (c) is satisfied, since (P9 ∧ Q9) ⇒ Q. Finally, hypothesis (d) is proved as follows. All assertions in the proof outline of the first process except P5 and P6 mention variables that are changed only by the first process. Thus, no assignment statement in the second process can interfere with those assertions. The only assignments in the second process that can interfere with P5 or P6 are T1, T2, and T4. Thus, since P5 and P6 are identical, we must prove:</p>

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

<p>Each of these proof outlines is a theorem, so we can infer that the second process does not interfere with the first. Similar arguments establish that the first process does not interfere with the second, hence the proof outline of Figure 9.1 is a theorem of Proof Outline Logic.</p>

<p>Mutual Exclusion (9.3) involves the hidden state. Thus, auxiliary variables are required in order to put (9.3) in the same form as SP.</p>

<p>In_1 ≡ the first process is executing in its critical section.</p>

<p>In_2 ≡ the second process is executing in its critical section.</p>

<p>By using In_1 ∧ In_2 as P<sub>Bad</sub>, (9.3) can be put in the same form as SP. Figure 9.2 is a proof outline for the program of Figure 9.1 with assignments to auxiliary variables In_1 and In_2 included. It is a theorem of Proof Outline Logic; the proof is similar to the one used for the proof outline of Figure 9.1.</p>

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

<p><strong>Figure 9.2.</strong> After Adding Auxiliary Variables</p>

<p>To establish that (9.3) holds, first note that</p>

```text
I1: ¬In_1 ∨ (enter1 ∧ ¬AtP3 ∧ (¬enter2 ∨ turn=1 ∨ AtQ3))

I2: ¬In_2 ∨ (enter2 ∧ ¬AtQ3 ∧ (¬enter1 ∨ turn=2 ∨ AtP3))
```

<p>are invariants of the proof outline of Figure 9.2. Since I1 ∧ I2 ⇒ ¬(In_1 ∧ In_2), we can construct a proof outline invariant I1 ∧ I2 and use Proving a Safety Property using an Invariant (9.2) to conclude that Mutual Exclusion (9.3) holds.</p>

<p>We now turn to Non Blocking (9.4). Here, the proscribed “bad thing” is a state where one process is executing in its non-critical section and the other is blocked attempting to enter its critical section. Whenever the first process is in its non-critical section, ¬enter1 ∧ ¬In_1 holds; whenever the second process is blocked attempting to enter its critical section, the guard of T3 is false, so ¬(¬enter1 ∨ turn=2) holds. Thus, whenever the first process is in its non-critical section and the second process is blocked attempting to enter its critical section,</p>

```text
¬enter1 ∧ ¬In_1 ∧ ¬(¬enter1 ∨ turn=2)
```

<p>holds. Similarly, if the second process is in its non-critical section and the first is blocked attempting to enter its critical section</p>

```text
¬enter2 ∧ ¬In_2 ∧ ¬(¬enter2 ∨ turn=1)
```

<p>will hold. To put (9.4) in the same form as SP, we choose for P<sub>Bad</sub>:</p>

```text
 (¬enter1 ∧ ¬In_1 ∧ ¬(¬enter1 ∨ turn=2))
   ∨ (¬enter2 ∧ ¬In_2 ∧ ¬(¬enter2 ∨ turn=1))

=false
```

<p>According to Proving a Safety Property (9.1), we can prove (9.4) by showing that ¬P<sub>Bad</sub> is implied by every assertion in the proof outline of Figure 9.2. Every assertion implies ¬false, so we are finished.</p>

<p>Finally, Deadlock Freedom (9.5) requires showing that it is not possible for both processes to be waiting to enter their critical sections. If both processes are waiting, it is because the guards of S3 and T3 are false. This state is characterized by</p>

```text
(9.6)  pre(S3) ∧ ¬(¬enter2 ∨ turn=1) ∧ pre(T3) ∧ ¬(¬enter1 ∨ turn=2)
```

<p>and is P<sub>Bad</sub> for (9.5). Simplifying, we have (9.6)=false because turn cannot be both 1 and 2 at the same time. Clearly, ¬false is implied by every assertion in the proof outline of Figure 9.2, so according to Proving a Safety Property (9.1) the proof for Deadlock Freedom (9.5) is completed.</p>

### Proving Safety Properties by Exclusion of Configurations

<p>Most safety properties that arise in practice can be formulated in terms of restrictions on states processes should not occupy simultaneously. If assertion P describes the state of one process at some instant and Q describes the state of another process at that instant, then P ∧ Q describes the state at that instant of the concurrent program containing both processes. The constant false is satisfied by no state, so if P ∧ Q=false, then it is not possible for one process to be in a state satisfying P while the other is in a state satisfying by Q.</p>

<p>(9.7) <strong>Exclusion of Configurations.</strong> To establish that one process cannot be in a state satisfying an assertion P while another process is in a state satisfying an assertion Q, show that (P ∧ Q)=false. □</p>

<p>The technique can be justified formally, as follows. Proving exclusion of configurations is equivalent to proving SP, where P<sub>Bad</sub> is P ∧ Q. According to (9.1), to show that a program S satisfies SP we establish that ¬P<sub>Bad</sub> is implied by every assertion in a valid proof outline PO for S. Any assertion implies true, so when ¬(P ∧ Q)=¬P<sub>Bad</sub>=true—as required by (9.7)—(9.1) follows trivially.</p>

<p>Exclusion of Configurations (9.7) can be used to prove Mutual Exclusion (9.3), Non Blocking (9.4), and Deadlock Freedom (9.5) for the protocol of Figure 9.1. Mutual Exclusion (9.3) is proved by observing that whenever the first process is executing in its critical section, P5 holds; and whenever the second process is in its critical section Q5 holds. Thus, we can use Exclusion of Configurations (9.7) to prove (9.3) by showing P5 ∧ Q5=false. Substituting and simplifying from Figure 9.1 (since we have no need for the auxiliary variables of Figure 9.2),</p>

```text
P5 ∧ Q5 = enter1 ∧ ¬AtP3 ∧ (¬enter2 ∨ turn=1 ∨ AtQ3)
          ∧ enter2 ∧ ¬AtQ3 ∧ (¬enter1 ∨ turn=2 ∨ AtP3)

        = (turn=1 ∧ turn=2)

        = false.
```

<p>To establish Non Blocking (9.4) by using Exclusion of Configurations (9.7), we first show that ¬enter1, which holds whenever the first process is in its non-critical section, and Q4 ∧ ¬(¬enter1 ∨ turn=2), which holds whenever the second process is delayed from entering its critical section, together imply false. Expanding, we get</p>

```text
  ¬enter1 ∧ enter2 ∧ ¬AtQ3 ∧ ¬(¬enter1 ∨ turn=2)

= ¬enter1 ∧ enter2 ∧ ¬AtQ3 ∧ enter1 ∧ turn=2

= false.
```

<p>A similar argument shows that whenever the second process is in its non-critical section, the first process cannot be delayed from entering its critical section, and (9.4) follows.</p>

<p>Finally, to show Deadlock Freedom (9.5) by using Exclusion of Configurations (9.7), it suffices to show that both processes cannot simultaneously be waiting to enter their critical sections. When the first process is waiting, P4 ∧ ¬(¬enter2 ∨ turn=1) is true; when the second is waiting, Q4 ∧ ¬(¬enter1 ∨ turn=2) is true. Since</p>

```text
  P4 ∧ ¬(¬enter2 ∨ turn=1) ∧ Q4 ∧ ¬(¬enter1 ∨ turn=2)

= enter1 ∧ ¬AtP3 ∧ enter2 ∧ turn=1
  ∧ enter2 ∧ ¬AtQ3 ∧ enter1 ∧ turn=2

= false
```

<p>(9.5) holds.</p>

## 10. Historical Survey

<p>Hoare was the first to propose a logic for reasoning about partial correctness [Hoare 69]. His logic is based on a program verification technique described in [Floyd 67]. Floyd associates a predicate with each arc in a flowchart such that if execution is started on an arc with the corresponding predicate true then as each subsequent arc is traversed the associated predicate will be true. Floyd credits Perlis and Gorn for the idea, mentioning an unpublished paper by Gorn as its earliest appearance. A similar approach was independently developed by Naur [Naur 66]. There, predicates called general snapshots are interspersed in the program text in a way that satisfies Interpretation for Proof Outlines (3.1). Other early investigations into formal systems for proving things about programs are reported in [Yanov 58], [Igarashi 64], and [de Bakker 68] for proving the equivalence of programs, and in [McCarthy 62] and [Burstall 68] for programs specified as recursive functions. Program verification is almost as old as programming itself, however. Early techniques are given in [Goldstine &amp; von Neumann 47] and [Turing 49]; the Turing paper is reprinted and discussed in [Morris &amp; Jones 84]</p>

<p>Formulas of the logical system in [Hoare 69] are of the form P {S} Q. It is a logic for reasoning about triples rather than proof outlines. For this reason, the logic does not require an inference rule like our Deletion Rule (3.9). In addition, the logic differs from Proof Outline Logic by not having rules analogous to our Logical Variable Rule (3.8), Conjunction Rule (3.10), or Disjunction Rule (3.11). Finally, the programming language axiomatized in [Hoare 69] contains a single-assignment statement; Assignment Axiom (3.3) for multiple-assignment statements is defined in [Gries 78].</p>

<p>Although many who have written about programming logics use proof outlines, few have formalized them and even fewer have done so correctly. One of the earlier (correct) formalizations appears in [Ashcroft 76]; a natural deduction programming logic of proof outlines is presented in [Constable &amp; O’Donnell 78]. Proof Outline Logic is a straightforward generalization of the logic in [Hoare 69], resulting in a Hilbert-style logic in which formulas are (valid) proof outlines. In the logic of [Hoare 69], the conclusion of each inference rule is constructed by combining fragments of its hypothesis. Hoare’s logic deletes the pre- and postconditions of the hypothesis, Proof Outline Logic makes them assertions in an annotated program. Our Simple Proof Outline Validity Test (3.12) has long been a folk-theorem among those who practice program verification.</p>

<p>The first assertional method for proving properties of concurrent programs was described in [Ashcroft &amp; Manna 71]. It is based on converting the flowchart representation of a concurrent program into a non-deterministic, sequential one to which known techniques could then be applied. The method is not practical because the non-deterministic program could be large and awkward. A second assertional verification method based on transforming the flowchart representation of a concurrent program is described in [Levitt 72]. There, flowcharts for processes that synchronize using semaphores are combined by adding the flow of control implied by process switches at semaphore operations. An extension of Floyd’s method allows verification conditions to be obtained from such a flowchart.</p>

<p>Subsequently, Ashcroft developed an approach for extracting verification conditions directly from the flowchart of a concurrent program [Ashcroft 75]. Ashcroft associated an assertion with each control point in the program by defining an assertion for each edge in the flowchart, just as Floyd had proposed for sequential programs. By including the program counter in the state, it is possible to define an invariant equivalent to our (5.2). (In Proof Outline Logic, the assertions in a valid complete proof outline define such an invariant.) To show that (5.2) is preserved by execution, Ashcroft required that each atomic action, if started in a state with (5.2) true, leave it true. Thus, a concurrent program was decomposed into its atomic actions, and each atomic action was shown not to interfere with (5.2).</p>

<p>Not surprisingly, Hoare was the first to address the design of a programming logic for concurrent programs. In [Hoare 72], proof rules for parallel composition of processes that synchronize using conditional critical regions are given. The proof rules extend Hoare’s partial correctness logic to concurrent programs, but are inadequate for proving programs in which processes communicate because assertions appearing in the proof of one process are not allowed to mention variables local to another and an invariant can mention only specially designated shared variables. Some of these restrictions are relaxed in [Hoare 75], but the proof system is still not complete and process interaction is limited to sequences, similar to unbounded message queues.</p>

<p>Interference freedom and the first complete programming logic for partial correctness was developed by Owicki in a Ph.D. thesis [Owicki 75] supervised by Gries [Owicki &amp; Gries 76]. The work extends Hoare’s logic of triples to handle concurrent programs that synchronize and communicate using shared variables. Our Proof Outline Logic rules for reasoning about <code>cobegin</code> are based on rules in [Owicki &amp; Gries 76], although the explanation of <code>cobegin</code> Rule (5.8) parallels that in [Dijkstra 76]. One significant difference between Proof Outline Logic and the Owicki-Gries logic concerns the role of proof outlines. The Owicki-Gries logic appears to be based on triples rather than proof outlines, but this is deceptive—had the logic been formalized, the need for treating proof outlines as formulas would probably have become apparent.</p>

<p>Auxiliary variables were first introduced in [Clint 73] to facilitate partial correctness proofs of programs using coroutines and were later used in [Hoare 75]. Owicki was the first to formalize inference rules to delete them from a proof.</p>

<p>The Owicki-Gries work addressed only three types of properties: partial correctness, mutual exclusion, and deadlock freedom. Lamport, working independently, developed an idea similar to interference freedom (monotone assertions) as part of a more general method for proving both safety and liveness properties of concurrent programs [Lamport 77]. (In fact, the terms safety and liveness originated in [Lamport 77], but were only recently formalized [Lamport 85] [Alpern &amp; Schneider 86].) Both (9.1) and (9.2) for proving a safety property are based on Lamport’s method.</p>

<p>Lamport then went on to develop Generalized Hoare Logic (GHL) to permit arbitrary safety properties to be verified using a Hoare-style programming logic [Lamport 80]. GHL Formulas resemble Hoare’s triples, but have a very different interpretation. A GHL formula describes a program in terms of an invariant, rather than as a relation between a precondition and postcondition. (Hoare’s triples are a special case of GHL formulas.) GHL permits reasoning about concurrent programs with arbitrary atomic actions as well as programs for which the atomic actions are not known but the invariants they maintain are. Also, GHL does not use auxiliary variables; instead, it uses predicates at(S), after(S) and in(S) on the hidden state. The relationship between GHL, Floyd’s method, and the Owicki-Gries method is explained in [Lamport &amp; Schneider 84].</p>

<p>The angle bracket notation for specifying synchronization was invented by Lamport and formalized in [Lamport 80], but popularized by Dijkstra. (The earliest published use is [Dijkstra 77].) The various scheduling policies were first defined and formalized in [Lehman et al. 81], though with somewhat different terminology—impartial for what we call unconditionally fair, just for what we call weakly fair, and fair for what we call strongly fair. Our terminology is taken from [Francez 86]. Condition synchronization and mutual exclusion and their definitions in terms of removing interference were first described in [Andrews &amp; Schneider 83].</p>

<p>The Bank Example of §6 first appeared in [Lamport 76]. The solution to the critical section problem in §9 was proposed by Peterson [Peterson 81], although our assertional correctness proof is based on [Dijkstra 81].</p>

<p>Concurrent programming has only recently emerged as a discipline. Recent surveys include [Brinch Hansen 73], which illustrates the use of various synchronization primitives by giving solutions to some standard concurrent programming problems, and [Andrews &amp; Schneider 83], which describes a variety of language notations. A number of textbooks have been written about various facets of concurrent programming. Brinch Hansen wrote the first [Brinch Hansen 77]; it describes the design of three operating systems and contains Concurrent Pascal programs for them. [Holt et al. 78] and its successor [Holt 83] covers those aspects of concurrent programming most closely related to operating systems. Another undergraduate text [Ben-Ari 82] covers important synchronization mechanisms and shows how to construct informal correctness proofs for concurrent programs. In [Fillman &amp; Friedman 84], models, languages, and heuristics for concurrent programming are treated. Advanced texts that discuss logics and programming methodology for concurrent programs include [Barringer 85], [Halpern 82], [Hoare 85], and [Paul &amp; Siegert 85].</p>

## Acknowledgments

<p>D. Gries, E Hartikainen, and P. Panangaden provided helpful comments on earlier drafts of this material. A. Demers was an indispensable source of information about logics.</p>

## References

<p>[Alpern &amp; Schneider 86] Alpern, B., and F.B. Schneider. Defining liveness. Information Processing Letters 21, (Oct. 1985), 181-185.</p>

<p>[Andrews &amp; Schneider 83] Andrews, G. and F.B. Schneider. Concepts and notations for concurrent programming. ACM Computing Surveys 15, 1 (March 1983), 3-43.</p>

<p>[Ashcroft 75] Ashcroft, E. Proving Assertions about Parallel Programs. Journal of Computer and System Sciences 10, 1 (Feb. 1975), 110-135.</p>

<p>[Ashcroft 76] Ashcroft, E. Program verification tableaus. Technical Report CS-76-01. University of Waterloo, Waterloo, Ontario, Canada, Jan. 1976.</p>

<p>[Ashcroft &amp; Manna 71] Ashcroft, E., and Z. Manna. Formalization of properties of parallel programs. Machine Intelligence 6, (1971), Edinburgh University Press, 17-41.</p>

<p>[Barringer 85] Barringer, Howard. A Survey of Verification Techniques for Parallel Programs. Lecture Notes in Computer Science Volume 191, Springer-Verlag, New York, 1985.</p>

<p>[Ben Ari 82] Ben Ari, M. Principles of Concurrent Programming. Prentice Hall International, Englewood Cliffs, N.J., 1982.</p>

<p>[Brinch Hansen 73] Brinch Hansen, P. Concurrent programming concepts. ACM Computing Surveys 5, 4 (Dec. 1973), 223-245.</p>

<p>[Brinch Hansen 77] Brinch Hansen, P. The Architecture of Concurrent Programs, Prentice Hall, Englewood Cliffs, N.J., 1977.</p>

<p>[Burstall 68] Burstall, R.M. Proving properties of programs by structural induction. Experimental Programming Reports, No. 17. DMIP, Edinburgh, 1968.</p>

<p>[Clint 73] Clint, M. Program proving: Coroutines. Acta Informatica 2, 1 (1973), 50-63.</p>

<p>[Constable &amp; O’Donnell 78] Constable, R.L. and M.J. O’Donnell. A Programming Logic. Winthrop Publishers, Cambridge, Mass., 1978.</p>

<p>[de Bakker 68] de Bakker, J.W. Axiomatics of simple assignment statements. M.R.94, Mathematisch Centrum, Amsterdam, 1968.</p>

<p>[Dijkstra 76] Dijkstra, E.W. A personal summary of the Gries-Owicki theory. EWD554, in Selected Writings on Computing: A Personal Perspective, E.W. Dijkstra, Springer Verlag, New York, 1982.</p>

<p>[Dijkstra 77] On making solutions more and more fine-grained. EWD622, in Selected Writings on Computing: A Personal Perspective, E.W. Dijkstra, Springer Verlag, New York, 1982.</p>

<p>[Dijkstra 81] Dijkstra, E.W. An Assertional Proof of a Protocol by G.L. Peterson. Technical Report EWD779, Burroughs, Corp. Feb. 1981.</p>

<p>[Fillman &amp; Friedman 84] Fillman, R.E. and D.P. Friedman. Coordinated Computing Tools and Techniques for Distributed Software. McGraw Hill, New York, New York, 1983.</p>

<p>[Floyd 67] Floyd, R.W. Assigning meanings to programs. Proc. of Symposia in Applied Mathematics 19, 1967, 19-31.</p>

<p>[Francez 86] Francez, N. Fairness. To appear. Springer Verlag, New York, 1986.</p>

<p>[Goldstine &amp; von Neumann 47] Goldstine, H.H. and J. von Neumann. Planning and coding of problems for an electronic computing instrument. Report for U.S. Ord. Dept. In A. Taub (ed.) Collected Works of J. von Neumann, New York, Pergamon, Vol. 5, 1965, 80-151.</p>

<p>[Gries 78] Gries, D. The multiple assignment statement. IEEE Trans. on Software Engineering SE-4, 2 (March 1978), 87-93.</p>

<p>[Halpern 82] Halpern, Brent T. Verifying Concurrent Processes Using Temporal Logic. Lecture Notes in Computer Science Volume 129, Springer-Verlag, New York, 1982.</p>

<p>[Hoare 69] Hoare, C.A.R. An axiomatic basis for computer programming. CACM 12, 10 (Oct. 1969), 576-580.</p>

<p>[Hoare 72] Hoare, C.A.R. Towards a theory of parallel programming. In Operating Systems Techniques, C.A.R. Hoare and R. Perrot (eds.), Academic Press, New York, 1972.</p>

<p>[Hoare 75] Hoare, C.A.R. Parallel programming: An axiomatic approach. Computer Languages 1, 1975, Pergamon Press, 151-160.</p>

<p>[Hoare 85] Hoare, C.A.R. Communicating Sequential Processes. Prentice Hall, International, New Jersey, 1985.</p>

<p>[Holt 83] Concurrent Euclid, The UNIX System, and Tunis. Addison-Wesley, Reading, Mass., 1983.</p>

<p>[Holt et al. 78] Holt, R.C., G.S. Graham, E.D. Lazowska, and M.A. Scott. Structured Concurrent Programming with Operating Systems Applications. Addison-Wesley, Reading, Mass., 1978.</p>

<p>[Igarashi 64] Igarashi, S. An axiomatic approach to equivalence problems of algorithms with applications. Ph.D. thesis, University of Tokoyo, 1964.</p>

<p>[Lamport 76] Lamport, L. Towards a theory of correctness for multi-user data base systems. Technical Report CA-7610-0712, Massachusetts Computer Associates, Wakefield, Mass., Oct. 1976.</p>

<p>[Lamport 77] Lamport, L. Proving the correctness of multiprocess programs. IEEE Trans. on Software Engineering SE-3, 2 (March 1977), 125-143.</p>

<p>[Lamport 80] Lamport, L. The “Hoare Logic” of concurrent programs. Acta Informatica 14, (1980), 21-37.</p>

<p>[Lamport &amp; Schneider 84] The “Hoare Logic” of CSP and all that. ACM TOPLAS 6, 2 (April 1984), 281-296.</p>

<p>[Lamport 85] Lamport, L. Logical foundation. In Distributed Systems—Methods and Tools for Specification. (M. Paul and H.J. Siegert eds.), Lecture Notes in Computer Science Volume 190, Springer-Verlag, New York, 1985.</p>

<p>[Lehman et al. 81] Lehman, D., A. Pnueli, and J. Stavi. Impartiality, justice and fairness: The ethics of concurrent termination. Proc. Eighth Colloquium on Automata, Languages and Programming, Lecture Notes in Computer Science Volume 115, Springer-Verlag, 1981, 264-277.</p>

<p>[Levitt 72] Levitt, K.N. The application of program-proving techniques to the verification of synchronization processes. Proc. AFIPS Fall Joint Computer Conference, AFIPS Press, 1972, 33-47.</p>

<p>[McCarthy 62] McCarthy, J. Towards a mathematical science of computation. Proc IFIP Congress 1962, North Holland, Amsterdam, 1962, 21-28.</p>

<p>[Morris &amp; Jones 84] Morris, F.L. and C.B. Jones. An early program proof by Alan Turing. Annals of the History of Computing 6, 2 (April 1984), 139-143.</p>

<p>[Naur 66] Naur, P. Proof of algorithms by general snapshots. BIT 6, 4, 310-316.</p>

<p>[Owicki 75] Axiomatic proof techniques for parallel programs. Ph.D. Thesis, Computer Science Department, Cornell University, Ithaca, New York, 1975.</p>

<p>[Owicki &amp; Gries 76] An axiomatic proof technique for parallel programs I. Acta Informatica 6, (1976), 319-340.</p>

<p>[Paul &amp; Siegert 85] Paul, M. and H.J. Siegert (eds.). Distributed Systems—Methods and Tools for Specification. Lecture Notes in Computer Science Volume 190, Springer-Verlag, New York, 1985.</p>

<p>[Peterson 81] Peterson, G.L. Myths about the mutual exclusion problem. Information Processing Letters 12, 3 (June 1981), 115-116.</p>

<p>[Turing 49] Turing, A.M. Checking a large routine. Report of a Conference on High Speed Automatic Calculating Machines, University Mathematics Laboratory, Cambridge, 67-69.</p>

<p>[Yanov 58] Yanov, Yu I. Logical operator schemes. Kybernetika 1 (1958).</p>
