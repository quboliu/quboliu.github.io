---
author: "Clark Hsu"
pubDatetime: 2026-12-19T16:17:57+00:00
modDatetime: 2026-12-19T16:59:20+00:00
timezone: "UTC"
title: "Troubleshooting: MountVolume.SetUp failed for volume due to multipathd on the node｜故障排查：节点上的 multipathd 导致卷挂载失败"
contentType: "docs-translation"
area: "storage-systems"
lang: "zh-CN"
draft: false
featured: false
tags: ["Longhorn", "Kubernetes", "Linux", "multipathd", "CSI"]
description: "从 Longhorn CSI 插件的报错入手，用主次设备号对应卷设备与 Linux 块设备，查明 multipathd 是否占用该设备，再核对多路径配置。"
bilingual: true
---

<aside class="source-note">

- Clark Hsu · Longhorn Knowledge Base · [Troubleshooting: MountVolume.SetUp failed for volume due to multipathd on the node](https://longhorn.io/kb/troubleshooting-volume-with-multipath/) · 2021-03-16
- © 2019–2026 Longhorn, a Series of LF Projects, LLC · [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/) · 中文翻译与网页重排

</aside>

<aside class="translator-note reading-guide">

<div class="bilingual-unit">

<div lang="en">

**Reading guide**　How do a device’s major and minor numbers help you trace a Longhorn volume to the process holding the device open?

</div>

<div lang="zh-CN">

**导读**　从设备的主、次设备号入手，怎样把 Longhorn 卷和占用设备的进程对应起来？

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

The pod with the volume is not starting and encounters error messages in `longhorn-csi-plugin`:

</div>

<div lang="zh-CN">

使用该卷的 Pod 无法启动，`longhorn-csi-plugin` 中出现以下错误消息。

</div>

</div>

```text
time="2020-04-16T08:49:27Z" level=info msg="GRPC request: {\"target_path\":\"/var/lib/kubelet/pods/cf0a0b5b-106e-4793-a74a-28bfae21be1a/volumes/kubernetes.io~csi/pvc-d061512e-870a-4ece-bd45-2f04672d5256/mount\",\"volume_capability\":{\"AccessType\":{\"Mount\":{\"fs_type\":\"ext4\"}},\"access_mode\":{\"mode\":1}},\"volume_context\":{\"baseImage\":\"\",\"fromBackup\":\"\",\"numberOfReplicas\":\"3\",\"staleReplicaTimeout\":\"30\",\"storage.kubernetes.io/csiProvisionerIdentity\":\"1586958032802-8081-driver.longhorn.io\"},\"volume_id\":\"pvc-d061512e-870a-4ece-bd45-2f04672d5256\"}"
time="2020-04-16T08:49:27Z" level=info msg="NodeServer NodePublishVolume req: volume_id:\"pvc-d061512e-870a-4ece-bd45-2f04672d5256\" target_path:\"/var/lib/kubelet/pods/cf0a0b5b-106e-4793-a74a-28bfae21be1a/volumes/kubernetes.io~csi/pvc-d061512e-870a-4ece-bd45-2f04672d5256/mount\" volume_capability:<mount:<fs_type:\"ext4\" > access_mode:<mode:SINGLE_NODE_WRITER > > volume_context:<key:\"baseImage\" value:\"\" > volume_context:<key:\"fromBackup\" value:\"\" > volume_context:<key:\"numberOfReplicas\" value:\"3\" > volume_context:<key:\"staleReplicaTimeout\" value:\"30\" > volume_context:<key:\"storage.kubernetes.io/csiProvisionerIdentity\" value:\"1586958032802-8081-driver.longhorn.io\" > "
E0416 08:49:27.567704 1 mount_linux.go:143] Mount failed: exit status 32
Mounting command: mount
Mounting arguments: -t ext4 -o defaults /dev/longhorn/pvc-d061512e-870a-4ece-bd45-2f04672d5256 /var/lib/kubelet/pods/cf0a0b5b-106e-4793-a74a-28bfae21be1a/volumes/kubernetes.io~csi/pvc-d061512e-870a-4ece-bd45-2f04672d5256/mount
Output: mount: /var/lib/kubelet/pods/cf0a0b5b-106e-4793-a74a-28bfae21be1a/volumes/kubernetes.io~csi/pvc-d061512e-870a-4ece-bd45-2f04672d5256/mount: /dev/longhorn/pvc-d061512e-870a-4ece-bd45-2f04672d5256 already mounted or mount point busy.
E0416 08:49:27.576477 1 mount_linux.go:487] format of disk "/dev/longhorn/pvc-d061512e-870a-4ece-bd45-2f04672d5256" failed: type:("ext4") target:("/var/lib/kubelet/pods/cf0a0b5b-106e-4793-a74a-28bfae21be1a/volumes/kubernetes.io~csi/pvc-d061512e-870a-4ece-bd45-2f04672d5256/mount") options:(["defaults"])error:(exit status 1)
time="2020-04-16T08:49:27Z" level=error msg="GRPC error: rpc error: code = Internal desc = exit status 1"
```

## Details｜详细原因

<div class="bilingual-unit">

<div lang="en">

This is caused by multipath creating a multipath device for any eligible device path including every Longhorn volume device not explicitly blacklisted.

</div>

<div lang="zh-CN">

multipath 会为所有符合条件的设备路径创建多路径设备，包括每个未明确列入黑名单的 Longhorn 卷设备。这就是问题的起因。

</div>

</div>

### Troubleshooting｜排查步骤

<aside class="translator-note edition-note" id="lh-note-7">

<div class="bilingual-unit">

<div lang="en">

**Editor’s note · Scope of the multipath rule**　The expression `^sd[a-z0-9]+` matches many disks with names beginning in sd. On a node serving SAN or Fibre Channel storage, excluding them all could affect other volumes. Identify the Longhorn devices and paths that require multipathing before changing the configuration or restarting the service.

</div>

<div lang="zh-CN">

**译注 · 先核对多路径设备范围**　下文的 `^sd[a-z0-9]+` 会匹配许多以 sd 开头的磁盘。若节点同时使用依赖 multipath 的 SAN 或 FC 存储，照抄这条规则可能影响业务盘。先确认哪些路径属于 Longhorn、哪些必须保留多路径，再评估修改配置和重启服务的影响。

</div>

</div>

</aside>

<div class="bilingual-unit">

<div lang="en">

If you don’t need multipath, then disable it.

</div>

<div lang="zh-CN">

如果不需要 multipath，请将其禁用。

</div>

</div>

<div class="bilingual-unit">

<div lang="en">

If you need multipath, then follow these steps to configure it correctly:

</div>

<div lang="zh-CN">

如果需要 multipath，请按以下步骤正确配置。

</div>

</div>

1. <div class="bilingual-unit">

   <div lang="en">

   Find the major:minor number of the Longhorn device. On the node, try `ls -l /dev/longhorn/`. The major:minor number will be shown as e.g. `8, 32` before the device name.

   </div>

   <div lang="zh-CN">

   查找 Longhorn 设备的主、次设备号。在节点上执行 `ls -l /dev/longhorn/`。设备名称前面会显示主、次设备号，例如 `8, 32`。

   </div>

   </div>

```shell
ls -l /dev/longhorn
brw-rw---- 1 root root 8, 32 Aug 10 21:50 pvc-39c0db31-628d-41d0-b05a-4568ec02e487
```

2. <div class="bilingual-unit">

   <div lang="en">

   Find what’s the device generated by Linux for the same major:minor number. Use `ls -l /dev` and find the device for the same major:minor number, e.g. `/dev/sde`.

   </div>

   <div lang="zh-CN">

   查找 Linux 为这对主、次设备号生成的设备。执行 `ls -l /dev`，找出主、次设备号相同的设备，例如 `/dev/sde`。

   </div>

   </div>

```text
brw-rw---- 1 root disk      8,  32 Aug 10 21:50 sdc
```

3. <div class="bilingual-unit">

   <div lang="en">

   Find the process. Use `lsof` to get the list of file handlers in use, then grep for the device name (e.g. `sde` or `/dev/longhorn/xxx`. You should find one there.

   </div>

   <div lang="zh-CN">

   查找相关进程。用 `lsof` 列出正在使用的文件句柄，再用 grep 按设备名（例如 `sde` 或 `/dev/longhorn/xxx`）筛选，应当就能找到这个进程。

   </div>

   </div>

   <aside class="translator-note edition-note" id="lh-note-12">

   <div class="bilingual-unit">

   <div lang="en">

   **Editor’s note · Device names in the examples**　The prose uses `sde`, whereas the output and commands show `sdc`. Use the major and minor device numbers on the node being examined.

   </div>

   <div lang="zh-CN">

   **译注 · 示例中的设备名**　原文说明中举例用的是 `sde`，示例输出和命令用的是 `sdc`。请按当前节点上的主、次设备号确认对应的设备。

   </div>

   </div>

   </aside>

```shell
lsof | grep sdc
multipath 514292                              root    8r      BLK               8,32        0t0        534 /dev/sdc
multipath 514292 514297 multipath             root    8r      BLK               8,32        0t0        534 /dev/sdc
multipath 514292 514299 multipath             root    8r      BLK               8,32        0t0        534 /dev/sdc
multipath 514292 514300 multipath             root    8r      BLK               8,32        0t0        534 /dev/sdc
multipath 514292 514301 multipath             root    8r      BLK               8,32        0t0        534 /dev/sdc
multipath 514292 514302 multipath             root    8r      BLK               8,32        0t0        534 /dev/sdc
multipath 514292 514304 multipath             root    8r      BLK               8,32        0t0        534 /dev/sdc
```

#### Solution｜解决方法

<div class="bilingual-unit">

<div lang="en">

Follow these steps to prevent the multipath daemon from adding additional block devices created by Longhorn.

</div>

<div lang="zh-CN">

按以下步骤操作，防止 multipath 守护进程把 Longhorn 创建的其他块设备也纳入管理。

</div>

</div>

<div class="bilingual-unit">

<div lang="en">

First check devices created by Longhorn using `lsblk`:

</div>

<div lang="zh-CN">

首先用 `lsblk` 检查 Longhorn 创建的设备。

</div>

</div>

```shell
root@localhost:~# lsblk
NAME MAJ:MIN RM  SIZE RO TYPE MOUNTPOINT
sda    8:0    0 79.5G  0 disk /
sdb    8:16   0  512M  0 disk [SWAP]
sdc    8:32   0    1G  0 disk /var/lib/kubelet/pods/c2c2b848-1f40-4727-8a52-03a74f9c76b9/volumes/kubernetes.io~csi/pvc-859bc3c9-faa8-4f54-85e4-b12935b5ae3c/mount
sdd    8:48   0    1G  0 disk /var/lib/kubelet/pods/063a181a-66ac-4644-8268-9215305f9b73/volumes/kubernetes.io~csi/pvc-837eb6ac-45fe-4de7-9c97-8d371eb02190/mount
sde    8:64   0    1G  0 disk /var/lib/kubelet/pods/4c80842d-7257-4b91-b668-bb5b111da003/volumes/kubernetes.io~csi/pvc-c01cee3e-f292-4979-b183-6546d6397fbd/mount
sdf    8:80   0    1G  0 disk /var/lib/kubelet/pods/052dadd9-042a-451c-9bb1-2d9418f0381f/volumes/kubernetes.io~csi/pvc-ba7a5c9a-d84d-4cb0-959d-3db39f34d81b/mount
sdg    8:96   0    1G  0 disk /var/lib/kubelet/pods/7399b073-c262-4963-8c7f-9e481272ea36/volumes/kubernetes.io~csi/pvc-2b122b42-141a-4181-b8fd-ce3cf91f6a64/mount
sdh    8:112  0    1G  0 disk /var/lib/kubelet/pods/a63d919d-201b-4eb1-9d84-6440926211a9/volumes/kubernetes.io~csi/pvc-b7731785-8364-42a8-9e7d-7516801ab7e0/mount
sdi    8:128  0    1G  0 disk /var/lib/kubelet/pods/3e056ee4-bab4-4230-9054-ab214bdf711f/volumes/kubernetes.io~csi/pvc-89d37a02-8480-4317-b0f1-f17b2a886d1d/mount
```

<div class="bilingual-unit">

<div lang="en">

Notice that Longhorn device names start with `/dev/sd[x]`

</div>

<div lang="zh-CN">

注意，Longhorn 设备名以 `/dev/sd[x]` 开头。

</div>

</div>

- <div class="bilingual-unit">

  <div lang="en">

  Create the default configuration file `/etc/multipath.conf` if it does not exist

  </div>

  <div lang="zh-CN">

  如果默认配置文件 `/etc/multipath.conf` 不存在，请先创建该文件。

  </div>

  </div>

- <div class="bilingual-unit">

  <div lang="en">

  Add the following line to blacklist section `devnode "^sd[a-z0-9]+"`

  </div>

  <div lang="zh-CN">

  在 blacklist 配置段中加入这一行 `devnode "^sd[a-z0-9]+"`。

  </div>

  </div>

```text
blacklist {
    devnode "^sd[a-z0-9]+"
}
```

- <div class="bilingual-unit">

  <div lang="en">

  Restart multipath service

  </div>

  <div lang="zh-CN">

  重启 multipath 服务。

  </div>

  </div>

  `systemctl restart multipathd.service`

- <div class="bilingual-unit">

  <div lang="en">

  Verify that configuration is applied

  </div>

  <div lang="zh-CN">

  验证配置是否生效。

  </div>

  </div>

  `multipath -t`

<blockquote style="quotes: none">

<div class="bilingual-unit">

<div lang="en">

The default configurations for multipath blacklist section is preventing the following device names by default `^(ram|raw|loop|fd|md|dm-|sr|scd|st|dcssblk)[0-9]` `^(td|hd|vd)[a-z]`

</div>

<div lang="zh-CN">

multipath 的 blacklist 配置段默认排除与下列模式匹配的设备名。 `^(ram|raw|loop|fd|md|dm-|sr|scd|st|dcssblk)[0-9]` `^(td|hd|vd)[a-z]`

</div>

</div>

</blockquote>

## Related information｜相关资料

- <div class="bilingual-unit">

  <div lang="en">

  Related Longhorn issue: [https://github.com/longhorn/longhorn/issues/1210](https://github.com/longhorn/longhorn/issues/1210)

  </div>

  <div lang="zh-CN">

  相关 Longhorn 问题：[https://github.com/longhorn/longhorn/issues/1210](https://github.com/longhorn/longhorn/issues/1210)

  </div>

  </div>

- <div class="bilingual-unit">

  <div lang="en">

  Related Manpage [http://manpages.org/multipathconf/5](https://manpages.org/multipathconf/5)

  </div>

  <div lang="zh-CN">

  相关手册页：[http://manpages.org/multipathconf/5](https://manpages.org/multipathconf/5)

  </div>

  </div>
