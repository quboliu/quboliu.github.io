---
workId: "network-programming-with-go-language-ed2"
title: "Network Programming with Go Language"
subtitle: "Essential Skills for Programming, Using and Securing Networks with Open Source Google Golang"
authors:
  - "Jan Newmarch"
  - "Ronald Petty"
publisher: "Apress"
year: 2022
edition: "Second Edition"
category: "networking"
addedDatetime: 2026-12-18T11:29:00+08:00
cover: "./cover.jpg"
oneLiner: "把本地目录操作拆成客户端和服务器的对话，借此理解消息格式、会话状态与应用协议的设计。"
prerequisites: "能读 Go 函数、结构体和接口，了解文件目录及基本网络连接。"
readingApproach: "先写出第五章目录服务的请求和响应，再读状态图，最后用第十七章的测试方法核对实现。"
tags:
  - "go"
  - "serialization"
  - "application-protocols"
officialUrl: "https://doi.org/10.1007/978-1-4842-8095-9"
relatedPosts: []
---

## 核心摘要

列出当前目录，在本机只需调用一个函数。把目录放到另一台机器上，客户程序就得知道如何提出请求，服务器得说明返回的文件名从哪里开始、在哪里结束。纽马奇和佩蒂借这个小程序说明，当原来的一次调用被拆成两边独立运行的代码，许多隐含约定都得写出来。

作者先从分层和套接字讲到数据序列化，让读者拿几种编码方案表示同一类信息。到了目录服务，消息内容简单到用几行文本就能表达，难处转到了交谈的顺序。切换目录若成功，下一次查询应当看到新位置。若切换失败，客户程序得先读懂错误响应，才能决定下一步动作。

第五章先列出人能读懂的命令表，再逐步限定大小写、空格和行尾，随后分别给出两端的代码和状态图。后续章节把同样的问题带入字符编码、网页模板和远程过程调用。读者还可以比较一次请求配一次响应的服务与双方都能主动发消息的 WebSocket 连接。

## 核心脉络

- **消息结束**需要双方都能识别的标记。`DIR` 返回的清单每行列一个文件名，最后再送一个空行，接收方就能结束本轮读取。
- **状态归属**决定一次操作的影响范围。读切换目录的例子时，可以追问当前路径由谁保管，两个客户同时操作会怎样。
- **字符编码**决定一串字节怎样还原成文字。扩展只约定了基本英文字符的协议时，双方还要约定非英文文件名如何表示。
- **调用抽象**让远端操作看起来像本地函数。参数如何编码、结果如何返回和通信错误从何处报告，仍可逐项追踪。

## 独特价值与边界

这本书的长处是把应用协议从一张草拟的命令表推进到可运行的两端程序。目录服务刻意缩小了文件操作的范围，适合推演交互规则。若要给多用户提供完整文件服务，权限、会话隔离和并发语义还需单独设计。
