---
author: "Shuo Wu"
pubDatetime: 2026-12-19T16:17:58+00:00
modDatetime: 2026-12-19T16:59:20+00:00
timezone: "UTC"
title: "Limit Volume Replica Actual Space Usage"
contentType: "repost"
area: "storage-systems"
lang: "en"
draft: false
featured: false
tags: ["Longhorn", "Kubernetes", "Snapshots"]
description: "Why a 5 GB volume can occupy far more disk space, how snapshot count and size limits differ, and how to account for temporary space during a purge."
sourceDigest: "f6e88da216bf1addd0368e9912d7c1d598e9281afb1f237305d7aefeeff4e7fe"
---

<link rel="stylesheet" href="/reposts/0311/figures.css">

<aside class="source-note">

- Shuo Wu · Longhorn Blog · [Limit Volume Replica Actual Space Usage](https://longhorn.io/blog/20251027-limit-volume-replica-actual-space-usage/) · 2025-10-27
- © 2019–2026 Longhorn, a Series of LF Projects, LLC · [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/) · Web edition

</aside>

<aside class="translator-note reading-guide">

**Reading guide**　How can overwriting a 5 GB volume once leave a single replica occupying 10 GB? For exact device identifiers, timestamps and command output, consult the original screenshots.

</aside>

## Table of contents

- [Overview](#overview)

- [Prerequisite](#prerequisite)

- [Why a volume replica’s actual space usage can be greater than the spec size](#why-a-volume-replicas-actual-space-usage-can-be-greater-than-the-spec-size)

- [How to rely on existing volume settings to limit the space usage](#how-to-rely-on-existing-volume-settings-to-limit-the-space-usage)

  - [Why snapshot deletion and purge will consume extra space](#why-snapshot-deletion-and-purge-will-consume-extra-space)

  - [Ideal Case](#ideal-case)

    - [If we choose `snapshot max count` for volume](#if-we-choose-snapshot-max-count-for-volume)

    - [If we choose `snapshot max size` for volume](#if-we-choose-snapshot-max-size-for-volume)

  - [Limitations](#limitations)

- [More tips for disk space usage efficiency](#more-tips-for-disk-space-usage-efficiency)

## Overview

As some users know, a volume replica’s actual space usage can be greater than `volume.spec.size`. This unrestricted space consumption may be unexpected and can lead to disk pressure, node crashes, or even data loss.

This blog introduces several approaches to help limit space usage.

<blockquote style="quotes: none">

**Note**: This blog provides a secondary solution. The primary solution is tracked [here](https://github.com/longhorn/longhorn/issues/11666).

</blockquote>

## Prerequisite

Longhorn version: **1.6.0** or later.

The volume settings `Snapshot Max Count` and `Snapshot Max Size` mentioned in this article were introduced in version 1.6.0.

<aside class="translator-note edition-note" id="lh-note-18">

**Editor’s note · Units in the examples**　The calculations use GB. The UI displays Gi and the terminal’s SIZE column reports bytes. All estimates are per replica. A screenshot records a single point in time, which may differ from the theoretical peak.

</aside>

## Why a volume replica’s actual space usage can be greater than the spec size

The main reason is the **snapshot mechanism**. Snapshots allow Longhorn to retain historical data in addition to the current data, which increases storage usage.

For example, consider a volume with a spec size of 5 GB. The user writes 5 GB of `data1`, creates a snapshot, then overwrites it with another 5 GB of `data2`. The replica will look like this:

<figure id="lh-figure-0">

```text
+--------------+             +--------------+
|   snapshot   +------------>| volume head  |
|   data1(5G)  |             |  data2(5G)   |
+--------------+             +--------------+
```

</figure>

<aside class="translator-note figure-guide">

**Reading the figure**　The snapshot preserves the original 5 GB of data1. Writing data2 to the same logical range adds another 5 GB to the volume head, for a total of 10 GB on this replica.

</aside>

In this case, Longhorn uses an additional 5 GB to store the snapshot data (`data1`), for a total of 10 GB. Even though the original 5 GB appears overwritten, Longhorn retains it because snapshots are immutable, and users may need to revert to them if the current data becomes corrupted.

For more details about Longhorn’s snapshot mechanism, see the [Longhorn documentation - Volumes](https://longhorn.io/docs/latest/nodes-and-volumes/volumes/volume-size/).

## How to rely on existing volume settings to limit the space usage

A volume replica consists of **snapshots** and one **volume head**. The maximum size of each snapshot or the volume head equals the volume spec size. Therefore, after setting `Snapshot Max Count` or `Snapshot Max Size`, the maximum possible space usage of a volume replica becomes predictable — in other words, we are limiting the replica’s maximum space consumption.

`Snapshot Max Count` can be set globally for all volumes in **Settings**, or individually per volume in volume spec. It limits maximum snapshot count for a volume. The value should be between 2 and 250.

`Snapshot Max Size` can only be set individually per volume in volume spec. This setting limits maximum aggregate size of snapshots for a specific volume. You can specify “0” or any value larger than Volume.Spec.Size multiplied by 2. You must double the value of Volume.Spec.Size because Longhorn requires at least two snapshots to function properly.

For more details about these 2 settings, see the [Longhorn documentation - Volumes Specific Settings](https://longhorn.io/docs/latest/snapshots-and-backups/snapshot-space-management/#volume-specific-settings).

When using **snapshot max size**, ideally:

- Without considering snapshot deletion/purge, the maximum space a replica can occupy is `<snapshot max size> + <volume spec size> * 1`. `<volume spec size> * 1` accounts for the volume head.

- If we include the temporary space used during deletion/purge, the maximum becomes `<snapshot max size> + <volume spec size> * 2`. `<volume spec size> * 2` accounts for the volume head, plus the temporary space used during deletion/purge.

When using **snapshot max count**, ideally:

- Snapshot deletion/purge does not generate extra snapshots, so we can ignore it here. The maximum space a replica can occupy is `(<snapshot max count> + 1) * <volume spec size>`. The extra `1` accounts for the volume head.

### Why snapshot deletion and purge will consume extra space

When deleting a snapshot, Longhorn merges the data from the deleting snapshot into its child snapshot (the next one in the chain). During this process, Longhorn temporarily copies the child snapshot’s data to the deleting snapshot, which causes **temporary extra space usage**.

### Ideal Case

Let’s consider an example as the **ideal case**: Assume a volume with a 5 GB spec size. We want to **strictly** ensure (including during deletion/purge) that each replica does not use more than 23 GB.

#### If we choose `snapshot max count` for volume

- Set the value to `3`.

- In this example, `snap1`, `snap2`, and `snap3` are each 5 GB.

- The volume head typically occupies 5 GB at most, so total usage per replica is 20 GB.

- Since each snapshot already reaches the spec size, deleting snapshots and purging does not require extra space.

Therefore, the maximum usage remains **20 GB**.

<figure id="lh-figure-1">

[![Volume with limited snapshot count - ideal case](/reposts/0311/vol_limit_snap_count_ideal_case.png)](/reposts/0311/vol_limit_snap_count_ideal_case.png)

</figure>

<aside class="translator-note figure-guide">

**Reading the figure**　The volume size is 5 Gi and Actual Size is 20 Gi. The timeline shows snap1 through snap3. The log explains why snap4 failed: the snapshot count has reached the snapshotMaxCount limit of 3.

</aside>

#### If we choose `snapshot max size` for volume

- Set the value to `13GB`.

- In this example: `snap1` = 0 GB, `snap2` = 5 GB, `snap3` = 5 GB, `snap4` = 3 GB.

- The volume head typically occupies 5 GB, so the total size per replica is 18 GB.

- <figure id="lh-figure-2">

  [![Volume with limited snapshot size - ideal case - before purge](/reposts/0311/vol_limit_snap_size_ideal_case_before_purge.png)](/reposts/0311/vol_limit_snap_size_ideal_case_before_purge.png)

  </figure>

  <aside class="translator-note figure-guide">

  **Reading the figure**　Before the purge, Actual Size is 18 Gi. In the SIZE column, snap1 is empty, snap2 and snap3 are about 5 Gi each, and snap4 is about 3 Gi.

  </aside>

- When deleting `snap1` and triggering a purge, an extra 5 GB is temporarily used to merge `snap1` and `snap2`, since Longhorn copies `snap2`’s data into the deleting snap1. This is why `snap1` shows ~5 GB instead of 0 GB in the screenshot.

- At the peak of deletion/purge, the volume’s total size reaches its theoretical maximum of `13 GB + 5 GB + 5 GB = 23 GB`.

- <figure id="lh-figure-3">

  [![Volume with limited snapshot size - ideal case - during purge](/reposts/0311/vol_limit_snap_size_ideal_case_during_purge.png)](/reposts/0311/vol_limit_snap_size_ideal_case_during_purge.png)

  </figure>

  <aside class="translator-note figure-guide">

  **Reading the figure**　With deletion of snap1 at 88%, Actual Size has reached 22.7 Gi. This is an instantaneous reading. The text calculates the theoretical peak separately.

  </aside>

- Because the existing snapshots already total `13 GB`, creating another snapshot will be rejected.

- <figure id="lh-figure-4">

  [![Volume with limited snapshot count - ideal case - try to create one more new snapshot](/reposts/0311/vol_limit_snap_size_ideal_case_try_snap_create.png)](/reposts/0311/vol_limit_snap_size_ideal_case_try_snap_create.png)

  </figure>

  <aside class="translator-note figure-guide">

  **Reading the figure**　Actual Size is back down to 18 Gi. The remaining snapshot allowance cannot accommodate the volume head, so the request to create snap5 fails. This error alone does not establish that the physical disk is full.

  </aside>

### Limitations

These two settings cannot provide a **fine-grained** limit on space usage. Let’s see why.

- In the ideal case above:

  - With `snapshot max count = 3`, the volume uses up to 20 GB — below the intended limit.

  - With `snapshot max size = 13 GB`, the volume reaches 23 GB only if the total snapshot size exactly equals 13 GB — which rarely happens in real-world scenarios.

- In practice, snapshot sizes are unpredictable and rarely match the spec size. For example, if each snapshot actually uses 4 GB:

  - **Using `snapshot max count = 3`**: When deleting a random snapshot and triggering purge, the volume’s maximum usage is `4 GB × 2 (remaining snapshots) + 5 GB (temporary purge space) + 5 GB (volume head) = 16 GB`.

    <aside class="translator-note edition-note" id="lh-note-57">

    **Editor’s note · Arithmetic correction**　The terms above add up to **18 GB**, not the published 16 GB: `4 × 2 + 5 + 5 = 18`. The screenshots use a different example with roughly 3 Gi per snapshot. Substituting 3 for 4 gives `3 × 2 + 5 + 5 = 16`.

    </aside>

    - <figure id="lh-figure-5">

      [![Volume with limited snapshot count - non-ideal case - before purge](/reposts/0311/vol_limit_snap_count_non_ideal_case_before_purge.png)](/reposts/0311/vol_limit_snap_count_non_ideal_case_before_purge.png)

      </figure>

      <aside class="translator-note figure-guide">

      **Reading the figure**　In the count-limited example, the SIZE column shows 3,221,229,568 bytes (about 3 Gi) for each of snap1, snap2 and snap3. The calculation in the text instead assumes 4 GB per snapshot.

      </aside>

    - <figure id="lh-figure-6">

      [![Volume with limited snapshot count - non-ideal case - during purge](/reposts/0311/vol_limit_snap_count_non_ideal_case_during_purge.png)](/reposts/0311/vol_limit_snap_count_non_ideal_case_during_purge.png)

      </figure>

      <aside class="translator-note figure-guide">

      **Reading the figure**　Actual Size reads 15.7 Gi while deletion of snap1 is 89% complete. Compare the size on the left with the progress indicator below to see the temporary space used by the purge.

      </aside>

  - **Using `snapshot max size = 13 GB`**: Suppose we create 5 snapshots — four at 3 GB each, and one empty (`snap2`). The total snapshot size is 12 GB. When deleting `snap2` and triggering purge, the volume’s maximum usage is `3 GB × 4 (snapshots) + 3 GB (temporary purge) + 5 GB (volume head) = 20 GB`.

    - <figure id="lh-figure-7">

      [![Volume with limited snapshot size - non-ideal case - before purge](/reposts/0311/vol_limit_snap_size_non_ideal_case_before_purge.png)](/reposts/0311/vol_limit_snap_size_non_ideal_case_before_purge.png)

      </figure>

      <aside class="translator-note figure-guide">

      **Reading the figure**　With a limit on total snapshot size, snap2 is empty. Each of the other four snapshots occupies about 3 Gi. The volume head brings Actual Size to 17 Gi.

      </aside>

    - <figure id="lh-figure-8">

      [![Volume with limited snapshot size - non-ideal case - during purge](/reposts/0311/vol_limit_snap_size_non_ideal_case_during_purge.png)](/reposts/0311/vol_limit_snap_size_non_ideal_case_during_purge.png)

      </figure>

      <aside class="translator-note figure-guide">

      **Reading the figure**　As the empty snap2 is purged, deletion reaches 88% and Actual Size is 19.7 Gi. In the list below, READYTOUSE for snap2 is false and SIZE has grown from zero.

      </aside>

- Therefore, the actual maximum space usage may be **lower** than the theoretical maximum, resulting in **unused reserved space**. These settings provide only a rough limit.

- Additionally, when snapshot count or size reaches its limit, new snapshot creation will fail. In that case, you may need to:

  - Stop any stuck snapshots.

  - Clean up existing snapshots before creating new ones.

## More tips for disk space usage efficiency

To further improve disk space efficiency, we recommend:

1. Set up recurring `snapshot-cleanup` or `snapshot-delete` jobs.

2. Set up recurring `filesystem-trim` jobs, and enable `Allow Snapshots Removal During Trim` if snapshots are less critical.

   <blockquote style="quotes: none">

   **Note**: [Issue #11670](https://github.com/longhorn/longhorn/issues/11670) affects filesystem trim behavior.

   </blockquote>

3. Monitor space usage with metrics such as [`longhorn_volume_actual_size_bytes`](https://longhorn.io/docs/latest/monitoring/metrics/). This can serve as an early warning and allow manual intervention before disks become full.
