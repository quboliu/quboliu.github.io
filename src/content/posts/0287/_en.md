---
author: "bootjp（上田義明）"
pubDatetime: 2026-12-10T06:13:41+00:00
timezone: "UTC"
title: "Does etcd Use an Odd Number of Members to Prevent Split Brain?"
contentType: "repost"
area: "distributed-systems"
lang: "en"
draft: false
featured: false
tags: ["repost", "bootjp", "distributed systems", "databases"]
description: "How quorum, elections and commits affect safety and fault tolerance."
sourceDigest: "88b82e36d2b421dc038d2377603c5372b8ed0deca3ecc41078c7c410fb33dd16"
---

<aside class="source-note">

- bootjp（上田義明） · [etcd を奇数台にする理由は「スプリットブレイン対策」なのか](https://bootjp.me/2026/07/05/etcd_%E3%82%92%E5%A5%87%E6%95%B0%E5%8F%B0%E3%81%AB%E3%81%99%E3%82%8B%E7%90%86%E7%94%B1%E3%81%AF%E3%80%8C%E3%82%B9%E3%83%97%E3%83%AA%E3%83%83%E3%83%88%E3%83%96%E3%83%AC%E3%82%A4%E3%83%B3%E5%AF%BE%E7%AD%96%E3%80%8D) · 2026-07-05

</aside>

<p>When researching the etcd configuration, you may find that it is explained as ``an odd number of devices to prevent split brain.&#x27;&#x27;</p>

<p>This explanation is understandable if we keep the operational conclusion short.</p>

<p>For etcd, an odd number of devices is recommended.</p>

<p>Also, the Raft used by etcd is designed to avoid committing inconsistent state on multiple sides of the partition.</p>

<p>Therefore, it is natural that introductory articles and operational articles briefly explain that ``use an odd number of devices to avoid split brain.&#x27;&#x27;</p>

<p>However, if you read this explanation as just how Raft works, it is easy to confuse the odd number configuration and the role of quorum.</p>

<p>This article is not intended to negate existing articles.</p>

<p>Rather, it is based on the practical conclusion that the existing article conveys that ``quorum is important in etcD, and an odd number of devices is recommended,&#x27;&#x27; and the reason for this is slightly refined in line with Raft&#x27;s behavior.</p>

<p>More precisely, it can be organized as follows:</p>

<blockquote>

<p>The direct mechanism to prevent split-brain inconsistency in etcd/Raft is the leader election and commit rule based on the Raft majority, rather than the odd number of configurations. In the etcd documentation, this majority is called a quorum. The main reasons why an odd number configuration is recommended are fault tolerance, quorum efficiency, cost efficiency, and availability during network partitions.</p>

</blockquote>

## Important points conveyed by existing articles



<p>For example, the following article links etcd&#x27;s node count and quorum to split-brain prevention.</p>

<ul>

<li>

<p><a href="https://www.creationline.com/tech-blog/cloudnative/docker/36883"> Everything you wanted to know (and didn&#x27;t ask) about etcd in Kubernetes - Creationline </a></p>

</li>

<li>

<p>How to monitor <a href="https://www.sysdig.com/jp/blog/monitor-etcd"> etcd - Sysdig </a></p>

</li>

</ul>

<p>These articles explain important points when considering etcd configuration.</p>

<p>The fact that quorum is required, that etcd recommends an odd number of devices, and the relationship between quorum and fault tolerance for 3, 4, and 5 devices are all consistent with the explanation of etcd.</p>

<p>In particular, it is practically important to tell the operator that ``etcd requires a majority, so it is basically configured with an odd number of devices, such as 3 or 5.&#x27;&#x27;</p>

<p>What I would like to add to this article is not its operational conclusion.</p>

<p>What I would like to add is, ``What is the mechanism that directly prevents split brain misalignment?&#x27;&#x27;</p>

<p>When we read that ``split brain can be prevented because of the odd number of devices,&#x27;&#x27; it seems that the odd number of devices itself is a direct safety mechanism.</p>

<p>However, from Raft&#x27;s perspective, the direct mechanism to prevent split-brain misalignment is majority quorum.</p>

## split brain mismatch



<p>The split brain referred to here is not just a network partition.</p>

<p>Network fragmentation is real.</p>

<p>Raft and etcd do not prevent network partitions themselves.</p>

<p>The problem is when multiple separate groups continue to commit conflicting writes as legitimate clusters.</p>

<p>In this article, we refer to this condition as <strong> split-brain mismatch </strong>.</p>

<p>If etcd is correctly implemented and operated under the Raft premise used by etcd, split-brain inconsistency in this sense will not occur.</p>

<p>This is because a majority is required to elect a leader and commit to writing.</p>

## Quorum prevents split brain inconsistency



<p>etcd&#x27;s quorum is the majority in Raft.</p>

<p>If the number of voting members is <code>N</code>, the quorum is determined by the following formula:</p>

```text
quorum = floor(N / 2) + 1
```

<p>Here <code>N</code> is the number of voting members.</p>

<p>Learners do not have voting rights, so they are not included in quorum calculations.</p>

<table> <thead> <tr> <th style="text-align:right;"> Number of voting members </th> <th style="text-align:right;"> quorum </th> <th style="text-align:right;"> Tolerable number of failures </th> </tr> </thead> <tbody> <tr> <td style="text-align:right;"> 3 </td> <td style="text-align:right;"> 2 </td> <td style="text-align:right;"> 1 </td> </tr> <tr> <td style="text-align:right;"> 4 </td> <td style="text-align:right;"> 3 </td> <td style="text-align:right;"> 1 </td> </tr> <tr> <td style="text-align:right;"> 5 </td> <td style="text-align:right;"> 3 </td> <td style="text-align:right;"> 2 </td> </tr> <tr> <td style="text-align:right;"> 6 </td> <td style="text-align:right;"> 4 </td> <td style="text-align:right;"> 2 </td> </tr> </tbody> </table>

<p>Consider a four-device configuration.</p>

<p>If a cluster of four machines is partitioned into groups of two, each group will have only two machines.</p>

<p>However, the quorum for a 4-device configuration is 3.</p>

<p>Therefore, neither group can meet quorum.</p>

<p>When the election begins, a new leader cannot be elected and no new posts can be committed because a majority vote cannot be obtained.</p>

<p>Even if the existing leader does not have a quorum, he or she may continue to identify himself as the leader for a while.</p>

<p>However, that leader cannot commit new writes because it does not have a majority response.</p>

<p>This is not a split brain mismatch.</p>

<p>Availability is reduced due to loss of quorum.</p>

## Why an odd number of machines is recommended



<p>The main reason why an odd-number configuration is recommended is that it provides efficient fault tolerance with respect to the number of nodes to be introduced.</p>

<p>Compare 3 and 4 units.</p>

```text
3 台: quorum 2, 許容できる障害数 1
4 台: quorum 3, 許容できる障害数 1
```

<p>Even if you increase the number to four, the number of failures that can be tolerated is the same as the three-device configuration.</p>

<p>On the other hand, the number of nodes increases.</p>

<p>The leader has more people to replicate to and more responses to commit.</p>

<p>In a three-device configuration, if the leader can replicate one follower&#x27;s log in addition to his own, he will reach a majority.</p>

<p>In a four-device configuration, the leader&#x27;s own logs must be replicated to the two followers.</p>

<p>On the other hand, if you increase the number from 4 to 5, the quorum remains at 3 and you can tolerate up to 2 failures.</p>

```text
4 台: quorum 3, 許容できる障害数 1
5 台: quorum 3, 許容できる障害数 2
```

<p>Adding one to an even number from an odd number provides no additional fault tolerance compared to the previous odd number configuration.</p>

<p>For this reason, etcd typically chooses odd number configurations such as 3, 5, or 7 devices.</p>

<p>However, this does not mean that safety against split brain mismatch cannot be achieved unless there is an odd number of devices.</p>

<p>The odd number configuration has the advantage in terms of availability that if all nodes are divided into only two groups, one group will always be in the majority.</p>

<p>On the other hand, if you include multiple network partitions such as 5 machines splitting into <code>2-2-1</code> and simultaneous node failures, there will not always be a majority side even if there is an odd number of machines.</p>

## Raft leader selection



<p>In Raft, a candidate must receive a majority of votes in the current voting mix in the same term to become leader.</p>

<p>Each node votes for at most one candidate in the same term.</p>

<p>Therefore, at most one candidate can win the leader election in the same term.</p>

<p>At this point, it would be sloppy to state that &quot;there will never be multiple leaders at any given moment.&quot;</p>

<p>During network fragmentation, an old leader may continue to identify himself as the leader on the minority side, while a newer term leader may be elected on the other majority side.</p>

<p>However, the old leader on the minority side cannot commit new writes because it cannot get a response from the majority.</p>

<p>Multiple fragmented groups cannot continue to commit contradictory posts as independently legitimate leaders.</p>

<p>This property prevents split-brain inconsistencies in etcd and Raft.</p>

## Divided votes are not split brain



<p>Voting splits may occur during Raft leader selection.</p>

<p>If multiple nodes become candidates at approximately the same time, the votes may be split and no one may receive a majority of votes.</p>

<p>In this case, multiple leaders are not established.</p>

<p>We just haven&#x27;t decided on a leader.</p>

<p>Raft will re-elect with a new term after the election times out.</p>

<p>Additionally, randomized election timeouts are designed to prevent repeated split voting.</p>

```text
投票割れ:
  誰も多数派票を取れず、リーダーが決まらない

スプリットブレイン不整合:
  複数の分断されたグループが、矛盾する書き込みをコミットし続ける
```

<p>The former is a problem of leader selection delays and availability.</p>

<p>The latter is a safety issue.</p>

## Prerequisites



<p>So far, we&#x27;ve been limited to Raft&#x27;s normal failure model.</p>

<p>Raft is not a Byzantine fault-tolerant consensus algorithm.</p>

<p>We assume non-Byzantine failures such as crashes, recovery, packet loss, delays, and network partitions.</p>

## conclusion



<p>The explanation that ``use an odd number of etcDs to prevent split brain&#x27;&#x27; is understandable as a short operational explanation.</p>

<p>In fact, etcd recommends an odd number of devices. This practical conclusion remains the same.</p>

<p>However, from the perspective of Raft&#x27;s operation, the direct mechanism to prevent split-brain inconsistency is not the odd-number configuration itself.</p>

<p>More precisely, it can be explained as follows.</p>

<blockquote>

<p>The direct mechanism to prevent split-brain inconsistency in etcd/Raft is the leader election and commit rule based on the Raft majority, rather than the odd number of configurations. In the etcd documentation, this majority is called a quorum. Since leader selection and writing commitments are based on majority, multiple divided groups cannot continue to commit contradictory writing under the correct Raft assumption. The main reasons why an odd number configuration is recommended are fault tolerance, quorum efficiency, cost efficiency, and availability during network partitions.</p>

</blockquote>

<p>In other words, the conclusion from the existing article that ``it is better to configure etcD with an odd number of devices&#x27;&#x27; remains valid.</p>

<p>What I wanted to add to this article is the reasoning behind this.</p>

<p>Although an odd-number configuration is a valid configuration, it is not a direct requirement for safety against split-brain mismatch.</p>

<p>Its security is ensured by the Raft majority-based leader selection and commitment rules, rather than the convention of odd numbers.</p>

## Reference



<ul>

<li>

<p><a href="https://etcd.io/docs/v3.6/faq/">FAQ - etcd</a></p>

</li>

<li>

<p><a href="https://etcd.io/docs/v3.6/learning/design-learner/">etcd learner design - etcd</a></p>

</li>

<li>

<p><a href="https://etcd.io/docs/v3.6/op-guide/runtime-configuration/">Runtime reconfiguration - etcd</a></p>

</li>

<li>

<p><a href="https://raft.github.io/raft.pdf">In Search of an Understandable Consensus Algorithm - Raft paper</a></p>

</li>

<li>

<p><a href="https://www.creationline.com/tech-blog/cloudnative/docker/36883"> Everything you wanted to know (and didn&#x27;t ask) about etcd in Kubernetes - Creationline </a></p>

</li>

<li>

<p>How to monitor <a href="https://www.sysdig.com/jp/blog/monitor-etcd"> etcd - Sysdig </a></p>

</li>

</ul>
