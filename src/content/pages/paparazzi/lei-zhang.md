---
title: "norevert.com · @resouer"
description: "从《深入剖析 Kubernetes》回到张磊的调度器补丁、虚拟化容器实验、GPU 研究与 OAM 设计。按时间查阅书稿、讲义、录像和开源记录。"
subjectName: "张磊（Lei Zhang）"
paparazziTier: "eminent"
avatarCandidates:
  - url: "https://norevert.com/assets/images/profile.png"
    source: "个人主页"
    profileUrl: "https://norevert.com/"
  - url: "https://avatars.githubusercontent.com/u/1701782?v=4"
    source: "GitHub"
    profileUrl: "https://github.com/resouer"
---

## 〇、线索、身份与快照

读《深入剖析 Kubernetes》第 8 章时，可以带着一个问题去看作者的代码。两个节点都能运行一个 Pod，其中一个已经有了它需要的镜像。调度器该不该把 Pod 放到这台机器上？2016 年，张磊把镜像的本地性写进了[调度器的打分逻辑](https://github.com/kubernetes/kubernetes/pull/20140)。利用本地已有的镜像层可以减少传输量，但调度器还要权衡其他评分项。今天的 [ImageLocality 插件](https://kubernetes.io/docs/reference/scheduling/config/)依然回答这个问题。

[图灵的作者介绍](https://www.ituring.com.cn/book/2760)把这本书、浙江大学的《Docker——容器与容器云》和 Kubernetes 早期维护工作联系在一起。[本人主页](https://norevert.com/)并列写着张磊和 Lei Zhang，链接到 [resouer](https://github.com/resouer)。早期讲义上常见的 Harry Zhang 也能通过[署有姓名与账号的自荐讲义](https://speakerdeck.com/resouer/self-nominate-wg-multitenancy-lei-harry-zhang)核对。以下只收有这些线索互证的公开技术作品。

**第二档「领域标杆」**。从镜像本地性到与微软共同提出的 [Open Application Model](https://opensource.microsoft.com/blog/2019/10/16/announcing-open-application-model/)，张磊先后参与了集群调度和应用交付两层的设计。他创建的 [KubeVela](https://github.com/kubevela/kubevela) 把应用模型做成了可编程的交付平台。2023 年，CNCF 收录了招商银行等[生产使用案例](https://www.cncf.io/blog/2023/02/27/kubevela-brings-software-delivery-control-plane-capabilities-to-cncf-incubator/)，项目也持续维护[采用者清单](https://github.com/kubevela/community/blob/main/ADOPTERS.md)。这条从设计、实现到其他团队使用的记录，和教材里能逐项复查的上游工作，共同构成本档的依据。

### 从书回到代码

| 想弄清的问题 | 纸书与极客时间专栏 | 读完再看 |
| --- | --- | --- |
| 容器里的进程看得见什么，又能用多少资源？ | 第 2 章，对读[进程](https://time.geekbang.org/column/article/14642)、[隔离与限制](https://time.geekbang.org/column/article/14653)、[容器镜像](https://time.geekbang.org/column/article/17921)。 | 分开考察 namespace 对可见范围的影响、cgroup 的资源约束和 rootfs 提供的文件视图。 |
| 一个 MySQL 副本消失后，谁来补，数据又跟谁走？ | 5.4、5.6 至 5.8 节，对读[控制器模型](https://time.geekbang.org/column/article/40583)和[有状态应用实践](https://time.geekbang.org/column/article/41217)。 | 对照[第 52 讲答疑](https://time.geekbang.org/column/article/73790)和[本站纸书导读](/stacks/深入剖析kubernetes/)，分别追踪 Pod 的名字、序号与卷声明。 |
| 过滤、打分和抢占分别解决什么问题？ | 8.2 至 8.4 节，对读[默认调度器](https://time.geekbang.org/column/article/69890)、[调度策略](https://time.geekbang.org/column/article/70211)和[抢占机制](https://time.geekbang.org/column/article/70519)。 | 先看下文的等价类缓存实验，再按[调度框架](https://kubernetes.io/docs/concepts/scheduling-eviction/scheduling-framework/)查今天的扩展点。 |
| 申请一块 GPU，谁选节点，谁分配设备？ | 8.5 节，对读[第 44 讲](https://time.geekbang.org/column/article/70876)。 | 把微软的 [KubeGPU 原型](https://github.com/microsoft/KubeGPU)和今天 kubelet 的[拓扑管理策略](https://kubernetes.io/docs/tasks/administer-cluster/topology-manager/)并排读，留意两者各自在何处作决策。 |
| 沙箱、容器和运行时的边界在哪里？ | 第 9 章，对读[SIG Node](https://time.geekbang.org/column/article/71056)、[CRI](https://time.geekbang.org/column/article/71499)和[Kata 与 gVisor](https://time.geekbang.org/column/article/71606)。 | 纸书基于 v1.18。Kubernetes [在 v1.24 移除了内置 dockershim](https://kubernetes.io/blog/2022/05/03/kubernetes-1-24-release-announcement/)，实际配置请对照[当前 CRI 文档](https://kubernetes.io/docs/concepts/containers/cri/)。 |

### 履历能确认到哪里

- **浙江大学与 HyperHQ**　张磊在[专栏开篇](https://time.geekbang.org/column/article/14252)回忆，2012 年在浙大组织云计算与 PaaS 研究，从 Cloud Foundry 开始接触容器。据个人主页，他在计算机软件工程方向攻读博士学位，后离校创业。他回忆 2014 年后开始远程全职做上游开发。个人主页另记载，他在 HyperHQ 开发 Hyper.sh、参与 Kata Containers，HyperHQ 后由蚂蚁金服收购。这两段自述没有给出可核对的入职日。
- **微软研究院与阿里巴巴**　[2018 年 KubeCon 讲者介绍](https://events19.lfasiallc.com/events/kubecon-cloudnativecon-china-2018/)记载他曾是微软研究院访问学者。他在这一时期研究基于 Kubernetes 的深度学习基础设施，KubeGPU 留有他拆分模块的合并记录。同年 [ArchSummit 深圳站](https://archsummit.infoq.cn/2018/shenzhen/presentation/496)已用阿里巴巴职衔介绍他。后来他参与阿里的大规模 Kubernetes 集群管理和虚拟集群设计。[CNCF 的履历](https://www.cncf.io/blog/2021/02/02/welcome-to-our-5-new-toc-members/)也列出 Hyper 和 Microsoft Research 两段经历。
- **开源社区**　阿里云的[人物介绍](https://developer.aliyun.com/article/780607)将早期维护者和 CNCF 大使经历分别记在 2015、2016 年。2019 年应用交付 SIG 的联席主席名单和 2021 年 TOC 的当选公告均可由基金会核实。下文按当年的职务记录。
- **微软与 NVIDIA**　[本人履历](https://norevert.com/)另列微软 Partner Software Architect / Director，涉及 CoreAI 计算平台、[SRE Agent](https://learn.microsoft.com/en-us/azure/sre-agent/overview) 和 [Foundry Agent Service](https://learn.microsoft.com/en-us/azure/foundry/agents/overview)。排在首位的是 NVIDIA Distinguished Engineer，负责面向大模型训练和推理的 [DGX Cloud Lepton](https://docs.nvidia.com/dgx-cloud/lepton/get-started/index.html)。产品文档用于说明项目范围，个人分工依据本人自述。

**任职信息的时间边界**　核对日为 **2026-12-25**。个人站[最近可见的履历修订](https://github.com/resouer/resouer.github.io/commit/54166f5c15e40766d24941fd80cfdf175890a546)在 2026-05-10，GitHub 资料仍列 NVIDIA。[Intent Lab 官网](https://intentlab.ai/)及[公开文章](https://intentlab.ai/blog)未找到能确认本人任职和入职月份的材料。尚无法确认他在 2026 年 5 月加入 Intent Lab，也无法据此推断他有兼任或离职的情况。

### 这份目录覆盖什么

资料截于 **2026-12-25**。下列条目在各主题内按时间从早到晚排列。书用出版日，文章用刊发日，视频与幻灯片用平台公开日，会议与上传时间不同的场次另注明。代码按合并日，讨论和未合并实验按提出日，个人仓库与 Gist 按创建日，GitHub 日期取 UTC。

| 归档 | 逐项核对的范围 |
| --- | --- |
| 写作与教学 | [个人博客归档](https://norevert.com/blog/)只有一篇建站说明。技术写作另查图灵、InfoQ、极客时间、Kubernetes、阿里云、CNCF 和项目博客。以课程为一个作品，单讲作为阅读入口。 |
| 讲义与录像 | 对应个人主页列出的 16 项演讲与发布活动，逐页核对 [Speaker Deck](https://speakerdeck.com/resouer) 的 15 份讲义，另列 17 段公开会议录像和阿里云专场回放。同题讲义与视频放在一起，讲者以标题页和主办方资料为准。 |
| 个人代码 | [GitHub](https://github.com/resouer?tab=repositories) 返回 220 个公开仓库，其中 207 个标为 fork。余下 13 个中，8 个项目按仓库资料列入，个人站另作来源。排除[仅有说明的仓库](https://github.com/resouer/clustermanager)、[从他人项目复制的示例](https://github.com/resouer/glusterfs-kubernetes)和两个从 Google Code 转存的项目。39 条公开 Gist 中选录 25 条技术示例与笔记。 |
| 协作项目 | [按 resouer 检索](https://github.com/search?q=author%3Aresouer+is%3Apr+is%3Amerged+is%3Apublic&type=pullrequests)到 60 个仓库中的 497 条已合并 PR，包含代码、设计、文档和维护工作。下文链接其中 28 个仓库的 98 条，另列议题与未合并实验。 |

八个主题共 164 条带日期的记录，一条可能合并了讲义、录像或后续修订。项目里程碑只用来说明作品的后续变化。未逐条收录社交动态、重复转载、测试日志和例行维护。仅凭同名无法确认的论文和演讲均未归入。

## 一、从 Cloud Foundry 到容器云

早期的 Cloud Foundry 补丁从用户能直接遇到的问题入手。没有可用的执行节点时，应用为什么启动不起来，调用者能从返回值看出来吗？到了 2015 年写 Borg 时，讨论对象已经扩大到整个集群怎样分配资源。

2012 至 2014 年的五个个人仓库可以从 resouer 账号访问，但部分旧提交没有关联到该账号。这里作为早期技术资料收录，无法仅凭仓库归属确认每个项目的原作者。

- 2012-11-01 [rnats](https://github.com/resouer/rnats) · Ruby 项目。让 RabbitMQ 客户端沿用熟悉的 NATS 调用方式。
- 2013-01-16 [env](https://github.com/resouer/env) · Cloud Foundry 示例，用小应用观察运行环境。
- 2013-03-19 [应用下载时的 HTTP 405](https://github.com/cloudfoundry-attic/cf-release/pull/18) · cf-release 合并记录。随后在 2013-08-06 处理了[从新版 Cloud Controller 下载的问题](https://github.com/cloudfoundry-attic/cf-release/pull/112)。
- 2013-03-27 [nise_bosh](https://github.com/resouer/nise_bosh) · 个人仓库中的轻量 BOSH 模拟器，包含命令行程序、库和测试。
- 2013-07-29 [x-plat-release](https://github.com/resouer/x-plat-release) · Cloud Foundry 组件打包实验，保留了 DEA 子模块的引用。
- 2014-01-06 [redis-lock](https://github.com/resouer/redis-lock) · Redis 分布式锁演示，适合对照实现读，作者将它标为 demo。
- 2014-04-15 [用闭包生成斐波那契数列](https://gist.github.com/resouer/10739898) · Go 练习。接下来分别演练了 [error 接口](https://gist.github.com/resouer/10960783)、[HTTP Handler](https://gist.github.com/resouer/10990685) 和[二叉树等价性](https://gist.github.com/resouer/11145338)。
- 2014-05-22 [Cloud Foundry Java 客户端调用示例](https://gist.github.com/resouer/27ba839831ca43f44c8e) · Gist。对照 2014-07-09 合入客户端的[配额管理与单元测试](https://github.com/cloudfoundry/cf-java-client/pull/196)。
- 2014-08-07 [没有可用 DEA 时返回错误](https://github.com/cloudfoundry/cloud_controller_ng/pull/276) · Cloud Controller。DEA 是当时负责启动应用实例的执行组件。
- 2014-12-16 [让开发环境可指定 kuber box 的位置](https://github.com/kubernetes/kubernetes/pull/2929) · 本次检索到张磊在 Kubernetes 主仓最早合并的 PR。
- 2015-02-19 [用 Flannel 部署多节点 Ubuntu 集群](https://github.com/kubernetes/kubernetes/pull/3922) · Kubernetes 安装脚本。3 月又修复了[同一台机器兼任主节点和工作节点的情形](https://github.com/kubernetes/kubernetes/pull/6060)。
- 2015-03-04 [调整 Docker 的跨域访问参数](https://github.com/moby/moby/pull/10586) · 现收录于 Moby。3 月 31 日另补了 [Linux capabilities 说明表](https://github.com/moby/moby/pull/11861)。
- 2015-07-14 [从 Borg 到 Kubernetes（一）](https://www.infoq.cn/article/docker-container-cluster-management-part-01) · InfoQ。按任务、资源、控制平面和调度方式拆解两套系统。
- 2015-07-27 [从 Borg 到 Kubernetes（二）](https://www.infoq.cn/article/docker-container-cluster-management-part-02) · InfoQ。接着讨论利用率、资源回收，以及不同优先级的负载如何共存。
- 2015-09-01 [《Docker——容器与容器云》](https://book.douban.com/subject/26593175/) · 人民邮电出版社，浙江大学 SEL 实验室署名。初版 ISBN 9787115401106。张磊是主要作者之一。
- 2015-09-15 [关于 Docker、开源，以及教育的尝试](https://segmentfault.com/a/1190000003747648) · 图灵访谈。张磊谈及实验室的技术分工、Cloud Foundry 协作方式和写书经历。
- 2015-10-10 [init](https://github.com/resouer/init) · 环境初始化脚本，保留完整与简化两个入口。
- 2016-01-13 [解读 2015 之容器篇：扩张与进化](https://www.infoq.cn/news/2015-review-container-chapter-expansion-and-evolution) · InfoQ 年度回顾。可以看到 Pod、卷与网络模型在编排竞争中的位置。
- 2016-10-17 [《Docker——容器与容器云》第 2 版](https://www.ituring.com.cn/book/1899) · 图灵书目。实验室按 Docker 1.10 和 Kubernetes 1.2 更新，ISBN 9787115435040。
- 2018-01-08 [解读 2017 之容器篇：后 Kubernetes 时代](https://www.infoq.cn/news/2017-container-Kubernetes) · InfoQ。与两年前的回顾对读，可以看到关注点从编排系统的竞争转向围绕 Kubernetes 的分工。

## 二、把虚拟机的隔离边界放到 Pod 上

Hyper.sh 提供容器云服务，Hypernetes 把虚拟化容器接进集群，Frakti 对接 Kubernetes 的运行时接口。到 Kata Containers 1.0 发布时，Hyper 的 runV 与 Intel 的 Clear Containers 汇合。沿着这几层去看，能分清一处代码是在处理调度后的请求、创建沙箱，还是在沙箱里启动进程。

### Hyper.sh 的七篇入门实验

HyperHQ 的博客仓库保留了 Markdown 源码。下面七篇的文件署名均为 hyper，张磊的账号提交了相应稿件。日期按文稿记录，旧服务的操作步骤留作技术史料。

- 2016-05-09 [在容器中运行 Hello World](https://github.com/hyperhq/blog.hyper.sh/blob/master/blog/source/learn-hyper_-by-examples-hello-world-in-a-container.md) · 从创建到查看执行结果，附[原稿提交](https://github.com/hyperhq/blog.hyper.sh/pull/1)。
- 2016-05-10 [运行自己的应用](https://github.com/hyperhq/blog.hyper.sh/blob/master/blog/source/learn-hyper_-by-examples-run-your-application.md) · [应用示例的提交](https://github.com/hyperhq/blog.hyper.sh/pull/2)。
- 2016-05-11 [连接多个容器](https://github.com/hyperhq/blog.hyper.sh/blob/master/blog/source/learn-hyper_-by-examples-network-container.md) · [容器网络稿件](https://github.com/hyperhq/blog.hyper.sh/pull/3)。
- 2016-05-12 [管理数据卷](https://github.com/hyperhq/blog.hyper.sh/blob/master/blog/source/learn-hyper_-by-examples-data-volume.md) · [存储示例的提交](https://github.com/hyperhq/blog.hyper.sh/pull/5)。
- 2016-06-01 [启动 Jenkins 服务](https://github.com/hyperhq/blog.hyper.sh/blob/master/blog/source/launch-your-jenkins-server-on-hyper.md) · [持续集成示例](https://github.com/hyperhq/blog.hyper.sh/pull/4)。
- 2016-07-26 [在 Hyper.sh 中运行桌面应用](https://github.com/hyperhq/blog.hyper.sh/blob/master/blog/source/run-desktop-applications-in-hyper_.md) · [原稿提交](https://github.com/hyperhq/blog.hyper.sh/pull/6)。
- 2016-08-14 [与 DigitalOcean 对照部署 OpenVPN](https://github.com/hyperhq/blog.hyper.sh/blob/master/blog/source/hyper_vs_digitalocean_round_2_vpn_server.md) · 系列第二篇，[提交记录](https://github.com/hyperhq/blog.hyper.sh/pull/8)。

### Hypernetes、Frakti、CRI 与 Kata

- 2016-03-18 [独立容器运行时调用示例](https://gist.github.com/resouer/112448583601f452a80f) · Gist，用两个 Go 文件分别表达调用端与服务端。
- 2016-04-01 [让 Heapster 根据标签采集指标](https://github.com/hyperhq/hypernetes/pull/86) · Hypernetes。随后加入了[终端参数](https://github.com/hyperhq/hypernetes/pull/92)和[容器退出消息](https://github.com/hyperhq/hypernetes/pull/100)。
- 2016-05-24 [Hypernetes 的安全与多租户设计](https://kubernetes.io/blog/2016/05/hypernetes-security-and-multi-tenancy-in-kubernetes/) · Kubernetes 官方博客，Harry Zhang 与 Pengfei Ni 合著。把虚拟机隔离、网络与存储放在同一张架构图中。
- 2016-07-04 [Frakti 早期架构图与待办清单](https://github.com/kubernetes-retired/frakti/pull/5) · 记录运行时对接还在进行时的项目范围。
- 2016-07-05 [关闭遗漏的 controlPipe](https://github.com/containerd/containerd/pull/276) · containerd 的资源清理修复。
- 2016-08-26 [服务容器的命名](https://github.com/hyperhq/hyperd/pull/413) · HyperContainer 守护进程 hyperd 的实现。
- 2016-09-28 [Hypernetes 的多租户与安全隔离](https://speakerdeck.com/resouer/hypernetes-multi-tenant-and-secure-kubernetes) · LinuxCon Europe 2016 讲义。标题页可以核对 Harry 与 Lei 两个名字。
- 2016-10-04 [允许自定义基础容器镜像](https://github.com/kubernetes/kubernetes/pull/33488) · Kubernetes CRI。可对照 10 月 21 日的 [CRI-O 沙箱笔记](https://gist.github.com/resouer/6ad3ec445cdab0ab3a8e5149a734d294)。
- 2016-11-23 [Frakti 的 Pod 级 QoS](https://github.com/kubernetes-retired/frakti/pull/46) · 同一资源约束在不同运行时中的落点，随后可见 [dockershim 修复](https://github.com/kubernetes/kubernetes/pull/38457)、[CRI-O 实现](https://github.com/cri-o/cri-o/pull/271)和 [systemd 路径](https://github.com/kubernetes/kubernetes/pull/38673)。
- 2017-01-10 [Frakti 支持容器卷](https://github.com/kubernetes-retired/frakti/pull/60) · 查看卷如何随容器请求进入虚拟化运行时。
- 2017-03-20 [让 Docker 和 Hyper 两种运行时共存](https://github.com/kubernetes-retired/frakti/pull/93) · Frakti。三天后的 [v0.1 发布笔记](https://gist.github.com/resouer/aae1d7b0ed53fd44af0d690d241881b8)解释了特权 Pod 的例外。
- 2017-04-10 [借助 CRI 把虚拟化容器带入 Kubernetes](https://www.youtube.com/watch?v=phN1Ru0aDa4) · 柏林 KubeCon，CNCF 录像与 [2017-06-28 讲义](https://speakerdeck.com/resouer/success-of-cri-bringing-hypervisor-based-container-to-kubernetes)。
- 2017-05-11 [用 OpenStack、Kubernetes 和 HyperContainer 搭建 NFV 平台](https://www.youtube.com/watch?v=dATYAyVTdtU) · OpenStack Summit，[2017-05-28 讲义](https://speakerdeck.com/resouer/kubernetes-plus-openstack-plus-hypercontainer-equals-the-container-platform-for-nfv)保留了组件关系图。
- 2017-08-18 [更新 Frakti 使用 Cinder 块设备卷的说明](https://github.com/kubernetes-retired/frakti/pull/210) · 可继续查看它在 10 月处理的 [hostPath 异常路径](https://github.com/kubernetes-retired/frakti/pull/246)。
- 2018-01-11 [虚拟化容器运行时如何接入 CSI](https://github.com/container-storage-interface/spec/issues/166) · 存储接口讨论。挂载发生在宿主机上时，来宾系统怎样看到卷？
- 2018-03-17 [containerd 与 Kata 的集成设计](https://github.com/cncf/mentoring/pull/46) · CNCF 导师计划，接续 [1 月的选题](https://github.com/cncf/mentoring/pull/33)。
- 2018-05-04 [CRI 与容器运行时的第二次兴起](https://www.youtube.com/watch?v=gVqa1cNIZT0) · 哥本哈根 KubeCon，Harry Zhang 与 Xu Wang。
- 2018-05-22 [Kata Containers 1.0 发布说明](https://superuser.openinfra.org/articles/kata-containers-1-0/) · OpenInfra 项目背景资料，明确交代 Clear Containers 和 runV 两条来源。
- 2018-12-15 [手工接通 Kubernetes、containerd 与 Kata](https://www.youtube.com/watch?v=E_yts67c-po) · 西雅图 KubeCon 实作课，Lei Zhang 与 Xu Wang。
- 2018-12-17 [CRI 与 ShimV2](https://developer.aliyun.com/article/679993) · 阿里云署名文章。顺着容器生命周期看 containerd 与运行时之间的接口。
- 2019-05-23 [安全运行时、CRI 与 RuntimeClass 如何支持 Serverless](https://www.youtube.com/watch?v=2_je65FCltk) · 巴塞罗那 KubeCon，与 Xiaoyu Zhang 合讲。
- 2021-04-21 [containerd 与 Kata 作为 Kubernetes 运行时](https://www.youtube.com/watch?v=dc1HtReuNzQ) · CNCF 录像上传日。场次是 **2018 年上海 KubeCon**，个人主页列出共同讲者 Fupan Li。

## 三、调度器怎样少做一遍工作

镜像本地性关心挑哪台机器，等价类缓存关心一个判断能用几次。后者最有意思的地方在于失效条件。两个 Pod 即使请求同样多的 CPU，挂载的卷不同，能去的节点也可能不同。顺着下面几次修改，正好能看见缓存的边界是怎样被一点点补出来的。

- 2016-02-06 [ImageLocalityPriority](https://github.com/kubernetes/kubernetes/pull/20140) · Kubernetes 合并实现。根据所需镜像在节点上已缓存的总大小为节点打分。
- 2016-08-18 [等价类与调度缓存的最初方案](https://github.com/kubernetes/kubernetes/pull/30844) · 最初的完整实现，未合并，后续工作拆成多个补丁。
- 2016-10-10 [怎样识别一组等价的 Pod](https://github.com/kubernetes/kubernetes/pull/31605) · 实现第一部分。10 月 18 日又为[启用缓存改造调度器](https://github.com/kubernetes/kubernetes/pull/34685)。
- 2016-12-19 [使用污点和容忍安排节点维护](https://gist.github.com/resouer/45a5b5a8f6c7a5381fd9002753133910) · 操作笔记，展示怎样限制新 Pod 进入节点。
- 2017-03-28 [更新等价类对过滤条件的缓存算法](https://github.com/kubernetes/kubernetes/pull/41541) · Kubernetes 调度器实现。
- 2017-07-19 [保存并复用过滤结果](https://github.com/kubernetes/kubernetes/pull/36238) · 原始方案拆分后的关键补丁。还可检查 [8 月补入的测试](https://github.com/kubernetes/kubernetes/pull/49863)。
- 2017-08-17 [加入调度器评审名单](https://github.com/kubernetes/kubernetes/pull/50650) · Kubernetes 仓库的 reviewer 记录，可与早年的维护者身份分开核对。
- 2017-11-09 [抢占能否消除扩展调度器的失败原因](https://github.com/kubernetes/kubernetes/issues/55415) · 设计讨论，区分可通过腾出资源解决的失败与其他限制。
- 2017-12-05 [把 PVC 纳入等价类哈希](https://github.com/kubernetes/kubernetes/pull/56577) · 与 [12 月修订的设计文档](https://github.com/kubernetes/community/pull/1031)对读。
- 2018-01-11 [等价类缓存的阶段性提案](https://gist.github.com/resouer/0160d070fbd3bef22b8fef5690ab421a) · Gist，记录从 Alpha 向 Beta 推进的目标。
- 2018-02-15 [修复卷过滤条件的处理](https://github.com/kubernetes/kubernetes/pull/59335) · 查看卷相关状态变化如何影响前一次调度的结论。
- 2018-02-22 [资源配额中的优先级](https://github.com/kubernetes/community/pull/933) · Kubernetes 社区设计文档。
- 2018-03-20 [为扩展调度器增加抢占接口](https://github.com/kubernetes/kubernetes/pull/58717) · 结合[示例实现](https://github.com/kubernetes/examples/pull/205)阅读。
- 2018-03-31 [集成测试中的等价类缓存](https://github.com/kubernetes/kubernetes/pull/59533) · 验证开启缓存后原有调度行为是否保持一致。
- 2018-04-19 [拆开 Pod 优先级与抢占](https://github.com/kubernetes/kubernetes/pull/62243) · 同步见 [Kubernetes 文档变更](https://github.com/kubernetes/website/pull/8144)。
- 2018-05-15 [镜像本地性应否默认启用](https://github.com/kubernetes/kubernetes/issues/63842) · 这是讨论入口。同日另有[简化等价类缓存实现](https://github.com/kubernetes/kubernetes/pull/63603)的合并记录。
- 2018-05-18 [等价类缓存性能测试](https://gist.github.com/resouer/5f9cdcd2889da7c4a183c277016b5412) · 记录了测试机器、基线提交和负载条件，适合用来检查实验能说明什么。
- 2018-07-19 [把等价类缓存改成两级](https://github.com/kubernetes/kubernetes/pull/65714) · 对读 8 月 21 日的 [`sync.Map` 改动](https://github.com/kubernetes/kubernetes/pull/66862)，观察并发访问下的数据组织。
- 2018-07-24 [抢占前先问扩展调度器是否关心这个 Pod](https://github.com/kubernetes/kubernetes/pull/66291) · 从[问题报告](https://github.com/kubernetes/kubernetes/issues/66289)追到修正。

## 四、从节点到控制器，怎样教人读 Kubernetes

- 2015-10-14 [在 Kubernetes 中表达 volumes-from](https://gist.github.com/resouer/378bcdaef1d9601ed6aa) · 一个小型 Pod 清单，记录早期容器之间共享数据的做法。
- 2016-08-20 [用 Init Container 准备 Java 应用](https://gist.github.com/resouer/4db02786190a09e1573a1525cdafe5dc) · 对照前一份清单，看准备工作如何与应用启动分开。
- 2016-11-16 [从实现看容器编排与管理系统](https://www.youtube.com/watch?v=_vd0xMjWOD8) · 西雅图 KubeCon，比较 Kubernetes、SwarmKit 和 Mesos。[次年上传的讲义](https://speakerdeck.com/resouer/container-orchestration-and-management-systems-comparison-from-technical-view)保留了三者的设计对照。
- 2017-06-03 [Kubernetes Node Under the Hood](https://speakerdeck.com/resouer/kubernetes-node-under-the-hood) · Speaker Deck。从节点一侧解释 Pod 的运行过程。
- 2017-06-28 [Kubernetes Walk Through from Technical View](https://speakerdeck.com/resouer/kubernetes-walk-through-from-technical-view) · Speaker Deck。从 Borg、Omega 讲到 Kubernetes 的对象和控制逻辑。
- 2017-08-31 [Kubernetes Programming Pattern](https://speakerdeck.com/resouer/kubernetes-programming-pattern) · GopherCon China 讲义。把 CRD、控制器和代码生成放进同一套扩展实例。
- 2018-01-20 [在 Kubernetes 上试用 Rook](https://gist.github.com/resouer/2b45b9dbcaf29681ebfead77459c0cd9) · 存储实验笔记，记录当时的 Ceph 客户端准备和集群操作。
- 2018-07 [Kubernetes 项目与“基础设施民主化”的探索](https://archsummit.infoq.cn/2018/shenzhen/presentation/496) · ArchSummit 深圳站，议题页附讲者介绍和分享提纲。
- 2018-08-27 [《深入剖析 Kubernetes》专栏](https://time.geekbang.org/column/intro/100015201) · 极客时间[开篇词](https://time.geekbang.org/column/article/14252)上线。课程从 Linux 进程讲到控制器、调度与运行时。页首的对照表可直接跳到对应讲次。
- 2018-12 [Kubernetes 的应用](https://archsummit.infoq.cn/2018/beijing/track/440) · ArchSummit 北京站。张磊负责专题策划，四场报告各有讲者。
- 2019 [Kubernetes：赢开发者赢天下](https://time.geekbang.org/column/article/74278) · 极客时间结束语。另有 2019-02-27 的[容器生态展望](https://time.geekbang.org/column/article/83596)。
- 2019-05-02 [第一堂“云原生”课](https://speakerdeck.com/resouer/cncf-x-alibaba-yun-yuan-sheng-ji-zhu-gong-kai-ke) · CNCF 与阿里巴巴云原生技术公开课的导论讲义。
- 2019-08-28 [Katacoda Scenarios](https://github.com/resouer/katacoda-scenarios) · 个人实验仓库，保留 hello-world 场景文件。
- 2019-12-02 [什么是云原生？](https://developer.aliyun.com/article/737062) · 阿里云署名文章，回顾云原生技术的演变与应用开发方式。
- 2021-03-29 [《深入剖析 Kubernetes》纸书](https://www.ituring.com.cn/book/2760) · 张磊著，人民邮电出版社，图灵原创，ISBN 9787115560018。与专栏按章节对读时，可先定位题目，两个版本的序号不同。

## 五、集群扩大以后，租户如何各自管理资源

一个团队只想管理自己的应用，另一个团队还想安装 CRD、创建命名空间。即使各分给他们一个 namespace，第二个团队还是缺少集群级的操作空间。Virtual Cluster 给租户提供了自己的控制平面。这样一来，租户眼里的集群对象，怎样对应到底层真正执行工作的对象？

- 2019-02-27 [Kubernetes at Alibaba at Web Scale](https://speakerdeck.com/resouer/kubernetes-at-alibaba-at-web-scale) · Xiang Li 与 Lei Zhang 的 Meetup 讲义，介绍阿里集群管理架构。
- 2019-05-02 [电商业务迁往云原生的经验](https://speakerdeck.com/resouer/lessons-learned-from-migrating-e-business-giant-to-cloud-native) · 个人账号讲义。另有同主题的[上海站录像](https://www.youtube.com/watch?v=o-n6h8wXpg8)，Linux Foundation 于 2019-07-10 发布，讲者是 Lei Zhang 与 Siyu Wang。
- 2019-05-23 [深入 Virtual Kubelet](https://www.youtube.com/watch?v=v9cwYvuzROs) · 与 Jeremy Rickard 合讲。将外部算力接成一个节点，与下面的租户控制平面形成对照。
- 2019-05-24 [超大规模组织怎样采用上游 Kubernetes](https://www.youtube.com/watch?v=ptOLV2wjQUw) · 巴塞罗那 KubeCon，与 Jun Chen 合讲。
- 2019-06-04 [多租户工作组自荐与阿里的两种方案](https://speakerdeck.com/resouer/self-nominate-wg-multitenancy-lei-harry-zhang) · 四页讲义，比较共享集群与每租户虚拟集群。
- 2019-06-06 [Helm Hub China](https://speakerdeck.com/resouer/helm-hub-china-project-from-alibaba-cloud) · 与 Hongchao Deng 共同署名，讨论 Helm Hub 的本地镜像。
- 2019-06-19 [KubeCon 中国站动手实验](https://github.com/alibaba-archive/workshop/pull/1) · 阿里巴巴存档仓库。可继续查看 [Guestbook 的 Kruise Chart](https://github.com/alibaba-archive/workshop/pull/3)、[加入 Sidecar 的修改](https://github.com/alibaba-archive/workshop/pull/7)和 [OpenKruise 对应的讲习材料](https://github.com/openkruise/kruise/pull/32)。
- 2019-06-20 [Virtual Cluster：为基于命名空间的多租户补上集群视图](https://www.cncf.io/blog/2019/06/20/virtual-cluster-extending-namespace-based-multi-tenancy-with-a-cluster-view/) · Fei Guo 与 Lei Zhang 在 CNCF 合著。与[已归档的原型代码](https://github.com/kubernetes-retired/multi-tenancy/tree/master/incubator/virtualcluster)对读，跟踪租户控制平面、同步器和底层集群的分工。

## 六、应用交付，从 OAM 的对象到 KubeVela 的工作流

把一个服务扩到三个副本，这个“三”该由写服务的人填，还是由负责生产环境的人填？沿着张磊公开的 YAML，可以看到同一个应用怎样从一组分散的声明变成一个可以携带交付步骤的对象。讨论稿、规范变更和运行时实现各走了一段路。

### 应用模型与早期实现

- 2019-07-31 [谁拥有应用组件，谁负责清理](https://github.com/oam-dev/spec/issues/70) · OAM 规范讨论。
- 2019-08-27 [为 Scope 换用更通用的例子](https://github.com/oam-dev/spec/pull/96) · 规范仓库的合并记录。
- 2019-09-17 [如果开发者也想决定 Trait 呢](https://github.com/oam-dev/spec/issues/153) · 从一个角色重叠的问题，讨论开发和运维各自能表达什么。
- 2019-10-08 [云计算生态价值点正迅速聚焦到“应用”上](https://developer.aliyun.com/article/720147) · 张磊在阿里云发表的文章。
- 2019-10-16 [阿里云与微软联合公布 OAM](https://opensource.microsoft.com/blog/2019/10/16/announcing-open-application-model/) · 微软发布稿，亦是张磊个人演讲目录中上海 QCon 发布场次所指向的资料。设计文本见[模型仓库](https://github.com/oam-dev/spec)。
- 2019-11-05 [能否一次给多个应用附加运行特性](https://github.com/oam-dev/spec/issues/247) · OAM 的 Global Traits 讨论。
- 2019-11-14 [第一份应用样例](https://gist.github.com/resouer/18ee3e4df041a1464ec29eaf8bcc8be6) · 观察 v1alpha1 的 `ApplicationConfiguration` 怎样组织组件。
- 2019-12-20 [从阿里巴巴的实践看开放应用模型](https://www.infoq.com/articles/oam-alibaba/) · Xiang Li 与 Lei Zhang 在 InfoQ 合著。用集群维护者、开发者和应用运维者的不同职责解释对象划分。
- 2020-01-19 [Hello World 旧写法](https://gist.github.com/resouer/d2a0f9846df65ae478f472889e4839d7)与[新写法](https://gist.github.com/resouer/8776830bb48238f615f17c5273539622) · 两份同日发布的 Gist，可逐项比较工作负载和运维特性的声明。
- 2020-02-05 [用 OAM 表达 Knative 的服务与伸缩](https://github.com/oam-dev/rudr/issues/534) · Rudr 讨论与[应用清单](https://gist.github.com/resouer/bd6687160f4af5cbdf60709ccd2ca01b)。另有[两者关系的文档修订](https://github.com/oam-dev/rudr/pull/543)。
- 2020-03-25 [复杂交付场景应怎样建模](https://github.com/oam-dev/spec/issues/341) · OAM 规范讨论。
- 2020-04-13 [OAM v1alpha2 有哪些变化](https://speakerdeck.com/resouer/whats-new-in-oam-v1alpha2-spec) · 这份讲义由 resouer 上传，标题页写的是 **Ryan Zhang**。保留为关联资料，未计入张磊本人署名的讲义。
- 2020-05-02 [v1alpha2 发布前仍待处理的问题](https://github.com/oam-dev/spec/issues/353) · 配合上一份讲义核查最终采用的设计。
- 2020-06-04 [与微软、Crossplane 社区发布 OAM Kubernetes 实现和核心依赖库](https://developer.aliyun.com/article/763691) · 阿里云署名文章。
- 2020-06-25 [OAM as Kubernetes Application Definition](https://speakerdeck.com/resouer/oam-as-kubernetes-application-definition) · Speaker Deck。以 Kubernetes 扩展对象表达应用定义。
- 2020-08-04 [Rudr 命令行帮助快照](https://gist.github.com/resouer/cc3120841f936a1af202c09fc924b6ef) · 与四天后合入的[将仓库转为只读的变更](https://github.com/oam-dev/rudr/pull/562)对读。
- 2020-08-11 [用 CUE 描述 OAM 应用](https://gist.github.com/resouer/8bae1353df470a281df9f67d31671eac) · 用一个前端组件演示组件与 Trait 如何组合。
- 2020-08-12 [跨云标准化应用定义](https://speakerdeck.com/resouer/standardizing-applications-for-the-cloud-at-a-global-scale) · 与 Jared Watts 合讲，另有 [2020-09-04 发布的 KubeCon 欧洲站录像](https://www.youtube.com/watch?v=X5WBmPXBSCE)。
- 2020-09-16 [重新组织 OAM 规范文档](https://github.com/oam-dev/spec/pull/406) · 同月为 Crossplane 的[运行时注明支持的模型版本](https://github.com/crossplane/oam-kubernetes-runtime/pull/209)。
- 2020-10-04 [按新设计调整 Trait 一节](https://github.com/oam-dev/spec/pull/409) · 后续再加入[控制平面的对象](https://github.com/oam-dev/spec/pull/416)。

### 从设计稿到交付平台

- 2020-10-09 [KubeVela 设计文档](https://github.com/kubevela/kubevela/pull/364) · 早期架构和项目说明。还可查看当月的[路线图和扩展文档](https://github.com/kubevela/kubevela/pull/454)。
- 2020-11-06 [KubeVela 的基础概念](https://github.com/kubevela/kubevela/pull/516) · 从使用者角度组织平台入口。
- 2020-11-11 [早期 vela.yaml 示例](https://gist.github.com/resouer/ed93573fd8f89710a6db03a0d4f89b60) · 将构建文件、镜像与服务配置写在一起。
- 2020-11-30 [My dream platform](https://gist.github.com/resouer/fa02577e3a380f91aeef0385c2a2316d) · 个人短记。从安装、描述一个容器需要几行字，谈到理想平台应给用户留下多少配置工作。
- 2020-12-07 [基于 OAM 和 Kubernetes 的可扩展应用平台](https://kubevela.io/blog/2020/12/7/kubevela-the-extensible-app-platform-based-on-open-application-model-and-kubernetes/) · Lei Zhang 与 Fei Guo 合著。项目博客和 [The New Stack 版本](https://thenewstack.io/kubevela-the-extensible-app-platform-based-on-open-application-model-and-kubernetes/)为同篇文章。
- 2021-01-21 [在概念文档中引入 Application CRD](https://github.com/kubevela/kubevela/pull/912) · 可和 2 月 11 日规范里的[从 AppConfig 到 App](https://github.com/oam-dev/spec/pull/435)对读。
- 2021-02-13 [vela-demo](https://github.com/resouer/vela-demo) · 多环境部署示例。仓库将应用、部署步骤和环境分开，结合 Helm 使用。
- 2021-02-18 [解释组件模型中的工作流](https://github.com/oam-dev/spec/pull/440) · 同日还有[组件定义](https://github.com/oam-dev/spec/pull/441)和[工作负载类型](https://github.com/oam-dev/spec/pull/442)两处修订。
- 2021-03-09 [KubeVela 如何承接原有 OAM 运行时的能力](https://github.com/crossplane/oam-kubernetes-runtime/issues/321) · Crossplane 仓库中的迁移议题。
- 2021-03-27 [为 1.0 重写文档](https://github.com/kubevela/kubevela/pull/1322) · 后续把[应用交付的思路](https://github.com/kubevela/kubevela/pull/1401)和[部署指南](https://github.com/kubevela/kubevela/pull/1472)补入使用路径。
- 2021-04-24 [OAM v0.3.0 发布文档](https://github.com/oam-dev/spec/pull/452) · 对照同年 5 月的[发布准备](https://github.com/oam-dev/spec/pull/457)。
- 2021-06-08 [一份完整的 OAM 应用声明](https://gist.github.com/resouer/3589fe10a66ddbcf8602b223da24b049) · 回看 2019 年第一份示例，比较顶层对象和组件的组织方式。
- 2021-06-22 [KubeVela 进入 CNCF](https://www.cncf.io/projects/kubevela/) · 项目里程碑。2023-02-27 升至孵化阶段，基金会的[公告](https://www.cncf.io/blog/2023/02/27/kubevela-brings-software-delivery-control-plane-capabilities-to-cncf-incubator/)附有采用者证言。
- 2021-10-06 [为 v0.3.1 重新梳理模型文档](https://github.com/oam-dev/spec/pull/472) · 一份合并的规范草案。
- 2021-10-08 [如何解释 KubeVela 的用途](https://github.com/kubevela/kubevela.github.io/pull/315) · 文档站变更。接下来有[中文版介绍](https://github.com/kubevela/kubevela.github.io/pull/318)和[英文版同步](https://github.com/kubevela/kubevela.github.io/pull/346)。
- 2026-12-14 [KubeVela v1.12.0](https://github.com/kubevela/kubevela/releases/tag/v1.12.0) · 项目组的后续发行记录。可用来核对早期讲义中的接口和今天的版本差异，个人贡献按上面的署名与提交记录认定。

## 七、在 CNCF 参与评审、教学和治理

- 2017-03-22 [把 CRI 的问题做成 GSoC 课题](https://github.com/cncf/mentoring/pull/18) · CNCF 导师计划提案。
- 2019-08-23 [GPU 共享与节点级硬件拓扑感知](https://www.cncf.io/blog/2019/08/23/cncf-joins-google-summer-of-code-2019-with-17-interns-projects-for-containerd-coredns-kubernetes-opa-prometheus-rook-and-more/) · CNCF 公布了两个 GSoC 项目。学生分别为 Jianbo Ma、Junjun Li，张磊与 Jian He、Kai Zhang 同列导师。这里能直接确认他承担的指导工作。
- 2019-09-12 [应用交付 SIG 成立公告](https://www.cncf.io/announcements/2019/09/12/cloud-native-computing-foundation-announces-application-delivery-sig/) · CNCF 列明 Alois Reitbauer、Bryan Liles 和 Lei Zhang 当选联席主席。
- 2019-10-01 [维护者名单和权限调整](https://github.com/cncf/tag-app-delivery/pull/4) · 该组现存于 TAG App Delivery 仓库的早期治理记录。
- 2019-11-21 [介绍 CNCF 应用交付 SIG](https://www.youtube.com/watch?v=e9EbfW7RfVI) · 北美 KubeCon，Alois Reitbauer 与 Lei Zhang。
- 2019-11-22 [为云原生应用交付定义参考模型](https://www.youtube.com/watch?v=j0KzI8qauhY) · 同届工作坊，讨论怎样给参与交付的不同工具划分职责。
- 2020-01-24 [修订 SIG 章程和联席主席名单](https://github.com/cncf/toc/pull/294) · CNCF TOC 仓库。
- 2020-01-29 [应用交付 SIG 主席谈开发者体验](https://www.cncf.io/news/2020/01/29/the-new-stack-qa-cncf-app-delivery-sig-chairs-talk-developer-experience-and-kubernetes/) · The New Stack 访谈的 CNCF 索引。
- 2020-02-20 [Kubernetes 与云资源的联合管理](https://github.com/cncf/mentoring/pull/144) · CNCF 导师计划选题。
- 2020-04-13 [Harbor 毕业评审意见](https://github.com/cncf/tag-app-delivery/pull/25) · 应用交付小组提交的评审文档，记录了建议毕业的结论。
- 2020-08-26 [应用交付的五大挑战以及我们如何解决它们](https://developer.aliyun.com/live/43859) · 中国云原生线上峰会，与 Alois Reitbauer 合讲。阿里云专场录像另有[分场议程](https://segmentfault.com/a/1190000023159472)可查。
- 2020-12-04 [从日常问题梳理应用交付工具](https://www.youtube.com/watch?v=Jkw0PHSGeTA) · 北美 KubeCon，与 Alois Reitbauer 合讲。
- 2021-02-02 [CNCF 技术监督委员会改选结果](https://www.cncf.io/blog/2021/02/02/welcome-to-our-5-new-toc-members/) · 基金会确认张磊当选 TOC 委员。
- 2021-02-05 [云原生为什么对云计算生态有吸引力](https://developer.aliyun.com/article/781775) · 阿里云访谈。据当时的报道，他是该届 11 位委员中唯一来自中国的代表。
- 2021-03-10 [将 Crossplane 资源纳入 OAM 应用](https://github.com/cncf/mentoring/pull/365) · CNCF 导师计划提案。
- 2021-05-14 [来自 TOC 的技术展望](https://www.youtube.com/watch?v=bVijUeXV_is) · 欧洲 KubeCon，与 Liz Rice 合讲。同日上传的另一场是与 Alois Reitbauer 合讲的[云原生应用交付的现状与方向](https://www.youtube.com/watch?v=74VpVe-pZx0)。
- 2021-12-18 [如何创建一个 CNCF 项目](https://www.youtube.com/watch?v=WNb-l3oJDdI) · 中国站主题演讲，Lei Zhang 与 Sheng Liang。
- 2022-01-06 [更新 CNCF 人物档案](https://github.com/cncf/people/pull/37) · 基金会 people 仓库，保留当时的自述版本。

## 八、训练集群、设备分配与模型实验

在训练集群里，加一个 Pod、加一台机器和找到合适的 GPU 是三个不同的动作。微软研究院时期的公开代码从三条路径切入，分别是基于指标的副本伸缩、节点组伸缩和设备扩展。2026 年可查的另一组实验则把问题缩小到给定训练预算下怎样组织数据、参数和评测。

### 微软研究院与上游讨论

- 2018-01-03 [DLWorkspace 改用集群内客户端](https://github.com/microsoft/DLWorkspace/pull/116) · 微软的深度学习工作平台。
- 2018-01-22 [启用自定义指标服务](https://github.com/microsoft/DLWorkspace/pull/132) · 随后有[默认开启指标 API](https://github.com/microsoft/DLWorkspace/pull/140)的改动。
- 2018-02-01 [为 DLWorkspace 启用 HPA](https://github.com/microsoft/DLWorkspace/pull/144) · 让负载指标参与决定副本数。
- 2018-02-15 [KubeGPU 拆分模块](https://github.com/microsoft/KubeGPU/pull/18) · 微软研究院的[项目说明](https://github.com/microsoft/KubeGPU)将公共扩展和硬件插件分开，前者包括 CRI shim 与定制调度器。仓库已归档。
- 2018-02-27 [自动伸缩实验](https://gist.github.com/resouer/fee479a674ba5e15c419f486a156bdc3) · Gist。展示当时的演示步骤，结合后面的节点组实现阅读。
- 2018-03-03 [怎样在容器中指定硬件设备](https://github.com/kubernetes/kubernetes/issues/60748) · Kubernetes 需求讨论。同日 DLWorkspace 还有[改用污点和容忍](https://github.com/microsoft/DLWorkspace/pull/171)的实现。
- 2018-03-05 [执行节点缩容决策](https://github.com/DLWorkspace/autoscaler/pull/1) · DLWorkspace 的 autoscaler 仓库。可对读[运行笔记](https://gist.github.com/resouer/8faaaa9465f7230b04f9337f8ffac578)和[主项目接入](https://github.com/microsoft/DLWorkspace/pull/172)。
- 2018-03-26 [从 cluster.yaml 恢复集群状态](https://github.com/DLWorkspace/autoscaler/pull/2) · 随后给[节点组加入模板](https://github.com/DLWorkspace/autoscaler/pull/3)，让伸缩器可以描述待建的节点。
- 2018-03-31 [选择浪费最少的节点组时应怎样计算 GPU](https://github.com/kubernetes/autoscaler/issues/771) · Kubernetes Autoscaler 的议题。2019 年的两项学生课题见第七节。

### 2026 年的公开实验

以下九条 Parameter Golf 投稿来自同一个 GitHub 账号，均已关闭且未合并。日期是发起日。题名提到的成绩和排名属于提交者自己的报告，这里只按实验方法编目。

- 2026-03-25 [九层模型与五元组评测缓存](https://github.com/openai/parameter-golf/pull/740) · 组合 XSA、LeakyReLU² 和 n-gram 缓存。
- 2026-03-26 [两遍处理与共享的十二阶 n-gram 表](https://github.com/openai/parameter-golf/pull/907) · 评测阶段的统计量共享实验。
- 2026-03-29 [用互质步长遍历数据分片](https://github.com/openai/parameter-golf/pull/1058) · 数据加载方案，提交者标为非纪录投稿。
- 2026-04-01 [按计分位置进行 SLOT 调整](https://github.com/openai/parameter-golf/pull/1229) · 组合逐样本增量和 GPTQ。
- 2026-04-03 [因果 SLOT 与量化前的测试时训练](https://github.com/openai/parameter-golf/pull/1306) · 讨论更新发生在何时。
- 2026-04-04 [用 L-BFGS 做因果 SLOT](https://github.com/openai/parameter-golf/pull/1350) · 优化方式实验。
- 2026-04-04 [判别式测试时训练](https://github.com/openai/parameter-golf/pull/1351) · 同日提出的另一条实验路线。
- 2026-04-08 [SP8192、测试时训练和评测时的哈希嵌入](https://github.com/openai/parameter-golf/pull/1460) · 组合实验。
- 2026-04-17 [K_KVShare_Wider 与 FLA](https://github.com/openai/parameter-golf/pull/1687) · 该组投稿中时间最晚的一份。

另外两条记录来自个人的 FlashRL 分支，均已关闭且未合并。

- 2026-08-05 [按一次遍历组织 rollout 分组](https://github.com/resouer/FlashRL/pull/1)和[移出重复构造的正则表达式](https://github.com/resouer/FlashRL/pull/2) · 个人分支中的性能实验，不计作上游成果。

## 追踪入口

- **查本人近况**　[个人主页](https://norevert.com/) · [主页提交历史](https://github.com/resouer/resouer.github.io/commits/master/) · [2026-05-08 的建站说明](https://norevert.com/2026/05/08/hello-world/)。演讲目录与履历都在首页，更新职务时可先看最后一次修改的日期。
- **查公开课与书**　[极客时间](https://time.geekbang.org/column/intro/100015201) · [图灵书目](https://www.ituring.com.cn/book/2760) · [本站导读](/stacks/深入剖析kubernetes/)。专栏部分内容需订阅，目录链接只指向原平台。
- **查代码**　[个人仓库](https://github.com/resouer?tab=repositories) · [Gist](https://gist.github.com/resouer) · [Kubernetes 主仓合并记录](https://github.com/kubernetes/kubernetes/pulls?q=is%3Apr+author%3Aresouer+is%3Amerged) · [跨仓库合并记录](https://github.com/search?q=author%3Aresouer+is%3Apr+is%3Amerged+is%3Apublic&type=pullrequests)。可以从议题看设计争议，再查同主题的已合并改动。
- **查演讲与后续版本**　[Speaker Deck](https://speakerdeck.com/resouer) · [Kata Containers](https://katacontainers.io/) · [OAM](https://oam.dev/) · [KubeVela](https://kubevela.io/)。项目更新与作者个人活动分开追踪。
