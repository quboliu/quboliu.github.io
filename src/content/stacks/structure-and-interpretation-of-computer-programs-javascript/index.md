---
workId: "structure-and-interpretation-of-computer-programs-javascript"
title: "Structure and Interpretation of Computer Programs"
authors:
  - "Harold Abelson"
  - "Gerald Jay Sussman"
  - "Julie Sussman"
  - "Martin Henz"
  - "Tobias Wrigstad"
publisher: "The MIT Press"
year: 2022
edition: "JavaScript Edition"
category: "programming"
addedDatetime: 2026-12-18T11:18:00+08:00
cover: "./cover.jpg"
oneLiner: "用 JavaScript 写一个求值器，观察块作用域、闭包和提前返回如何改变程序的执行路径。"
prerequisites: "了解函数调用和条件表达式，能读简单的 JavaScript。"
readingApproach: "先画出嵌套块的环境图，再跟踪第 4 章的声明扫描和返回值处理，最后对照第 5 章的控制流程。"
tags:
  - "javascript"
  - "interpreters"
  - "programming-languages"
officialUrl: "https://sicp.sourceacademy.org/"
relatedPosts: []
---

## 核心摘要

外层有一个常量，内层块的末尾又声明了同名常量。如果在进入内层块之后、执行那条声明之前读取这个名字，为什么不能沿用外层的值？这个问题要分两步回答。先确定名字指向哪个绑定，再看那个绑定是否已经有值。

前几章从函数组合和数据抽象出发，逐渐引入局部状态。到了环境模型，函数保留定义时的环境，每次调用再为形参建立新的绑定。第四章把这套规则写成程序。求值器在执行块之前扫描本层声明，给每个名字预留位置，等执行到相应声明时再填入初值。

另一个难题出现在语句序列中。条件分支里的返回语句可以越过后面好几条语句，直接结束函数调用。书中的求值器给返回结果加上标记，让处理语句序列的函数逐层传递它，直到处理函数调用的代码取出真正的值。读者可以逐步跟踪这次跳转发生在哪里。

## 核心脉络

- **函数组合**把反复改进猜测值的步骤提取出来，换一个改进函数，就能用同一段迭代逻辑逼近不同方程的解。
- **数据表示**通过构造和选择操作约定如何使用数对。只要约定成立，函数本身也可以充当数对。
- **延迟求值**把流的尾部包在无参函数中，取下一项时才计算，使有限次请求能从无限序列中取得结果。
- **显式控制**把下一步执行的位置放进寄存器，调用尚未完成时，栈负责保存稍后还要用到的状态。

## 独特价值与边界

熟悉网页脚本的读者可以在这里逐行检查一个语言实现怎样处理声明与返回。书中挑选了适合研究求值规则的语言子集，浏览器事件循环和完整的语言规范都超出了这个模型的范围。
