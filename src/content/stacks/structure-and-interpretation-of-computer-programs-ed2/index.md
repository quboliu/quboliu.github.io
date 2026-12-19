---
workId: "structure-and-interpretation-of-computer-programs-ed2"
title: "Structure and Interpretation of Computer Programs"
authors:
  - "Harold Abelson"
  - "Gerald Jay Sussman"
  - "Julie Sussman"
publisher: "The MIT Press"
year: 1996
edition: "Second Edition"
category: "programming"
addedDatetime: 2026-12-18T11:17:00+08:00
cover: "./cover.jpg"
oneLiner: "从同一个阶乘函数的两种写法出发，一路追踪过程调用怎样在环境、栈和寄存器中留下痕迹。"
prerequisites: "具备高中代数基础，愿意动手运行 Scheme 表达式。"
readingApproach: "先手算两种阶乘过程，再画出提款过程的环境图，最后在寄存器机器模拟器中比较栈深度。"
tags:
  - "scheme"
  - "interpreters"
  - "compilers"
officialUrl: "https://mitp-content-server.mit.edu/books/content/sectbyfn/books_pres_0/6515/sicp.zip/index.html"
relatedPosts: []
---

## 核心摘要

用递归定义的过程计算阶乘，每调用一次自身，就一定要多留一层栈吗？一种写法要等较小的阶乘返回，才能乘上当前的数。另一种写法把乘积和计数器一起交给下一步。两段程序都调用自身，只有前者积压着尚未完成的乘法。

从这里开始，作者反复让读者区分程序的写法和它产生的计算过程。有理数的加法只依赖构造函数和选择函数，分子分母怎样存放可以另作决定。引入赋值后，两个用相同初值创建的提款过程却各有一份余额。要解释这种差别，就得画出过程创建时保存的环境。

到第四章，求值规则成了一段可以修改的 Scheme 程序。读者能改变参数求值的时机，观察哪些表达式从此不必计算。第五章再把求值器拆成寄存器操作和跳转，先前纸面上等待完成的乘法，现在能在机器保存和恢复寄存器的步骤中找到。

## 核心脉络

- **高阶过程**把求和时每一项怎么算、下一项怎样取得交给参数决定，同一套累加步骤可以处理不同数列。
- **抽象屏障**把对有理数的运算与底层数对隔开，约分可以移到构造时做，也可以推迟到取值时做。
- **环境模型**让过程同时携带代码和定义时的环境。对余额赋值会改变相应框架中的绑定，影响下一次提款。
- **尾调用**把调用者已有的返回去处直接交给下一次调用，迭代式阶乘因而能在固定的控制空间里运行。

## 独特价值与边界

从第一章到第五章，读者可以用三种方式核对同一次调用，先展开表达式，再跟踪解释器，最后数栈操作。书中的机器为说明求值而设计，真实处理器的缓存和流水线性能需要另作分析。
