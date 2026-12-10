---
title: "bootjp · 上田義明"
description: "上田義明（bootjp）的公开专业作品目录，从手写社交网站、低延迟 KVS 和分布式 DNS 缓存，到 Raft 教材、云数据库讲义与开源协作。"
subjectName: "Yoshiaki Ueda / 上田義明（bootjp）"
paparazziTier: "star"
avatarCandidates:
  - url: "https://avatars.githubusercontent.com/u/1306365?v=4"
    source: "GitHub"
    profileUrl: "https://github.com/bootjp"
---

## 〇、线索、身份与快照

从个人博客里那篇比较 Spanner、TiDB 与两阶段提交的文章，可以一路找到两篇低延迟系统论文、各自的实验代码，以及作者后来写给工程师的 Raft 教材。论文书目使用的日文姓名是**上田義明**。GitHub 和 Platform Engineering Kaigi 的讲者页将 **Yoshiaki Ueda** 与 **bootjp** 对应起来。个人履历列其为 hacomono 的分布式系统 Principal Engineer，同时从事独立研究。[日文主页](https://about.bootjp.me/) · [英文履历](https://about.bootjp.me/en/) · [GitHub](https://github.com/bootjp) · [讲者资料](https://www.cnia.io/pek2025/sessions/e11d6f4d-eccf-47c5-95e9-f2664f5ab0c4/) · [IPSJ 书目](https://ipsj.ixsq.nii.ac.jp/records/205003)

**第三档「明星创作者」**。两篇 IPSJ 大会论文各有可检查的研究实现，Raft 技术书有配套库、完整示例和作者勘误。DB Tech Showcase 2025 与 2026 的署名讲义、跨场次的分布式系统集会记录，也留下了面向同一专业读者群持续讲解的证据。[作者发表目录](https://about.bootjp.me/en/publications/) · [技术书典](https://techbookfest.org/product/nvCYxrw1szsgJThN9HQTyd) · [分布式系统集会](https://vrc-ta-hub.com/community/50/)

### 查到哪些作品

作品截至 **2026-12-09**，归档与来源核验于 **2026-12-10**。数字按各平台的记录单位分别计算。

| 来源 | 可核对的范围 |
| --- | --- |
| 两个 Hatena 博客 | 主博客两页归档共 41 篇，以下逐篇列出其中 33 篇专业文章。Memo 的 13 篇全部收录。另从主站站点地图找出归档之外的教材勘误与服务说明；DNS PDF 中转页并入同一论文。 |
| note、Zenn 与公司博客 | note 作者页全部 5 篇都是 Supership 内部学习会的公开稿。Zenn 有 2 篇文章、1 条 Scrap。hacomono 站内检索与正文署名确认 3 篇公司文章。Qiita 作者页和文章接口未列出本人站内文章。 |
| 论文、书籍、讲义 | 作者列出 2 篇国内无同行评审的 IPSJ 大会论文、1 本技术书。个人 Speaker Deck 有 7 份讲义，另有 5 份企业账号讲义可交叉确认讲者。同题演讲保留实际公开的不同版本，会议页、文章报道与录像附在对应条目。 |
| 个人 GitHub 与 Gist | 全部分页返回 199 个公开仓库，其中 117 个标为 fork。在余下 82 个中逐项辨认，有独立实现或技术实验且适合直接查阅的 61 个列入目录。Gist 列表有 50 项，其中 23 项可核实为作者自己的公开技术片段。 |
| 组织与上游 | iguagile 和 vrc-plugin 两个组织共有 12 个公开仓库，均可核对到 bootjp 的提交。另按项目列出 33 个其他上游仓库中的 81 条已合并贡献。组织仓库按组件收录，上游补丁按原仓库归属。 |

仓库按 GitHub 的 UTC 建库日排列，Gist 按创建日，上游贡献按合并日。文章取平台展示的出版日，讲义优先标明场次或公开日期。商店、活动、代码与勘误可能对应同一作品，不能把上表各行相加当成独立作品总数。博客以双方归档和站点地图交叉核对，GitHub 的 fork 标记还须结合 README、代码树与上游署名辨认。[主博客第一页](https://bootjp.me/archive) · [第二页](https://bootjp.me/archive?page=2) · [站点地图](https://bootjp.me/sitemap.xml) · [Memo 归档](https://memo.bootjp.me/archive) · [GitHub 仓库目录](https://github.com/bootjp?tab=repositories)

### 两个博客的年度索引

| 年份 | 主博客全部归档 | 本目录收录的主博客文章 | Memo 文章 |
| ---: | ---: | ---: | ---: |
| 2014 | 1 | 0 | 0 |
| 2015 | 7 | 6 | 0 |
| 2016 | 5 | 5 | 0 |
| 2017 | 1 | 0 | 0 |
| 2018 | 9 | 7 | 0 |
| 2019 | 7 | 4 | 0 |
| 2020 | 2 | 2 | 0 |
| 2021 | 1 | 1 | 0 |
| 2022 | 1 | 1 | 0 |
| 2023 | 3 | 3 | 0 |
| 2024 | 0 | 0 | 11 |
| 2025 | 0 | 0 | 2 |
| 2026 | 4 | 4 | 0 |
| **合计** | **41** | **33** | **13** |

2014–2018 年的代码和写作多围绕 Web 前端、容器及 Smoocy。2019 年的个性化分发 KVS 和 2021 年的 CoreDNS 插件把研究问题落实成可以运行的系统。2024 年以后，Memo 上的论文阅读与两处 Speaker Deck 的会议讲义可以成对查阅，例如 AdaptSize、MemoryDB 和 Aurora Serverless。

## 一、数据系统、缓存与分布式研究

论文与实验按各自公开日期排列。寻找 DNS 研究的实现，可连读 simpleDNS、dcache 和 dcache_evaluation；寻找 Raft 的教学实现，可从教材页进入 go-kvlib 与 create-raft-redis。

- **2018-02-14** · 主博客 · [为 AWS S3 的对象键命名时要留意什么](https://bootjp.me/2018/02/14/aws-s3%E3%81%A7%E3%82%AA%E3%83%96%E3%82%B8%E3%82%A7%E3%82%AF%E3%83%88%E3%82%AD%E3%83%BC%E3%81%AE%E5%91%BD%E5%90%8D%E3%81%AB%E6%B0%97%E3%82%92%E3%81%A4%E3%81%91%E3%82%8B%E8%A9%B1/)
- **2019-03-22** · Gist · [Go 中 UUID 的字符串与二进制表示基准](https://gist.github.com/bootjp/5b05b2082eba61c1c534aef9555dd7ec)
- **2019-03-30** · GitHub · [collision_experiment_uuidv4](https://github.com/bootjp/collision_experiment_uuidv4)。比较 UUID v4 的碰撞与存储，是同年博客实验的代码。
- **2019-03-31** · 主博客 · [UUID v4 碰撞实验](https://bootjp.me/2019/03/31/uuid-v4%E3%81%AE%E8%A1%9D%E7%AA%81%E5%AE%9F%E9%A8%93%E3%82%92%E3%81%97%E3%81%9F%E8%A9%B1/)
- **2019-10-25** · GitHub · [turbo-ubiquitous-store](https://github.com/bootjp/turbo-ubiquitous-store)。个性化分发 KVS 论文的原型，仓库同时保存负载生成和评估代码。
- **2020-02-20** · IPSJ 论文 · [用于个性化内容分发的低延迟分布式 KVS](https://ipsj.ixsq.nii.ac.jp/records/205003)。上田義明与碓井利宣合著，第 82 届全国大会论文集，第 87–88 页。
- **2020-03-13** · note · Supership · [从客户端视角理解一致性](https://note.com/bootjp/n/nd1d4a456f99f)
- **2020-03-29** · GitHub · [congenial_computable_cache](https://github.com/bootjp/congenial_computable_cache)。把 JavaScript 缓存生成逻辑放进服务器的可编程 Web 缓存原型。
- **2020-07-01** · GitHub · [verification_redis_raft](https://github.com/bootjp/verification_redis_raft)。用于验证 RedisRaft 行为的 Docker 实验环境。
- **2020-07-09** · GitHub · [redis_cluster_docker_compose](https://github.com/bootjp/redis_cluster_docker_compose)。使用 Docker Compose 搭建 Redis Cluster。
- **2020-10-05** · note · Supership · [RedisRaft、Redis Cluster 与 Raft](https://note.com/bootjp/n/n86e6c917c733)
- **2020-10-19** · GitHub · [ipc-pubsub-protobuf](https://github.com/bootjp/ipc-pubsub-protobuf)。基于 Protocol Buffers 的进程间发布订阅实验。
- **2020-12-06** · GitHub · [grpc-pubsub-broker](https://github.com/bootjp/grpc-pubsub-broker)。用 gRPC 开发的发布订阅代理。
- **2020-12-22** · 主博客 · [作者解说：用于个性化内容分发的低延迟分布式 KVS](https://bootjp.me/2020/12/22/%E5%9F%B7%E7%AD%86%E8%AB%96%E6%96%87%E3%81%AE%E8%A7%A3%E8%AA%AC%E3%83%91%E3%83%BC%E3%82%BD%E3%83%8A%E3%83%A9%E3%82%A4%E3%82%BA%E3%81%95%E3%82%8C%E3%81%9F%E3%82%B3%E3%83%B3%E3%83%86%E3%83%B3%E3%83%84/)。作者从单个客户端观察到的顺序出发，解释为什么某些跨节点同步可以省去。
- **2021-09-30** · GitHub · [simpleDNS](https://github.com/bootjp/simpleDNS)。DNS 转发与缓存服务器原型。
- **2021-11-02** · GitHub · [dcache](https://github.com/bootjp/dcache)。CoreDNS 插件。各节点缓存解析结果，以 Redis Pub/Sub 异步共享。
- **2021-11-14** · GitHub · [dcache_evaluation](https://github.com/bootjp/dcache_evaluation)。DNS 论文的测评环境，包含不同缓存方案的配置与运行脚本。
- **2022-01-23** · 主博客 · [关系数据库与 KVS 的键设计有何不同](https://bootjp.me/2022/key_design_differences_between_rdb_and_kvs/)
- **2022-03-05** · IPSJ 论文 · [提高分布式系统 DNS 缓存命中率和响应速度的方法](https://st.bootjp.me/dcache.pdf)。上田義明独著，第 84 届全国大会。比较独立缓存、共享缓存、转发与异步共享的命中率及响应时间。该届学生奖励名录有其署名。 [IPSJ 获奖名录](https://www.ipsj.or.jp/award/taikaigakusei.html#hdg5)
- **2022-05-01** · GitHub · [kvs-base](https://github.com/bootjp/kvs-base)。研究通用分布式 KVS 的基础设施代码。
- **2022-05-22** · Zenn Scrap · [比较各对象存储服务的一致性模型](https://zenn.dev/bootjp/scraps/62ebf04c18fc23)
- **2022-07-25** · GitHub · [s3-redis](https://github.com/bootjp/s3-redis)。以 S3 为后端的 Redis 接口实验，研究可容忍较高延迟的负载。
- **2022-09-23** · GitHub · [simple-kv-rs](https://github.com/bootjp/simple-kv-rs)。用 Rust 编写仅关注存储层的简单 KVS。
- **2022-10-01** · Zenn · [逐项校订一篇 NoSQL 入门解说](https://zenn.dev/bootjp/articles/0aa8ba85d14ad3)
- **2023-11-27** · GitHub · [elastickv](https://github.com/bootjp/elastickv)。实验性分布式存储，以 etcd/raft 复制，以 Pebble 持久化。可沿设计文档阅读 Multi-Raft 路由、跨分片事务与兼容接口。 [设计文档](https://github.com/bootjp/elastickv/tree/main/docs)
- **2024-03-02** · Memo · [论文笔记：Akamai 如何用 AdaptSize 决定哪些对象进入缓存](https://memo.bootjp.me/entry/2024/03/02/173043)
- **2024-03-15** · 作者书页 · [用 Go 动手构建基于 Raft 的 Redis 兼容 KVS：配套资源与勘误](https://bootjp.me/lets-create-raft-redis)。日期取资源页创建时间。页面现列出 v1.0 的一致性术语、单点故障表述等勘误。
- **2024-03-23** · Memo · [论文笔记：PolarDB 使用 Raft 的分布式文件系统 PolarFS](https://memo.bootjp.me/entry/2024/03/23/200846)
- **2024-03-24** · GitHub · [go-kvlib](https://github.com/bootjp/go-kvlib)。Go 版 Raft 手册配套库。
- **2024-03-24** · Memo · [论文笔记：Google 的全球监控内存数据库 Monarch](https://memo.bootjp.me/entry/2024/03/24/142601)
- **2024-04-30** · GitHub · [create-raft-redis](https://github.com/bootjp/create-raft-redis)。手册配套的 Redis 兼容 KVS，使用 HashiCorp Raft。
- **2024-05** · 技术书典 16 · [用 Go 动手构建基于 Raft 的 Redis 兼容 KVS](https://techbookfest.org/product/nvCYxrw1szsgJThN9HQTyd)。以 RESP 的 GET、SET、DEL 为入口，实现状态机、快照与恢复，并在三节点上验证。作者书目列 v1.2 共 79 页。 [BOOTH](https://bootjp.booth.pm/items/5850168) · [展会档期](https://blog.techbookfest.org/2024/02/02/tbf16-announcement/)
- **2024-12-18** · hacomono TECH BLOG · [分布式系统如何建立一致的时间：Spanner、TiDB 与 CockroachDB](https://techblog.hacomono.jp/entry/2024/12/18/000000) [本站双语版](/posts/0288/)
- **2025-05-04** · Memo · [论文笔记：Aurora Serverless 的资源管理](https://memo.bootjp.me/entry/2025/05/04/190703)
- **2025-06-03** · hacomono TECH BLOG · [直接用 Redis 充当队列为什么会丢数据：可见性超时的作用](https://techblog.hacomono.jp/entry/2025/06/03/110000) [本站双语版](/posts/0290/)
- **2025-08-03** · Memo · [MemoryDB 如何兼得 Redis 兼容性与持久性](https://memo.bootjp.me/entry/2025/08/03/214937)
- **2025-12-12** · hacomono TECH BLOG · [云原生数据库为何要把计算与存储分离](https://techblog.hacomono.jp/entry/2025/12/12/000000) [本站双语版](/posts/0294/)
- **2026-06-20** · 主博客 · [系统设计时，怎样决定放弃什么](https://bootjp.me/2026/06/20/%E8%A8%AD%E8%A8%88%E3%81%99%E3%82%8B%E3%81%A8%E3%81%AF%E3%80%81%E4%BD%95%E3%82%92%E8%AB%A6%E3%82%81%E3%82%8B%E3%81%8B%E3%82%92%E6%B1%BA%E3%82%81%E3%82%8B%E3%81%93%E3%81%A8)
- **2026-07-05** · 主博客 · [etcd 为什么通常用奇数个节点，和脑裂有什么关系？](https://bootjp.me/2026/07/05/etcd_%E3%82%92%E5%A5%87%E6%95%B0%E5%8F%B0%E3%81%AB%E3%81%99%E3%82%8B%E7%90%86%E7%94%B1%E3%81%AF%E3%80%8C%E3%82%B9%E3%83%97%E3%83%AA%E3%83%83%E3%83%88%E3%83%96%E3%83%AC%E3%82%A4%E3%83%B3%E5%AF%BE%E7%AD%96%E3%80%8D)。用三节点和四节点计算多数派和容错上限。 [本站双语版](/posts/0287/)
- **2026-12-09** · 主博客 · [会失效的两阶段提交与安全的两阶段提交：Spanner 和 TiDB 做了什么](https://bootjp.me/2026/12/09/broken-and-safe-2pc)。从两名协调者并行作出决定的故障场景入手，追踪不同系统如何让参与者看到唯一决定。 [本站双语版](/posts/0289/)

elastickv 仓库保留更细的开发时间线。2026-12-04、12-07、12-08 的三次合并分别涉及恢复被中断的 Pebble MVCC 压实、在事务暂停测试中保留失败现场，以及在有序扫描中跳过已处理的版本。[#1607](https://github.com/bootjp/elastickv/pull/1607) · [#1627](https://github.com/bootjp/elastickv/pull/1627) · [#1628](https://github.com/bootjp/elastickv/pull/1628)

### 未标首发日的在研工作

- [LSM-tree 块缓存优化](https://about.bootjp.me/en/#experience)。作者披露曾向国际会议投稿，正在准备重投。
- [leader lease 安全性](https://about.bootjp.me/en/)。研究进程停顿与内核挂起对租约的影响，论文仍在撰写。

## 二、网络、云平台与生产运维

从 HTTP/2、Docker、Fluentd 的现场记录，到 DNS 故障切换和可观测性工具。

- **2014-09-29** · Gist · [Nginx 为反向代理的文件设置缓存时间](https://gist.github.com/bootjp/38b2a0b242a3843c6ce5)
- **2014-09-29** · Gist · [Nginx 将 PHP 请求交给本机 PHP-FPM 的配置片段](https://gist.github.com/bootjp/8e3f688afc7cc7759c19)
- **2014-09-30** · Gist · [Nginx 为静态文件设置浏览器缓存](https://gist.github.com/bootjp/489c7853c312755dcd83)
- **2014-12-14** · Gist · [CentOS 5 内存缓存清理命令的历史笔记](https://gist.github.com/bootjp/f2e997e9489058a9b0c4)
- **2015-02-07** · 主博客 · [如何跟踪软件漏洞公告与软件包更新](https://bootjp.me/2015/02/07/%E8%87%AA%E5%88%86%E3%81%AE%E8%84%86%E5%BC%B1%E6%80%A7%E6%83%85%E5%A0%B1%E3%81%AE%E5%85%A5%E6%89%8B%E6%96%B9%E6%B3%95/)
- **2015-03-06** · GitHub · [crawler](https://github.com/bootjp/crawler)。检查网页的 404 和 soft 404。
- **2015-09-06** · Gist · [docker-machine 的启动与环境初始化脚本](https://gist.github.com/bootjp/df80dfc8fc3824365af4)
- **2015-09-06** · 主博客 · [在 OS X 试用 docker-machine](https://bootjp.me/2015/09/06/osx%E3%81%A7docker-machine%E4%BD%BF%E3%81%A3%E3%81%A6%E3%81%BF%E3%81%9F/)
- **2015-10-04** · 主博客 · [用 H2O 实测 HTTP/2](https://bootjp.me/2015/10/04/h2o%E3%81%AB%E3%82%88%E3%82%8Bhttp2%E3%81%AE%E6%A4%9C%E8%A8%BC%E3%82%92%E3%81%97%E3%81%A6%E3%81%BF%E3%81%9F/)
- **2016-02-14** · 主博客 · [从宿主机以外连接 docker-machine 中的容器](https://bootjp.me/2016/02/14/docker-machine%E4%B8%8A%E3%81%AE%E3%82%B3%E3%83%B3%E3%83%86%E3%83%8A%E3%81%AB%E3%83%AD%E3%83%BC%E3%82%AB%E3%83%AB%E3%83%9B%E3%82%B9%E3%83%88%E4%BB%A5%E5%A4%96%E3%81%8B%E3%82%89%E6%8E%A5%E7%B6%9A/)
- **2016-02-21** · 主博客 · [Docker 对外暴露端口的原因与防护](https://bootjp.me/2016/02/21/docker%E3%81%A7expose%E3%81%97%E3%81%A6%E3%81%84%E3%82%8B%E3%83%9D%E3%83%BC%E3%83%88%E3%81%8Cglobal%E5%81%B4%E3%81%8B%E3%82%89%E3%82%82%E8%A6%8B%E3%81%88%E3%81%A6%E3%81%97%E3%81%BE%E3%81%86%E5%95%8F/)
- **2016-03-21** · Gist · [用 curl 的响应头检查 Web 服务状态](https://gist.github.com/bootjp/d9d71c79d97ddfb71bdc)
- **2016-05-05** · Gist · [用 curl 连续记录网页响应时间](https://gist.github.com/bootjp/272dff18575a29fd642b3aeee73ed4df)
- **2016-08-11** · GitHub · [ngx_lua_proxy](https://github.com/bootjp/ngx_lua_proxy)。使用 Lua 为 Nginx 代理加工请求参数。
- **2016-09-29** · GitHub · [docker_wrk_benchmark](https://github.com/bootjp/docker_wrk_benchmark)。用于运行 wrk HTTP 压测的 Docker 镜像。
- **2016-10-07** · Gist · [Linux 内核参数与共享内存的调优笔记](https://gist.github.com/bootjp/83626973f7674e28f1ef29a250ea0b6e)
- **2017-11-21** · GitHub · [docker_wrk2_benchmark](https://github.com/bootjp/docker_wrk2_benchmark)。将恒定请求速率压测工具 wrk2 打包为容器。
- **2018-02-21** · 主博客 · [macOS High Sierra 阻止系统扩展时的处理记录](https://bootjp.me/2018/02/21/high-sierra%E3%81%A7%E3%82%B7%E3%82%B9%E3%83%86%E3%83%A0%E6%8B%A1%E5%BC%B5%E3%81%8C%E3%83%96%E3%83%AD%E3%83%83%E3%82%AF%E3%81%95%E3%82%8C%E3%81%9F%E3%81%A8%E3%81%8D/)
- **2018-07-01** · GitHub · [ApachePHP](https://github.com/bootjp/ApachePHP)。Apache 与 PHP 的容器构建文件。
- **2018-08-31** · 主博客 · [按日志内容为 Fluentd 记录打标签](https://bootjp.me/2018/08/31/fluentd%E3%81%A7%E3%83%AD%E3%82%B0%E3%81%AE%E4%B8%AD%E8%BA%AB%E3%81%8B%E3%82%89%E3%82%BF%E3%82%B0%E4%BB%98%E3%81%91%E3%81%99%E3%82%8B/)
- **2018-12-22** · 主博客 · [为 Fluentd 的 out_forward 增加启动检查](https://bootjp.me/2018/12/22/fluentd%E3%81%AEout-forward%E3%81%AB%E6%A9%9F%E8%83%BD%E3%82%92%E8%BF%BD%E5%8A%A0%E3%81%97%E3%81%9F%E8%A9%B1/)
- **2019-01-09** · GitHub · [route53-dns-weight-verify](https://github.com/bootjp/route53-dns-weight-verify)。用 Go 检测 Route 53 加权 DNS 的解析结果。
- **2019-07-23** · 主博客 · [怎样为 AWS EBS 取得一致的快照](https://bootjp.me/2019/07/23/AWS%E3%81%AEEBS%E3%81%A7%E6%95%B4%E5%90%88%E6%80%A7%E3%81%AE%E3%81%82%E3%82%8B%E3%82%B9%E3%83%8A%E3%83%83%E3%83%97%E3%82%B7%E3%83%A7%E3%83%83%E3%83%88%E3%82%92%E5%8F%96%E5%BE%97%E3%81%99%E3%82%8B%E6%96%B9%E6%B3%95)
- **2019-07-30** · note · Supership · [利用 tmpfs 降低磁盘 I/O 成本](https://note.com/bootjp/n/ndf0e2ceecfee)
- **2019-08-01** · GitHub · [aws_ebs_stopinstance_snapshot](https://github.com/bootjp/aws_ebs_stopinstance_snapshot)。EC2 与 EBS 快照自动化示例。
- **2019-08-22** · GitHub · [word_detector](https://github.com/bootjp/word_detector)。在大型日志中快速查找关键词，用于检查数据库迁移过程中的查询。
- **2019-09-26** · note · Supership · [将日志转发基础设施迁移至 Docker](https://note.com/bootjp/n/n29149b9efa52)
- **2019-11-13** · 主博客 · [Linux I/O 调度器吞吐量实测](https://bootjp.me/2019/11/13/Linux%E3%81%AEIO%E3%82%B9%E3%82%B1%E3%82%B8%E3%83%A5%E3%83%BC%E3%83%A9%E3%81%94%E3%81%A8%E3%81%AE%E3%82%B9%E3%83%AB%E3%83%BC%E3%83%97%E3%83%83%E3%83%88%E3%81%AE%E3%83%99%E3%83%B3%E3%83%81%E3%83%9E%E3%83%BC%E3%82%AF)
- **2020-05-02** · GitHub · [pseudo_cdn_delivery](https://github.com/bootjp/pseudo_cdn_delivery)。模拟 CDN 内容分发的 Docker Compose 测试环境。
- **2020-07-28** · GitHub · [go-http-loadbalancer](https://github.com/bootjp/go-http-loadbalancer)。研究七层负载均衡的 Go HTTP 负载均衡器。
- **2020-12-26** · Gist · [Ubuntu 网络服务的 systemd 启动超时设置](https://gist.github.com/bootjp/6ca8d8df0ec21372ada73d991cda709f)
- **2021-01-05** · GitHub · [jenkins_consecutive_fail_detector](https://github.com/bootjp/jenkins_consecutive_fail_detector)。检测 Jenkins 作业连续失败，抑制可重试故障的告警噪声。
- **2021-03-30** · note · Supership · [让 Jenkins 作业连续失败时的通知更容易被看见](https://note.com/bootjp/n/n85298c8957b4)
- **2021-09-05** · 主博客 · [在保留数据的情况下迁移 Oracle Cloud 计算实例的区域](https://bootjp.me/2021/oracle_cloud_compute_migrate_region/)
- **2022-10-22** · GitHub · [linode-firewall-apply](https://github.com/bootjp/linode-firewall-apply)。随节点变化更新 Linode 防火墙配置的工具。
- **2022-10-23** · GitHub · [vultr-kubernetes-ip-exporter](https://github.com/bootjp/vultr-kubernetes-ip-exporter)。导出 Vultr Kubernetes 节点 IP 的工具。
- **2023-01-19** · Zenn · [使用 Terraform 管理 Proxmox 上的 LXC](https://zenn.dev/bootjp/articles/692e8058e346b6)
- **2023-05-03** · GitHub · [ud-co2s-exporter](https://github.com/bootjp/ud-co2s-exporter)。把 I-O DATA UD-CO2S 二氧化碳传感器数据导出给 Prometheus。
- **2023-07-09** · 主博客 · [支持嵌套虚拟化的托管服务（2023 年调查）](https://bootjp.me/2023/07/09/%E3%80%902023%E5%B9%B4%E7%89%88%E3%80%91Nested_Virtualization%E5%AF%BE%E5%BF%9C%E3%83%9B%E3%82%B9%E3%83%86%E3%82%A3%E3%83%B3%E3%82%B0%E3%82%B5%E3%83%BC%E3%83%93%E3%82%B9%E4%B8%80%E8%A6%A7)
- **2023-07-24** · 主博客 · [使用 VRRP 让多台机器共用一个高可用 IP](https://bootjp.me/2023/07/24/VRRP%E3%82%92%E7%94%A8%E3%81%84%E3%81%A6%E5%8D%98%E4%B8%80%E3%81%AEIP%E3%82%A2%E3%83%89%E3%83%AC%E3%82%B9%E3%82%92%E8%A4%87%E6%95%B0%E3%81%AE%E3%83%9E%E3%82%B7%E3%83%B3%E3%81%A7%E5%86%97%E9%95%B7%E5%8C%96%E3%81%99)
- **2023-11-22** · GitHub · [isucon13：ISUCON 第 13 届竞赛实现](https://github.com/bootjp/isucon13/commit/8003c73d1373ea6813f27a53c213fe998a07c661)。团队项目，日期为建库日。链接指向 bootjp 本人添加数据库索引的提交，可与队友的应用层优化区分。
- **2024-03-01** · Memo · [从根目录查找占空间的大文件](https://memo.bootjp.me/entry/2024/03/01/163131)
- **2024-03-01** · Memo · [在树莓派等设备上寻找最近写入的文件](https://memo.bootjp.me/entry/2024/03/01/163247)
- **2024-03-01** · Memo · [将 Linux 全部 CPU 核心切到 powersave 模式](https://memo.bootjp.me/entry/2024/03/01/163411)
- **2024-03-02** · Memo · [Nginx 中 $host 和 $http_host 的区别](https://memo.bootjp.me/entry/2024/03/02/163410)
- **2024-03-02** · Memo · [子进程退出后，它的 PID 何时可以复用？](https://memo.bootjp.me/entry/2024/03/02/163950)
- **2024-07-30** · Memo · [Linux 5.6 之后，熵池耗尽时 /dev/random 的读取行为](https://memo.bootjp.me/entry/2024/07/30/135920)
- **2025-04-17** · GitHub · [cloudflare-gslb](https://github.com/bootjp/cloudflare-gslb)。利用 Cloudflare DNS 做健康检查及全局故障切换。

## 三、软件开发、浏览器与工程工具

包括网页兼容性、语言实验、性能基准、无障碍工具与开发环境。两则 iOS 9 Gist 是相应文章附带的演示页。

- **2014-09-05** · GitHub · [PHP-Twitpic-Downloader](https://github.com/bootjp/PHP-Twitpic-Downloader)。把 Twitpic 图片打包下载的 PHP 工具，带命令行入口。
- **2014-09-28** · Gist · [网页的 Open Graph 与 Twitter Card 元数据模板](https://gist.github.com/bootjp/3cdc13686572deec67b1)
- **2015-01-06** · Gist · [WordPress 站点使用 HTTPS 时的处理片段](https://gist.github.com/bootjp/58212dbe5ce3d7a01c26)
- **2015-01-23** · Gist · [PHP 5.5 中 foreach 与数组内部指针的关系](https://gist.github.com/bootjp/1763c60d479f51757b38)
- **2015-03-04** · Gist · [Git 全局忽略规则示例](https://gist.github.com/bootjp/cec4ab35f3e3499091bd)
- **2015-03-21** · 主博客 · [在 Mac 上配置第三方键盘](https://bootjp.me/2015/03/21/mac%E3%81%A7%E7%A4%BE%E5%A4%96%E5%93%81%E3%82%AD%E3%83%BC%E3%83%9C%E3%83%BC%E3%83%89%E4%BD%BF%E3%81%86%E3%81%A8%E3%81%8D%E3%81%AE%E8%A8%AD%E5%AE%9A/)
- **2015-04-02** · Gist · [PHP 中正则匹配开销的微基准](https://gist.github.com/bootjp/53738418c2e5ec9a8dc5)
- **2015-07-16** · Gist · [在 macOS 安装 Ricty 字体的脚本](https://gist.github.com/bootjp/e9ec336109c4982bd79d)
- **2015-11-30** · Gist · [iOS 9 固定定位布局问题的最小页面](https://gist.github.com/bootjp/4407ea31e22439cf3a90)
- **2015-11-30** · 主博客 · [iOS 9 的固定定位元素在 Safari 中的行为](https://bootjp.me/2015/11/30/ios9%E3%81%A7%E3%81%AEfixed%E3%81%AAelement%E3%81%AE%E6%89%B1%E3%81%84%E3%81%8C%E3%81%8A%E3%81%8B%E3%81%97%E3%81%84bug/)
- **2015-12-13** · Gist · [iOS 9 固定定位元素点击问题的演示页](https://gist.github.com/bootjp/bf3c53b7e404154ced86)
- **2015-12-13** · 主博客 · [iOS 9 上固定定位元素收不到点击事件](https://bootjp.me/2015/12/13/ios9%E3%81%AEiphone6plus%E3%81%A7fixed%E3%81%AAelement%E3%81%A7%E3%82%AF%E3%83%AA%E3%83%83%E3%82%AF%E3%82%A4%E3%83%99%E3%83%B3%E3%83%88%E3%81%8C%E5%8F%96%E3%82%8C%E3%81%AA%E3%81%84%E3%81%93%E3%81%A8/)
- **2016-10-16** · GitHub · [shizuku](https://github.com/bootjp/shizuku)。移动网页覆盖元素原型，研究缩放与横屏时的显示。
- **2016-12-14** · GitHub · [nagisa](https://github.com/bootjp/nagisa)。实验性的广告分发服务。
- **2017-01-21** · Gist · [WordPress 的广告展示切换脚本](https://gist.github.com/bootjp/747d21ae3400f24b53dcf7fa7ce4a739)
- **2017-02-21** · GitHub · [jsUtil](https://github.com/bootjp/jsUtil)。判断页面元素是否落在可视区域的 DOM 函数。
- **2017-03-18** · Gist · [为网页链接补上 noopener 属性的脚本](https://gist.github.com/bootjp/8bed64326a294044b51660d5729c6782)
- **2017-03-19** · GitHub · [append_noopener_chrome_extension](https://github.com/bootjp/append_noopener_chrome_extension)。为链接添加 noopener 的浏览器扩展。
- **2017-06-11** · GitHub · [crawler_kotlin](https://github.com/bootjp/crawler_kotlin)。使用 Kotlin 与 Jsoup 读取页面的练习。
- **2017-11-15** · Gist · [Kotlin 中 String.format 与 String.replace 的性能对照](https://gist.github.com/bootjp/2b9003f71681687dbf61a29d6d30e753)
- **2017-12-31** · GitHub · [hello_assembly_world](https://github.com/bootjp/hello_assembly_world)。用 NASM 和 MASM 练习汇编，保留多个汇编源文件。
- **2018-01-01** · 主博客 · [将站点的 PageSpeed Insights 评分提升到 100](https://bootjp.me/2018/01/01/pagespeed-insights-100%E7%82%B9%E3%81%AB%E3%81%97%E3%81%9F/)
- **2018-01-20** · 主博客 · [在 Java 字段上使用 XmlJavaTypeAdapter](https://bootjp.me/2018/01/20/xmljavatypeadapter%E3%82%92field%E3%81%AB%E4%BD%BF%E3%81%86%E3%81%A8%E3%81%8D/)
- **2018-02-08** · GitHub · [hello_scala_world](https://github.com/bootjp/hello_scala_world)。Scala 排序算法及测试练习。
- **2018-02-15** · GitHub · [hello_c_world](https://github.com/bootjp/hello_c_world)。C99、素数判断及线程练习。
- **2018-04-07** · GitHub · [kotlin_blade_embedded_example](https://github.com/bootjp/kotlin_blade_embedded_example)。以 Kotlin 嵌入 Blade Web 框架的示例。
- **2018-05-31** · 主博客 · [Go 中先使用返回值、后检查错误的诊断](https://bootjp.me/2018/05/31/golang-using-variable-before-checking-for-errors%E3%81%AE%E5%AF%BE%E5%BF%9C/)
- **2018-07-21** · GitHub · [disable_twitter_shortcut](https://github.com/bootjp/disable_twitter_shortcut)。在浏览器里关闭 Twitter 网页快捷键的扩展。
- **2018-09-22** · Gist · [在 C# 中用字典序列化嵌套 JSON](https://gist.github.com/bootjp/3548b49d72e479ad63c289387e82f1d7)
- **2019-04-07** · GitHub · [high_performance_prime_number_explore](https://github.com/bootjp/high_performance_prime_number_explore)。多线程素数搜索实验。
- **2019-05-19** · 主博客 · [阅读一份不使用 Cookie 的用户属性推定专利](https://bootjp.me/2019/05/19/cookie%E3%82%92%E4%BD%BF%E7%94%A8%E3%81%97%E3%81%AA%E3%81%84%E3%83%A6%E3%83%BC%E3%82%B6%E3%83%BC%E5%B1%9E%E6%80%A7%E3%81%AE%E6%8E%A8%E5%AE%9A%E6%8A%80%E8%A1%93%E3%81%AE%E7%89%B9%E8%A8%B1%E5%85%AC/)
- **2020-05-17** · Gist · [Python 的 list 与 set 在添加和删除时的性能对照](https://gist.github.com/bootjp/29cfa05235d6db1ab2bf6087b16d6e9b)
- **2020-10-08** · GitHub · [hello_cpp_world](https://github.com/bootjp/hello_cpp_world)。C++ 随机数与循环练习。
- **2020-10-11** · GitHub · [linux-screen-reader](https://github.com/bootjp/linux-screen-reader)。由 Go 后端和 JavaScript 前端组成的 Linux 屏幕朗读器。
- **2021-04-10** · GitHub · [nvim-container-image](https://github.com/bootjp/nvim-container-image)。封装 Neovim 开发环境的容器镜像。
- **2021-05-20** · GitHub · [bcat](https://github.com/bootjp/bcat)。对目录和文件使用同一命令查看内容的 Rust 命令行程序。
- **2022-11-07** · GitHub · [go-docker-actions-template](https://github.com/bootjp/go-docker-actions-template)。Go 项目的测试、Docker 多架构镜像和 GitHub Actions 发布模板。
- **2022-11-08** · GitHub · [echo_middleware_path_auth](https://github.com/bootjp/echo_middleware_path_auth)。为 Echo 提供按路径认证的 Go 中间件。
- **2024-03-01** · Memo · [一次更新一组 Go 模块](https://memo.bootjp.me/entry/2024/03/01/163024)
- **2024-05-20** · Memo · [阻止 GoLand 意外改动 go.mod 和 go.sum](https://memo.bootjp.me/entry/2024/05/20/143353)
- **2026-11-15** · GitHub · [multi-user-ai-context-manager](https://github.com/bootjp/multi-user-ai-context-manager)。用 Go 和 PostgreSQL 在多名使用者的 AI 代理间共享设计决定、进行中的修改和测量结果。
- **2026-11-23** · GitHub · [build-essential-actions-runner](https://github.com/bootjp/build-essential-actions-runner)。为 GitHub Actions 官方运行器镜像增加编译工具与 pkg-config。

## 四、技术回顾、讲义与社区分享

同题材料按发布账号与场次区分。个人讲义、公司讲义和会议回放可分别回查。

- **2020-05-22** · 个人讲义 · [为 VA 学术社区讲解个性化内容分发 KVS](https://speakerdeck.com/bootjp/vaakademiayong-pasonaraizusaretakontentupei-xin-notamenodi-chi-yan-fen-san-kvsnogou-zhu)
- **2023-02-12** · 主博客 · [从雇员到独立工程师：成立 btj.systems](https://bootjp.me/2023/independence_for_next/)
- **2024-06-07** · 个人讲义 · [Spanner 为何需要原子钟，其他实现为何可以不用？](https://speakerdeck.com/bootjp/why-did-spanner-need-an-atomic-clock-or-why-could-spanner-clone-not-be-needed)。从 TrueTime 的误差区间解释外部一致性。第 3 次分布式系统集会的活动日是 05-18，这里按讲义公开日排序。 [本站双语版](/posts/0293/) [集会议程](https://distributed.connpass.com/event/318689/)
- **2024-06-13** · 个人讲义 · [从选主和日志复制理解 Raft 的长处与限制](https://speakerdeck.com/bootjp/what-is-raft-strengths-and-weaknesses-based-on-its-mechanism)。06-13 在 Findy 的大规模数据库迁移会议作报告，09-23 在第 7 次分布式系统集会再次讲解。 [集会议程](https://distributed.connpass.com/event/331172/) [Findy 议程](https://findy.connpass.com/event/320871/)
- **2024-11-17** · 个人讲义 · [低延迟个性化分发 KVS：VRChat 版](https://speakerdeck.com/bootjp/building-a-low-latency-distributed-kvs-for-personalized-content-delivery-vrchat-ver)。第 9 次分布式系统集会于 11-16 举行，次日发布此版讲义。 [集会议程](https://distributed.connpass.com/event/334219/)
- **2025-07-10** · hacomono 讲义 · [支撑 NewSQL 的 Raft：机制、长处与局限](https://speakerdeck.com/hacomono/the-mechanism-behind-newsql-and-distributed-databases-raft-understanding-and-learning-the-mechanism-strengths-and-weaknesses)。DB Tech Showcase 2025。
- **2025-07-26** · 社区分享 · [在实时系统中安排异步任务：队列如何避免丢失工作](https://vrc-ta-hub.com/event/detail/426/)。第 16 次分布式系统集会。活动记录侧重队列，作者在年度回顾用 VRChat 实时处理介绍同一场，说明尚未公开讲义。 [活动议程](https://distributed.connpass.com/event/363699/) [作者回顾](https://bootjp.me/2026/01/02/2025%E5%B9%B4%E3%81%AE%E6%8C%AF%E3%82%8A%E8%BF%94%E3%82%8A%EF%BC%88%E6%8A%80%E8%A1%93%E7%B7%A8%EF%BC%89#%E7%AC%AC16%E5%9B%9E-%E5%88%86%E6%95%A3%E3%82%B7%E3%82%B9%E3%83%86%E3%83%A0%E9%9B%86%E4%BC%9A)
- **2025-09-18** · hacomono 讲义 · [为松耦合与 Schema 驱动开发设计事件总线](https://speakerdeck.com/hacomono/building-an-event-bus-for-schema-driven-development-in-a-loosely-coupled-architecture)。Platform Engineering Kaigi。以 Protocol Buffers 定义契约，通过 CI 校验兼容性。 [本站双语版](/posts/0291/) [会议页](https://www.cnia.io/pek2025/sessions/e11d6f4d-eccf-47c5-95e9-f2664f5ab0c4/)
- **2025-11-03** · 个人讲义 · [AWS MemoryDB：有持久性的 Redis 兼容 KVS](https://speakerdeck.com/bootjp/awss-durable-redis-compatible-kvs-memorydb)。第 17 次分布式系统集会，活动日为 08-23，此处按讲义公开日排序。 [集会议程](https://distributed.connpass.com/event/366155/)
- **2025-11-03** · 个人讲义 · [Akamai 的缓存效率：读 AdaptSize 论文](https://speakerdeck.com/bootjp/adaptsize-how-akamai-cache-efficiency-is-supported-cd1c1de4-ea48-496a-8ff9-cd404e079bc9)。第 19 次分布式系统集会于 10-18 举行，说明如何用对象大小和访问分布决定准入。 [集会议程](https://distributed.connpass.com/event/371861/)
- **2025-12-20** · 个人讲义 · [从 Aurora Serverless 到 v2：论文中的约束与解法](https://speakerdeck.com/bootjp/understanding-the-challenges-and-insights-of-moving-from-aurora-serverless-to-aurora-serverless-v2-from-a-paper)。第 21 次分布式系统集会。活动页保存讲义和录像。 [活动与录像](https://vrc-ta-hub.com/event/detail/528/)
- **2026-01-02** · 主博客 · [2025 技术回顾：事件总线、数据库研究与六场公开分享](https://bootjp.me/2026/01/02/2025%E5%B9%B4%E3%81%AE%E6%8C%AF%E3%82%8A%E8%BF%94%E3%82%8A%EF%BC%88%E6%8A%80%E8%A1%93%E7%B7%A8%EF%BC%89)
- **2026-02-21** · 社区议程 · [云原生数据库为何分离计算与存储](https://distributed.connpass.com/event/385333/)。第 23 次分布式系统集会的公开议程列 bootjp 为讲者。该场录像未核实。
- **2026-03-13** · hacomono 讲义 · [NewSQL：以存储分离与分布式共识构建可扩展架构](https://speakerdeck.com/hacomono/newsql-scalable-architecture-with-storage-disaggregation-and-distributed-consensus)。Database Engineering Meetup #9 于 03-12 举行，03-13 发布讲义。讨论 WAL、Multi-Raft、leader lease 与混合逻辑时钟。 [本站双语版](/posts/0292/) [活动议程](https://scalar.connpass.com/event/384219/)
- **2026-05-14** · hacomono 讲义 · [云原生数据库怎样跨过架构限制：Cloud Native Kaigi 版](https://speakerdeck.com/hacomono/how-cloud-native-databases-overcame-their-constraints)。会议现场有回放，Think IT 另有记者整理的演讲记录。 [会议页与回放](https://kaigi.cloudnativedays.jp/sessions/2859/) [Think IT 报道](https://thinkit.co.jp/article/39658)
- **2026-11-06** · hacomono 讲义 · [云原生数据库怎样跨过架构限制：DB Tech Showcase 更新版](https://speakerdeck.com/hacomono/how-cloud-native-databases-overcame-their-constraints-ver-tbts2026)。同年五月讲演的另一次会议版本。 [本站双语版](/posts/0295/) [大会](https://www.db-tech-showcase.com/2026/)

公司同事和田另有一篇 FitFits 的异步集成案例，发表于 2026-04-07。它说明门店与预约信息怎样跨服务传递，可与 bootjp 的事件总线讲义对读。署名归和田。[和田的采用案例](https://techblog.hacomono.jp/entry/2026/04/07/110000)

## 五、实时通信、VRChat 与公共服务

Smoocy 从移动浏览器上的手写消息起步。后来的作品转向实时通信协议、多人空间同步、内容分发与社区工具。iguagile 各组件均列明组织归属。

- **2016-01-31** · 主博客 · [Smoocy 测试版发布：只能通过手写消息交流的社交网站](https://bootjp.me/2016/01/31/%E6%89%8B%E6%9B%B8%E3%81%8D%E3%83%A1%E3%83%83%E3%82%BB%E3%83%BC%E3%82%B8%E3%82%AA%E3%83%B3%E3%83%AA%E3%83%BCsns%E3%82%92%E4%BD%9C%E3%81%A3%E3%81%A6%E3%81%BF%E3%81%9F/)
- **2016-02-21** · 主博客 · [Smoocy 上线后的架构变更与域名运营记录](https://bootjp.me/2016/02/21/%E6%89%8B%E6%9B%B8%E3%81%8Dsns%E3%81%AE%E3%81%9D%E3%81%AE%E5%BE%8C/)
- **2016-04-03** · 主博客 · [手写社交网站 Smoocy 在电视播出后的流量变化](https://bootjp.me/2016/04/03/%E3%82%B5%E3%83%BC%E3%83%93%E3%82%B9%E3%81%8C10%E7%A7%92%E3%81%BB%E3%81%A9tv%E3%81%AB%E5%8F%96%E3%82%8A%E4%B8%8A%E3%81%92%E3%82%89%E3%82%8C%E3%81%9F%E3%81%A8%E3%81%8D%E3%81%AE%E3%83%A1%E3%83%A2/)
- **2018-01-31** · GitHub · [pubsub-websock-chat](https://github.com/bootjp/pubsub-websock-chat)。用聊天室试验发布订阅与 WebSocket。
- **2018-04-21** · GitHub · [nicopetter](https://github.com/bootjp/nicopetter)。Niconico 大百科的词条更新通知机器人。
- **2018-06-23** · GitHub · [virtualcast_schedule_table](https://github.com/bootjp/virtualcast_schedule_table)。VirtualCast 预约节目表及其前后端。
- **2018-12-09** · 组织协作 · [iguagile/iguagile-engine](https://github.com/iguagile/iguagile-engine)。多人 3D 空间低延迟同步引擎的早期独立仓库。
- **2019-02-21** · 组织协作 · [iguagile/iguagile-unity-sdk](https://github.com/iguagile/iguagile-unity-sdk)。Unity 客户端 SDK。
- **2019-02-27** · 组织协作 · [iguagile/iguagile-proto](https://github.com/iguagile/iguagile-proto)。引擎消息协议定义。
- **2019-04-27** · GitHub · [vcas.bootjp.me](https://github.com/bootjp/vcas.bootjp.me)。将 VirtualCast 节目表后端从 PHP 迁移至 Kotlin/Ktor 的实现。
- **2019-07-11** · GitHub · [vrc_panorama_cache_experiment](https://github.com/bootjp/vrc_panorama_cache_experiment)。VRChat 全景素材缓存实验。
- **2019-08-02** · GitHub · [vrc_fixed_instance_extension](https://github.com/bootjp/vrc_fixed_instance_extension)。以固定实例 ID 启动 VRChat 世界的浏览器扩展。作者说明平台改版后已归档。
- **2019-08-18** · GitHub · [vrc_auto_rejoin_tool](https://github.com/bootjp/vrc_auto_rejoin_tool)。VRChat 异常返回主世界后重新加入上一实例的工具。BOOTH 已标记停止提供支持。 [BOOTH 停止支持说明](https://bootjp.booth.pm/items/1542381)
- **2019-08-22** · GitHub · [vrc_nitro_process](https://github.com/bootjp/vrc_nitro_process)。VRChat 产生日志时启动指定进程的工具，已归档。
- **2019-09-25** · 组织协作 · [iguagile/iguagile-dotnet](https://github.com/iguagile/iguagile-dotnet)。.NET 客户端库。
- **2019-10-02** · GitHub · [vrc_panorama_picture_manage](https://github.com/bootjp/vrc_panorama_picture_manage)。在不重新发布 VRChat 世界的情况下更换展示的图片。
- **2019-10-13** · 组织协作 · [iguagile/iguagile-api-docs](https://github.com/iguagile/iguagile-api-docs)。API 文档。
- **2019-10-13** · 组织协作 · [iguagile/iguagile-api](https://github.com/iguagile/iguagile-api)。房间 API 的早期独立仓库。
- **2019-10-19** · 组织协作 · [iguagile/samples](https://github.com/iguagile/samples)。同步引擎示例程序。
- **2019-11-04** · 组织协作 · [iguagile/iguagile-room-proto](https://github.com/iguagile/iguagile-room-proto)。房间服务的协议定义。
- **2020-05-12** · 组织协作 · [vrc-plugin/core](https://github.com/vrc-plugin/core)。VRChat 插件系统的架构图、设计说明与事件定义。
- **2020-12-12** · 主博客 · [VRC Auto Rejoin Tool 的设计与使用](https://bootjp.me/2020/12/12/VRC_AutoRejoinTool/)
- **2022-01-10** · 组织协作 · [vrc-plugin/send_vrc_extension](https://github.com/vrc-plugin/send_vrc_extension)。从浏览器把 URL 发送至 VRChat 的扩展。
- **2022-01-11** · 组织协作 · [vrc-plugin/send_vrc_desktop](https://github.com/vrc-plugin/send_vrc_desktop)。与扩展配套的 Rust 桌面程序。 [发行说明与下载](https://bootjp.booth.pm/items/3572196)
- **2023-06-11** · 服务说明 · [VRChat 活动的 Discord 通知机器人](https://bootjp.me/vrchat-event-bot/)。这是归档列表之外的固定页面。作者在该页公告服务于 2025-02-24 结束。
- **2023-07-15** · 组织协作 · [iguagile/iguagile](https://github.com/iguagile/iguagile)。引擎与 API 迁入的统一仓库。按房间中继与广播消息。

### 首发日期未列的服务

- [resize.gg](https://resize.gg/) 为 VRChat 图片按需缩放并通过 CDN 分发。作者的项目页说明了设计和运营职责。[作者说明](https://about.bootjp.me/en/projects/creations/)

## 六、对其他开源项目的贡献

按首次合并日排序。每个编号直接指向已合并的 PR；日期跨多年的项目列出首末两次合并日。组织项目已归在上一节。

- **2016-01-17** · benedmunds/CodeIgniter-Ion-Auth · 认证库的日文翻译。[#903](https://github.com/benedmunds/CodeIgniter-Ion-Auth/pull/903)
- **2016-05-23** · Vheissu/aurelia-cookie · 修正 Cookie 插件行为。[#5](https://github.com/Vheissu/aurelia-cookie/pull/5)
- **2017-05-08** · TheCodingCompany/MastodonOAuthPHP · PHPDoc 修订。[#13](https://github.com/TheCodingCompany/MastodonOAuthPHP/pull/13)
- **2018-08-10** · minami14/IguanaClicker · 数值与字符串处理。[#1](https://github.com/minami14/IguanaClicker/pull/1)
- **2018-11-21 至 2018-11-22** · fluent/fluentd · 为 out_forward 增加启动时的连接检查。[#2180](https://github.com/fluent/fluentd/pull/2180)、[#2184](https://github.com/fluent/fluentd/pull/2184)
- **2019-01-25** · fluent/fluent-logger-ruby · 移除多余赋值。[#71](https://github.com/fluent/fluent-logger-ruby/pull/71)
- **2019-04-26** · fluent/fluentd-docs · 记录启动连接检查参数。[#633](https://github.com/fluent/fluentd-docs/pull/633)
- **2019-07-17 至 2021-12-17** · minami14/wolgo · 命令行入口、ARM64 支持及自动发布。[#1](https://github.com/minami14/wolgo/pull/1)、[#5](https://github.com/minami14/wolgo/pull/5)、[#7](https://github.com/minami14/wolgo/pull/7)
- **2019-08-14** · Narazaka/vrc_shot_folder · 支持符号链接目录。[#1](https://github.com/Narazaka/vrc_shot_folder/pull/1)
- **2019-08-26 至 2025-02-25** · 27Cobalter/vrc_joined_bell · VRChat 通知、日志适配、测试与打包。[#3](https://github.com/27Cobalter/vrc_joined_bell/pull/3)、[#4](https://github.com/27Cobalter/vrc_joined_bell/pull/4)、[#7](https://github.com/27Cobalter/vrc_joined_bell/pull/7)、[#11](https://github.com/27Cobalter/vrc_joined_bell/pull/11)、[#12](https://github.com/27Cobalter/vrc_joined_bell/pull/12)、[#13](https://github.com/27Cobalter/vrc_joined_bell/pull/13)、[#14](https://github.com/27Cobalter/vrc_joined_bell/pull/14)、[#15](https://github.com/27Cobalter/vrc_joined_bell/pull/15)、[#16](https://github.com/27Cobalter/vrc_joined_bell/pull/16)、[#17](https://github.com/27Cobalter/vrc_joined_bell/pull/17)、[#18](https://github.com/27Cobalter/vrc_joined_bell/pull/18)、[#19](https://github.com/27Cobalter/vrc_joined_bell/pull/19)、[#21](https://github.com/27Cobalter/vrc_joined_bell/pull/21)、[#22](https://github.com/27Cobalter/vrc_joined_bell/pull/22)、[#23](https://github.com/27Cobalter/vrc_joined_bell/pull/23)、[#24](https://github.com/27Cobalter/vrc_joined_bell/pull/24)、[#26](https://github.com/27Cobalter/vrc_joined_bell/pull/26)、[#29](https://github.com/27Cobalter/vrc_joined_bell/pull/29)、[#30](https://github.com/27Cobalter/vrc_joined_bell/pull/30)、[#33](https://github.com/27Cobalter/vrc_joined_bell/pull/33)、[#34](https://github.com/27Cobalter/vrc_joined_bell/pull/34)
- **2019-09-18** · awsdocs/aws-doc-sdk-examples · 修正 SDK 示例的变量名称与计量单位。[#832](https://github.com/awsdocs/aws-doc-sdk-examples/pull/832)、[#831](https://github.com/awsdocs/aws-doc-sdk-examples/pull/831)
- **2020-02-07 至 2022-03-20** · 27Cobalter/vrc_log_viewer · 日志显示与自动发布。[#1](https://github.com/27Cobalter/vrc_log_viewer/pull/1)、[#2](https://github.com/27Cobalter/vrc_log_viewer/pull/2)、[#3](https://github.com/27Cobalter/vrc_log_viewer/pull/3)、[#4](https://github.com/27Cobalter/vrc_log_viewer/pull/4)、[#5](https://github.com/27Cobalter/vrc_log_viewer/pull/5)、[#6](https://github.com/27Cobalter/vrc_log_viewer/pull/6)
- **2020-05-23 至 2021-02-05** · 27Cobalter/vrc_meta_tool · 格式校验、重试及构建维护。[#2](https://github.com/27Cobalter/vrc_meta_tool/pull/2)、[#3](https://github.com/27Cobalter/vrc_meta_tool/pull/3)、[#4](https://github.com/27Cobalter/vrc_meta_tool/pull/4)、[#5](https://github.com/27Cobalter/vrc_meta_tool/pull/5)、[#8](https://github.com/27Cobalter/vrc_meta_tool/pull/8)、[#7](https://github.com/27Cobalter/vrc_meta_tool/pull/7)、[#9](https://github.com/27Cobalter/vrc_meta_tool/pull/9)、[#10](https://github.com/27Cobalter/vrc_meta_tool/pull/10)、[#11](https://github.com/27Cobalter/vrc_meta_tool/pull/11)、[#12](https://github.com/27Cobalter/vrc_meta_tool/pull/12)、[#13](https://github.com/27Cobalter/vrc_meta_tool/pull/13)
- **2020-07-05** · raft/raft.github.io · 将 RedisRaft 加入实现目录。[#125](https://github.com/raft/raft.github.io/pull/125)
- **2021-04-23** · ledgetech/lua-resty-http · 文档修订。[#239](https://github.com/ledgetech/lua-resty-http/pull/239)
- **2021-05-29** · Songmu/gocredits · 更新 Go 二进制安装说明。[#15](https://github.com/Songmu/gocredits/pull/15)
- **2021-06-24** · awslabs/amazon-documentdb-tools · 增加 Docker 支持。[#3](https://github.com/awslabs/amazon-documentdb-tools/pull/3)
- **2021-07-01** · apognu/gocal · 整理 Go 模块依赖。[#17](https://github.com/apognu/gocal/pull/17)
- **2021-07-11 至 2022-02-19** · koyashiro/rdbms-playground · 数据库管理、资源限制和请求上下文。[#1](https://github.com/koyashiro/rdbms-playground/pull/1)、[#2](https://github.com/koyashiro/rdbms-playground/pull/2)、[#3](https://github.com/koyashiro/rdbms-playground/pull/3)、[#11](https://github.com/koyashiro/rdbms-playground/pull/11)、[#12](https://github.com/koyashiro/rdbms-playground/pull/12)、[#118](https://github.com/koyashiro/rdbms-playground/pull/118)、[#119](https://github.com/koyashiro/rdbms-playground/pull/119)
- **2021-07-29** · metallb/metallb · 网站勘误。[#925](https://github.com/metallb/metallb/pull/925)
- **2021-09-21** · GoogleContainerTools/distroless · 修正 Dockerfile 的复制操作。[#726](https://github.com/GoogleContainerTools/distroless/pull/726)
- **2021-09-27** · microlinkhq/unavatar · 容器化。[#165](https://github.com/microlinkhq/unavatar/pull/165)
- **2021-11-01** · jaytaylor/go-hostsfile · 支持行尾注释。[#6](https://github.com/jaytaylor/go-hostsfile/pull/6)
- **2021-11-14** · k1LoW/mackerel-plugin-prometheus-exporter · ARM 支持与 CI 版本更新。[#1](https://github.com/k1LoW/mackerel-plugin-prometheus-exporter/pull/1)
- **2021-12-30** · miekg/redis · 代码重构。[#7](https://github.com/miekg/redis/pull/7)
- **2022-01-30** · jenkinsci/discord-notifier-plugin · 处理构建失败通知的配置。[#49](https://github.com/jenkinsci/discord-notifier-plugin/pull/49)
- **2022-02-20** · rook/rook · 文档勘误。[#9770](https://github.com/rook/rook/pull/9770)
- **2023-02-02 至 2023-02-03** · nasa9084/go-switchbot · 数据类型与 Go 模块版本。[#7](https://github.com/nasa9084/go-switchbot/pull/7)、[#8](https://github.com/nasa9084/go-switchbot/pull/8)、[#9](https://github.com/nasa9084/go-switchbot/pull/9)
- **2023-02-03** · nasa9084/switchbot-exporter · 支持智能插座。[#4](https://github.com/nasa9084/switchbot-exporter/pull/4)
- **2023-07-30 至 2023-08-03** · Cosgy-Dev/TextToSpeakBot · 修正词典与朗读设置。[#11](https://github.com/Cosgy-Dev/TextToSpeakBot/pull/11)、[#12](https://github.com/Cosgy-Dev/TextToSpeakBot/pull/12)
- **2024-11-13** · misskey-dev/misskey-hub-next · 文档拼写修订。[#262](https://github.com/misskey-dev/misskey-hub-next/pull/262)
- **2025-04-09** · opensearch-project/documentation-website · 对齐 Go 文档与客户端示例。[#9584](https://github.com/opensearch-project/documentation-website/pull/9584)
- **2025-05-20** · opensearch-project/opensearch-go · 修正 Go 使用指南中的格式化输出。[#694](https://github.com/opensearch-project/opensearch-go/pull/694)

## 七、追踪入口

| 查什么 | 第一手入口 |
| --- | --- |
| 学术出版与技术书 | [作者发表目录](https://about.bootjp.me/en/publications/) · [ORCID](https://orcid.org/0009-0003-4493-9626) · [技术书 BOOTH 页](https://bootjp.booth.pm/items/5850168) |
| 博客新文与短笔记 | [主博客订阅](https://bootjp.me/feed) · [Memo 订阅](https://memo.bootjp.me/feed) · [note](https://note.com/bootjp) · [Zenn](https://zenn.dev/bootjp) · [Qiita 作者页](https://qiita.com/bootjp) |
| 代码、片段与服务状态 | [个人 GitHub](https://github.com/bootjp) · [Gist](https://gist.github.com/bootjp) · [作者作品页](https://about.bootjp.me/en/projects/creations/) · [iguagile](https://github.com/iguagile) · [vrc-plugin](https://github.com/vrc-plugin) |
| 演讲、公司长文与录像 | [个人 Speaker Deck](https://speakerdeck.com/bootjp) · [hacomono Speaker Deck](https://speakerdeck.com/hacomono) · [公司博客的 bootjp 检索](https://techblog.hacomono.jp/search?q=bootjp) · [社区活动记录](https://vrc-ta-hub.com/community/50/) · [Connpass 历次议程](https://distributed.connpass.com/event/) |
| 公开职业资料与账号 | [Wantedly 履历](https://www.wantedly.com/id/bootjp) · [Keybase 公开账号关联](https://keybase.io/bootjp) · [GitHub 资料中的社交链接](https://github.com/bootjp) |

**归属与边界。** Gist 上的 Go 哈希基准和设计文档模板分别注明 fork 自 wizjin 和 higeknuckle，已从本人作品数中剔除。个人仓库中的上游示例副本、只有标题的占位库、个人配置以及 Zenn 文章的源码副本也未另计。论文阅读笔记归上田義明，笔记所解说的他人论文不计入其研究发表。私人生活记录、社交流和未公开的工作交付不在本目录内。[Gist 基准的来源标记](https://gist.github.com/bootjp/7ab7b55d2e592d65b78bce8bc263cb5f) · [模板的来源标记](https://gist.github.com/bootjp/58a4ffdd2fc72ad873fa68bc84ced126)
