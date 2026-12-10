---
author: "bootjp（上田義明）"
pubDatetime: 2026-12-10T06:13:38+00:00
timezone: "UTC"
title: "Why a Naive Redis Queue Loses Data and How Visibility Timeouts Help"
contentType: "repost"
area: "distributed-systems"
lang: "en"
draft: false
featured: false
tags: ["repost", "bootjp", "distributed systems", "databases"]
description: "Following a worker crash from dequeue through acknowledgment and recovery."
sourceDigest: "1a771d11143c23b46e489cc536238a3dc3dc4b90d9b82ae3e83bee80d388bcb3"
---

<aside class="source-note">

- bootjp（上田義明） · [RedisをナイーブにQueueにするとデータロストする／可視性タイムアウトの役割](https://techblog.hacomono.jp/entry/2025/06/03/110000) · 2025-06-03

</aside>

<a href="/reposts/0290/20250602160546.png"><img loading="lazy" src="/reposts/0290/20250602160546.png" width="1200" height="675" alt="Redis queues and visibility timeouts" /></a>

<p>        <br/>
<br/></p>

## Introduction



<p>I am currently designing the future hacomono architecture at the Infrastructure Headquarters. <a href="https://x.com/bootjp">@bootjp</a> My name is.<br/> Recently, I have been designing a common internal event bus and designing/implementing the infrastructure for microservices.<br/> I&#x27;ve written articles like this before and I love things like distributed systems, distributed databases, and distributed storage.<br/>
</p>

<p><a href="https://techblog.hacomono.jp/entry/2024/12/18/000000">Challenges and solutions for consistent time handling in distributed systems - Learning from Spanner TiDB CockroachDB - hacomono TECH BLOG</a></p>

<p> I also write a doujinshi called ``Create and understand Raft-based Redis-compatible KVS with Go&#x27;&#x27;.<br/>
</p>

<p><a href="https://techbookfest.org/product/nvCYxrw1szsgJThN9HQTyd?productVariantID=wC0ZbcNHCPwUpPyk3TmTUX">Create and understand Raft-based Redis-compatible KVS using Go language: Buttonyan system</a></p>

<p> If you are interested, please take a look.<br/>
<br/> Well, this time I will write an article focusing on Queue, which is frequently used in distributed systems and microservices.<br/> Especially in environments that do not use managed services, many people may be implementing Queue with Redis.<br/> However, a naive Queue implementation has a trap and the risk of data loss.<br/> In this article, I will explain what you need to do to avoid data loss, along with practical examples.<br/> This article does not cover issues related to idempotency (exactly once, at-least once, deduplication, etc.) and focuses only on data loss.<br/>
<br/></p>

## term



<p>This article uses these terms with the following meanings:</p>

<ul>

<li>

<p>Queue: The queue itself or a topic such as Pub/Sub</p>

</li>

<li>

<p>Message: Data stored in Queue</p>

</li>

<li>

<p>Worker: A general term for applications that retrieve messages from Queue and perform predetermined operations.</p>

</li>

<li>

<p>Naive Queue: As described later, a Queue that deletes a message from the Queue at the same time as receiving the message, or a Queue that uses a library for that implementation.</p>

</li>

<li>

<p>Lost: A message added to the Queue disappears from the Queue without being processed by the Worker.</p>

</li>

</ul>

## In what cases is data lost?



<p>I mentioned that a naive Queue implementation will lose data.<br/> We will illustrate the case where data is actually lost.</p>

### Case of data loss due to worker crash



<figure><a href="/reposts/0290/diagram-01.svg"><img loading="lazy" src="/reposts/0290/diagram-01.svg" alt="Diagram 1" /></a><figcaption><a href="/reposts/0290/diagram-01.mmd">Mermaid</a></figcaption></figure>

<details><summary>Diagram labels</summary><ul><li>Worker is in &quot;Processing&quot; state</li><li>&quot;msg-42&quot; is not left in Redis</li><li>Start new worker</li><li>Result → &quot;msg-42&quot; is lost forever</li><li>queue a message</li><li>Storage completed</li><li>BRPOP (blocking)</li><li>Return &quot;msg-42&quot; *Delete from list at the same time</li><li>Crash 🟥</li><li>Queue is empty 🟥</li><li>Case of data loss due to worker crash</li></ul></details>

<p>In this way, if data is retrieved from the Queue in (4) and immediately deleted from the Queue, the data will be lost if the Worker crashes while processing the Queue.<br/> In this case, the message that the worker was processing will be lost and will not be processed.</p>

### When does a crash occur?



<p>When you hear about crashes, you might think that they can be safely handled by properly handling them in your application and writing them back to the Queue.<br/> However, there are several cases in which crashes can occur, and they are not necessarily ones that the application can detect and recover from.</p>

<table> <thead> <tr> <th> layer </th> <th> Specific example </th> <th> Occurrence timing </th> </tr> </thead> <tbody> <tr> <td> Application </td> <td> Uncaught exception/segmentation fault </td> <td> Application processing </td> </tr> <tr> <td> process </td> <td> SIGKILL (OOM Killer, etc.) </td> <td> Forced termination by kernel </td> </tr> <tr> <td> VM/Node </td> <td> OS kernel panic/host failure/reboot </td> <td> Running VM crashes </td> </tr> <tr> <td> auto scale </td> <td> Termination by scaling in a container/VM </td> <td> scale in </td> </tr> </tbody> </table>

<p>Of these, SIGKILL and VM/node failures are difficult areas to deal with in applications.<br/> These issues need to be addressed at the architectural level, not at the application level.<br/>
<br/></p>

## A feature called Visibility Timeout / Acknowledgment deadline



<p>Amazon SQS&#x27;s Visibility Timeout and Google Cloud Pub/Sub&#x27;s Acknowledgment deadline are mechanisms to address this issue at an architectural level.<br/>
</p>

<p><a href="https://docs.aws.amazon.com/AWSSimpleQueueService/latest/SQSDeveloperGuide/sqs-visibility-timeout.html">Amazon SQS visibility timeout - Amazon Simple Queue Service</a></p>

<p><a href="https://cloud.google.com/pubsub/docs/subscription-properties?hl=ja">Subscription properties | Pub/Sub Documentation | Google Cloud</a></p>

<p> This is a function where if a message being processed does not receive a response within a specified time, it is assumed that the processing has failed and the message is returned to the queue.</p>

<blockquote>

<p><em> <strong> 💡Tips: </strong> </em> Visibility Timeout also has the function of not being able to retrieve messages from other workers. <br/> Idempotency is out of scope for this article, and I will not discuss this feature further.</p>

</blockquote>

<p>This function allows messages to be retrieved again after a predetermined amount of time has passed after retrieving them from the Queue.<br/> Below is a diagram of a queue that can be reacquired when a worker crashes using these functions.</p>

### Queue that can be retrieved even when worker crashes



<figure><a href="/reposts/0290/diagram-02.svg"><img loading="lazy" src="/reposts/0290/diagram-02.svg" alt="Diagram 2" /></a><figcaption><a href="/reposts/0290/diagram-02.mmd">Mermaid</a></figcaption></figure>

<details><summary>Diagram labels</summary><ul><li>(reacquisition worker)</li><li>(Former worker)</li><li>&quot;msg-42&quot; is **in-flight**</li><li>remain on queue but invisible</li><li>is not executed</li><li>&quot;msg-42&quot; revisible</li><li>(Automatic redelivery ready)</li><li>Message storage completed</li><li>returns &quot;msg-42&quot;</li><li>(become invisible)</li><li>Crash 🟥</li><li>30s timeout expired 🟢</li><li>Resend &quot;msg-42&quot;</li><li>Deletion complete</li><li>Lost avoidance success</li><li>Queue that can be retrieved even when worker crashes</li></ul></details>

<p>As before, after getting the message in (4), it crashes in (5).<br/> However, a timeout of the specified time is detected in (6), and it is reacquired by another Worker.<br/>
<br/></p>

## what causes this problem



<p>Now, let&#x27;s consider the cause of this data loss.<br/> In the &quot;case of data loss due to Worker crash&quot; mentioned earlier, data is deleted from the Queue at the same time as the message is retrieved.<br/> In other words, the cause is a combination of the following two things.</p>

<ol>

<li>

<p>Deleting data upon message retrieval</p>

</li>

<li>

<p>Worker crashes</p>

</li>

</ol>

<p>In other words, <strong> will not be deleted from the Queue until the processing completion is returned from the application side, so </strong> can be processed safely. <br/> <br/></p>

## Implementation example using existing data types



<p>Existing OSS uses two main methods when using Redis for Queue.</p>

<ul>

<li>

<p>Evacuate the retrieved messages to another queue and restore them after a certain period of time</p>

</li>

<li>

<p>Generates a lock for each message for a specified period of time, and returns the message to a retrievable message when the lock period expires.</p>

</li>

</ul>

<p>So how can we implement these atomically in Redis?<br/> In cases such as OSS, it seems common to implement using Lua scripts.<br/> For example, in BullMQ, the following Lua script atomically moves the message to the processing queue and then retrieves the message.<br/>
</p>

<p><a href="https://github.com/taskforcesh/bullmq/blob/master/src/commands/moveToActive-11.lua">bullmq/src/commands/moveToActive-11.lua at master · taskforcesh/bullmq</a></p>

<p>
<br/> The reason why Lua is used for such processing is that in a transaction using the Multi+Exec command, even if an error occurs in some commands, all other commands will be executed.<br/> For this reason, Lua seems to be preferred because it stores the value being processed in a variable, allows you to write logic, and has atomic behavior.</p>

<blockquote>

<p>Errors happening <em>after</em> <a href="https://redis.io/docs/latest/commands/exec/"><strong><code>EXEC</code></strong></a> instead are not handled in a special way: all the other commands will be executed even if some command fails during the transaction.</p>

</blockquote>

<p><a href="https://redis.io/docs/latest/develop/interact/transactions/">Transactions</a></p>

## Using Redis Stream



<p>Introduced in Redis version 5, Stream has functionality just for Pub/Sub.<br/> It may be a good idea to consider this when hiring a new employee.<br/>
</p>

<p><a href="https://redis.io/docs/latest/develop/data-types/streams/">Redis Streams</a></p>

<p>
<br/> Let&#x27;s take a look at an example implementation of a queue using Stream as below:</p>

```bash
$ redis-cli 
# 以降はredis-cliの対話シェル
# ストリームにメッセージを追加
127.0.0.1:6379> XADD mystream * field1 value1 field2 value2
"1748336513543-0"
# コンシューマグループを作成
127.0.0.1:6379> XGROUP CREATE mystream mygroup 0 MKSTREAM
OK
# グループからメッセージを読み取る
# 末尾の >  は未配信メッセージのみの指定
# https://redis.io/docs/latest/commands/xreadgroup/#:~:text=The%20special%20%3E%20ID%2C%20which%20means%20that%20the%20consumer%20want%20to%20receive%20only%20messages%20that%20were%20never%20delivered%20to%20any%20other%20consumer.%20It%20just%20means%2C%20give%20me%20new%20messages.
127.0.0.1:6379> XREADGROUP GROUP mygroup consumer1 COUNT 1 STREAMS mystream >
1) 1) "mystream"
   2) 1) 1) "1748336513543-0"
         2) 1) "field1"
            2) "value1"
            3) "field2"
            4) "value2"
# 保留中メッセージの取得
127.0.0.1:6379> XPENDING mystream mygroup
1) (integer) 1
2) "1748336513543-0"
3) "1748336513543-0"
4) 1) 1) "consumer1"
      2) "1"
# メッセージを処理後、ACK して Pending Entry Listから削除
127.0.0.1:6379> XACK mystream mygroup 1748336513543-0
(integer) 1
# エントリが消えていることを確認
127.0.0.1:6379> XPENDING mystream mygroup
1) (integer) 0
2) (nil)
3) (nil)
4) (nil)
```

## Presence of data loss in major libraries



<table> <thead> <tr> <th> language </th> <th> library </th> <th> Crash detection method </th> <th> Redelivery trigger </th> <th> Messages disappear when crashing </th> </tr> </thead> <tbody> <tr> <td> Node.js </td> <td> <a href="https://github.com/taskforcesh/bullmq">BullMQ</a> </td> <td> Job lock duration (lockDuration), worker heartbeat (lock auto-update) </td> <td> Regular execution </td> <td><a href="https://docs.bullmq.io/guide/workers/stalled-jobs"> None </a></td> </tr> <tr> <td> Node.js </td> <td> <a href="https://github.com/bee-queue/bee-queue">Bee-Queue</a> </td> <td> stallInterval (monitoring responses from workers) </td> <td> Regular execution </td> <td><a href="https://github.com/bee-queue/bee-queue/blob/master/README.md#stalling-jobs"> None </a></td> </tr> <tr> <td> Ruby </td> <td> <a href="https://sidekiq.org/">Sidekiq OSS</a> </td> <td> None </td> <td> None </td> <td><a href="https://github.com/sidekiq/sidekiq/wiki/Reliability"> Yes </a></td> </tr> <tr> <td> Ruby </td> <td> <a href="https://sidekiq.org/">Sidekiq Pro</a> </td> <td> Worker heartbeat (during super_fetch) </td> <td> Regular execution </td> <td><a href="https://github.com/sidekiq/sidekiq/wiki/Reliability#using-super_fetch"> None (when using super_fetch) </a></td> </tr> <tr> <td> Ruby </td> <td> <a href="https://github.com/resque/resque">Resque</a> </td> <td> None </td> <td> None </td> <td>- <a href="https://github.com/resque/resque/issues/300"> Yes </a> - <a href="https://github.com/resque/resque/blob/da70131fb6d48aa6cb6f58a8a28b9014f620bfb0/lib/resque/data_store.rb#L113"> (implemented) </a></td> </tr> <tr> <td> Go </td> <td> <a href="https://github.com/hibiken/asynq">Asynq</a> </td> <td> Worker heartbeat, task deadline (Timeout, Deadline) </td> <td> Regular execution </td> <td><a href="https://github.com/hibiken/asynq?tab=readme-ov-file#features"> None </a></td> </tr> </tbody> </table>

## Summary



<p>Implementations that use Redis Queue naively are at risk of data loss when the worker crashes.<br/> Especially when using Queue for applications where data loss cannot be tolerated, consider the redistribution mechanism in the event of a worker crash at the architectural level.<br/> Also, if you do not use a managed service, check the library implementation and trade-offs in the documentation, and make sure it matches your requirements before considering it.<br/>
<br/> Like this<strong>Crashes due to node failures or SIGKILLs are not limited to queues like this one, but applications that require high reliability should always be designed with this assumption in mind.</strong>。<br/> In particular, in distributed systems such as microservices, communication between various services is performed asynchronously,<strong>Often uncontrollable in a single transaction</strong>。<br/> Let&#x27;s explore the reliability required for an application, the architecture that achieves it, and the trade-offs between them to find the optimal balance.<br/>
<br/></p>

### We are looking for friends



<p>Hacomono Co., Ltd. is looking for people to work with us.<br/> We are looking for engineers who have a deep understanding of how technology works and the context in which it is needed, and who can assess the trade-offs and implement the appropriate implementation to meet business needs.<br/> At hacomono, we are looking for engineers who can design and implement architectures with high availability, systems that can be operated in a manner that maintains high reliability, and the transition to microservices.<br/>
<br/>
</p>

<p><a href="https://open.talentio.com/r/1/c/hacomono/embed/pages/104999">hacomono Co., Ltd. | Platform_Architect</a></p>

<p>
<br/>
<br/></p>

<hr/>

### 💁 Related articles



<p><a href="https://techblog.hacomono.jp/entry/2024/12/18/000000">Challenges and solutions for consistent time handling in distributed systems - Learning from Spanner TiDB CockroachDB - hacomono TECH BLOG</a></p>

<p><a href="https://techblog.hacomono.jp/entry/2025/03/25/110000">IaC orchestration starting with Terramate - hacomono TECH BLOG</a></p>

<p><a href="https://techblog.hacomono.jp/entry/2024/12/02/000000">Introduction/consideration of feature flag in hacomono - hacomono TECH BLOG</a></p>

<hr/>
