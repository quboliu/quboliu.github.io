---
author: "Derek Su"
pubDatetime: 2026-12-19T16:17:56+00:00
modDatetime: 2026-12-19T16:59:20+00:00
timezone: "UTC"
title: "Troubleshooting: Mount Failure with XFS Filesystem｜故障排查：XFS 文件系统挂载失败"
contentType: "docs-translation"
area: "storage-systems"
lang: "zh-CN"
draft: false
featured: false
tags: ["Longhorn", "Kubernetes", "Linux", "XFS", "StorageClass"]
description: "从 Pod 停在 ContainerCreating 状态和内核日志入手，排查 Longhorn 格式化卷所用的 xfsprogs 与挂载节点内核之间的 XFS 特性兼容问题。"
bilingual: true
---

<aside class="source-note">

- Derek Su · Longhorn Knowledge Base · [Troubleshooting: Mount Failure with XFS Filesystem](https://longhorn.io/kb/troubleshooting-mount-failure-with-xfs-filesystem/) · 2025-07-03
- © 2019–2026 Longhorn, a Series of LF Projects, LLC · [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/) · 中文翻译与网页重排

</aside>

<aside class="translator-note reading-guide">

<div class="bilingual-unit">

<div lang="en">

**Reading guide**　After seeing ‘bad superblock’, which kernel message would tell you whether the node lacks support for an XFS feature?

</div>

<div lang="zh-CN">

**导读**　看到 bad superblock，接着要找哪条内核日志，才能判断是否存在 XFS 特性不兼容？

</div>

</div>

</aside>

## Applicable versions｜适用版本

<div class="bilingual-unit">

<div lang="en">

All Longhorn versions.

</div>

<div lang="zh-CN">

所有 Longhorn 版本。

</div>

</div>

## Symptoms｜症状

<div class="bilingual-unit">

<div lang="en">

PersistentVolumeClaims (PVCs) using XFS-formatted Longhorn volumes may fail to mount, causing pods to remain stuck in the `ContainerCreating` state. Attempting to manually mount the volume may result in errors such as:

</div>

<div lang="zh-CN">

使用 XFS 格式 Longhorn 卷的持久卷申领（PVC）可能无法完成挂载，导致 Pod 一直停留在 `ContainerCreating` 状态。尝试手动挂载卷时，可能会遇到如下错误。

</div>

</div>

```text
wrong fs type, bad option, bad superblock on /dev/longhorn/<volume> missing codepage or helper program ...
```

<div class="bilingual-unit">

<div lang="en">

Kernel logs (`dmesg`) may also display messages like:

</div>

<div lang="zh-CN">

内核日志（`dmesg`）中也可能出现类似下面的消息。

</div>

</div>

```text
[766396.293089] XFS (sdf): Superblock has unknown read-only compatible features (0x6) enabled.
[766396.293546] XFS (sdf): Attempted to mount read-only compatible filesystem read-write.
[766396.293548] XFS (sdf): Filesystem can only be safely mounted read only.
```

<div class="bilingual-unit">

<div lang="en">

These messages indicate that the filesystem cannot be safely mounted due to unsupported features.

</div>

<div lang="zh-CN">

这些消息表明，文件系统启用了当前环境不支持的特性，因而无法安全挂载。

</div>

</div>

## Reason｜原因

<div class="bilingual-unit">

<div lang="en">

The issue is caused by a compatibility mismatch between the `xfsprogs` version inside the Longhorn manager pod (which is responsible for formatting volumes) and the Linux kernel version on the nodes where the volumes are mounted.

</div>

<div lang="zh-CN">

问题源于版本不兼容。负责格式化卷的 Longhorn Manager Pod 内的 `xfsprogs` 版本与挂载这些卷的节点上的 Linux 内核版本不匹配。

</div>

</div>

<div class="bilingual-unit">

<div lang="en">

For example, Longhorn v1.7 and later includes a newer version of `xfsprogs` in the longhorn-manager pod that enables features such as checksums (CRC) and reflink (copy-on-write) by default. These features are not supported by older kernels, such as those in RHEL 7.

</div>

<div lang="zh-CN">

例如，在 Longhorn v1.7 及更高版本中，longhorn-manager Pod 包含较新版本的 `xfsprogs`，默认启用校验和（CRC）、reflink（写时复制）等特性。RHEL 7 等系统使用的旧版内核不支持这些特性。

</div>

</div>

<div class="bilingual-unit">

<div lang="en">

The following kernel log entry:

</div>

<div lang="zh-CN">

请看下面这条内核日志。

</div>

</div>

```text
[766396.293089] XFS (sdf): Superblock has unknown read-only compatible features (0x6) enabled.
```

<div class="bilingual-unit">

<div lang="en">

It shows that feature flags `0x6` are enabled, which correspond to the unsupported CRC and reflink features, leading to the mount failure.

</div>

<div lang="zh-CN">

原文将特性标志 `0x6` 解读为启用了当前内核不支持的 CRC 和 reflink 特性，并据此解释挂载失败的原因。

</div>

</div>

<aside class="translator-note edition-note" id="lh-note-11">

<div class="bilingual-unit">

<div lang="en">

**Editor’s note · Decoding 0x6**　The [XFS superblock definitions](https://github.com/torvalds/linux/blob/master/fs/xfs/libxfs/xfs_format.h#L352-L354) give `0x6 = 0x2 | 0x4` in the read-only compatible feature mask. Those bits mean `RMAPBT` (reverse mapping B-tree) and `REFLINK`. The source incorrectly identifies the first as CRC. The log indicates that this kernel cannot safely mount the filesystem read-write.

</div>

<div lang="zh-CN">

**译注 · 核对 0x6 的含义**　按 [Linux XFS 超级块定义](https://github.com/torvalds/linux/blob/master/fs/xfs/libxfs/xfs_format.h#L352-L354)中的 `XFS_SB_FEAT_RO_COMPAT_*`，`0x6 = 0x2 | 0x4`，对应 `RMAPBT`（反向映射 B 树）和 `REFLINK`。原文把第一项误写为 CRC。日志的关键信息是当前内核无法安全地以读写方式挂载这个文件系统。

</div>

</div>

</aside>

### Workaround｜临时解决方法

<div class="bilingual-unit">

<div lang="en">

You can resolve or avoid this issue by either of the following:

</div>

<div lang="zh-CN">

以下任一方法都可以解决或避免这一问题。

</div>

</div>

<aside class="translator-note edition-note" id="lh-note-13">

<div class="bilingual-unit">

<div lang="en">

**Editor’s note · New and existing volumes**　`mkfsParams` applies when the filesystem is created. Changing a StorageClass does not rewrite an existing filesystem. Preserve any data first and check for a compatible kernel. Do not use the formatting example as a repair command. See [Longhorn’s formatting options](https://longhorn.io/docs/archives/1.6.1/nodes-and-volumes/volumes/create-volumes/) and [mkfs.xfs](https://man7.org/linux/man-pages/man8/mkfs.xfs.8.html).

</div>

<div lang="zh-CN">

**译注 · 区分新卷与存量卷**　`mkfsParams` 作用于创建文件系统时的格式化过程。修改 StorageClass 不会改写已有卷。对于有数据的卷，先保全数据并核对兼容的挂载环境。不要把格式化示例当成修复命令。参阅 [Longhorn 格式化参数](https://longhorn.io/docs/archives/1.6.1/nodes-and-volumes/volumes/create-volumes/)和 [mkfs.xfs 手册](https://man7.org/linux/man-pages/man8/mkfs.xfs.8.html)。

</div>

</div>

</aside>

- <div class="bilingual-unit">

  <div lang="en">

  Upgrade the Linux OS or kernel to a version that supports the required XFS features.

  </div>

  <div lang="zh-CN">

  将 Linux 操作系统或内核升级到支持所需 XFS 特性的版本。

  </div>

  </div>

- <div class="bilingual-unit">

  <div lang="en">

  Format volumes with compatible options by customising the StorageClass:

  </div>

  <div lang="zh-CN">

  自定义 StorageClass，使用兼容的选项格式化卷。

  </div>

  </div>

  ```yaml
  parameters:
    mkfsParams: "-m crc=0,finobt=0"
  ```

  <div class="bilingual-unit">

  <div lang="en">

  This disables the CRC and finobt features, allowing the volume to be mounted on older kernels.

  </div>

  <div lang="zh-CN">

  这样会禁用 CRC 和 finobt 特性，让卷能在较早的内核上挂载。

  </div>

  </div>

## Related information｜相关资料

- <div class="bilingual-unit">

  <div lang="en">

  [Issue #11214](https://github.com/longhorn/longhorn/issues/11214)

  </div>

  <div lang="zh-CN">

  [问题 #11214](https://github.com/longhorn/longhorn/issues/11214)

  </div>

  </div>
