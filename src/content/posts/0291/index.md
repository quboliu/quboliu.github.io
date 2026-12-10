---
author: "bootjp（上田義明）"
pubDatetime: 2026-12-10T06:13:37+00:00
timezone: "UTC"
title: "实现松耦合与 Schema 驱动开发的事件总线设计"
contentType: "repost"
area: "distributed-systems"
lang: "zh-CN"
draft: false
featured: false
tags: ["转载", "bootjp", "分布式系统", "Speaker Deck"]
description: "从契约兼容性到签名校验，逐页看 hacomono 的事件总线与分阶段接入。"
bilingual: true
---

<aside class="source-note">

- bootjp（上田義明） · [疎結合でスキーマ駆動開発を実現するイベントバスの設計](https://speakerdeck.com/hacomono/building-an-event-bus-for-schema-driven-development-in-a-loosely-coupled-architecture) · 2025-09-18 · [PDF](/reposts/0291/original.pdf)

</aside>

<link rel="stylesheet" href="/reposts/bootjp-editions.css" />

<fieldset class="bootjp-editions"><legend>对照语言</legend><label><input type="radio" name="bootjp-reading" checked /> 日本語＋中文</label> <label><input id="bootjp-en" type="radio" name="bootjp-reading" /> English＋中文</label></fieldset>

## 第 1 页

<figure><a href="/reposts/0291/original.pdf#page=1"><img src="/reposts/0291/slide-01.webp" alt="第 1 页" width="1440" height="810" loading="lazy" /></a></figure>

<div class="bilingual-unit"><section class="jp-original" lang="ja"><p>疎結合でスキーマ駆動開発を実現するイベントバスの設計</p><p>Platform Engineering Kaigi 2025</p><p>Track A 15:15~15:45</p><p>Last Update 2022.03.16</p></section><div class="parallel-en" lang="en"><p>Event bus design that realizes schema-driven development with loose coupling</p><p>Platform Engineering Kaigi 2025</p><p>Track A 15:15~15:45</p><p>Last Update 2022.03.16</p></div><div lang="zh-CN"><p>事件总线设计，实现松耦合Schema 驱动开发</p><p>Platform Engineering Kaigi 2025</p><p>Track A 15:15~15:45</p><p>Last Update 2022.03.16</p></div></div>

## 第 2 页

<figure><a href="/reposts/0291/original.pdf#page=2"><img src="/reposts/0291/slide-02.webp" alt="第 2 页" width="1440" height="810" loading="lazy" /></a></figure>

<div class="bilingual-unit"><section class="jp-original" lang="ja"><p>今日の発表の流れ</p><p>● 本発表について</p><p>● 自己紹介</p><p>● 株式会社hacomonoについて</p><p>● なぜイベントバスが必要なのか</p><p>● 開発者が安心して利用できるイベントバスとは</p><p>● 「スキーマ駆動イベントバス」</p><p>● イベントバスの段階的導入プロセスについて</p><p>● まとめ</p></section><div class="parallel-en" lang="en"><p>Talk outline</p><p>● About this announcement</p><p>● Self-introduction</p><p>● About hacomono Co., Ltd.</p><p>● Why do we need an event bus?</p><p>● What is the event bus that developers can use with confidence?</p><p>● “Schema-driven event bus”</p><p>● About the event bus phase-in process</p><p>● Summary</p></div><div lang="zh-CN"><p>本次演讲提纲</p><p>● 关于本公告</p><p>● 自我介绍</p><p>● 关于hacomono株式会社</p><p>● 为什么我们需要事件总线？</p><p>● 开发者可以放心使用的事件总线是什么？</p><p>● “Schema 驱动的事件总线”</p><p>● 关于事件总线逐步引入过程</p><p>● 总结</p></div></div>

## 第 3 页

<figure><a href="/reposts/0291/original.pdf#page=3"><img src="/reposts/0291/slide-03.webp" alt="第 3 页" width="1440" height="810" loading="lazy" /></a></figure>

<div class="bilingual-unit"><section class="jp-original" lang="ja"><p>今日の発表の流れ</p><p>● 本発表について</p><p>● 自己紹介</p><p>● 株式会社hacomonoについて</p><p>● なぜイベントバスが必要なのか</p><p>● 開発者が安心して利用できるイベントバスとは</p><p>● 「スキーマ駆動イベントバス」</p><p>● イベントバスの段階的導入プロセスについて</p><p>● まとめ</p></section><div class="parallel-en" lang="en"><p>Talk outline</p><p>● About this announcement</p><p>● Self-introduction</p><p>● About hacomono Co., Ltd.</p><p>● Why do we need an event bus?</p><p>● What is the event bus that developers can use with confidence?</p><p>● “Schema-driven event bus”</p><p>● About the event bus phase-in process</p><p>● Summary</p></div><div lang="zh-CN"><p>本次演讲提纲</p><p>● 关于本公告</p><p>● 自我介绍</p><p>● 关于hacomono株式会社</p><p>● 为什么我们需要事件总线？</p><p>● 开发者可以放心使用的事件总线是什么？</p><p>● “Schema 驱动的事件总线”</p><p>● 关于事件总线逐步引入过程</p><p>● 总结</p></div></div>

## 第 4 页

<figure><a href="/reposts/0291/original.pdf#page=4"><img src="/reposts/0291/slide-04.webp" alt="第 4 页" width="1440" height="810" loading="lazy" /></a></figure>

<div class="bilingual-unit"><section class="jp-original" lang="ja"><p>本発表について</p></section><div class="parallel-en" lang="en"><p>About this talk</p></div><div lang="zh-CN"><p>关于本次演讲</p></div></div>

<p class="parallel-en" lang="en">The session abstract describes separating services with different availability needs. The bus accepts registered schemas, uses Protocol Buffers and fire-and-forget delivery, checks compatibility in CI, and uses signing and validation to stop invalid or looping events.</p><p lang="zh-CN">会议简介：hacomono 将可用性要求不同的服务拆分。事件总线只接受已注册 schema 的事件，使用 Protocol Buffers 描述契约，以 Fire-and-Forget 解耦收发双方；CI 检查兼容性，签名和校验拦截无效事件及循环。</p>

## 第 5 页

<figure><a href="/reposts/0291/original.pdf#page=5"><img src="/reposts/0291/slide-05.webp" alt="第 5 页" width="1440" height="810" loading="lazy" /></a></figure>

<div class="bilingual-unit"><section class="jp-original" lang="ja"><p>本発表について</p></section><div class="parallel-en" lang="en"><p>About this talk</p></div><div lang="zh-CN"><p>关于本次演讲</p></div></div>

<p class="parallel-en" lang="en">The highlighted requirements are loose coupling, registered event schemas, Protocol Buffers as the schema authority, compatibility checks in CI, and rejection of invalid events through signing and validation.</p><p lang="zh-CN">本页标出简介中的设计要求：服务间松耦合、只交换已注册 schema 的事件、以 Protocol Buffers 为契约来源、在 CI 中检查兼容性，并通过签名和校验阻止无效事件。</p>

## 第 6 页

<figure><a href="/reposts/0291/original.pdf#page=6"><img src="/reposts/0291/slide-06.webp" alt="第 6 页" width="1440" height="810" loading="lazy" /></a></figure>

<div class="bilingual-unit"><section class="jp-original" lang="ja"><p>本発表について</p><p>今日の発表する内容について</p><p>● イベントバスがなぜ必要なのか</p><p>○ APIの密結合における問題点</p><p>● 開発者が安心して利用できるイベントバスとはどういうものか</p><p>○ スキーマ駆動でスキーマを信頼できる開発フロー</p><p>■ スキーマの破壊的変更の検知</p><p>■ バリデーションロジックの共通化</p><p>○ 不正なイベントや実装ミスを防ぐ仕組み</p><p>○ カスケード障害の抑制</p><p>● 「スキーマ駆動イベントバス」の段階的導入プロセスについて</p></section><div class="parallel-en" lang="en"><p>About this talk</p><p>About what we will be announcing today</p><p>● Why is an event bus necessary?</p><p>○ Problems with tight coupling of APIs</p><p>● What is an event bus that developers can use with confidence?</p><p>○ Schema-driven and schema-reliable development flow</p><p>■ Detection of destructive schema changes</p><p>■ Standardization of validation logic</p><p>○ Mechanism to prevent unauthorized events and implementation errors</p><p>○ Suppression of cascading failures</p><p>● About the phased implementation process of “schema-driven event bus”</p></div><div lang="zh-CN"><p>关于本次演讲</p><p>关于我们今天将要宣布的内容</p><p>● 为什么需要事件总线？</p><p>○ API 紧耦合问题</p><p>● 什么是开发者可以放心使用的事件总线？</p><p>○ Schema 驱动和模式可靠的开发流程</p><p>■ 检测破坏性架构更改</p><p>■ 验证逻辑标准化</p><p>○ 防止未经授权的事件和实施错误的机制</p><p>○ 级联故障的抑制</p><p>● 关于“Schema 驱动事件总线”的分阶段实施过程</p></div></div>

## 第 7 页

<figure><a href="/reposts/0291/original.pdf#page=7"><img src="/reposts/0291/slide-07.webp" alt="第 7 页" width="1440" height="810" loading="lazy" /></a></figure>

<div class="bilingual-unit"><section class="jp-original" lang="ja"><p>今日の発表の流れ</p><p>● 本発表について</p><p>● 自己紹介</p><p>● 株式会社hacomonoについて</p><p>● なぜイベントバスが必要なのか</p><p>● 開発者が安心して利用できるイベントバスとは</p><p>● 「スキーマ駆動イベントバス」</p><p>● イベントバスの段階的導入プロセスについて</p><p>● まとめ</p></section><div class="parallel-en" lang="en"><p>Talk outline</p><p>● About this announcement</p><p>● Self-introduction</p><p>● About hacomono Co., Ltd.</p><p>● Why do we need an event bus?</p><p>● What is the event bus that developers can use with confidence?</p><p>● “Schema-driven event bus”</p><p>● About the event bus phase-in process</p><p>● Summary</p></div><div lang="zh-CN"><p>本次演讲提纲</p><p>● 关于本公告</p><p>● 自我介绍</p><p>● 关于hacomono株式会社</p><p>● 为什么我们需要事件总线？</p><p>● 开发者可以放心使用的事件总线是什么？</p><p>● “Schema 驱动的事件总线”</p><p>● 关于事件总线逐步引入过程</p><p>● 总结</p></div></div>

## 第 8 页

<figure><a href="/reposts/0291/original.pdf#page=8"><img src="/reposts/0291/slide-08.webp" alt="第 8 页" width="1440" height="810" loading="lazy" /></a></figure>

<div class="bilingual-unit"><section class="jp-original" lang="ja"><p>自己紹介</p><p>経歴（前略）</p><p>○ 2018年~2021年: Supership株式会社スマホ向け大量配信システムの開発/運用検索・検索連動広告 開発/運用</p><p>○ 2021年~2023年: 株式会社プレイド大量配信システムのリプレース分散システムの相談窓口</p><p>@bootjp Yoshiaki UEDA</p><p>○ 2023年~2024年: btj.systems合同会社Raftを用いた分散ストレージの研究/開発</p><p>株式会社hacomnoプリンシパル分散システムエンジニア</p><p>○ 2024年~現在: 株式会社hacomonoプリンシパル分散システムエンジニア基盤本部にて共通基盤を設計/開発</p></section><div class="parallel-en" lang="en"><p>Self-introduction</p><p>Career (abbreviated)</p><p>○ 2018-2021: Supership Co., Ltd. Development/operation of mass distribution system for smartphones Search/search-linked advertising development/operation</p><p>○ 2021-2023: Consultation desk for replacement distributed systems of Plaid Mass Distribution System Co., Ltd.</p><p>@bootjp Yoshiaki UEDA</p><p>○ 2023-2024: Research/development of distributed storage using btj.systems LLC Raft</p><p>Hacomno Co., Ltd. Principal Distributed System Engineer</p><p>○ 2024~Present: Design/development of common platform at Hacomono Principal Distributed System Engineer Platform Headquarters</p></div><div lang="zh-CN"><p>自我介绍</p><p>职业生涯（略）</p><p>○ 2018-2021：Supership Co., Ltd. 智能手机大众分发系统的开发/运营 搜索/搜索联动广告的开发/运营</p><p>○ 2021-2023年：Plaid Mass Distribution System Co., Ltd.更换分布式系统咨询台</p><p>@bootjp Yoshiaki UEDA</p><p>○ 2023-2024：使用 btj.systems LLC Raft 研究/开发分布式存储</p><p>Hacomno Co., Ltd. 首席分布式系统工程师</p><p>○ 2024年~至今：Hacomono首席分布式系统工程师平台总部通用平台的设计/开发</p></div></div>

## 第 9 页

<figure><a href="/reposts/0291/original.pdf#page=9"><img src="/reposts/0291/slide-09.webp" alt="第 9 页" width="1440" height="810" loading="lazy" /></a></figure>

<div class="bilingual-unit"><section class="jp-original" lang="ja"><p>今日の発表の流れ</p><p>● 本発表について</p><p>● 自己紹介</p><p>● 株式会社hacomonoについて</p><p>● なぜイベントバスが必要なのか</p><p>● 開発者が安心して利用できるイベントバスとは</p><p>● 「スキーマ駆動イベントバス」</p><p>● イベントバスの段階的導入プロセスについて</p><p>● まとめ</p></section><div class="parallel-en" lang="en"><p>Talk outline</p><p>● About this announcement</p><p>● Self-introduction</p><p>● About hacomono Co., Ltd.</p><p>● Why do we need an event bus?</p><p>● What is the event bus that developers can use with confidence?</p><p>● “Schema-driven event bus”</p><p>● About the event bus phase-in process</p><p>● Summary</p></div><div lang="zh-CN"><p>本次演讲提纲</p><p>● 关于本公告</p><p>● 自我介绍</p><p>● 关于hacomono株式会社</p><p>● 为什么我们需要事件总线？</p><p>● 开发者可以放心使用的事件总线是什么？</p><p>● “Schema 驱动的事件总线”</p><p>● 关于事件总线逐步引入过程</p><p>● 总结</p></div></div>

## 第 10 页

<figure><a href="/reposts/0291/original.pdf#page=10"><img src="/reposts/0291/slide-10.webp" alt="第 10 页" width="1440" height="810" loading="lazy" /></a></figure>

<div class="bilingual-unit"><section class="jp-original" lang="ja"><p>ウェルネス産業を、新次元へ。</p><p>ウェルネス施設の手続きをすべてデジタル化</p><p>会員管理・予約・振替・キャンセル・決済・請求管理・売上管理・債権管理入退館・EC・POS・本人認証カメラ・QRリーダー・</p><p>公共運動施設</p><p>スポーツチーム</p><p>運動スクール</p><p>フィットネスクラブ</p><p>・総合フィットネスクラブ</p><p>・屋外運動場</p><p>・スイミングスクール</p><p>・Jリーグ（サッカー）</p><p>・ヨガ・ピラティス</p><p>・屋内運動場</p><p>・ダンス・バレエスクール</p><p>・Bリーグ（バスケットボール）</p><p>・パーソナルジム</p><p>・体育館</p><p>・野球チーム・サッカーチーム</p><p>・ゴルフスクール</p><p>・水泳プール</p><p>・テニススクール</p><p>・24時間ジム</p><p>etc</p><p>・学校</p><p>・カルチャースクール</p><p>・レジャー施設</p><p>・空手・体操スクール</p><p>・サッカースクール</p></section><div class="parallel-en" lang="en"><p>Taking the wellness industry to a new dimension.</p><p>Digitize all procedures at wellness facilities</p><p>Membership management, reservations, transfers, cancellations, payments, billing management, sales management, credit management, entry/exit, EC, POS, personal authentication camera, QR leader,</p><p>public exercise facilities</p><p>sports team</p><p>exercise school</p><p>fitness club</p><p>・Comprehensive fitness club</p><p>・Outdoor playground</p><p>・Swimming school</p><p>・J League (soccer)</p><p>・Yoga/Pilates</p><p>・Indoor playground</p><p>・Dance/ballet school</p><p>・B League (Basketball)</p><p>・Personal gym</p><p>・Gymnasium</p><p>・Baseball team ・Soccer team</p><p>・Golf school</p><p>・Swimming pool</p><p>・Tennis school</p><p>・24 hour gym</p><p>etc</p><p>・School</p><p>・Culture school</p><p>・Leisure facilities</p><p>・Karate/gymnastics school</p><p>・Soccer school</p></div><div lang="zh-CN"><p>将健康产业推向新高度。</p><p>将健康设施的所有程序数字化</p><p>会员管理、预订、转让、取消、支付、计费管理、销售管理、信用管理、进出、EC、POS、个人认证摄像头、二维码领导者、</p><p>公共健身设施</p><p>运动队</p><p>运动学校</p><p>健身俱乐部</p><p>・综合健身俱乐部</p><p>・室外游乐场</p><p>・游泳学校</p><p>・J联赛（足球）</p><p>・瑜伽/普拉提</p><p>・室内游乐场</p><p>・舞蹈/芭蕾舞学校</p><p>・B联赛（篮球）</p><p>・私人健身房</p><p>・体育馆</p><p>・棒球队 ・足球队</p><p>・高尔夫学校</p><p>・游泳池</p><p>・网球学校</p><p>・24小时健身房</p><p>etc</p><p>・学校</p><p>・文化学校</p><p>・休闲设施</p><p>・空手道/体操学校</p><p>・足球学校</p></div></div>

## 第 11 页

<figure><a href="/reposts/0291/original.pdf#page=11"><img src="/reposts/0291/slide-11.webp" alt="第 11 页" width="1440" height="810" loading="lazy" /></a></figure>

<div class="bilingual-unit"><section class="jp-original" lang="ja"><p>10,000店舗・施設での導入実績</p><p>ヨガ・ピラティスパーソナルジム24時間ジム総合スポーツクラブ</p><p>サウナ・エステ</p><p>運動スクールプロスポーツ（サッカー・バスケ） 公共運動・学校施設ゴルフ</p><p>コワーキング</p></section><div class="parallel-en" lang="en"><p>Implemented in 10,000 stores and facilities</p><p>Yoga/Pilates Personal Gym 24 Hour Gym Comprehensive Sports Club</p><p>sauna/esthetics</p><p>Athletic school professional sports (soccer/basketball) Public sports/school facility golf</p><p>coworking</p></div><div lang="zh-CN"><p>在 10,000 家商店和设施中实施</p><p>瑜伽/普拉提 私人健身房 24小时健身房 综合运动俱乐部</p><p>桑拿/美容</p><p>体育学校职业运动（足球/篮球） 公共体育/学校设施高尔夫</p><p>联合办公</p></div></div>

## 第 12 页

<figure><a href="/reposts/0291/original.pdf#page=12"><img src="/reposts/0291/slide-12.webp" alt="第 12 页" width="1440" height="810" loading="lazy" /></a></figure>

<div class="bilingual-unit"><section class="jp-original" lang="ja"><p>株式会社hacomonoについて</p><p>● hacomonoでは可用性が異なるコンポーネントが複数ある</p><p>○ 特別に高い可用性が要求されるコンポーネント</p><p>■ IoTデバイスと通信する入退館システム</p><p>■ 予約システム</p><p>■ 決済</p><p>○ 開発速度と可用性を両立のためサービスの分割を推進</p><p>■ 各サービス間でデータ連携をする</p><p>● マルチプロダクト展開</p><p>○ 複数のプロダクトを展開し相互にデータを連携する</p></section><div class="parallel-en" lang="en"><p>About hacomono Co., Ltd.</p><p>● hacomono has multiple components with different availability.</p><p>○ Components with special high availability requirements</p><p>■ Entrance/exit system that communicates with IoT devices</p><p>■ Reservation system</p><p>■ Payment</p><p>○ Promote division of services to achieve both development speed and availability</p><p>■ Data linkage between each service</p><p>● Multi-product development</p><p>○ Deploy multiple products and link data with each other</p></div><div lang="zh-CN"><p>关于 hacomomono 有限公司</p><p>● hacomomono 具有多个可用性不同的组件。</p><p>○ 有特殊高可用性要求的组件</p><p>■ 与物联网设备通信的出入口系统</p><p>■ 预约系统</p><p>■ 付款方式</p><p>○ 促进服务分工，实现开发速度和可用性并重</p><p>■ 各服务之间的数据联动</p><p>● 多产品开发</p><p>○ 部署多个产品并相互链接数据</p></div></div>

## 第 13 页

<figure><a href="/reposts/0291/original.pdf#page=13"><img src="/reposts/0291/slide-13.webp" alt="第 13 页" width="1440" height="810" loading="lazy" /></a></figure>

<div class="bilingual-unit"><section class="jp-original" lang="ja"><p>株式会社hacomonoについて</p><p>● hacomonoでは可用性が異なるコンポーネントが複数ある</p><p>○ 特別に高い可用性が要求されるコンポーネント</p><p>■ IoTデバイスと通信する入退館システム</p><p>■ 予約システム</p><p>■ 決済</p><p>○ 開発速度と可用性を両立のためサービスの分割を推進</p><p>■ 各サービス間でデータ連携をする</p><p>● マルチプロダクト展開</p><p>○ 複数のプロダクトを展開し相互にデータを連携する</p></section><div class="parallel-en" lang="en"><p>About hacomono Co., Ltd.</p><p>● hacomono has multiple components with different availability.</p><p>○ Components with special high availability requirements</p><p>■ Entrance/exit system that communicates with IoT devices</p><p>■ Reservation system</p><p>■ Payment</p><p>○ Promote division of services to achieve both development speed and availability</p><p>■ Data linkage between each service</p><p>● Multi-product development</p><p>○ Deploy multiple products and link data with each other</p></div><div lang="zh-CN"><p>关于 hacomomono 有限公司</p><p>● hacomomono 具有多个可用性不同的组件。</p><p>○ 有特殊高可用性要求的组件</p><p>■ 与物联网设备通信的出入口系统</p><p>■ 预约系统</p><p>■ 付款方式</p><p>○ 促进服务分工，实现开发速度和可用性并重</p><p>■ 各服务之间的数据联动</p><p>● 多产品开发</p><p>○ 部署多个产品并相互链接数据</p></div></div>

## 第 14 页

<figure><a href="/reposts/0291/original.pdf#page=14"><img src="/reposts/0291/slide-14.webp" alt="第 14 页" width="1440" height="810" loading="lazy" /></a></figure>

<div class="bilingual-unit"><section class="jp-original" lang="ja"><p>今日の発表の流れ</p><p>● 本発表について</p><p>● 自己紹介</p><p>● 株式会社hacomonoについて</p><p>● なぜイベントバスが必要なのか</p><p>● 開発者が安心して利用できるイベントバスとは</p><p>● 「スキーマ駆動イベントバス」</p><p>● イベントバスの段階的導入プロセスについて</p><p>● まとめ</p></section><div class="parallel-en" lang="en"><p>Talk outline</p><p>● About this announcement</p><p>● Self-introduction</p><p>● About hacomono Co., Ltd.</p><p>● Why do we need an event bus?</p><p>● What is the event bus that developers can use with confidence?</p><p>● “Schema-driven event bus”</p><p>● About the event bus phase-in process</p><p>● Summary</p></div><div lang="zh-CN"><p>本次演讲提纲</p><p>● 关于本公告</p><p>● 自我介绍</p><p>● 关于hacomono株式会社</p><p>● 为什么我们需要事件总线？</p><p>● 开发者可以放心使用的事件总线是什么？</p><p>● “Schema 驱动的事件总线”</p><p>● 关于事件总线逐步引入过程</p><p>● 总结</p></div></div>

## 第 15 页

<figure><a href="/reposts/0291/original.pdf#page=15"><img src="/reposts/0291/slide-15.webp" alt="第 15 页" width="1440" height="810" loading="lazy" /></a></figure>

<div class="bilingual-unit"><section class="jp-original" lang="ja"><p>なぜイベントバスが必要なのか</p><p>密結合アーキテクチャとその問題点</p><p>● サービス同士がAPIを直接呼び合う世界の限界</p><p>○ サービスの数が増えるほど、経路の数は爆発的に増加</p><p>○ 開発者が他のサービス仕様を把握するコストの増大</p><p>■ → 開発速度の低下</p><p>● API改修時の影響範囲が不明確に</p><p>○ どのサービスがこのAPIを利用しているか明確ではない</p><p>○ 「この変更はどこまで影響する？」</p><p>■ → 改修・デプロイへの恐怖</p><p>● メンテナンスでの計画停止が不可能に...</p></section><div class="parallel-en" lang="en"><p>Why do we need an event bus?</p><p>Tightly coupled architecture and its problems</p><p>● Limits of the world where services directly call each other&#x27;s APIs</p><p>○ As the number of services increases, the number of routes increases explosively.</p><p>○ Increased cost for developers to understand other service specifications</p><p>■ → Decrease in development speed</p><p>● The scope of impact when API is modified is unclear.</p><p>○ It is not clear which services are using this API</p><p>○ “How much will this change affect me?”</p><p>■ → Fear of modification/deployment</p><p>● Planned downtime for maintenance is no longer possible...</p></div><div lang="zh-CN"><p>为什么我们需要事件总线？</p><p>紧耦合架构及其问题</p><p>● 服务直接调用彼此API 的世界限制</p><p>○ 随着服务数量的增加，航线数量呈爆炸式增长。</p><p>○ 增加了开发者了解其他服务规范的成本</p><p>■ → 开发速度降低</p><p>● API 修改时的影响范围尚不明确。</p><p>○ 尚不清楚哪些服务正在使用该 API</p><p>○ “这个变化会对我产生多大影响？”</p><p>■ → 害怕修改/部署</p><p>● 不再可能进行计划内的停机维护...</p></div></div>

## 第 16 页

<figure><a href="/reposts/0291/original.pdf#page=16"><img src="/reposts/0291/slide-16.webp" alt="第 16 页" width="1440" height="810" loading="lazy" /></a></figure>

<div class="bilingual-unit"><section class="jp-original" lang="ja"><p>なぜイベントバスが必要なのか</p><p>● hacomonoでは可用性が異なるコンポーネントが複数ある</p><p>○ 特別に高い可用性が要求されるコンポーネント</p><p>■ IoTデバイスと通信する入退館システム</p><p>■ 予約システム</p><p>■ 決済</p><p>○ 開発速度と可用性を両立のためマイクロサービス化を推進</p><p>● マルチプロダクト展開</p><p>○ 複数の製品ラインを展開し、各製品の情報を連携する</p><p>※エンドポイントは例で実際の構成とは異なります。</p></section><div class="parallel-en" lang="en"><p>Why do we need an event bus?</p><p>● hacomono has multiple components with different availability.</p><p>○ Components with special high availability requirements</p><p>■ Entrance/exit system that communicates with IoT devices</p><p>■ Reservation system</p><p>■ Payment</p><p>○ Promote microservices to achieve both development speed and availability</p><p>● Multi-product development</p><p>○ Develop multiple product lines and link information for each product</p><p>*The endpoint is an example and may differ from the actual configuration.</p></div><div lang="zh-CN"><p>为什么我们需要事件总线？</p><p>● hacomomono 具有多个可用性不同的组件。</p><p>○ 有特殊高可用性要求的组件</p><p>■ 与物联网设备通信的出入口系统</p><p>■ 预约系统</p><p>■ 付款方式</p><p>○ 推广微服务，实现开发速度和可用性并重</p><p>● 多产品开发</p><p>○ 开发多个产品线并为每个产品链接信息</p><p>*端点仅为示例，可能与实际配置有所不同。</p></div></div>

<p class="parallel-en" lang="en">Arrows show direct API dependencies and the endpoints they connect. The diagram is simplified from the actual architecture.</p><p lang="zh-CN">图中展示服务之间直接调用 API 形成的依赖，箭头旁标出了请求方向及具体接口。图底注明内容经过简化，与实际结构有区别。</p>

## 第 17 页

<figure><a href="/reposts/0291/original.pdf#page=17"><img src="/reposts/0291/slide-17.webp" alt="第 17 页" width="1440" height="810" loading="lazy" /></a></figure>

<div class="bilingual-unit"><section class="jp-original" lang="ja"><p>なぜイベントバスが必要なのか</p><p>● hacomonoでは可用性が異なるコンポーネントが複数ある</p><p>○ 特別に高い可用性が要求されるコンポーネント</p><p>■ IoTデバイスと通信する入退館システム</p><p>■ 予約システム</p><p>■ 決済</p><p>○ 開発速度と可用性を両立のためマイクロサービス化を推進</p><p>● マルチプロダクト展開</p><p>○ 複数の製品ラインを展開し、各製品の情報を連携する</p><p>※エンドポイントは例で実際の構成とは異なります。</p></section><div class="parallel-en" lang="en"><p>Why do we need an event bus?</p><p>● hacomono has multiple components with different availability.</p><p>○ Components with special high availability requirements</p><p>■ Entrance/exit system that communicates with IoT devices</p><p>■ Reservation system</p><p>■ Payment</p><p>○ Promote microservices to achieve both development speed and availability</p><p>● Multi-product development</p><p>○ Develop multiple product lines and link information for each product</p><p>*The endpoint is an example and may differ from the actual configuration.</p></div><div lang="zh-CN"><p>为什么我们需要事件总线？</p><p>● hacomomono 具有多个可用性不同的组件。</p><p>○ 有特殊高可用性要求的组件</p><p>■ 与物联网设备通信的出入口系统</p><p>■ 预约系统</p><p>■ 付款方式</p><p>○ 推广微服务，实现开发速度和可用性并重</p><p>● 多产品开发</p><p>○ 开发多个产品线并为每个产品链接信息</p><p>*端点仅为示例，可能与实际配置有所不同。</p></div></div>

<p class="parallel-en" lang="en">Three services can form 3 × 2 = 6 directed connections. For N services, the connection count grows as O(N²), making change impact and maintenance harder to predict.</p><p lang="zh-CN">三个服务可能形成 3 × 2 = 6 条有向连接，N 个服务的连接数为 O(N²)。API 变更的影响难以预测，维护计划和部署也变得困难。</p>

## 第 18 页

<figure><a href="/reposts/0291/original.pdf#page=18"><img src="/reposts/0291/slide-18.webp" alt="第 18 页" width="1440" height="810" loading="lazy" /></a></figure>

<div class="bilingual-unit"><section class="jp-original" lang="ja"><p>なぜイベントバスが必要なのか</p><p>● hacomonoでは可用性が異なるコンポーネントが複数ある</p><p>○ 特別に高い可用性が要求されるコンポーネント</p><p>■ IoTデバイスと通信する入退館システム</p><p>■ 予約システム</p><p>■ 決済</p><p>○ 開発速度と可用性を両立のためマイクロサービス化を推進</p><p>● マルチプロダクト展開</p><p>○ 複数の製品ラインを展開し、各製品の情報を連携する</p><p>とても厳しい</p></section><div class="parallel-en" lang="en"><p>Why do we need an event bus?</p><p>● hacomono has multiple components with different availability.</p><p>○ Components with special high availability requirements</p><p>■ Entrance/exit system that communicates with IoT devices</p><p>■ Reservation system</p><p>■ Payment</p><p>○ Promote microservices to achieve both development speed and availability</p><p>● Multi-product development</p><p>○ Develop multiple product lines and link information for each product</p><p>very strict</p></div><div lang="zh-CN"><p>为什么我们需要事件总线？</p><p>● hacomomono 具有多个可用性不同的组件。</p><p>○ 有特殊高可用性要求的组件</p><p>■ 与物联网设备通信的出入口系统</p><p>■ 预约系统</p><p>■ 付款方式</p><p>○ 推广微服务，实现开发速度和可用性并重</p><p>● 多产品开发</p><p>○ 开发多个产品线并为每个产品链接信息</p><p>非常严格</p></div></div>

<p class="parallel-en" lang="en">The caption reads, “This is really tough.”</p><p lang="zh-CN">配图上的文字是“这可太难了”。</p>

## 第 19 页

<figure><a href="/reposts/0291/original.pdf#page=19"><img src="/reposts/0291/slide-19.webp" alt="第 19 页" width="1440" height="810" loading="lazy" /></a></figure>

<div class="bilingual-unit"><section class="jp-original" lang="ja"><p>なぜイベントバスが必要なのか</p><p>目指すべきは疎結合な世界</p><p>● ❌ NG</p><p>○ 「ある出来事」が起きた際に呼び出すAPIを把握する</p><p>○ 仕様変更の度にAPI呼び出し元に影響がないか確認</p><p>○ APIの呼び出しもとを把握する</p><p>● ✅ OK</p><p>○ サービスは自分に関連する「ある出来事」だけ知っていれば良い</p><p>■ Publish/Subscribe パターン</p><p>○ 「ある出来事のイベント」を送ったらその後のことに関与しない</p><p>■ ﬁre-and-forgetパターン</p></section><div class="parallel-en" lang="en"><p>Why do we need an event bus?</p><p>What we should aim for is a loosely coupled world</p><p>● ❌ NG</p><p>○ Understand which API to call when a “certain event” occurs</p><p>○ Check to see if there is any impact on the API caller every time the specifications change</p><p>○ Understand the source of the API call</p><p>● ✅ OK</p><p>○ For services, you only need to know “certain events” that are relevant to you.</p><p>■ Publish/Subscribe pattern</p><p>○ If you send an “event of a certain event”, do not get involved in what happens afterwards.</p><p>■ fire-and-forget pattern</p></div><div lang="zh-CN"><p>为什么我们需要事件总线？</p><p>我们应该追求的是一个松散耦合的世界</p><p>● ❌ NG</p><p>○ 了解当“特定事件”发生时调用哪个API</p><p>○ 检查每次规格变更是否对 API 调用方造成影响</p><p>○ 了解API调用的来源</p><p>● ✅ OK</p><p>○ 对于服务，您只需要了解与您相关的“某些事件”。</p><p>■ 发布/订阅模式</p><p>○ 如果您发送“某个事件的事件”，请不要参与之后发生的事情。</p><p>■ 即发即忘模式</p></div></div>

## 第 20 页

<figure><a href="/reposts/0291/original.pdf#page=20"><img src="/reposts/0291/slide-20.webp" alt="第 20 页" width="1440" height="810" loading="lazy" /></a></figure>

<div class="bilingual-unit"><section class="jp-original" lang="ja"><p>なぜイベントバスが必要なのか</p><p>目指すべきは疎結合な世界</p></section><div class="parallel-en" lang="en"><p>Why do we need an event bus?</p><p>What we should aim for is a loosely coupled world</p></div><div lang="zh-CN"><p>为什么我们需要事件总线？</p><p>我们应该追求的是一个松散耦合的世界</p></div></div>

<p class="parallel-en" lang="en">Publishers send UserCreated, OrderPlaced and PaymentProcessed events to the bus. Notification, shipping and analytics services subscribe to relevant events.</p><p lang="zh-CN">发布方把 UserCreated、OrderPlaced、PaymentProcessed 等事件送入总线，通知、发货和分析服务分别订阅自己关心的事件。</p>

## 第 21 页

<figure><a href="/reposts/0291/original.pdf#page=21"><img src="/reposts/0291/slide-21.webp" alt="第 21 页" width="1440" height="810" loading="lazy" /></a></figure>

<div class="bilingual-unit"><section class="jp-original" lang="ja"><p>なぜイベントバスが必要なのか</p><p>イベントバスの導入</p><p>● サービスはイベントバスのエンドポイントにイベントを送信する</p><p>● あるイベントを受信したいサービスはイベントをSubscribeする</p></section><div class="parallel-en" lang="en"><p>Why do we need an event bus?</p><p>Introduction of event bus</p><p>● The service sends events to the event bus endpoints.</p><p>● A service that wants to receive a certain event should subscribe to the event.</p></div><div lang="zh-CN"><p>为什么我们需要事件总线？</p><p>事件总线介绍</p><p>● 服务将事件发送到事件总线端点。</p><p>● 想要接收某个事件的服务应该订阅该事件。</p></div></div>

## 第 22 页

<figure><a href="/reposts/0291/original.pdf#page=22"><img src="/reposts/0291/slide-22.webp" alt="第 22 页" width="1440" height="810" loading="lazy" /></a></figure>

<div class="bilingual-unit"><section class="jp-original" lang="ja"><p>今日の発表の流れ</p><p>● 本発表について</p><p>● 自己紹介</p><p>● 株式会社hacomonoについて</p><p>● なぜイベントバスが必要なのか</p><p>● 開発者が安心して利用できるイベントバスとは</p><p>● 「スキーマ駆動イベントバス」</p><p>● イベントバスの段階的導入プロセスについて</p><p>● まとめ</p></section><div class="parallel-en" lang="en"><p>Talk outline</p><p>● About this announcement</p><p>● Self-introduction</p><p>● About hacomono Co., Ltd.</p><p>● Why do we need an event bus?</p><p>● What is the event bus that developers can use with confidence?</p><p>● “Schema-driven event bus”</p><p>● About the event bus phase-in process</p><p>● Summary</p></div><div lang="zh-CN"><p>本次演讲提纲</p><p>● 关于本公告</p><p>● 自我介绍</p><p>● 关于hacomono株式会社</p><p>● 为什么我们需要事件总线？</p><p>● 开发者可以放心使用的事件总线是什么？</p><p>● “Schema 驱动的事件总线”</p><p>● 关于事件总线逐步引入过程</p><p>● 总结</p></div></div>

## 第 23 页

<figure><a href="/reposts/0291/original.pdf#page=23"><img src="/reposts/0291/slide-23.webp" alt="第 23 页" width="1440" height="810" loading="lazy" /></a></figure>

<div class="bilingual-unit"><section class="jp-original" lang="ja"><p>開発者が安心して利用できるイベントバスとは</p><p>ここまでの話</p><p>● ✅ 解決済み</p><p>○ サービスがAPIの依存関係の管理</p><p>■ イベントとして「発生した出来事」を記録する</p><p>■ 「発生した出来事」に関心があるサービスがSubscribeする</p><p>○ サービスがAPIのエンドポイントを管理する</p><p>■ イベントバスのエンドポイントだけ知っていればよい</p><p>○ 計画メンテナンスが可能に</p><p>■ 呼び出し先がメンテナンス中であっても順次再送される</p></section><div class="parallel-en" lang="en"><p>What is an event bus that developers can use with confidence?</p><p>The story so far</p><p>● ✅ Solved</p><p>○ Service manages API dependencies</p><p>■ Record &quot;occurrences&quot; as events</p><p>■ Services interested in “events that occurred” subscribe</p><p>○ Service manages API endpoints</p><p>■ All you need to know is the endpoint of the event bus</p><p>○ Planned maintenance is possible</p><p>■ Even if the called destination is under maintenance, it will be resent sequentially.</p></div><div lang="zh-CN"><p>什么是开发者可以放心使用的事件总线？</p><p>故事到目前为止</p><p>● ✅ 已解决</p><p>○ 服务管理 API 依赖关系</p><p>■ 将“发生的事情”记录为事件</p><p>■ 对“发生的事件”感兴趣的服务订阅</p><p>○ 服务管理 API 端点</p><p>■ 您需要知道的只是事件总线的端点</p><p>○ 可以进行计划维护</p><p>■ 即使被呼叫的目标正在维护，也会按顺序重新发送。</p></div></div>

## 第 24 页

<figure><a href="/reposts/0291/original.pdf#page=24"><img src="/reposts/0291/slide-24.webp" alt="第 24 页" width="1440" height="810" loading="lazy" /></a></figure>

<div class="bilingual-unit"><section class="jp-original" lang="ja"><p>開発者が安心して利用できるイベントバスとは</p><p>▶ まだやるべきことがある</p><p>● 互換性のないスキーマ変更を発生させない仕組み</p><p>● アプリケーション毎に異なるバリデーションロジックを減らす</p><p>● イベントバスから送られるイベントを正規のものに限定する</p><p>● 開発者が開発環境と本番環境を間違えてもイベントを弾く</p><p>● 開発者のミスによるイベントのループや再送による障害を抑制する</p></section><div class="parallel-en" lang="en"><p>What is an event bus that developers can use with confidence?</p><p>▶ There is still work to be done</p><p>● Mechanism that prevents incompatible schema changes from occurring</p><p>● Reduce validation logic that is different for each application</p><p>● Limit the events sent from the event bus to legitimate events.</p><p>● Even if the developer mistakes the development environment and the production environment, the event will be triggered.</p><p>● Prevent failures caused by event loops and retransmissions caused by developer mistakes.</p></div><div lang="zh-CN"><p>什么是开发者可以放心使用的事件总线？</p><p>▶ 还有很多工作要做</p><p>● 防止发生不兼容模式更改的机制</p><p>● 减少每个应用程序不同的验证逻辑</p><p>● 将从事件总线发送的事件限制为合法事件。</p><p>● 即使开发者搞错了开发环境和生产环境，也会触发该事件。</p><p>● 防止事件循环导致的失败以及开发人员错误导致的重传。</p></div></div>

## 第 25 页

<figure><a href="/reposts/0291/original.pdf#page=25"><img src="/reposts/0291/slide-25.webp" alt="第 25 页" width="1440" height="810" loading="lazy" /></a></figure>

<div class="bilingual-unit"><section class="jp-original" lang="ja"><p>開発者が安心して利用できるイベントバスとは</p><p>互換性のないスキーマ変更を発生させない仕組み</p><p>● ❌ NG</p><p>○ フィールドの削除</p><p>○ フィールドの型変更</p><p>○ イベントの削除</p><p>○ 🤔「この変更って安全かな？」</p><p>● ✅ OK</p><p>○ CIによって破壊的変更を不可能にする</p><p>○ 😁「CIをパスしているので安全」</p></section><div class="parallel-en" lang="en"><p>What is an event bus that developers can use with confidence?</p><p>Mechanism to avoid incompatible schema changes</p><p>● ❌ NG</p><p>○ Delete field</p><p>○ Change field type</p><p>○ Delete event</p><p>○ 🤔 “Is this change safe?”</p><p>● ✅ OK</p><p>○ CI makes breaking changes impossible</p><p>○ 😁 &quot;It&#x27;s safe because it passes CI&quot;</p></div><div lang="zh-CN"><p>什么是开发者可以放心使用的事件总线？</p><p>避免不兼容的架构更改的机制</p><p>● ❌ NG</p><p>○ 删除字段</p><p>○ 更改字段类型</p><p>○ 删除事件</p><p>○ 🤔“这个改变安全吗？”</p><p>● ✅ OK</p><p>○ CI 使重大变更成为不可能</p><p>○ 😁“因为通过了CI所以很安全”</p></div></div>

## 第 26 页

<figure><a href="/reposts/0291/original.pdf#page=26"><img src="/reposts/0291/slide-26.webp" alt="第 26 页" width="1440" height="810" loading="lazy" /></a></figure>

<div class="bilingual-unit"><section class="jp-original" lang="ja"><p>開発者が安心して利用できるイベントバスとは</p><p>アプリケーション毎に異なるバリデーションロジックを減らす</p><p>● より柔軟に、詳細にイベントをコントロールする</p><p>● ❌ NG</p><p>○ あるサービスではUserIDはUUID</p><p>○ あるサービスではUserIDはハッシュ値</p><p>● ✅ OK</p><p>○ UserIDはUUID形式</p><p>○ 施設説明文は最大256文字</p><p>○ 電話番号は国際電話番号形式(+81)</p><p>○ URLはRFC 3986の形式</p></section><div class="parallel-en" lang="en"><p>What is an event bus that developers can use with confidence?</p><p>Reduce validation logic that is different for each application</p><p>● Control events more flexibly and in detail</p><p>● ❌ NG</p><p>○ For some services, UserID is UUID</p><p>○ In some services, UserID is a hash value</p><p>● ✅ OK</p><p>○ UserID is in UUID format</p><p>○ Maximum of 256 characters for facility description</p><p>○ Phone number is in international phone number format (+81)</p><p>○ URL is in RFC 3986 format</p></div><div lang="zh-CN"><p>什么是开发者可以放心使用的事件总线？</p><p>减少每个应用程序不同的验证逻辑</p><p>● 更灵活、更详细地控制事件</p><p>● ❌ NG</p><p>○ 对于某些服务，UserID 是 UUID</p><p>○ 在某些服务中，UserID 是一个哈希值</p><p>● ✅ OK</p><p>○ UserID 为 UUID 格式</p><p>○ 设施描述最多 256 个字符</p><p>○ 电话号码采用国际电话号码格式 (+81)</p><p>○ URL 采用 RFC 3986 格式</p></div></div>

## 第 27 页

<figure><a href="/reposts/0291/original.pdf#page=27"><img src="/reposts/0291/slide-27.webp" alt="第 27 页" width="1440" height="810" loading="lazy" /></a></figure>

<div class="bilingual-unit"><section class="jp-original" lang="ja"><p>開発者が安心して利用できるイベントバスとは</p><p>イベントバスから送られるイベントを正規のものに限定する</p><p>● ❌ NG</p><p>○ 攻撃者によるイベントを受け入れてしまう</p><p>○ 開発環境から本番環境に送信可能</p><p>○ 本番環境から開発環境に送信可能</p><p>● ✅ OK</p><p>○ 署名検証に成功したイベントのみ配信</p><p>○ 異なる環境からのイベントをブロック</p><p>○ 😃「イベントバスからのイベントは信頼できる」</p></section><div class="parallel-en" lang="en"><p>What is an event bus that developers can use with confidence?</p><p>Limiting events sent from the event bus to legitimate events</p><p>● ❌ NG</p><p>○ Accept events by attackers</p><p>○ Can be sent from development environment to production environment</p><p>○ Can be sent from production environment to development environment</p><p>● ✅ OK</p><p>○ Deliver only events with successful signature verification</p><p>○ Block events from different environments</p><p>○ 😃 “Events from the event bus are reliable”</p></div><div lang="zh-CN"><p>什么是开发者可以放心使用的事件总线？</p><p>将从事件总线发送的事件限制为合法事件</p><p>● ❌ NG</p><p>○ 接受攻击者的事件</p><p>○ 可以从开发环境发送到生产环境</p><p>○ 可以从生产环境发送到开发环境</p><p>● ✅ OK</p><p>○ 仅传送签名验证成功的事件</p><p>○ 阻止来自不同环境的事件</p><p>○ 😃“事件总线上的事件是可靠的”</p></div></div>

## 第 28 页

<figure><a href="/reposts/0291/original.pdf#page=28"><img src="/reposts/0291/slide-28.webp" alt="第 28 页" width="1440" height="810" loading="lazy" /></a></figure>

<div class="bilingual-unit"><section class="jp-original" lang="ja"><p>開発者が安心して利用できるイベントバスとは</p><p>開発者のミスによるイベントのループや再送による障害を抑制する</p><p>● ❌ NG</p><p>○ ループしたイベントによるサービスダウン</p><p>○ 同一イベントの大量発行によるサービスダウン</p><p>○ 大量イベント発生によるカスケード障害</p><p>● ✅ OK</p><p>○ 同一の送信元の同一イベントは拒否</p><p>○ RateLimitによる送信間隔制御（予定）</p><p>○ 実装ミスでも障害を抑制する仕組みに</p></section><div class="parallel-en" lang="en"><p>What is an event bus that developers can use with confidence?</p><p>Prevent failures caused by event loops and retransmissions caused by developer mistakes</p><p>● ❌ NG</p><p>○ Service down due to looped events</p><p>○ Service down due to mass issuance of the same event</p><p>○ Cascading failure due to mass event occurrence</p><p>● ✅ OK</p><p>○ Reject identical events from the same source</p><p>○ Transmission interval control using RateLimit (planned)</p><p>○ A mechanism to suppress failures even if there is an implementation error</p></div><div lang="zh-CN"><p>什么是开发者可以放心使用的事件总线？</p><p>防止事件循环导致的失败以及开发人员错误导致的重传</p><p>● ❌ NG</p><p>○ 由于循环事件导致服务中断</p><p>○ 同一活动大量发行导致服务中断</p><p>○ 群体性事件引发连锁故障</p><p>● ✅ OK</p><p>○ 拒绝来自同一来源的相同事件</p><p>○ 使用RateLimit控制传输间隔（计划）</p><p>○ 即使存在实施错误也能抑制失败的机制</p></div></div>

## 第 29 页

<figure><a href="/reposts/0291/original.pdf#page=29"><img src="/reposts/0291/slide-29.webp" alt="第 29 页" width="1440" height="810" loading="lazy" /></a></figure>

<div class="bilingual-unit"><section class="jp-original" lang="ja"><p>今日の発表の流れ</p><p>● 本発表について</p><p>● 自己紹介</p><p>● 株式会社hacomonoについて</p><p>● なぜイベントバスが必要なのか</p><p>● 開発者が安心して利用できるイベントバスとは</p><p>● 「スキーマ駆動イベントバス」</p><p>● イベントバスの段階的導入プロセスについて</p><p>● まとめ</p></section><div class="parallel-en" lang="en"><p>Talk outline</p><p>● About this announcement</p><p>● Self-introduction</p><p>● About hacomono Co., Ltd.</p><p>● Why do we need an event bus?</p><p>● What is the event bus that developers can use with confidence?</p><p>● “Schema-driven event bus”</p><p>● About the event bus phase-in process</p><p>● Summary</p></div><div lang="zh-CN"><p>本次演讲提纲</p><p>● 关于本公告</p><p>● 自我介绍</p><p>● 关于hacomono株式会社</p><p>● 为什么我们需要事件总线？</p><p>● 开发者可以放心使用的事件总线是什么？</p><p>● “Schema 驱动的事件总线”</p><p>● 关于事件总线逐步引入过程</p><p>● 总结</p></div></div>

## 第 30 页

<figure><a href="/reposts/0291/original.pdf#page=30"><img src="/reposts/0291/slide-30.webp" alt="第 30 页" width="1440" height="810" loading="lazy" /></a></figure>

<div class="bilingual-unit"><section class="jp-original" lang="ja"><p>「スキーマ駆動イベントバス」</p><p>GitHub Actions CI/CD Pipeline</p></section><div class="parallel-en" lang="en"><p>&quot;Schema-driven event bus&quot;</p><p>GitHub Actions CI/CD Pipeline</p></div><div lang="zh-CN"><p>“Schema 驱动的事件总线”</p><p>GitHub Actions CI/CD 管道</p></div></div>

<p class="parallel-en" lang="en">The repository’s GitHub Actions pipeline checks schema compatibility and protovalidate rules. At runtime the bus verifies the JWT signature and schema, blocks invalid events, and forwards valid ones from service A to service B.</p><p lang="zh-CN">开发者仓库的 GitHub Actions 流水线检查 schema 兼容性与 protovalidate 规则。运行时由总线验证服务 A 的 JWT 签名及 schema，拦截无效事件，将有效事件发给服务 B。</p>

## 第 31 页

<figure><a href="/reposts/0291/original.pdf#page=31"><img src="/reposts/0291/slide-31.webp" alt="第 31 页" width="1440" height="810" loading="lazy" /></a></figure>

<div class="bilingual-unit"><section class="jp-original" lang="ja"><p>「スキーマ駆動イベントバス」</p><p>互換性のないスキーマ変更を発生させない仕組み</p><p>● Protocol Bufferを用いたスキーマ管理</p><p>○ シリアライズ形式はJSON</p><p>● Buf CLIを用いたCIによる破壊検知</p><p>https://buf.build/product/cli</p></section><div class="parallel-en" lang="en"><p>&quot;Schema-driven event bus&quot;</p><p>Mechanism to avoid incompatible schema changes</p><p>● Schema management using Protocol Buffer</p><p>○ Serialization format is JSON</p><p>● Destruction detection by CI using Buf CLI</p><p>https://buf.build/product/cli</p></div><div lang="zh-CN"><p>“Schema 驱动的事件总线”</p><p>避免不兼容的架构更改的机制</p><p>● 使用Protocol Buffer 进行模式管理</p><p>○ 序列化格式为JSON</p><p>● CI 使用 Buf CLI 进行破坏检测</p><p>https://buf.build/product/cli</p></div></div>

## 第 32 页

<figure><a href="/reposts/0291/original.pdf#page=32"><img src="/reposts/0291/slide-32.webp" alt="第 32 页" width="1440" height="810" loading="lazy" /></a></figure>

<div class="bilingual-unit"><section class="jp-original" lang="ja"><p>「スキーマ駆動イベントバス」</p><p>アプリケーション毎に異なるバリデーションロジックを減らす</p><p>● protovalidateを用いたバリデーションロジックの共通化</p><p>https://protovalidate.com/</p></section><div class="parallel-en" lang="en"><p>&quot;Schema-driven event bus&quot;</p><p>Reduce validation logic that is different for each application</p><p>● Common validation logic using protovalidate</p><p>https://protovalidate.com/</p></div><div lang="zh-CN"><p>“Schema 驱动的事件总线”</p><p>减少每个应用程序不同的验证逻辑</p><p>● 使用protovalidate 的通用验证逻辑</p><p>https://protovalidate.com/</p></div></div>

## 第 33 页

<figure><a href="/reposts/0291/original.pdf#page=33"><img src="/reposts/0291/slide-33.webp" alt="第 33 页" width="1440" height="810" loading="lazy" /></a></figure>

<div class="bilingual-unit"><section class="jp-original" lang="ja"><p>「スキーマ駆動イベントバス」</p><p>イベントバスから送られるイベントを正規のものに限定する</p><p>● サービスと環境毎に異なる非対称鍵を用いイベントをJWT署名する</p><p>○ サービスA 開発環境</p><p>■ 開発用秘密鍵の署名 -&gt; 開発用の公開鍵での検証</p><p>○ サービスA 本番環境</p><p>■ 本番用秘密鍵の署名 -&gt; 本番用の公開鍵での検証</p></section><div class="parallel-en" lang="en"><p>&quot;Schema-driven event bus&quot;</p><p>Limiting events sent from the event bus to legitimate events</p><p>● JWT sign events using different asymmetric keys for each service and environment</p><p>○ Service A development environment</p><p>■ Signature of private key for development -&gt; Verification with public key for development</p><p>○ Service A Production environment</p><p>■ Signature of production private key -&gt; Verification with production public key</p></div><div lang="zh-CN"><p>“Schema 驱动的事件总线”</p><p>将从事件总线发送的事件限制为合法事件</p><p>● JWT 对每个服务和环境使用不同的非对称密钥对事件进行签名</p><p>○ 服务A开发环境</p><p>■ 开发私钥签名-&gt;开发公钥验证</p><p>○ 服务A 生产环境</p><p>■ 生产私钥签名 -&gt; 使用生产公钥验证</p></div></div>

## 第 34 页

<figure><a href="/reposts/0291/original.pdf#page=34"><img src="/reposts/0291/slide-34.webp" alt="第 34 页" width="1440" height="810" loading="lazy" /></a></figure>

<div class="bilingual-unit"><section class="jp-original" lang="ja"><p>「スキーマ駆動イベントバス」</p><p>開発者のミスによるイベントのループや再送による障害を抑制する</p><p>● DynamoDBに送信元とEventIDの組み合わせを保存</p><p>○ 重複するイベントが発行された場合拒否する</p><p>○ カスケード障害の抑制が目的</p><p>■ Exactly onceは保証しない</p></section><div class="parallel-en" lang="en"><p>&quot;Schema-driven event bus&quot;</p><p>Prevent failures caused by event loops and retransmissions caused by developer mistakes</p><p>● Save the combination of sender and EventID in DynamoDB</p><p>○ Reject if duplicate event is issued</p><p>○ The purpose is to suppress cascading failures.</p><p>■ Exactly once is not guaranteed.</p></div><div lang="zh-CN"><p>“Schema 驱动的事件总线”</p><p>防止事件循环导致的失败以及开发人员错误导致的重传</p><p>● 将发送者和EventID 的组合保存在DynamoDB 中</p><p>○ 如果发出重复事件则拒绝</p><p>○ 目的是抑制级联故障。</p><p>■ 不保证恰好一次。</p></div></div>

## 第 35 页

<figure><a href="/reposts/0291/original.pdf#page=35"><img src="/reposts/0291/slide-35.webp" alt="第 35 页" width="1440" height="810" loading="lazy" /></a></figure>

<div class="bilingual-unit"><section class="jp-original" lang="ja"><p>「スキーマ駆動イベントバス」</p><p>全体アーキテクチャ図</p></section><div class="parallel-en" lang="en"><p>&quot;Schema-driven event bus&quot;</p><p>Overall architecture diagram</p></div><div lang="zh-CN"><p>“Schema 驱动的事件总线”</p><p>整体架构图</p></div></div>

<p class="parallel-en" lang="en">On the synchronous side, services call Lambda through API Gateway for signature validation, deduplication and validation before enqueueing in SQS. An SQS-triggered Lambda delivers asynchronously to queues in other accounts or to webhooks. The diagram also shows Parameter Store and DynamoDB.</p><p lang="zh-CN">左侧为同步接收阶段：服务经 API Gateway 调用 Lambda，完成 JWT、去重和校验，再写 SQS。右侧为异步投递阶段：SQS 触发 Lambda，通过其他账号的队列或 webhook 分发。图中还标出了 Parameter Store 与 DynamoDB。</p>

## 第 36 页

<figure><a href="/reposts/0291/original.pdf#page=36"><img src="/reposts/0291/slide-36.webp" alt="第 36 页" width="1440" height="810" loading="lazy" /></a></figure>

<div class="bilingual-unit"><section class="jp-original" lang="ja"><p>「スキーマ駆動イベントバス」</p><p>全体アーキテクチャ図</p><p>SDK</p><p>SDK</p></section><div class="parallel-en" lang="en"><p>&quot;Schema-driven event bus&quot;</p><p>Overall architecture diagram</p><p>SDK</p><p>SDK</p></div><div lang="zh-CN"><p>“Schema 驱动的事件总线”</p><p>整体架构图</p><p>SDK</p><p>SDK</p></div></div>

<p class="parallel-en" lang="en">The architecture is the same as on the preceding slide, with the SDK integration points marked on the producer and consumer sides.</p><p lang="zh-CN">与上一页相同的收发架构，本页额外标出发送端和消费端接入 SDK 的位置。</p>

## 第 37 页

<figure><a href="/reposts/0291/original.pdf#page=37"><img src="/reposts/0291/slide-37.webp" alt="第 37 页" width="1440" height="810" loading="lazy" /></a></figure>

<div class="bilingual-unit"><section class="jp-original" lang="ja"><p>今日の発表の流れ</p><p>● 本発表について</p><p>● 自己紹介</p><p>● 株式会社hacomonoについて</p><p>● なぜイベントバスが必要なのか</p><p>● 開発者が安心して利用できるイベントバスとは</p><p>● 「スキーマ駆動イベントバス」</p><p>● イベントバスの段階的導入プロセスについて</p><p>● まとめ</p></section><div class="parallel-en" lang="en"><p>Talk outline</p><p>● About this announcement</p><p>● Self-introduction</p><p>● About hacomono Co., Ltd.</p><p>● Why do we need an event bus?</p><p>● What is the event bus that developers can use with confidence?</p><p>● “Schema-driven event bus”</p><p>● About the event bus phase-in process</p><p>● Summary</p></div><div lang="zh-CN"><p>本次演讲提纲</p><p>● 关于本公告</p><p>● 自我介绍</p><p>● 关于hacomono株式会社</p><p>● 为什么我们需要事件总线？</p><p>● 开发者可以放心使用的事件总线是什么？</p><p>● “Schema 驱动的事件总线”</p><p>● 关于事件总线逐步引入过程</p><p>● 总结</p></div></div>

## 第 38 页

<figure><a href="/reposts/0291/original.pdf#page=38"><img src="/reposts/0291/slide-38.webp" alt="第 38 页" width="1440" height="810" loading="lazy" /></a></figure>

<div class="bilingual-unit"><section class="jp-original" lang="ja"><p>段階的導入プロセス</p></section><div class="parallel-en" lang="en"><p>Phased rollout</p></div><div lang="zh-CN"><p>分阶段引入的过程</p></div></div>

<p class="parallel-en" lang="en">The FitFits project graphic describes a fitness marketplace where customers can choose what they want to do each day.</p><p lang="zh-CN">图中是 FitFits 的项目视觉标识，标语意为“每天都能选择想做的运动的健身市场”。</p>

## 第 39 页

<figure><a href="/reposts/0291/original.pdf#page=39"><img src="/reposts/0291/slide-39.webp" alt="第 39 页" width="1440" height="810" loading="lazy" /></a></figure>

<div class="bilingual-unit"><section class="jp-original" lang="ja"><p>段階的導入プロセス</p></section><div class="parallel-en" lang="en"><p>Phased rollout</p></div><div lang="zh-CN"><p>分阶段引入的过程</p></div></div>

<p class="parallel-en" lang="en">The announcement introduces FitFits, a monthly consumer fitness platform. Members receive coins under their subscription plan and choose activities such as yoga, Pilates, gym sessions or sauna visits at partner facilities. The aim is to make fitness an everyday choice.</p><p lang="zh-CN">公告介绍面向消费者的 FitFits 月费健身平台。会员按订阅方案领取代币，再从合作设施中选择瑜伽、普拉提、健身房或桑拿等体验，目标是让健身成为日常选择。</p>

## 第 40 页

<figure><a href="/reposts/0291/original.pdf#page=40"><img src="/reposts/0291/slide-40.webp" alt="第 40 页" width="1440" height="810" loading="lazy" /></a></figure>

<div class="bilingual-unit"><section class="jp-original" lang="ja"><p>段階的導入プロセス</p></section><div class="parallel-en" lang="en"><p>Phased rollout</p></div><div lang="zh-CN"><p>分阶段引入的过程</p></div></div>

<p class="parallel-en" lang="en">hacomono → event bus → FitFits. The four payload categories are facilities, available reservation slots, facility staff and programs.</p><p lang="zh-CN">hacomono → 事件总线 → FitFits。传递的四类数据是设施信息、可预约时段、门店员工信息及课程信息。</p>

## 第 41 页

<figure><a href="/reposts/0291/original.pdf#page=41"><img src="/reposts/0291/slide-41.webp" alt="第 41 页" width="1440" height="810" loading="lazy" /></a></figure>

<div class="bilingual-unit"><section class="jp-original" lang="ja"><p>段階的導入プロセス</p></section><div class="parallel-en" lang="en"><p>Phased rollout</p></div><div lang="zh-CN"><p>分阶段引入的过程</p></div></div>

<p class="parallel-en" lang="en">The reverse integration starts at FitFits, passes through an AWS Step Functions workflow and reaches hacomono.</p><p lang="zh-CN">反方向的集成从 FitFits 出发，经过 AWS Step Functions 工作流到达 hacomono。</p>

## 第 42 页

<figure><a href="/reposts/0291/original.pdf#page=42"><img src="/reposts/0291/slide-42.webp" alt="第 42 页" width="1440" height="810" loading="lazy" /></a></figure>

<div class="bilingual-unit"><section class="jp-original" lang="ja"><p>段階的導入プロセス</p><p>https://speakerdeck.com/hacomono/job-platform-powered-by-aws-step-functions</p></section><div class="parallel-en" lang="en"><p>Phased rollout</p><p>https://speakerdeck.com/hacomono/job-platform-powered-by-aws-step-functions</p></div><div lang="zh-CN"><p>分阶段引入的过程</p><p>https://speakerdeck.com/hacomono/job-platform-powered-by-aws-step-functions</p></div></div>

<p class="parallel-en" lang="en">The job manager runs internal jobs and Saga workflows. AWS Step Functions orchestrates the flow and Lambda calls service APIs to perform the work.</p><p lang="zh-CN">作业管理器供内部执行任务及 Saga 流程。AWS Step Functions 编排流程，AWS Lambda 调用相应服务的 API 执行任务。</p>

## 第 43 页

<figure><a href="/reposts/0291/original.pdf#page=43"><img src="/reposts/0291/slide-43.webp" alt="第 43 页" width="1440" height="810" loading="lazy" /></a></figure>

<div class="bilingual-unit"><section class="jp-original" lang="ja"><p>まとめ</p><p>● サービス間のAPIの呼び出しは依存関係や影響範囲の把握が困難</p><p>○ → イベントバスを導入し解決</p><p>● 開発者が安心して開発できる仕組みへ</p><p>○ 破壊的変更ができないスキーマ管理の仕組み</p><p>○ バリデーションロジックの共通化</p><p>○ 不正なイベントを弾く仕組み</p><p>○ 過剰なイベントを抑制する仕組み</p><p>● 段階的な導入</p><p>○ 新規のプロダクトの非同期化できる処理から導入を開始</p></section><div class="parallel-en" lang="en"><p>Summary</p><p>● It is difficult to understand dependencies and scope of influence when calling APIs between services.</p><p>○ → Solved by introducing event bus</p><p>● Create a system where developers can develop with peace of mind</p><p>○ Schema management mechanism that prevents destructive changes</p><p>○ Standardization of validation logic</p><p>○ Mechanism to block fraudulent events</p><p>○ Mechanism to suppress excessive events</p><p>● Phased implementation</p><p>○ Start introducing new products with processes that can be desynchronized</p></div><div lang="zh-CN"><p>总结</p><p>● 服务之间调用API 时，难以理解依赖关系和影响范围。</p><p>○ → 通过引入事件总线解决</p><p>● 打造让开发者安心开发的体系</p><p>○ 防止破坏性变更的模式管理机制</p><p>○ 验证逻辑标准化</p><p>○ 阻止欺诈事件的机制</p><p>○ 抑制过度事件的机制</p><p>● 分阶段实施</p><p>○ 开始推出流程可不同步的新产品</p></div></div>

## 第 44 页

<figure><a href="/reposts/0291/original.pdf#page=44"><img src="/reposts/0291/slide-44.webp" alt="第 44 页" width="1440" height="810" loading="lazy" /></a></figure>

<div class="bilingual-unit"><section class="jp-original" lang="ja"><p>hacomonoはエンジニアを募集しています</p><p>事業成長を加速させる深い問題解決ができるエンジニアを探しています</p><p>● 技術の仕組みと背景の深い理解</p><p>● 技術のトレードオフの把握とその限界に挑戦</p><p>● ビジネスニーズに合わせた最適な問題解決能力</p><p>挑戦できる環境</p><p>● プラットフォームエンジニアリングを推進している</p><p>● マイクロサービス、マルチプロダクト化を推進</p><p>● 高可用性・高信頼性なシステムの設計・実装に挑戦できる</p></section><div class="parallel-en" lang="en"><p>hacomono is recruiting engineers</p><p>We are looking for engineers who can solve deep problems to accelerate business growth.</p><p>● Deep understanding of technology mechanism and background</p><p>● Understanding technology trade-offs and challenging their limits</p><p>● Optimal problem-solving ability tailored to business needs</p><p>A challenging environment</p><p>● Promoting platform engineering</p><p>● Promote microservices and multi-productization</p><p>● You can take on the challenge of designing and implementing highly available and highly reliable systems.</p></div><div lang="zh-CN"><p>hacomono 正在招聘工程师</p><p>我们正在寻找能够解决深层问题以加速业务增长的工程师。</p><p>● 深刻理解技术机制和背景</p><p>● 了解技术权衡并挑战其极限</p><p>● 根据业务需求定制最佳的问题解决能力</p><p>充满挑战的环境</p><p>● 推进平台工程</p><p>● 推动微服务和多产品化</p><p>● 您可以接受设计和实施高可用性和高可靠性系统的挑战。</p></div></div>

## 第 45 页

<figure><a href="/reposts/0291/original.pdf#page=45"><img src="/reposts/0291/slide-45.webp" alt="第 45 页" width="1440" height="810" loading="lazy" /></a></figure>

<div class="bilingual-unit"><section class="jp-original" lang="ja"><p>出典</p><p>● Protocol Buffers Documentation:</p><p>○ https://protobuf.dev/ ● Buf CLI:</p><p>○ https://buf.build/product/cli ● Protovalidate:</p><p>○ https://protovalidate.com/ ● Fire-and-Forget - Enterprise Integration Patterns:</p><p>○ https://www.enterpriseintegrationpatterns.com/patterns/conversation/ FireAndForget.html ● JSON Web Tokenの概要 - jwt.io</p><p>○ https://www.jwt.io/ja/introduction#when-to-use-json-web-tokens ● Pattern: Saga</p><p>○ https://microservices.io/patterns/data/saga.html</p></section><div class="parallel-en" lang="en"><p>Source</p><p>● Protocol Buffers Documentation:</p><p>○ https://protobuf.dev/ ● Buf CLI:</p><p>○ https://buf.build/product/cli ● Protovalidate:</p><p>○ https://protovalidate.com/ ● Fire-and-Forget - Enterprise Integration Patterns:</p><p>○ https://www.enterpriseintegrationpatterns.com/patterns/conversation/ FireAndForget.html ● Overview of JSON Web Token - jwt.io</p><p>○ https://www.jwt.io/ja/introduction#when-to-use-json-web-tokens ● Pattern: Saga</p><p>○ https://microservices.io/patterns/data/saga.html</p></div><div lang="zh-CN"><p>资料来源</p><p>● Protocol Buffers Documentation:</p><p>○ https://protobuf.dev/ ● Buf CLI:</p><p>○ https://buf.build/product/cli ● Protovalidate:</p><p>○ https://protovalidate.com/ ● Fire-and-Forget - Enterprise Integration Patterns:</p><p>○ https://www.enterpriseintegrationpatterns.com/patterns/conversation/ FireAndForget.html ● JSON Web Token 概述 - jwt.io</p><p>○ https://www.jwt.io/ja/introduction#when-to-use-json-web-tokens ● Pattern: Saga</p><p>○ https://microservices.io/patterns/data/saga.html</p></div></div>

## 第 46 页

<figure><a href="/reposts/0291/original.pdf#page=46"><img src="/reposts/0291/slide-46.webp" alt="第 46 页" width="1440" height="810" loading="lazy" /></a></figure>

<div class="bilingual-unit"><section class="jp-original" lang="ja"><p>ご清聴いただきありがとうございました</p></section><div class="parallel-en" lang="en"><p>Thank you for your attention.</p></div><div lang="zh-CN"><p>感谢聆听。</p></div></div>
