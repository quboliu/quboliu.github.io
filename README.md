# [![quboliu — Notes on software, tools, and ideas.](.github/assets/readme-cover.svg)](https://quboliu.github.io/)

**[进入博客 ↗](https://quboliu.github.io/)**　·　[English edition](https://quboliu.github.io/en/)　·　[订阅 RSS](https://quboliu.github.io/rss.xml)　·　[留言簿](https://quboliu.github.io/guestbook/)

这里是 quboliu 的个人技术博客，收录开发复盘、技术译文和随记。英文材料可以逐段对照阅读，也可以用页眉按钮切换到英文版。

## 从这里读起

| 想了解 | 推荐阅读 |
| --- | --- |
| 几个 Agent 怎样分工做一个游戏模组？ | [骑砍2五代mod开发实践：多agent协作复盘](https://quboliu.github.io/posts/0255/) |
| 一个 goroutine 怎样获得 CPU 和内存？ | [Go 调度器](https://quboliu.github.io/posts/0258/) → [Go 中的内存分配](https://quboliu.github.io/posts/0260/) |
| 线性一致性、可串行化和因果一致性是什么关系？ | [Jepsen 一致性模型地图](https://quboliu.github.io/posts/0198/) · [16 个模型的术语参考](https://quboliu.github.io/posts/0199/) |

[全部原创](https://quboliu.github.io/posts/)　/　[转载与译文](https://quboliu.github.io/reposts/)　/　[随记](https://quboliu.github.io/jottings/)　/　[人物档案](https://quboliu.github.io/paparazzi/)

## 本地运行

在仓库根目录运行以下命令即可启动本地预览，需要 Node.js 22.22.3 或更新版本。

```sh
npm ci
npm run dev
```

`npm run content:check` 核对文章格式与中英文稿是否同步。`npm run build` 依次执行内容检查、Astro 类型检查、静态构建和 Pagefind 搜索索引生成。

<details>
<summary><strong>写文章与随记</strong></summary>

文章与转载按编号存放在 `src/content/posts/NNNN/`。中文入口为 `index.md` 或 `index.mdx`，英文稿为同目录下的 `_en.md` 或 `_en.mdx`。两版共用图片和附件。

新随记从[随记模板](src/content/jottings/_template.md)开始，在同目录使用简短的英文文件名，例如 `first-snow.md`，并在 `src/content/jottings-en/` 创建同名英文稿。用 `pubDatetime` 记录时间，`title` 可选，`lang` 标记语言。随记按时间倒序展示，点击日期可取得单条链接。

核对两种语言后，将中文源文件的 SHA-256 写入英文稿的 `sourceDigest`，两版在同一次提交中更新。[双语排版规范](docs/bilingual-typography.md) · [仓库约定](AGENTS.md)

</details>

<details>
<summary><strong>发布与双站构建</strong></summary>

推送到 `main` 后，GitHub Actions 自动发布正式站。正式站与私有草稿站分别构建、分别生成搜索索引，最后合并静态产物。跨仓库读取使用 Actions Secret `MINDINDEX_DEPLOY_KEY` 保存的只读部署密钥，通用主题修改需同步检查两站。[部署工作流](.github/workflows/deploy.yml)

只刷新草稿预览时，先推送草稿仓库，再用以下命令触发正式站工作流。

```sh
gh workflow run deploy.yml --repo quboliu/quboliu.github.io --ref main
```

</details>
