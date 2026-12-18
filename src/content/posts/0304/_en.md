---
author: "Jaana Dogan"
pubDatetime: 2026-12-18T12:45:49+00:00
timezone: "UTC"
title: "Limits of code generation"
contentType: "repost"
area: "ai-and-agents"
lang: "en"
draft: false
featured: false
tags: ["Repost", "AI Agents", "Code Generation", "Software Engineering"]
description: "Jaana Dogan reflects on the parts of building software that remain difficult as coding agents take on more of the work."
sourceDigest: "e68f0a1cd8adc147c02faccc3ef19685a905e9b000b354874132cbb18bfc8538"
---

<aside class="source-note">

- [Jaana Dogan](https://rakyll.org/) · [Limits of code generation](https://rakyll.org/limits/) · 2026-12-17

</aside>

<figure><img src="/reposts/0304/limits.svg" width="1356" height="438" alt="Three engineers testing interconnected machines beneath a whiteboard of system diagrams." style="width:100%;height:auto"></figure>

<p>Last year around this time, coding agents started handling complex problems with less guidance, and the progression was shocking to many people including me. I decided to keep quiet after the hate I got last year, but so many young people have reached out and asked how our work has changed and what we learned. To answer that, I want to talk about the parts of my job that are still hard.</p>

<p>First, the big picture. There have only been two times in my life when I felt this disoriented. The first was when I dialed into the Internet in the mid 90s. The second was over last year’s holidays. Unlike the first time, which happened when I was a kid, this time I felt irrelevant and too small to do anything about it. I worried that everything I loved about programming is about to change. Surprisingly, I became a full time builder again this year, and quickly realized it is not the end of programming.</p>

<p>Over the last twelve months, most people reached the same conclusion I did. Coding agents now generate decent enough complex code (especially when steered correctly) and they are far more useful than we imagined them to be. So, the work itself looks different. Many of us are asking what is left. Should we build and move on, or stop building altogether? Should we look for layers that are hard to build, stick to where scarcity lives, or protect IP? Everyone has a different answer. I found mine.</p>

<p>My perspective is a little skewed. Some of the teams I’ve worked on over the last few years helped start this wave of generative coding. That makes it easy for me to overestimate how much of what I see is already common practice.</p>

<p>Even among the teams I’ve worked on, there’s a wide range. Some use agents to build software for other agents and want the whole process to run on its own. Others expect a lot of human input and review throughout the process. But even on the most conservative teams, I’ve seen people spend less time typing and more time thinking about what they’re building and why.</p>

<p>It’s easy to forget that coding is only part of the job. We spend most of our time exploring ideas, working with other people, keeping systems running, and figuring out what to build in the first place.</p>

<p>I spend more time on the following topics these days.</p>

<p><strong>Coding</strong>. I am a full time builder again because the tooling allows me to actively work on code even if 4-8 hours of my day is spent in meetings across different things. This changed my life and made me enjoy the work again. Most of my time is spent on the most ambiguous problems, but I also spend a lot of time on interface and component design. This part of the work still requires experience and a sense of how things will connect over time.</p>

<p><strong>Connecting dots</strong>. Everything is changing at a high pace, layering across large systems is so much harder to drive, and things are built more organically now. Coding agents can’t see the future, don’t have the personal relationships or insights we have. What we’re planning to build and where we should collobrate is a much bigger part of everyone’s lives now.</p>

<p><strong>What is worth building</strong>. A coding agent can’t tell from the code alone which problems our users keep running into or where the next O(billion) dollar oppurtunities are. So I start with problems in my own domain with the customers we have, and work from there.</p>

<p><strong>Constraints and where things will break</strong>. This has always been one of the hardest parts of the job for me. It matters even more now. A coding agent can change how a system behaves faster than we can figure out how things are likely to break and what patterns will emerge directly from the usage.</p>

<p><strong>Deleting things</strong>. We have so many layers that do the same thing now. Sometimes we can remove a layer and simplify the whole thing. Other times we extract things out and delete a bunch of stuff from higher order systems to lower. Deleting is a big part of the job, even if we don’t talk much about it.</p>

<p><strong>Saying no</strong>. This is the hardest part of the job for me, and it’s harder than ever. I spend more time trying to figure out whether we should just say no because it’s sometimes not the correct timing or the correct thing to focus on. We have 10s of ideas at any time.</p>

## Recap

<p>I think the job is different but not entirely different to me. The pace is different and tactical parts are easier to build. Most of us are a bit tired of only working on the hard parts as the trivial parts are being auto generated.</p>

<p>I am not pessimistic about this new era, but the rapid shift is burning everyone out. It’s not balanced because some people have unlimited tokens or better models. People early in their careers are doing a lot of questioning right now. I do not have answers for everyone, but my usual advice is to build intuition for finding areas with lasting value. What matters most is the experience you build, not always what you ship today. Teams rewrite projects every quarter, but your experience stays with you. You have many years ahead of you, and that is your strength. You will define this chapter.</p>

<p>The other thing worth focusing on is being a good human. Even under heavy pressure, people remember the teams they enjoyed building with. Projects evolve and move on, but people stay.</p>

<p>I expect things to keep advancing at a rapid pace in 2027 too. I still have plenty of questions about what my own job will look like a year from now. The more we share about what’s working for us and where we’re struggling, the less each of us has to figure out on our own.</p>
