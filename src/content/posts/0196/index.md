---
lang: "zh-CN"
author: "Joshua Levy"
pubDatetime: 2026-09-19T18:00:42+08:00
timezone: "Asia/Shanghai"
title: "The Art of Command Line｜命令行的艺术"
contentType: "docs-translation"
area: "tools-and-workflow"
featured: false
draft: false
bilingual: true
tags: ["转载", "命令行", "Bash", "Linux"]
description: "Joshua Levy 与社区贡献者的命令行实践指南，涵盖 Bash、文件与数据处理、系统调试、单行脚本，以及 macOS 和 Windows 工具。"
---

<aside class="source-note">

- Joshua Levy 与[项目贡献者、译者](https://github.com/jlevy/the-art-of-command-line/blob/6b50745d2e788add2e8f1ed29010e72659a9a074/AUTHORS.md)
- [英文原版](https://github.com/jlevy/the-art-of-command-line/blob/6b50745d2e788add2e8f1ed29010e72659a9a074/README.md)（2023-06-20 修订） · [简体中文版](https://github.com/jlevy/the-art-of-command-line/blob/6b50745d2e788add2e8f1ed29010e72659a9a074/README-zh.md)（2023-07-12 修订）
- [CC BY-SA 4.0](https://creativecommons.org/licenses/by-sa/4.0/) · 本版沿用项目中译，补译英文版新增条目并调整排版。

</aside>

<details>
<summary>项目的其他语言版本</summary>

[Čeština](https://github.com/jlevy/the-art-of-command-line/blob/6b50745d2e788add2e8f1ed29010e72659a9a074/README-cs.md) ∙ [Deutsch](https://github.com/jlevy/the-art-of-command-line/blob/6b50745d2e788add2e8f1ed29010e72659a9a074/README-de.md) ∙ [Ελληνικά](https://github.com/jlevy/the-art-of-command-line/blob/6b50745d2e788add2e8f1ed29010e72659a9a074/README-el.md) ∙ [English](https://github.com/jlevy/the-art-of-command-line/blob/6b50745d2e788add2e8f1ed29010e72659a9a074/README.md) ∙ [Español](https://github.com/jlevy/the-art-of-command-line/blob/6b50745d2e788add2e8f1ed29010e72659a9a074/README-es.md) ∙ [Français](https://github.com/jlevy/the-art-of-command-line/blob/6b50745d2e788add2e8f1ed29010e72659a9a074/README-fr.md) ∙ [Indonesia](https://github.com/jlevy/the-art-of-command-line/blob/6b50745d2e788add2e8f1ed29010e72659a9a074/README-id.md) ∙ [Italiano](https://github.com/jlevy/the-art-of-command-line/blob/6b50745d2e788add2e8f1ed29010e72659a9a074/README-it.md) ∙ [日本語](https://github.com/jlevy/the-art-of-command-line/blob/6b50745d2e788add2e8f1ed29010e72659a9a074/README-ja.md) ∙ [한국어](https://github.com/jlevy/the-art-of-command-line/blob/6b50745d2e788add2e8f1ed29010e72659a9a074/README-ko.md) ∙ [polski](https://github.com/jlevy/the-art-of-command-line/blob/6b50745d2e788add2e8f1ed29010e72659a9a074/README-pl.md) ∙ [Português](https://github.com/jlevy/the-art-of-command-line/blob/6b50745d2e788add2e8f1ed29010e72659a9a074/README-pt.md) ∙ [Română](https://github.com/jlevy/the-art-of-command-line/blob/6b50745d2e788add2e8f1ed29010e72659a9a074/README-ro.md) ∙ [Русский](https://github.com/jlevy/the-art-of-command-line/blob/6b50745d2e788add2e8f1ed29010e72659a9a074/README-ru.md) ∙ [Slovenščina](https://github.com/jlevy/the-art-of-command-line/blob/6b50745d2e788add2e8f1ed29010e72659a9a074/README-sl.md) ∙ [Українська](https://github.com/jlevy/the-art-of-command-line/blob/6b50745d2e788add2e8f1ed29010e72659a9a074/README-uk.md) ∙ [简体中文](https://github.com/jlevy/the-art-of-command-line/blob/6b50745d2e788add2e8f1ed29010e72659a9a074/README-zh.md) ∙ [繁體中文](https://github.com/jlevy/the-art-of-command-line/blob/6b50745d2e788add2e8f1ed29010e72659a9a074/README-zh-Hant.md)

</details>

<div class="bilingual-unit">

<div lang="en">

*Note: I'm planning to revise this and looking for a new co-author to help with expanding this into a more comprehensive guide. While it's very popular, it could be broader and a bit deeper. If you like to write and are close to being an expert on this material and willing to consider helping, please drop me a note at josh (0x40) holloway.com. –[jlevy](https://github.com/jlevy), [Holloway](https://www.holloway.com). Thank you!*

</div>

<div lang="zh-CN">

作者说明：我打算修订本文，想找一位合著者一起把它扩展成覆盖更广、讲解更深入的指南。如果你喜欢写作，对这方面也相当熟悉，愿意考虑加入，请写信给 josh (0x40) holloway.com。谢谢！——[jlevy](https://github.com/jlevy)，[Holloway](https://www.holloway.com)

</div>

</div>

[项目讨论区（Gitter）](https://gitter.im/jlevy/the-art-of-command-line)

- [Meta｜前言](#meta)

- [Basics｜基础](#basics)

- [Everyday use｜日常使用](#everyday-use)

- [Processing files and data｜文件及数据处理](#processing-files-and-data)

- [System debugging｜系统调试](#system-debugging)

- [One-liners｜单行脚本](#one-liners)

- [Obscure but useful｜冷门但有用](#obscure-but-useful)

- [macOS only｜仅限 OS X 系统](#macos-only)

- [Windows only｜仅限 Windows 系统](#windows-only)

- [More resources｜更多资源](#more-resources)

- [Disclaimer｜免责声明](#disclaimer)

![curl -s 'https://raw.githubusercontent.com/jlevy/the-art-of-command-line/master/README.md' | egrep -o '`\w+`' | tr -d '`' | cowsay -W50](./cowsay.png)

<div class="bilingual-unit">

<div lang="en">

Fluency on the command line is a skill often neglected or considered arcane, but it improves your flexibility and productivity as an engineer in both obvious and subtle ways. This is a selection of notes and tips on using the command-line that we've found useful when working on Linux. Some tips are elementary, and some are fairly specific, sophisticated, or obscure. This page is not long, but if you can use and recall all the items here, you know a lot.

</div>

<div lang="zh-CN">

熟练使用命令行是一种常常被忽视，或被认为难以掌握的技能，但实际上，它会提高你作为工程师的灵活性以及生产力。本文是一份我在 Linux 上工作时，发现的一些命令行使用技巧的摘要。有些技巧非常基础，而另一些则相当复杂，甚至晦涩难懂。这篇文章并不长，但当你能够熟练掌握这里列出的所有技巧时，你就学会了很多关于命令行的东西了。

</div>

</div>

<div class="bilingual-unit">

<div lang="en">

This work is the result of [many authors and translators](https://github.com/jlevy/the-art-of-command-line/blob/6b50745d2e788add2e8f1ed29010e72659a9a074/AUTHORS.md).
Some of this
[originally](http://www.quora.com/What-are-some-lesser-known-but-useful-Unix-commands)
[appeared](http://www.quora.com/What-are-the-most-useful-Swiss-army-knife-one-liners-on-Unix)
on [Quora](http://www.quora.com/What-are-some-time-saving-tips-that-every-Linux-user-should-know),
but it has since moved to GitHub, where people more talented than the original author have made numerous improvements.
[**Please submit a question**](https://airtable.com/shrzMhx00YiIVAWJg) if you have a question related to the command line. [**Please contribute**](https://github.com/jlevy/the-art-of-command-line/blob/6b50745d2e788add2e8f1ed29010e72659a9a074/CONTRIBUTING.md) if you see an error or something that could be better!

</div>

<div lang="zh-CN">

这篇文章是[许多作者和译者](https://github.com/jlevy/the-art-of-command-line/blob/6b50745d2e788add2e8f1ed29010e72659a9a074/AUTHORS.md)共同的成果。
这里的部分内容
[首次](http://www.quora.com/What-are-some-lesser-known-but-useful-Unix-commands)
[出现](http://www.quora.com/What-are-the-most-useful-Swiss-army-knife-one-liners-on-Unix)
于 [Quora](http://www.quora.com/What-are-some-time-saving-tips-that-every-Linux-user-should-know)，
但已经迁移到了 GitHub，并由众多高手做出了许多改进。
如果你在本文中发现了错误或者存在可以改善的地方，请[**贡献你的一份力量**](https://github.com/jlevy/the-art-of-command-line/blob/6b50745d2e788add2e8f1ed29010e72659a9a074/CONTRIBUTING.md)。

</div>

</div>

<span id="前言"></span>

## Meta｜前言

<div class="bilingual-unit">

<div lang="en">

Scope:

</div>

<div lang="zh-CN">

涵盖范围：

</div>

</div>

- <div class="bilingual-unit">

  <div lang="en">

  This guide is for both beginners and experienced users. The goals are *breadth* (everything important), *specificity* (give concrete examples of the most common case), and *brevity* (avoid things that aren't essential or digressions you can easily look up elsewhere). Every tip is essential in some situation or significantly saves time over alternatives.

  </div>

  <div lang="zh-CN">

  这篇文章不仅能帮助刚接触命令行的新手，而且对具有经验的人也大有裨益。本文致力于做到**覆盖面广**（涉及所有重要的内容），**具体**（给出具体的最常用的例子），以及**简洁**（避免冗余的内容，或是可以在其他地方轻松查到的细枝末节）。在特定应用场景下，本文的内容属于基本功或者能帮助您节约大量的时间。

  </div>

  </div>

- <div class="bilingual-unit">

  <div lang="en">

  This is written for Linux, with the exception of the "[macOS only](#macos-only)" and "[Windows only](#windows-only)" sections. Many of the other items apply or can be installed on other Unices or macOS (or even Cygwin).

  </div>

  <div lang="zh-CN">

  本文主要为 Linux 所写，但在[仅限 OS X 系统](#仅限-os-x-系统)章节和[仅限 Windows 系统](#仅限-windows-系统)章节中也包含有对应操作系统的内容。除去这两个章节外，其它的内容大部分均可在其他类 Unix 系统或 OS X，甚至 Cygwin 中得到应用。

  </div>

  </div>

- <div class="bilingual-unit">

  <div lang="en">

  The focus is on interactive Bash, though many tips apply to other shells and to general Bash scripting.

  </div>

  <div lang="zh-CN">

  本文主要关注于交互式 Bash，但也有很多技巧可以应用于其他 shell 和 Bash 脚本当中。

  </div>

  </div>

- <div class="bilingual-unit">

  <div lang="en">

  It includes both "standard" Unix commands as well as ones that require special package installs -- so long as they are important enough to merit inclusion.

  </div>

  <div lang="zh-CN">

  除去“标准的”Unix 命令，本文还包括了一些依赖于特定软件包的命令（前提是它们具有足够的价值）。

  </div>

  </div>

<div class="bilingual-unit">

<div lang="en">

Notes:

</div>

<div lang="zh-CN">

注意事项：

</div>

</div>

- <div class="bilingual-unit">

  <div lang="en">

  To keep this to one page, content is implicitly included by reference. You're smart enough to look up more detail elsewhere once you know the idea or command to Google. Use `apt`, `yum`, `dnf`, `pacman`, `pip` or `brew` (as appropriate) to install new programs.

  </div>

  <div lang="zh-CN">

  为了能在一页内展示尽量多的东西，一些具体的信息可以在引用的页面中找到。我们相信机智的你知道如何使用 Google 或者其他搜索引擎来查阅到更多的详细信息。文中部分命令需要您使用 `apt-get`，`yum`，`dnf`，`pacman`，
  `pip` 或 `brew`（以及其它合适的包管理器）来安装依赖的程序。

  </div>

  </div>

- <div class="bilingual-unit">

  <div lang="en">

  Use [Explainshell](http://explainshell.com/) to get a helpful breakdown of what commands, options, pipes etc. do.

  </div>

  <div lang="zh-CN">

  遇到问题的话，请尝试使用 [Explainshell](http://explainshell.com/) 去获取相关命令、参数、管道等内容的解释。

  </div>

  </div>

<span id="基础"></span>

## Basics｜基础

- <div class="bilingual-unit">

  <div lang="en">

  Learn basic Bash. Actually, type `man bash` and at least skim the whole thing; it's pretty easy to follow and not that long. Alternate shells can be nice, but Bash is powerful and always available (learning *only* zsh, fish, etc., while tempting on your own laptop, restricts you in many situations, such as using existing servers).

  </div>

  <div lang="zh-CN">

  学习 Bash 的基础知识。具体地，在命令行中输入 `man bash` 并至少全文浏览一遍; 它理解起来很简单并且不冗长。其他的 shell 可能很好用，但 Bash 的功能已经足够强大并且到几乎总是可用的（ 如果你**只**学习 zsh，fish 或其他的 shell 的话，在你自己的设备上会显得很方便，但过度依赖这些功能会给您带来不便，例如当你需要在服务器上工作时）。

  </div>

  </div>

- <div class="bilingual-unit">

  <div lang="en">

  Learn at least one text-based editor well. The `nano` editor is one of the simplest for basic editing (opening, editing, saving, searching). However, for the power user in a text terminal, there is no substitute for Vim (`vi`), the hard-to-learn but venerable, fast, and full-featured editor. Many people also use the classic Emacs, particularly for larger editing tasks. (Of course, any modern software developer working on an extensive project is unlikely to use only a pure text-based editor and should also be familiar with modern graphical IDEs and tools.)

  </div>

  <div lang="zh-CN">

  熟悉至少一个基于文本的编辑器。通常而言 Vim （`vi`） 会是你最好的选择，毕竟在终端中编辑文本时 Vim 是最好用的工具（甚至大部分情况下 Vim 要比 Emacs、大型 IDE 或是炫酷的编辑器更好用）。

  </div>

  </div>

- <div class="bilingual-unit">

  <div lang="en">

  Finding documentation:
  - Know how to read official documentation with `man` (for the inquisitive, `man man` lists the section numbers, e.g. 1 is "regular" commands, 5 is files/conventions, and 8 are for administration). Find man pages with `apropos`.
  - Know that some commands are not executables, but Bash builtins, and that you can get help on them with `help` and `help -d`. You can find out whether a command is an executable, shell builtin or an alias by using `type command`.
  - `curl cheat.sh/command` will give a brief "cheat sheet" with common examples of how to use a shell command.

  </div>

  <div lang="zh-CN">

  学会如何使用 `man` 命令去阅读文档。学会使用 `apropos` 去查找文档。知道有些命令并不对应可执行文件，而是在 Bash 内置好的，此时可以使用 `help` 和 `help -d` 命令获取帮助信息。你可以用 `type 命令` 来判断这个命令到底是可执行文件、shell 内置命令还是别名。

  </div>

  </div>

- <div class="bilingual-unit">

  <div lang="en">

  Learn about redirection of output and input using `>` and `<` and pipes using `|`. Know `>` overwrites the output file and `>>` appends. Learn about stdout and stderr.

  </div>

  <div lang="zh-CN">

  学会使用 `>` 和 `<` 来重定向输出和输入，学会使用 `|` 来重定向管道。明白 `>` 会覆盖了输出文件而 `>>` 是在文件末添加。了解标准输出 stdout 和标准错误 stderr。

  </div>

  </div>

- <div class="bilingual-unit">

  <div lang="en">

  Learn about file glob expansion with `*` (and perhaps `?` and `[`...`]`) and quoting and the difference between double `"` and single `'` quotes. (See more on variable expansion below.)

  </div>

  <div lang="zh-CN">

  学会使用通配符 `*` （或许再算上 `?` 和 `[`...`]`） 和引用以及引用中 `'` 和 `"` 的区别（后文中有一些具体的例子）。

  </div>

  </div>

- <div class="bilingual-unit">

  <div lang="en">

  Be familiar with Bash job management: `&`, **ctrl-z**, **ctrl-c**, `jobs`, `fg`, `bg`, `kill`, etc.

  </div>

  <div lang="zh-CN">

  熟悉 Bash 中的任务管理工具：`&`，**ctrl-z**，**ctrl-c**，`jobs`，`fg`，`bg`，`kill` 等。

  </div>

  </div>

- <div class="bilingual-unit">

  <div lang="en">

  Know `ssh`, and the basics of passwordless authentication, via `ssh-agent`, `ssh-add`, etc.

  </div>

  <div lang="zh-CN">

  学会使用 `ssh` 进行远程命令行登录，最好知道如何使用 `ssh-agent`，`ssh-add` 等命令来实现基础的无密码认证登录。

  </div>

  </div>

- <div class="bilingual-unit">

  <div lang="en">

  Basic file management: `ls` and `ls -l` (in particular, learn what every column in `ls -l` means), `less`, `head`, `tail` and `tail -f` (or even better, `less +F`), `ln` and `ln -s` (learn the differences and advantages of hard versus soft links), `chown`, `chmod`, `du` (for a quick summary of disk usage: `du -hs *`). For filesystem management, `df`, `mount`, `fdisk`, `mkfs`, `lsblk`. Learn what an inode is (`ls -i` or `df -i`).

  </div>

  <div lang="zh-CN">

  学会基本的文件管理工具：`ls` 和 `ls -l` （了解 `ls -l` 中每一列代表的意义），`less`，`head`，`tail` 和 `tail -f` （甚至 `less +F`），`ln` 和 `ln -s` （了解硬链接与软链接的区别），`chown`，`chmod`，`du` （硬盘使用情况概述：`du -hs *`）。 关于文件系统的管理，学习 `df`，`mount`，`fdisk`，`mkfs`，`lsblk`。知道 inode 是什么（与 `ls -i` 和 `df -i` 等命令相关）。

  </div>

  </div>

- <div class="bilingual-unit">

  <div lang="en">

  Basic network management: `ip` or `ifconfig`, `dig`, `traceroute`, `route`.

  </div>

  <div lang="zh-CN">

  学习基本的网络管理工具：`ip` 或 `ifconfig`，`dig`。

  </div>

  </div>

- <div class="bilingual-unit">

  <div lang="en">

  Learn and use a version control management system, such as `git`.

  </div>

  <div lang="zh-CN">

  学习并使用一种版本控制管理系统，例如 `git`。

  </div>

  </div>

- <div class="bilingual-unit">

  <div lang="en">

  Know regular expressions well, and the various flags to `grep`/`egrep`. The `-i`, `-o`, `-v`, `-A`, `-B`, and `-C` options are worth knowing.

  </div>

  <div lang="zh-CN">

  熟悉正则表达式，学会使用 `grep`／`egrep`，它们的参数中 `-i`，`-o`，`-v`，`-A`，`-B` 和 `-C` 这些是很常用并值得认真学习的。

  </div>

  </div>

- <div class="bilingual-unit">

  <div lang="en">

  Learn to use `apt-get`, `yum`, `dnf` or `pacman` (depending on distro) to find and install packages. And make sure you have `pip` to install Python-based command-line tools (a few below are easiest to install via `pip`).

  </div>

  <div lang="zh-CN">

  学会使用 `apt-get`，`yum`，`dnf` 或 `pacman` （具体使用哪个取决于你使用的 Linux 发行版）来查找和安装软件包。并确保你的环境中有 `pip` 来安装基于 Python 的命令行工具 （接下来提到的部分程序使用 `pip` 来安装会很方便）。

  </div>

  </div>

<span id="日常使用"></span>

## Everyday use｜日常使用

- <div class="bilingual-unit">

  <div lang="en">

  In Bash, use **Tab** to complete arguments or list all available commands and **ctrl-r** to search through command history (after pressing, type to search, press **ctrl-r** repeatedly to cycle through more matches, press **Enter** to execute the found command, or hit the right arrow to put the result in the current line to allow editing).

  </div>

  <div lang="zh-CN">

  在 Bash 中，可以通过按 **Tab** 键实现自动补全参数，使用 **ctrl-r** 搜索命令行历史记录（按下按键之后，输入关键字便可以搜索，重复按下 **ctrl-r** 会向后查找匹配项，按下 **Enter** 键会执行当前匹配的命令，而按下右方向键会将匹配项放入当前行中，不会直接执行，以便做出修改）。

  </div>

  </div>

- <div class="bilingual-unit">

  <div lang="en">

  In Bash, use **ctrl-w** to delete the last word, and **ctrl-u** to delete the content from current cursor back to the start of the line. Use **alt-b** and **alt-f** to move by word, **ctrl-a** to move cursor to beginning of line,  **ctrl-e** to move cursor to end of line, **ctrl-k** to kill to the end of the line, **ctrl-l** to clear the screen. See `man readline` for all the default keybindings in Bash. There are a lot. For example **alt-.** cycles through previous arguments, and **alt-*** expands a glob.

  </div>

  <div lang="zh-CN">

  在 Bash 中，可以按下 **ctrl-w** 删除你键入的最后一个单词，**ctrl-u** 可以删除行内光标所在位置之前的内容，**alt-b** 和 **alt-f** 可以以单词为单位移动光标，**ctrl-a** 可以将光标移至行首，**ctrl-e** 可以将光标移至行尾，**ctrl-k** 可以删除光标至行尾的所有内容，**ctrl-l** 可以清屏。键入 `man readline` 可以查看 Bash 中的默认快捷键。内容有很多，例如 **alt-.** 循环地移向前一个参数，而 **alt-*** 可以展开通配符。

  </div>

  </div>

- <div class="bilingual-unit">

  <div lang="en">

  Alternatively, if you love vi-style key-bindings, use `set -o vi` (and `set -o emacs` to put it back).

  </div>

  <div lang="zh-CN">

  你喜欢的话，可以执行 `set -o vi` 来使用 vi 风格的快捷键，而执行 `set -o emacs` 可以把它改回来。

  </div>

  </div>

- <div class="bilingual-unit">

  <div lang="en">

  For editing long commands, after setting your editor (for example `export EDITOR=vim`), **ctrl-x** **ctrl-e** will open the current command in an editor for multi-line editing. Or in vi style, **escape-v**.

  </div>

  <div lang="zh-CN">

  为了便于编辑长命令，在设置你的默认编辑器后（例如 `export EDITOR=vim`），**ctrl-x** **ctrl-e** 会打开一个编辑器来编辑当前输入的命令。在 vi 风格下快捷键则是 **escape-v**。

  </div>

  </div>

- <div class="bilingual-unit">

  <div lang="en">

  To see recent commands, use `history`. Follow with `!n` (where `n` is the command number) to execute again. There are also many abbreviations you can use, the most useful probably being `!$` for last argument and `!!` for last command (see "HISTORY EXPANSION" in the man page). However, these are often easily replaced with **ctrl-r** and **alt-.**.

  </div>

  <div lang="zh-CN">

  键入 `history` 查看命令行历史记录，再用 `!n`（`n` 是命令编号）就可以再次执行。其中有许多缩写，最有用的大概就是 `!$`， 它用于指代上次键入的参数，而 `!!` 可以指代上次键入的命令了（参考 man 页面中的“HISTORY EXPANSION”）。不过这些功能，你也可以通过快捷键 **ctrl-r** 和 **alt-.** 来实现。

  </div>

  </div>

- <div class="bilingual-unit">

  <div lang="en">

  Go to your home directory with `cd`. Access files relative to your home directory with the `~` prefix (e.g. `~/.bashrc`). In `sh` scripts refer to the home directory as `$HOME`.

  </div>

  <div lang="zh-CN">

  `cd` 命令可以切换工作路径，输入 `cd ~` 可以进入 home 目录。要访问你的 home 目录中的文件，可以使用前缀 `~`（例如 `~/.bashrc`）。在 `sh` 脚本里则用环境变量 `$HOME` 指代 home 目录的路径。

  </div>

  </div>

- <div class="bilingual-unit">

  <div lang="en">

  To go back to the previous working directory: `cd -`.

  </div>

  <div lang="zh-CN">

  回到前一个工作路径：`cd -`。

  </div>

  </div>

- <div class="bilingual-unit">

  <div lang="en">

  If you are halfway through typing a command but change your mind, hit **alt-#** to add a `#` at the beginning and enter it as a comment (or use **ctrl-a**, **#**, **enter**). You can then return to it later via command history.

  </div>

  <div lang="zh-CN">

  如果你输入命令的时候中途改了主意，按下 **alt-#** 在行首添加 `#` 把它当做注释再按下回车执行（或者依次按下 **ctrl-a**， **#**， **enter**）。这样做的话，之后借助命令行历史记录，你可以很方便恢复你刚才输入到一半的命令。

  </div>

  </div>

- <div class="bilingual-unit">

  <div lang="en">

  Use `xargs` (or `parallel`). It's very powerful. Note you can control how many items execute per line (`-L`) as well as parallelism (`-P`). If you're not sure if it'll do the right thing, use `xargs echo` first. Also, `-I{}` is handy. Examples:

  </div>

  <div lang="zh-CN">

  使用 `xargs` （ 或 `parallel`）。他们非常给力。注意到你可以控制每行参数个数（`-L`）和最大并行数（`-P`）。如果你不确定它们是否会按你想的那样工作，先使用 `xargs echo` 查看一下。此外，使用 `-I{}` 会很方便。例如：

  </div>

  </div>

```bash
      find . -name '*.py' | xargs grep some_function
      cat hosts | xargs -I{} ssh root@{} hostname
```

- <div class="bilingual-unit">

  <div lang="en">

  `pstree -p` is a helpful display of the process tree.

  </div>

  <div lang="zh-CN">

  `pstree -p` 以一种优雅的方式展示进程树。

  </div>

  </div>

- <div class="bilingual-unit">

  <div lang="en">

  Use `pgrep` and `pkill` to find or signal processes by name (`-f` is helpful).

  </div>

  <div lang="zh-CN">

  使用 `pgrep` 和 `pkill` 根据名字查找进程或发送信号（`-f` 参数通常有用）。

  </div>

  </div>

- <div class="bilingual-unit">

  <div lang="en">

  Know the various signals you can send processes. For example, to suspend a process, use `kill -STOP [pid]`. For the full list, see `man 7 signal`

  </div>

  <div lang="zh-CN">

  了解你可以发往进程的信号的种类。比如，使用 `kill -STOP [pid]` 停止一个进程。使用 `man 7 signal` 查看详细列表。

  </div>

  </div>

- <div class="bilingual-unit">

  <div lang="en">

  Use `nohup` or `disown` if you want a background process to keep running forever.

  </div>

  <div lang="zh-CN">

  使用 `nohup` 或 `disown` 使一个后台进程持续运行。

  </div>

  </div>

- <div class="bilingual-unit">

  <div lang="en">

  Check what processes are listening via `netstat -lntp` or `ss -plat` (for TCP; add `-u` for UDP) or `lsof -iTCP -sTCP:LISTEN -P -n` (which also works on macOS).

  </div>

  <div lang="zh-CN">

  使用 `netstat -lntp` 或 `ss -plat` 检查哪些进程在监听端口（默认是检查 TCP 端口; 添加参数 `-u` 则检查 UDP 端口）或者 `lsof -iTCP -sTCP:LISTEN -P -n` (这也可以在 OS X 上运行)。

  </div>

  </div>

- <div class="bilingual-unit">

  <div lang="en">

  See also `lsof` and `fuser` for open sockets and files.

  </div>

  <div lang="zh-CN">

  `lsof` 来查看开启的套接字和文件。

  </div>

  </div>

- <div class="bilingual-unit">

  <div lang="en">

  See `uptime` or `w` to know how long the system has been running.

  </div>

  <div lang="zh-CN">

  使用 `uptime` 或 `w` 来查看系统已经运行多长时间。

  </div>

  </div>

- <div class="bilingual-unit">

  <div lang="en">

  Use `alias` to create shortcuts for commonly used commands. For example, `alias ll='ls -latr'` creates a new alias `ll`.

  </div>

  <div lang="zh-CN">

  使用 `alias` 来创建常用命令的快捷形式。例如：`alias ll='ls -latr'` 创建了一个新的命令别名 `ll`。

  </div>

  </div>

- <div class="bilingual-unit">

  <div lang="en">

  Save aliases, shell settings, and functions you commonly use in `~/.bashrc`, and [arrange for login shells to source it](http://superuser.com/a/183980/7106). This will make your setup available in all your shell sessions.

  </div>

  <div lang="zh-CN">

  可以把别名、shell 选项和常用函数保存在 `~/.bashrc`，具体看下这篇[文章](http://superuser.com/a/183980/7106)。这样做的话你就可以在所有 shell 会话中使用你的设定。

  </div>

  </div>

- <div class="bilingual-unit">

  <div lang="en">

  Put the settings of environment variables as well as commands that should be executed when you login in `~/.bash_profile`. Separate configuration will be needed for shells you launch from graphical environment logins and `cron` jobs.

  </div>

  <div lang="zh-CN">

  把环境变量的设定以及登陆时要执行的命令保存在 `~/.bash_profile`。而对于从图形界面启动的 shell 和 `cron` 启动的 shell，则需要单独配置文件。

  </div>

  </div>

- <div class="bilingual-unit">

  <div lang="en">

  Synchronize your configuration files (e.g. `.bashrc` and `.bash_profile`) among various computers with Git.

  </div>

  <div lang="zh-CN">

  要想在几台电脑中同步你的配置文件（例如 `.bashrc` 和 `.bash_profile`），可以借助 Git。

  </div>

  </div>

- <div class="bilingual-unit">

  <div lang="en">

  Understand that care is needed when variables and filenames include whitespace. Surround your Bash variables with quotes, e.g. `"$FOO"`. Prefer the `-0` or `-print0` options to enable null characters to delimit filenames, e.g. `locate -0 pattern | xargs -0 ls -al` or `find / -print0 -type d | xargs -0 ls -al`. To iterate on filenames containing whitespace in a for loop, set your IFS to be a newline only using `IFS=$'\n'`.

  </div>

  <div lang="zh-CN">

  当变量和文件名中包含空格的时候要格外小心。Bash 变量要用引号括起来，比如 `"$FOO"`。尽量使用 `-0` 或 `-print0` 选项以便用 NULL 来分隔文件名，例如 `locate -0 pattern | xargs -0 ls -al` 或 `find / -print0 -type d | xargs -0 ls -al`。如果 for 循环中循环访问的文件名含有空字符（空格、tab 等字符），只需用 `IFS=$'\n'` 把内部字段分隔符设为换行符。

  </div>

  </div>

- <div class="bilingual-unit">

  <div lang="en">

  In Bash scripts, use `set -x` (or the variant `set -v`, which logs raw input, including unexpanded variables and comments) for debugging output. Use strict modes unless you have a good reason not to: Use `set -e` to abort on errors (nonzero exit code). Use `set -u` to detect unset variable usages. Consider `set -o pipefail` too, to abort on errors within pipes (though read up on it more if you do, as this topic is a bit subtle). For more involved scripts, also use `trap` on EXIT or ERR. A useful habit is to start a script like this, which will make it detect and abort on common errors and print a message:

  </div>

  <div lang="zh-CN">

  在 Bash 脚本中，使用 `set -x` 去调试输出（或者使用它的变体 `set -v`，它会记录原始输入，包括多余的参数和注释）。尽可能地使用严格模式：使用 `set -e` 令脚本在发生错误时退出而不是继续运行；使用 `set -u` 来检查是否使用了未赋值的变量；试试 `set -o pipefail`，它可以监测管道中的错误。当牵扯到很多脚本时，使用 `trap` 来检测 ERR 和 EXIT。一个好的习惯是在脚本文件开头这样写，这会使它能够检测一些错误，并在错误发生时中断程序并输出信息：

  </div>

  </div>

```bash
      set -euo pipefail
      trap "echo 'error: Script failed: see failed command above'" ERR
```

- <div class="bilingual-unit">

  <div lang="en">

  In Bash scripts, subshells (written with parentheses) are convenient ways to group commands. A common example is to temporarily move to a different working directory, e.g.

  </div>

  <div lang="zh-CN">

  在 Bash 脚本中，子 shell（使用括号 `(...)`）是一种组织参数的便捷方式。一个常见的例子是临时地移动工作路径，代码如下：

  </div>

  </div>

```bash
      # do something in current dir
      (cd /some/other/dir && other-command)
      # continue in original dir
```

- <div class="bilingual-unit">

  <div lang="en">

  In Bash, note there are lots of kinds of variable expansion. Checking a variable exists: `${name:?error message}`. For example, if a Bash script requires a single argument, just write `input_file=${1:?usage: $0 input_file}`. Using a default value if a variable is empty: `${name:-default}`. If you want to have an additional (optional) parameter added to the previous example, you can use something like `output_file=${2:-logfile}`. If `$2` is omitted and thus empty, `output_file` will be set to `logfile`. Arithmetic expansion: `i=$(( (i + 1) % 5 ))`. Sequences: `{1..10}`. Trimming of strings: `${var%suffix}` and `${var#prefix}`. For example if `var=foo.pdf`, then `echo ${var%.pdf}.txt` prints `foo.txt`.

  </div>

  <div lang="zh-CN">

  在 Bash 中，变量有许多的扩展方式。`${name:?error message}` 用于检查变量是否存在。此外，当 Bash 脚本只需要一个参数时，可以使用这样的代码 `input_file=${1:?usage: $0 input_file}`。在变量为空时使用默认值：`${name:-default}`。如果你要在之前的例子中再加一个（可选的）参数，可以使用类似这样的代码 `output_file=${2:-logfile}`，如果省略了 `$2`，它的值就为空，于是 `output_file` 就会被设为 `logfile`。数学表达式：`i=$(( (i + 1) % 5 ))`。序列：`{1..10}`。截断字符串：`${var%suffix}` 和 `${var#prefix}`。例如，假设 `var=foo.pdf`，那么 `echo ${var%.pdf}.txt` 将输出 `foo.txt`。

  </div>

  </div>

- <div class="bilingual-unit">

  <div lang="en">

  Brace expansion using `{`...`}` can reduce having to re-type similar text and automate combinations of items.  This is helpful in examples like `mv foo.{txt,pdf} some-dir` (which moves both files), `cp somefile{,.bak}` (which expands to `cp somefile somefile.bak`) or `mkdir -p test-{a,b,c}/subtest-{1,2,3}` (which expands all possible combinations and creates a directory tree). Brace expansion is performed before any other expansion.

  </div>

  <div lang="zh-CN">

  使用括号扩展（`{`...`}`）来减少输入相似文本，并自动化文本组合。这在某些情况下会很有用，例如 `mv foo.{txt,pdf} some-dir`（同时移动两个文件），`cp somefile{,.bak}`（会被扩展成 `cp somefile somefile.bak`）或者 `mkdir -p test-{a,b,c}/subtest-{1,2,3}`（会被扩展成所有可能的组合，并创建一个目录树）。

  </div>

  </div>

- <div class="bilingual-unit">

  <div lang="en">

  The order of expansions is: brace expansion; tilde expansion, parameter and variable expansion, arithmetic expansion, and command substitution (done in a left-to-right fashion); word splitting; and filename expansion. (For example, a range like `{1..20}` cannot be expressed with variables using `{$a..$b}`. Use `seq` or a `for` loop instead, e.g., `seq $a $b` or `for((i=a; i<=b; i++)); do ... ; done`.)

  </div>

  <div lang="zh-CN">

  Bash 的展开顺序是：花括号展开；从左到右进行波浪号展开、参数和变量展开、算术展开以及命令替换；接着分词，最后进行文件名展开。例如，不能把 `{1..20}` 写成 `{$a..$b}` 来指定变量范围。可以改用 `seq $a $b` 或 `for((i=a; i<=b; i++)); do ... ; done`。

  </div>

  </div>

- <div class="bilingual-unit">

  <div lang="en">

  The output of a command can be treated like a file via `<(some command)` (known as process substitution). For example, compare local `/etc/hosts` with a remote one:

  </div>

  <div lang="zh-CN">

  通过使用 `<(some command)` 可以将输出视为文件。例如，对比本地文件 `/etc/hosts` 和一个远程文件：

  </div>

  </div>

```sh
      diff /etc/hosts <(ssh somehost cat /etc/hosts)
```

- <div class="bilingual-unit">

  <div lang="en">

  When writing scripts you may want to put all of your code in curly braces. If the closing brace is missing, your script will be prevented from executing due to a syntax error. This makes sense when your script is going to be downloaded from the web, since it prevents partially downloaded scripts from executing:

  </div>

  <div lang="zh-CN">

  编写脚本时，你可能会想要把代码都放在大括号里。缺少右括号的话，代码就会因为语法错误而无法执行。如果你的脚本是要放在网上分享供他人使用的，这样的写法就体现出它的好处了，因为这样可以防止下载不完全代码被执行。

  </div>

  </div>

<div class="bilingual-unit">

<div lang="en">

```bash
{
      # Your code here
}
```

</div>

<div lang="zh-CN">

```bash
{
      # 在这里写代码
}
```

</div>

</div>

- <div class="bilingual-unit">

  <div lang="en">

  A "here document" allows [redirection of multiple lines of input](https://www.tldp.org/LDP/abs/html/here-docs.html) as if from a file:

  </div>

  <div lang="zh-CN">

  了解 Bash 中的“here documents”，例如 `cat <<EOF ...`。

  </div>

  </div>

```
cat <<EOF
input
on multiple lines
EOF
```

- <div class="bilingual-unit">

  <div lang="en">

  In Bash, redirect both standard output and standard error via: `some-command >logfile 2>&1` or `some-command &>logfile`. Often, to ensure a command does not leave an open file handle to standard input, tying it to the terminal you are in, it is also good practice to add `</dev/null`.

  </div>

  <div lang="zh-CN">

  在 Bash 中，同时重定向标准输出和标准错误：`some-command >logfile 2>&1` 或者 `some-command &>logfile`。通常，为了保证命令不会在标准输入里残留一个未关闭的文件句柄捆绑在你当前所在的终端上，在命令后添加 `</dev/null` 是一个好习惯。

  </div>

  </div>

- <div class="bilingual-unit">

  <div lang="en">

  Use `man ascii` for a good ASCII table, with hex and decimal values. For general encoding info, `man unicode`, `man utf-8`, and `man latin1` are helpful.

  </div>

  <div lang="zh-CN">

  使用 `man ascii` 查看具有十六进制和十进制值的ASCII表。`man unicode`，`man utf-8`，以及 `man latin1` 有助于你去了解通用的编码信息。

  </div>

  </div>

- <div class="bilingual-unit">

  <div lang="en">

  Use `screen` or [`tmux`](https://tmux.github.io/) to multiplex the screen, especially useful on remote ssh sessions and to detach and re-attach to a session. `byobu` can enhance screen or tmux by providing more information and easier management. A more minimal alternative for session persistence only is [`dtach`](https://github.com/bogner/dtach).

  </div>

  <div lang="zh-CN">

  使用 `screen` 或 [`tmux`](https://tmux.github.io/) 来使用多份屏幕，当你在使用 ssh 时（保存 session 信息）将尤为有用。而 `byobu` 可以为它们提供更多的信息和易用的管理工具。另一个轻量级的 session 持久化解决方案是 [`dtach`](https://github.com/bogner/dtach)。

  </div>

  </div>

- <div class="bilingual-unit">

  <div lang="en">

  In ssh, knowing how to port tunnel with `-L` or `-D` (and occasionally `-R`) is useful, e.g. to access web sites from a remote server.

  </div>

  <div lang="zh-CN">

  ssh 中，了解如何使用 `-L` 或 `-D`（偶尔需要用 `-R`）开启隧道是非常有用的，比如当你需要从一台远程服务器上访问 web 页面。

  </div>

  </div>

- <div class="bilingual-unit">

  <div lang="en">

  It can be useful to make a few optimizations to your ssh configuration; for example, this `~/.ssh/config` contains settings to avoid dropped connections in certain network environments, uses compression (which is helpful with scp over low-bandwidth connections), and multiplex channels to the same server with a local control file:

  </div>

  <div lang="zh-CN">

  对 ssh 设置做一些小优化可能是很有用的，例如这个 `~/.ssh/config` 文件包含了防止特定网络环境下连接断开、压缩数据、多通道等选项：

  </div>

  </div>

```
      TCPKeepAlive=yes
      ServerAliveInterval=15
      ServerAliveCountMax=6
      Compression=yes
      ControlMaster auto
      ControlPath /tmp/%r@%h:%p
      ControlPersist yes
```

- <div class="bilingual-unit">

  <div lang="en">

  A few other options relevant to ssh are security sensitive and should be enabled with care, e.g. per subnet or host or in trusted networks: `StrictHostKeyChecking=no`, `ForwardAgent=yes`

  </div>

  <div lang="zh-CN">

  一些其他的关于 ssh 的选项是与安全相关的，应当小心翼翼的使用。例如你应当只能在可信任的网络中启用 `StrictHostKeyChecking=no`，`ForwardAgent=yes`。

  </div>

  </div>

- <div class="bilingual-unit">

  <div lang="en">

  Consider [`mosh`](https://mosh.org/) an alternative to ssh that uses UDP, avoiding dropped connections and adding convenience on the road (requires server-side setup).

  </div>

  <div lang="zh-CN">

  考虑使用 [`mosh`](https://mosh.org/) 作为 ssh 的替代品，它使用 UDP 协议。它可以避免连接被中断并且对带宽需求更小，但它需要在服务端做相应的配置。

  </div>

  </div>

- <div class="bilingual-unit">

  <div lang="en">

  To get the permissions on a file in octal form, which is useful for system configuration but not available in `ls` and easy to bungle, use something like

  </div>

  <div lang="zh-CN">

  获取八进制形式的文件访问权限（修改系统设置时通常需要，但 `ls` 的功能不那么好用并且通常会搞砸），可以使用类似如下的代码：

  </div>

  </div>

```sh
      stat -c '%A %a %n' /etc/timezone
```

- <div class="bilingual-unit">

  <div lang="en">

  For interactive selection of values from the output of another command, use [`percol`](https://github.com/mooz/percol) or [`fzf`](https://github.com/junegunn/fzf).

  </div>

  <div lang="zh-CN">

  使用 [`percol`](https://github.com/mooz/percol) 或者 [`fzf`](https://github.com/junegunn/fzf) 可以交互式地从另一个命令输出中选取值。

  </div>

  </div>

- <div class="bilingual-unit">

  <div lang="en">

  For interaction with files based on the output of another command (like `git`), use `fpp` ([PathPicker](https://github.com/facebook/PathPicker)).

  </div>

  <div lang="zh-CN">

  使用 `fpp`（[PathPicker](https://github.com/facebook/PathPicker)）可以与基于另一个命令(例如 `git`）输出的文件交互。

  </div>

  </div>

- <div class="bilingual-unit">

  <div lang="en">

  For a simple web server for all files in the current directory (and subdirs), available to anyone on your network, use:
  `python -m SimpleHTTPServer 7777` (for port 7777 and Python 2) and `python -m http.server 7777` (for port 7777 and Python 3).

  </div>

  <div lang="zh-CN">

  将 web 服务器上当前目录下所有的文件（以及子目录）暴露给你所处网络的所有用户，使用：
  `python -m SimpleHTTPServer 7777` （使用端口 7777 和 Python 2）或`python -m http.server 7777` （使用端口 7777 和 Python 3）。

  </div>

  </div>

- <div class="bilingual-unit">

  <div lang="en">

  For running a command as another user, use `sudo`. Defaults to running as root; use `-u` to specify another user. Use `-i` to login as that user (you will be asked for _your_ password).

  </div>

  <div lang="zh-CN">

  以其他用户的身份执行命令，使用 `sudo`。默认以 root 用户的身份执行；使用 `-u` 来指定其他用户。使用 `-i` 来以该用户登录（需要输入_你自己的_密码）。

  </div>

  </div>

- <div class="bilingual-unit">

  <div lang="en">

  For switching the shell to another user, use `su username` or `su - username`. The latter with "-" gets an environment as if another user just logged in. Omitting the username defaults to root. You will be asked for the password _of the user you are switching to_.

  </div>

  <div lang="zh-CN">

  将 shell 切换为其他用户，使用 `su username` 或者 `su - username`。加入 `-` 会使得切换后的环境与使用该用户登录后的环境相同。省略用户名则默认为 root。切换到哪个用户，就需要输入_哪个用户的_密码。

  </div>

  </div>

- <div class="bilingual-unit">

  <div lang="en">

  Know about the [128K limit](https://wiki.debian.org/CommonErrorMessages/ArgumentListTooLong) on command lines. This "Argument list too long" error is common when wildcard matching large numbers of files. (When this happens alternatives like `find` and `xargs` may help.)

  </div>

  <div lang="zh-CN">

  了解命令行的 [128K 限制](https://wiki.debian.org/CommonErrorMessages/ArgumentListTooLong)。使用通配符匹配大量文件名时，常会遇到“Argument list too long”的错误信息。（这种情况下换用 `find` 或 `xargs` 通常可以解决。）

  </div>

  </div>

- <div class="bilingual-unit">

  <div lang="en">

  For a basic calculator (and of course access to Python in general), use the `python` interpreter. For example,

  </div>

  <div lang="zh-CN">

  当你需要一个基本的计算器时，可以使用 `python` 解释器（当然你要用 python 的时候也是这样）。例如：

  </div>

  </div>

```
>>> 2+3
5
```

<span id="文件及数据处理"></span>

## Processing files and data｜文件及数据处理

- <div class="bilingual-unit">

  <div lang="en">

  To locate a file by name in the current directory, `find . -iname '*something*'` (or similar). To find a file anywhere by name, use `locate something` (but bear in mind `updatedb` may not have indexed recently created files).

  </div>

  <div lang="zh-CN">

  在当前目录下通过文件名查找一个文件，使用类似于这样的命令：`find . -iname '*something*'`。在所有路径下通过文件名查找文件，使用 `locate something` （但注意到 `updatedb` 可能没有对最近新建的文件建立索引，所以你可能无法定位到这些未被索引的文件）。

  </div>

  </div>

- <div class="bilingual-unit">

  <div lang="en">

  For general searching through source or data files, there are several options more advanced or faster than `grep -r`, including (in rough order from older to newer) [`ack`](https://github.com/beyondgrep/ack2), [`ag`](https://github.com/ggreer/the_silver_searcher) ("the silver searcher"), and [`rg`](https://github.com/BurntSushi/ripgrep) (ripgrep).

  </div>

  <div lang="zh-CN">

  使用 [`ag`](https://github.com/ggreer/the_silver_searcher) 在源代码或数据文件里检索（`grep -r` 同样可以做到，但相比之下 `ag` 更加先进）。

  </div>

  </div>

- <div class="bilingual-unit">

  <div lang="en">

  To convert HTML to text: `lynx -dump -stdin`

  </div>

  <div lang="zh-CN">

  将 HTML 转为文本：`lynx -dump -stdin`。

  </div>

  </div>

- <div class="bilingual-unit">

  <div lang="en">

  For Markdown, HTML, and all kinds of document conversion, try [`pandoc`](http://pandoc.org/). For example, to convert a Markdown document to Word format: `pandoc README.md --from markdown --to docx -o temp.docx`

  </div>

  <div lang="zh-CN">

  Markdown，HTML，以及所有文档格式之间的转换，试试 [`pandoc`](http://pandoc.org/)。

  </div>

  </div>

- <div class="bilingual-unit">

  <div lang="en">

  If you must handle XML, `xmlstarlet` is old but good.

  </div>

  <div lang="zh-CN">

  当你要处理棘手的 XML 时候，`xmlstarlet` 算是上古时代流传下来的神器。

  </div>

  </div>

- <div class="bilingual-unit">

  <div lang="en">

  For JSON, use [`jq`](http://stedolan.github.io/jq/). For interactive use, also see [`jid`](https://github.com/simeji/jid) and [`jiq`](https://github.com/fiatjaf/jiq).

  </div>

  <div lang="zh-CN">

  使用 [`jq`](http://stedolan.github.io/jq/) 处理 JSON。

  </div>

  </div>

- <div class="bilingual-unit">

  <div lang="en">

  For YAML, use [`shyaml`](https://github.com/0k/shyaml).

  </div>

  <div lang="zh-CN">

  使用 [`shyaml`](https://github.com/0k/shyaml) 处理 YAML。

  </div>

  </div>

- <div class="bilingual-unit">

  <div lang="en">

  For Excel or CSV files, [csvkit](https://github.com/onyxfish/csvkit) provides `in2csv`, `csvcut`, `csvjoin`, `csvgrep`, etc.

  </div>

  <div lang="zh-CN">

  要处理 Excel 或 CSV 文件的话，[csvkit](https://github.com/onyxfish/csvkit) 提供了 `in2csv`，`csvcut`，`csvjoin`，`csvgrep` 等方便易用的工具。

  </div>

  </div>

- <div class="bilingual-unit">

  <div lang="en">

  For Amazon S3, [`s3cmd`](https://github.com/s3tools/s3cmd) is convenient and [`s4cmd`](https://github.com/bloomreach/s4cmd) is faster. Amazon's [`aws`](https://github.com/aws/aws-cli) and the improved [`saws`](https://github.com/donnemartin/saws) are essential for other AWS-related tasks.

  </div>

  <div lang="zh-CN">

  当你要处理 Amazon S3 相关的工作的时候，[`s3cmd`](https://github.com/s3tools/s3cmd) 是一个很方便的工具而 [`s4cmd`](https://github.com/bloomreach/s4cmd) 的效率更高。Amazon 官方提供的 [`aws`](https://github.com/aws/aws-cli) 以及  [`saws`](https://github.com/donnemartin/saws) 是其他 AWS 相关工作的基础，值得学习。

  </div>

  </div>

- <div class="bilingual-unit">

  <div lang="en">

  Know about `sort` and `uniq`, including uniq's `-u` and `-d` options -- see one-liners below. See also `comm`.

  </div>

  <div lang="zh-CN">

  了解如何使用 `sort` 和 `uniq`，包括 uniq 的 `-u` 参数和 `-d` 参数，具体内容在后文单行脚本节中。另外可以了解一下 `comm`。

  </div>

  </div>

- <div class="bilingual-unit">

  <div lang="en">

  Know about `cut`, `paste`, and `join` to manipulate text files. Many people use `cut` but forget about `join`.

  </div>

  <div lang="zh-CN">

  了解如何使用 `cut`，`paste` 和 `join` 来更改文件。很多人都会使用 `cut`，但遗忘了 `join`。

  </div>

  </div>

- <div class="bilingual-unit">

  <div lang="en">

  Know about `wc` to count newlines (`-l`), characters (`-m`), words (`-w`) and bytes (`-c`).

  </div>

  <div lang="zh-CN">

  了解如何运用 `wc` 去计算新行数（`-l`），字符数（`-m`），单词数（`-w`）以及字节数（`-c`）。

  </div>

  </div>

- <div class="bilingual-unit">

  <div lang="en">

  Know about `tee` to copy from stdin to a file and also to stdout, as in `ls -al | tee file.txt`.

  </div>

  <div lang="zh-CN">

  了解如何使用 `tee` 将标准输入复制到文件甚至标准输出，例如 `ls -al | tee file.txt`。

  </div>

  </div>

- <div class="bilingual-unit">

  <div lang="en">

  For more complex calculations, including grouping, reversing fields, and statistical calculations, consider [`datamash`](https://www.gnu.org/software/datamash/).

  </div>

  <div lang="zh-CN">

  要进行一些复杂的计算，比如分组、逆序和一些其他的统计分析，可以考虑使用 [`datamash`](https://www.gnu.org/software/datamash/)。

  </div>

  </div>

- <div class="bilingual-unit">

  <div lang="en">

  Know that locale affects a lot of command line tools in subtle ways, including sorting order (collation) and performance. Most Linux installations will set `LANG` or other locale variables to a local setting like US English. But be aware sorting will change if you change locale. And know i18n routines can make sort or other commands run *many times* slower. In some situations (such as the set operations or uniqueness operations below) you can safely ignore slow i18n routines entirely and use traditional byte-based sort order, using `export LC_ALL=C`.

  </div>

  <div lang="zh-CN">

  注意到语言设置（中文或英文等）对许多命令行工具有一些微妙的影响，比如排序的顺序和性能。大多数 Linux 的安装过程会将 `LANG` 或其他有关的变量设置为符合本地的设置。要意识到当你改变语言设置时，排序的结果可能会改变。明白国际化可能会使 sort 或其他命令运行效率下降**许多倍**。某些情况下（例如集合运算）你可以放心的使用 `export LC_ALL=C` 来忽略掉国际化并按照字节来判断顺序。

  </div>

  </div>

- <div class="bilingual-unit">

  <div lang="en">

  You can set a specific command's environment by prefixing its invocation with the environment variable settings, as in `TZ=Pacific/Fiji date`.

  </div>

  <div lang="zh-CN">

  你可以单独指定某一条命令的环境，只需在调用时把环境变量设定放在命令的前面，例如 `TZ=Pacific/Fiji date` 可以获取斐济的时间。

  </div>

  </div>

- <div class="bilingual-unit">

  <div lang="en">

  Know basic `awk` and `sed` for simple data munging. See [One-liners](#one-liners) for examples.

  </div>

  <div lang="zh-CN">

  了解如何使用 `awk` 和 `sed` 来进行简单的数据处理。 参阅 [One-liners](#one-liners) 获取示例。

  </div>

  </div>

- <div class="bilingual-unit">

  <div lang="en">

  To replace all occurrences of a string in place, in one or more files:

  </div>

  <div lang="zh-CN">

  替换一个或多个文件中出现的字符串：

  </div>

  </div>

```sh
      perl -pi.bak -e 's/old-string/new-string/g' my-files-*.txt
```

- <div class="bilingual-unit">

  <div lang="en">

  To rename multiple files and/or search and replace within files, try [`repren`](https://github.com/jlevy/repren). (In some cases the `rename` command also allows multiple renames, but be careful as its functionality is not the same on all Linux distributions.)

  </div>

  <div lang="zh-CN">

  使用 [`repren`](https://github.com/jlevy/repren) 来批量重命名文件，或是在多个文件中搜索替换内容。（有些时候 `rename` 命令也可以批量重命名，但要注意，它在不同 Linux 发行版中的功能并不完全一样。）

  </div>

  </div>

<div class="bilingual-unit">

<div lang="en">

```sh
      # Full rename of filenames, directories, and contents foo -> bar:
      repren --full --preserve-case --from foo --to bar .
      # Recover backup files whatever.bak -> whatever:
      repren --renames --from '(.*)\.bak' --to '\1' *.bak
      # Same as above, using rename, if available:
      rename 's/\.bak$//' *.bak
```

</div>

<div lang="zh-CN">

```sh
      # 将文件、目录和内容全部重命名 foo -> bar:
      repren --full --preserve-case --from foo --to bar .
      # 还原所有备份文件 whatever.bak -> whatever:
      repren --renames --from '(.*)\.bak' --to '\1' *.bak
      # 用 rename 实现上述功能（若可用）:
      rename 's/\.bak$//' *.bak
```

</div>

</div>

- <div class="bilingual-unit">

  <div lang="en">

  As the man page says, `rsync` really is a fast and extraordinarily versatile file copying tool. It's known for synchronizing between machines but is equally useful locally. When security restrictions allow, using `rsync` instead of `scp` allows recovery of a transfer without restarting from scratch. It also is among the [fastest ways](https://web.archive.org/web/20130929001850/http://linuxnote.net/jianingy/en/linux/a-fast-way-to-remove-huge-number-of-files.html) to delete large numbers of files:

  </div>

  <div lang="zh-CN">

  根据 man 页面的描述，`rsync` 是一个快速且非常灵活的文件复制工具。它闻名于设备之间的文件同步，但其实它在本地情况下也同样有用。在安全设置允许下，用 `rsync` 代替 `scp` 可以实现文件续传，而不用重新从头开始。它同时也是删除大量文件的[最快方法](https://web.archive.org/web/20130929001850/http://linuxnote.net/jianingy/en/linux/a-fast-way-to-remove-huge-number-of-files.html)之一：

  </div>

  </div>

```sh
mkdir empty && rsync -r --delete empty/ some-dir && rmdir some-dir
```

- <div class="bilingual-unit">

  <div lang="en">

  For monitoring progress when processing files, use [`pv`](http://www.ivarch.com/programs/pv.shtml), [`pycp`](https://github.com/dmerejkowsky/pycp), [`pmonitor`](https://github.com/dspinellis/pmonitor), [`progress`](https://github.com/Xfennec/progress), `rsync --progress`, or, for block-level copying, `dd status=progress`.

  </div>

  <div lang="zh-CN">

  若要在复制文件时获取当前进度，可使用 `pv`，[`pycp`](https://github.com/dmerejkowsky/pycp)，[`progress`](https://github.com/Xfennec/progress)，`rsync --progress`。若所执行的复制为block块拷贝，可以使用 `dd status=progress`。

  </div>

  </div>

- <div class="bilingual-unit">

  <div lang="en">

  Use `shuf` to shuffle or select random lines from a file.

  </div>

  <div lang="zh-CN">

  使用 `shuf` 可以以行为单位来打乱文件的内容或从一个文件中随机选取多行。

  </div>

  </div>

- <div class="bilingual-unit">

  <div lang="en">

  Know `sort`'s options. For numbers, use `-n`, or `-h` for handling human-readable numbers (e.g. from `du -h`). Know how keys work (`-t` and `-k`). In particular, watch out that you need to write `-k1,1` to sort by only the first field; `-k1` means sort according to the whole line. Stable sort (`sort -s`) can be useful. For example, to sort first by field 2, then secondarily by field 1, you can use `sort -k1,1 | sort -s -k2,2`.

  </div>

  <div lang="zh-CN">

  了解 `sort` 的参数。显示数字时，使用 `-n` 或者 `-h` 来显示更易读的数（例如 `du -h` 的输出）。明白排序时关键字的工作原理（`-t` 和 `-k`）。例如，注意到你需要 `-k1，1` 来仅按第一个域来排序，而 `-k1` 意味着按整行排序。稳定排序（`sort -s`）在某些情况下很有用。例如，以第二个域为主关键字，第一个域为次关键字进行排序，你可以使用 `sort -k1，1 | sort -s -k2，2`。

  </div>

  </div>

- <div class="bilingual-unit">

  <div lang="en">

  If you ever need to write a tab literal in a command line in Bash (e.g. for the -t argument to sort), press **ctrl-v** **[Tab]** or write `$'\t'` (the latter is better as you can copy/paste it).

  </div>

  <div lang="zh-CN">

  如果你想在 Bash 命令行中写 tab 制表符，按下 **ctrl-v** **[Tab]** 或键入 `$'\t'` （后者可能更好，因为你可以复制粘贴它）。

  </div>

  </div>

- <div class="bilingual-unit">

  <div lang="en">

  The standard tools for patching source code are `diff` and `patch`. See also `diffstat` for summary statistics of a diff and `sdiff` for a side-by-side diff. Note `diff -r` works for entire directories. Use `diff -r tree1 tree2 | diffstat` for a summary of changes. Use `vimdiff` to compare and edit files.

  </div>

  <div lang="zh-CN">

  标准的源代码对比及合并工具是 `diff` 和 `patch`。使用 `diffstat` 查看变更总览数据。注意到 `diff -r` 对整个文件夹有效。使用 `diff -r tree1 tree2 | diffstat` 查看变更的统计数据。`vimdiff` 用于比对并编辑文件。

  </div>

  </div>

- <div class="bilingual-unit">

  <div lang="en">

  For binary files, use `hd`, `hexdump` or `xxd` for simple hex dumps and `bvi`, `hexedit` or `biew` for binary editing.

  </div>

  <div lang="zh-CN">

  对于二进制文件，使用 `hd`，`hexdump` 或者 `xxd` 使其以十六进制显示，使用 `bvi`，`hexedit` 或者 `biew` 来进行二进制编辑。

  </div>

  </div>

- <div class="bilingual-unit">

  <div lang="en">

  Also for binary files, `strings` (plus `grep`, etc.) lets you find bits of text.

  </div>

  <div lang="zh-CN">

  同样对于二进制文件，`strings`（包括 `grep` 等工具）可以帮助在二进制文件中查找特定比特。

  </div>

  </div>

- <div class="bilingual-unit">

  <div lang="en">

  For binary diffs (delta compression), use `xdelta3`.

  </div>

  <div lang="zh-CN">

  制作二进制差分文件（Delta 压缩），使用 `xdelta3`。

  </div>

  </div>

- <div class="bilingual-unit">

  <div lang="en">

  To convert text encodings, try `iconv`. Or `uconv` for more advanced use; it supports some advanced Unicode things. For example:

  </div>

  <div lang="zh-CN">

  使用 `iconv` 更改文本编码。需要更高级的功能，可以使用 `uconv`，它支持一些高级的 Unicode 功能。例如，这条命令移除了所有重音符号：

  </div>

  </div>

<div class="bilingual-unit">

<div lang="en">

```sh
      # Displays hex codes or actual names of characters (useful for debugging):
      uconv -f utf-8 -t utf-8 -x '::Any-Hex;' < input.txt
      uconv -f utf-8 -t utf-8 -x '::Any-Name;' < input.txt
      # Lowercase and removes all accents (by expanding and dropping them):
      uconv -f utf-8 -t utf-8 -x '::Any-Lower; ::Any-NFD; [:Nonspacing Mark:] >; ::Any-NFC;' < input.txt > output.txt
```

</div>

<div lang="zh-CN">

```sh
      uconv -f utf-8 -t utf-8 -x '::Any-Lower; ::Any-NFD; [:Nonspacing Mark:] >; ::Any-NFC; ' < input.txt > output.txt
```

</div>

</div>

- <div class="bilingual-unit">

  <div lang="en">

  To split files into pieces, see `split` (to split by size) and `csplit` (to split by a pattern).

  </div>

  <div lang="zh-CN">

  拆分文件可以使用 `split`（按大小拆分）和 `csplit`（按模式拆分）。

  </div>

  </div>

- <div class="bilingual-unit">

  <div lang="en">

  Date and time: To get the current date and time in the helpful [ISO 8601](https://en.wikipedia.org/wiki/ISO_8601) format, use `date -u +"%Y-%m-%dT%H:%M:%SZ"` (other options [are](https://stackoverflow.com/questions/7216358/date-command-on-os-x-doesnt-have-iso-8601-i-option) [problematic](https://unix.stackexchange.com/questions/164826/date-command-iso-8601-option)). To manipulate date and time expressions, use `dateadd`, `datediff`, `strptime` etc. from [`dateutils`](http://www.fresse.org/dateutils/).

  </div>

  <div lang="zh-CN">

  操作日期和时间表达式，可以用 [`dateutils`](http://www.fresse.org/dateutils/) 中的 `dateadd`、`datediff`、`strptime` 等工具。

  </div>

  </div>

- <div class="bilingual-unit">

  <div lang="en">

  Use `zless`, `zmore`, `zcat`, and `zgrep` to operate on compressed files.

  </div>

  <div lang="zh-CN">

  使用 `zless`、`zmore`、`zcat` 和 `zgrep` 对压缩过的文件进行操作。

  </div>

  </div>

- <div class="bilingual-unit">

  <div lang="en">

  File attributes are settable via `chattr` and offer a lower-level alternative to file permissions. For example, to protect against accidental file deletion the immutable flag:  `sudo chattr +i /critical/directory/or/file`

  </div>

  <div lang="zh-CN">

  文件属性可以通过 `chattr` 进行设置，它比文件权限更加底层。例如，为了保护文件不被意外删除，可以使用不可修改标记：`sudo chattr +i /critical/directory/or/file`

  </div>

  </div>

- <div class="bilingual-unit">

  <div lang="en">

  Use `getfacl` and `setfacl` to save and restore file permissions. For example:

  </div>

  <div lang="zh-CN">

  使用 `getfacl` 和 `setfacl` 以保存和恢复文件权限。例如：

  </div>

  </div>

```sh
   getfacl -R /some/path > permissions.txt
   setfacl --restore=permissions.txt
```

- <div class="bilingual-unit">

  <div lang="en">

  To create empty files quickly, use `truncate` (creates [sparse file](https://en.wikipedia.org/wiki/Sparse_file)), `fallocate` (ext4, xfs, btrfs and ocfs2 filesystems), `xfs_mkfile` (almost any filesystems, comes in xfsprogs package), `mkfile` (for Unix-like systems like Solaris, Mac OS).

  </div>

  <div lang="zh-CN">

  为了高效地创建空文件，请使用 `truncate`（创建[稀疏文件](https://zh.wikipedia.org/wiki/稀疏文件)），`fallocate`（用于 ext4，xfs，btrf 和 ocfs2 文件系统），`xfs_mkfile`（适用于几乎所有的文件系统，包含在 xfsprogs 包中），`mkfile`（用于类 Unix 操作系统，比如 Solaris 和 Mac OS）。

  </div>

  </div>

<span id="系统调试"></span>

## System debugging｜系统调试

- <div class="bilingual-unit">

  <div lang="en">

  For web debugging, `curl` and `curl -I` are handy, or their `wget` equivalents, or the more modern [`httpie`](https://github.com/jkbrzt/httpie).

  </div>

  <div lang="zh-CN">

  `curl` 和 `curl -I` 可以被轻松地应用于 web 调试中，它们的好兄弟 `wget` 也是如此，或者也可以试试更潮的 [`httpie`](https://github.com/jkbrzt/httpie)。

  </div>

  </div>

- <div class="bilingual-unit">

  <div lang="en">

  To know current cpu/disk status, the classic tools are `top` (or the better `htop`), `iostat`, and `iotop`. Use `iostat -mxz 15` for basic CPU and detailed per-partition disk stats and performance insight.

  </div>

  <div lang="zh-CN">

  获取 CPU 和硬盘的使用状态，通常使用使用 `top`（`htop` 更佳），`iostat` 和 `iotop`。而 `iostat -mxz 15` 可以让你获悉 CPU 和每个硬盘分区的基本信息和性能表现。

  </div>

  </div>

- <div class="bilingual-unit">

  <div lang="en">

  For network connection details, use `netstat` and `ss`.

  </div>

  <div lang="zh-CN">

  使用 `netstat` 和 `ss` 查看网络连接的细节。

  </div>

  </div>

- <div class="bilingual-unit">

  <div lang="en">

  For a quick overview of what's happening on a system, `dstat` is especially useful. For broadest overview with details, use [`glances`](https://github.com/nicolargo/glances).

  </div>

  <div lang="zh-CN">

  `dstat` 在你想要对系统的现状有一个粗略的认识时是非常有用的。然而若要对系统有一个深度的总体认识，使用 [`glances`](https://github.com/nicolargo/glances)，它会在一个终端窗口中向你提供一些系统级的数据。

  </div>

  </div>

- <div class="bilingual-unit">

  <div lang="en">

  To know memory status, run and understand the output of `free` and `vmstat`. In particular, be aware the "cached" value is memory held by the Linux kernel as file cache, so effectively counts toward the "free" value.

  </div>

  <div lang="zh-CN">

  若要了解内存状态，运行并理解 `free` 和 `vmstat` 的输出。值得留意的是“cached”的值，它指的是 Linux 内核用来作为文件缓存的内存大小，而与空闲内存无关。

  </div>

  </div>

- <div class="bilingual-unit">

  <div lang="en">

  Java system debugging is a different kettle of fish, but a simple trick on Oracle's and some other JVMs is that you can run `kill -3 <pid>` and a full stack trace and heap summary (including generational garbage collection details, which can be highly informative) will be dumped to stderr/logs. The JDK's `jps`, `jstat`, `jstack`, `jmap` are useful. [SJK tools](https://github.com/aragozin/jvm-tools) are more advanced.

  </div>

  <div lang="zh-CN">

  Java 系统调试则是一件截然不同的事，一个可以用于 Oracle 的 JVM 或其他 JVM 上的调试的技巧是你可以运行 `kill -3 <pid>` 同时一个完整的栈轨迹和堆概述（包括 GC 的细节）会被保存到标准错误或是日志文件。JDK 中的 `jps`，`jstat`，`jstack`，`jmap` 很有用。[SJK tools](https://github.com/aragozin/jvm-tools) 更高级。

  </div>

  </div>

- <div class="bilingual-unit">

  <div lang="en">

  Use [`mtr`](http://www.bitwizard.nl/mtr/) as a better traceroute, to identify network issues.

  </div>

  <div lang="zh-CN">

  使用 [`mtr`](http://www.bitwizard.nl/mtr/) 去跟踪路由，用于确定网络问题。

  </div>

  </div>

- <div class="bilingual-unit">

  <div lang="en">

  For looking at why a disk is full, [`ncdu`](https://dev.yorhel.nl/ncdu) saves time over the usual commands like `du -sh *`.

  </div>

  <div lang="zh-CN">

  用 [`ncdu`](https://dev.yorhel.nl/ncdu) 来查看磁盘使用情况，它比寻常的命令，如 `du -sh *`，更节省时间。

  </div>

  </div>

- <div class="bilingual-unit">

  <div lang="en">

  To find which socket or process is using bandwidth, try [`iftop`](http://www.ex-parrot.com/~pdw/iftop/) or [`nethogs`](https://github.com/raboof/nethogs).

  </div>

  <div lang="zh-CN">

  查找正在使用带宽的套接字连接或进程，使用 [`iftop`](http://www.ex-parrot.com/~pdw/iftop/) 或 [`nethogs`](https://github.com/raboof/nethogs)。

  </div>

  </div>

- <div class="bilingual-unit">

  <div lang="en">

  The `ab` tool (comes with Apache) is helpful for quick-and-dirty checking of web server performance. For more complex load testing, try `siege`.

  </div>

  <div lang="zh-CN">

  `ab` 工具（Apache 中自带）可以简单粗暴地检查 web 服务器的性能。对于更复杂的负载测试，使用 `siege`。

  </div>

  </div>

- <div class="bilingual-unit">

  <div lang="en">

  For more serious network debugging, [`wireshark`](https://wireshark.org/), [`tshark`](https://www.wireshark.org/docs/wsug_html_chunked/AppToolstshark.html), or [`ngrep`](http://ngrep.sourceforge.net/).

  </div>

  <div lang="zh-CN">

  [`wireshark`](https://wireshark.org/)，[`tshark`](https://www.wireshark.org/docs/wsug_html_chunked/AppToolstshark.html) 和 [`ngrep`](http://ngrep.sourceforge.net/) 可用于复杂的网络调试。

  </div>

  </div>

- <div class="bilingual-unit">

  <div lang="en">

  Know about `strace` and `ltrace`. These can be helpful if a program is failing, hanging, or crashing, and you don't know why, or if you want to get a general idea of performance. Note the profiling option (`-c`), and the ability to attach to a running process (`-p`). Use trace child option (`-f`) to avoid missing important calls.

  </div>

  <div lang="zh-CN">

  了解 `strace` 和 `ltrace`。这俩工具在你的程序运行失败、挂起甚至崩溃，而你却不知道为什么或你想对性能有个总体的认识的时候是非常有用的。注意 profile 参数（`-c`）和附加到一个运行的进程参数 （`-p`）。

  </div>

  </div>

- <div class="bilingual-unit">

  <div lang="en">

  Know about `ldd` to check shared libraries etc — but [never run it on untrusted files](http://www.catonmat.net/blog/ldd-arbitrary-code-execution/).

  </div>

  <div lang="zh-CN">

  了解使用 `ldd` 来检查共享库。但是[永远不要在不信任的文件上运行](http://www.catonmat.net/blog/ldd-arbitrary-code-execution/)。

  </div>

  </div>

- <div class="bilingual-unit">

  <div lang="en">

  Know how to connect to a running process with `gdb` and get its stack traces.

  </div>

  <div lang="zh-CN">

  了解如何运用 `gdb` 连接到一个运行着的进程并获取它的堆栈轨迹。

  </div>

  </div>

- <div class="bilingual-unit">

  <div lang="en">

  Use `/proc`. It's amazingly helpful sometimes when debugging live problems. Examples: `/proc/cpuinfo`, `/proc/meminfo`, `/proc/cmdline`, `/proc/xxx/cwd`, `/proc/xxx/exe`, `/proc/xxx/fd/`, `/proc/xxx/smaps` (where `xxx` is the process id or pid).

  </div>

  <div lang="zh-CN">

  学会使用 `/proc`。它在调试正在出现的问题的时候有时会效果惊人。比如：`/proc/cpuinfo`，`/proc/meminfo`，`/proc/cmdline`，`/proc/xxx/cwd`，`/proc/xxx/exe`，`/proc/xxx/fd/`，`/proc/xxx/smaps`（这里的 `xxx` 表示进程的 id 或 pid）。

  </div>

  </div>

- <div class="bilingual-unit">

  <div lang="en">

  When debugging why something went wrong in the past, [`sar`](http://sebastien.godard.pagesperso-orange.fr/) can be very helpful. It shows historic statistics on CPU, memory, network, etc.

  </div>

  <div lang="zh-CN">

  当调试一些之前出现的问题的时候，[`sar`](http://sebastien.godard.pagesperso-orange.fr/) 非常有用。它展示了 cpu、内存以及网络等的历史数据。

  </div>

  </div>

- <div class="bilingual-unit">

  <div lang="en">

  For deeper systems and performance analyses, look at `stap` ([SystemTap](https://sourceware.org/systemtap/wiki)), [`perf`](https://en.wikipedia.org/wiki/Perf_%28Linux%29), and [`sysdig`](https://github.com/draios/sysdig).

  </div>

  <div lang="zh-CN">

  关于更深层次的系统分析以及性能分析，看看 `stap`（[SystemTap](https://sourceware.org/systemtap/wiki)），[`perf`](https://en.wikipedia.org/wiki/Perf_(Linux))，以及[`sysdig`](https://github.com/draios/sysdig)。

  </div>

  </div>

- <div class="bilingual-unit">

  <div lang="en">

  Check what OS you're on with `uname` or `uname -a` (general Unix/kernel info) or `lsb_release -a` (Linux distro info).

  </div>

  <div lang="zh-CN">

  查看你当前使用的系统，使用 `uname`，`uname -a`（Unix／kernel 信息）或者 `lsb_release -a`（Linux 发行版信息）。

  </div>

  </div>

- <div class="bilingual-unit">

  <div lang="en">

  Use `dmesg` whenever something's acting really funny (it could be hardware or driver issues).

  </div>

  <div lang="zh-CN">

  无论什么东西工作得很欢乐（可能是硬件或驱动问题）时可以试试 `dmesg`。

  </div>

  </div>

- <div class="bilingual-unit">

  <div lang="en">

  If you delete a file and it doesn't free up expected disk space as reported by `du`, check whether the file is in use by a process:
  `lsof | grep deleted | grep "filename-of-my-big-file"`

  </div>

  <div lang="zh-CN">

  如果你删除了一个文件，但通过 `du` 发现没有释放预期的磁盘空间，请检查文件是否被进程占用：
  `lsof | grep deleted | grep "filename-of-my-big-file"`

  </div>

  </div>

<span id="单行脚本"></span>

## One-liners｜单行脚本

<div class="bilingual-unit">

<div lang="en">

A few examples of piecing together commands:

</div>

<div lang="zh-CN">

一些命令组合的例子：

</div>

</div>

- <div class="bilingual-unit">

  <div lang="en">

  It is remarkably helpful sometimes that you can do set intersection, union, and difference of text files via `sort`/`uniq`. Suppose `a` and `b` are text files that are already uniqued. This is fast, and works on files of arbitrary size, up to many gigabytes. (Sort is not limited by memory, though you may need to use the `-T` option if `/tmp` is on a small root partition.) See also the note about `LC_ALL` above and `sort`'s `-u` option (left out for clarity below).

  </div>

  <div lang="zh-CN">

  当你需要对文本文件做集合交、并、差运算时，`sort` 和 `uniq` 会是你的好帮手。具体例子请参照代码后面的，此处假设 `a` 与 `b` 是两内容不同的文件。这种方式效率很高，并且在小文件和上 G 的文件上都能运用（注意尽管在 `/tmp` 在一个小的根分区上时你可能需要 `-T` 参数，但是实际上 `sort` 并不被内存大小约束），参阅前文中关于 `LC_ALL` 和 `sort` 的 `-u` 参数的部分。

  </div>

  </div>

<div class="bilingual-unit">

<div lang="en">

```sh
      sort a b | uniq > c   # c is a union b
      sort a b | uniq -d > c   # c is a intersect b
      sort a b b | uniq -u > c   # c is set difference a - b
```

</div>

<div lang="zh-CN">

```sh
      sort a b | uniq > c   # c 是 a 并 b
      sort a b | uniq -d > c   # c 是 a 交 b
      sort a b b | uniq -u > c   # c 是 a - b
```

</div>

</div>

- <div class="bilingual-unit">

  <div lang="en">

  Pretty-print two JSON files, normalizing their syntax, then coloring and paginating the result:

  </div>

  <div lang="zh-CN">

  比较两个 JSON 文件时，可以先统一语法和键的顺序，再给差异着色并分页阅读。

  </div>

  </div>

```
      diff <(jq --sort-keys . < file1.json) <(jq --sort-keys . < file2.json) | colordiff | less -R
```

- <div class="bilingual-unit">

  <div lang="en">

  Use `grep . *` to quickly examine the contents of all files in a directory (so each line is paired with the filename), or `head -100 *` (so each file has a heading). This can be useful for directories filled with config settings like those in `/sys`, `/proc`, `/etc`.

  </div>

  <div lang="zh-CN">

  使用 `grep . *`（每行都会附上文件名）或者 `head -100 *`（每个文件有一个标题）来阅读检查目录下所有文件的内容。这在检查一个充满配置文件的目录（如 `/sys`、`/proc`、`/etc`）时特别好用。

  </div>

  </div>

- <div class="bilingual-unit">

  <div lang="en">

  Summing all numbers in the third column of a text file (this is probably 3X faster and 3X less code than equivalent Python):

  </div>

  <div lang="zh-CN">

  计算文本文件第三列中所有数的和（可能比同等作用的 Python 代码快三倍且代码量少三倍）：

  </div>

  </div>

```sh
      awk '{ x += $3 } END { print x }' myfile
```

- <div class="bilingual-unit">

  <div lang="en">

  To see sizes/dates on a tree of files, this is like a recursive `ls -l` but is easier to read than `ls -lR`:

  </div>

  <div lang="zh-CN">

  如果你想在文件树上查看大小/日期，这可能看起来像递归版的 `ls -l` 但比 `ls -lR` 更易于理解：

  </div>

  </div>

```sh
      find . -type f -ls
```

- <div class="bilingual-unit">

  <div lang="en">

  Say you have a text file, like a web server log, and a certain value that appears on some lines, such as an `acct_id` parameter that is present in the URL. If you want a tally of how many requests for each `acct_id`:

  </div>

  <div lang="zh-CN">

  假设你有一个类似于 web 服务器日志文件的文本文件，并且一个确定的值只会出现在某些行上，假设一个 `acct_id` 参数在 URI 中。如果你想计算出每个 `acct_id` 值有多少次请求，使用如下代码：

  </div>

  </div>

```sh
      egrep -o 'acct_id=[0-9]+' access.log | cut -d= -f2 | sort | uniq -c | sort -rn
```

- <div class="bilingual-unit">

  <div lang="en">

  To continuously monitor changes, use `watch`, e.g. check changes to files in a directory with `watch -d -n 2 'ls -rtlh | tail'` or to network settings while troubleshooting your wifi settings with `watch -d -n 2 ifconfig`.

  </div>

  <div lang="zh-CN">

  要持续监测文件改动，可以使用 `watch`，例如检查某个文件夹中文件的改变，可以用 `watch -d -n 2 'ls -rtlh | tail'`；或者在排查 WiFi 设置故障时要监测网络设置的更改，可以用 `watch -d -n 2 ifconfig`。

  </div>

  </div>

- <div class="bilingual-unit">

  <div lang="en">

  Run this function to get a random tip from this document (parses Markdown and extracts an item):

  </div>

  <div lang="zh-CN">

  运行这个函数从这篇文档中随机获取一条技巧（解析 Markdown 文件并抽取项目）：

  </div>

  </div>

<div class="bilingual-unit">

<div lang="en">

```sh
      function taocl() {
        curl -s https://raw.githubusercontent.com/jlevy/the-art-of-command-line/master/README.md |
          sed '/cowsay[.]png/d' |
          pandoc -f markdown -t html |
          xmlstarlet fo --html --dropdtd |
          xmlstarlet sel -t -v "(html/body/ul/li[count(p)>0])[$RANDOM mod last()+1]" |
          xmlstarlet unesc | fmt -80 | iconv -t US
      }
```

</div>

<div lang="zh-CN">

```sh
      function taocl() {
        curl -s https://raw.githubusercontent.com/jlevy/the-art-of-command-line/master/README-zh.md|
          pandoc -f markdown -t html |
          iconv -f 'utf-8' -t 'unicode' |
          xmlstarlet fo --html --dropdtd |
          xmlstarlet sel -t -v "(html/body/ul/li[count(p)>0])[$RANDOM mod last()+1]" |
          xmlstarlet unesc | fmt -80
      }
```

</div>

</div>

<span id="冷门但有用"></span>

## Obscure but useful｜冷门但有用

- <div class="bilingual-unit">

  <div lang="en">

  `expr`: perform arithmetic or boolean operations or evaluate regular expressions

  </div>

  <div lang="zh-CN">

  `expr`：计算表达式或正则匹配

  </div>

  </div>

- <div class="bilingual-unit">

  <div lang="en">

  `m4`: simple macro processor

  </div>

  <div lang="zh-CN">

  `m4`：简单的宏处理器

  </div>

  </div>

- <div class="bilingual-unit">

  <div lang="en">

  `yes`: print a string a lot

  </div>

  <div lang="zh-CN">

  `yes`：多次打印字符串

  </div>

  </div>

- <div class="bilingual-unit">

  <div lang="en">

  `cal`: nice calendar

  </div>

  <div lang="zh-CN">

  `cal`：漂亮的日历

  </div>

  </div>

- <div class="bilingual-unit">

  <div lang="en">

  `env`: run a command (useful in scripts)

  </div>

  <div lang="zh-CN">

  `env`：执行一个命令（脚本文件中很有用）

  </div>

  </div>

- <div class="bilingual-unit">

  <div lang="en">

  `printenv`: print out environment variables (useful in debugging and scripts)

  </div>

  <div lang="zh-CN">

  `printenv`：打印环境变量（调试时或在写脚本文件时很有用）

  </div>

  </div>

- <div class="bilingual-unit">

  <div lang="en">

  `look`: find English words (or lines in a file) beginning with a string

  </div>

  <div lang="zh-CN">

  `look`：查找以特定字符串开头的单词或行

  </div>

  </div>

- <div class="bilingual-unit">

  <div lang="en">

  `cut`, `paste` and `join`: data manipulation

  </div>

  <div lang="zh-CN">

  `cut`，`paste` 和 `join`：数据修改

  </div>

  </div>

- <div class="bilingual-unit">

  <div lang="en">

  `fmt`: format text paragraphs

  </div>

  <div lang="zh-CN">

  `fmt`：格式化文本段落

  </div>

  </div>

- <div class="bilingual-unit">

  <div lang="en">

  `pr`: format text into pages/columns

  </div>

  <div lang="zh-CN">

  `pr`：将文本格式化成页／列形式

  </div>

  </div>

- <div class="bilingual-unit">

  <div lang="en">

  `fold`: wrap lines of text

  </div>

  <div lang="zh-CN">

  `fold`：包裹文本中的几行

  </div>

  </div>

- <div class="bilingual-unit">

  <div lang="en">

  `column`: format text fields into aligned, fixed-width columns or tables

  </div>

  <div lang="zh-CN">

  `column`：将文本格式化成多个对齐、定宽的列或表格

  </div>

  </div>

- <div class="bilingual-unit">

  <div lang="en">

  `expand` and `unexpand`: convert between tabs and spaces

  </div>

  <div lang="zh-CN">

  `expand` 和 `unexpand`：制表符与空格之间转换

  </div>

  </div>

- <div class="bilingual-unit">

  <div lang="en">

  `nl`: add line numbers

  </div>

  <div lang="zh-CN">

  `nl`：添加行号

  </div>

  </div>

- <div class="bilingual-unit">

  <div lang="en">

  `seq`: print numbers

  </div>

  <div lang="zh-CN">

  `seq`：打印数字

  </div>

  </div>

- <div class="bilingual-unit">

  <div lang="en">

  `bc`: calculator

  </div>

  <div lang="zh-CN">

  `bc`：计算器

  </div>

  </div>

- <div class="bilingual-unit">

  <div lang="en">

  `factor`: factor integers

  </div>

  <div lang="zh-CN">

  `factor`：分解因数

  </div>

  </div>

- <div class="bilingual-unit">

  <div lang="en">

  [`gpg`](https://gnupg.org/): encrypt and sign files

  </div>

  <div lang="zh-CN">

  [`gpg`](https://gnupg.org/)：加密并签名文件

  </div>

  </div>

- <div class="bilingual-unit">

  <div lang="en">

  `toe`: table of terminfo entries

  </div>

  <div lang="zh-CN">

  `toe`：terminfo 入口列表

  </div>

  </div>

- <div class="bilingual-unit">

  <div lang="en">

  `nc`: network debugging and data transfer

  </div>

  <div lang="zh-CN">

  `nc`：网络调试及数据传输

  </div>

  </div>

- <div class="bilingual-unit">

  <div lang="en">

  `socat`: socket relay and tcp port forwarder (similar to `netcat`)

  </div>

  <div lang="zh-CN">

  `socat`：套接字代理，与 `netcat` 类似

  </div>

  </div>

- <div class="bilingual-unit">

  <div lang="en">

  [`slurm`](https://github.com/mattthias/slurm): network traffic visualization

  </div>

  <div lang="zh-CN">

  [`slurm`](https://github.com/mattthias/slurm)：网络流量可视化

  </div>

  </div>

- <div class="bilingual-unit">

  <div lang="en">

  `dd`: moving data between files or devices

  </div>

  <div lang="zh-CN">

  `dd`：文件或设备间传输数据

  </div>

  </div>

- <div class="bilingual-unit">

  <div lang="en">

  `file`: identify type of a file

  </div>

  <div lang="zh-CN">

  `file`：确定文件类型

  </div>

  </div>

- <div class="bilingual-unit">

  <div lang="en">

  `tree`: display directories and subdirectories as a nesting tree; like `ls` but recursive

  </div>

  <div lang="zh-CN">

  `tree`：以树的形式显示路径和文件，类似于递归的 `ls`

  </div>

  </div>

- <div class="bilingual-unit">

  <div lang="en">

  `stat`: file info

  </div>

  <div lang="zh-CN">

  `stat`：文件信息

  </div>

  </div>

- <div class="bilingual-unit">

  <div lang="en">

  `time`: execute and time a command

  </div>

  <div lang="zh-CN">

  `time`：执行命令，并计算执行时间

  </div>

  </div>

- <div class="bilingual-unit">

  <div lang="en">

  `timeout`: execute a command for specified amount of time and stop the process when the specified amount of time completes.

  </div>

  <div lang="zh-CN">

  `timeout`：在指定时长范围内执行命令，并在规定时间结束后停止进程

  </div>

  </div>

- <div class="bilingual-unit">

  <div lang="en">

  `lockfile`: create semaphore file that can only be removed by `rm -f`

  </div>

  <div lang="zh-CN">

  `lockfile`：使文件只能通过 `rm -f` 移除

  </div>

  </div>

- <div class="bilingual-unit">

  <div lang="en">

  `logrotate`: rotate, compress and mail logs.

  </div>

  <div lang="zh-CN">

  `logrotate`： 切换、压缩以及发送日志文件

  </div>

  </div>

- <div class="bilingual-unit">

  <div lang="en">

  `watch`: run a command repeatedly, showing results and/or highlighting changes

  </div>

  <div lang="zh-CN">

  `watch`：重复运行同一个命令，展示结果并／或高亮有更改的部分

  </div>

  </div>

- <div class="bilingual-unit">

  <div lang="en">

  [`when-changed`](https://github.com/joh/when-changed): runs any command you specify whenever it sees file changed. See `inotifywait` and `entr` as well.

  </div>

  <div lang="zh-CN">

  [`when-changed`](https://github.com/joh/when-changed)：当检测到文件更改时执行指定命令。参阅 `inotifywait` 和 `entr`。

  </div>

  </div>

- <div class="bilingual-unit">

  <div lang="en">

  `tac`: print files in reverse

  </div>

  <div lang="zh-CN">

  `tac`：反向输出文件

  </div>

  </div>

- <div class="bilingual-unit">

  <div lang="en">

  `shuf`: select lines at random from a file

  </div>

  <div lang="zh-CN">

  `shuf`：文件中随机选取几行

  </div>

  </div>

- <div class="bilingual-unit">

  <div lang="en">

  `comm`: compare sorted files line by line

  </div>

  <div lang="zh-CN">

  `comm`：一行一行的比较排序过的文件

  </div>

  </div>

- <div class="bilingual-unit">

  <div lang="en">

  `strings`: extract text from binary files

  </div>

  <div lang="zh-CN">

  `strings`：从二进制文件中抽取文本

  </div>

  </div>

- <div class="bilingual-unit">

  <div lang="en">

  `tr`: character translation or manipulation

  </div>

  <div lang="zh-CN">

  `tr`：转换字母

  </div>

  </div>

- <div class="bilingual-unit">

  <div lang="en">

  `iconv` or `uconv`: conversion for text encodings

  </div>

  <div lang="zh-CN">

  `iconv` 或 `uconv`：文本编码转换

  </div>

  </div>

- <div class="bilingual-unit">

  <div lang="en">

  `split` and `csplit`: splitting files

  </div>

  <div lang="zh-CN">

  `split` 和 `csplit`：分割文件

  </div>

  </div>

- <div class="bilingual-unit">

  <div lang="en">

  `sponge`: read all input before writing it, useful for reading from then writing to the same file, e.g., `grep -v something some-file | sponge some-file`

  </div>

  <div lang="zh-CN">

  `sponge`：在写入前读取所有输入，在读取文件后再向同一文件写入时比较有用，例如 `grep -v something some-file | sponge some-file`

  </div>

  </div>

- <div class="bilingual-unit">

  <div lang="en">

  `units`: unit conversions and calculations; converts furlongs per fortnight to twips per blink (see also `/usr/share/units/definitions.units`)

  </div>

  <div lang="zh-CN">

  `units`：将一种计量单位转换为另一种等效的计量单位（参阅 `/usr/share/units/definitions.units`）

  </div>

  </div>

- <div class="bilingual-unit">

  <div lang="en">

  `apg`: generates random passwords

  </div>

  <div lang="zh-CN">

  `apg`：随机生成密码

  </div>

  </div>

- <div class="bilingual-unit">

  <div lang="en">

  `xz`: high-ratio file compression

  </div>

  <div lang="zh-CN">

  `xz`：高比例的文件压缩

  </div>

  </div>

- <div class="bilingual-unit">

  <div lang="en">

  `ldd`: dynamic library info

  </div>

  <div lang="zh-CN">

  `ldd`：动态库信息

  </div>

  </div>

- <div class="bilingual-unit">

  <div lang="en">

  `nm`: symbols from object files

  </div>

  <div lang="zh-CN">

  `nm`：提取 obj 文件中的符号

  </div>

  </div>

- <div class="bilingual-unit">

  <div lang="en">

  `ab` or [`wrk`](https://github.com/wg/wrk): benchmarking web servers

  </div>

  <div lang="zh-CN">

  `ab` 或 [`wrk`](https://github.com/wg/wrk)：web 服务器性能分析

  </div>

  </div>

- <div class="bilingual-unit">

  <div lang="en">

  `strace`: system call debugging

  </div>

  <div lang="zh-CN">

  `strace`：调试系统调用

  </div>

  </div>

- <div class="bilingual-unit">

  <div lang="en">

  [`mtr`](http://www.bitwizard.nl/mtr/): better traceroute for network debugging

  </div>

  <div lang="zh-CN">

  [`mtr`](http://www.bitwizard.nl/mtr/)：更好的网络调试跟踪工具

  </div>

  </div>

- <div class="bilingual-unit">

  <div lang="en">

  `cssh`: visual concurrent shell

  </div>

  <div lang="zh-CN">

  `cssh`：可视化的并发 shell

  </div>

  </div>

- <div class="bilingual-unit">

  <div lang="en">

  `rsync`: sync files and folders over SSH or in local file system

  </div>

  <div lang="zh-CN">

  `rsync`：通过 ssh 或本地文件系统同步文件和文件夹

  </div>

  </div>

- <div class="bilingual-unit">

  <div lang="en">

  [`wireshark`](https://wireshark.org/) and [`tshark`](https://www.wireshark.org/docs/wsug_html_chunked/AppToolstshark.html): packet capture and network debugging

  </div>

  <div lang="zh-CN">

  [`wireshark`](https://wireshark.org/) 和 [`tshark`](https://www.wireshark.org/docs/wsug_html_chunked/AppToolstshark.html)：抓包和网络调试工具

  </div>

  </div>

- <div class="bilingual-unit">

  <div lang="en">

  [`ngrep`](http://ngrep.sourceforge.net/): grep for the network layer

  </div>

  <div lang="zh-CN">

  [`ngrep`](http://ngrep.sourceforge.net/)：网络层的 grep

  </div>

  </div>

- <div class="bilingual-unit">

  <div lang="en">

  `host` and `dig`: DNS lookups

  </div>

  <div lang="zh-CN">

  `host` 和 `dig`：DNS 查找

  </div>

  </div>

- <div class="bilingual-unit">

  <div lang="en">

  `lsof`: process file descriptor and socket info

  </div>

  <div lang="zh-CN">

  `lsof`：列出当前系统打开文件的工具以及查看端口信息

  </div>

  </div>

- <div class="bilingual-unit">

  <div lang="en">

  `dstat`: useful system stats

  </div>

  <div lang="zh-CN">

  `dstat`：系统状态查看

  </div>

  </div>

- <div class="bilingual-unit">

  <div lang="en">

  [`glances`](https://github.com/nicolargo/glances): high level, multi-subsystem overview

  </div>

  <div lang="zh-CN">

  [`glances`](https://github.com/nicolargo/glances)：高层次的多子系统总览

  </div>

  </div>

- <div class="bilingual-unit">

  <div lang="en">

  `iostat`: Disk usage stats

  </div>

  <div lang="zh-CN">

  `iostat`：硬盘使用状态

  </div>

  </div>

- <div class="bilingual-unit">

  <div lang="en">

  `mpstat`: CPU usage stats

  </div>

  <div lang="zh-CN">

  `mpstat`： CPU 使用状态

  </div>

  </div>

- <div class="bilingual-unit">

  <div lang="en">

  `vmstat`: Memory usage stats

  </div>

  <div lang="zh-CN">

  `vmstat`： 内存使用状态

  </div>

  </div>

- <div class="bilingual-unit">

  <div lang="en">

  `htop`: improved version of top

  </div>

  <div lang="zh-CN">

  `htop`：top 的加强版

  </div>

  </div>

- <div class="bilingual-unit">

  <div lang="en">

  `last`: login history

  </div>

  <div lang="zh-CN">

  `last`：登入记录

  </div>

  </div>

- <div class="bilingual-unit">

  <div lang="en">

  `w`: who's logged on

  </div>

  <div lang="zh-CN">

  `w`：查看处于登录状态的用户

  </div>

  </div>

- <div class="bilingual-unit">

  <div lang="en">

  `id`: user/group identity info

  </div>

  <div lang="zh-CN">

  `id`：用户/组 ID 信息

  </div>

  </div>

- <div class="bilingual-unit">

  <div lang="en">

  [`sar`](http://sebastien.godard.pagesperso-orange.fr/): historic system stats

  </div>

  <div lang="zh-CN">

  [`sar`](http://sebastien.godard.pagesperso-orange.fr/)：系统历史数据

  </div>

  </div>

- <div class="bilingual-unit">

  <div lang="en">

  [`iftop`](http://www.ex-parrot.com/~pdw/iftop/) or [`nethogs`](https://github.com/raboof/nethogs): network utilization by socket or process

  </div>

  <div lang="zh-CN">

  [`iftop`](http://www.ex-parrot.com/~pdw/iftop/) 或 [`nethogs`](https://github.com/raboof/nethogs)：套接字及进程的网络利用情况

  </div>

  </div>

- <div class="bilingual-unit">

  <div lang="en">

  `ss`: socket statistics

  </div>

  <div lang="zh-CN">

  `ss`：套接字数据

  </div>

  </div>

- <div class="bilingual-unit">

  <div lang="en">

  `dmesg`: boot and system error messages

  </div>

  <div lang="zh-CN">

  `dmesg`：引导及系统错误信息

  </div>

  </div>

- <div class="bilingual-unit">

  <div lang="en">

  `sysctl`: view and configure Linux kernel parameters at run time

  </div>

  <div lang="zh-CN">

  `sysctl`： 在内核运行时动态地查看和修改内核的运行参数

  </div>

  </div>

- <div class="bilingual-unit">

  <div lang="en">

  `hdparm`: SATA/ATA disk manipulation/performance

  </div>

  <div lang="zh-CN">

  `hdparm`：SATA/ATA 磁盘更改及性能分析

  </div>

  </div>

- <div class="bilingual-unit">

  <div lang="en">

  `lsblk`: list block devices: a tree view of your disks and disk partitions

  </div>

  <div lang="zh-CN">

  `lsblk`：列出块设备信息：以树形展示你的磁盘以及磁盘分区信息

  </div>

  </div>

- <div class="bilingual-unit">

  <div lang="en">

  `lshw`, `lscpu`, `lspci`, `lsusb`, `dmidecode`: hardware information, including CPU, BIOS, RAID, graphics, devices, etc.

  </div>

  <div lang="zh-CN">

  `lshw`，`lscpu`，`lspci`，`lsusb` 和 `dmidecode`：查看硬件信息，包括 CPU、BIOS、RAID、显卡、USB设备等

  </div>

  </div>

- <div class="bilingual-unit">

  <div lang="en">

  `lsmod` and `modinfo`: List and show details of kernel modules.

  </div>

  <div lang="zh-CN">

  `lsmod` 和 `modinfo`：列出内核模块，并显示其细节

  </div>

  </div>

- <div class="bilingual-unit">

  <div lang="en">

  `fortune`, `ddate`, and `sl`: um, well, it depends on whether you consider steam locomotives and Zippy quotations "useful"

  </div>

  <div lang="zh-CN">

  `fortune`，`ddate` 和 `sl`：额，这主要取决于你是否认为蒸汽火车和莫名其妙的名人名言是否“有用”

  </div>

  </div>

<span id="仅限-os-x-系统"></span>

## macOS only｜仅限 OS X 系统

<div class="bilingual-unit">

<div lang="en">

These are items relevant *only* on macOS.

</div>

<div lang="zh-CN">

以下是**仅限于** OS X 系统的技巧。

</div>

</div>

- <div class="bilingual-unit">

  <div lang="en">

  Package management with `brew` (Homebrew) and/or `port` (MacPorts). These can be used to install on macOS many of the above commands.

  </div>

  <div lang="zh-CN">

  用 `brew` （Homebrew）或者 `port` （MacPorts）进行包管理。这些可以用来在 OS X 系统上安装以上的大多数命令。

  </div>

  </div>

- <div class="bilingual-unit">

  <div lang="en">

  Copy output of any command to a desktop app with `pbcopy` and paste input from one with `pbpaste`.

  </div>

  <div lang="zh-CN">

  用 `pbcopy` 复制任何命令的输出到桌面应用，用 `pbpaste` 粘贴输入。

  </div>

  </div>

- <div class="bilingual-unit">

  <div lang="en">

  To enable the Option key in macOS Terminal as an alt key (such as used in the commands above like **alt-b**, **alt-f**, etc.), open Preferences -> Profiles -> Keyboard and select "Use Option as Meta key".

  </div>

  <div lang="zh-CN">

  若要在 OS X 终端中将 Option 键视为 alt 键（例如在上面介绍的 **alt-b**、**alt-f** 等命令中用到），打开 偏好设置 -> 描述文件 -> 键盘 并勾选“使用 Option 键作为 Meta 键”。

  </div>

  </div>

- <div class="bilingual-unit">

  <div lang="en">

  To open a file with a desktop app, use `open` or `open -a /Applications/Whatever.app`.

  </div>

  <div lang="zh-CN">

  用 `open` 或者 `open -a /Applications/Whatever.app` 使用桌面应用打开文件。

  </div>

  </div>

- <div class="bilingual-unit">

  <div lang="en">

  Spotlight: Search files with `mdfind` and list metadata (such as photo EXIF info) with `mdls`.

  </div>

  <div lang="zh-CN">

  Spotlight：用 `mdfind` 搜索文件，用 `mdls` 列出元数据（例如照片的 EXIF 信息）。

  </div>

  </div>

- <div class="bilingual-unit">

  <div lang="en">

  Be aware macOS is based on BSD Unix, and many commands (for example `ps`, `ls`, `tail`, `awk`, `sed`) have many subtle variations from Linux, which is largely influenced by System V-style Unix and GNU tools. You can often tell the difference by noting a man page has the heading "BSD General Commands Manual." In some cases GNU versions can be installed, too (such as `gawk` and `gsed` for GNU awk and sed). If writing cross-platform Bash scripts, avoid such commands (for example, consider Python or `perl`) or test carefully.

  </div>

  <div lang="zh-CN">

  注意 OS X 系统是基于 BSD UNIX 的，许多命令（例如 `ps`，`ls`，`tail`，`awk`，`sed`）都和 Linux 中有微妙的不同（ Linux 很大程度上受到了 System V-style Unix 和 GNU 工具影响）。你可以通过标题为 "BSD General Commands Manual" 的 man 页面发现这些不同。在有些情况下 GNU 版本的命令也可能被安装（例如 `gawk` 和 `gsed` 对应 GNU 中的 awk 和 sed ）。如果要写跨平台的 Bash 脚本，避免使用这些命令（例如，考虑 Python 或者 `perl` ）或者经过仔细的测试。

  </div>

  </div>

- <div class="bilingual-unit">

  <div lang="en">

  To get macOS release information, use `sw_vers`.

  </div>

  <div lang="zh-CN">

  用 `sw_vers` 获取 OS X 的版本信息。

  </div>

  </div>

<span id="仅限-windows-系统"></span>

## Windows only｜仅限 Windows 系统

<div class="bilingual-unit">

<div lang="en">

These items are relevant *only* on Windows.

</div>

<div lang="zh-CN">

以下是**仅限于** Windows 系统的技巧。

</div>

</div>

<span id="在-windows-下获取-unix-工具"></span>

### Ways to obtain Unix tools under Windows｜在 Windows 下获取 Unix 工具

- <div class="bilingual-unit">

  <div lang="en">

  Access the power of the Unix shell under Microsoft Windows by installing [Cygwin](https://cygwin.com/). Most of the things described in this document will work out of the box.

  </div>

  <div lang="zh-CN">

  可以安装 [Cygwin](https://cygwin.com/) 允许你在 Microsoft Windows 中体验 Unix shell 的威力。这样的话，本文中介绍的大多数内容都将适用。

  </div>

  </div>

- <div class="bilingual-unit">

  <div lang="en">

  On Windows 10, you can use [Windows Subsystem for Linux (WSL)](https://msdn.microsoft.com/commandline/wsl/about), which provides a familiar Bash environment with Unix command line utilities.

  </div>

  <div lang="zh-CN">

  在 Windows 10 上，你可以使用 [Bash on Ubuntu on Windows](https://msdn.microsoft.com/commandline/wsl/about)，它提供了一个熟悉的 Bash 环境，包含了不少 Unix 命令行工具。好处是它允许 Linux 上编写的程序在 Windows 上运行，而另一方面，Windows 上编写的程序却无法在 Bash 命令行中运行。

  </div>

  </div>

- <div class="bilingual-unit">

  <div lang="en">

  If you mainly want to use GNU developer tools (such as GCC) on Windows, consider [MinGW](http://www.mingw.org/) and its [MSYS](http://www.mingw.org/wiki/msys) package, which provides utilities such as bash, gawk, make and grep. MSYS doesn't have all the features compared to Cygwin. MinGW is particularly useful for creating native Windows ports of Unix tools.

  </div>

  <div lang="zh-CN">

  如果你在 Windows 上主要想用 GNU 开发者工具（例如 GCC），可以考虑 [MinGW](http://www.mingw.org/) 以及它的 [MSYS](http://www.mingw.org/wiki/msys) 包，这个包提供了例如 bash，gawk，make 和 grep 的工具。MSYS 并不包含所有可以与 Cygwin 媲美的特性。当制作 Unix 工具的原生 Windows 端口时 MinGW 将特别地有用。

  </div>

  </div>

- <div class="bilingual-unit">

  <div lang="en">

  Another option to get Unix look and feel under Windows is [Cash](https://github.com/dthree/cash). Note that only very few Unix commands and command-line options are available in this environment.

  </div>

  <div lang="zh-CN">

  另一个在 Windows 下实现接近 Unix 环境外观效果的选项是 [Cash](https://github.com/dthree/cash)。注意在此环境下只有很少的 Unix 命令和命令行可用。

  </div>

  </div>

<span id="实用-windows-命令行工具"></span>

### Useful Windows command-line tools｜实用 Windows 命令行工具

- <div class="bilingual-unit">

  <div lang="en">

  You can perform and script most Windows system administration tasks from the command line by learning and using `wmic`.

  </div>

  <div lang="zh-CN">

  可以使用 `wmic` 在命令行环境下给大部分 Windows 系统管理任务编写脚本以及执行这些任务。

  </div>

  </div>

- <div class="bilingual-unit">

  <div lang="en">

  Native command-line Windows networking tools you may find useful include `ping`, `ipconfig`, `tracert`, and `netstat`.

  </div>

  <div lang="zh-CN">

  Windows 实用的原生命令行网络工具包括 `ping`，`ipconfig`，`tracert`，和 `netstat`。

  </div>

  </div>

- <div class="bilingual-unit">

  <div lang="en">

  You can perform [many useful Windows tasks](http://www.thewindowsclub.com/rundll32-shortcut-commands-windows) by invoking the `Rundll32` command.

  </div>

  <div lang="zh-CN">

  可以使用 `Rundll32` 命令来实现[许多有用的 Windows 任务](http://www.thewindowsclub.com/rundll32-shortcut-commands-windows) 。

  </div>

  </div>

<span id="cygwin-技巧"></span>

### Cygwin tips and tricks｜Cygwin 技巧

- <div class="bilingual-unit">

  <div lang="en">

  Install additional Unix programs with the Cygwin's package manager.

  </div>

  <div lang="zh-CN">

  通过 Cygwin 的包管理器来安装额外的 Unix 程序。

  </div>

  </div>

- <div class="bilingual-unit">

  <div lang="en">

  Use `mintty` as your command-line window.

  </div>

  <div lang="zh-CN">

  使用 `mintty` 作为你的命令行窗口。

  </div>

  </div>

- <div class="bilingual-unit">

  <div lang="en">

  Access the Windows clipboard through `/dev/clipboard`.

  </div>

  <div lang="zh-CN">

  要访问 Windows 剪贴板，可以通过 `/dev/clipboard`。

  </div>

  </div>

- <div class="bilingual-unit">

  <div lang="en">

  Run `cygstart` to open an arbitrary file through its registered application.

  </div>

  <div lang="zh-CN">

  运行 `cygstart` 以通过默认程序打开一个文件。

  </div>

  </div>

- <div class="bilingual-unit">

  <div lang="en">

  Access the Windows registry with `regtool`.

  </div>

  <div lang="zh-CN">

  要访问 Windows 注册表，可以使用 `regtool`。

  </div>

  </div>

- <div class="bilingual-unit">

  <div lang="en">

  Note that a `C:\` Windows drive path becomes `/cygdrive/c` under Cygwin, and that Cygwin's `/` appears under `C:\cygwin` on Windows. Convert between Cygwin and Windows-style file paths with `cygpath`. This is most useful in scripts that invoke Windows programs.

  </div>

  <div lang="zh-CN">

  注意 Windows 驱动器路径 `C:\` 在 Cygwin 中用 `/cygdrive/c` 代表，而 Cygwin 的 `/` 代表 Windows 中的 `C:\cygwin`。要转换 Cygwin 和 Windows 风格的路径可以用 `cygpath`。这在需要调用 Windows 程序的脚本里很有用。

  </div>

  </div>

- <div class="bilingual-unit">

  <div lang="en">

  You can perform and script most Windows system administration tasks from the command line by learning and using `wmic`.

  </div>

  <div lang="zh-CN">

  学会使用 `wmic`，你就可以从命令行执行大多数 Windows 系统管理任务，并编成脚本。

  </div>

  </div>

- <div class="bilingual-unit">

  <div lang="en">

  Another option to get Unix look and feel under Windows is [Cash](https://github.com/dthree/cash). Note that only very few Unix commands and command-line options are available in this environment.

  </div>

  <div lang="zh-CN">

  要在 Windows 下获得 Unix 的界面和体验，另一个办法是使用 [Cash](https://github.com/dthree/cash)。需要注意的是，这个环境支持的 Unix 命令和命令行参数非常少。

  </div>

  </div>

- <div class="bilingual-unit">

  <div lang="en">

  If you mainly want to use GNU developer tools (such as GCC) on Windows, consider [MinGW](http://www.mingw.org/) and its [MSYS](http://www.mingw.org/wiki/msys) package, which provides utilities such as bash, gawk, make and grep. MSYS doesn't have all the features compared to Cygwin. MinGW is particularly useful for creating native Windows ports of Unix tools.

  </div>

  <div lang="zh-CN">

  要在 Windows 上获取 GNU 开发者工具（比如 GCC）的另一个办法是使用 [MinGW](http://www.mingw.org/) 以及它的 [MSYS](http://www.mingw.org/wiki/msys) 软件包，该软件包提供了 bash、gawk、make、grep 等工具。然而 MSYS 提供的功能没有 Cygwin 完善。MinGW 在创建 Unix 工具的 Windows 原生移植方面非常有用。

  </div>

  </div>

<span id="更多资源"></span>

## More resources｜更多资源

- <div class="bilingual-unit">

  <div lang="en">

  [awesome-shell](https://github.com/alebcay/awesome-shell): A curated list of shell tools and resources.

  </div>

  <div lang="zh-CN">

  [awesome-shell](https://github.com/alebcay/awesome-shell)：一份精心组织的命令行工具及资源的列表。

  </div>

  </div>

- <div class="bilingual-unit">

  <div lang="en">

  [awesome-osx-command-line](https://github.com/herrbischoff/awesome-osx-command-line): A more in-depth guide for the macOS command line.

  </div>

  <div lang="zh-CN">

  [awesome-osx-command-line](https://github.com/herrbischoff/awesome-osx-command-line)：一份针对 OS X 命令行的更深入的指南。

  </div>

  </div>

- <div class="bilingual-unit">

  <div lang="en">

  [Strict mode](http://redsymbol.net/articles/unofficial-bash-strict-mode/) for writing better shell scripts.

  </div>

  <div lang="zh-CN">

  [Strict mode](http://redsymbol.net/articles/unofficial-bash-strict-mode/)：为了编写更好的脚本文件。

  </div>

  </div>

- <div class="bilingual-unit">

  <div lang="en">

  [shellcheck](https://github.com/koalaman/shellcheck): A shell script static analysis tool. Essentially, lint for bash/sh/zsh.

  </div>

  <div lang="zh-CN">

  [shellcheck](https://github.com/koalaman/shellcheck)：一个静态 shell 脚本分析工具，本质上是 bash／sh／zsh 的 lint。

  </div>

  </div>

- <div class="bilingual-unit">

  <div lang="en">

  [Filenames and Pathnames in Shell](http://www.dwheeler.com/essays/filenames-in-shell.html): The sadly complex minutiae on how to handle filenames correctly in shell scripts.

  </div>

  <div lang="zh-CN">

  [Filenames and Pathnames in Shell](http://www.dwheeler.com/essays/filenames-in-shell.html)：有关如何在 shell 脚本里正确处理文件名的细枝末节。

  </div>

  </div>

- <div class="bilingual-unit">

  <div lang="en">

  [Data Science at the Command Line](http://datascienceatthecommandline.com/#tools): More commands and tools helpful for doing data science, from the book of the same name

  </div>

  <div lang="zh-CN">

  [Data Science at the Command Line](http://datascienceatthecommandline.com/#tools)：用于数据科学的一些命令和工具，摘自同名书籍。

  </div>

  </div>

<span id="免责声明"></span>

## Disclaimer｜免责声明

<div class="bilingual-unit">

<div lang="en">

With the exception of very small tasks, code is written so others can read it. With power comes responsibility. The fact you *can* do something in Bash doesn't necessarily mean you should! ;)

</div>

<div lang="zh-CN">

除去特别小的工作，你编写的代码应当方便他人阅读。能力往往伴随着责任，你 **有能力** 在 Bash 中玩一些奇技淫巧并不意味着你应该去做！;)

</div>

</div>

<span id="授权条款"></span>

## License｜授权条款

[![Creative Commons License](./cc-by-sa.png)](https://creativecommons.org/licenses/by-sa/4.0/)

<div class="bilingual-unit">

<div lang="en">

This work is licensed under a [Creative Commons Attribution-ShareAlike 4.0 International License](https://creativecommons.org/licenses/by-sa/4.0/).

</div>

<div lang="zh-CN">

本文使用授权协议 [Creative Commons Attribution-ShareAlike 4.0 International License](https://creativecommons.org/licenses/by-sa/4.0/)。

</div>

</div>
