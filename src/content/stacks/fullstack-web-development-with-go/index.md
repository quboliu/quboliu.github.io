---
workId: "fullstack-web-development-with-go"
title: "Full-Stack Web Development with Go"
subtitle: "Build your web applications quickly using the Go programming language and Vue.js"
authors:
  - "Nanik Tolaram"
  - "Nick Glynn"
publisher: "Packt Publishing"
year: 2023
edition: "First Edition"
category: "go"
addedDatetime: 2026-12-18T12:03:00+08:00
cover: "./cover.jpg"
oneLiner: "沿着一次浏览器请求串起 Vue 界面、Go 接口和数据库，再把应用送进自动化发布流程。"
prerequisites: "能编写简单的 Go 和 JavaScript 程序，了解 SQL 与 HTTP。"
readingApproach: "先跑通数据库查询和接口，再接入 Vue 页面，分别观察正常响应和会话失效时的行为。"
tags:
  - "go"
  - "web-development"
  - "vue"
  - "sqlc"
relatedPosts: []
---

## 核心摘要

用户打开一个需要登录的页面，浏览器先要决定能否进入这条路由。随后发出的请求到了服务器，后端也要决定能否交出数据。两处判断看起来重复，去掉任何一处，用户看到的界面或接口允许的操作就可能偏离预期。这类跨越浏览器和服务器的分工贯穿全书。

作者从数据库表和查询语句开始，用工具生成可供 Go 调用的代码。趁请求路径还短，先接上日志、指标和追踪。接着用服务端模板交付页面，再把数据访问拆成返回结构化结果的接口。等到单页应用接手渲染和导航，跨域请求、会话状态以及错误页面就有了具体的使用场景。

读者可以沿着同一次请求检查各层的约定。改动查询结果中的字段，重新生成类型，再看序列化后的名称能否被组件读到。最后几章把改动送进持续集成流程，用容器打包，讨论怎样在云端部署，以及如何通过功能开关控制新行为何时对用户生效。

## 核心脉络

- **查询生成**数据库结构和查询共同决定生成方法的参数与返回类型。表结构变动后重新生成代码，能让编译器指出部分受影响的调用。
- **请求追踪**日志留下单次事件，指标展示整体变化，追踪则把一次请求在不同环节花费的时间连起来。
- **导航守卫**前端可以在进入页面前引导用户登录，服务端仍需独立检查每次数据访问的权限。
- **功能开关**部署包含新逻辑的程序后，可以另选时机开放功能，也要测试开关关闭时的旧路径。

## 独特价值与边界

这本书的长处在于把相邻两层的接合处都展示出来。前端组件库和云端工具只选取了部分用法，复做时要对照所用版本检查配置和命令。
