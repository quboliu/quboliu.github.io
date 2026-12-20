---
author: "Derek Su"
pubDatetime: 2026-12-19T16:17:56+00:00
modDatetime: 2026-12-19T16:59:20+00:00
timezone: "UTC"
title: "Troubleshooting: Mount Failure with XFS Filesystem"
contentType: "docs-translation"
area: "storage-systems"
lang: "en"
draft: false
featured: false
tags: ["Longhorn", "Kubernetes", "Linux", "XFS", "StorageClass"]
description: "Diagnose XFS mount failures caused by differences between the features enabled by xfsprogs and the features supported by the Linux kernel on a node."
sourceDigest: "976c5609f8aca4928c69caa85bca6b2a3b8c2393324f04e4d210eb3a82699a9c"
---

<aside class="source-note">

- Derek Su · Longhorn Knowledge Base · [Troubleshooting: Mount Failure with XFS Filesystem](https://longhorn.io/kb/troubleshooting-mount-failure-with-xfs-filesystem/) · 2025-07-03
- © 2019–2026 Longhorn, a Series of LF Projects, LLC · [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/) · Web edition

</aside>

<aside class="translator-note reading-guide">

**Reading guide**　After seeing ‘bad superblock’, which kernel message would tell you whether the node lacks support for an XFS feature?

</aside>

## Applicable versions

All Longhorn versions.

## Symptoms

PersistentVolumeClaims (PVCs) using XFS-formatted Longhorn volumes may fail to mount, causing pods to remain stuck in the `ContainerCreating` state. Attempting to manually mount the volume may result in errors such as:

```text
wrong fs type, bad option, bad superblock on /dev/longhorn/<volume> missing codepage or helper program ...
```

Kernel logs (`dmesg`) may also display messages like:

```text
[766396.293089] XFS (sdf): Superblock has unknown read-only compatible features (0x6) enabled.
[766396.293546] XFS (sdf): Attempted to mount read-only compatible filesystem read-write.
[766396.293548] XFS (sdf): Filesystem can only be safely mounted read only.
```

These messages indicate that the filesystem cannot be safely mounted due to unsupported features.

## Reason

The issue is caused by a compatibility mismatch between the `xfsprogs` version inside the Longhorn manager pod (which is responsible for formatting volumes) and the Linux kernel version on the nodes where the volumes are mounted.

For example, Longhorn v1.7 and later includes a newer version of `xfsprogs` in the longhorn-manager pod that enables features such as checksums (CRC) and reflink (copy-on-write) by default. These features are not supported by older kernels, such as those in RHEL 7.

The following kernel log entry:

```text
[766396.293089] XFS (sdf): Superblock has unknown read-only compatible features (0x6) enabled.
```

It shows that feature flags `0x6` are enabled, which correspond to the unsupported CRC and reflink features, leading to the mount failure.

<aside class="translator-note edition-note" id="lh-note-11">

**Editor’s note · Decoding 0x6**　The [XFS superblock definitions](https://github.com/torvalds/linux/blob/master/fs/xfs/libxfs/xfs_format.h#L352-L354) give `0x6 = 0x2 | 0x4` in the read-only compatible feature mask. Those bits mean `RMAPBT` (reverse mapping B-tree) and `REFLINK`. The source incorrectly identifies the first as CRC. The log indicates that this kernel cannot safely mount the filesystem read-write.

</aside>

### Workaround

You can resolve or avoid this issue by either of the following:

<aside class="translator-note edition-note" id="lh-note-13">

**Editor’s note · New and existing volumes**　`mkfsParams` applies when the filesystem is created. Changing a StorageClass does not rewrite an existing filesystem. Preserve any data first and check for a compatible kernel. Do not use the formatting example as a repair command. See [Longhorn’s formatting options](https://longhorn.io/docs/archives/1.6.1/nodes-and-volumes/volumes/create-volumes/) and [mkfs.xfs](https://man7.org/linux/man-pages/man8/mkfs.xfs.8.html).

</aside>

- Upgrade the Linux OS or kernel to a version that supports the required XFS features.

- Format volumes with compatible options by customising the StorageClass:

  ```yaml
  parameters:
    mkfsParams: "-m crc=0,finobt=0"
  ```

  This disables the CRC and finobt features, allowing the volume to be mounted on older kernels.

## Related information

- [Issue #11214](https://github.com/longhorn/longhorn/issues/11214)
