# Stacks 书籍开篇卡片模板与写作规范

每本书在 `src/content/stacks/<workId>/` 下维护两份同步文件：

- `index.md`：中文主卡片
- `_en.md`：对应英文卡片（`sourceDigest` 为 `sha256sum index.md` 的 SHA-256）
- `cover.jpg`（或 `cover.png` / `cover.webp`，可选）：书籍封面图，在 `index.md` 中通过 `cover: "./cover.jpg"` 引用；缺失时自动回退为精装衬线体文字封面。

`workId` 必须与 `/home/xuntingmu/literature/collection/books/catalog.json` 中的 `id` 一致；`category` 必须取自 `src/data/stackCategories.ts` 的 12 个稳定分类 slug。

> 公开博客严禁写入本地文件系统或 NAS 挂载路径（如 `file:///share/literature/...` 或 `file:///Volumes/IronFleet/...`）。

## 1. 中文主卡片模板（`index.md`）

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
oneLiner: "<一句话核心定位：点明全书核心命题与视角，20–80 字>"
prerequisites: "<读懂本书的最低前置基础>"
readingApproach: "<建议读法：通读 / 专题查表 / 配合实验或论文>"
tags:
  - "<tag-1>"
  - "<tag-2>"
officialUrl: "https://..."
relatedPosts: []
---

## 核心摘要

第 1 段（问题意识与切入视角）：这本书试图解决什么根本认知障碍或工程难题？作者选择了什么抽象层次（数学第一性原理 / 系统实现 / 工程权衡 / 历史演化）？

第 2 段（论证主线与知识骨架）：全书如何从基础概念逐层推进到复杂系统或核心结论？各主要部分之间存在怎样的逻辑递进或张力关系？

第 3 段（方法论与组织特色）：作者依靠什么手段把问题讲透（形式化推导、真实系统解剖、可视化图解、配套实验或源码）？

## 核心脉络

- **核心支柱一**：用 1–2 句提炼思想模型或机制，不照抄目录标题。
- **核心支柱二**：……
- **核心支柱三**：……
- **核心支柱四**：……

## 独特价值与边界

放回同类经典书、论文或官方文档的坐标系中定位：为什么该读这本书而不是其他替代品？同时明确指出它刻意不覆盖的边界或时代局限。
```

## 2. 英文同步卡片模板（`_en.md`）

```markdown
---
title: "<Official Book Title>"
subtitle: "<Optional Subtitle>"
oneLiner: "<Single-sentence thesis and positioning>"
prerequisites: "<Minimum background assumed>"
readingApproach: "<Recommended reading strategy>"
sourceDigest: "<sha256sum index.md>"
---

## Extended Abstract

Paragraph 1 (Problem & Framing): ...

Paragraph 2 (Conceptual Arc): ...

Paragraph 3 (Methodology & Craft): ...

## Key Pillars

- **Pillar 1**: ...
- **Pillar 2**: ...
- **Pillar 3**: ...
- **Pillar 4**: ...

## Distinctive Value & Scope

Locate the book relative to peer texts, papers, or documentation, and state clearly what it leaves out of scope.
```

## 3. 排版与检查清单

- 中文正文全程使用直立字形，禁止使用 `*...*`、`_..._` 或 `<em>` 标记中文；强调使用**加粗**。
- 仅记录从原书或官方来源确证的作者、版次、年份与官网链接，不凭下载时间推断版次。
- 可随时运行 `node scripts/stacks-diff.mjs` 检查 `/home/xuntingmu/literature` 中尚未建卡的书籍。
- 提交前运行 `npm run content:check && npm run build`。
