---
author: "bootjp（上田義明）"
pubDatetime: 2026-12-10T06:13:36+00:00
timezone: "UTC"
title: "NewSQL：以存储分离与分布式共识构建可扩展架构"
contentType: "repost"
area: "distributed-systems"
lang: "zh-CN"
draft: false
featured: false
tags: ["转载", "bootjp", "分布式系统", "Speaker Deck"]
description: "逐页讲解存算分离、Raft 与 Multi-Raft，以及租约和时钟在 NewSQL 中的用途。"
bilingual: true
---

<aside class="source-note">

- bootjp（上田義明） · [NewSQL_ ストレージ分離と分散合意を用いたスケーラブルアーキテクチャ](https://speakerdeck.com/hacomono/newsql-scalable-architecture-with-storage-disaggregation-and-distributed-consensus) · 2026-03-13 · [PDF](/reposts/0292/original.pdf)
- [Database Engineering Meetup #9](https://scalar.connpass.com/event/384219/) · 2026-03-12

</aside>

<link rel="stylesheet" href="/reposts/bootjp-editions.css" />

<fieldset class="bootjp-editions"><legend>对照语言</legend><label><input type="radio" name="bootjp-reading" checked /> 日本語＋中文</label> <label><input id="bootjp-en" type="radio" name="bootjp-reading" /> English＋中文</label></fieldset>

## 第 1 页

<figure><a href="/reposts/0292/original.pdf#page=1"><img src="/reposts/0292/slide-01.webp" alt="第 1 页" width="1440" height="810" loading="lazy" /></a></figure>

<div class="bilingual-unit"><section class="jp-original" lang="ja"><p>NewSQL: ストレージ分離と分散合意を用いたス</p><p>ケーラブルアーキテクチャ</p><p>Database Engineering Meetup #9: NewSQL</p><p>Last Update 2022.03.16</p></section><div class="parallel-en" lang="en"><p>NewSQL: SQL Server with Storage Separation and Distributed Consensus</p><p>scalable architecture</p><p>Database Engineering Meetup #9: NewSQL</p><p>Last Update 2022.03.16</p></div><div lang="zh-CN"><p>NewSQL：存储分离和分布式一致性的SQL Server</p><p>可扩展架构</p><p>数据库工程聚会 #9：NewSQL</p><p>Last Update 2022.03.16</p></div></div>

## 第 2 页

<figure><a href="/reposts/0292/original.pdf#page=2"><img src="/reposts/0292/slide-02.webp" alt="第 2 页" width="1440" height="810" loading="lazy" /></a></figure>

<div class="bilingual-unit"><section class="jp-original" lang="ja"><p>今日の発表の流れ</p><p>● 本発表について／自己紹介</p><p>● 基盤技術①：コンピュートとストレージの分離</p><p>○ ストレージ分離のアーキテクチャの実例</p><p>○ ストレージ分離の背景</p><p>○ 「The Log Is The Database」とログ適用型ストレージへの進化</p><p>● 基盤技術②：分散合意アルゴリズム (Raft)</p><p>○ Raftの動作についてざっくり理解する</p><p>○ スケールの壁を越える工夫：「Multi-Raft」</p><p>○ レイテンシを削る工夫：「Leader Lease」と「HLC」</p><p>● NewSQLの運用上の「落とし穴」を知る</p></section><div class="parallel-en" lang="en"><p>Talk outline</p><p>● About this presentation/Self-introduction</p><p>● Fundamental technology ①: Separation of compute and storage</p><p>○ Examples of storage isolation architectures</p><p>○ Storage separation background</p><p>○ Evolution to “The Log Is The Database” and log-based storage</p><p>● Fundamental technology ②: Distributed consensus algorithm (Raft)</p><p>○ Roughly understand how Raft works</p><p>○ A device that overcomes scale barriers: “Multi-Raft”</p><p>○ Techniques to reduce latency: “Leader Lease” and “HLC”</p><p>● Know the “pitfalls” in operating NewSQL</p></div><div lang="zh-CN"><p>本次演讲提纲</p><p>● 关于本次演讲/自我介绍</p><p>● 基础技术①：计算与存储分离</p><p>○ 存储隔离架构示例</p><p>○ 存储分离背景</p><p>○ 向“日志就是数据库”的演进以及基于日志的存储</p><p>● 基础技术②：分布式共识算法（Raft）</p><p>○ 粗略了解 Raft 的工作原理</p><p>○ 克服规模障碍的装置：“Multi-Raft”</p><p>○ 减少延迟的技术：“Leader Lease”和“HLC”</p><p>● 了解操作NewSQL的“陷阱”</p></div></div>

## 第 3 页

<figure><a href="/reposts/0292/original.pdf#page=3"><img src="/reposts/0292/slide-03.webp" alt="第 3 页" width="1440" height="810" loading="lazy" /></a></figure>

<div class="bilingual-unit"><section class="jp-original" lang="ja"><p>本発表について</p><p>対象</p><p>● 分散システムやNewSQLの内部アーキテクチャ、運用に関心のある人</p><p>この発表が終わったときに目指す状態</p><p>● なぜコンピュート・ストレージを分離しているのか、その背景を知る</p><p>● NewSQLが使っているRaftについてざっくり仕組みを理解する</p><p>○ Raftがなぜ必要なのか／Raftはなにをしてくれるのか</p><p>○ Raftは何が得意で、何が苦手なのかを整理する</p><p>● NewSQLが行っている最適化について知る</p><p>● NewSQLの運用上の「落とし穴」を知る</p></section><div class="parallel-en" lang="en"><p>About this talk</p><p>Target</p><p>● People who are interested in distributed systems, NewSQL&#x27;s internal architecture, and operations.</p><p>The desired state when this presentation is over</p><p>● Understand the background of why compute and storage are separated</p><p>● Roughly understand the mechanism of Raft used by NewSQL</p><p>○ Why is Raft necessary/What does Raft do for you?</p><p>○ Sort out what Raft is good at and what it is bad at</p><p>● Learn about the optimizations performed by NewSQL</p><p>● Know the “pitfalls” in operating NewSQL</p></div><div lang="zh-CN"><p>关于本次演讲</p><p>目标</p><p>● 对分布式系统、NewSQL 内部架构、操作感兴趣的人。</p><p>演示结束时所需的状态</p><p>● 了解计算与存储分离的背景</p><p>● 粗略了解NewSQL使用的Raft机制</p><p>○ 为什么需要 Raft/Raft 能为你做什么？</p><p>○ 梳理一下 Raft 擅长什么，不擅长什么</p><p>● 了解NewSQL 执行的优化</p><p>● 了解操作NewSQL的“陷阱”</p></div></div>

## 第 4 页

<figure><a href="/reposts/0292/original.pdf#page=4"><img src="/reposts/0292/slide-04.webp" alt="第 4 页" width="1440" height="810" loading="lazy" /></a></figure>

<div class="bilingual-unit"><section class="jp-original" lang="ja"><p>自己紹介</p><p>経歴（前略）</p><p>○ 2018年~2021年: Supership株式会社スマホ向け大量配信システムの開発/運用検索・検索連動広告 開発/運用</p><p>○ 2021年~2023年: 株式会社プレイド大量配信システムのリプレース分散システムの相談窓口</p><p>SNS: @bootjp Yoshiaki UEDA</p><p>○ 2023年~2024年: btj.systems合同会社Raftを用いた分散ストレージの研究/開発</p><p>株式会社hacomnoプリンシパルエンジニア（分散システム）</p><p>○ 2024年~現在: 株式会社hacomonoプリンシパルエンジニア（分散システム） 基盤本部にて社内共通基盤を設計/開発</p></section><div class="parallel-en" lang="en"><p>Self-introduction</p><p>Career (abbreviated)</p><p>○ 2018-2021: Supership Co., Ltd. Development/operation of mass distribution system for smartphones Search/search-linked advertising development/operation</p><p>○ 2021-2023: Consultation desk for replacement distributed systems of Plaid Mass Distribution System Co., Ltd.</p><p>SNS: @bootjp Yoshiaki UEDA</p><p>○ 2023-2024: Research/development of distributed storage using btj.systems LLC Raft</p><p>Hacomno Co., Ltd. Principal Engineer (Distributed System)</p><p>○ 2024~Present: Hacomono Co., Ltd. Principal Engineer (Distributed Systems) Design/Develop internal common platform at Infrastructure Headquarters</p></div><div lang="zh-CN"><p>自我介绍</p><p>职业生涯（略）</p><p>○ 2018-2021：Supership Co., Ltd. 智能手机大众分发系统的开发/运营 搜索/搜索联动广告的开发/运营</p><p>○ 2021-2023年：Plaid Mass Distribution System Co., Ltd.更换分布式系统咨询台</p><p>SNS：@bootjp 上田义明</p><p>○ 2023-2024：使用 btj.systems LLC Raft 研究/开发分布式存储</p><p>Hacomno Co., Ltd. 首席工程师（分布式系统）</p><p>○ 2024年~现在：Hacomono Co., Ltd. 首席工程师（分布式系统） 设计/开发基础设施总部内部通用平台</p></div></div>

## 第 5 页

<figure><a href="/reposts/0292/original.pdf#page=5"><img src="/reposts/0292/slide-05.webp" alt="第 5 页" width="1440" height="810" loading="lazy" /></a></figure>

<div class="bilingual-unit"><section class="jp-original" lang="ja"><p>自己紹介</p><p>経歴（前略）</p><p>○ 2018年~2021年: Supership株式会社スマホ向け大量配信システムの開発/運用検索・検索連動広告 開発/運用</p><p>○ 2021年~2023年: 株式会社プレイド大量配信システムのリプレース分散システムの相談窓口</p><p>@bootjp Yoshiaki UEDA</p><p>○ 2023年~2024年: btj.systems合同会社Raftを用いた分散ストレージの研究/開発</p><p>株式会社hacomnoプリンシパルエンジニア（分散システム）</p><p>○ 2024年~現在: 株式会社hacomonoプリンシパルエンジニア（分散システム） 基盤本部にて社内共通基盤を設計/開発</p></section><div class="parallel-en" lang="en"><p>Self-introduction</p><p>Career (abbreviated)</p><p>○ 2018-2021: Supership Co., Ltd. Development/operation of mass distribution system for smartphones Search/search-linked advertising development/operation</p><p>○ 2021-2023: Consultation desk for replacement distributed systems of Plaid Mass Distribution System Co., Ltd.</p><p>@bootjp Yoshiaki UEDA</p><p>○ 2023-2024: Research/development of distributed storage using btj.systems LLC Raft</p><p>Hacomno Co., Ltd. Principal Engineer (Distributed System)</p><p>○ 2024~Present: Hacomono Co., Ltd. Principal Engineer (Distributed Systems) Design/Develop internal common platform at Infrastructure Headquarters</p></div><div lang="zh-CN"><p>自我介绍</p><p>职业生涯（略）</p><p>○ 2018-2021：Supership Co., Ltd. 智能手机大众分发系统的开发/运营 搜索/搜索联动广告的开发/运营</p><p>○ 2021-2023年：Plaid Mass Distribution System Co., Ltd.更换分布式系统咨询台</p><p>@bootjp Yoshiaki UEDA</p><p>○ 2023-2024：使用 btj.systems LLC Raft 研究/开发分布式存储</p><p>Hacomno Co., Ltd. 首席工程师（分布式系统）</p><p>○ 2024年~现在：Hacomono Co., Ltd. 首席工程师（分布式系统） 设计/开发基础设施总部内部通用平台</p></div></div>

## 第 6 页

<figure><a href="/reposts/0292/original.pdf#page=6"><img src="/reposts/0292/slide-06.webp" alt="第 6 页" width="1440" height="810" loading="lazy" /></a></figure>

<div class="bilingual-unit"><section class="jp-original" lang="ja"><p>自己紹介</p><p>@bootjp Yoshiaki UEDA</p><p>株式会社hacomnoプリンシパルエンジニア（分散システム）</p></section><div class="parallel-en" lang="en"><p>Self-introduction</p><p>@bootjp Yoshiaki UEDA</p><p>Hacomno Co., Ltd. Principal Engineer (Distributed System)</p></div><div lang="zh-CN"><p>自我介绍</p><p>@bootjp Yoshiaki UEDA</p><p>Hacomno Co., Ltd. 首席工程师（分布式系统）</p></div></div>

## 第 7 页

<figure><a href="/reposts/0292/original.pdf#page=7"><img src="/reposts/0292/slide-07.webp" alt="第 7 页" width="1440" height="810" loading="lazy" /></a></figure>

<div class="bilingual-unit"><section class="jp-original" lang="ja"><p>ウェルネス産業を、新次元へ。</p><p>ウェルネス施設の手続きをすべてデジタル化</p><p>会員管理・予約・振替・キャンセル・決済・請求管理・売上管理・債権管理入退館・EC・POS・本人認証カメラ・QRリーダー・</p><p>公共運動施設</p><p>スポーツチーム</p><p>運動スクール</p><p>フィットネスクラブ</p><p>・総合フィットネスクラブ</p><p>・屋外運動場</p><p>・スイミングスクール</p><p>・Jリーグ（サッカー）</p><p>・ヨガ・ピラティス</p><p>・屋内運動場</p><p>・ダンス・バレエスクール</p><p>・Bリーグ（バスケットボール）</p><p>・パーソナルジム</p><p>・体育館</p><p>・野球チーム・サッカーチーム</p><p>・ゴルフスクール</p><p>・水泳プール</p><p>・テニススクール</p><p>・24時間ジム</p><p>etc</p><p>・学校</p><p>・カルチャースクール</p><p>・レジャー施設</p><p>・空手・体操スクール</p><p>・サッカースクール</p></section><div class="parallel-en" lang="en"><p>Taking the wellness industry to a new dimension.</p><p>Digitize all procedures at wellness facilities</p><p>Membership management, reservations, transfers, cancellations, payments, billing management, sales management, credit management, entry/exit, EC, POS, personal authentication camera, QR leader,</p><p>public exercise facilities</p><p>sports team</p><p>exercise school</p><p>fitness club</p><p>・Comprehensive fitness club</p><p>・Outdoor playground</p><p>・Swimming school</p><p>・J League (soccer)</p><p>・Yoga/Pilates</p><p>・Indoor playground</p><p>・Dance/ballet school</p><p>・B League (Basketball)</p><p>・Personal gym</p><p>・Gymnasium</p><p>・Baseball team ・Soccer team</p><p>・Golf school</p><p>・Swimming pool</p><p>・Tennis school</p><p>・24 hour gym</p><p>etc</p><p>・School</p><p>・Culture school</p><p>・Leisure facilities</p><p>・Karate/gymnastics school</p><p>・Soccer school</p></div><div lang="zh-CN"><p>将健康产业推向新高度。</p><p>将健康设施的所有程序数字化</p><p>会员管理、预订、转让、取消、支付、计费管理、销售管理、信用管理、进出、EC、POS、个人认证摄像头、二维码领导者、</p><p>公共健身设施</p><p>运动队</p><p>运动学校</p><p>健身俱乐部</p><p>・综合健身俱乐部</p><p>・室外游乐场</p><p>・游泳学校</p><p>・J联赛（足球）</p><p>・瑜伽/普拉提</p><p>・室内游乐场</p><p>・舞蹈/芭蕾舞学校</p><p>・B联赛（篮球）</p><p>・私人健身房</p><p>・体育馆</p><p>・棒球队 ・足球队</p><p>・高尔夫学校</p><p>・游泳池</p><p>・网球学校</p><p>・24小时健身房</p><p>etc</p><p>・学校</p><p>・文化学校</p><p>・休闲设施</p><p>・空手道/体操学校</p><p>・足球学校</p></div></div>

## 第 8 页

<figure><a href="/reposts/0292/original.pdf#page=8"><img src="/reposts/0292/slide-08.webp" alt="第 8 页" width="1440" height="810" loading="lazy" /></a></figure>

<div class="bilingual-unit"><section class="jp-original" lang="ja"><p>10,000店舗・施設での導入実績</p><p>ヨガ・ピラティスパーソナルジム24時間ジム総合スポーツクラブ</p><p>サウナ・エステ</p><p>運動スクールプロスポーツ（サッカー・バスケ） 公共運動・学校施設ゴルフ</p><p>コワーキング</p></section><div class="parallel-en" lang="en"><p>Implemented in 10,000 stores and facilities</p><p>Yoga/Pilates Personal Gym 24 Hour Gym Comprehensive Sports Club</p><p>sauna/esthetics</p><p>Athletic school professional sports (soccer/basketball) Public sports/school facility golf</p><p>coworking</p></div><div lang="zh-CN"><p>在 10,000 家商店和设施中实施</p><p>瑜伽/普拉提 私人健身房 24小时健身房 综合运动俱乐部</p><p>桑拿/美容</p><p>体育学校职业运动（足球/篮球） 公共体育/学校设施高尔夫</p><p>联合办公</p></div></div>

## 第 9 页

<figure><a href="/reposts/0292/original.pdf#page=9"><img src="/reposts/0292/slide-09.webp" alt="第 9 页" width="1440" height="810" loading="lazy" /></a></figure>

<div class="bilingual-unit"><section class="jp-original" lang="ja"><p>基盤技術①：コンピュートとストレージの分離</p><p>コンピュートとストレージとは</p><p>●クエリパース●オプティマイザ●フィルタリングや結合、集計●ステートレス</p><p>●データの永続化と保存●フィルタリング処理●WALの適用によりデータテーブルの再現●負荷に応じてスケール</p></section><div class="parallel-en" lang="en"><p>Fundamental technology ①: Separation of compute and storage</p><p>What is compute and storage?</p><p>●Query parsing ●Optimizer ●Filtering, joins, aggregation ●Stateless</p><p>●Persistence and storage of data ●Filtering processing ●Reproduction of data tables by applying WAL ●Scale according to load</p></div><div lang="zh-CN"><p>基础技术①：计算与存储分离</p><p>什么是计算和存储？</p><p>●查询解析 ●优化器 ●过滤、连接、聚合 ●无状态</p><p>●数据的持久化和存储 ●过滤处理 ●应用WAL再现数据表 ●根据负载进行缩放</p></div></div>

## 第 10 页

<figure><a href="/reposts/0292/original.pdf#page=10"><img src="/reposts/0292/slide-10.webp" alt="第 10 页" width="1440" height="810" loading="lazy" /></a></figure>

<div class="bilingual-unit"><section class="jp-original" lang="ja"><p>基盤技術①：コンピュートとストレージの分離</p><p>Amazon Aurora https://docs.aws.amazon.com/ja_jp/A mazonRDS/latest/AuroraUserGuide/A</p><p>urora.Overview.html</p><p>ストレージ分離のアーキテクチャの実例</p></section><div class="parallel-en" lang="en"><p>Fundamental technology ①: Separation of compute and storage</p><p>Amazon Aurora https://docs.aws.amazon.com/ja_jp/A mazonRDS/latest/AuroraUserGuide/A</p><p>urora.Overview.html</p><p>Storage isolation architecture example</p></div><div lang="zh-CN"><p>基础技术①：计算与存储分离</p><p>Amazon Aurora https://docs.aws.amazon.com/ja_jp/A mazonRDS/latest/AuroraUserGuide/A</p><p>urora.Overview.html</p><p>存储隔离架构示例</p></div></div>

## 第 11 页

<figure><a href="/reposts/0292/original.pdf#page=11"><img src="/reposts/0292/slide-11.webp" alt="第 11 页" width="1440" height="810" loading="lazy" /></a></figure>

<div class="bilingual-unit"><section class="jp-original" lang="ja"><p>基盤技術①：コンピュートとストレージの分離</p><p>TiDB https://docs.pingcap.com/ja/tidb/stable</p><p>/tidb-architecture/</p><p>ストレージ分離のアーキテクチャの実例</p></section><div class="parallel-en" lang="en"><p>Fundamental technology ①: Separation of compute and storage</p><p>TiDB https://docs.pingcap.com/ja/tidb/stable</p><p>/tidb-architecture/</p><p>Storage isolation architecture example</p></div><div lang="zh-CN"><p>基础技术①：计算与存储分离</p><p>TiDB https://docs.pingcap.com/ja/tidb/stable</p><p>/tidb-architecture/</p><p>存储隔离架构示例</p></div></div>

## 第 12 页

<figure><a href="/reposts/0292/original.pdf#page=12"><img src="/reposts/0292/slide-12.webp" alt="第 12 页" width="1440" height="810" loading="lazy" /></a></figure>

<div class="bilingual-unit"><section class="jp-original" lang="ja"><p>基盤技術①：コンピュートとストレージの分離</p><p>Cloud Spanner https://cloud.google.com/spanner</p><p>ストレージ分離のアーキテクチャの実例</p></section><div class="parallel-en" lang="en"><p>Fundamental technology ①: Separation of compute and storage</p><p>Cloud Spanner https://cloud.google.com/spanner</p><p>Storage isolation architecture example</p></div><div lang="zh-CN"><p>基础技术①：计算与存储分离</p><p>Cloud Spanner https://cloud.google.com/spanner</p><p>存储隔离架构示例</p></div></div>

## 第 13 页

<figure><a href="/reposts/0292/original.pdf#page=13"><img src="/reposts/0292/slide-13.webp" alt="第 13 页" width="1440" height="810" loading="lazy" /></a></figure>

<div class="bilingual-unit"><section class="jp-original" lang="ja"><p>基盤技術①：コンピュートとストレージの分離</p><p>では、なぜコンピュートとストレージを分離したいのか？</p><p>● ノード追加時の負荷軽減とノード追加の高速化</p><p>● きめ細やかなスケーリング管理</p><p>● 異なるライフサイクルの分離</p></section><div class="parallel-en" lang="en"><p>Fundamental technology ①: Separation of compute and storage</p><p>So why would you want to separate compute and storage?</p><p>● Reducing the load when adding nodes and speeding up node additions</p><p>● Fine-grained scaling management</p><p>● Separation of different life cycles</p></div><div lang="zh-CN"><p>基础技术①：计算与存储分离</p><p>那么为什么要分离计算和存储呢？</p><p>● 减少添加节点时的负载，加快节点添加速度</p><p>● 细粒度的伸缩管理</p><p>● 不同生命周期的分离</p></div></div>

## 第 14 页

<figure><a href="/reposts/0292/original.pdf#page=14"><img src="/reposts/0292/slide-14.webp" alt="第 14 页" width="1440" height="810" loading="lazy" /></a></figure>

<div class="bilingual-unit"><section class="jp-original" lang="ja"><p>基盤技術①：コンピュートとストレージの分離</p><p>分離のモチベーション:</p><p>ノード追加時の負荷軽減とノード追加の高速化 (1/3)</p><p>● 従来アーキテクチャのジレンマ</p><p>○ ノードを追加、スケールアップする際、既存データのコピー作業が必須だった ○ 理想は「負荷が高まった時にスケールする」こと ○ しかし、負荷が高いピーク時にノードを追加しようとすると、巨大なデータ転送によりプライマリノードやネットワークの負荷がさらに高まり、二次災害を引き起こしてしまう</p></section><div class="parallel-en" lang="en"><p>Fundamental technology ①: Separation of compute and storage</p><p>Separation motivation:</p><p>Reducing the load when adding nodes and speeding up node addition (1/3)</p><p>● Traditional architecture dilemma</p><p>○ When adding and scaling up nodes, it was necessary to copy existing data ○ The ideal is to &quot;scale when the load increases&quot; ○ However, if you try to add nodes during peak periods of high load, the huge data transfer will further increase the load on the primary node and network, causing a secondary disaster.</p></div><div lang="zh-CN"><p>基础技术①：计算与存储分离</p><p>分手动机：</p><p>减少添加节点时的负载，加快节点添加速度（1/3）</p><p>● 传统架构的困境</p><p>○ 在添加和扩容节点时，需要复制现有数据 ○ 理想的情况是“负载增大时扩容” ○ 但如果在高负载高峰期尝试添加节点，巨大的数据传输会进一步增加主节点和网络的负载，造成次生灾难。</p></div></div>

## 第 15 页

<figure><a href="/reposts/0292/original.pdf#page=15"><img src="/reposts/0292/slide-15.webp" alt="第 15 页" width="1440" height="810" loading="lazy" /></a></figure>

<div class="bilingual-unit"><section class="jp-original" lang="ja"><p>基盤技術①：コンピュートとストレージの分離</p><p>分離のモチベーション: ノード追加時の負荷軽減とノード追加の高速</p><p>化 (1/3)</p><p>● 従来の妥協策と無駄</p><p>○ 負荷スパイクを避けるため、トラフィックが増える前に余裕を持って「事前スケール」しておく必要があり、コストの無駄が発生していた</p></section><div class="parallel-en" lang="en"><p>Fundamental technology ①: Separation of compute and storage</p><p>Motivation for separation: reduced load when adding nodes and faster node additions</p><p>(1/3)</p><p>● Traditional compromises and waste</p><p>○ To avoid load spikes, it was necessary to “pre-scale” well in advance of increasing traffic, resulting in wasted costs.</p></div><div lang="zh-CN"><p>基础技术①：计算与存储分离</p><p>分离的动机：减少添加节点时的负载以及更快的节点添加</p><p>(1/3)</p><p>● 传统的妥协和浪费</p><p>○ 为了避免负载峰值，有必要在流量增加之前提前进行“预扩展”，从而导致成本浪费。</p></div></div>

## 第 16 页

<figure><a href="/reposts/0292/original.pdf#page=16"><img src="/reposts/0292/slide-16.webp" alt="第 16 页" width="1440" height="810" loading="lazy" /></a></figure>

<div class="bilingual-unit"><section class="jp-original" lang="ja"><p>基盤技術①：コンピュートとストレージの分離</p><p>分離のモチベーション:</p><p>きめ細やかなスケーリング管理(2/3)</p><p>● コンピュートノードをステートレスにす</p><p>ることで、必要な時に追加し、不要に</p><p>なったら削減できる</p><p>● Aurora Serverless や NeonはScale</p><p>to Zeroというコンピュートノードを0</p><p>にすることができる</p></section><div class="parallel-en" lang="en"><p>Fundamental technology ①: Separation of compute and storage</p><p>Separation motivation:</p><p>Fine-grained scaling management (2/3)</p><p>● Make compute nodes stateless.</p><p>By adding it when you need it and not needing it.</p><p>You can reduce it if</p><p>● Aurora Serverless and Neon are Scale</p><p>Set a compute node called to Zero to 0</p><p>can be</p></div><div lang="zh-CN"><p>基础技术①：计算与存储分离</p><p>分手动机：</p><p>细粒度的扩展管理（2/3）</p><p>● 使计算节点无状态。</p><p>通过在需要和不需要时添加它。</p><p>如果您可以减少它</p><p>● Aurora Serverless 和 Neon 实现规模化</p><p>将名为 Zero 的计算节点设置为 0</p><p>可以是</p></div></div>

## 第 17 页

<figure><a href="/reposts/0292/original.pdf#page=17"><img src="/reposts/0292/slide-17.webp" alt="第 17 页" width="1440" height="810" loading="lazy" /></a></figure>

<div class="bilingual-unit"><section class="jp-original" lang="ja"><p>基盤技術①：コンピュートとストレージの分離</p><p>分離のモチベーション:</p><p>異なるライフサイクルの分離(3/3)</p><p>● コンピュート層はアプリケーション負荷</p><p>に応じて流動的なスケールの必要があ</p><p>る</p><p>● ストレージ層は削除を除き、保存すべき</p><p>データ量が減ることはない</p><p>● この非対称性をリソース最適化するた</p><p>めに、コンピュートとストレージを別々に</p><p>スケーリングしたい</p></section><div class="parallel-en" lang="en"><p>Fundamental technology ①: Separation of compute and storage</p><p>Separation motivation:</p><p>Separation of different life cycles (3/3)</p><p>● Compute layer is application load</p><p>There is a need for fluid scaling depending on</p><p>Ru</p><p>● Storage layer should be preserved, except for deletion.</p><p>Data volume never decreases</p><p>● In order to optimize this asymmetry,</p><p>separate compute and storage</p><p>I want to scale</p></div><div lang="zh-CN"><p>基础技术①：计算与存储分离</p><p>分手动机：</p><p>不同生命周期的分离（3/3）</p><p>● 计算层是应用程序负载</p><p>是否需要流体缩放取决于</p><p>汝</p><p>● 存储层应保留，删除除外。</p><p>数据量永不减少</p><p>● 为了优化这种不对称性，</p><p>独立的计算和存储</p><p>我想扩大规模</p></div></div>

## 第 18 页

<figure><a href="/reposts/0292/original.pdf#page=18"><img src="/reposts/0292/slide-18.webp" alt="第 18 页" width="1440" height="810" loading="lazy" /></a></figure>

<div class="bilingual-unit"><section class="jp-original" lang="ja"><p>基盤技術①：コンピュートとストレージの分離</p><p>「The Log Is The Database」とログ適用型ストレージへの進化</p><p>● 従来のデータベースの常識</p><p>○ データページがデータベースの本体である</p><p>○ WALは、あくまでクラッシュ時に本体を復旧するためのものだった</p></section><div class="parallel-en" lang="en"><p>Fundamental technology ①: Separation of compute and storage</p><p>“The Log Is The Database” and the evolution to log-adaptive storage</p><p>● Common knowledge of conventional databases</p><p>○ The data page is the main body of the database</p><p>○ WAL was only used to recover the main unit in the event of a crash.</p></div><div lang="zh-CN"><p>基础技术①：计算与存储分离</p><p>“日志就是数据库”以及日志自适应存储的演变</p><p>● 常规数据库常识</p><p>○ 数据页是数据库的主体</p><p>○ WAL 仅用于在发生崩溃时恢复主机。</p></div></div>

## 第 19 页

<figure><a href="/reposts/0292/original.pdf#page=19"><img src="/reposts/0292/slide-19.webp" alt="第 19 页" width="1440" height="810" loading="lazy" /></a></figure>

<div class="bilingual-unit"><section class="jp-original" lang="ja"><p>基盤技術①：コンピュートとストレージの分離</p><p>「The Log Is The Database」というパラダイムシフト</p><p>● The Log Is The Database の常識</p><p>○ 「ログこそがデータベースの本体である」</p><p>○ データページは、単に読み込みを速くするために、ログから作られた「キャッ</p><p>シュ」または「マテリアライズドビュー」に過ぎない。</p><p>○ 商用データベースとして、この思想で分離をいち早く実現したのがAmazon</p><p>Aurora</p></section><div class="parallel-en" lang="en"><p>Fundamental technology ①: Separation of compute and storage</p><p>Paradigm shift: “The Log Is The Database”</p><p>● Common knowledge of The Log Is The Database</p><p>○ “The log is the main body of the database”</p><p>○ Data pages are simply cached files created from logs to speed up loading.</p><p>It is nothing more than a &quot;materialized view&quot; or &quot;materialized view.&quot;</p><p>○ Amazon was the first commercial database to realize separation based on this idea.</p><p>Aurora</p></div><div lang="zh-CN"><p>基础技术①：计算与存储分离</p><p>范式转变：“日志就是数据库”</p><p>● 日志就是数据库的常识</p><p>○ “日志是数据库的主体”</p><p>○ 数据页只是从日志创建的缓存文件，以加快加载速度。</p><p>无非就是“物化视图”或者“物化视图”。</p><p>○ 亚马逊是第一个基于这种思想实现分离的商业数据库。</p><p>Aurora</p></div></div>

## 第 20 页

<figure><a href="/reposts/0292/original.pdf#page=20"><img src="/reposts/0292/slide-20.webp" alt="第 20 页" width="1440" height="810" loading="lazy" /></a></figure>

<div class="bilingual-unit"><section class="jp-original" lang="ja"><p>基盤技術①：コンピュートとストレージの分離</p><p>従来型アーキテクチャの限界: ネットワーク帯域の壁</p><p>● 従来の仕組み（MySQL on EBSなど）では、数バイトのデータ更新でも、以下のす</p><p>べてをストレージに書き込む必要があった。</p><p>○ WALの書き込み</p><p>○ データページ全体の更新</p><p>○ Double-write bufferへの書き込み</p><p>● コンピュート・ストレージ分離環境下において、データページそのものをネットワー</p><p>ク経由でフラッシュする方式は、ネットワークI/O帯域を過剰に消費し、深刻なボト</p><p>ルネックとなる。</p></section><div class="parallel-en" lang="en"><p>Fundamental technology ①: Separation of compute and storage</p><p>Limitations of Traditional Architecture: Network Bandwidth Wall</p><p>● With conventional mechanisms (such as MySQL on EBS), even when updating a few bytes of data, all of the following</p><p>everything needed to be written to storage.</p><p>○ WAL writing</p><p>○ Update the entire data page</p><p>○ Write to double-write buffer</p><p>● In a compute/storage separation environment, the data page itself is</p><p>The method of flashing over a network consumes excessive network I/O bandwidth and can cause serious</p><p>It becomes a runec.</p></div><div lang="zh-CN"><p>基础技术①：计算与存储分离</p><p>传统架构的局限性：网络带宽墙</p><p>● 使用传统机制（例如EBS上的MySQL），即使更新几个字节的数据，也会出现以下情况：</p><p>所有需要写入存储的内容。</p><p>○ WAL写入</p><p>○ 更新整个数据页</p><p>○ 写入双写缓冲区</p><p>● 在计算/存储分离环境中，数据页本身是独立的。</p><p>这种通过网络刷写的方式会消耗过多的网络I/O带宽，会造成严重的后果。</p><p>它变成了符文。</p></div></div>

## 第 21 页

<figure><a href="/reposts/0292/original.pdf#page=21"><img src="/reposts/0292/slide-21.webp" alt="第 21 页" width="1440" height="810" loading="lazy" /></a></figure>

<div class="bilingual-unit"><section class="jp-original" lang="ja"><p>基盤技術①：コンピュートとストレージの分離</p><p>ログ適用型ストレージへの進化と「計算のオフロード」</p><p>● ログ転送のみによるI/Oの劇的な削減</p><p>○ コンピュートノードからストレージノードへは、更新履歴である「WAL」のみを</p><p>送信する</p><p>○ 10バイトの変更なら、ほぼ10バイトの通信で済むため、ネットワーク転送量を</p><p>最小化できる</p><p>● ストレージノードでの非同期マテリアライズ（Pushdown）</p><p>○ 受信したWALをもとに、ストレージノード自身がCPU/メモリを用いて非同期で</p><p>データページを再構築（マテリアライズ）する。</p><p>○ データページの構築処理をストレージ層にオフロードしプライマリノードの負</p><p>荷を下げている</p></section><div class="parallel-en" lang="en"><p>Fundamental technology ①: Separation of compute and storage</p><p>Evolution to log-based storage and “computation offload”</p><p>● Dramatic reduction in I/O through log transfer only</p><p>○ Only update history “WAL” is sent from the compute node to the storage node.</p><p>send</p><p>○ A change of 10 bytes requires approximately 10 bytes of communication, reducing the amount of network transfer.</p><p>can be minimized</p><p>● Asynchronous materialization (Pushdown) on storage nodes</p><p>○ Based on the received WAL, the storage node itself uses CPU/memory to asynchronously</p><p>Rebuild (materialize) data pages.</p><p>○ Offloads data page construction processing to the storage layer to reduce load on the primary node.</p><p>unloading</p></div><div lang="zh-CN"><p>基础技术①：计算与存储分离</p><p>向基于日志的存储和“计算卸载”演进</p><p>● 仅通过日志传输大幅减少 I/O</p><p>○ 仅更新历史记录“WAL”从计算节点发送到存储节点。</p><p>发送</p><p>○ 改变 10 个字节需要大约 10 个字节的通信，减少了网络传输量。</p><p>可以最小化</p><p>● 存储节点上的异步物化（下推）</p><p>○ 根据接收到的WAL，存储节点本身使用CPU/内存进行异步</p><p>重建（具体化）数据页。</p><p>○ 将数据页构建处理卸载到存储层，以减少主节点的负载。</p><p>卸货</p></div></div>

## 第 22 页

<figure><a href="/reposts/0292/original.pdf#page=22"><img src="/reposts/0292/slide-22.webp" alt="第 22 页" width="1440" height="810" loading="lazy" /></a></figure>

<div class="bilingual-unit"><section class="jp-original" lang="ja"><p>基盤技術①：コンピュートとストレージの分離</p><p>ログ適用型アーキテクチャがもたらす運用上のメリット</p><p>● 高速なクラッシュリカバリ</p><p>○ 従来のDB: コンピュートノードが死んで再起動した際、起動時に大量のWAL</p><p>を自力で読み込み、適用（リプレイ）する長い時間が必要だった。</p><p>○ ログ適用型DB: ストレージノードが背後で「常に最新のデータページ」を作り</p><p>続けているため、コンピュートノードは起動してすぐにリクエストの受付を再開</p><p>できる。</p><p>● I/Oスパイクの排除</p><p>○ チェックポイント処理に伴う突発的な負荷遅延が原理的に発生しない。</p></section><div class="parallel-en" lang="en"><p>Fundamental technology ①: Separation of compute and storage</p><p>Operational benefits of log adaptive architecture</p><p>● Fast crash recovery</p><p>○ Traditional DB: When a Compute node dies and restarts, it generates a large amount of WAL on startup.</p><p>It took a long time to load and apply (replay) the files on your own.</p><p>○ Log-based DB: The storage node creates “always the latest data page” behind the scenes.</p><p>As a result, the Compute node resumes accepting requests as soon as it boots up.</p><p>I can.</p><p>● Elimination of I/O spikes</p><p>○ In principle, sudden load delays due to checkpoint processing do not occur.</p></div><div lang="zh-CN"><p>基础技术①：计算与存储分离</p><p>日志自适应架构的运营优势</p><p>● 快速崩溃恢复</p><p>○ 传统DB：当Compute节点死亡并重新启动时，它会在启动时生成大量WAL。</p><p>您自己加载和应用（重播）文件花了很长时间。</p><p>○ 基于日志的数据库：存储节点在幕后创建“始终最新的数据页”。</p><p>结果，计算节点一启动就恢复接受请求。</p><p>我可以。</p><p>● 消除 I/O 尖峰</p><p>○ 原则上不会发生由于检查点处理而导致的突然加载延迟。</p></div></div>

## 第 23 页

<figure><a href="/reposts/0292/original.pdf#page=23"><img src="/reposts/0292/slide-23.webp" alt="第 23 页" width="1440" height="810" loading="lazy" /></a></figure>

<div class="bilingual-unit"><section class="jp-original" lang="ja"><p>基盤技術①：コンピュートとストレージの分離</p><p>コンピュートとストレージの分離のまとめ</p><p>● 従来の仕組みだとノード追加時の負荷をプライマリノードが担当していた</p><p>○ 分離で、プライマリーは影響を受けずノード追加を可能に</p><p>● ダイナミックに必要なリソースを必要なだけ割り当てるために分離した</p><p>○ 必要な分コンピュートを割り当て可能になった</p><p>● 分離をしたことで、コンピュートを全く割り当てないことも可能になった</p><p>● ログ適用型ストレージでIOの削減や処理の分離、リカバリーの高速化が実現</p></section><div class="parallel-en" lang="en"><p>Fundamental technology ①: Separation of compute and storage</p><p>Compute and storage separation summary</p><p>● In the conventional system, the primary node was responsible for the load when adding nodes.</p><p>○ Separation allows nodes to be added without affecting the primary</p><p>● Separated to dynamically allocate necessary resources as needed.</p><p>○ Now you can allocate as many computes as you need</p><p>● By separating, it is now possible to not allocate compute at all.</p><p>● Log adaptive storage reduces IO, separates processing, and speeds up recovery.</p></div><div lang="zh-CN"><p>基础技术①：计算与存储分离</p><p>计算与存储分离总结</p><p>● 传统系统中，添加节点时由主节点承担负载。</p><p>○ 分离允许添加节点而不影响主节点</p><p>● 分开，根据需要动态分配必要的资源。</p><p>○ 现在您可以根据需要分配任意数量的计算</p><p>● 通过分离，现在可以完全不分配计算。</p><p>● 日志自适应存储减少IO，分离处理，加快恢复速度。</p></div></div>

## 第 24 页

<figure><a href="/reposts/0292/original.pdf#page=24"><img src="/reposts/0292/slide-24.webp" alt="第 24 页" width="1440" height="810" loading="lazy" /></a></figure>

<div class="bilingual-unit"><section class="jp-original" lang="ja"><p>基盤技術②：Raft</p><p>分散合意アルゴリズム？</p><p>● クラスタで一度合意した値が覆らないことを保証する</p><p>● NewSQLで普及しているものとしてPaxosとRaftがある</p><p>● Paxosが用いられているもの</p><p>○ Spanner, Neon ● Raftが用いられているもの</p><p>○ TiDB(TiKV), etcd, CockroachDB, YugabyteDB, Oracle Database ● 本日はRaftについて解説をします。</p><p>https://raft.github.io/</p></section><div class="parallel-en" lang="en"><p>Fundamental technology ②: Raft</p><p>Distributed consensus algorithm?</p><p>● Guarantees that the values once agreed upon by the cluster will not be changed.</p><p>● Paxos and Raft are popular in NewSQL.</p><p>● What Paxos is used for</p><p>○ Spanner, Neon ● Things that use Raft</p><p>○ TiDB(TiKV), etcd, CockroachDB, YugabyteDB, Oracle Database ● Today I will explain Raft.</p><p>https://raft.github.io/</p></div><div lang="zh-CN"><p>基础技术②：Raft</p><p>分布式共识算法？</p><p>● 保证集群一旦商定的值不会被更改。</p><p>● NewSQL 中比较流行Paxos 和Raft。</p><p>● Paxos 的用途</p><p>○ Spanner、Neon ● 使用 Raft 的东西</p><p>○ TiDB(TiKV)、etcd、CockroachDB、YugabyteDB、Oracle 数据库 ● 今天讲解Raft。</p><p>https://raft.github.io/</p></div></div>

## 第 25 页

<figure><a href="/reposts/0292/original.pdf#page=25"><img src="/reposts/0292/slide-25.webp" alt="第 25 页" width="1440" height="810" loading="lazy" /></a></figure>

<div class="bilingual-unit"><section class="jp-original" lang="ja"><p>基盤技術②：Raft &gt; なぜRaftが必要なのか？&gt; Two Phase Commitではダメか</p><p>引用元:分散システムについて語らせてくれ https://www.docswell.com/s /kumagi/ZXYYLN-let-me-talk -about-distributed-system 2017年08月の資料2017年08月当時の資料</p></section><div class="parallel-en" lang="en"><p>Fundamental technology ②: Raft &gt; Why is Raft necessary? &gt; Is Two Phase Commit no good?</p><p>Source: Let me talk about distributed systems https://www.docswell.com/s /kumagi/ZXYYLN-let-me-talk -about-distributed-system Materials from August 2017 Materials from August 2017</p></div><div lang="zh-CN"><p>基础技术②：Raft &gt; 为什么需要Raft？ &gt; 两阶段提交不好吗？</p><p>资料来源：让我谈谈分布式系统 https://www.docswell.com/s /kumagi/ZXYYLN-let-me-talk -about-distributed-system 2017 年 8 月的材料 2017 年 8 月的材料</p></div></div>

<p class="parallel-en" lang="en">The quoted slide calls two-phase commit a “pyramid” among distributed protocols because its origins are old and there are many variants for handling failures. In phase one the coordinator sends prepare and receives both votes. In phase two it sends commit and collects the replies.</p><p lang="zh-CN">引图把两阶段提交称作分布式协议中的“金字塔”，意指其历史悠久，最早提出者难以确定，故障处理也有许多变体。第一阶段协调者发送 prepare，两名参与者分别答复 ok。第二阶段协调者发送 commit，并收集答复。</p>

<ul><li><a href="https://www.docswell.com/s/kumagi/ZXYYLN-let-me-talk-about-distributed-system">https://www.docswell.com/s/kumagi/ZXYYLN-let-me-talk-about-distributed-system</a></li></ul>

## 第 26 页

<figure><a href="/reposts/0292/original.pdf#page=26"><img src="/reposts/0292/slide-26.webp" alt="第 26 页" width="1440" height="810" loading="lazy" /></a></figure>

<div class="bilingual-unit"><section class="jp-original" lang="ja"><p>基盤技術②：Raft &gt; なぜRaftが必要なのか？&gt; Two Phase Commitではダメか</p><p>引用元:分散システムについて語らせてくれ https://www.docswell.com/s /kumagi/ZXYYLN-let-me-talk -about-distributed-system 2017年08月の資料</p></section><div class="parallel-en" lang="en"><p>Fundamental technology ②: Raft &gt; Why is Raft necessary? &gt; Is Two Phase Commit no good?</p><p>Source: Let me talk about distributed systems https://www.docswell.com/s /kumagi/ZXYYLN-let-me-talk -about-distributed-system Materials for August 2017</p></div><div lang="zh-CN"><p>基础技术②：Raft &gt; 为什么需要Raft？ &gt; 两阶段提交不好吗？</p><p>资料来源：让我谈谈分布式系统 https://www.docswell.com/s /kumagi/ZXYYLN-let-me-talk -about-distributed-system 2017 年 8 月的材料</p></div></div>

<p class="parallel-en" lang="en">Both workers have replied OK to prepare, but the coordinator crashes before sending commit.</p><p lang="zh-CN">故障示例：两名参与者都已对 prepare 答复 ok，协调者却在发送 commit 前崩溃。</p>

<ul><li><a href="https://www.docswell.com/s/kumagi/ZXYYLN-let-me-talk-about-distributed-system">https://www.docswell.com/s/kumagi/ZXYYLN-let-me-talk-about-distributed-system</a></li></ul>

## 第 27 页

<figure><a href="/reposts/0292/original.pdf#page=27"><img src="/reposts/0292/slide-27.webp" alt="第 27 页" width="1440" height="810" loading="lazy" /></a></figure>

<div class="bilingual-unit"><section class="jp-original" lang="ja"><p>基盤技術②：Raft &gt; なぜRaftが必要なのか？&gt; Two Phase Commitではダメか</p><p>引用元:分散システムについて語らせてくれ https://www.docswell.com/s /kumagi/ZXYYLN-let-me-talk -about-distributed-system 2017年08月の資料</p></section><div class="parallel-en" lang="en"><p>Fundamental technology ②: Raft &gt; Why is Raft necessary? &gt; Is Two Phase Commit no good?</p><p>Source: Let me talk about distributed systems https://www.docswell.com/s /kumagi/ZXYYLN-let-me-talk -about-distributed-system Materials for August 2017</p></div><div lang="zh-CN"><p>基础技术②：Raft &gt; 为什么需要Raft？ &gt; 两阶段提交不好吗？</p><p>资料来源：让我谈谈分布式系统 https://www.docswell.com/s /kumagi/ZXYYLN-let-me-talk -about-distributed-system 2017 年 8 月的材料</p></div></div>

<p class="parallel-en" lang="en">The recovery leader checks whether any worker has committed. In the case shown, none has, so it requests abort and rollback.</p><p lang="zh-CN">恢复负责人检查是否已有参与者成功提交。图中的情形是尚无提交，于是恢复负责人要求参与者中止并回滚。</p>

<ul><li><a href="https://www.docswell.com/s/kumagi/ZXYYLN-let-me-talk-about-distributed-system">https://www.docswell.com/s/kumagi/ZXYYLN-let-me-talk-about-distributed-system</a></li></ul>

## 第 28 页

<figure><a href="/reposts/0292/original.pdf#page=28"><img src="/reposts/0292/slide-28.webp" alt="第 28 页" width="1440" height="810" loading="lazy" /></a></figure>

<div class="bilingual-unit"><section class="jp-original" lang="ja"><p>基盤技術②：Raft &gt; なぜRaftが必要なのか？&gt; Two Phase Commitではダメか</p><p>引用元:分散システムについて語らせてくれ https://www.docswell.com/s /kumagi/ZXYYLN-let-me-talk -about-distributed-system 2017年08月の資料</p></section><div class="parallel-en" lang="en"><p>Fundamental technology ②: Raft &gt; Why is Raft necessary? &gt; Is Two Phase Commit no good?</p><p>Source: Let me talk about distributed systems https://www.docswell.com/s /kumagi/ZXYYLN-let-me-talk -about-distributed-system Materials for August 2017</p></div><div lang="zh-CN"><p>基础技术②：Raft &gt; 为什么需要Raft？ &gt; 两阶段提交不好吗？</p><p>资料来源：让我谈谈分布式系统 https://www.docswell.com/s /kumagi/ZXYYLN-let-me-talk -about-distributed-system 2017 年 8 月的材料</p></div></div>

<p class="parallel-en" lang="en">Counterexample: the original coordinator, presumed dead, sends commit while the recovery leader sends abort. One worker commits and the other aborts.</p><p lang="zh-CN">反例：被当作已死的原协调者恢复并发送 commit，与恢复负责人发出的 abort 冲突。图中一个参与者提交，另一个中止。</p>

<ul><li><a href="https://www.docswell.com/s/kumagi/ZXYYLN-let-me-talk-about-distributed-system">https://www.docswell.com/s/kumagi/ZXYYLN-let-me-talk-about-distributed-system</a></li></ul>

## 第 29 页

<figure><a href="/reposts/0292/original.pdf#page=29"><img src="/reposts/0292/slide-29.webp" alt="第 29 页" width="1440" height="810" loading="lazy" /></a></figure>

<div class="bilingual-unit"><section class="jp-original" lang="ja"><p>基盤技術②：Raft &gt; なぜRaftが必要なのか？&gt; Jepsen Test</p><p>Jepsen Test</p><p>● オープンソースのテストフレームワーク</p><p>● 分散システムの一貫性と信頼性を検証</p><p>● 意図的に故障を起こし故障時の一貫性や耐障害性を検証する</p><p>● 検証内容</p><p>○ ネットワークパーティション</p><p>■ 意図的にネットワークを分断させて、分断時の動作を確認する ○ クラッシュ</p><p>■ ノードやプロセスを意図的にクラッシュさせる ■ クラッシュ時やクラッシュからの復帰時に不整合がないかをみる ○ クロックスキュー</p><p>■ 意図的に時刻ずらす ■ ノードの時刻が正しいことに依存しているシステムを洗い出す ○ 壊れたファイルシステム</p></section><div class="parallel-en" lang="en"><p>Fundamental technology ②: Raft &gt; Why is Raft necessary? &gt; Jepsen Test</p><p>Jepsen Test</p><p>● Open source testing framework</p><p>● Verify the consistency and reliability of distributed systems</p><p>● Intentionally cause failures and verify consistency and fault tolerance during failures</p><p>● Verification details</p><p>○ Network partition</p><p>■ Intentionally partition the network and check the behavior when partitioned ○ Crash</p><p>■ Intentionally crashing a node or process ■ Checking for inconsistencies during a crash or recovery from a crash ○ Clock skew</p><p>■ Intentionally shifting the time ■ Identifying systems that depend on the correct time on nodes ○ Corrupted file systems</p></div><div lang="zh-CN"><p>基础技术②：Raft &gt; 为什么需要Raft？ &gt; 杰普森测试</p><p>Jepsen Test</p><p>● 开源测试框架</p><p>● 验证分布式系统的一致性和可靠性</p><p>● 故意造成故障并在故障期间验证一致性和容错性</p><p>● 验证详情</p><p>○ 网络分区</p><p>■ 有意对网络进行分区并检查分区时的行为 ○ 崩溃</p><p>■ 故意使节点或进程崩溃 ■ 检查崩溃或从崩溃恢复期间是否存在不一致 ○ 时钟偏差</p><p>■ 故意改变时间 ■ 识别依赖于节点上正确时间的系统 ○ 损坏的文件系统</p></div></div>

## 第 30 页

<figure><a href="/reposts/0292/original.pdf#page=30"><img src="/reposts/0292/slide-30.webp" alt="第 30 页" width="1440" height="810" loading="lazy" /></a></figure>

<div class="bilingual-unit"><section class="jp-original" lang="ja"><p>基盤技術②：Raft &gt; なぜRaftが必要なのか？&gt; Jepsen Test</p><p>Jepsen Test</p><p>● オープンソースのテストフレームワーク</p><p>● 分散システムの一貫性と信頼性を検証</p><p>● 意図的に故障を起こし故障時の一貫性や耐障害性を検証する</p><p>● 検証内容</p><p>○ ネットワークパーティション</p><p>本日はここを深堀りすることはできませんが、興味がありましたら「分散システムにおける一貫した時刻の取り扱いの課題と解決策」について書いた記事もご覧ください。</p><p>■ 意図的にネットワークを分断させて、分断時の動作を確認する ○ クラッシュ</p><p>■ ノードやプロセスを意図的にクラッシュさせる ■ クラッシュ時やクラッシュからの復帰時に不整合がないかをみる ○ クロックスキュー</p><p>■ 意図的に時刻ずらす ■ ノードの時刻が正しいことに依存しているシステムを洗い出す ○ 壊れたファイルシステム</p></section><div class="parallel-en" lang="en"><p>Fundamental technology ②: Raft &gt; Why is Raft necessary? &gt; Jepsen Test</p><p>Jepsen Test</p><p>● Open source testing framework</p><p>● Verify the consistency and reliability of distributed systems</p><p>● Intentionally cause failures and verify consistency and fault tolerance during failures</p><p>● Verification details</p><p>○ Network partition</p><p>I won&#x27;t go into too much detail today, but if you&#x27;re interested, check out my article on ``Challenges and Solutions for Consistent Time Handling in Distributed Systems.&#x27;&#x27;</p><p>■ Intentionally partition the network and check the behavior when partitioned ○ Crash</p><p>■ Intentionally crashing a node or process ■ Checking for inconsistencies during a crash or recovery from a crash ○ Clock skew</p><p>■ Intentionally shifting the time ■ Identifying systems that depend on the correct time on nodes ○ Corrupted file systems</p></div><div lang="zh-CN"><p>基础技术②：Raft &gt; 为什么需要Raft？ &gt; 杰普森测试</p><p>Jepsen Test</p><p>● 开源测试框架</p><p>● 验证分布式系统的一致性和可靠性</p><p>● 故意造成故障并在故障期间验证一致性和容错性</p><p>● 验证详情</p><p>○ 网络分区</p><p>今天我不会讲太多细节，但如果您有兴趣，请查看我的文章“分布式系统中一致时间处理的挑战和解决方案”。</p><p>■ 有意对网络进行分区并检查分区时的行为 ○ 崩溃</p><p>■ 故意使节点或进程崩溃 ■ 检查崩溃或从崩溃恢复期间是否存在不一致 ○ 时钟偏差</p><p>■ 故意改变时间 ■ 识别依赖于节点上正确时间的系统 ○ 损坏的文件系统</p></div></div>

## 第 31 页

<figure><a href="/reposts/0292/original.pdf#page=31"><img src="/reposts/0292/slide-31.webp" alt="第 31 页" width="1440" height="810" loading="lazy" /></a></figure>

<div class="bilingual-unit"><section class="jp-original" lang="ja"><p>基盤技術②：Raft &gt; なぜRaftが必要なのか？&gt; Jepsen Test が破壊したDBたち</p><p>引用元:本当は恐ろしい分散システムの話 https://www.docswell.com/s /kumagi/K24LXG-dreadful-di stributed-systems 2017年10月 当時の資料2017年10月当時の資料</p></section><div class="parallel-en" lang="en"><p>Fundamental technology ②: Raft &gt; Why is Raft necessary? &gt; DBs destroyed by Jepsen Test</p><p>Source: The story of a truly terrifying distributed system https://www.docswell.com/s /kumagi/K24LXG-dreadful-di distributed-systems October 2017 Documents at the time October 2017 Documents at the time</p></div><div lang="zh-CN"><p>基础技术②：Raft &gt; 为什么需要Raft？ &gt; Jepsen Test 破坏的数据库</p><p>资料来源：一个真正可怕的分布式系统的故事 https://www.docswell.com/s /kumagi/K24LXG-dreadful-di distribution-systems 2017 年 10 月 当时的文档 2017 年 10 月 当时的文档</p></div></div>

<p class="parallel-en" lang="en">In this historical test, the firewall partition was removed before querying Redis. Of 2,000 writes, 1,998 returned success but only 872 records remained. The quoted slide reports about 56% loss.</p><p lang="zh-CN">历史测试先制造网络分区，再撤除防火墙规则并查询 Redis。2,000 次写请求中，1,998 次返回成功，最后只查到 872 条；原图标注约 56% 的写入消失。</p>

<ul><li><a href="https://www.docswell.com/s/kumagi/K24LXG-dreadful-distributed-systems">https://www.docswell.com/s/kumagi/K24LXG-dreadful-distributed-systems</a></li></ul>

## 第 32 页

<figure><a href="/reposts/0292/original.pdf#page=32"><img src="/reposts/0292/slide-32.webp" alt="第 32 页" width="1440" height="810" loading="lazy" /></a></figure>

<div class="bilingual-unit"><section class="jp-original" lang="ja"><p>基盤技術②：Raft &gt; Raftはなにをしてくれるのか</p><p>Raftは以下の機能を提供します。</p><p>● クラスタのフェイルオーバー</p><p>● データの同期</p><p>● 一貫性の維持や分断に対する耐性</p></section><div class="parallel-en" lang="en"><p>Fundamental technology ②: Raft &gt; What does Raft do?</p><p>Raft provides the following features:</p><p>● Cluster failover</p><p>● Data synchronization</p><p>● Maintaining consistency and tolerance to fragmentation</p></div><div lang="zh-CN"><p>基础技术②：Raft &gt; Raft 是做什么的？</p><p>Raft 提供以下功能：</p><p>● 集群故障转移</p><p>● 数据同步</p><p>● 保持一致性和对碎片的容忍度</p></div></div>

## 第 33 页

<figure><a href="/reposts/0292/original.pdf#page=33"><img src="/reposts/0292/slide-33.webp" alt="第 33 页" width="1440" height="810" loading="lazy" /></a></figure>

<div class="bilingual-unit"><section class="jp-original" lang="ja"><p>基盤技術②：Raft &gt; Raftはなにをしてくれるのか</p><p>クラスタのフェイルオーバー</p><p>● あるノードがクラッシュしてもクラスターは自動でリカバリーする</p><p>● 一定の範囲の障害に対して自動で回復する</p></section><div class="parallel-en" lang="en"><p>Fundamental technology ②: Raft &gt; What does Raft do?</p><p>Cluster failover</p><p>● The cluster automatically recovers even if a node crashes.</p><p>● Automatically recovers from a certain range of failures.</p></div><div lang="zh-CN"><p>基础技术②：Raft &gt; Raft 是做什么的？</p><p>集群故障转移</p><p>● 即使节点崩溃，集群也会自动恢复。</p><p>● 在一定范围的故障中自动恢复。</p></div></div>

## 第 34 页

<figure><a href="/reposts/0292/original.pdf#page=34"><img src="/reposts/0292/slide-34.webp" alt="第 34 页" width="1440" height="810" loading="lazy" /></a></figure>

<div class="bilingual-unit"><section class="jp-original" lang="ja"><p>基盤技術②：Raft &gt; Raftはなにをしてくれるのか</p><p>データの同期</p><p>● Raftではログレプリケーションと言います</p><p>○ ログ？</p><p>■ StateMachineに対する命令をログといいます。</p><p>■ ログ適用型ストレージでも出てきたDBへの操作コマンドのようなもの</p><p>● 書き込み、アップデート、削除など</p></section><div class="parallel-en" lang="en"><p>Fundamental technology ②: Raft &gt; What does Raft do?</p><p>Data synchronization</p><p>● In Raft, it is called log replication.</p><p>○ Log?</p><p>■ Instructions to StateMachine are called logs.</p><p>■ Similar to the DB operation commands that appeared in log-applicable storage.</p><p>● Writing, updating, deleting, etc.</p></div><div lang="zh-CN"><p>基础技术②：Raft &gt; Raft 是做什么的？</p><p>数据同步</p><p>● 在Raft 中，称为日志复制。</p><p>○ 记录？</p><p>■ 对StateMachine 的指令称为日志。</p><p>■ 与日志适用存储中出现的DB 操作命令类似。</p><p>● 写入、更新、删除等。</p></div></div>

## 第 35 页

<figure><a href="/reposts/0292/original.pdf#page=35"><img src="/reposts/0292/slide-35.webp" alt="第 35 页" width="1440" height="810" loading="lazy" /></a></figure>

<div class="bilingual-unit"><section class="jp-original" lang="ja"><p>基盤技術②：Raft &gt; Raftはなにをしてくれるのか</p><p>一貫性の維持と分断に対する耐性</p><p>● リーダーを必ず経由するモデルを取ることで一貫性を維持している</p><p>● ネットワーク分断時にも過半数のノードが存在する側が動く</p><p>○ 分断した少数側におくられた命令はエラーになる</p></section><div class="parallel-en" lang="en"><p>Fundamental technology ②: Raft &gt; What does Raft do?</p><p>Maintaining consistency and resisting fragmentation</p><p>● Consistency is maintained by adopting a model that always goes through the leader.</p><p>● Even when the network is partitioned, the side with the majority of nodes will move.</p><p>○ Instructions sent to the divided minority side will result in an error.</p></div><div lang="zh-CN"><p>基础技术②：Raft &gt; Raft 是做什么的？</p><p>保持一致性，抵制碎片化</p><p>● 通过采用始终经过领导者的模型来保持一致性。</p><p>● 即使网络被分割，节点最多的一侧也会发生移动。</p><p>○ 发送到分割的少数侧的指令将导致错误。</p></div></div>

## 第 36 页

<figure><a href="/reposts/0292/original.pdf#page=36"><img src="/reposts/0292/slide-36.webp" alt="第 36 页" width="1440" height="810" loading="lazy" /></a></figure>

<div class="bilingual-unit"><section class="jp-original" lang="ja"><p>基盤技術②：Raft &gt; Raftはなにをしてくれるのか</p></section><div class="parallel-en" lang="en"><p>Fundamental technology ②: Raft &gt; What does Raft do?</p></div><div lang="zh-CN"><p>基础技术②：Raft &gt; Raft 是做什么的？</p></div></div>

<p class="parallel-en" lang="en">The left panel shows transitions between follower, candidate and leader. The center follows set x=10 through AppendEntries, acknowledgments and commit. The right panel lists election, log replication and leader completeness.</p><p lang="zh-CN">图左是跟随者、候选者与领导者的状态转换。中间用 set x=10 演示 AppendEntries、应答与提交；右侧依次列出选主、日志复制以及领导者完整性。</p>

## 第 37 页

<figure><a href="/reposts/0292/original.pdf#page=37"><img src="/reposts/0292/slide-37.webp" alt="第 37 页" width="1440" height="810" loading="lazy" /></a></figure>

<div class="bilingual-unit"><section class="jp-original" lang="ja"><p>基盤技術②：Raft &gt; Raftの仕組み &gt; 用語</p><p>ノードの役割</p><p>● リーダー（leader）</p><p>○ クライアントからのリクエストを受け取るノード ○ フォロワーに命令を送信するノード ● フォロワー（follower）</p><p>○ リーダーからの命令を受け取るノード ○ 主に可用性や冗長化のために存在する ● 候補者（candidate）</p><p>○ リーダー候補者 ○ リーダーからのハートビートが届かなかった場合に遷移する</p></section><div class="parallel-en" lang="en"><p>Fundamental technology ②: Raft &gt; How Raft works &gt; Terminology</p><p>Node role</p><p>● Leader</p><p>○ Node that receives requests from clients ○ Node that sends instructions to followers ● Follower</p><p>○ Node that receives instructions from the leader ○ Mainly exists for availability and redundancy ● Candidate</p><p>○ Leader candidate ○ Transition if heartbeat from leader is not received</p></div><div lang="zh-CN"><p>基础技术②：Raft &gt; Raft 工作原理 &gt; 术语</p><p>节点角色</p><p>● 领导者</p><p>○ 接收客户端请求的节点 ○ 向跟随者发送指令的节点 ● 跟随者</p><p>○ 接收领导者指令的节点 ○ 主要为了可用性和冗余而存在 ● 候选者</p><p>○ 领导者候选人 ○ 如果没有收到领导者的心跳则进行过渡</p></div></div>

## 第 38 页

<figure><a href="/reposts/0292/original.pdf#page=38"><img src="/reposts/0292/slide-38.webp" alt="第 38 页" width="1440" height="810" loading="lazy" /></a></figure>

<div class="bilingual-unit"><section class="jp-original" lang="ja"><p>基盤技術②：Raft &gt; Raftの仕組み &gt; 用語</p><p>● ターム（term）</p><p>○ 論理時計、単調増加する数値、候補者が現れる際に増加する ● ログ・インデックス（log index）</p><p>○ 単調増加するログのインデックスを示す数値 ○ ターム+ログ・インデックスで一意のログを示すことができる ● コミットインデックス（commit index）</p><p>○ ログ・インデックスがどこまでコミット済みかを示す</p><p>■ コミットには過半数のノードへの保存が必要</p></section><div class="parallel-en" lang="en"><p>Fundamental technology ②: Raft &gt; How Raft works &gt; Terminology</p><p>● Term</p><p>○ Logical clock, monotonically increasing number, increases as candidates appear ● log index</p><p>○ A number indicating a monotonically increasing log index ○ A unique log can be indicated by term + log index ● Commit index</p><p>○ Shows how far the log index is committed</p><p>■ Commit requires saving to a majority of nodes</p></div><div lang="zh-CN"><p>基础技术②：Raft &gt; Raft 工作原理 &gt; 术语</p><p>● 期限</p><p>○ 逻辑时钟，单调递增数，随着候选出现而增加 ● 日志索引</p><p>○ 表示单调递增的日志索引的数字 ○ 唯一的日志可以通过 term + 日志索引来表示 ● Commit 索引</p><p>○ 显示日志索引的提交程度</p><p>■ 提交需要保存到大多数节点</p></div></div>

## 第 39 页

<figure><a href="/reposts/0292/original.pdf#page=39"><img src="/reposts/0292/slide-39.webp" alt="第 39 页" width="1440" height="810" loading="lazy" /></a></figure>

<div class="bilingual-unit"><section class="jp-original" lang="ja"><p>基盤技術②：Raft &gt; Raftの仕組み &gt; リーダー選出</p><p>● リーダーは必ず1つしか選出されない</p><p>○ 2つ以上になることはない ○ 1つもいないことはある ■ リーダーがクラッシュし、新たなリーダー選出されるまでの間 ■ 投票割れ</p></section><div class="parallel-en" lang="en"><p>Fundamental technology ②: Raft &gt; Raft mechanism &gt; Leader selection</p><p>● Only one leader is always elected.</p><p>○ There can never be more than 2 ○ There may be no one ■ Until the leader crashes and a new leader is elected ■ Vote split</p></div><div lang="zh-CN"><p>基础技术②：Raft&gt;Raft机制&gt;Leader选择</p><p>● 始终只选举一名领导者。</p><p>○ 永远不会超过 2 个 ○ 可能没有人 ■ 直到领导者崩溃并选出新领导者 ■ 投票分裂</p></div></div>

## 第 40 页

<figure><a href="/reposts/0292/original.pdf#page=40"><img src="/reposts/0292/slide-40.webp" alt="第 40 页" width="1440" height="810" loading="lazy" /></a></figure>

<div class="bilingual-unit"><section class="jp-original" lang="ja"><p>基盤技術②：Raft &gt; Raftの仕組み &gt; リーダー選出</p><p>選出の流れ（次のスライドにアニメーションがあります）</p><p>● 選挙タイムアウト</p><p>○ ハートビートが規定時間届かないと発動する ● 候補者の立候補</p><p>○ 自らのタームを一つ増やし、自分に投票した上で他のノードに投票を求める ● 投票</p><p>○ 他のノードは以下を満たす場合に投票する</p><p>■ そのタームで投票をしていない ■ 候補者のタームが自分以上 ■ 候補者のログ・インデックスが自分と同じかより新しい</p></section><div class="parallel-en" lang="en"><p>Fundamental technology ②: Raft &gt; Raft mechanism &gt; Leader selection</p><p>Selection process (animation on the next slide)</p><p>● Election timeout</p><p>○ Activates if heartbeat does not arrive within the specified time ● Candidate candidacy</p><p>○ Increase your term by one, vote for yourself, and ask other nodes to vote ● Voting</p><p>○ Other nodes vote if:</p><p>■ You have not voted in that term. ■ The candidate&#x27;s term is greater than or equal to yours. ■ The candidate&#x27;s log index is the same as or newer than yours.</p></div><div lang="zh-CN"><p>基础技术②：Raft&gt;Raft机制&gt;Leader选择</p><p>选择过程（下一张幻灯片上的动画）</p><p>● 选举超时</p><p>○ 如果心跳在指定时间内未到达则激活 ● 候选人候选资格</p><p>○ 增加自己的任期，为自己投票，并邀请其他节点投票 ● 投票</p><p>○ 其他节点在以下情况下投票：</p><p>■ 您尚未在该任期内投票。 ■ 候选人的任期大于或等于您的任期。 ■ 候选人的日志索引与您的相同或更新。</p></div></div>

## 第 41 页

<figure><a href="/reposts/0292/original.pdf#page=41"><img src="/reposts/0292/slide-41.webp" alt="第 41 页" width="1440" height="810" loading="lazy" /></a></figure>

<div class="bilingual-unit"><section class="jp-original" lang="ja"><p>基盤技術②：Raft &gt; Raftの仕組み &gt; リーダー選出</p><p>引用元: Raft - The Secret Lives of Data https://thesecret livesofdata.com/r aft/</p></section><div class="parallel-en" lang="en"><p>Fundamental technology ②: Raft &gt; Raft mechanism &gt; Leader selection</p><p>Source: Raft - The Secret Lives of Data https://thesecret livesofdata.com/r aft/</p></div><div lang="zh-CN"><p>基础技术②：Raft&gt;Raft机制&gt;Leader选择</p><p>资料来源：Raft - 数据的秘密生活 https://thesecretlivesofdata.com/raft/</p></div></div>

<ul><li><a href="https://docs.google.com/file/d/1Eu8rRDMxl3LQy6KM6MRuJrvhobe3AF9c/preview">https://docs.google.com/file/d/1Eu8rRDMxl3LQy6KM6MRuJrvhobe3AF9c/preview</a></li><li><a href="https://thesecretlivesofdata.com/raft/">https://thesecretlivesofdata.com/raft/</a></li></ul>

## 第 42 页

<figure><a href="/reposts/0292/original.pdf#page=42"><img src="/reposts/0292/slide-42.webp" alt="第 42 页" width="1440" height="810" loading="lazy" /></a></figure>

<div class="bilingual-unit"><section class="jp-original" lang="ja"><p>基盤技術②：Raft &gt; Raftの仕組み &gt; ログレプリケーション</p><p>引用元: Raft - The Secret Lives of Data https://thesecret livesofdata.com/r aft/</p></section><div class="parallel-en" lang="en"><p>Fundamental technology ②: Raft &gt; How Raft works &gt; Log replication</p><p>Source: Raft - The Secret Lives of Data https://thesecret livesofdata.com/r aft/</p></div><div lang="zh-CN"><p>基础技术②：Raft &gt; Raft 工作原理 &gt; 日志复制</p><p>资料来源：Raft - 数据的秘密生活 https://thesecretlivesofdata.com/raft/</p></div></div>

<ul><li><a href="https://docs.google.com/file/d/1XbJWAKTabMQJqrPPWn6LNi1IYA6omfGh/preview">https://docs.google.com/file/d/1XbJWAKTabMQJqrPPWn6LNi1IYA6omfGh/preview</a></li><li><a href="https://thesecretlivesofdata.com/raft/">https://thesecretlivesofdata.com/raft/</a></li></ul>

## 第 43 页

<figure><a href="/reposts/0292/original.pdf#page=43"><img src="/reposts/0292/slide-43.webp" alt="第 43 页" width="1440" height="810" loading="lazy" /></a></figure>

<div class="bilingual-unit"><section class="jp-original" lang="ja"><p>基盤技術②：Raft &gt; Raftの得意と不得意</p><p>得意</p><p>● 強い一貫性（強整合性）の維持</p><p>● ノードのクラッシュやクラッシュ後の復帰に対する安全性</p><p>● ネットワーク分断の環境下での正常な動作</p></section><div class="parallel-en" lang="en"><p>Fundamental technology ②: Raft &gt; Raft&#x27;s strengths and weaknesses</p><p>good at</p><p>● Maintaining strong consistency (strong consistency)</p><p>● Safety against node crashes and recovery after crashes</p><p>● Normal operation in a network partitioned environment</p></div><div lang="zh-CN"><p>基础技术②：Raft &gt; Raft的优缺点</p><p>擅长</p><p>● 保持强一致性（强一致性）</p><p>● 针对节点崩溃和崩溃后恢复的安全性</p><p>● 在网络分区环境下正常运行</p></div></div>

## 第 44 页

<figure><a href="/reposts/0292/original.pdf#page=44"><img src="/reposts/0292/slide-44.webp" alt="第 44 页" width="1440" height="810" loading="lazy" /></a></figure>

<div class="bilingual-unit"><section class="jp-original" lang="ja"><p>基盤技術②：Raft &gt; Raftの得意と不得意</p><p>不得意</p><p>● 低レイテンシでの処理</p><p>○ ミリ秒単位でのレイテンシが苦手 ○ 過半数のノード合意形成のための通信オーバーヘッドが大きい ● スケーラビリティ/スループット</p><p>○ リーダーノードが処理できる上限値 = スループットの上限 ● リーダー障害時の可用性の低下</p><p>○ 新しいリーダーが選出されるまで、データの読み書きができない時間が生じる</p></section><div class="parallel-en" lang="en"><p>Fundamental technology ②: Raft &gt; Raft&#x27;s strengths and weaknesses</p><p>Not good at</p><p>● Processing with low latency</p><p>○ Not good at latency in milliseconds ○ Communication overhead for forming majority node consensus is large ● Scalability/throughput</p><p>○ Upper limit that the leader node can process = upper limit of throughput ● Reduced availability in case of leader failure</p><p>○ There will be a period of time when data cannot be read or written until a new leader is elected.</p></div><div lang="zh-CN"><p>基础技术②：Raft &gt; Raft的优缺点</p><p>不擅长</p><p>● 低延迟处理</p><p>○ 不擅长毫秒级延迟 ○ 形成多数节点共识的通信开销较大 ● 可扩展性/吞吐量</p><p>○ Leader 节点可以处理的上限 = 吞吐量上限 ● Leader 故障时可用性降低</p><p>○ 在选举新的领导者之前，将有一段时间无法读取或写入数据。</p></div></div>

## 第 45 页

<figure><a href="/reposts/0292/original.pdf#page=45"><img src="/reposts/0292/slide-45.webp" alt="第 45 页" width="1440" height="810" loading="lazy" /></a></figure>

<div class="bilingual-unit"><section class="jp-original" lang="ja"><p>スケールの壁を越える工夫：「Multi-Raft」</p><p>単一Raftの限界</p><p>● リーダーが保存できるデータ量を超えることができない</p><p>● リーダーが処理できるスループット = 全体の処理できる限界値</p><p>データの細分化とLeaderの分散配置</p><p>● データを一定サイズの論理的な区画に分割する。</p><p>● 各データ範囲を独立したRaftグループを構成</p><p>● ノードを追加するとデータ範囲のリバランスが行われスケールアウトを実現する</p><p>● データを分割する分、多くの範囲をスキャンしたりすると性能が低下する</p></section><div class="parallel-en" lang="en"><p>A device that overcomes scale barriers: “Multi-Raft”</p><p>Single Raft Limits</p><p>● The amount of data that the leader can store cannot be exceeded.</p><p>● Throughput that can be processed by the leader = limit value that can be processed by the entire leader</p><p>Segmentation of data and distributed placement of leaders</p><p>● Divide data into logical partitions of fixed size.</p><p>● Configure each data range into an independent Raft group</p><p>● Adding a node rebalances the data range to achieve scale out.</p><p>● Performance will decrease if you scan a large range because the data is divided.</p></div><div lang="zh-CN"><p>克服规模障碍的设备：“Multi-Raft”</p><p>单Raft限制</p><p>● 不能超过领导者可以存储的数据量。</p><p>● 领导者可处理的吞吐量=整个领导者可处理的极限值</p><p>数据细分和领导者分布式安置</p><p>● 将数据划分为固定大小的逻辑分区。</p><p>● 将每个数据范围配置成独立的Raft组</p><p>● 增加节点，重新平衡数据范围，实现横向扩展。</p><p>● 如果扫描较大范围，由于数据被分割，性能会降低。</p></div></div>

## 第 46 页

<figure><a href="/reposts/0292/original.pdf#page=46"><img src="/reposts/0292/slide-46.webp" alt="第 46 页" width="1440" height="810" loading="lazy" /></a></figure>

<div class="bilingual-unit"><section class="jp-original" lang="ja"><p>スケールの壁を越える工夫：「Multi-Raft」</p><p>単一Raftグループの限界</p><p>● データ量やトラフィックが増加すると、単一のLeaderノードに通信とI/Oが集中する</p><p>データの細分化とLeaderの分散配置</p><p>● データを一定サイズの論理的な区画に分割する。</p><p>○ Region, Split… ● 各Regionが独立したRaftグループを構成し、それぞれのLeaderを全ストレージ</p><p>ノードに均等に配置</p><p>● ストレージノード追加時、Regionのリバランスが行われスケールアウトを実現す</p><p>る。</p><p>● データを分割する分、多くの範囲をスキャンしたりすると性能が低下する</p></section><div class="parallel-en" lang="en"><p>A device that overcomes scale barriers: “Multi-Raft”</p><p>Single Raft Group Limits</p><p>● As data volume and traffic increase, communication and I/O will be concentrated on a single Leader node.</p><p>Segmentation of data and distributed placement of leaders</p><p>● Divide data into logical partitions of fixed size.</p><p>○ Region, Split… ● Each Region constitutes an independent Raft group, and each Leader has access to all storage</p><p>evenly distributed on nodes</p><p>● When adding a storage node, the region is rebalanced to achieve scale-out.</p><p>Ru.</p><p>● Performance will decrease if you scan a large range because the data is divided.</p></div><div lang="zh-CN"><p>克服规模障碍的设备：“Multi-Raft”</p><p>单Raft组限制</p><p>● 随着数据量和流量的增加，通信和I/O 将集中在单个Leader 节点上。</p><p>数据细分和领导者分布式安置</p><p>● 将数据划分为固定大小的逻辑分区。</p><p>○ Region、Split… ● 每个 Region 构成一个独立的 Raft Group，每个 Leader 都可以访问所有存储</p><p>均匀分布在节点上</p><p>● 添加存储节点时，区域会重新平衡，实现横向扩展。</p><p>汝。</p><p>● 如果扫描较大范围，由于数据被分割，性能会降低。</p></div></div>

## 第 47 页

<figure><a href="/reposts/0292/original.pdf#page=47"><img src="/reposts/0292/slide-47.webp" alt="第 47 页" width="1440" height="810" loading="lazy" /></a></figure>

<div class="bilingual-unit"><section class="jp-original" lang="ja"><p>レイテンシを削る工夫：「Leader Lease」と「HLC」</p><p>Leader Leaseによる読み込み最適化</p><p>● RaftではRead要求のたびに自身がリーダーであるか確認する必要がある</p><p>● Leaderノードに一定期間の「リース権」を付与し、期間内はローカルデータへのア</p><p>クセスのみで一貫性を保証した読み込み結果を返す</p></section><div class="parallel-en" lang="en"><p>Ideas to reduce latency: “Leader Lease” and “HLC”</p><p>Load optimization with Leader Lease</p><p>● In Raft, you need to check whether you are the leader every time you make a Read request.</p><p>● Grant “lease rights” to the leader node for a certain period of time, and access local data during the period.</p><p>Returns read results that are guaranteed to be consistent with only access</p></div><div lang="zh-CN"><p>减少延迟的想法：“Leader Lease”和“HLC”</p><p>通过 Leader Lease 进行负载优化</p><p>● 在Raft 中，每次发出Read 请求时都需要检查自己是否是Leader。</p><p>● 授予领导节点一定时间的“租用权”，并在此期间访问本地数据。</p><p>返回保证与仅访问一致的读取结果</p></div></div>

## 第 48 页

<figure><a href="/reposts/0292/original.pdf#page=48"><img src="/reposts/0292/slide-48.webp" alt="第 48 页" width="1440" height="810" loading="lazy" /></a></figure>

<div class="bilingual-unit"><section class="jp-original" lang="ja"><p>レイテンシを削るハック：「Leader Lease」と「HLC」</p><p>Hybrid Logical Clocks (HLC)</p><p>● 命令の順序を管理するうえで単調増加する値が非常に重要</p><p>● TiDBのPDではこの物理タイムスタンプだけを合意し、論理クロックはメモリ操作に</p><p>することで分散合意を回避しレイテンシーを削減している</p></section><div class="parallel-en" lang="en"><p>Hacks to reduce latency: “Leader Lease” and “HLC”</p><p>Hybrid Logical Clocks (HLC)</p><p>● Monotonically increasing values are very important in managing the order of instructions.</p><p>● In TiDB PD, only this physical timestamp is agreed upon, and the logical clock is used for memory operations.</p><p>This avoids distributed consensus and reduces latency.</p></div><div lang="zh-CN"><p>减少延迟的技巧：“Leader Lease”和“HLC”</p><p>混合逻辑时钟 (HLC)</p><p>● 单调递增值对于管理指令顺序非常重要。</p><p>● TiDB PD 中只约定这个物理时间戳，内存操作使用逻辑时钟。</p><p>这避免了分布式共识并减少了延迟。</p></div></div>

<p class="parallel-en" lang="en">The example divides a TSO into 46 high bits of physical time and 18 low bits of logical counter. The physical part counts milliseconds since the Unix epoch; the logical part distinguishes timestamps within one millisecond.</p><p lang="zh-CN">示例把 TSO 拆成高 46 位物理时间与低 18 位逻辑计数。前者以 Unix 纪元以来的毫秒数表示时间，后者区分同一毫秒内的多个时间戳。</p>

## 第 49 页

<figure><a href="/reposts/0292/original.pdf#page=49"><img src="/reposts/0292/slide-49.webp" alt="第 49 页" width="1440" height="810" loading="lazy" /></a></figure>

<div class="bilingual-unit"><section class="jp-original" lang="ja"><p>運用上気をつけたい「落とし穴」</p><p>シーケンシャルな書き込みによるホットスポット</p><p>● 従来のDBではB-Treeインデックスのフラグメンテーションを防ぐために Auto</p><p>IncrementなIDが一般的な手法だった</p><p>● 分散アーキテクチャにおいては、最新のID範囲を持つ特定の範囲を持つノードに</p><p>書き込みが集中し、システム全体のスループットが低下する。</p><p>対策：スキーマ設計の最適化や専用機能の利用</p><p>● UUIDの採用</p><p>● TiDBであればSHARD_ROW_ID_BITSの設定</p></section><div class="parallel-en" lang="en"><p>Pitfalls to be aware of when operating</p><p>Hotspots with sequential writes</p><p>● In traditional DBs, Auto is used to prevent B-Tree index fragmentation.</p><p>Increment ID was a common method</p><p>● In a distributed architecture, nodes with a specific range that have the latest ID range</p><p>Writes become concentrated, reducing overall system throughput.</p><p>Countermeasure: Optimize schema design and use dedicated functions</p><p>● Adoption of UUID</p><p>● For TiDB, set SHARD_ROW_ID_BITS</p></div><div lang="zh-CN"><p>操作时应注意的陷阱</p><p>具有顺序写入的热点</p><p>● 在传统数据库中，Auto 用于防止B-Tree 索引碎片。</p><p>增加ID是常用的方法</p><p>● 在分布式架构中，特定范围内的节点具有最新的ID范围</p><p>写入变得集中，降低了整体系统吞吐量。</p><p>对策：优化架构设计，使用专用函数</p><p>● 采用UUID</p><p>● 对于 TiDB，设置 SHARD_ROW_ID_BITS</p></div></div>

## 第 50 页

<figure><a href="/reposts/0292/original.pdf#page=50"><img src="/reposts/0292/slide-50.webp" alt="第 50 页" width="1440" height="810" loading="lazy" /></a></figure>

<div class="bilingual-unit"><section class="jp-original" lang="ja"><p>運用上気をつけたい「落とし穴」</p><p>レイテンシの増加</p><p>● ストレージ分離によるネットワークIOのレイテンシ増加</p><p>● 分散合意によるレイテンシの増加</p><p>● 状況によるが、数十ms ~ 数百ms の増加があり得る</p><p>対策：</p><p>● 現状のシステムのレイテンシを計測する</p><p>● NewSQLで同規模のクラスタを作成しトラフィックを流したときのレイテンシーを計</p><p>測</p><p>● 実際のアプリケーションでsleepなどを追加し遅延させて問題がないか確認</p></section><div class="parallel-en" lang="en"><p>Pitfalls to be aware of when operating</p><p>Increased latency</p><p>● Increased network IO latency due to storage separation</p><p>● Increased latency due to distributed agreement</p><p>● Depending on the situation, there may be an increase of several tens of ms to several hundred ms.</p><p>Measures:</p><p>● Measure the latency of the current system</p><p>● Calculate the latency when creating a cluster of the same size with NewSQL and flowing traffic.</p><p>measurement</p><p>● Check if there are any problems by adding sleep etc. in the actual application and delaying it.</p></div><div lang="zh-CN"><p>操作时应注意的陷阱</p><p>延迟增加</p><p>● 存储分离导致网络IO延迟增加</p><p>● 分布式协议导致延迟增加</p><p>● 根据情况，可能会增加几十毫秒到几百毫秒。</p><p>措施：</p><p>● 测量当前系统的延迟</p><p>● 计算使用NewSQL 创建相同规模的集群且流量流动时的延迟。</p><p>测量</p><p>● 实际应用中添加sleep等并延迟，检查是否有问题。</p></div></div>

## 第 51 页

<figure><a href="/reposts/0292/original.pdf#page=51"><img src="/reposts/0292/slide-51.webp" alt="第 51 页" width="1440" height="810" loading="lazy" /></a></figure>

<div class="bilingual-unit"><section class="jp-original" lang="ja"><p>まとめ</p><p>NewSQLのストレージ分離と分散合意を用いたスケーラブルなアーキテクチャ</p><p>● コンピュートとストレージの分離</p><p>○ 負荷やライフサイクルの違いに合わせて、独立した柔軟なスケーリング（リソース割当）を実現 ● ログ適用型ストレージへの進化</p><p>○ ネットワークI/Oを最小化し、リカバリの高速化とアーキテクチャのシンプル化・スケーラビリティ向上を達成 ● Raftによる分散合意／Raftの最適化</p><p>○ 強整合性とデータのレプリーケーション、障害復旧、分断耐性 ○ 一方でレイテンシは増加する ● NewSQLならではの運用上の注意点</p><p>○ 従来のシーケンシャルなIDがホットスポットを生む ○ ストレージ分離や、分散合意のためのレイテンシが増加</p></section><div class="parallel-en" lang="en"><p>Summary</p><p>Scalable architecture using NewSQL storage separation and distributed consensus</p><p>● Separation of compute and storage</p><p>○ Achieve independent and flexible scaling (resource allocation) according to differences in load and life cycle ● Evolution to log-based storage</p><p>○ Minimize network I/O to achieve faster recovery, simpler architecture, and improved scalability ● Distributed consensus using Raft/Optimization of Raft</p><p>○ Strong consistency, data replication, failure recovery, partition tolerance ○ On the other hand, latency increases ● Operational considerations unique to NewSQL</p><p>○ Traditional sequential ID creates hot spots ○ Increased latency due to storage separation and distributed consensus</p></div><div lang="zh-CN"><p>总结</p><p>使用NewSQL存储分离和分布式共识的可扩展架构</p><p>● 计算与存储分离</p><p>○ 根据负载和生命周期的差异，实现自主灵活的伸缩（资源分配） ● 向基于日志的存储演进</p><p>○ 最小化网络 I/O，实现更快的恢复、更简单的架构和更高的可扩展性 ● 使用 Raft 的分布式共识/Raft 的优化</p><p>○ 强一致性、数据复制、故障恢复、分区容忍 ○ 另一方面，延迟增加 ● NewSQL 特有的操作考虑</p><p>○ 传统顺序 ID 会产生热点 ○ 存储分离和分布式共识导致延迟增加</p></div></div>

## 第 52 页

<figure><a href="/reposts/0292/original.pdf#page=52"><img src="/reposts/0292/slide-52.webp" alt="第 52 页" width="1440" height="810" loading="lazy" /></a></figure>

<div class="bilingual-unit"><section class="jp-original" lang="ja"><p>出典</p><p>● Amazon Aurora DB クラスター</p><p>○ https://docs.aws.amazon.com/ja_jp/AmazonRDS/latest/AuroraUserGuide/Aurora.Overview.html ● TiDB Architecture</p><p>○ https://docs.pingcap.com/ja/tidb/stable/tidb-architecture/ ● Spanner: Always-on, virtually unlimited scale database</p><p>○ https://cloud.google.com/spanner ● NewSQL徹底入門</p><p>○ https://www.kodansha.co.jp/book/products/0000422073 ○ ログ適用型ストレージ ● Amazon Aurora: Design considerations for high throughput cloud-native relational databases</p><p>○ https://www.amazon.science/publications/amazon-aurora-design-considerations-for-high-throughput-cloud-nativ e-relational-databases ● 分散システムについて語らせてくれ</p><p>○ https://www.docswell.com/s/kumagi/ZXYYLN-let-me-talk-about-distributed-system ● The Secret Lives of Data - Raft Understandable Distributed Consensus</p><p>○ https://thesecretlivesofdata.com/raft/ ● TiDB のタイムスタンプ Oracle (TSO)</p><p>○ https://docs.pingcap.com/ja/tidb/stable/tso/ ● SHARD_ROW_ID_BITS | TiDB Docs</p><p>○ https://docs.pingcap.com/ja/tidb/stable/shard-row-id-bits/</p></section><div class="parallel-en" lang="en"><p>Source</p><p>● Amazon Aurora DB cluster</p><p>○ https://docs.aws.amazon.com/ja_jp/AmazonRDS/latest/AuroraUserGuide/Aurora.Overview.html ● TiDB Architecture</p><p>○ https://docs.pingcap.com/ja/tidb/stable/tidb-architecture/ ● Spanner: Always-on, virtually unlimited scale database</p><p>○ https://cloud.google.com/spanner ● Thorough introduction to NewSQL</p><p>○ https://www.kodansha.co.jp/book/products/0000422073 ○ Log-adaptive storage ● Amazon Aurora: Design considerations for high throughput cloud-native relational databases</p><p>○ https://www.amazon.science/publications/amazon-aurora-design-considerations-for-high-throughput-cloud-nativ e-relational-databases ● Let me talk about distributed systems</p><p>○ https://www.docswell.com/s/kumagi/ZXYYLN-let-me-talk-about-distributed-system ● The Secret Lives of Data - Raft Understandable Distributed Consensus</p><p>○ https://thesecretlivesofdata.com/raft/ ● TiDB timestamp Oracle (TSO)</p><p>○ https://docs.pingcap.com/ja/tidb/stable/tso/ ● SHARD_ROW_ID_BITS | TiDB Docs</p><p>○ https://docs.pingcap.com/ja/tidb/stable/shard-row-id-bits/</p></div><div lang="zh-CN"><p>资料来源</p><p>● Amazon Aurora 数据库集群</p><p>○ https://docs.aws.amazon.com/ja_jp/AmazonRDS/latest/AuroraUserGuide/Aurora.Overview.html ● TiDB Architecture</p><p>○ https://docs.pingcap.com/ja/tidb/stable/tidb-architecture/ ● Spanner: Always-on, virtually unlimited scale database</p><p>○ https://cloud.google.com/spanner ● NewSQL 全面介绍</p><p>○ https://www.kodansha.co.jp/book/products/0000422073 ○ 日志自适应存储 ● Amazon Aurora：高吞吐量云原生关系数据库的设计注意事项</p><p>○ https://www.amazon.science/publications/amazon-aurora-design-considerations-for-high-throughput-cloud-nativ e-relational-databases ● 让我谈谈分布式系统</p><p>○ https://www.docswell.com/s/kumagi/ZXYYLN-let-me-talk-about-distributed-system ● The Secret Lives of Data - Raft Understandable Distributed Consensus</p><p>○ https://thesecretlivesofdata.com/raft/ ● TiDB 时间戳 Oracle (TSO)</p><p>○ https://docs.pingcap.com/ja/tidb/stable/tso/ ● SHARD_ROW_ID_BITS | TiDB Docs</p><p>○ https://docs.pingcap.com/ja/tidb/stable/shard-row-id-bits/</p></div></div>

<ul><li><a href="https://docs.pingcap.com/ja/tidb/stable/tidb-architecture/">https://docs.pingcap.com/ja/tidb/stable/tidb-architecture/</a></li><li><a href="https://www.amazon.science/publications/amazon-aurora-design-considerations-for-high-throughput-cloud-native-relational-databases">https://www.amazon.science/publications/amazon-aurora-design-considerations-for-high-throughput-cloud-native-relational-databases</a></li></ul>

## 第 53 页

<figure><a href="/reposts/0292/original.pdf#page=53"><img src="/reposts/0292/slide-53.webp" alt="第 53 页" width="1440" height="810" loading="lazy" /></a></figure>

<div class="bilingual-unit"><section class="jp-original" lang="ja"><p>ご清聴いただきありがとうございました</p></section><div class="parallel-en" lang="en"><p>Thank you for your attention.</p></div><div lang="zh-CN"><p>感谢聆听。</p></div></div>
