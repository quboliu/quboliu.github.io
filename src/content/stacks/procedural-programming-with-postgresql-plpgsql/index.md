---
workId: "procedural-programming-with-postgresql-plpgsql"
title: "Procedural Programming with PostgreSQL PL/pgSQL"
titleZh: "使用 PostgreSQL PL/pgSQL 进行过程式编程"
subtitle: "Design Complex Database-Centric Applications with PL/pgSQL"
authors:
  - "Baji Shaik"
  - "Dinesh Kumar Chemuduru"
publisher: "Apress"
year: 2023
category: "databases"
addedDatetime: 2026-12-18T13:15:00+08:00
cover: "./cover.jpg"
oneLiner: "以函数的输入、结果和异常为线索，学习怎样把多步数据操作写成调用方能可靠使用的数据库例程。"
prerequisites: "会建表、连接查询和更新数据，了解基本的条件与循环语句。"
readingApproach: "先写一个返回多行的函数，再分别加入动态条件、异常分支和触发器，用相同输入比较结果。"
tags:
  - "postgresql"
  - "databases"
  - "plpgsql"
  - "sql"
officialUrl: "https://doi.org/10.1007/978-1-4842-9840-4"
relatedPosts: []
---

## 核心摘要

应用把一批数据交给数据库处理，调用方需要知道哪些行成功、会收到几行结果，以及中途出现错误时哪些改动还能保留。两位作者从这些接口问题所需的语言基础讲起，说明怎样在一段过程里组合查询、判断和循环，并把结果交还给调用者。

变量与类型决定中间值能装下什么，数组和嵌套的 JSON 文档又带来逐项访问和转换的问题。游标让程序分批取行，自定义运算符与类型转换让表达式可以沿用熟悉的写法。到了函数和过程部分，参数方向、返回类型和事务控制决定外部程序可以怎样调用这段代码。

动态查询一章适合做一个对照实验。先让调用者只提供筛选值，再允许选择要查询的列。两次输入看似都是字符串，处理位置却不同。前者可以在执行时绑定，后者必须在解析前成为语句的一部分，因此要按标识符规则引用，并限定可选范围。

## 核心脉络

- **结果形状**决定调用方式。返回一个标量、返回一条复合记录和逐次累积一个结果集，需要分别核对声明与实际输出。
- **异常范围**由捕获错误的代码块划定。进入处理分支时，块内已经发生的数据库修改会回滚，局部变量则保留出错时的值。
- **触发时机**决定程序能观察或改变什么。逐行触发器可检查新旧记录，语句级触发器关注整条操作。
- **聚合状态**在输入行之间传递。先确定中间状态如何更新，再考虑最后怎样把它转成调用者需要的值。

## 独特价值与边界

从例程一路读到通知与检查扩展，可以给已有函数补上边界测试。书中的小例子便于隔离语言行为，决定是否把一整批运算搬进循环之前，还应同等价的集合查询比较执行成本。
