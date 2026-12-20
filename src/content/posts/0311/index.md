---
author: "Shuo Wu"
pubDatetime: 2026-12-19T16:17:58+00:00
modDatetime: 2026-12-19T16:59:20+00:00
timezone: "UTC"
title: "Limit Volume Replica Actual Space Usage｜限制 Longhorn 卷副本的实际空间占用"
contentType: "repost"
area: "storage-systems"
lang: "zh-CN"
draft: false
featured: false
tags: ["Longhorn", "Kubernetes", "Snapshots"]
description: "为什么 5 GB 的卷可能占用远超 5 GB 的磁盘空间？Shuo Wu 对比快照数量与总大小两种限制，并计算删除和清理快照时的空间峰值。"
bilingual: true
---

<link rel="stylesheet" href="/reposts/0311/figures.css">

<aside class="source-note">

- Shuo Wu · Longhorn Blog · [Limit Volume Replica Actual Space Usage](https://longhorn.io/blog/20251027-limit-volume-replica-actual-space-usage/) · 2025-10-27
- © 2019–2026 Longhorn, a Series of LF Projects, LLC · [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/) · 中文翻译、图示改绘与网页重排

</aside>

<aside class="translator-note reading-guide">

<div class="bilingual-unit">

<div lang="en">

**Reading guide**　How can overwriting a 5 GB volume once leave a single replica occupying 10 GB? For exact device identifiers, timestamps and command output, consult the original screenshots.

</div>

<div lang="zh-CN">

**导读**　声明容量为 5 GB 的卷，覆盖写一轮后，单个副本为什么可能占到 10 GB？ 中文改绘突出容量、快照链和操作结果。Take Snapshot 表示创建快照，VolumeAttachment 表示卷挂接信息。设备标识、时间戳和命令输出以英文原图为准。

</div>

</div>

</aside>

## Table of contents｜目录

- <div class="bilingual-unit">

  <div lang="en">

  [Overview](#overview)

  </div>

  <div lang="zh-CN">

  [概述](#overview)

  </div>

  </div>

- <div class="bilingual-unit">

  <div lang="en">

  [Prerequisite](#prerequisite)

  </div>

  <div lang="zh-CN">

  [前提条件](#prerequisite)

  </div>

  </div>

- <div class="bilingual-unit">

  <div lang="en">

  [Why a volume replica’s actual space usage can be greater than the spec size](#why-a-volume-replicas-actual-space-usage-can-be-greater-than-the-spec-size)

  </div>

  <div lang="zh-CN">

  [为什么卷副本实际占用的空间会超过卷的设定容量](#why-a-volume-replicas-actual-space-usage-can-be-greater-than-the-spec-size)

  </div>

  </div>

- <div class="bilingual-unit">

  <div lang="en">

  [How to rely on existing volume settings to limit the space usage](#how-to-rely-on-existing-volume-settings-to-limit-the-space-usage)

  </div>

  <div lang="zh-CN">

  [如何利用现有的卷设置限制空间占用](#how-to-rely-on-existing-volume-settings-to-limit-the-space-usage)

  </div>

  </div>

  - <div class="bilingual-unit">

    <div lang="en">

    [Why snapshot deletion and purge will consume extra space](#why-snapshot-deletion-and-purge-will-consume-extra-space)

    </div>

    <div lang="zh-CN">

    [为什么删除和清理快照会额外占用空间](#why-snapshot-deletion-and-purge-will-consume-extra-space)

    </div>

    </div>

  - <div class="bilingual-unit">

    <div lang="en">

    [Ideal Case](#ideal-case)

    </div>

    <div lang="zh-CN">

    [理想情况](#ideal-case)

    </div>

    </div>

    - <div class="bilingual-unit">

      <div lang="en">

      [If we choose `snapshot max count` for volume](#if-we-choose-snapshot-max-count-for-volume)

      </div>

      <div lang="zh-CN">

      [如果为卷设置 `snapshot max count`](#if-we-choose-snapshot-max-count-for-volume)

      </div>

      </div>

    - <div class="bilingual-unit">

      <div lang="en">

      [If we choose `snapshot max size` for volume](#if-we-choose-snapshot-max-size-for-volume)

      </div>

      <div lang="zh-CN">

      [如果为卷设置 `snapshot max size`](#if-we-choose-snapshot-max-size-for-volume)

      </div>

      </div>

  - <div class="bilingual-unit">

    <div lang="en">

    [Limitations](#limitations)

    </div>

    <div lang="zh-CN">

    [局限性](#limitations)

    </div>

    </div>

- <div class="bilingual-unit">

  <div lang="en">

  [More tips for disk space usage efficiency](#more-tips-for-disk-space-usage-efficiency)

  </div>

  <div lang="zh-CN">

  [提高磁盘空间利用率的其他建议](#more-tips-for-disk-space-usage-efficiency)

  </div>

  </div>

## Overview｜概述

<div class="bilingual-unit">

<div lang="en">

As some users know, a volume replica’s actual space usage can be greater than `volume.spec.size`. This unrestricted space consumption may be unexpected and can lead to disk pressure, node crashes, or even data loss.

</div>

<div lang="zh-CN">

一些用户已经知道，卷副本实际占用的空间可能大于 `volume.spec.size`。空间占用不受限制，可能出乎用户的意料，也可能导致磁盘空间紧张、节点崩溃，甚至数据丢失。

</div>

</div>

<div class="bilingual-unit">

<div lang="en">

This blog introduces several approaches to help limit space usage.

</div>

<div lang="zh-CN">

本文介绍几种有助于限制空间占用的方法。

</div>

</div>

<blockquote style="quotes: none">

<div class="bilingual-unit">

<div lang="en">

**Note**: This blog provides a secondary solution. The primary solution is tracked [here](https://github.com/longhorn/longhorn/issues/11666).

</div>

<div lang="zh-CN">

**说明**　本文提供的是一种备选方案。主要方案的进展可以在[这里](https://github.com/longhorn/longhorn/issues/11666)跟踪。

</div>

</div>

</blockquote>

## Prerequisite｜前提条件

<div class="bilingual-unit">

<div lang="en">

Longhorn version: **1.6.0** or later.

</div>

<div lang="zh-CN">

使用 Longhorn **1.6.0** 或更高版本。

</div>

</div>

<div class="bilingual-unit">

<div lang="en">

The volume settings `Snapshot Max Count` and `Snapshot Max Size` mentioned in this article were introduced in version 1.6.0.

</div>

<div lang="zh-CN">

本文涉及的两项卷设置 `Snapshot Max Count` 和 `Snapshot Max Size` 都是在 1.6.0 版中引入的。

</div>

</div>

<aside class="translator-note edition-note" id="lh-note-18">

<div class="bilingual-unit">

<div lang="en">

**Editor’s note · Units in the examples**　The calculations use GB. The UI displays Gi and the terminal’s SIZE column reports bytes. All estimates are per replica. A screenshot records a single point in time, which may differ from the theoretical peak.

</div>

<div lang="zh-CN">

**译注 · 算式与截图的单位**　原文算式沿用 GB，控制台截图显示 Gi，终端的 SIZE 列给出字节数。所有估算都针对一个副本。截图中的瞬时读数与理论峰值要分开看。

</div>

</div>

</aside>

## Why a volume replica’s actual space usage can be greater than the spec size｜为什么卷副本实际占用的空间会超过卷的设定容量

<div class="bilingual-unit">

<div lang="en">

The main reason is the **snapshot mechanism**. Snapshots allow Longhorn to retain historical data in addition to the current data, which increases storage usage.

</div>

<div lang="zh-CN">

主要原因是**快照机制**。借助快照，Longhorn 可以在保存当前数据的同时保留历史数据，因此会占用更多存储空间。

</div>

</div>

<div class="bilingual-unit">

<div lang="en">

For example, consider a volume with a spec size of 5 GB. The user writes 5 GB of `data1`, creates a snapshot, then overwrites it with another 5 GB of `data2`. The replica will look like this:

</div>

<div lang="zh-CN">

例如，假设一个卷的设定容量为 5 GB。用户先写入 5 GB 的 `data1`，创建一个快照，再写入 5 GB 的 `data2`，覆盖原有数据。此时副本的结构如下。

</div>

</div>

<figure id="lh-figure-0">

<p lang="zh-CN"><strong>英文字符图</strong></p>

```text
+--------------+             +--------------+
|   snapshot   +------------>| volume head  |
|   data1(5G)  |             |  data2(5G)   |
+--------------+             +--------------+
```

<p lang="zh-CN"><strong>中文改绘</strong> · ImageGen</p>

[![中文改绘：5 GB 的快照与 5 GB 的卷头各自保留一份数据](/reposts/0311/longhorn-bilingual-06-00-zh.png)](/reposts/0311/longhorn-bilingual-06-00-zh.png)

</figure>

<aside class="translator-note figure-guide">

<div class="bilingual-unit">

<div lang="en">

**Reading the figure**　The snapshot preserves the original 5 GB of data1. Writing data2 to the same logical range adds another 5 GB to the volume head, for a total of 10 GB on this replica.

</div>

<div lang="zh-CN">

**读图**　先写数据 1，拍快照，再以数据 2 覆盖同一逻辑范围。快照保留了旧块，卷头保存新块。两份数据相加，共占 10 GB。

</div>

</div>

</aside>

<div class="bilingual-unit">

<div lang="en">

In this case, Longhorn uses an additional 5 GB to store the snapshot data (`data1`), for a total of 10 GB. Even though the original 5 GB appears overwritten, Longhorn retains it because snapshots are immutable, and users may need to revert to them if the current data becomes corrupted.

</div>

<div lang="zh-CN">

在这个例子中，Longhorn 额外使用 5 GB 空间存储快照数据（`data1`），总共占用 10 GB。虽然最初的 5 GB 数据看起来已经被覆盖，但快照不可变，而且当前数据一旦损坏，用户可能需要回退到快照，因此 Longhorn 仍会保留这些数据。

</div>

</div>

<div class="bilingual-unit">

<div lang="en">

For more details about Longhorn’s snapshot mechanism, see the [Longhorn documentation - Volumes](https://longhorn.io/docs/latest/nodes-and-volumes/volumes/volume-size/).

</div>

<div lang="zh-CN">

关于 Longhorn 快照机制的更多细节，请参阅 [Longhorn 文档中的卷大小说明](https://longhorn.io/docs/latest/nodes-and-volumes/volumes/volume-size/)。

</div>

</div>

## How to rely on existing volume settings to limit the space usage｜如何利用现有的卷设置限制空间占用

<div class="bilingual-unit">

<div lang="en">

A volume replica consists of **snapshots** and one **volume head**. The maximum size of each snapshot or the volume head equals the volume spec size. Therefore, after setting `Snapshot Max Count` or `Snapshot Max Size`, the maximum possible space usage of a volume replica becomes predictable — in other words, we are limiting the replica’s maximum space consumption.

</div>

<div lang="zh-CN">

一个卷副本由若干**快照**和一个**卷头**（volume head）组成。每个快照和卷头的大小上限都等于卷的设定容量。因此，设置 `Snapshot Max Count` 或 `Snapshot Max Size` 后，就能预估单个卷副本最多可能占用多少空间。换句话说，我们给副本的空间占用设定了上限。

</div>

</div>

<div class="bilingual-unit">

<div lang="en">

`Snapshot Max Count` can be set globally for all volumes in **Settings**, or individually per volume in volume spec. It limits maximum snapshot count for a volume. The value should be between 2 and 250.

</div>

<div lang="zh-CN">

`Snapshot Max Count` 可以在 **Settings** 中为所有卷统一设置，也可以在单个卷的规约中单独设置。它限制一个卷最多能有多少个快照，取值应在 2 到 250 之间。

</div>

</div>

<div class="bilingual-unit">

<div lang="en">

`Snapshot Max Size` can only be set individually per volume in volume spec. This setting limits maximum aggregate size of snapshots for a specific volume. You can specify “0” or any value larger than Volume.Spec.Size multiplied by 2. You must double the value of Volume.Spec.Size because Longhorn requires at least two snapshots to function properly.

</div>

<div lang="zh-CN">

`Snapshot Max Size` 只能在各卷的规约中单独设置，用来限制该卷所有快照的总大小。可以指定“0”，也可以指定任意大于 Volume.Spec.Size 两倍的值。之所以要以 Volume.Spec.Size 的两倍为基准，是因为 Longhorn 至少需要两个快照才能正常工作。

</div>

</div>

<div class="bilingual-unit">

<div lang="en">

For more details about these 2 settings, see the [Longhorn documentation - Volumes Specific Settings](https://longhorn.io/docs/latest/snapshots-and-backups/snapshot-space-management/#volume-specific-settings).

</div>

<div lang="zh-CN">

关于这两项设置的更多细节，请参阅 [Longhorn 文档中针对单个卷的设置](https://longhorn.io/docs/latest/snapshots-and-backups/snapshot-space-management/#volume-specific-settings)。

</div>

</div>

<div class="bilingual-unit">

<div lang="en">

When using **snapshot max size**, ideally:

</div>

<div lang="zh-CN">

使用**快照总大小上限**时，理想情况如下。

</div>

</div>

- <div class="bilingual-unit">

  <div lang="en">

  Without considering snapshot deletion/purge, the maximum space a replica can occupy is `<snapshot max size> + <volume spec size> * 1`. `<volume spec size> * 1` accounts for the volume head.

  </div>

  <div lang="zh-CN">

  不考虑删除和清理快照时，单个副本最多占用 `<snapshot max size> + <volume spec size> * 1` 的空间。其中 `<volume spec size> * 1` 是卷头占用的空间。

  </div>

  </div>

- <div class="bilingual-unit">

  <div lang="en">

  If we include the temporary space used during deletion/purge, the maximum becomes `<snapshot max size> + <volume spec size> * 2`. `<volume spec size> * 2` accounts for the volume head, plus the temporary space used during deletion/purge.

  </div>

  <div lang="zh-CN">

  如果把删除和清理期间占用的临时空间也算进去，上限就变为 `<snapshot max size> + <volume spec size> * 2`。其中 `<volume spec size> * 2` 包含卷头占用的空间，以及删除和清理期间占用的临时空间。

  </div>

  </div>

<div class="bilingual-unit">

<div lang="en">

When using **snapshot max count**, ideally:

</div>

<div lang="zh-CN">

使用**快照数量上限**时，理想情况如下。

</div>

</div>

- <div class="bilingual-unit">

  <div lang="en">

  Snapshot deletion/purge does not generate extra snapshots, so we can ignore it here. The maximum space a replica can occupy is `(<snapshot max count> + 1) * <volume spec size>`. The extra `1` accounts for the volume head.

  </div>

  <div lang="zh-CN">

  删除和清理快照不会产生额外的快照，因此这里可以忽略这两项操作。单个副本最多占用的空间为 `(<snapshot max count> + 1) * <volume spec size>`。额外加上的 `1` 代表卷头。

  </div>

  </div>

### Why snapshot deletion and purge will consume extra space｜为什么删除和清理快照会额外占用空间

<div class="bilingual-unit">

<div lang="en">

When deleting a snapshot, Longhorn merges the data from the deleting snapshot into its child snapshot (the next one in the chain). During this process, Longhorn temporarily copies the child snapshot’s data to the deleting snapshot, which causes **temporary extra space usage**.

</div>

<div lang="zh-CN">

删除快照时，Longhorn 会把待删除快照中的数据合并到它的子快照中，也就是快照链上的下一个快照。在这个过程中，Longhorn 会临时将子快照的数据复制到待删除的快照中，因此会**暂时占用额外的空间**。

</div>

</div>

### Ideal Case｜理想情况

<div class="bilingual-unit">

<div lang="en">

Let’s consider an example as the **ideal case**: Assume a volume with a 5 GB spec size. We want to **strictly** ensure (including during deletion/purge) that each replica does not use more than 23 GB.

</div>

<div lang="zh-CN">

用下面的例子说明**理想情况**。假定卷的设定容量是 5 GB，我们希望**严格**保证每个副本占用的空间不超过 23 GB，即使在删除和清理期间也一样。

</div>

</div>

#### If we choose `snapshot max count` for volume｜如果为卷设置 `snapshot max count`

- <div class="bilingual-unit">

  <div lang="en">

  Set the value to `3`.

  </div>

  <div lang="zh-CN">

  将该值设为 `3`。

  </div>

  </div>

- <div class="bilingual-unit">

  <div lang="en">

  In this example, `snap1`, `snap2`, and `snap3` are each 5 GB.

  </div>

  <div lang="zh-CN">

  在这个例子中，`snap1`、`snap2` 和 `snap3` 各占 5 GB。

  </div>

  </div>

- <div class="bilingual-unit">

  <div lang="en">

  The volume head typically occupies 5 GB at most, so total usage per replica is 20 GB.

  </div>

  <div lang="zh-CN">

  卷头通常最多占用 5 GB，因此每个副本总共占用 20 GB。

  </div>

  </div>

- <div class="bilingual-unit">

  <div lang="en">

  Since each snapshot already reaches the spec size, deleting snapshots and purging does not require extra space.

  </div>

  <div lang="zh-CN">

  由于每个快照的大小都已经达到卷的设定容量，删除和清理快照无须额外空间。

  </div>

  </div>

<div class="bilingual-unit">

<div lang="en">

Therefore, the maximum usage remains **20 GB**.

</div>

<div lang="zh-CN">

因此，最大空间占用仍为 **20 GB**。

</div>

</div>

<figure id="lh-figure-1">

<p lang="zh-CN"><strong>英文原图 · 截图 1</strong></p>

[![理想情况下按快照数量限制空间占用](/reposts/0311/vol_limit_snap_count_ideal_case.png)](/reposts/0311/vol_limit_snap_count_ideal_case.png)

<p lang="zh-CN"><strong>中文改绘</strong> · ImageGen</p>

[![中文改绘：理想情况下按快照数量限制空间占用](/reposts/0311/longhorn-bilingual-06-01-zh.png)](/reposts/0311/longhorn-bilingual-06-01-zh.png)

</figure>

<aside class="translator-note figure-guide">

<div class="bilingual-unit">

<div lang="en">

**Reading the figure**　The volume size is 5 Gi and Actual Size is 20 Gi. The timeline shows snap1 through snap3. The log explains why snap4 failed: the snapshot count has reached the snapshotMaxCount limit of 3.

</div>

<div lang="zh-CN">

**读图**　卷大小 5 Gi，实际占用 20 Gi。时间线上已有 snap1～snap3。日志显示快照数达到 `snapshotMaxCount` 的上限 3，创建 snap4 失败。

</div>

</div>

</aside>

#### If we choose `snapshot max size` for volume｜如果为卷设置 `snapshot max size`

- <div class="bilingual-unit">

  <div lang="en">

  Set the value to `13GB`.

  </div>

  <div lang="zh-CN">

  将该值设为 `13GB`。

  </div>

  </div>

- <div class="bilingual-unit">

  <div lang="en">

  In this example: `snap1` = 0 GB, `snap2` = 5 GB, `snap3` = 5 GB, `snap4` = 3 GB.

  </div>

  <div lang="zh-CN">

  在这个例子中，`snap1` 为 0 GB，`snap2` 为 5 GB，`snap3` 为 5 GB，`snap4` 为 3 GB。

  </div>

  </div>

- <div class="bilingual-unit">

  <div lang="en">

  The volume head typically occupies 5 GB, so the total size per replica is 18 GB.

  </div>

  <div lang="zh-CN">

  卷头通常占用 5 GB，因此每个副本总共占用 18 GB。

  </div>

  </div>

- <figure id="lh-figure-2">

  <p lang="zh-CN"><strong>英文原图 · 截图 2</strong></p>

  [![理想情况下按快照总大小设限，清理前的状态](/reposts/0311/vol_limit_snap_size_ideal_case_before_purge.png)](/reposts/0311/vol_limit_snap_size_ideal_case_before_purge.png)

  <p lang="zh-CN"><strong>中文改绘</strong> · ImageGen</p>

  [![中文改绘：理想情况下按快照总大小设限，清理前的状态](/reposts/0311/longhorn-bilingual-06-02-zh.png)](/reposts/0311/longhorn-bilingual-06-02-zh.png)

  </figure>

  <aside class="translator-note figure-guide">

  <div class="bilingual-unit">

  <div lang="en">

  **Reading the figure**　Before the purge, Actual Size is 18 Gi. In the SIZE column, snap1 is empty, snap2 and snap3 are about 5 Gi each, and snap4 is about 3 Gi.

  </div>

  <div lang="zh-CN">

  **读图**　清理前，左侧 Actual Size 为 18 Gi。下面的 SIZE 一列中，snap1 为 0，snap2 和 snap3 各约 5 Gi，snap4 约 3 Gi。

  </div>

  </div>

  </aside>

- <div class="bilingual-unit">

  <div lang="en">

  When deleting `snap1` and triggering a purge, an extra 5 GB is temporarily used to merge `snap1` and `snap2`, since Longhorn copies `snap2`’s data into the deleting snap1. This is why `snap1` shows ~5 GB instead of 0 GB in the screenshot.

  </div>

  <div lang="zh-CN">

  删除 `snap1` 并触发清理时，合并 `snap1` 和 `snap2` 需要临时多用 5 GB 空间，因为 Longhorn 会将 `snap2` 中的数据复制到待删除的 snap1 中。这就是为什么截图中的 `snap1` 显示约 5 GB，而非 0 GB。

  </div>

  </div>

- <div class="bilingual-unit">

  <div lang="en">

  At the peak of deletion/purge, the volume’s total size reaches its theoretical maximum of `13 GB + 5 GB + 5 GB = 23 GB`.

  </div>

  <div lang="zh-CN">

  在删除和清理的高峰期，卷占用的总空间达到理论上限 `13 GB + 5 GB + 5 GB = 23 GB`。

  </div>

  </div>

- <figure id="lh-figure-3">

  <p lang="zh-CN"><strong>英文原图 · 截图 3</strong></p>

  [![理想情况下按快照总大小设限，清理期间的状态](/reposts/0311/vol_limit_snap_size_ideal_case_during_purge.png)](/reposts/0311/vol_limit_snap_size_ideal_case_during_purge.png)

  <p lang="zh-CN"><strong>中文改绘</strong> · ImageGen</p>

  [![中文改绘：理想情况下按快照总大小设限，清理期间的状态](/reposts/0311/longhorn-bilingual-06-03-zh.png)](/reposts/0311/longhorn-bilingual-06-03-zh.png)

  </figure>

  <aside class="translator-note figure-guide">

  <div class="bilingual-unit">

  <div lang="en">

  **Reading the figure**　With deletion of snap1 at 88%, Actual Size has reached 22.7 Gi. This is an instantaneous reading. The text calculates the theoretical peak separately.

  </div>

  <div lang="zh-CN">

  **读图**　清理 snap1 时，删除进度为 88%，实际占用已到 22.7 Gi。截图记录的是某一时刻的读数，正文另算了理论峰值。

  </div>

  </div>

  </aside>

- <div class="bilingual-unit">

  <div lang="en">

  Because the existing snapshots already total `13 GB`, creating another snapshot will be rejected.

  </div>

  <div lang="zh-CN">

  由于现有快照的总大小已经达到 `13 GB`，再创建一个快照的请求就会被拒绝。

  </div>

  </div>

- <figure id="lh-figure-4">

  <p lang="zh-CN"><strong>英文原图 · 截图 4</strong></p>

  [![快照达到上限后尝试再创建一个快照](/reposts/0311/vol_limit_snap_size_ideal_case_try_snap_create.png)](/reposts/0311/vol_limit_snap_size_ideal_case_try_snap_create.png)

  <p lang="zh-CN"><strong>中文改绘</strong> · ImageGen</p>

  [![中文改绘：快照达到上限后尝试再创建一个快照](/reposts/0311/longhorn-bilingual-06-04-zh.png)](/reposts/0311/longhorn-bilingual-06-04-zh.png)

  </figure>

  <aside class="translator-note figure-guide">

  <div class="bilingual-unit">

  <div lang="en">

  **Reading the figure**　Actual Size is back down to 18 Gi. The remaining snapshot allowance cannot accommodate the volume head, so the request to create snap5 fails. This error alone does not establish that the physical disk is full.

  </div>

  <div lang="zh-CN">

  **读图**　实际占用回到 18 Gi。创建 snap5 被拒绝，日志说快照剩余额度容不下当前卷头。这个报错本身不足以判断整块物理盘是否已满。

  </div>

  </div>

  </aside>

### Limitations｜局限性

<div class="bilingual-unit">

<div lang="en">

These two settings cannot provide a **fine-grained** limit on space usage. Let’s see why.

</div>

<div lang="zh-CN">

这两项设置都无法**精细地**限制空间占用。下面来看看原因。

</div>

</div>

- <div class="bilingual-unit">

  <div lang="en">

  In the ideal case above:

  </div>

  <div lang="zh-CN">

  以上面的理想情况为例。

  </div>

  </div>

  - <div class="bilingual-unit">

    <div lang="en">

    With `snapshot max count = 3`, the volume uses up to 20 GB — below the intended limit.

    </div>

    <div lang="zh-CN">

    当 `snapshot max count = 3` 时，卷最多占用 20 GB，低于我们希望设定的上限。

    </div>

    </div>

  - <div class="bilingual-unit">

    <div lang="en">

    With `snapshot max size = 13 GB`, the volume reaches 23 GB only if the total snapshot size exactly equals 13 GB — which rarely happens in real-world scenarios.

    </div>

    <div lang="zh-CN">

    当 `snapshot max size = 13 GB` 时，只有快照总大小恰好等于 13 GB，卷的空间占用才会达到 23 GB。这在实际场景中很少发生。

    </div>

    </div>

- <div class="bilingual-unit">

  <div lang="en">

  In practice, snapshot sizes are unpredictable and rarely match the spec size. For example, if each snapshot actually uses 4 GB:

  </div>

  <div lang="zh-CN">

  在实践中，快照的大小难以预测，也很少刚好等于卷的设定容量。例如，假设每个快照实际占用 4 GB。

  </div>

  </div>

  - <div class="bilingual-unit">

    <div lang="en">

    **Using `snapshot max count = 3`**: When deleting a random snapshot and triggering purge, the volume’s maximum usage is `4 GB × 2 (remaining snapshots) + 5 GB (temporary purge space) + 5 GB (volume head) = 16 GB`.

    </div>

    <div lang="zh-CN">

    **使用 `snapshot max count = 3`** 时，任意删除一个快照并触发清理，原文列出的最大空间占用算式为 `4 GB × 2 （剩余快照） + 5 GB （清理临时空间） + 5 GB （卷头） = 16 GB`。

    </div>

    </div>

    <aside class="translator-note edition-note" id="lh-note-57">

    <div class="bilingual-unit">

    <div lang="en">

    **Editor’s note · Arithmetic correction**　The terms above add up to **18 GB**, not the published 16 GB: `4 × 2 + 5 + 5 = 18`. The screenshots use a different example with roughly 3 Gi per snapshot. Substituting 3 for 4 gives `3 × 2 + 5 + 5 = 16`.

    </div>

    <div lang="zh-CN">

    **译注 · 原文算式有误**　按原文列出的数字，`4 × 2 + 5 + 5 = 18`，所以结果应为 **18 GB**。原文写成了 16 GB。下方截图是另一组数据，单个快照约 3 Gi。把 4 换成 3，才有 `3 × 2 + 5 + 5 = 16`。两组假设不能混用。

    </div>

    </div>

    </aside>

    - <figure id="lh-figure-5">

      <p lang="zh-CN"><strong>英文原图 · 截图 5</strong></p>

      [![非理想情况下按快照数量设限，清理前的状态](/reposts/0311/vol_limit_snap_count_non_ideal_case_before_purge.png)](/reposts/0311/vol_limit_snap_count_non_ideal_case_before_purge.png)

      <p lang="zh-CN"><strong>中文改绘</strong> · ImageGen</p>

      [![中文改绘：非理想情况下按快照数量设限，清理前的状态](/reposts/0311/longhorn-bilingual-06-05-zh.png)](/reposts/0311/longhorn-bilingual-06-05-zh.png)

      </figure>

      <aside class="translator-note figure-guide">

      <div class="bilingual-unit">

      <div lang="en">

      **Reading the figure**　In the count-limited example, the SIZE column shows 3,221,229,568 bytes (about 3 Gi) for each of snap1, snap2 and snap3. The calculation in the text instead assumes 4 GB per snapshot.

      </div>

      <div lang="zh-CN">

      **读图**　按数量限制的实测截图中，snap1、snap2 和 snap3 的 SIZE 均为 `3221229568` 字节，约 3 Gi。请把这组数据和上文假设的每个快照 4 GB 分开看。

      </div>

      </div>

      </aside>

    - <figure id="lh-figure-6">

      <p lang="zh-CN"><strong>英文原图 · 截图 6</strong></p>

      [![非理想情况下按快照数量设限，清理期间的状态](/reposts/0311/vol_limit_snap_count_non_ideal_case_during_purge.png)](/reposts/0311/vol_limit_snap_count_non_ideal_case_during_purge.png)

      <p lang="zh-CN"><strong>中文改绘</strong> · ImageGen</p>

      [![中文改绘：非理想情况下按快照数量设限，清理期间的状态](/reposts/0311/longhorn-bilingual-06-06-zh.png)](/reposts/0311/longhorn-bilingual-06-06-zh.png)

      </figure>

      <aside class="translator-note figure-guide">

      <div class="bilingual-unit">

      <div lang="en">

      **Reading the figure**　Actual Size reads 15.7 Gi while deletion of snap1 is 89% complete. Compare the size on the left with the progress indicator below to see the temporary space used by the purge.

      </div>

      <div lang="zh-CN">

      **读图**　删除 snap1 的进度为 89% 时，实际占用为 15.7 Gi。同步查看左侧的 Actual Size 与下方删除进度，可以看到清理阶段也需要空间。

      </div>

      </div>

      </aside>

  - <div class="bilingual-unit">

    <div lang="en">

    **Using `snapshot max size = 13 GB`**: Suppose we create 5 snapshots — four at 3 GB each, and one empty (`snap2`). The total snapshot size is 12 GB. When deleting `snap2` and triggering purge, the volume’s maximum usage is `3 GB × 4 (snapshots) + 3 GB (temporary purge) + 5 GB (volume head) = 20 GB`.

    </div>

    <div lang="zh-CN">

    **使用 `snapshot max size = 13 GB`** 时，假设创建了 5 个快照，其中 4 个各占 3 GB，另一个是空快照（`snap2`），快照总大小为 12 GB。删除 `snap2` 并触发清理时，卷的最大空间占用为 `3 GB × 4 （快照） + 3 GB （清理临时空间） + 5 GB （卷头） = 20 GB`。

    </div>

    </div>

    - <figure id="lh-figure-7">

      <p lang="zh-CN"><strong>英文原图 · 截图 7</strong></p>

      [![非理想情况下按快照总大小设限，清理前的状态](/reposts/0311/vol_limit_snap_size_non_ideal_case_before_purge.png)](/reposts/0311/vol_limit_snap_size_non_ideal_case_before_purge.png)

      <p lang="zh-CN"><strong>中文改绘</strong> · ImageGen</p>

      [![中文改绘：非理想情况下按快照总大小设限，清理前的状态](/reposts/0311/longhorn-bilingual-06-07-zh.png)](/reposts/0311/longhorn-bilingual-06-07-zh.png)

      </figure>

      <aside class="translator-note figure-guide">

      <div class="bilingual-unit">

      <div lang="en">

      **Reading the figure**　With a limit on total snapshot size, snap2 is empty. Each of the other four snapshots occupies about 3 Gi. The volume head brings Actual Size to 17 Gi.

      </div>

      <div lang="zh-CN">

      **读图**　按快照总大小限制时，五个快照中 snap2 的 SIZE 为 0，其他四个均约 3 Gi。加上卷头后，实际占用为 17 Gi。

      </div>

      </div>

      </aside>

    - <figure id="lh-figure-8">

      <p lang="zh-CN"><strong>英文原图 · 截图 8</strong></p>

      [![非理想情况下按快照总大小设限，清理期间的状态](/reposts/0311/vol_limit_snap_size_non_ideal_case_during_purge.png)](/reposts/0311/vol_limit_snap_size_non_ideal_case_during_purge.png)

      <p lang="zh-CN"><strong>中文改绘</strong> · ImageGen</p>

      [![中文改绘：非理想情况下按快照总大小设限，清理期间的状态](/reposts/0311/longhorn-bilingual-06-08-zh.png)](/reposts/0311/longhorn-bilingual-06-08-zh.png)

      </figure>

      <aside class="translator-note figure-guide">

      <div class="bilingual-unit">

      <div lang="en">

      **Reading the figure**　As the empty snap2 is purged, deletion reaches 88% and Actual Size is 19.7 Gi. In the list below, READYTOUSE for snap2 is false and SIZE has grown from zero.

      </div>

      <div lang="zh-CN">

      **读图**　清理原本为空的 snap2 时，删除进度为 88%，实际占用为 19.7 Gi。下方列表里 snap2 的 READYTOUSE 变为 false，SIZE 已从 0 增长。

      </div>

      </div>

      </aside>

- <div class="bilingual-unit">

  <div lang="en">

  Therefore, the actual maximum space usage may be **lower** than the theoretical maximum, resulting in **unused reserved space**. These settings provide only a rough limit.

  </div>

  <div lang="zh-CN">

  因此，实际空间占用的峰值可能**低于**理论上限，导致**部分预留空间闲置**。这些设置只能粗略地限定空间占用。

  </div>

  </div>

- <div class="bilingual-unit">

  <div lang="en">

  Additionally, when snapshot count or size reaches its limit, new snapshot creation will fail. In that case, you may need to:

  </div>

  <div lang="zh-CN">

  此外，快照数量或大小达到上限时，新快照就会创建失败。此时你可能需要采取以下措施。

  </div>

  </div>

  - <div class="bilingual-unit">

    <div lang="en">

    Stop any stuck snapshots.

    </div>

    <div lang="zh-CN">

    停止卡住的快照操作。

    </div>

    </div>

  - <div class="bilingual-unit">

    <div lang="en">

    Clean up existing snapshots before creating new ones.

    </div>

    <div lang="zh-CN">

    在创建新快照之前先清理已有快照。

    </div>

    </div>

## More tips for disk space usage efficiency｜提高磁盘空间利用率的其他建议

<div class="bilingual-unit">

<div lang="en">

To further improve disk space efficiency, we recommend:

</div>

<div lang="zh-CN">

为进一步提高磁盘空间利用率，我们建议采取以下措施。

</div>

</div>

1. <div class="bilingual-unit">

   <div lang="en">

   Set up recurring `snapshot-cleanup` or `snapshot-delete` jobs.

   </div>

   <div lang="zh-CN">

   设置定期执行的 `snapshot-cleanup` 或 `snapshot-delete` 任务。

   </div>

   </div>

2. <div class="bilingual-unit">

   <div lang="en">

   Set up recurring `filesystem-trim` jobs, and enable `Allow Snapshots Removal During Trim` if snapshots are less critical.

   </div>

   <div lang="zh-CN">

   设置定期执行的 `filesystem-trim` 任务。如果快照不太重要，还可以启用 `Allow Snapshots Removal During Trim`。

   </div>

   </div>

   <blockquote style="quotes: none">

   <div class="bilingual-unit">

   <div lang="en">

   **Note**: [Issue #11670](https://github.com/longhorn/longhorn/issues/11670) affects filesystem trim behavior.

   </div>

   <div lang="zh-CN">

   **注意**　[问题 #11670](https://github.com/longhorn/longhorn/issues/11670) 会影响文件系统的 trim 行为。

   </div>

   </div>

   </blockquote>

3. <div class="bilingual-unit">

   <div lang="en">

   Monitor space usage with metrics such as [`longhorn_volume_actual_size_bytes`](https://longhorn.io/docs/latest/monitoring/metrics/). This can serve as an early warning and allow manual intervention before disks become full.

   </div>

   <div lang="zh-CN">

   通过 [`longhorn_volume_actual_size_bytes`](https://longhorn.io/docs/latest/monitoring/metrics/) 等指标监测空间占用，以便及早发现问题，在磁盘写满前人工介入。

   </div>

   </div>
