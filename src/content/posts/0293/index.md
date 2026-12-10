---
author: "bootjp（上田義明）"
pubDatetime: 2026-12-10T06:13:35+00:00
timezone: "UTC"
title: "Spanner 为什么需要原子钟，而类似 Spanner 的系统为什么可以不用？"
contentType: "repost"
area: "distributed-systems"
lang: "zh-CN"
draft: false
featured: false
tags: ["转载", "bootjp", "分布式系统", "Speaker Deck"]
description: "从外部一致性与提交等待看 TrueTime、CockroachDB 和 TiDB 的时间取舍。"
bilingual: true
---

<aside class="source-note">

- bootjp（上田義明） · [Spannerはなぜ原子時計が必要だったのか？／あるいはSpanner Cloneはなぜ不要にできたのか? / Why did Spanner need an atomic clock? Or Why could Spanner Clone not be needed?](https://speakerdeck.com/bootjp/why-did-spanner-need-an-atomic-clock-or-why-could-spanner-clone-not-be-needed) · 2024-06-07 · [PDF](/reposts/0293/original.pdf)

</aside>

<link rel="stylesheet" href="/reposts/bootjp-editions.css" />

<fieldset class="bootjp-editions"><legend>对照语言</legend><label><input id="bootjp-en" type="radio" name="bootjp-reading" checked /> English＋中文</label> <label><input id="bootjp-ja" type="radio" name="bootjp-reading" /> 日本語＋中文</label></fieldset>

## 第 1 页

<figure><a href="/reposts/0293/original.pdf#page=1"><img src="/reposts/0293/slide-01.webp" alt="第 1 页" width="1440" height="810" loading="lazy" /></a></figure>

<div class="bilingual-unit"><section class="jp-original" lang="ja"><p>Cloud Spannerはなぜ原子時計が必要だったのか？</p><p>あるいはSpanner Cloneはなぜ不要にできたのか？</p><p>第三回 分散システム集会 on VRChat@bootjp / ぶーと</p></section><div class="parallel-en" lang="en"><p>Why did Cloud Spanner need an atomic clock?</p><p>Why can Spanner-like systems dispense with atomic clocks?</p><p>3rd Distributed Systems Meeting on VRChat@bootjp / Boot</p></div><div lang="zh-CN"><p>为什么 Cloud Spanner 需要原子钟？</p><p>或者说，类 Spanner 系统为什么可以不用原子钟？</p><p>第三届分布式系统会议 VRChat@bootjp / Boot</p></div></div>

## 第 2 页

<figure><a href="/reposts/0293/original.pdf#page=2"><img src="/reposts/0293/slide-02.webp" alt="第 2 页" width="1440" height="810" loading="lazy" /></a></figure>

<div class="bilingual-unit"><section class="jp-original" lang="ja"><p>目次</p><p>● 注意事項 ● 自己紹介 ● Spannerとは ● 外部一貫性（External Consistency）？ ● TrueTimeとTrueTimeAPIってなんだ？ ● Spannerは高精度クロックでなにをしているのか？ ● Spanner Cloneとは ● CockroachDBの場合 ● TiDB(TiKV)の場合 ● Spanner Cloneが原子時計を不要にできた理由 ● まとめ</p></section><div class="parallel-en" lang="en"><p>Table of contents</p><p>● Notes ● Self-introduction ● What is Spanner? ● External Consistency? ● What is TrueTime and TrueTimeAPI? ● What does Spanner do with its high-precision clock? ● What is Spanner-like system? ● In the case of CockroachDB ● In the case of TiDB (TiKV) ● Why Spanner-like system made the atomic clock unnecessary ● Summary</p></div><div lang="zh-CN"><p>目录</p><p>● 注释 ● 自我介绍 ● 什么是Spanner？ ● 外部一致性？ ● 什么是TrueTime 和TrueTimeAPI？ ● Spanner 的高精度时钟有什么用途？ ● 什么是类 Spanner 系统？ ● 以 CockroachDB 为例 ● 以 TiDB (TiKV) 为例 ● 为什么 Spanner Clone 不需要原子钟 ● 总结</p></div></div>

## 第 3 页

<figure><a href="/reposts/0293/original.pdf#page=3"><img src="/reposts/0293/slide-03.webp" alt="第 3 页" width="1440" height="810" loading="lazy" /></a></figure>

<div class="bilingual-unit"><section class="jp-original" lang="ja"><p>注意事項</p><p>発表には万全を期しておりますが、誤りが含まれる可能性があります。</p><p>もし、誤りを見つけた場合は</p><p>● VRChat会場の方</p><p>○ 進行をとめて質問をしていただく ○ 質疑応答の時間にご指摘いただく ● 配信やアーカイブ、資料をご覧の方</p><p>○ @bootjp宛にメンション or DM いただく ○ 分散システム集会Discordでご報告いただく</p><p>よりよい集会運営へのご協力のほどよろしくお願いします</p></section><div class="parallel-en" lang="en"><p>Precautions</p><p>Although every effort has been made to ensure the publication is accurate, there may be errors.</p><p>If you find an error,</p><p>● For those at the VRChat venue</p><p>○ Stop the progress and ask questions ○ Please make points during the question and answer period ● Those viewing the broadcast, archives, and materials</p><p>○ Mention or DM to @bootjp ○ Report on the distributed system gathering Discord</p><p>Thank you for your cooperation in better meeting management.</p></div><div lang="zh-CN"><p>注意事项</p><p>尽管我们已尽一切努力确保出版物的准确性，但仍可能存在错误。</p><p>如果您发现错误，</p><p>● 对于在VRChat会场的人</p><p>○ 停止进度并提出问题 ○ 请在问答期间提出要点 ● 观看广播、档案和资料的人</p><p>○ 提及或私信@bootjp ○ 报告分布式系统收集 Discord</p><p>感谢您在更好的会议管理方面的合作。</p></div></div>

<ul><li><a href="https://twitter.com/bootjp.me">https://twitter.com/bootjp.me</a></li><li><a href="https://discord.com/invite/xSuxsNxcde">https://discord.com/invite/xSuxsNxcde</a></li></ul>

## 第 4 页

<figure><a href="/reposts/0293/original.pdf#page=4"><img src="/reposts/0293/slide-04.webp" alt="第 4 页" width="1440" height="810" loading="lazy" /></a></figure>

<div class="bilingual-unit"><section class="jp-original" lang="ja"><p>自己紹介</p><p>HN: ぶーと</p><p>職業: 零細企業の代表 兼 社会人学部生(休学）</p><p>分散システム集会の主催の一人。</p><p>RaftやKVS、TiKVが好きです。</p><p>仕事でRaftベースの分散ストレージ作っています。</p><p>@bootjp @v_bootjp</p><p>今回の発表で出てくるいくつかの製品、社名とは関係ありません。</p><p>技術書典16で「Goで作って理解するRaftベースRedis互換KVS」を頒布します。</p></section><div class="parallel-en" lang="en"><p>Self-introduction</p><p>HN: Buto</p><p>Occupation: Representative of a small business and adult student (on leave of absence)</p><p>One of the organizers of the Distributed Systems Conference.</p><p>I like Raft, KVS, and TiKV.</p><p>I&#x27;m creating a Raft-based distributed storage at work.</p><p>@bootjp @v_bootjp</p><p>Some of the products mentioned in this announcement have nothing to do with the company name.</p><p>We will be distributing ``Raft-based Redis-compatible KVS created and understood using Go&#x27;&#x27; in Technical Book 16.</p></div><div lang="zh-CN"><p>自我介绍</p><p>网名：ぶーと</p><p>职业：小企业代表和成人学生（请假）</p><p>分布式系统会议的组织者之一。</p><p>我喜欢 Raft、KVS 和 TiKV。</p><p>我的工作是开发基于 Raft 的分布式存储系统。</p><p>@bootjp @v_bootjp</p><p>我与本次演讲提到的部分产品及公司没有关联。</p><p>我们将在技术书典 16 中分发“使用 Go 创建和理解的基于 Raft 的 Redis 兼容 KVS”。</p></div></div>

## 第 5 页

<figure><a href="/reposts/0293/original.pdf#page=5"><img src="/reposts/0293/slide-05.webp" alt="第 5 页" width="1440" height="810" loading="lazy" /></a></figure>

<div class="bilingual-unit"><section class="jp-original" lang="ja"><p>最初はこのアカウントしかなかったんだけど</p><p>自己紹介</p><p>VRChatがらみのツイートたくさんしてたと</p><p>最初はこのアカウントしかなかったんだけどVRChatがらみのツイートたくさんしてた時に、フォローしてくれてた研究者さんからフォロー</p><p>HN: ぶーと</p><p>き、フォローしてくれてた研究者さんからフォロー外されちゃって悲しみにくれて生まれた</p><p>職業: 零細企業の代表 兼 社会人学部生(休学）</p><p>外されちゃって、悲しみにくれて生まれたのが右のアカウント</p><p>のが右のアカウント</p><p>分散システム集会の主催の一人。</p><p>RaftやKVS、TiKVが好きです。</p><p>仕事でRaftベースの分散ストレージ作っています。</p><p>@bootjp @v_bootjp</p><p>今回の発表で出てくるいくつかの製品、社名とは関係ありません。</p><p>そうして生まれたのが</p><p>俺ってわけ</p><p>よかったらみてね！</p><p>技術書典16で「Goで作って理解するRaftベースRedis互換KVS」を頒布します。</p></section><div class="parallel-en" lang="en"><p>At first, this was the only account I had</p><p>Self-introduction</p><p>I heard you were tweeting a lot about VRChat.</p><p>At first, this was the only account I had, but when I was posting a lot of VRChat-related tweets, a researcher who was following me followed me.</p><p>HN: Buto</p><p>I was born out of sadness that a researcher who had been following me unfollowed me.</p><p>Occupation: Representative of a small business and adult student (on leave of absence)</p><p>The account on the right was created out of sadness that I was removed.</p><p>is the right account</p><p>One of the organizers of the Distributed Systems Conference.</p><p>I like Raft, KVS, and TiKV.</p><p>I&#x27;m creating a Raft-based distributed storage at work.</p><p>@bootjp @v_bootjp</p><p>Some of the products mentioned in this announcement have nothing to do with the company name.</p><p>That&#x27;s how it was born</p><p>That&#x27;s me</p><p>Check it out if you like!</p><p>We will be distributing ``Raft-based Redis-compatible KVS created and understood using Go&#x27;&#x27; in Technical Book 16.</p></div><div lang="zh-CN"><p>起初，这是我唯一的帐户</p><p>自我介绍</p><p>我听说你发了很多关于 VRChat 的推文。</p><p>起初，这是我唯一的帐户，但是当我发布大量与 VRChat 相关的推文时，一位关注我的研究人员也关注了我。</p><p>网名：ぶーと</p><p>我的诞生是出于悲伤，因为一位一直关注我的研究人员取消了我的关注。</p><p>职业：小企业代表和成人学生（请假）</p><p>右边的帐户是出于我被删除的悲伤而创建的。</p><p>是正确的帐户</p><p>分布式系统会议的组织者之一。</p><p>我喜欢 Raft、KVS 和 TiKV。</p><p>我的工作是开发基于 Raft 的分布式存储系统。</p><p>@bootjp @v_bootjp</p><p>我与本次演讲提到的部分产品及公司没有关联。</p><p>就这样诞生了</p><p>这就是我</p><p>喜欢的话就来看看吧！</p><p>我们将在技术书典 16 中分发“使用 Go 创建和理解的基于 Raft 的 Redis 兼容 KVS”。</p></div></div>

## 第 6 页

<figure><a href="/reposts/0293/original.pdf#page=6"><img src="/reposts/0293/slide-06.webp" alt="第 6 页" width="1440" height="810" loading="lazy" /></a></figure>

<div class="bilingual-unit"><section class="jp-original" lang="ja"><p>Spannerとは</p><p>● Googleが開発した大規模分散データベースシステム</p><p>○ 2012年にOSDI論文で発表 ○ Googleのグローバルなサービスのバックエンドとして活用 ● 高いスケーラビリティと強い整合性を両立</p><p>○ シャーディングによる水平スケーリング ○ 外部一貫性（External Consistency）の保証 ● 高い可用性と耐障害性</p><p>○ Paxosアルゴリズムによる複製管理 ● TrueTimeAPIと原子時計</p><p>○ 高精度なタイムスタンプの生成</p></section><div class="parallel-en" lang="en"><p>What is Spanner?</p><p>● Large-scale distributed database system developed by Google</p><p>○ Published in an OSDI paper in 2012 ○ Used as a backend for Google&#x27;s global services ● Achieves both high scalability and strong consistency</p><p>○ Horizontal scaling with sharding ○ External consistency guarantees ● High availability and fault tolerance</p><p>○ Replication management using Paxos algorithm ● TrueTimeAPI and atomic clock</p><p>○ Highly accurate timestamp generation</p></div><div lang="zh-CN"><p>什么是Spanner？</p><p>● Google开发的大型分布式数据库系统</p><p>○ 2012 年发表于 OSDI 论文 ○ 用作 Google 全球服务的后端 ● 兼具高扩展性和强一致性</p><p>○ 分片水平扩展 ○ 外部一致性保证 ● 高可用性和容错能力</p><p>○ 使用 Paxos 算法进行复制管理 ● TrueTimeAPI 和原子钟</p><p>○ 高精度时间戳生成</p></div></div>

## 第 7 页

<figure><a href="/reposts/0293/original.pdf#page=7"><img src="/reposts/0293/slide-07.webp" alt="第 7 页" width="1440" height="810" loading="lazy" /></a></figure>

<div class="bilingual-unit"><section class="jp-original" lang="ja"><p>Spannerとは</p><p>● Googleが開発した大規模分散データベースシステム</p><p>○ 2012年にOSDI論文で発表 ○ Googleのグローバルなサービスのバックエンドとして活用 ● スケーラビリティと強い整合性を両立</p><p>○ シャーディングによる水平スケーリング ○ 外部一貫性（External Consistency）の保証 ● 高い可用性と耐障害性</p><p>○ Paxosアルゴリズムによる複製管理 ● TrueTimeAPIと原子時計</p><p>○ 高精度なタイムスタンプの生成 ● Paxosによる一貫性</p><p>https://cloud.google.com/spanner?hl=ja</p></section><div class="parallel-en" lang="en"><p>What is Spanner?</p><p>● Large-scale distributed database system developed by Google</p><p>○ Published in an OSDI paper in 2012 ○ Used as a backend for Google&#x27;s global services ● Achieves both scalability and strong consistency</p><p>○ Horizontal scaling with sharding ○ External consistency guarantees ● High availability and fault tolerance</p><p>○ Replication management using Paxos algorithm ● TrueTimeAPI and atomic clock</p><p>○ Highly accurate timestamp generation ● Consistency with Paxos</p><p>https://cloud.google.com/spanner?hl=ja</p></div><div lang="zh-CN"><p>什么是Spanner？</p><p>● Google开发的大型分布式数据库系统</p><p>○ 2012 年发表于 OSDI 论文 ○ 用作 Google 全球服务的后端 ● 兼具可扩展性和强一致性</p><p>○ 分片水平扩展 ○ 外部一致性保证 ● 高可用性和容错能力</p><p>○ 使用 Paxos 算法进行复制管理 ● TrueTimeAPI 和原子钟</p><p>○ 高精度时间戳生成 ● 与 Paxos 一致</p><p>https://cloud.google.com/spanner?hl=ja</p></div></div>

## 第 8 页

<figure><a href="/reposts/0293/original.pdf#page=8"><img src="/reposts/0293/slide-08.webp" alt="第 8 页" width="1440" height="810" loading="lazy" /></a></figure>

<div class="bilingual-unit"><section class="jp-original" lang="ja"><p>Spannerとは</p><p>● Googleが開発した大規模分散データベースシステム</p><p>○ 2012年にOSDI論文で発表 ○ Googleのグローバルなサービスのバックエンドとして活用 ● スケーラビリティと強い整合性を両立</p><p>○ シャーディングによる水平スケーリング ○ 外部一貫性（External Consistency）の保証 ● 高い可用性と耐障害性</p><p>○ Paxosアルゴリズムによる複製管理 ● TrueTimeAPIと原子時計</p><p>○ 高精度なタイムスタンプの生成 ● Paxosによる一貫性</p><p>https://cloud.google.com/spanner?hl=ja</p></section><div class="parallel-en" lang="en"><p>What is Spanner?</p><p>● Large-scale distributed database system developed by Google</p><p>○ Published in an OSDI paper in 2012 ○ Used as a backend for Google&#x27;s global services ● Achieves both scalability and strong consistency</p><p>○ Horizontal scaling with sharding ○ External consistency guarantees ● High availability and fault tolerance</p><p>○ Replication management using Paxos algorithm ● TrueTimeAPI and atomic clock</p><p>○ Highly accurate timestamp generation ● Consistency with Paxos</p><p>https://cloud.google.com/spanner?hl=ja</p></div><div lang="zh-CN"><p>什么是Spanner？</p><p>● Google开发的大型分布式数据库系统</p><p>○ 2012 年发表于 OSDI 论文 ○ 用作 Google 全球服务的后端 ● 兼具可扩展性和强一致性</p><p>○ 分片水平扩展 ○ 外部一致性保证 ● 高可用性和容错能力</p><p>○ 使用 Paxos 算法进行复制管理 ● TrueTimeAPI 和原子钟</p><p>○ 高精度时间戳生成 ● 与 Paxos 一致</p><p>https://cloud.google.com/spanner?hl=ja</p></div></div>

## 第 9 页

<figure><a href="/reposts/0293/original.pdf#page=9"><img src="/reposts/0293/slide-09.webp" alt="第 9 页" width="1440" height="810" loading="lazy" /></a></figure>

<div class="bilingual-unit"><section class="jp-original" lang="ja"><p>Spannerとは</p><p>● Googleが開発した大規模分散データベースシステム</p><p>○ 2012年にOSDI論文で発表 ○ Googleのグローバルなサービスのバックエンドとして活用 ● スケーラビリティと強い整合性を両立</p><p>○ シャーディングによる水平スケーリング ○ 外部一貫性（External Consistency）の保証 ● 高い可用性と耐障害性</p><p>○ Paxosアルゴリズムによる複製管理 ● TrueTimeAPIと原子時計</p><p>○ 高精度なタイムスタンプの生成 ● Paxosによる一貫性</p></section><div class="parallel-en" lang="en"><p>What is Spanner?</p><p>● Large-scale distributed database system developed by Google</p><p>○ Published in an OSDI paper in 2012 ○ Used as a backend for Google&#x27;s global services ● Achieves both scalability and strong consistency</p><p>○ Horizontal scaling with sharding ○ External consistency guarantees ● High availability and fault tolerance</p><p>○ Replication management using Paxos algorithm ● TrueTimeAPI and atomic clock</p><p>○ Highly accurate timestamp generation ● Consistency with Paxos</p></div><div lang="zh-CN"><p>什么是Spanner？</p><p>● Google开发的大型分布式数据库系统</p><p>○ 2012 年发表于 OSDI 论文 ○ 用作 Google 全球服务的后端 ● 兼具可扩展性和强一致性</p><p>○ 分片水平扩展 ○ 外部一致性保证 ● 高可用性和容错能力</p><p>○ 使用 Paxos 算法进行复制管理 ● TrueTimeAPI 和原子钟</p><p>○ 高精度时间戳生成 ● 与 Paxos 一致</p></div></div>

## 第 10 页

<figure><a href="/reposts/0293/original.pdf#page=10"><img src="/reposts/0293/slide-10.webp" alt="第 10 页" width="1440" height="810" loading="lazy" /></a></figure>

<div class="bilingual-unit"><section class="jp-original" lang="ja"><p>外部一貫性（External Consistency）?</p><p>● 一貫性モデルの一つ ● 全てのクライアントがトランザクションの結果を同じ順序で観測できることを保証する ● “あるトランザクションが終わった後にはじまったトランザクションは、より必ず大きいタイムスタンプを得る 引用元 Spanner #ポエム -&quot; Qiita” ● 信頼できるタイムスタンプの中で</p><p>○ 「あるトランザクションが終わった後にはじまったトランザクションは、より必ず大きいタイムスタンプを得る」 ○ 「自分よりタイムスタンプが小さいトランザクションの操作結果は読み取ることができる」 ○ 「自分より大きなタイムスタンプのトランザクションは観測することができない」 ●</p></section><div class="parallel-en" lang="en"><p>External Consistency?</p><p>● One of the consistency models ● Guarantees that all clients can observe the results of transactions in the same order ● “Transactions that start after a transaction ends always get a larger timestamp Source Spanner #poem -&quot; Qiita&quot; ● Among reliable timestamps</p><p>○ “Transactions that start after a certain transaction ends will always have a larger timestamp” ○ “You can read the operation results of a transaction whose timestamp is smaller than yours” ○ “You cannot observe a transaction whose timestamp is larger than yours” ●</p></div><div lang="zh-CN"><p>外部一致性？</p><p>● 一致性模型之一 ● 保证所有客户端都能以相同的顺序观察到事务的结果 ● “事务结束后开始的事务总是得到更大的时间戳 Source Spanner #poem - “Qiita” ● 可靠的时间戳之中</p><p>○ “某笔事务结束后开始的事务总会有一个较大的时间戳” ○ “您可以读取时间戳小于您的事务的操作结果” ○ “您无法观察时间戳大于您的事务” ●</p></div></div>

<ul><li><a href="https://qiita.com/kumagi/items/7dbb0e2a76484f6c522b">https://qiita.com/kumagi/items/7dbb0e2a76484f6c522b</a></li></ul>

## 第 11 页

<figure><a href="/reposts/0293/original.pdf#page=11"><img src="/reposts/0293/slide-11.webp" alt="第 11 页" width="1440" height="810" loading="lazy" /></a></figure>

<div class="bilingual-unit"><section class="jp-original" lang="ja"><p>外部一貫性（External Consistency）?引用元:https://jepsen.io/consistency</p><p>● 一貫性モデルの一つ ● 全てのクライアントがトランザクションの結果を同じ順序で観測できることを保証する ● “あるトランザクションが終わった後にはじまったトランザクションは、より必ず大きいタイムスタンプを得る 引用元 Spanner #ポエム -&quot; Qiita” ● 信頼できるタイムスタンプの中で</p><p>○ 「あるトランザクションが終わった後にはじまったトランザクションは、より必ず大きいタイムスタンプを得る」 ○ 「自分よりタイムスタンプが小さいトランザクションの操作結果は読み取ることができる」 ○ 「自分より大きなタイムスタンプのトランザクションは観測することができない」 ●</p></section><div class="parallel-en" lang="en"><p>External Consistency? Source: https://jepsen.io/consistency</p><p>● One of the consistency models ● Guarantees that all clients can observe the results of transactions in the same order ● “Transactions that start after a transaction ends always get a larger timestamp Source Spanner #poem -&quot; Qiita&quot; ● Among reliable timestamps</p><p>○ “Transactions that start after a certain transaction ends will always have a larger timestamp” ○ “You can read the operation results of a transaction whose timestamp is smaller than yours” ○ “You cannot observe a transaction whose timestamp is larger than yours” ●</p></div><div lang="zh-CN"><p>外部一致性？来源：https://jepsen.io/consistency</p><p>● 一致性模型之一 ● 保证所有客户端都能以相同的顺序观察到事务的结果 ● “事务结束后开始的事务总是得到更大的时间戳 Source Spanner #poem - “Qiita” ● 可靠的时间戳之中</p><p>○ “某笔事务结束后开始的事务总会有一个较大的时间戳” ○ “您可以读取时间戳小于您的事务的操作结果” ○ “您无法观察时间戳大于您的事务” ●</p></div></div>

<ul><li><a href="https://qiita.com/kumagi/items/7dbb0e2a76484f6c522b">https://qiita.com/kumagi/items/7dbb0e2a76484f6c522b</a></li></ul>

## 第 12 页

<figure><a href="/reposts/0293/original.pdf#page=12"><img src="/reposts/0293/slide-12.webp" alt="第 12 页" width="1440" height="810" loading="lazy" /></a></figure>

<div class="bilingual-unit"><section class="jp-original" lang="ja"><p>外部一貫性（External Consistency）?</p><p>● 時刻は分散システムではとても難しい ● ある時間 t1 がノードAとノードBで同じ時間を指すとは限らない</p><p>○ これはコンピュータのクロックが正確ではないことに起因する</p><p>■ 時刻がドリフトしていく... ■ クラッシュしたノードが復帰したり... ■ 半分くらい壊れていて中途半端に動いていたり... ○ NTPの場合で100~250msほどずれる（後述） ○ じゃあ、時刻を合意取ればいいじゃん？</p><p>■ スループットがでない ■ TiDBとかはTimeStamp Oracleで.....（後述）</p></section><div class="parallel-en" lang="en"><p>External Consistency?</p><p>● Time is very difficult in distributed systems ● A certain time t1 does not necessarily refer to the same time on node A and node B.</p><p>○ This is due to the fact that the computer clock is not accurate.</p><p>■ The time is drifting... ■ A crashed node is coming back... ■ About half of it is broken and it&#x27;s working half-heartedly... ○ In the case of NTP, it deviates by about 100 to 250 ms (described later) ○ Then, why not just agree on the time?</p><p>■ No throughput ■ TimeStamp Oracle for TiDB etc. (described later)</p></div><div lang="zh-CN"><p>外部一致性？</p><p>● 分布式系统中时间是非常困难的。 ● 某个时间t1 并不一定指节点A 和节点B 上的时间相同。</p><p>○ 这是由于电脑时钟不准确造成的。</p><p>■ 时间在漂移... ■ 崩溃的节点正在恢复... ■ 大约有一半已损坏，并且正在半心半意地工作... ○ 在NTP 的情况下，它会偏差大约100 到250 ms（稍后描述） ○ 那么，为什么不就时间达成一致呢？</p><p>■ 无吞吐量 ■ TimeStamp Oracle for TiDB 等（稍后介绍）</p></div></div>

## 第 13 页

<figure><a href="/reposts/0293/original.pdf#page=13"><img src="/reposts/0293/slide-13.webp" alt="第 13 页" width="1440" height="810" loading="lazy" /></a></figure>

<div class="bilingual-unit"><section class="jp-original" lang="ja"><p>Spannerとは</p><p>● Googleが開発した大規模分散データベースシステム</p><p>○ 2012年にOSDI論文で発表 ○ Googleのグローバルなサービスのバックエンドとして活用 ● スケーラビリティと強い整合性を両立</p><p>○ シャーディングによる水平スケーリング ○ 複数のデータセンターにまたがる同期レプリケーショ ○ 外部一貫性（External Consistency）の保証 ● 高い可用性と耐障害性</p><p>○ Paxosアルゴリズムによる複製管理 ○ 自動フェイルオーバーとデータ復旧 ● TrueTimeAPIと原子時計</p><p>○ 高精度なタイムスタンプの生成</p></section><div class="parallel-en" lang="en"><p>What is Spanner?</p><p>● Large-scale distributed database system developed by Google</p><p>○ Published in an OSDI paper in 2012 ○ Used as a backend for Google&#x27;s global services ● Achieves both scalability and strong consistency</p><p>○ Horizontal scaling with sharding ○ Synchronous replication across multiple data centers ○ External consistency guarantees ● High availability and fault tolerance</p><p>○ Replication management with Paxos algorithm ○ Automatic failover and data recovery ● TrueTimeAPI and atomic clock</p><p>○ Highly accurate timestamp generation</p></div><div lang="zh-CN"><p>什么是Spanner？</p><p>● Google开发的大型分布式数据库系统</p><p>○ 2012 年发表于 OSDI 论文 ○ 用作 Google 全球服务的后端 ● 兼具可扩展性和强一致性</p><p>○ 通过分片进行水平扩展 ○ 跨多个数据中心的同步复制 ○ 外部一致性保证 ● 高可用性和容错能力</p><p>○ 使用 Paxos 算法进行复制管理 ○ 自动故障转移和数据恢复 ● TrueTimeAPI 和原子钟</p><p>○ 高精度时间戳生成</p></div></div>

## 第 14 页

<figure><a href="/reposts/0293/original.pdf#page=14"><img src="/reposts/0293/slide-14.webp" alt="第 14 页" width="1440" height="810" loading="lazy" /></a></figure>

<div class="bilingual-unit"><section class="jp-original" lang="ja"><p>TrueTimeとTrueTimeAPIってなんだ？</p><p>● TrueTime</p><p>○ 原子時計とGPSをソースにしている</p><p>■ 二系統つかっている理由は故障対策 ○ 各データセンター二原子時計がある ○ マスターマシンと各ノードにあるスレーブデーモンがある ● TrueTimeAPIが提供しているもの</p><p>○ 規定値を超える時刻のズレがあるノードを排除 ○ ノード間で時刻のオフセットの最小値と最大値がわかる</p><p>■ 通常は10ms ○ トランザクション時に最も遅れているノードのオフセットがわかる ○ 最大のオフセットがわかるということは、それだけそのトランザクションがの観測がおくれればよい！</p><p>これは「Commit Wait」</p><p>って言われているよ</p></section><div class="parallel-en" lang="en"><p>What is TrueTime and TrueTimeAPI?</p><p>● TrueTime</p><p>○ Sources are atomic clock and GPS</p><p>■ The reason why two systems are used is for failure prevention. ○ There is a two-atomic clock in each data center. ○ There is a master machine and a slave daemon in each node. ● What TrueTimeAPI provides</p><p>○ Exclude nodes with time offsets that exceed the specified value ○ Know the minimum and maximum time offsets between nodes</p><p>■ Normally 10ms ○ You can find out the offset of the node that is the most delayed at the time of a transaction. ○ Knowing the maximum offset means that you only have to observe that transaction that much later!</p><p>This is &quot;Commit Wait&quot;</p><p>It is said that</p></div><div lang="zh-CN"><p>什么是 TrueTime 和 TrueTimeAPI？</p><p>● TrueTime</p><p>○ 来源为原子钟和 GPS</p><p>■ 使用两个系统的原因是为了防止故障。 ○ 每个数据中心都有一个两个原子钟。 ○ 每个节点都有一个主机和一个从机守护进程。 ● TrueTimeAPI 提供什么</p><p>○ 排除时间偏移超过指定值的节点 ○ 了解节点之间的最小和最大时间偏移</p><p>■ 一般为10ms ○ 可以找出事务发生时延迟最严重的节点的偏移量。 ○ 知道最大偏移量意味着您只需稍后观察该事务即可！</p><p>这是“提交等待”</p><p>据说</p></div></div>

<ul><li><a href="https://static.googleusercontent.com/media/research.google.com/ja//archive/spanner-osdi2012.pdf#page=2.66">https://static.googleusercontent.com/media/research.google.com/ja//archive/spanner-osdi2012.pdf#page=2.66</a></li></ul>

## 第 15 页

<figure><a href="/reposts/0293/original.pdf#page=15"><img src="/reposts/0293/slide-15.webp" alt="第 15 页" width="1440" height="810" loading="lazy" /></a></figure>

<div class="bilingual-unit"><section class="jp-original" lang="ja"><p>TrueTimeとTrueTimeAPIってなんだ？</p></section><div class="parallel-en" lang="en"><p>What is TrueTime and TrueTimeAPI?</p></div><div lang="zh-CN"><p>什么是 TrueTime 和 TrueTimeAPI？</p></div></div>

<p class="parallel-en" lang="en">The diagram shows the client writing X=100, the local clocks of three nodes, and the commit wait before acknowledgment. Two horizontal lines indicate real time against which the local clock readings can be compared.</p><p lang="zh-CN">时序图展示客户端写入 X=100、三个节点各自的本地时钟，以及在返回确认前的 commit wait。图中两条横线给出真实时间，本地时钟读数分布在它们前后。</p>

## 第 16 页

<figure><a href="/reposts/0293/original.pdf#page=16"><img src="/reposts/0293/slide-16.webp" alt="第 16 页" width="1440" height="810" loading="lazy" /></a></figure>

<div class="bilingual-unit"><section class="jp-original" lang="ja"><p>Spannerは高精度クロックでなにをしているのか？</p><p>● 原子時計を用いても時刻のずれは起きる ● ではなぜ高精度クロックを使っているのか？ ● 例えばノード間の最大のオフセットを1時間にしてみる</p><p>○ トランザクションの値が1時間後にならないと読めない</p><p>■ これでは現代のデータベースとして使い物にならない ● 高精度クロックはパフォーマンスのため</p><p>○ トランザクション一つ一つのレイテンシー ○ 並列トランザクションのスループット ● 理論上は高精度クロックは必須ではない</p><p>○ ノード間の最大のオフセットがわかりその分を待機すること ○ 規定値を超える時刻のずれのあるノードの排除する</p></section><div class="parallel-en" lang="en"><p>What does Spanner do with its high-precision clock?</p><p>● Even when using an atomic clock, time lag occurs ● So why are we using a high-precision clock? ● For example, try setting the maximum offset between nodes to 1 hour.</p><p>○ Transaction values cannot be read until 1 hour later</p><p>■ This makes it unusable as a modern database ● High-precision clock is for performance</p><p>○ Latency of each transaction ○ Throughput of parallel transactions ● In theory, a high-precision clock is not essential</p><p>○ Know the maximum offset between nodes and wait for that amount. ○ Eliminate nodes with time differences that exceed the specified value.</p></div><div lang="zh-CN"><p>Spanner 的高精度时钟有什么用途？</p><p>● 即使使用原子钟也会出现时滞。 ● 那么为什么要使用高精度时钟呢？ ● 例如，尝试将节点之间的最大偏移设置为1 小时。</p><p>○ 1小时后才能读取事务值</p><p>■ 这使得它无法用作现代数据库 ● 高精度时钟是为了性能</p><p>○ 每个事务的延迟 ○ 并行事务的吞吐量 ● 理论上，高精度时钟不是必需的</p><p>○ 了解节点之间的最大偏移量并等待该数量。 ○ 剔除时间差超过指定值的节点。</p></div></div>

## 第 17 页

<figure><a href="/reposts/0293/original.pdf#page=17"><img src="/reposts/0293/slide-17.webp" alt="第 17 页" width="1440" height="810" loading="lazy" /></a></figure>

<div class="bilingual-unit"><section class="jp-original" lang="ja"><p>Spanner Cloneとは</p><p>● 理論上は高精度クロックは必須ではない</p><p>○ ノード間の最大のオフセットがわかりその分を待機すること ○ 規定値を超える時刻のずれのあるノードの排除する</p><p>そこでSpanner Cloneの登場</p></section><div class="parallel-en" lang="en"><p>What is a Spanner-like system?</p><p>● In theory, a high-precision clock is not essential.</p><p>○ Know the maximum offset between nodes and wait for that amount. ○ Eliminate nodes with time differences that exceed the specified value.</p><p>That&#x27;s where Spanner-like system comes in.</p></div><div lang="zh-CN"><p>什么是类 Spanner 系统？</p><p>● 理论上，高精度时钟不是必需的。</p><p>○ 了解节点之间的最大偏移量并等待该数量。 ○ 剔除时间差超过指定值的节点。</p><p>这就是类 Spanner 系统的用武之地。</p></div></div>

## 第 18 页

<figure><a href="/reposts/0293/original.pdf#page=18"><img src="/reposts/0293/slide-18.webp" alt="第 18 页" width="1440" height="810" loading="lazy" /></a></figure>

<div class="bilingual-unit"><section class="jp-original" lang="ja"><p>Spanner Cloneとは</p><p>● Spanner論文を元に実装されたソースコードが公開されたデータベース</p><p>○ CockroachDB ○ TiDB(TiKV) ○ YugaByteDB ● 原子時計を使わない時刻同期手法の採用</p><p>○ NTPを用いた時刻同期 ○ 現実的な時計精度での動作 ● 時計誤差を考慮したアルゴリズムの工夫</p><p>○ トランザクションのタイムスタンプ管理 ○ 最新の研究ではNTPでも1msほどの誤差にできるらしい</p></section><div class="parallel-en" lang="en"><p>What is a Spanner-like system?</p><p>● A database where the source code implemented based on the Spanner paper has been made public.</p><p>○ CockroachDB ○ TiDB(TiKV) ○ YugaByteDB ● Adoption of time synchronization method that does not use an atomic clock</p><p>○ Time synchronization using NTP ○ Operation with realistic clock accuracy ● Devising algorithms that take clock errors into account</p><p>○ Transaction timestamp management ○ The latest research suggests that even NTP can achieve an error of about 1 ms.</p></div><div lang="zh-CN"><p>什么是类 Spanner 系统？</p><p>● 公开了基于Spanner论文实现的源代码的数据库。</p><p>○ CockroachDB ○ TiDB(TiKV) ○ YugaByteDB ● 采用不使用原子钟的时间同步方法</p><p>○ 使用 NTP 进行时间同步 ○ 具有实际时钟精度的操作 ● 设计考虑时钟误差的算法</p><p>○ 事务时间戳管理 ○ 最新研究表明，即使是 NTP，也能实现约 1 毫秒的误差。</p></div></div>

<ul><li><a href="https://www.usenix.org/system/files/conference/nsdi18/nsdi18-geng.pdf">https://www.usenix.org/system/files/conference/nsdi18/nsdi18-geng.pdf</a></li></ul>

## 第 19 页

<figure><a href="/reposts/0293/original.pdf#page=19"><img src="/reposts/0293/slide-19.webp" alt="第 19 页" width="1440" height="810" loading="lazy" /></a></figure>

<div class="bilingual-unit"><section class="jp-original" lang="ja"><p>Spanner Cloneとは</p><p>ものによってはオープンソースソフトウェアライセンス</p><p>ではないものもあるよ！</p><p>● Spanner論文を元に実装されたソースコードが公開されたデータベース</p><p>○ CockroachDB ○ TiDB(TiKV) ○ YugaByteDB ● 原子時計を使わない時刻同期手法の採用</p><p>○ NTPを用いた時刻同期 ○ 現実的な時計精度での動作 ● 時計誤差を考慮したアルゴリズムの工夫</p><p>○ トランザクションのタイムスタンプ管理 ○ 最新の研究ではNTPでも1msほどの誤差にできるらしい</p><p>今度読みます</p></section><div class="parallel-en" lang="en"><p>What is a Spanner-like system?</p><p>Some open source software licenses</p><p>Some things are not!</p><p>● A database where the source code implemented based on the Spanner paper has been made public.</p><p>○ CockroachDB ○ TiDB(TiKV) ○ YugaByteDB ● Adoption of time synchronization method that does not use an atomic clock</p><p>○ Time synchronization using NTP ○ Operation with realistic clock accuracy ● Devising algorithms that take clock errors into account</p><p>○ Transaction timestamp management ○ The latest research suggests that even NTP can achieve an error of about 1 ms.</p><p>I&#x27;ll read it next time</p></div><div lang="zh-CN"><p>什么是类 Spanner 系统？</p><p>一些开源软件许可证</p><p>有些东西不是！</p><p>● 公开了基于Spanner论文实现的源代码的数据库。</p><p>○ CockroachDB ○ TiDB(TiKV) ○ YugaByteDB ● 采用不使用原子钟的时间同步方法</p><p>○ 使用 NTP 进行时间同步 ○ 具有实际时钟精度的操作 ● 设计考虑时钟误差的算法</p><p>○ 事务时间戳管理 ○ 最新研究表明，即使是 NTP，也能实现约 1 毫秒的误差。</p><p>我下次再读</p></div></div>

<ul><li><a href="https://www.usenix.org/system/files/conference/nsdi18/nsdi18-geng.pdf">https://www.usenix.org/system/files/conference/nsdi18/nsdi18-geng.pdf</a></li></ul>

## 第 20 页

<figure><a href="/reposts/0293/original.pdf#page=20"><img src="/reposts/0293/slide-20.webp" alt="第 20 页" width="1440" height="810" loading="lazy" /></a></figure>

<div class="bilingual-unit"><section class="jp-original" lang="ja"><p>CockroachDBの場合</p><p>● Spannerとは違いNTPを用いる</p><p>○ （より正確には NTPと論理クロックの混合） ○ これはノード間の時刻の揺らぎが100~250msほどになる ● Spannerとは違いREAD時に待機することがある</p><p>○ 複数ノードにまたがるトランザクション中競合するデータがあるとき ○ commit timestamp + maximum clock offset</p><p>■ （bootjp注:どうやって競合を検知しているのかはまだわかっていない...） ○ “トランザクションが暫定コミット タイムスタンプよりも低いタイムスタンプの値を検出した場合、読み取り中にその値を監視し、書き込み中に高い方のタイムスタンプの値を上書きします”引用元:</p><p>■ （トランザクション開始前にpre commit したTimestampをみてるのかな？） ■ https://www.cockroachlabs.com/blog/living-without-atomic-clocks/ ○ つまり最悪の場合で 250msが乗る</p></section><div class="parallel-en" lang="en"><p>For CockroachDB</p><p>● Uses NTP unlike Spanner</p><p>○ (More precisely, a mixture of NTP and logical clock) ○ This causes time fluctuations between nodes of about 100 to 250 ms. ● Unlike Spanner, there may be a wait during READ.</p><p>○ When there is conflicting data during a transaction spanning multiple nodes ○ commit timestamp + maximum clock offset</p><p>■ (bootjp note: I still don&#x27;t know how it detects conflicts...) ○ “If a transaction detects a timestamp value lower than the interim commit timestamp, it monitors that value while reading and overwrites the higher timestamp value while writing” Source:</p><p>■ (Are you looking at the pre-committed Timestamp before the transaction starts?) ■ https://www.cockroachlabs.com/blog/living-without-atomic-clocks/ ○ In other words, it takes 250ms in the worst case</p></div><div lang="zh-CN"><p>对于 CockroachDB</p><p>● 与Spanner 不同，使用NTP</p><p>○ （更准确地说，NTP 和逻辑时钟的混合） ○ 这会导致节点之间约 100 到 250 毫秒的时间波动。 ● 与Spanner 不同，READ 期间可能会有等待。</p><p>○ 当跨多个节点的事务期间存在数据冲突时 ○ 提交时间戳 + 最大时钟偏移</p><p>■（bootjp 注意：我仍然不知道它如何检测冲突...） ○“如果事务检测到低于临时提交时间戳的时间戳值，它会在读取时监视该值，并在写入时覆盖较高的时间戳值”来源：</p><p>■ （您是否在事务开始前查看预先提交的时间戳？） ■ https://www.cockroachlabs.com/blog/living-without-atomic-clocks/ ○ 换句话说，最坏情况下需要 250ms</p></div></div>

<ul><li><a href="https://www.cockroachlabs.com/glossary/distributed-db/hybrid-logical-clock-hlc-timestamps/">https://www.cockroachlabs.com/glossary/distributed-db/hybrid-logical-clock-hlc-timestamps/</a></li><li><a href="https://www.cockroachlabs.com/blog/living-without-atomic-clocks/">https://www.cockroachlabs.com/blog/living-without-atomic-clocks/</a></li></ul>

## 第 21 页

<figure><a href="/reposts/0293/original.pdf#page=21"><img src="/reposts/0293/slide-21.webp" alt="第 21 页" width="1440" height="810" loading="lazy" /></a></figure>

<div class="bilingual-unit"><section class="jp-original" lang="ja"><p>TiDB(TiKV)の場合</p><p>● Percolator論文をさらに最適化した Optimized Parcolator ● Placement Driver(PD)というコンポーネントがある ● Timestamp Oracle を用いた外部一貫性</p><p>○ PDでetcd（のRaft）による合意された値</p><p>■ 増加しか許さない一貫したtimestamp（後述）</p><p>● =&gt; 巻き戻ることが無い ○ トランザクション時にPDに問い合わせをしTimestampを払い出してもらう ○ この時刻をベースにイベントを順序付けをしている</p></section><div class="parallel-en" lang="en"><p>For TiDB (TiKV)</p><p>● Optimized Percolator, which is a further optimization of the Percolator paper ● There is a component called Placement Driver (PD) ● External consistency using Timestamp Oracle</p><p>○ Agreed value by etcd (Raft) in PD</p><p>■ Consistent timestamp that only allows increment (described later)</p><p>● =&gt; There is no rewinding ○ At the time of a transaction, the PD is contacted and a Timestamp is issued. ○ Events are ordered based on this time.</p></div><div lang="zh-CN"><p>对于 TiDB（TiKV）</p><p>● 优化后的 Percolator，这是对 Percolator 论文的进一步优化 ● 有一个名为 Placement Driver (PD) 的组件 ● 使用 Timestamp Oracle 实现外部一致性</p><p>○ PD中etcd（Raft）约定的值</p><p>■ 一致的时间戳，只允许增量（稍后介绍）</p><p>● =&gt; 没有回滚 ○ 在事务时，会联系 PD 并发出时间戳。 ○ 活动按照这个时间排序。</p></div></div>

<ul><li><a href="https://tikv.org/deep-dive/distributed-transaction/optimized-percolator/">https://tikv.org/deep-dive/distributed-transaction/optimized-percolator/</a></li></ul>

## 第 22 页

<figure><a href="/reposts/0293/original.pdf#page=22"><img src="/reposts/0293/slide-22.webp" alt="第 22 页" width="1440" height="810" loading="lazy" /></a></figure>

<div class="bilingual-unit"><section class="jp-original" lang="ja"><p>TiDBの場合</p><p>● TiDB</p><p>○ Percolator論文をさらに最適化したTimestamp Oracle</p><p>■ etcd（のRaft）による合意された値</p><p>https://docs.pingcap.com/tidb/stable/tso</p></section><div class="parallel-en" lang="en"><p>For TiDB</p><p>● TiDB</p><p>○ Timestamp Oracle, which further optimized the Percolator paper</p><p>■ Agreed value by etcd (Raft)</p><p>https://docs.pingcap.com/tidb/stable/tso</p></div><div lang="zh-CN"><p>对于 TiDB</p><p>● TiDB</p><p>○ Timestamp Oracle，进一步优化了Percolator论文</p><p>■ etcd (Raft) 约定的值</p><p>https://docs.pingcap.com/tidb/stable/tso</p></div></div>

<ul><li><a href="https://docs.pingcap.com/tidb/stable/tso">https://docs.pingcap.com/tidb/stable/tso</a></li></ul>

## 第 23 页

<figure><a href="/reposts/0293/original.pdf#page=23"><img src="/reposts/0293/slide-23.webp" alt="第 23 页" width="1440" height="810" loading="lazy" /></a></figure>

<div class="bilingual-unit"><section class="jp-original" lang="ja"><p>Spanner Cloneが原子時計を不要とできた理由</p><p>● Spanner論文のTrueTimeの肝には原子時計は必須ではない</p><p>a. もっとも時刻がおくれているノードのオフセットがわかること b. Commit Wait で(a)の分だけ待機すること c. 規定値以上時刻がおくれたノードを排除すること</p></section><div class="parallel-en" lang="en"><p>Why Spanner-like system could eliminate the need for an atomic clock</p><p>● Atomic clocks are not essential to TrueTime in the Spanner paper.</p><p>a. Knowing the offset of the node with the longest time delay b. Waiting for (a) with Commit Wait c. Eliminating nodes whose time has been delayed by more than a specified value</p></div><div lang="zh-CN"><p>为什么类 Spanner 系统可以消除对原子钟的需求</p><p>● 在Spanner 论文中，原子钟对于TrueTime 来说并不是必需的。</p><p>a.已知时延最长的节点的偏移量 b．使用 Commit Wait 等待 (a) c．剔除时间延迟超过指定值的节点</p></div></div>

## 第 24 页

<figure><a href="/reposts/0293/original.pdf#page=24"><img src="/reposts/0293/slide-24.webp" alt="第 24 页" width="1440" height="810" loading="lazy" /></a></figure>

<div class="bilingual-unit"><section class="jp-original" lang="ja"><p>Spanner Cloneが原子時計を不要とできた理由</p><p>● Spanner論文のTrueTimeの肝には原子時計は必須ではない</p><p>a. もっとも時刻がおくれているノードのオフセットがわかること b. Commit Wait で(a)の分だけ待機すること c. 規定値以上時刻がおくれたノードを排除すること</p><p>あまりにずれているノードがいると、</p><p>あまりにずれているノードがいると、</p><p>その分待機するためパフォーマンス上問題になるのでキッ</p><p>その分待機するためパフォーマンス上問題になるのでキッ</p><p>クするよ</p><p>最も遅いノードのオフセットに合わせてあげることで、都度時刻を合意しなくても一貫性を維持するよ</p><p>クするよ最もタイムスタンプが小さいノードと大きいノードのオフセットを出すよ。 この区間はどこかで書き込みをしても、不確実な時間になるよ</p></section><div class="parallel-en" lang="en"><p>Why Spanner-like system could eliminate the need for an atomic clock</p><p>● Atomic clocks are not essential to TrueTime in the Spanner paper.</p><p>a. Knowing the offset of the node with the longest time delay b. Waiting for (a) with Commit Wait c. Eliminating nodes whose time has been delayed by more than a specified value</p><p>If there is a node that is too far off,</p><p>If there is a node that is too far off,</p><p>This will cause a performance problem as it will wait for that amount of time.</p><p>This will cause a performance problem as it will wait for that amount of time.</p><p>I&#x27;ll click</p><p>By matching the offset of the slowest node, consistency can be maintained without having to agree on the time each time.</p><p>Click here to find the offset of the node with the smallest timestamp and the node with the largest timestamp. Even if you write somewhere in this section, it will be an uncertain time.</p></div><div lang="zh-CN"><p>为什么类 Spanner 系统可以消除对原子钟的需求</p><p>● 在Spanner 论文中，原子钟对于TrueTime 来说并不是必需的。</p><p>a.已知时延最长的节点的偏移量 b．使用 Commit Wait 等待 (a) c．剔除时间延迟超过指定值的节点</p><p>如果有一个节点距离太远，</p><p>如果有一个节点距离太远，</p><p>这将导致性能问题，因为它将等待该时间。</p><p>这将导致性能问题，因为它将等待该时间。</p><p>我会点击</p><p>通过匹配最慢节点的偏移量，可以保持一致性，而不必每次都就时间达成一致。</p><p>单击此处查找时间戳最小的节点和时间戳最大的节点的偏移量。即使你在本节的某个地方写下，那也将是一个不确定的时间。</p></div></div>

## 第 25 页

<figure><a href="/reposts/0293/original.pdf#page=25"><img src="/reposts/0293/slide-25.webp" alt="第 25 页" width="1440" height="810" loading="lazy" /></a></figure>

<div class="bilingual-unit"><section class="jp-original" lang="ja"><p>まとめ</p><p>● Spannerは最も遅いノードのオフセット分トランザクションが読めない ● CockroachDBは読み取り時に、競合を検知するとオフセット分待機することがある ● TiDBはPercolator論文を最適化したTimestamp Oracleを用いている</p></section><div class="parallel-en" lang="en"><p>Summary</p><p>● Spanner cannot read the transaction for the offset of the slowest node ● CockroachDB may wait for the offset if it detects a conflict when reading ● TiDB uses Timestamp Oracle, which is an optimization of the Percolator paper.</p></div><div lang="zh-CN"><p>总结</p><p>● Spanner 无法读取最慢节点偏移量的事务 ● CockroachDB 如果读取时检测到冲突，可能会等待偏移量 ● TiDB 使用 Timestamp Oracle，这是 Percolator 论文的优化。</p></div></div>

## 第 26 页

<figure><a href="/reposts/0293/original.pdf#page=26"><img src="/reposts/0293/slide-26.webp" alt="第 26 页" width="1440" height="810" loading="lazy" /></a></figure>

<div class="bilingual-unit"><section class="jp-original" lang="ja"><p>出典</p><p>● Spanner: Google’s Globally-Distributed Database</p><p>○ https://static.googleusercontent.com/media/research.google.com/ja//arch ive/spanner-osdi2012.pdf ● Spanner #ポエム - Qiita</p><p>○ https://qiita.com/kumagi/items/7dbb0e2a76484f6c522b ● Living without atomic clocks: Where CockroachDB and Spanner diverge</p><p>○ https://www.cockroachlabs.com/blog/living-without-atomic-clocks/ ● TiKV | Optimized Percolator</p><p>○ https://tikv.org/deep-dive/distributed-transaction/optimized-percolator / ● TimeStamp Oracle (TSO) in TiDB</p><p>○ https://docs.pingcap.com/tidb/stable/tso ● Hybrid Logical Clock (HLC) Timestamp</p><p>○ https://www.cockroachlabs.com/glossary/distributed-db/hybrid-logical-cl ock-hlc-timestamps/</p></section><div class="parallel-en" lang="en"><p>Source</p><p>● Spanner: Google’s Globally-Distributed Database</p><p>○ https://static.googleusercontent.com/media/research.google.com/ja//archive/spanner-osdi2012.pdf ● Spanner #Poem - Qiita</p><p>○ https://qiita.com/kumagi/items/7dbb0e2a76484f6c522b ● Living without atomic clocks: Where CockroachDB and Spanner diverge</p><p>○ https://www.cockroachlabs.com/blog/living-without-atomic-clocks/ ● TiKV | Optimized Percolator</p><p>○ https://tikv.org/deep-dive/distributed-transaction/optimized-percolator / ● TimeStamp Oracle (TSO) in TiDB</p><p>○ https://docs.pingcap.com/tidb/stable/tso ● Hybrid Logical Clock (HLC) Timestamp</p><p>○ https://www.cockroachlabs.com/glossary/distributed-db/hybrid-logical-cl ock-hlc-timestamps/</p></div><div lang="zh-CN"><p>资料来源</p><p>● Spanner：Google 的全球分布式数据库</p><p>○ https://static.googleusercontent.com/media/research.google.com/ja//archive/spanner-osdi2012.pdf ● Spanner #Poem - Qiita</p><p>○ https://qiita.com/kumagi/items/7dbb0e2a76484f6c522b ● Living without atomic clocks: Where CockroachDB and Spanner diverge</p><p>○ https://www.cockroachlabs.com/blog/living-without-atomic-clocks/ ● TiKV | Optimized Percolator</p><p>○ https://tikv.org/deep-dive/distributed-transaction/optimized-percolator / ● TimeStamp Oracle (TSO) in TiDB</p><p>○ https://docs.pingcap.com/tidb/stable/tso ● Hybrid Logical Clock (HLC) Timestamp</p><p>○ https://www.cockroachlabs.com/glossary/distributed-db/hybrid-logical-cl ock-hlc-timestamps/</p></div></div>

<ul><li><a href="https://static.googleusercontent.com/media/research.google.com/ja//archive/spanner-osdi2012.pdf">https://static.googleusercontent.com/media/research.google.com/ja//archive/spanner-osdi2012.pdf</a></li><li><a href="https://qiita.com/kumagi/items/7dbb0e2a76484f6c522b">https://qiita.com/kumagi/items/7dbb0e2a76484f6c522b</a></li><li><a href="https://www.cockroachlabs.com/blog/living-without-atomic-clocks/">https://www.cockroachlabs.com/blog/living-without-atomic-clocks/</a></li><li><a href="https://tikv.org/deep-dive/distributed-transaction/optimized-percolator/">https://tikv.org/deep-dive/distributed-transaction/optimized-percolator/</a></li><li><a href="https://docs.pingcap.com/tidb/stable/tso">https://docs.pingcap.com/tidb/stable/tso</a></li><li><a href="https://www.cockroachlabs.com/glossary/distributed-db/hybrid-logical-clock-hlc-timestamps/">https://www.cockroachlabs.com/glossary/distributed-db/hybrid-logical-clock-hlc-timestamps/</a></li></ul>

## 第 27 页

<figure><a href="/reposts/0293/original.pdf#page=27"><img src="/reposts/0293/slide-27.webp" alt="第 27 页" width="1440" height="810" loading="lazy" /></a></figure>

<div class="bilingual-unit"><section class="jp-original" lang="ja"><p>質疑応答</p></section><div class="parallel-en" lang="en"><p>Q&amp;A</p></div><div lang="zh-CN"><p>问答</p></div></div>
