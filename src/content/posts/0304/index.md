---
author: "Jaana Dogan"
pubDatetime: 2026-12-18T12:45:49+00:00
timezone: "UTC"
title: "Limits of code generation｜代码生成的局限"
contentType: "repost"
area: "ai-and-agents"
lang: "zh-CN"
draft: false
featured: false
tags: ["转载", "智能体", "代码生成", "软件工程"]
description: "当编程智能体能写出复杂代码，软件开发中还有哪些事难做？Jaana Dogan 回顾这一年，从设计接口、判断什么值得做，谈到删减系统层次和学会说不。"
bilingual: true
---

<aside class="source-note">

- [Jaana Dogan](https://rakyll.org/) · [Limits of code generation](https://rakyll.org/limits/) · 2026-12-17

</aside>

<figure><img src="/reposts/0304/limits.svg" width="1356" height="438" alt="三位工程师在画有系统图的白板下测试相互连接的机器。" style="width:100%;height:auto"></figure>

<div class="bilingual-unit">
  <div lang="en"><p>Last year around this time, coding agents started handling complex problems with less guidance, and the progression was shocking to many people including me. I decided to keep quiet after the hate I got last year, but so many young people have reached out and asked how our work has changed and what we learned. To answer that, I want to talk about the parts of my job that are still hard.</p></div>
  <div lang="zh-CN"><p>去年这个时候，编程智能体开始能在更少的指导下处理复杂问题。进步之快，震惊了包括我在内的许多人。去年挨了那么多骂之后，我本打算不再作声。可有这么多年轻人来问我，我们的工作发生了哪些变化，又从中学到了什么。要回答这些问题，我想谈谈工作中那些至今仍让我觉得难的部分。</p></div>
</div>

<div class="bilingual-unit">
  <div lang="en"><p>First, the big picture. There have only been two times in my life when I felt this disoriented. The first was when I dialed into the Internet in the mid 90s. The second was over last year’s holidays. Unlike the first time, which happened when I was a kid, this time I felt irrelevant and too small to do anything about it. I worried that everything I loved about programming is about to change. Surprisingly, I became a full time builder again this year, and quickly realized it is not the end of programming.</p></div>
  <div lang="zh-CN"><p>先说说大局。我这辈子只有两次感到如此茫然。第一次是上世纪 90 年代中期，我拨号连上互联网的时候。第二次是去年年底放假那阵子。头一回我还是个孩子。这一次，我觉得自己已经无足轻重，渺小到什么也改变不了。我担心，编程中我所热爱的一切都将改变。出乎意料的是，今年我又能全职做开发了，而且很快就意识到，编程并没有走到尽头。</p></div>
</div>

<div class="bilingual-unit">
  <div lang="en"><p>Over the last twelve months, most people reached the same conclusion I did. Coding agents now generate decent enough complex code (especially when steered correctly) and they are far more useful than we imagined them to be. So, the work itself looks different. Many of us are asking what is left. Should we build and move on, or stop building altogether? Should we look for layers that are hard to build, stick to where scarcity lives, or protect IP? Everyone has a different answer. I found mine.</p></div>
  <div lang="zh-CN"><p>过去十二个月里，大多数人都得出了和我一样的结论。现在，编程智能体已经能生成相当不错的复杂代码，尤其是在引导得当的情况下。它们比我们当初想象的有用得多。于是，工作本身也变了样。我们当中许多人都在问，还有什么留给我们做？是做完一个就接着做下一个，还是索性不做了？我们该去找那些难以实现的系统层，守住那些依然稀缺的东西，还是保护好自己的知识产权？每个人都有不同的答案。我找到了自己的答案。</p></div>
</div>

<div class="bilingual-unit">
  <div lang="en"><p>My perspective is a little skewed. Some of the teams I’ve worked on over the last few years helped start this wave of generative coding. That makes it easy for me to overestimate how much of what I see is already common practice.</p></div>
  <div lang="zh-CN"><p>我的视角多少有些偏。过去几年，我所在的一些团队曾推动这波生成式编程浪潮的兴起。所以，我很容易高估这些做法的普及程度。</p></div>
</div>

<div class="bilingual-unit">
  <div lang="en"><p>Even among the teams I’ve worked on, there’s a wide range. Some use agents to build software for other agents and want the whole process to run on its own. Others expect a lot of human input and review throughout the process. But even on the most conservative teams, I’ve seen people spend less time typing and more time thinking about what they’re building and why.</p></div>
  <div lang="zh-CN"><p>即使只看我待过的团队，彼此的差异也很大。有些团队用智能体为其他智能体开发软件，希望整个过程都能自行运转。另一些团队则希望在整个过程中都有人深度参与，给出意见、把关审查。但即使在最保守的团队里，我也看到大家用来敲键盘的时间少了，有了更多时间思考自己在做什么、为什么要做。</p></div>
</div>

<div class="bilingual-unit">
  <div lang="en"><p>It’s easy to forget that coding is only part of the job. We spend most of our time exploring ideas, working with other people, keeping systems running, and figuring out what to build in the first place.</p></div>
  <div lang="zh-CN"><p>人们很容易忘记，写代码只是工作的一部分。我们把大部分时间花在了探索想法、与人协作、维持系统运转，以及弄清楚究竟该做什么上。</p></div>
</div>

<div class="bilingual-unit">
  <div lang="en"><p>I spend more time on the following topics these days.</p></div>
  <div lang="zh-CN"><p>近来，我在下面这些事情上花的时间更多了。</p></div>
</div>

<div class="bilingual-unit">
  <div lang="en"><p><strong>Coding</strong>. I am a full time builder again because the tooling allows me to actively work on code even if 4-8 hours of my day is spent in meetings across different things. This changed my life and made me enjoy the work again. Most of my time is spent on the most ambiguous problems, but I also spend a lot of time on interface and component design. This part of the work still requires experience and a sense of how things will connect over time.</p></div>
  <div lang="zh-CN"><p><strong>写代码</strong>。我之所以又能全职做开发，是因为有了现在这些工具，哪怕每天要花 4 到 8 个小时开会讨论各种事情，我依然能亲手写代码。这改变了我的生活，也让我重新享受起工作来。我把大部分时间花在了那些最难界定的问题上，也花了很多时间设计接口和组件。这部分工作依然需要经验，还得有一种直觉，能预见各个部分日后会怎样衔接起来。</p></div>
</div>

<div class="bilingual-unit">
  <div lang="en"><p><strong>Connecting dots</strong>. Everything is changing at a high pace, layering across large systems is so much harder to drive, and things are built more organically now. Coding agents can’t see the future, don’t have the personal relationships or insights we have. What we’re planning to build and where we should collobrate is a much bigger part of everyone’s lives now.</p></div>
  <div lang="zh-CN"><p><strong>把各处的工作串起来</strong>。一切都在飞速变化，要推动大型系统之间的分层设计比以前难得多。如今，很多东西都是在开发过程中自然生长出来的。编程智能体无法预见未来，也没有我们积累的人际关系和洞见。现在，大家要花多得多的时间去想，我们打算做什么，哪些地方需要彼此协作。</p></div>
</div>

<div class="bilingual-unit">
  <div lang="en"><p><strong>What is worth building</strong>. A coding agent can’t tell from the code alone which problems our users keep running into or where the next O(billion) dollar oppurtunities are. So I start with problems in my own domain with the customers we have, and work from there.</p></div>
  <div lang="zh-CN"><p><strong>什么值得做</strong>。单凭代码，编程智能体看不出用户反复遇到哪些问题，也看不出下一个十亿美元量级的机会在哪里。所以，我从自己所在的领域入手，先看现有客户遇到了哪些问题，再从那里往下走。</p></div>
</div>

<div class="bilingual-unit">
  <div lang="en"><p><strong>Constraints and where things will break</strong>. This has always been one of the hardest parts of the job for me. It matters even more now. A coding agent can change how a system behaves faster than we can figure out how things are likely to break and what patterns will emerge directly from the usage.</p></div>
  <div lang="zh-CN"><p><strong>有哪些约束，哪里会出问题</strong>。对我来说，这一直是工作中最难的部分之一。现在，它更重要了。我们要弄清系统可能在哪些地方出问题、用户在实际使用中会形成哪些模式，需要花些时间。编程智能体改变系统行为的速度，已经超过了我们弄清这些问题的速度。</p></div>
</div>

<div class="bilingual-unit">
  <div lang="en"><p><strong>Deleting things</strong>. We have so many layers that do the same thing now. Sometimes we can remove a layer and simplify the whole thing. Other times we extract things out and delete a bunch of stuff from higher order systems to lower. Deleting is a big part of the job, even if we don’t talk much about it.</p></div>
  <div lang="zh-CN"><p><strong>做删减</strong>。我们现在有太多层在做同一件事。有时，去掉其中一层就能让整个系统简单起来。有时，我们会把一些功能抽离出来，从上层系统一直到下层系统，都能删掉一大堆东西。尽管我们很少谈起，删东西却占了工作中很大一部分。</p></div>
</div>

<div class="bilingual-unit">
  <div lang="en"><p><strong>Saying no</strong>. This is the hardest part of the job for me, and it’s harder than ever. I spend more time trying to figure out whether we should just say no because it’s sometimes not the correct timing or the correct thing to focus on. We have 10s of ideas at any time.</p></div>
  <div lang="zh-CN"><p><strong>说不</strong>。这是工作中最让我犯难的事，如今比以往任何时候都难。有时是时机不对，有时是精力不该放在这件事上，所以我花了更多时间琢磨，我们是不是干脆就该说不。无论什么时候，我们手头都有几十个想法。</p></div>
</div>

## Recap｜回顾

<div class="bilingual-unit">
  <div lang="en"><p>I think the job is different but not entirely different to me. The pace is different and tactical parts are easier to build. Most of us are a bit tired of only working on the hard parts as the trivial parts are being auto generated.</p></div>
  <div lang="zh-CN"><p>我觉得自己的工作变了，但也没有完全变样。工作节奏变了，具体的实现工作也变得容易了。琐碎的部分都能自动生成，留给我们的全是难题。我们大多数人都有点儿累了。</p></div>
</div>

<div class="bilingual-unit">
  <div lang="en"><p>I am not pessimistic about this new era, but the rapid shift is burning everyone out. It’s not balanced because some people have unlimited tokens or better models. People early in their careers are doing a lot of questioning right now. I do not have answers for everyone, but my usual advice is to build intuition for finding areas with lasting value. What matters most is the experience you build, not always what you ship today. Teams rewrite projects every quarter, but your experience stays with you. You have many years ahead of you, and that is your strength. You will define this chapter.</p></div>
  <div lang="zh-CN"><p>我对这个新时代并不悲观，但如此迅速的转变正在让每个人都感到精疲力竭。大家的条件也不均等，有些人有用不完的 token，或者能用上更好的模型。刚入行的人眼下有很多疑问。我没法给每个人一个答案，但我通常会建议大家培养一种直觉，学会辨认哪些领域有长久的价值。最重要的是你积累起来的经验，今天交付了什么未必总有那么重要。团队每个季度都在重写项目，经验却会一直跟着你。你们未来的路还很长，这正是你们的优势。这一章将由你们来书写。</p></div>
</div>

<div class="bilingual-unit">
  <div lang="en"><p>The other thing worth focusing on is being a good human. Even under heavy pressure, people remember the teams they enjoyed building with. Projects evolve and move on, but people stay.</p></div>
  <div lang="zh-CN"><p>另一件值得用心的事，是做个好人。哪怕压力再大，人们也会记得，自己曾和哪些团队一起愉快地做过事。项目会演变，会翻篇，人却会留下来。</p></div>
</div>

<div class="bilingual-unit">
  <div lang="en"><p>I expect things to keep advancing at a rapid pace in 2027 too. I still have plenty of questions about what my own job will look like a year from now. The more we share about what’s working for us and where we’re struggling, the less each of us has to figure out on our own.</p></div>
  <div lang="zh-CN"><p>我预计，到了 2027 年，进展依然会很快。一年后我自己的工作会是什么样子，我也还有很多疑问。我们越愿意彼此分享哪些做法管用、哪些地方让自己犯难，每个人需要独自摸索的事情就越少。</p></div>
</div>
