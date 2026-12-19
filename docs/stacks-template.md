# Stacks 书籍详摘卡片模板与写作规范（v2 四段式）

每本书在 `src/content/stacks/<workId>/` 下维护两份同步文件：

- `index.md`：中文主卡片
- `_en.md`：对应英文卡片（`sourceDigest` 为 `sha256sum index.md` 的 SHA-256）
- `cover.jpg`（或 `cover.png` / `cover.webp`，可选）：书籍封面图，在 `index.md` 中通过 `cover: "./cover.jpg"` 引用；缺失时自动回退为精装衬线体文字封面。

`workId` 必须与 `/home/xuntingmu/literature/collection/books/catalog.json` 中的 `id` 一致；`category` 必须取自 `src/data/stackCategories.ts` 的 12 个稳定分类 slug。

> 公开博客严禁写入本地文件系统或 NAS 挂载路径（如 `file:///share/literature/...` 或 `file:///Volumes/IronFleet/...`）。

## 1. 四板块命名与结构设计

浮窗详情页与独立书页按以下固定顺序排列四个板块（界面自动附带 `01–04` 编号与顶部快速跳转条）：

| 编号 | 中文标题 | 英文标题 | 列表形态 | 写作目标 |
|---|---|---|---|---|
| 01 | `## 全书摘要` | `## Book Abstract` | 2–3 段正文 | 问题意识、抽象层次、全书主线、方法论与适用边界（260–420 汉字 / 180–300 英文词） |
| 02 | `## 思维视角` | `## Mental Models` | 3–5 条无序列表（`- **视角名**：...`） | 作者剖析该领域的核心思考框架、抽象视角与工程/学术世界观（浮窗渲染为双栏细线卡片） |
| 03 | `## 核心论断` | `## Core Theses` | 4–6 条无序列表（`- **论断名**：...`） | 全书最重要的理论命题、核心结论、规律与关键权衡判断（浮窗渲染为单栏编号论断条目） |
| 04 | `## 逐章导览` | `## Chapter Guide` | 有序列表（`1. **第 X 章 标题**：...`） | 严格对照原书真实目录，逐章（或按真实 Part/节）用 1–2 句凝练概括每章解决的问题与核心内容 |

## 2. 中文主卡片模板（`index.md`）

```markdown
---
workId: "<catalog-id>"
title: "<原版正式书名>"
titleZh: "<中文译名（外文书可选）>"
subtitle: "<副标题（可选）>"
authors:
  - "<Author 1>"
publisher: "<出版方（仅填确证信息，可选）>"
year: 2024
edition: "<版次或版本号（可选）>"
category: "<12 个稳定分类 slug 之一>"
addedDatetime: 2026-12-18T10:00:00+08:00
cover: "./cover.jpg"
oneLiner: "<一句话核心定位：点明全书核心命题与视角，20–80 字>"
prerequisites: "<读懂本书的最低前置基础>"
readingApproach: "<建议读法：通读 / 专题查表 / 配合实验或论文>"
tags:
  - "<tag-1>"
  - "<tag-2>"
officialUrl: "https://..."
relatedPosts: []
---

## 全书摘要

第 1 段（问题意识与抽象层次）：这本书试图解决什么根本认知障碍或工程难题？作者选择了什么抽象层次切入？

第 2 段（全书主线与方法论）：全书如何从底层概念推进到复杂系统或核心结论？依靠哪些手段把问题讲透？

第 3 段（独特价值与边界）：放回同类著作或论文坐标系中的位置，以及它刻意不覆盖的边界或时代局限。

## 思维视角

- **核心视角一**：提炼作者看待该领域的底层心智模型或抽象方法（1–2 句，不照抄目录）。
- **核心视角二**：……
- **核心视角三**：……
- **核心视角四**：……

## 核心论断

- **关键论断一**：用可独立引用的陈述句凝练全书重要结论、原理或工程权衡（1–2 句）。
- **关键论断二**：……
- **关键论断三**：……
- **关键论断四**：……
- **关键论断五**：……

## 逐章导览

1. **第 1 章 章节原名**：用 1–2 句交代本章要解决的核心问题、关键机制与承上启下的作用。
2. **第 2 章 章节原名**：……
3. **第 3 章 章节原名**：……
```

## 3. 英文同步卡片模板（`_en.md`）

```markdown
---
title: "<Official Book Title>"
subtitle: "<Optional Subtitle>"
oneLiner: "<Single-sentence thesis and positioning>"
prerequisites: "<Minimum background assumed>"
readingApproach: "<Recommended reading strategy>"
sourceDigest: "<sha256sum index.md>"
---

## Book Abstract

Paragraph 1 (Problem & Framing): ...

Paragraph 2 (Conceptual Arc & Craft): ...

Paragraph 3 (Distinctive Value & Scope): ...

## Mental Models

- **Model 1**: ...
- **Model 2**: ...
- **Model 3**: ...
- **Model 4**: ...

## Core Theses

- **Thesis 1**: ...
- **Thesis 2**: ...
- **Thesis 3**: ...
- **Thesis 4**: ...
- **Thesis 5**: ...

## Chapter Guide

1. **Chapter 1 — Original Title**: ...
2. **Chapter 2 — Original Title**: ...
3. **Chapter 3 — Original Title**: ...
```

## 4. 排版与核验规则

- **严禁编造章节**：`逐章导览` 必须直接核对 `/home/xuntingmu/literature/collection/books/<category>/<workId>/` 下的真实 PDF 目录（`pymupdf` `get_toc()` 或目录页）、EPUB 目录（`toc.ncx` / `nav.xhtml`）或关联 `desk/books/` 文档。若原书章节极多（如超过 35 章的 Cookbook/习题册/速查手册），可按原书真实「Part / 篇 / 专题分组」条目呈现（保留每组的真实章号范围，例如 `1. **第 1 篇（第 1–4 章）主题**：...`）；若为无分章的论文、学位论文或演讲稿，则按其真实的一级节（Section）逐节列出。
- **中英文逐章条目数必须严格一致**：中文 `## 逐章导览` 与英文 `## Chapter Guide` 的编号条目数量必须一一对应。
- **保留全部既有 frontmatter 与封面**：改造正文时不要删改已核实的 `workId`、`cover`、`year`、`authors`、`category`、`addedDatetime` 等字段，也不要改动 `cover.jpg`。
- **直立中文**：中文正文（含全部四节）禁止使用 `*...*`、`_..._` 或 `<em>`；强调统一使用**加粗**。
- **同步校验**：更新 `index.md` 后必须用 `sha256sum index.md` 同步 `_en.md` 中的 `sourceDigest`，提交前运行 `npm run content:check && npm run build`。
