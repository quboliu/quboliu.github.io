---
workId: "is-parallel-programming-hard-and-if-so-what-can-you-do-about-it"
title: "Is Parallel Programming Hard, And, If So, What Can You Do About It?"
authors:
  - "Paul E. McKenney"
year: 2026
edition: "v2026.06.21a"
category: "computer-systems"
addedDatetime: 2026-12-18T10:58:00+08:00
cover: "./cover.jpg"
oneLiner: "用计数器和共享数据结构检验并行算法怎样同时满足正确性与扩展性要求。"
prerequisites: "能读多线程 C 代码，理解指针、互斥锁和线程调度。"
readingApproach: "先做计数章的随堂题，再给一种实现增加严格上限，记录哪些操作需要协调。"
tags:
  - "parallel-programming"
  - "rcu"
  - "synchronization"
officialUrl: "https://kernel.org/pub/linux/kernel/people/paulmck/perfbook/perfbook.html"
relatedPosts: []
---

## 核心摘要

一个计数器能让多少个核心同时忙起来？如果每次递增都要争夺同一条缓存行，增加核心可能只会增加等待。麦肯尼主编的这部书先请读者说清楚计数结果的用途。偶尔查看流量统计和决定能否再分配一份有限资源，对读数的要求相差很大。

从硬件通信成本出发，书中逐步把工作移交给各个线程独立完成。局部计数使更新变得便宜，代价由汇总者承担。加上严格的总量限制以后，还要决定怎样分发和收回额度。后面对锁、数据所有权和延迟处理的讨论沿用这套问法，追踪哪些参与者必须马上达成一致，哪些可以等一等。

穿插在代码之间的随堂问题经常改变一个前提，例如让一个持有局部状态的线程退出。读者得重新检查其余线程还能访问哪些对象。测试章节讨论怎样使少见的交错暴露出来，形式化验证章节则让读者在简化模型中逐个排查允许出现的执行次序。

## 核心脉络

- **分区**让不同线程反复修改各自拥有的数据，减少处理器之间来回传递缓存行的次数。
- **锁的粒度**同时影响并行机会和推理难度，跨分区操作还要考虑取得多把锁的次序。
- **延迟回收**把移除共享引用和释放内存分开，让已经拿到旧指针的读者有时间退出。
- **内存次序**规定其他处理器能观察到怎样的更新组合，发布指针时还要保证读者看得到初始化结果。

## 独特价值与边界

这份修订本尤其适合推敲共享内存算法里的假设。大量实例依托内核和底层同步原语，移到用户态程序时需要按目标语言的内存模型重新检查，并用实际负载衡量收益。
