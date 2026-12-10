---
author: "bootjp（上田義明）"
pubDatetime: 2026-12-10T06:13:41+00:00
timezone: "UTC"
title: "etcd 采用奇数个成员，是为了防止脑裂吗？"
contentType: "repost"
area: "distributed-systems"
lang: "zh-CN"
draft: false
featured: false
tags: ["转载", "bootjp", "分布式系统", "数据库"]
description: "从投票、选主、提交和网络分区区分一致性安全与故障容忍。"
bilingual: true
---

<aside class="source-note">

- bootjp（上田義明） · [etcd を奇数台にする理由は「スプリットブレイン対策」なのか](https://bootjp.me/2026/07/05/etcd_%E3%82%92%E5%A5%87%E6%95%B0%E5%8F%B0%E3%81%AB%E3%81%99%E3%82%8B%E7%90%86%E7%94%B1%E3%81%AF%E3%80%8C%E3%82%B9%E3%83%97%E3%83%AA%E3%83%83%E3%83%88%E3%83%96%E3%83%AC%E3%82%A4%E3%83%B3%E5%AF%BE%E7%AD%96%E3%80%8D) · 2026-07-05

</aside>

<link rel="stylesheet" href="/reposts/bootjp-editions.css" />

<fieldset class="bootjp-editions"><legend>对照语言</legend><label><input id="bootjp-en" type="radio" name="bootjp-reading" checked /> English＋中文</label> <label><input id="bootjp-ja" type="radio" name="bootjp-reading" /> 日本語＋中文</label></fieldset>

<div class="bilingual-unit"><section class="jp-original" lang="ja"><p>etcd の構成について調べると、「スプリットブレインを防ぐために奇数台にする」と説明されることがあります。</p></section><div class="parallel-en" lang="en"><p>When researching the etcd configuration, you may find that it is explained as ``an odd number of devices to prevent split brain.&#x27;&#x27;</p></div><div lang="zh-CN"><p>查阅 etcd 的集群配置时，有时会看到这样的解释：“为了防止脑裂，成员数要取奇数。”</p></div></div>

<div class="bilingual-unit"><section class="jp-original" lang="ja"><p>この説明は、運用上の結論だけを短く言うなら理解できます。</p></section><div class="parallel-en" lang="en"><p>This explanation is understandable if we keep the operational conclusion short.</p></div><div lang="zh-CN"><p>作为一句简短的运维建议，这样说不难理解。</p></div></div>

<div class="bilingual-unit"><section class="jp-original" lang="ja"><p>etcd では奇数台構成が推奨されます。</p></section><div class="parallel-en" lang="en"><p>For etcd, an odd number of devices is recommended.</p></div><div lang="zh-CN"><p>etcd 确实建议采用奇数个成员。</p></div></div>

<div class="bilingual-unit"><section class="jp-original" lang="ja"><p>また、etcd が使う Raft は、矛盾する状態が複数の分断側でコミットされることを避けるように設計されています。</p></section><div class="parallel-en" lang="en"><p>Also, the Raft used by etcd is designed to avoid committing inconsistent state on multiple sides of the partition.</p></div><div lang="zh-CN"><p>etcd 使用的 Raft 协议也确实经过专门设计，避免网络分区的多方各自提交彼此冲突的状态。</p></div></div>

<div class="bilingual-unit"><section class="jp-original" lang="ja"><p>そのため、入門記事や運用記事で「スプリットブレインを避けるために奇数台にする」と短く説明されること自体は自然です。</p></section><div class="parallel-en" lang="en"><p>Therefore, it is natural that introductory articles and operational articles briefly explain that ``use an odd number of devices to avoid split brain.&#x27;&#x27;</p></div><div lang="zh-CN"><p>所以，入门文章或运维指南把这条建议简写成“用奇数个成员来避免脑裂”，很自然。</p></div></div>

<div class="bilingual-unit"><section class="jp-original" lang="ja"><p>ただし、この説明をそのまま Raft の仕組みとして読むと、奇数台構成と quorum の役割を取り違えやすくなります。</p></section><div class="parallel-en" lang="en"><p>However, if you read this explanation as just how Raft works, it is easy to confuse the odd number configuration and the role of quorum.</p></div><div lang="zh-CN"><p>但要用这句话解释 Raft 的工作机制，就容易混淆奇数成员配置与法定多数（quorum）各自的作用。</p></div></div>

<div class="bilingual-unit"><section class="jp-original" lang="ja"><p>この記事は、既存の記事を否定するためのものではありません。</p></section><div class="parallel-en" lang="en"><p>This article is not intended to negate existing articles.</p></div><div lang="zh-CN"><p>本文无意否定已有的文章。</p></div></div>

<div class="bilingual-unit"><section class="jp-original" lang="ja"><p>むしろ、既存の記事が伝えている「etcd では quorum が重要であり、奇数台構成が推奨される」という実用上の結論を前提に、その理由を Raft の動作に沿って少し精密化するものです。</p></section><div class="parallel-en" lang="en"><p>Rather, it is based on the practical conclusion that the existing article conveys that ``quorum is important in etcD, and an odd number of devices is recommended,&#x27;&#x27; and the reason for this is slightly refined in line with Raft&#x27;s behavior.</p></div><div lang="zh-CN"><p>我接受那些文章给出的运维结论：法定多数对 etcd 至关重要，成员数宜取奇数。下面想结合 Raft 的实际行为，把原因说得更准确些。</p></div></div>

<div class="bilingual-unit"><section class="jp-original" lang="ja"><p>より正確には、次のように整理できます。</p></section><div class="parallel-en" lang="en"><p>More precisely, it can be organized as follows:</p></div><div lang="zh-CN"><p>可以这样概括。</p></div></div>

<blockquote>

<div class="bilingual-unit"><section class="jp-original" lang="ja"><p>etcd / Raft でスプリットブレイン不整合を防ぐ直接の仕組みは、奇数台構成ではなく、Raft の多数派に基づくリーダー選出とコミットの規則である。etcd の文書では、この多数派を quorum と呼ぶ。奇数台構成が推奨される主な理由は、障害許容性、quorum 効率、コスト効率、ネットワーク分断時の可用性にある。</p></section><div class="parallel-en" lang="en"><p>The direct mechanism to prevent split-brain inconsistency in etcd/Raft is the leader election and commit rule based on the Raft majority, rather than the odd number of configurations. In the etcd documentation, this majority is called a quorum. The main reasons why an odd number configuration is recommended are fault tolerance, quorum efficiency, cost efficiency, and availability during network partitions.</p></div><div lang="zh-CN"><p>在 etcd / Raft 中，直接防止脑裂导致数据不一致的是基于多数票的选主和提交规则。etcd 文档把这个多数称为 quorum。采用奇数个成员，主要出于容错效率、形成法定多数的开销、成本以及网络分区期间的可用性考虑。</p></div></div>

</blockquote>

## 已有文章指出了什么

<p><span class="jp-original" lang="ja">既存記事が伝えている重要な点</span><span class="parallel-en" lang="en">Important points conveyed by existing articles</span></p>

<div class="bilingual-unit"><section class="jp-original" lang="ja"><p>たとえば、次の記事では、etcd のノード数や quorum がスプリットブレイン防止と結びつけて説明されています。</p></section><div class="parallel-en" lang="en"><p>For example, the following article links etcd&#x27;s node count and quorum to split-brain prevention.</p></div><div lang="zh-CN"><p>例如，以下两篇文章都把 etcd 的节点数量和法定多数与预防脑裂联系起来。</p></div></div>

<ul>

<li>

<div class="bilingual-unit"><section class="jp-original" lang="ja"><p><a href="https://www.creationline.com/tech-blog/cloudnative/docker/36883">Kubernetes での etcd について知りたいと思っていたことすべて（聞けなかったこと） - Creationline</a></p></section><div class="parallel-en" lang="en"><p><a href="https://www.creationline.com/tech-blog/cloudnative/docker/36883"> Everything you wanted to know (and didn&#x27;t ask) about etcd in Kubernetes - Creationline </a></p></div><div lang="zh-CN"><p><a href="https://www.creationline.com/tech-blog/cloudnative/docker/36883">关于 Kubernetes 中的 etcd，你想知道却没问出口的那些事 — Creationline</a></p></div></div>

</li>

<li>

<div class="bilingual-unit"><section class="jp-original" lang="ja"><p><a href="https://www.sysdig.com/jp/blog/monitor-etcd">etcdを監視する方法 - Sysdig</a></p></section><div class="parallel-en" lang="en"><p>How to monitor <a href="https://www.sysdig.com/jp/blog/monitor-etcd"> etcd - Sysdig </a></p></div><div lang="zh-CN"><p><a href="https://www.sysdig.com/jp/blog/monitor-etcd">如何监控 etcd — Sysdig</a></p></div></div>

</li>

</ul>

<div class="bilingual-unit"><section class="jp-original" lang="ja"><p>これらの記事は、etcd の構成を考えるうえで重要な点を説明しています。</p></section><div class="parallel-en" lang="en"><p>These articles explain important points when considering etcd configuration.</p></div><div lang="zh-CN"><p>这些文章讲到了规划 etcd 集群时几个重要的问题。</p></div></div>

<div class="bilingual-unit"><section class="jp-original" lang="ja"><p>quorum が必要であること、etcd で奇数台構成が推奨されること、3 台、4 台、5 台における quorum と障害許容性の関係は、いずれも etcd の説明と整合しています。</p></section><div class="parallel-en" lang="en"><p>The fact that quorum is required, that etcd recommends an odd number of devices, and the relationship between quorum and fault tolerance for 3, 4, and 5 devices are all consistent with the explanation of etcd.</p></div><div lang="zh-CN"><p>集群需要法定多数，etcd 推荐奇数个成员，三、四、五节点配置各有相应的多数门槛和容错能力。这些都符合 etcd 文档的说明。</p></div></div>

<div class="bilingual-unit"><section class="jp-original" lang="ja"><p>特に、運用者に対して「etcd は多数派を必要とするため、3 台や 5 台のような奇数台で構成するのが基本」と伝えることは実用上重要です。</p></section><div class="parallel-en" lang="en"><p>In particular, it is practically important to tell the operator that ``etcd requires a majority, so it is basically configured with an odd number of devices, such as 3 or 5.&#x27;&#x27;</p></div><div lang="zh-CN"><p>特别是对运维人员，知道“etcd 需要多数成员响应，所以通常部署三个或五个成员”很有实际价值。</p></div></div>

<div class="bilingual-unit"><section class="jp-original" lang="ja"><p>この記事で補足したいのは、その運用上の結論ではありません。</p></section><div class="parallel-en" lang="en"><p>What I would like to add to this article is not its operational conclusion.</p></div><div lang="zh-CN"><p>我想补充的是这条建议背后的理由。</p></div></div>

<div class="bilingual-unit"><section class="jp-original" lang="ja"><p>補足したいのは、「スプリットブレイン不整合を直接防いでいる仕組みは何か」という点です。</p></section><div class="parallel-en" lang="en"><p>What I would like to add is, ``What is the mechanism that directly prevents split brain misalignment?&#x27;&#x27;</p></div><div lang="zh-CN"><p>究竟是什么机制直接阻止了脑裂导致的不一致？</p></div></div>

<div class="bilingual-unit"><section class="jp-original" lang="ja"><p>「奇数台だからスプリットブレインを防げる」と読むと、奇数台構成そのものが安全性の直接の仕組みであるように見えます。</p></section><div class="parallel-en" lang="en"><p>When we read that ``split brain can be prevented because of the odd number of devices,&#x27;&#x27; it seems that the odd number of devices itself is a direct safety mechanism.</p></div><div lang="zh-CN"><p>如果把它理解成“只要节点数为奇数就能防止脑裂”，听起来似乎是奇数本身提供了安全性。</p></div></div>

<div class="bilingual-unit"><section class="jp-original" lang="ja"><p>しかし、Raft の観点では、スプリットブレイン不整合を防ぐ直接の仕組みは majority quorum です。</p></section><div class="parallel-en" lang="en"><p>However, from Raft&#x27;s perspective, the direct mechanism to prevent split-brain misalignment is majority quorum.</p></div><div lang="zh-CN"><p>从 Raft 协议看，直接起作用的是多数派法定人数。</p></div></div>

## 脑裂导致的不一致

<p><span class="jp-original" lang="ja">スプリットブレイン不整合</span><span class="parallel-en" lang="en">split brain mismatch</span></p>

<div class="bilingual-unit"><section class="jp-original" lang="ja"><p>ここでいうスプリットブレインは、単なるネットワーク分断ではありません。</p></section><div class="parallel-en" lang="en"><p>The split brain referred to here is not just a network partition.</p></div><div lang="zh-CN"><p>这里所说的脑裂有特定含义，需要与单纯的网络分区区分开来。</p></div></div>

<div class="bilingual-unit"><section class="jp-original" lang="ja"><p>ネットワーク分断は現実に起きます。</p></section><div class="parallel-en" lang="en"><p>Network fragmentation is real.</p></div><div lang="zh-CN"><p>现实中网络确实会发生分区。</p></div></div>

<div class="bilingual-unit"><section class="jp-original" lang="ja"><p>Raft や etcd は、ネットワーク分断そのものを防ぐわけではありません。</p></section><div class="parallel-en" lang="en"><p>Raft and etcd do not prevent network partitions themselves.</p></div><div lang="zh-CN"><p>Raft 和 etcd 都无法阻止网络本身发生分区。</p></div></div>

<div class="bilingual-unit"><section class="jp-original" lang="ja"><p>問題になるのは、複数の分断されたグループが、それぞれ正当なクラスタとして矛盾する書き込みをコミットし続ける状態です。</p></section><div class="parallel-en" lang="en"><p>The problem is when multiple separate groups continue to commit conflicting writes as legitimate clusters.</p></div><div lang="zh-CN"><p>真正危险的情况是：彼此隔离的几组节点都把自己当成有效集群，并持续提交相互冲突的写入。</p></div></div>

<div class="bilingual-unit"><section class="jp-original" lang="ja"><p>この記事では、この状態を <strong>スプリットブレイン不整合</strong> と呼びます。</p></section><div class="parallel-en" lang="en"><p>In this article, we refer to this condition as <strong> split-brain mismatch </strong>.</p></div><div lang="zh-CN"><p>下文把这种情况称为<strong>脑裂导致的不一致</strong>。</p></div></div>

<div class="bilingual-unit"><section class="jp-original" lang="ja"><p>etcd が使う Raft の前提下で、正しく実装され、正しく運用されている etcd では、この意味でのスプリットブレイン不整合は起きません。</p></section><div class="parallel-en" lang="en"><p>If etcd is correctly implemented and operated under the Raft premise used by etcd, split-brain inconsistency in this sense will not occur.</p></div><div lang="zh-CN"><p>在 etcd 所用 Raft 的假设成立、实现和运维均正确的前提下，这种不一致不会发生。</p></div></div>

<div class="bilingual-unit"><section class="jp-original" lang="ja"><p>リーダー選出にも書き込みのコミットにも、多数派が必要だからです。</p></section><div class="parallel-en" lang="en"><p>This is because a majority is required to elect a leader and commit to writing.</p></div><div lang="zh-CN"><p>因为选举领导者和提交写入都需要多数成员同意。</p></div></div>

## 法定多数如何防止脑裂导致的不一致

<p><span class="jp-original" lang="ja">スプリットブレイン不整合を防ぐのは quorum</span><span class="parallel-en" lang="en">Quorum prevents split brain inconsistency</span></p>

<div class="bilingual-unit"><section class="jp-original" lang="ja"><p>etcd の quorum は、Raft でいう多数派です。</p></section><div class="parallel-en" lang="en"><p>etcd&#x27;s quorum is the majority in Raft.</p></div><div lang="zh-CN"><p>etcd 中的 quorum 就是 Raft 所说的多数派。</p></div></div>

<div class="bilingual-unit"><section class="jp-original" lang="ja"><p>投票権付きメンバー数を <code>N</code> とすると、quorum は次の式で決まります。</p></section><div class="parallel-en" lang="en"><p>If the number of voting members is <code>N</code>, the quorum is determined by the following formula:</p></div><div lang="zh-CN"><p>设有投票权的成员数为 <code>N</code>，法定多数按下式计算。</p></div></div>

```text
quorum = floor(N / 2) + 1
```

<div class="bilingual-unit"><section class="jp-original" lang="ja"><p>ここでの <code>N</code> は投票権付きメンバー数です。</p></section><div class="parallel-en" lang="en"><p>Here <code>N</code> is the number of voting members.</p></div><div lang="zh-CN"><p>这里的 <code>N</code> 指有投票权的成员数。</p></div></div>

<div class="bilingual-unit"><section class="jp-original" lang="ja"><p>learner は投票権を持たないため、quorum の計算には含めません。</p></section><div class="parallel-en" lang="en"><p>Learners do not have voting rights, so they are not included in quorum calculations.</p></div><div lang="zh-CN"><p>learner 没有投票权，不计入法定多数的计算。</p></div></div>

<table> <thead> <tr> <th style="text-align:right;"><span class="jp-original" lang="ja"> 投票権付きメンバー数 </span><span class="parallel-en" lang="en"> Number of voting members </span><br/><span lang="zh-CN">有投票权的成员数</span></th> <th style="text-align:right;"><span class="jp-original" lang="ja"> quorum </span><span class="parallel-en" lang="en"> quorum </span><br/><span lang="zh-CN">法定多数</span></th> <th style="text-align:right;"><span class="jp-original" lang="ja"> 許容できる障害数 </span><span class="parallel-en" lang="en"> Tolerable number of failures </span><br/><span lang="zh-CN">可容忍的故障数</span></th> </tr> </thead> <tbody> <tr> <td style="text-align:right;"> 3 </td> <td style="text-align:right;"> 2 </td> <td style="text-align:right;"> 1 </td> </tr> <tr> <td style="text-align:right;"> 4 </td> <td style="text-align:right;"> 3 </td> <td style="text-align:right;"> 1 </td> </tr> <tr> <td style="text-align:right;"> 5 </td> <td style="text-align:right;"> 3 </td> <td style="text-align:right;"> 2 </td> </tr> <tr> <td style="text-align:right;"> 6 </td> <td style="text-align:right;"> 4 </td> <td style="text-align:right;"> 2 </td> </tr> </tbody> </table>

<div class="bilingual-unit"><section class="jp-original" lang="ja"><p>4 台構成を考えます。</p></section><div class="parallel-en" lang="en"><p>Consider a four-device configuration.</p></div><div lang="zh-CN"><p>以四节点集群为例。</p></div></div>

<div class="bilingual-unit"><section class="jp-original" lang="ja"><p>4 台のクラスタが 2 台ずつに分断された場合、それぞれのグループには 2 台しかありません。</p></section><div class="parallel-en" lang="en"><p>If a cluster of four machines is partitioned into groups of two, each group will have only two machines.</p></div><div lang="zh-CN"><p>若四个节点被网络分成两组，每组都只有两个节点。</p></div></div>

<div class="bilingual-unit"><section class="jp-original" lang="ja"><p>しかし、4 台構成の quorum は 3 です。</p></section><div class="parallel-en" lang="en"><p>However, the quorum for a 4-device configuration is 3.</p></div><div lang="zh-CN"><p>但四节点配置的法定多数是三。</p></div></div>

<div class="bilingual-unit"><section class="jp-original" lang="ja"><p>そのため、どちらのグループも quorum を満たせません。</p></section><div class="parallel-en" lang="en"><p>Therefore, neither group can meet quorum.</p></div><div lang="zh-CN"><p>两组都凑不够法定多数。</p></div></div>

<div class="bilingual-unit"><section class="jp-original" lang="ja"><p>election が始まっても多数派票を得られないため、新しいリーダーは選出されず、新規書き込みもコミットできません。</p></section><div class="parallel-en" lang="en"><p>When the election begins, a new leader cannot be elected and no new posts can be committed because a majority vote cannot be obtained.</p></div><div lang="zh-CN"><p>即使发起选举，也没有候选人能得到多数票，因而选不出新领导者，也无法提交新的写入。</p></div></div>

<div class="bilingual-unit"><section class="jp-original" lang="ja"><p>既存リーダーが quorum を満たさない側で、しばらく自分をリーダーだと認識し続けることはあります。</p></section><div class="parallel-en" lang="en"><p>Even if the existing leader does not have a quorum, he or she may continue to identify himself as the leader for a while.</p></div><div lang="zh-CN"><p>原来的领导者如果落在凑不齐多数票的一侧，可能仍会在一段时间内认为自己是领导者。</p></div></div>

<div class="bilingual-unit"><section class="jp-original" lang="ja"><p>しかし、そのリーダーは多数派の応答を得られないため、新規書き込みをコミットできません。</p></section><div class="parallel-en" lang="en"><p>However, that leader cannot commit new writes because it does not have a majority response.</p></div><div lang="zh-CN"><p>但它无法取得多数成员的响应，所以不能提交新的写入。</p></div></div>

<div class="bilingual-unit"><section class="jp-original" lang="ja"><p>これはスプリットブレイン不整合ではありません。</p></section><div class="parallel-en" lang="en"><p>This is not a split brain mismatch.</p></div><div lang="zh-CN"><p>双方并没有因此提交互相矛盾的数据。</p></div></div>

<div class="bilingual-unit"><section class="jp-original" lang="ja"><p>quorum 喪失による可用性低下です。</p></section><div class="parallel-en" lang="en"><p>Availability is reduced due to loss of quorum.</p></div><div lang="zh-CN"><p>这里发生的是丢失法定多数所导致的可用性下降。</p></div></div>

## 为什么建议采用奇数个成员

<p><span class="jp-original" lang="ja">奇数台が推奨される理由</span><span class="parallel-en" lang="en">Why an odd number of machines is recommended</span></p>

<div class="bilingual-unit"><section class="jp-original" lang="ja"><p>奇数台構成が推奨される主な理由は、投入するノード数に対する障害許容性の効率がよいからです。</p></section><div class="parallel-en" lang="en"><p>The main reason why an odd-number configuration is recommended is that it provides efficient fault tolerance with respect to the number of nodes to be introduced.</p></div><div lang="zh-CN"><p>推荐奇数个成员的主要原因，是同样的节点投入能更有效地换来故障容忍能力。</p></div></div>

<div class="bilingual-unit"><section class="jp-original" lang="ja"><p>3 台と 4 台を比較します。</p></section><div class="parallel-en" lang="en"><p>Compare 3 and 4 units.</p></div><div lang="zh-CN"><p>比较三个节点和四个节点。</p></div></div>

```text
3 台: quorum 2, 許容できる障害数 1
4 台: quorum 3, 許容できる障害数 1
```

<div class="bilingual-unit"><section class="jp-original" lang="ja"><p>4 台に増やしても、許容できる障害数は 3 台構成と同じです。</p></section><div class="parallel-en" lang="en"><p>Even if you increase the number to four, the number of failures that can be tolerated is the same as the three-device configuration.</p></div><div lang="zh-CN"><p>从三个增加到四个，可容忍的故障数仍然相同。</p></div></div>

<div class="bilingual-unit"><section class="jp-original" lang="ja"><p>一方で、ノード数は増えます。</p></section><div class="parallel-en" lang="en"><p>On the other hand, the number of nodes increases.</p></div><div lang="zh-CN"><p>代价却增加了一个节点。</p></div></div>

<div class="bilingual-unit"><section class="jp-original" lang="ja"><p>リーダーが複製する相手も増え、コミットに必要な応答数も増えます。</p></section><div class="parallel-en" lang="en"><p>The leader has more people to replicate to and more responses to commit.</p></div><div lang="zh-CN"><p>领导者要向更多节点复制日志，提交写入所需的应答数也增加了。</p></div></div>

<div class="bilingual-unit"><section class="jp-original" lang="ja"><p>3 台構成では、リーダー自身のログに加えてフォロワー 1 台に複製できれば、多数派に達します。</p></section><div class="parallel-en" lang="en"><p>In a three-device configuration, if the leader can replicate one follower&#x27;s log in addition to his own, he will reach a majority.</p></div><div lang="zh-CN"><p>三个节点时，领导者本地已有一份日志，只要再复制到一个跟随者就达到多数。</p></div></div>

<div class="bilingual-unit"><section class="jp-original" lang="ja"><p>4 台構成では、リーダー自身のログに加えてフォロワー 2 台に複製する必要があります。</p></section><div class="parallel-en" lang="en"><p>In a four-device configuration, the leader&#x27;s own logs must be replicated to the two followers.</p></div><div lang="zh-CN"><p>四个节点时，除领导者本地的日志外，还得复制到两个跟随者。</p></div></div>

<div class="bilingual-unit"><section class="jp-original" lang="ja"><p>一方、4 台から 5 台に増やすと、quorum は 3 のまま、2 台障害まで許容できます。</p></section><div class="parallel-en" lang="en"><p>On the other hand, if you increase the number from 4 to 5, the quorum remains at 3 and you can tolerate up to 2 failures.</p></div><div lang="zh-CN"><p>从四个增至五个则不同：法定多数仍是三，但可以容忍两个节点故障。</p></div></div>

```text
4 台: quorum 3, 許容できる障害数 1
5 台: quorum 3, 許容できる障害数 2
```

<div class="bilingual-unit"><section class="jp-original" lang="ja"><p>奇数台から 1 台増やして偶数台にしても、直前の奇数台構成と比べて追加の障害許容性は得られません。</p></section><div class="parallel-en" lang="en"><p>Adding one to an even number from an odd number provides no additional fault tolerance compared to the previous odd number configuration.</p></div><div lang="zh-CN"><p>在奇数个节点上只增加一个节点，得到的偶数配置不会比原来的配置多容忍一次故障。</p></div></div>

<div class="bilingual-unit"><section class="jp-original" lang="ja"><p>このため、etcd では通常、3 台、5 台、7 台のような奇数台構成が選ばれます。</p></section><div class="parallel-en" lang="en"><p>For this reason, etcd typically chooses odd number configurations such as 3, 5, or 7 devices.</p></div><div lang="zh-CN"><p>因此 etcd 通常选用三个、五个或七个节点。</p></div></div>

<div class="bilingual-unit"><section class="jp-original" lang="ja"><p>ただし、これは「奇数台でないとスプリットブレイン不整合に対する安全性が成立しない」という意味ではありません。</p></section><div class="parallel-en" lang="en"><p>However, this does not mean that safety against split brain mismatch cannot be achieved unless there is an odd number of devices.</p></div><div lang="zh-CN"><p>这条建议并不意味着只有奇数个节点才能保证不会发生脑裂导致的不一致。</p></div></div>

<div class="bilingual-unit"><section class="jp-original" lang="ja"><p>奇数台構成は、全ノードが二つのグループだけに分断される場合には、一方が必ず多数派になるという可用性上の利点を持ちます。</p></section><div class="parallel-en" lang="en"><p>The odd number configuration has the advantage in terms of availability that if all nodes are divided into only two groups, one group will always be in the majority.</p></div><div lang="zh-CN"><p>如果所有节点只被分成两组，奇数个节点保证其中一组仍占多数，这是可用性方面的好处。</p></div></div>

<div class="bilingual-unit"><section class="jp-original" lang="ja"><p>一方で、5 台が <code>2-2-1</code> に分かれるような多分割のネットワーク分断や、同時ノード障害まで含めれば、奇数台でも多数派側が常に残るわけではありません。</p></section><div class="parallel-en" lang="en"><p>On the other hand, if you include multiple network partitions such as 5 machines splitting into <code>2-2-1</code> and simultaneous node failures, there will not always be a majority side even if there is an odd number of machines.</p></div><div lang="zh-CN"><p>但若五节点被分成 2、2、1 三组，或者网络分区时还有节点同时故障，即便节点数是奇数，也未必有哪一组能凑齐多数。</p></div></div>

## Raft 如何选举领导者

<p><span class="jp-original" lang="ja">Raft のリーダー選出</span><span class="parallel-en" lang="en">Raft leader selection</span></p>

<div class="bilingual-unit"><section class="jp-original" lang="ja"><p>Raft では、候補者がリーダーになるには、同一 term において現在の投票構成の多数派票を得る必要があります。</p></section><div class="parallel-en" lang="en"><p>In Raft, a candidate must receive a majority of votes in the current voting mix in the same term to become leader.</p></div><div lang="zh-CN"><p>在 Raft 中，候选者要成为领导者，必须在同一任期内获得当前投票配置中的多数票。</p></div></div>

<div class="bilingual-unit"><section class="jp-original" lang="ja"><p>各ノードは、同一 term で最大 1 つの候補者にしか投票しません。</p></section><div class="parallel-en" lang="en"><p>Each node votes for at most one candidate in the same term.</p></div><div lang="zh-CN"><p>每个节点在同一任期内最多投票给一位候选者。</p></div></div>

<div class="bilingual-unit"><section class="jp-original" lang="ja"><p>そのため、同一 term でリーダー選出に勝てる候補者は最大 1 つです。</p></section><div class="parallel-en" lang="en"><p>Therefore, at most one candidate can win the leader election in the same term.</p></div><div lang="zh-CN"><p>所以同一任期最多只有一位候选者能够当选。</p></div></div>

<div class="bilingual-unit"><section class="jp-original" lang="ja"><p>ここで、「いかなる瞬間にも複数リーダーが絶対に存在しない」と言い切ると雑になります。</p></section><div class="parallel-en" lang="en"><p>At this point, it would be sloppy to state that &quot;there will never be multiple leaders at any given moment.&quot;</p></div><div lang="zh-CN"><p>据此断言“任意时刻绝不可能有多个领导者”就太粗略了。</p></div></div>

<div class="bilingual-unit"><section class="jp-original" lang="ja"><p>ネットワーク分断中には、古いリーダーが少数派側で自分をリーダーだと認識し続け、別の多数派側でより新しい term のリーダーが選ばれることがあります。</p></section><div class="parallel-en" lang="en"><p>During network fragmentation, an old leader may continue to identify himself as the leader on the minority side, while a newer term leader may be elected on the other majority side.</p></div><div lang="zh-CN"><p>网络分区期间，少数派一侧的旧领导者可能仍认为自己是领导者，多数派一侧则已在更新的任期选出了领导者。</p></div></div>

<div class="bilingual-unit"><section class="jp-original" lang="ja"><p>しかし、少数派側の古いリーダーは多数派の応答を得られないため、新規書き込みをコミットできません。</p></section><div class="parallel-en" lang="en"><p>However, the old leader on the minority side cannot commit new writes because it cannot get a response from the majority.</p></div><div lang="zh-CN"><p>但少数派一侧的旧领导者得不到多数成员响应，无法提交新的写入。</p></div></div>

<div class="bilingual-unit"><section class="jp-original" lang="ja"><p>複数の分断されたグループが、それぞれ独立に正当なリーダーとして矛盾する書き込みをコミットし続けることはできません。</p></section><div class="parallel-en" lang="en"><p>Multiple fragmented groups cannot continue to commit contradictory posts as independently legitimate leaders.</p></div><div lang="zh-CN"><p>多个互相隔离的组无法各自以有效领导者的身份持续提交彼此冲突的写入。</p></div></div>

<div class="bilingual-unit"><section class="jp-original" lang="ja"><p>この性質が、etcd と Raft におけるスプリットブレイン不整合の防止です。</p></section><div class="parallel-en" lang="en"><p>This property prevents split-brain inconsistencies in etcd and Raft.</p></div><div lang="zh-CN"><p>这正是 etcd 和 Raft 防止脑裂导致数据不一致的含义。</p></div></div>

## 分票与脑裂的区别

<p><span class="jp-original" lang="ja">投票割れはスプリットブレインではない</span><span class="parallel-en" lang="en">Divided votes are not split brain</span></p>

<div class="bilingual-unit"><section class="jp-original" lang="ja"><p>Raft のリーダー選出では、投票割れが起きることがあります。</p></section><div class="parallel-en" lang="en"><p>Voting splits may occur during Raft leader selection.</p></div><div lang="zh-CN"><p>Raft 的领导者选举也可能遇到分票。</p></div></div>

<div class="bilingual-unit"><section class="jp-original" lang="ja"><p>複数ノードがほぼ同時に候補者になると、票が割れて誰も多数派票を得られない場合があります。</p></section><div class="parallel-en" lang="en"><p>If multiple nodes become candidates at approximately the same time, the votes may be split and no one may receive a majority of votes.</p></div><div lang="zh-CN"><p>几个节点几乎同时成为候选者时，选票可能分散到谁也拿不到多数。</p></div></div>

<div class="bilingual-unit"><section class="jp-original" lang="ja"><p>この場合、リーダーが複数成立するのではありません。</p></section><div class="parallel-en" lang="en"><p>In this case, multiple leaders are not established.</p></div><div lang="zh-CN"><p>此时并没有多位候选者同时当选。</p></div></div>

<div class="bilingual-unit"><section class="jp-original" lang="ja"><p>リーダーが決まらないだけです。</p></section><div class="parallel-en" lang="en"><p>We just haven&#x27;t decided on a leader.</p></div><div lang="zh-CN"><p>只是这一轮没有选出领导者。</p></div></div>

<div class="bilingual-unit"><section class="jp-original" lang="ja"><p>Raft では、選挙タイムアウト後に新しい term で再選挙されます。</p></section><div class="parallel-en" lang="en"><p>Raft will re-elect with a new term after the election times out.</p></div><div lang="zh-CN"><p>选举超时后，Raft 会进入新任期，再进行一轮选举。</p></div></div>

<div class="bilingual-unit"><section class="jp-original" lang="ja"><p>また、ランダム化された選挙タイムアウトによって、投票割れが繰り返されにくいように設計されています。</p></section><div class="parallel-en" lang="en"><p>Additionally, randomized election timeouts are designed to prevent repeated split voting.</p></div><div lang="zh-CN"><p>选举超时时间随机化，降低了连续多轮分票的可能。</p></div></div>

```text
投票割れ:
  誰も多数派票を取れず、リーダーが決まらない

スプリットブレイン不整合:
  複数の分断されたグループが、矛盾する書き込みをコミットし続ける
```

<div class="bilingual-unit"><section class="jp-original" lang="ja"><p>前者はリーダー選出の遅延や可用性の問題です。</p></section><div class="parallel-en" lang="en"><p>The former is a problem of leader selection delays and availability.</p></div><div lang="zh-CN"><p>前者涉及选主延迟和可用性。</p></div></div>

<div class="bilingual-unit"><section class="jp-original" lang="ja"><p>後者は安全性の問題です。</p></section><div class="parallel-en" lang="en"><p>The latter is a safety issue.</p></div><div lang="zh-CN"><p>后者涉及安全性。</p></div></div>

## 讨论的前提

<p><span class="jp-original" lang="ja">前提条件</span><span class="parallel-en" lang="en">Prerequisites</span></p>

<div class="bilingual-unit"><section class="jp-original" lang="ja"><p>ここまでの話は、Raft の通常の障害モデルの範囲に限られます。</p></section><div class="parallel-en" lang="en"><p>So far, we&#x27;ve been limited to Raft&#x27;s normal failure model.</p></div><div lang="zh-CN"><p>以上讨论限于 Raft 通常采用的故障模型。</p></div></div>

<div class="bilingual-unit"><section class="jp-original" lang="ja"><p>Raft はビザンチン障害耐性を持つ合意アルゴリズムではありません。</p></section><div class="parallel-en" lang="en"><p>Raft is not a Byzantine fault-tolerant consensus algorithm.</p></div><div lang="zh-CN"><p>Raft 不具备拜占庭容错能力。</p></div></div>

<div class="bilingual-unit"><section class="jp-original" lang="ja"><p>想定しているのは、クラッシュ、復旧、パケットロス、遅延、ネットワーク分断などの非ビザンチン障害です。</p></section><div class="parallel-en" lang="en"><p>We assume non-Byzantine failures such as crashes, recovery, packet loss, delays, and network partitions.</p></div><div lang="zh-CN"><p>这里考虑的是崩溃、恢复、丢包、延迟和网络分区等非拜占庭故障。</p></div></div>

## 结论

<p><span class="jp-original" lang="ja">結論</span><span class="parallel-en" lang="en">conclusion</span></p>

<div class="bilingual-unit"><section class="jp-original" lang="ja"><p>「etcd はスプリットブレインを防ぐために奇数台にする」という説明は、運用上の短い説明としては理解できます。</p></section><div class="parallel-en" lang="en"><p>The explanation that ``use an odd number of etcDs to prevent split brain&#x27;&#x27; is understandable as a short operational explanation.</p></div><div lang="zh-CN"><p>“etcd 为了防止脑裂而采用奇数个成员”作为简短的运维说明，可以理解。</p></div></div>

<div class="bilingual-unit"><section class="jp-original" lang="ja"><p>実際、etcd では奇数台構成が推奨されます。この実用上の結論は変わりません。</p></section><div class="parallel-en" lang="en"><p>In fact, etcd recommends an odd number of devices. This practical conclusion remains the same.</p></div><div lang="zh-CN"><p>实际部署中，etcd 确实推荐奇数个成员，这条建议依然成立。</p></div></div>

<div class="bilingual-unit"><section class="jp-original" lang="ja"><p>ただし、Raft の動作として見ると、スプリットブレイン不整合を防ぐ直接の仕組みは、奇数台構成そのものではありません。</p></section><div class="parallel-en" lang="en"><p>However, from the perspective of Raft&#x27;s operation, the direct mechanism to prevent split-brain inconsistency is not the odd-number configuration itself.</p></div><div lang="zh-CN"><p>但要解释 Raft 的行为，不能把奇数个成员本身当成直接阻止脑裂不一致的机制。</p></div></div>

<div class="bilingual-unit"><section class="jp-original" lang="ja"><p>より正確には、次のように説明できます。</p></section><div class="parallel-en" lang="en"><p>More precisely, it can be explained as follows.</p></div><div lang="zh-CN"><p>更准确的说法如下。</p></div></div>

<blockquote>

<div class="bilingual-unit"><section class="jp-original" lang="ja"><p>etcd / Raft でスプリットブレイン不整合を防ぐ直接の仕組みは、奇数台構成ではなく、Raft の多数派に基づくリーダー選出とコミットの規則である。
etcd の文書では、この多数派を quorum と呼ぶ。
リーダー選出と書き込みのコミットは多数派に基づくため、正しい Raft の前提下では、複数の分断されたグループが矛盾する書き込みをコミットし続けることはできない。
奇数台構成が推奨される主な理由は、障害許容性、quorum 効率、コスト効率、ネットワーク分断時の可用性にある。</p></section><div class="parallel-en" lang="en"><p>The direct mechanism to prevent split-brain inconsistency in etcd/Raft is the leader election and commit rule based on the Raft majority, rather than the odd number of configurations. In the etcd documentation, this majority is called a quorum. Since leader selection and writing commitments are based on majority, multiple divided groups cannot continue to commit contradictory writing under the correct Raft assumption. The main reasons why an odd number configuration is recommended are fault tolerance, quorum efficiency, cost efficiency, and availability during network partitions.</p></div><div lang="zh-CN"><p>在 etcd / Raft 中，直接保证安全性的是基于多数派的选主和提交规则。etcd 文档把这个多数称为 quorum。选主和提交都依赖多数派，因此在 Raft 的假设成立时，分区后的多方无法持续提交彼此冲突的写入。推荐奇数个成员，主要考虑的是容错效率、形成法定多数的开销、成本以及网络分区期间的可用性。</p></div></div>

</blockquote>

<div class="bilingual-unit"><section class="jp-original" lang="ja"><p>つまり、既存の記事が伝えている「etcd は奇数台で構成するのがよい」という結論はそのまま有効です。</p></section><div class="parallel-en" lang="en"><p>In other words, the conclusion from the existing article that ``it is better to configure etcD with an odd number of devices&#x27;&#x27; remains valid.</p></div><div lang="zh-CN"><p>因此，已有文章给出的“etcd 宜采用奇数个成员”的结论依然有效。</p></div></div>

<div class="bilingual-unit"><section class="jp-original" lang="ja"><p>この記事で補足したかったのは、その理由づけです。</p></section><div class="parallel-en" lang="en"><p>What I wanted to add to this article is the reasoning behind this.</p></div><div lang="zh-CN"><p>本文补充的是得出这个结论的理由。</p></div></div>

<div class="bilingual-unit"><section class="jp-original" lang="ja"><p>奇数台構成は有効な構成ですが、スプリットブレイン不整合に対する安全性の直接の必要条件ではありません。</p></section><div class="parallel-en" lang="en"><p>Although an odd-number configuration is a valid configuration, it is not a direct requirement for safety against split-brain mismatch.</p></div><div lang="zh-CN"><p>奇数成员配置很实用，但它本身并不是防止脑裂不一致的必要条件。</p></div></div>

<div class="bilingual-unit"><section class="jp-original" lang="ja"><p>その安全性は、奇数台という慣習ではなく、Raft の多数派に基づくリーダー選出とコミットの規則によって担保されています。</p></section><div class="parallel-en" lang="en"><p>Its security is ensured by the Raft majority-based leader selection and commitment rules, rather than the convention of odd numbers.</p></div><div lang="zh-CN"><p>提供这项安全保证的是 Raft 基于多数派的选主和提交规则。</p></div></div>

## 参考资料

<p><span class="jp-original" lang="ja">参考</span><span class="parallel-en" lang="en">Reference</span></p>

<ul>

<li>

<p><a href="https://etcd.io/docs/v3.6/faq/">FAQ - etcd</a></p>

</li>

<li>

<div class="bilingual-unit"><section class="jp-original" lang="ja"><p><a href="https://etcd.io/docs/v3.6/learning/design-learner/">etcd learner design - etcd</a></p></section><div class="parallel-en" lang="en"><p><a href="https://etcd.io/docs/v3.6/learning/design-learner/">etcd learner design - etcd</a></p></div><div lang="zh-CN"><p><a href="https://etcd.io/docs/v3.6/learning/design-learner/">etcd 学习器设计 - etcd</a></p></div></div>

</li>

<li>

<p><a href="https://etcd.io/docs/v3.6/op-guide/runtime-configuration/">Runtime reconfiguration - etcd</a></p>

</li>

<li>

<div class="bilingual-unit"><section class="jp-original" lang="ja"><p><a href="https://raft.github.io/raft.pdf">In Search of an Understandable Consensus Algorithm - Raft paper</a></p></section><div class="parallel-en" lang="en"><p><a href="https://raft.github.io/raft.pdf">In Search of an Understandable Consensus Algorithm - Raft paper</a></p></div><div lang="zh-CN"><p><a href="https://raft.github.io/raft.pdf">寻找一种可理解的共识算法 - Raft paper</a></p></div></div>

</li>

<li>

<div class="bilingual-unit"><section class="jp-original" lang="ja"><p><a href="https://www.creationline.com/tech-blog/cloudnative/docker/36883">Kubernetes での etcd について知りたいと思っていたことすべて（聞けなかったこと） - Creationline</a></p></section><div class="parallel-en" lang="en"><p><a href="https://www.creationline.com/tech-blog/cloudnative/docker/36883"> Everything you wanted to know (and didn&#x27;t ask) about etcd in Kubernetes - Creationline </a></p></div><div lang="zh-CN"><p><a href="https://www.creationline.com/tech-blog/cloudnative/docker/36883">关于 Kubernetes 中的 etcd，你想知道却没问出口的那些事 — Creationline</a></p></div></div>

</li>

<li>

<div class="bilingual-unit"><section class="jp-original" lang="ja"><p><a href="https://www.sysdig.com/jp/blog/monitor-etcd">etcdを監視する方法 - Sysdig</a></p></section><div class="parallel-en" lang="en"><p>How to monitor <a href="https://www.sysdig.com/jp/blog/monitor-etcd"> etcd - Sysdig </a></p></div><div lang="zh-CN"><p><a href="https://www.sysdig.com/jp/blog/monitor-etcd">如何监控 etcd — Sysdig</a></p></div></div>

</li>

</ul>
