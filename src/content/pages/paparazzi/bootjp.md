---
title: "bootjp · 上田義明"
description: "从低延迟 KVS 和分布式 DNS 缓存，到用 Go 实现 Raft、检验两阶段提交及讲解云原生数据库。按时间追踪论文、代码、文章和演讲。"
subjectName: "Yoshiaki Ueda / 上田義明（bootjp）"
paparazziTier: "star"
avatarCandidates:
  - url: "https://avatars.githubusercontent.com/u/1306365?v=4"
    source: "GitHub"
    profileUrl: "https://github.com/bootjp"
---

## 〇、线索、身份与快照

bootjp 是上田義明（Yoshiaki Ueda）。他的 GitHub 资料以英文姓名署名并指向个人站，Platform Engineering Kaigi 在同一场演讲的讲者栏并列使用英文姓名和账号，信息处理学会（IPSJ）的论文书目则保留了日文姓名。会议资料将他列为 hacomono 的分布式系统 Principal Engineer，个人主页同时列出独立研究工作。[个人主页（日文）](https://about.bootjp.me/) · [英文履历](https://about.bootjp.me/en/) · [GitHub](https://github.com/bootjp) · [讲者资料](https://www.cnia.io/pek2025/sessions/e11d6f4d-eccf-47c5-95e9-f2664f5ab0c4/) · [IPSJ 书目](https://ipsj.ixsq.nii.ac.jp/records/205003)

这份档案从他的双语主页、两个 Hatena 博客和 `elastickv` 仓库出发，收录截至 **2026-12-09** 的代表作品，核验于 **2026-12-10**。主博客的两页归档列出 41 项，Memo 归档列出 13 项。下文选取能说明技术路线的作品，并用论文、代码、演讲版本和企业署名区分同一工作的不同记录。[主博客归档](https://bootjp.me/archive) · [归档第二页](https://bootjp.me/archive?page=2) · [Memo 归档](https://memo.bootjp.me/archive)

**本站第三档「明星创作者」。** 低延迟 KVS 论文、带完整实现的 Raft 教材与持续开发的 elastickv，是三项可以分别核验的代表作。专业受众的连续性体现在两个地方：2025、2026 两届 DB Tech Showcase 都有他的数据库讲义；他共同组织的分布式系统集会则留下了跨场次的讲者记录、幻灯片和录像。个人 Speaker Deck 上，Raft 讲义在核验时显示约 4.1 千次浏览，Aurora Serverless 讲义约 2.1 千次。这些是页面浏览量；持续参与的依据来自跨年的会议和集会记录。[研究与教材目录](https://about.bootjp.me/en/publications/) · [elastickv](https://github.com/bootjp/elastickv) · [个人讲义](https://speakerdeck.com/bootjp) · [分布式系统集会](https://vrc-ta-hub.com/community/50/)

## 一、低延迟分发与 DNS：哪些同步可以省掉

- **2020-02-20 · IPSJ 第 82 届全国大会。** 上田義明与碓井利宣合著《面向个性化内容分发的低延迟分布式 KVS 构建》，见论文集第 87–88 页。读这篇短文时值得盯住“一致性是从谁的视角观察的”：若目标是保证同一客户端看到的读写顺序，节点间的数据同步就有压缩空间。作者同年 12 月又写了一篇较长的日文解说。[学会书目与论文](https://ipsj.ixsq.nii.ac.jp/records/205003) · [2020-12-22 作者解说](https://bootjp.me/2020/12/22/%E5%9F%B7%E7%AD%86%E8%AB%96%E6%96%87%E3%81%AE%E8%A7%A3%E8%AA%AC%E3%83%91%E3%83%BC%E3%82%BD%E3%83%8A%E3%83%A9%E3%82%A4%E3%82%BA%E3%81%95%E3%82%8C%E3%81%9F%E3%82%B3%E3%83%B3%E3%83%86%E3%83%B3%E3%83%84/)
- **2021-09-30 / 2021-11-02 · 两个 DNS 仓库。** 按建库日期，先有用于实验的转发与缓存服务器 `simpleDNS`，再有 CoreDNS 插件 `dcache`。后者在各节点内存中保存解析结果，用 Redis Pub/Sub 异步传递记录，让本地查询能够受益于别的节点已经完成的解析。[simpleDNS](https://github.com/bootjp/simpleDNS) · [dcache](https://github.com/bootjp/dcache)
- **2022-03-05 · IPSJ 第 84 届全国大会。** DNS 论文把上面的想法变成可比较的实验。作者把异步共享方案与各节点独立缓存、访问共享缓存、使用缓存转发器等方案对照，观察命中率与响应时间。作者的论文目录将这两项大会成果列为国内无同行评审论文；第 84 届大会的学生奖励名录列有上田義明。[作者存档 PDF](https://st.bootjp.me/dcache.pdf) · [发表记录](https://about.bootjp.me/en/publications/) · [IPSJ 大会学生奖励名单](https://www.ipsj.or.jp/award/taikaigakusei.html#hdg5)
- **2025-04-17 · cloudflare-gslb 建库。** 在 Cloudflare DNS 记录上实现健康检查与自动故障切换。与 `dcache` 对读可以区分两个问题：一次解析从哪里取结果，以及后端失效时域名应指向哪里。[cloudflare-gslb](https://github.com/bootjp/cloudflare-gslb)

### 首发日期未列的服务

另有一项个人运营的图片分发服务 **resize.gg**。作者在履历中说明它为 VRChat 场景提供图片缩放和 CDN 分发，公开材料未给出首发日。[服务](https://resize.gg/) · [作者的项目说明](https://about.bootjp.me/en/projects/creations/)

## 二、从一致性模型到可恢复的键值存储

- **2020-03-13 / 2020-10-05 · Supership 内部分享的公开稿。** 前一篇讲客户端中心一致性与数据中心一致性怎样改变读取语义；后一篇以 RedisRaft 为例，看 Raft 复制和 Redis Cluster 的设计分别给一致性、延迟带来什么。两篇的 note 正文都交代了分享来源。[客户端中心一致性](https://note.com/bootjp/n/nd1d4a456f99f) · [RedisRaft 与 Raft](https://note.com/bootjp/n/n86e6c917c733)
- **2022-01-23 / 2022-05-22 / 2022-10-01 · 数据模型。** 主博客讨论关系数据库与 KVS 在键设计上的差别；Zenn 的一则 Scrap 整理对象存储的一致性模型；随后的一篇 Zenn 文章逐项辨析一份 NoSQL 入门材料中的表述。[键设计](https://bootjp.me/2022/key_design_differences_between_rdb_and_kvs/) · [对象存储笔记](https://zenn.dev/bootjp/scraps/62ebf04c18fc23) · [NoSQL 辨析](https://zenn.dev/bootjp/articles/0aa8ba85d14ad3)
- **2023-11-27 · elastickv 建库。** 这是作者持续开发的实验性分布式 KVS。etcd/raft 负责复制，Pebble 负责持久化，多个 Raft 组之间还需要请求路由。仓库提供 Redis、DynamoDB、S3 的部分兼容接口及 FUSE 文件系统。要研究事务与迁移，可从 README 进入设计文档，再沿 PR 查看测试和变更。[仓库](https://github.com/bootjp/elastickv) · [设计文档](https://github.com/bootjp/elastickv/tree/main/docs)
- **2024 · 技术书典 16。** 《用 Go 动手构建基于 Raft 的 Redis 兼容 KVS》从 RESP 的 GET、SET、DEL 入手，再让读者实现状态机的 Apply、Snapshot 与 Restore，并在三节点环境验证请求重定向。配套库 `go-kvlib` 于 03-24 建库，完整示例 `create-raft-redis` 于 04-30 建库。教材使用 HashiCorp Raft；阅读 `elastickv` 时要换到 etcd/raft 的接口和实现。[书目](https://techbookfest.org/product/nvCYxrw1szsgJThN9HQTyd) · [go-kvlib](https://github.com/bootjp/go-kvlib) · [create-raft-redis](https://github.com/bootjp/create-raft-redis)
- **2026-06-20 / 2026-07-05 · 设计取舍与 etcd。** 一篇从“设计时决定放弃什么”谈起，另一篇把奇数节点的惯例拆开来问：三节点与四节点各需要几票、各能容忍几台失效，多添一个节点究竟改变了什么？[系统设计](https://bootjp.me/2026/06/20/%E8%A8%AD%E8%A8%88%E3%81%99%E3%82%8B%E3%81%A8%E3%81%AF%E3%80%81%E4%BD%95%E3%82%92%E8%AB%A6%E3%82%81%E3%82%8B%E3%81%8B%E3%82%92%E6%B1%BA%E3%82%81%E3%82%8B%E3%81%93%E3%81%A8) · [etcd、奇数节点与脑裂](https://bootjp.me/2026/07/05/etcd_%E3%82%92%E5%A5%87%E6%95%B0%E5%8F%B0%E3%81%AB%E3%81%99%E3%82%8B%E7%90%86%E7%94%B1%E3%81%AF%E3%80%8C%E3%82%B9%E3%83%97%E3%83%AA%E3%83%83%E3%83%88%E3%83%96%E3%83%AC%E3%82%A4%E3%83%B3%E5%AF%BE%E7%AD%96%E3%80%8D)
- **2026-12-04 至 2026-12-08 · elastickv 的开发记录。** PR #1607 处理 Pebble 的 MVCC 压实被中断后如何继续；#1627 调整事务暂停故障测试的超时，使失败现场来得及保存日志；#1628 改进有序扫描，跳过已处理的 MVCC 版本。三项记录分别给出了恢复路径、测试证据和读取成本的实际切口。[#1607](https://github.com/bootjp/elastickv/pull/1607) · [#1627](https://github.com/bootjp/elastickv/pull/1627) · [#1628](https://github.com/bootjp/elastickv/pull/1628)
- **2026-12-09 · 两阶段提交。** 作者先设定一个故障：被认为已停机的协调者其实还在运行。如果替代它的协调者也有权作决定，参与者以什么记录为准？文章用这个问题区分“事务暂时无法推进”和“两个参与者得到相反决定”，再对照 Spanner、TiDB、CockroachDB 与 ScalarDB 的做法。[主博客原文](https://bootjp.me/2026/12/09/broken-and-safe-2pc)

### 在研课题（首发日期未列）

作者在主页分别披露了 LSM-tree 块缓存优化和 leader lease 安全性两个研究方向。前者在一次国际会议投稿后准备重投；后者研究进程停顿、内核挂起对租约安全性的影响，论文仍在撰写。上面的 PR 可用于阅读工程实践，发表状态则以作者的研究目录为准。[研究履历](https://about.bootjp.me/en/) · [发表目录](https://about.bootjp.me/en/publications/)

## 三、生产工程：从日志转发到事件总线

- **2018-11-22 · Fluentd 上游贡献。** bootjp 提交的 PR 为 `out_forward` 增加启动时的连接检查。合并记录提供了比履历描述更直接的作者与日期证据。[Fluentd PR #2184](https://github.com/fluent/fluentd/pull/2184)
- **2019-07-30 / 2019-09-26 · Supership 的两份分享。** 一篇说明用 tmpfs 加速磁盘 I/O 的收益和限制；另一篇记录日志转发基础设施迁入 Docker 的过程。和上一节的两篇一致性文章、下一条 Jenkins 文章合起来，note 上可逐篇核验五份内部学习会的公开稿。[tmpfs 与磁盘 I/O](https://note.com/bootjp/n/ndf0e2ceecfee) · [日志转发基础设施迁移](https://note.com/bootjp/n/n29149b9efa52)
- **2021-01-05 / 2021-03-30 · Jenkins 告警。** 先有检测作业连续失败的工具，再有解释为什么错误通知会被淹没的文章。两者放在一起可以看到“可重试的偶发错误”如何转化为具体的告警条件。[检测工具](https://github.com/bootjp/jenkins_consecutive_fail_detector) · [note 文章](https://note.com/bootjp/n/n85298c8957b4)
- **2022-05-19 至 2023-01-19 · 小型工程资料。** Gist 收录了作者自用的设计文档模板和 Go 哈希基准；同年 11 月建库的 Echo 中间件实现按路径认证；次年他在 Zenn 写下用 Terraform 管理 Proxmox LXC 的操作记录。[设计文档模板](https://gist.github.com/bootjp/58a4ffdd2fc72ad873fa68bc84ced126) · [哈希基准](https://gist.github.com/bootjp/7ab7b55d2e592d65b78bce8bc263cb5f) · [Echo 中间件](https://github.com/bootjp/echo_middleware_path_auth) · [Proxmox 与 Terraform](https://zenn.dev/bootjp/articles/692e8058e346b6)
- **2024-12-18 · 分布式时钟。** 2024 年 9 月入职 hacomono 后，bootjp 在公司技术博客对照 Spanner、TiDB 与 CockroachDB，讨论各节点时钟不一致时怎样建立事务顺序。[hacomono 原文](https://techblog.hacomono.jp/entry/2024/12/18/000000)
- **2025-06-03 · Redis 队列。** 从 worker 已取走消息却在处理完成前崩溃的窗口，解释消息为什么会丢失，以及可见性超时如何为恢复保留机会。[hacomono 原文](https://techblog.hacomono.jp/entry/2025/06/03/110000)
- **2025-09-18 · Platform Engineering Kaigi 讲义。** 发送方与接收方怎样独立部署，又怎样防止一方先改变消息结构、另一方无法消费？这场演讲展示了 hacomono 的 Protocol Buffers 契约、CI 兼容性检查和事件校验。[会议记录](https://www.cnia.io/pek2025/sessions/e11d6f4d-eccf-47c5-95e9-f2664f5ab0c4/) · [公司账号上的讲义](https://speakerdeck.com/hacomono/building-an-event-bus-for-schema-driven-development-in-a-loosely-coupled-architecture)
- **2025-12-12 · 存算分离。** 从云数据库为何分离计算与存储切入，讨论日志、写入路径与独立扩容之间的联系。[hacomono 原文](https://techblog.hacomono.jp/entry/2025/12/12/000000)
- **2026-04-07 · 工程采用记录。** FitFits 工程师和田撰文说明门店及预约信息怎样通过异步处理跨服务传递。bootjp 在履历中将此文列为平台采用的案例。读完他的设计讲义，可以在同事的记录中看到业务侧怎样使用这套机制。[和田的案例](https://techblog.hacomono.jp/entry/2026/04/07/110000) · [bootjp 的履历](https://about.bootjp.me/en/)

## 四、从 Memo 读到会议现场

下列日期取自文章发布日期、讲义公开日期或会议日程。把笔记和后来的讲义并读，可以看到同一份研究如何从个人阅读变成面向工程师的讲解。

- **2020-05-22 · 个人讲义。** 作者将自己的低延迟分布式 KVS 工作整理成面向 VA 学术社区的讲义。[个人 Speaker Deck](https://speakerdeck.com/bootjp/vaakademiayong-pasonaraizusaretakontentupei-xin-notamenodi-chi-yan-fen-san-kvsnogou-zhu)
- **2024-03-02 至 03-24 · 三份论文笔记。** 先读 Akamai 的 AdaptSize，研究哪些对象适合进入内存缓存；再读 PolarFS 如何用共识支持云存储；最后读 Monarch 如何以分布式内存数据库支撑大规模监控。[AdaptSize](https://memo.bootjp.me/entry/2024/03/02/173043) · [PolarFS](https://memo.bootjp.me/entry/2024/03/23/200846) · [Monarch](https://memo.bootjp.me/entry/2024/03/24/142601)
- **2024-06-07 / 06-13 / 11-17 · 个人讲义。** 三份材料分别从 Spanner 为何需要原子钟、Raft 的选主与复制、个性化分发 KVS 的 VRChat 版讲解入手。[Spanner 与时钟](https://speakerdeck.com/bootjp/why-did-spanner-need-an-atomic-clock-or-why-could-spanner-clone-not-be-needed) · [Raft 的长处与限制](https://speakerdeck.com/bootjp/what-is-raft-strengths-and-weaknesses-based-on-its-mechanism) · [低延迟 KVS 的 VRChat 版](https://speakerdeck.com/bootjp/building-a-low-latency-distributed-kvs-for-personalized-content-delivery-vrchat-ver)
- **2025-05-04 · Aurora Serverless。** Memo 从数据库工作负载如何分配、迁移资源入手，整理 Aurora Serverless 到 v2 的设计变化。[阅读笔记](https://memo.bootjp.me/entry/2025/05/04/190703)
- **2025-07-10 / 07-26 · 数据库会议与社区分享。** DB Tech Showcase 的 Raft 讲义挂在 hacomono 账号下；两周后，分布式系统集会记录了 bootjp 对队列设计与数据丢失的分享。[DB Tech Showcase 讲义](https://speakerdeck.com/hacomono/the-mechanism-behind-newsql-and-distributed-databases-raft-understanding-and-learning-the-mechanism-strengths-and-weaknesses) · [集会记录](https://vrc-ta-hub.com/event/detail/426/)
- **2025-08-03 / 11-03 · MemoryDB 与缓存。** 先有 MemoryDB 论文阅读笔记，随后个人 Speaker Deck 同日公开 MemoryDB 和 AdaptSize 两份讲义。[MemoryDB 笔记](https://memo.bootjp.me/entry/2025/08/03/214937) · [MemoryDB 讲义](https://speakerdeck.com/bootjp/awss-durable-redis-compatible-kvs-memorydb) · [AdaptSize 讲义](https://speakerdeck.com/bootjp/adaptsize-how-akamai-cache-efficiency-is-supported-cd1c1de4-ea48-496a-8ff9-cd404e079bc9)
- **2025-12-20 · 分布式系统集会。** bootjp 是该 VRChat 学习社区的组织者之一。这场 Aurora Serverless 分享有约 30 分钟的录像，活动页同时提供讲义和社区 Discord。这里的录像可按场次追踪。[活动与录像](https://vrc-ta-hub.com/event/detail/528/) · [Aurora 讲义](https://speakerdeck.com/bootjp/understanding-the-challenges-and-insights-of-moving-from-aurora-serverless-to-aurora-serverless-v2-from-a-paper) · [组织者与历次活动](https://vrc-ta-hub.com/community/50/)
- **2026-03-13 · Database Engineering Meetup #9。** NewSQL 讲义把 WAL 应用、存算分离、Multi-Raft、leader lease 和混合逻辑时钟放到同一场架构讨论中。[hacomono Speaker Deck](https://speakerdeck.com/hacomono/newsql-scalable-architecture-with-storage-disaggregation-and-distributed-consensus)
- **2026-05-14 / 11-06 · 云原生数据库架构的两个版本。** 五月 Cloud Native Kaigi 的会议页提供讲者资料和回放。十一月 DB Tech Showcase 使用同题更新版讲义，发布在企业账号。检索这一主题时可以从同一处找到两个版本。[五月会议与录像](https://kaigi.cloudnativedays.jp/sessions/2859/) · [五月讲义](https://speakerdeck.com/hacomono/how-cloud-native-databases-overcame-their-constraints) · [十一月讲义](https://speakerdeck.com/hacomono/how-cloud-native-databases-overcame-their-constraints-ver-tbts2026) · [DB Tech Showcase 2026](https://www.db-tech-showcase.com/2026/)

## 五、追踪入口

| 想追踪的内容 | 从哪里看 |
| --- | --- |
| 研究方向、发表状态和新版教材 | [日文主页](https://about.bootjp.me/)与[英文发表目录](https://about.bootjp.me/en/publications/)；学术署名可用 [ORCID](https://orcid.org/0009-0003-4493-9626) 核对。书籍版本优先看[技术书典](https://techbookfest.org/product/nvCYxrw1szsgJThN9HQTyd)，另有 [BOOTH 商品页](https://bootjp.booth.pm/items/5850168)。 |
| 长文与读论文的过程 | 主博客刊载独立技术文章，Memo 同时收论文笔记与 Linux、Go、Nginx 随手记。两者可分别订阅：[主博客 Feed](https://bootjp.me/feed) · [Memo Feed](https://memo.bootjp.me/feed)。 |
| 代码、实验与小工具 | [elastickv](https://github.com/bootjp/elastickv) 看设计、合并记录与故障测试；[GitHub](https://github.com/bootjp) 查其他仓库；[Gist](https://gist.github.com/bootjp) 查单文件实验和模板。 |
| 本人发文与企业材料 | [note](https://note.com/bootjp) 保存五份早期内部分享；[Zenn](https://zenn.dev/bootjp) 收文章及 Scrap；[hacomono TECH BLOG](https://techblog.hacomono.jp/) 逐篇核对署名。 |
| 演讲与活动 | [个人 Speaker Deck](https://speakerdeck.com/bootjp) 与 [hacomono Speaker Deck](https://speakerdeck.com/hacomono) 分开追踪。集会排期、录像、VRChat 与 Discord 入口以[社区活动页](https://vrc-ta-hub.com/community/50/)为准。作者的[演讲目录](https://about.bootjp.me/en/publications/)也列有 Connpass。 |
| 公开职业资料与动态 | [Wantedly](https://www.wantedly.com/id/bootjp) 可补较早履历，[Keybase](https://keybase.io/bootjp) 可交叉核对公开账号，[Misskey](https://misskey.bootjp.me/@bootjp) 为作者的公开动态入口。X 和 LinkedIn 可从 [GitHub 公开资料](https://github.com/bootjp) 进入。 |

**覆盖边界。** 作品时间线收录可归属到 bootjp 的技术材料。仓库日期取创建记录；论文取书目日期；个人 Speaker Deck 可见七份讲义，企业账号仅纳入作者目录或会议页可交叉确认的作品。[Qiita 资料](https://qiita.com/bootjp)回链至同一 GitHub 和个人博客，作为账号入口收录。X、LinkedIn 和社区聊天记录未做全量归档。商店展示状态、仓库总数和 Gist 数量会变化，未用它们衡量作品影响。
