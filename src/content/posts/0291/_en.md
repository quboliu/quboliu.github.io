---
author: "bootjp（上田義明）"
pubDatetime: 2026-12-10T06:13:37+00:00
timezone: "UTC"
title: "Designing an Event Bus for Loosely Coupled, Schema-Driven Development"
contentType: "repost"
area: "distributed-systems"
lang: "en"
draft: false
featured: false
tags: ["repost", "bootjp", "distributed systems", "Speaker Deck"]
description: "The hacomono event bus, from schema compatibility and signatures to phased adoption."
sourceDigest: "4b3f9887b480bbc48c28b0770da0992d4249e0cd89510f104c20fdecaac3b939"
---

<aside class="source-note">

- bootjp（上田義明） · [疎結合でスキーマ駆動開発を実現するイベントバスの設計](https://speakerdeck.com/hacomono/building-an-event-bus-for-schema-driven-development-in-a-loosely-coupled-architecture) · 2025-09-18 · [PDF](/reposts/0291/original.pdf)

</aside>

## Slide 1

<figure><a href="/reposts/0291/original.pdf#page=1"><img src="/reposts/0291/slide-01.webp" alt="Slide 1" width="1440" height="810" loading="lazy" /></a></figure>

<p>Event bus design that realizes schema-driven development with loose coupling</p><p>Platform Engineering Kaigi 2025</p><p>Track A 15:15~15:45</p><p>Last Update 2022.03.16</p>

## Slide 2

<figure><a href="/reposts/0291/original.pdf#page=2"><img src="/reposts/0291/slide-02.webp" alt="Slide 2" width="1440" height="810" loading="lazy" /></a></figure>

<p>Talk outline</p><p>● About this announcement</p><p>● Self-introduction</p><p>● About hacomono Co., Ltd.</p><p>● Why do we need an event bus?</p><p>● What is the event bus that developers can use with confidence?</p><p>● “Schema-driven event bus”</p><p>● About the event bus phase-in process</p><p>● Summary</p>

## Slide 3

<figure><a href="/reposts/0291/original.pdf#page=3"><img src="/reposts/0291/slide-03.webp" alt="Slide 3" width="1440" height="810" loading="lazy" /></a></figure>

<p>Talk outline</p><p>● About this announcement</p><p>● Self-introduction</p><p>● About hacomono Co., Ltd.</p><p>● Why do we need an event bus?</p><p>● What is the event bus that developers can use with confidence?</p><p>● “Schema-driven event bus”</p><p>● About the event bus phase-in process</p><p>● Summary</p>

## Slide 4

<figure><a href="/reposts/0291/original.pdf#page=4"><img src="/reposts/0291/slide-04.webp" alt="Slide 4" width="1440" height="810" loading="lazy" /></a></figure>

<p>About this talk</p>

<p>The session abstract describes separating services with different availability needs. The bus accepts registered schemas, uses Protocol Buffers and fire-and-forget delivery, checks compatibility in CI, and uses signing and validation to stop invalid or looping events.</p>

## Slide 5

<figure><a href="/reposts/0291/original.pdf#page=5"><img src="/reposts/0291/slide-05.webp" alt="Slide 5" width="1440" height="810" loading="lazy" /></a></figure>

<p>About this talk</p>

<p>The highlighted requirements are loose coupling, registered event schemas, Protocol Buffers as the schema authority, compatibility checks in CI, and rejection of invalid events through signing and validation.</p>

## Slide 6

<figure><a href="/reposts/0291/original.pdf#page=6"><img src="/reposts/0291/slide-06.webp" alt="Slide 6" width="1440" height="810" loading="lazy" /></a></figure>

<p>About this talk</p><p>About what we will be announcing today</p><p>● Why is an event bus necessary?</p><p>○ Problems with tight coupling of APIs</p><p>● What is an event bus that developers can use with confidence?</p><p>○ Schema-driven and schema-reliable development flow</p><p>■ Detection of destructive schema changes</p><p>■ Standardization of validation logic</p><p>○ Mechanism to prevent unauthorized events and implementation errors</p><p>○ Suppression of cascading failures</p><p>● About the phased implementation process of “schema-driven event bus”</p>

## Slide 7

<figure><a href="/reposts/0291/original.pdf#page=7"><img src="/reposts/0291/slide-07.webp" alt="Slide 7" width="1440" height="810" loading="lazy" /></a></figure>

<p>Talk outline</p><p>● About this announcement</p><p>● Self-introduction</p><p>● About hacomono Co., Ltd.</p><p>● Why do we need an event bus?</p><p>● What is the event bus that developers can use with confidence?</p><p>● “Schema-driven event bus”</p><p>● About the event bus phase-in process</p><p>● Summary</p>

## Slide 8

<figure><a href="/reposts/0291/original.pdf#page=8"><img src="/reposts/0291/slide-08.webp" alt="Slide 8" width="1440" height="810" loading="lazy" /></a></figure>

<p>Self-introduction</p><p>Career (abbreviated)</p><p>○ 2018-2021: Supership Co., Ltd. Development/operation of mass distribution system for smartphones Search/search-linked advertising development/operation</p><p>○ 2021-2023: Consultation desk for replacement distributed systems of Plaid Mass Distribution System Co., Ltd.</p><p>@bootjp Yoshiaki UEDA</p><p>○ 2023-2024: Research/development of distributed storage using btj.systems LLC Raft</p><p>Hacomno Co., Ltd. Principal Distributed System Engineer</p><p>○ 2024~Present: Design/development of common platform at Hacomono Principal Distributed System Engineer Platform Headquarters</p>

## Slide 9

<figure><a href="/reposts/0291/original.pdf#page=9"><img src="/reposts/0291/slide-09.webp" alt="Slide 9" width="1440" height="810" loading="lazy" /></a></figure>

<p>Talk outline</p><p>● About this announcement</p><p>● Self-introduction</p><p>● About hacomono Co., Ltd.</p><p>● Why do we need an event bus?</p><p>● What is the event bus that developers can use with confidence?</p><p>● “Schema-driven event bus”</p><p>● About the event bus phase-in process</p><p>● Summary</p>

## Slide 10

<figure><a href="/reposts/0291/original.pdf#page=10"><img src="/reposts/0291/slide-10.webp" alt="Slide 10" width="1440" height="810" loading="lazy" /></a></figure>

<p>Taking the wellness industry to a new dimension.</p><p>Digitize all procedures at wellness facilities</p><p>Membership management, reservations, transfers, cancellations, payments, billing management, sales management, credit management, entry/exit, EC, POS, personal authentication camera, QR leader,</p><p>public exercise facilities</p><p>sports team</p><p>exercise school</p><p>fitness club</p><p>・Comprehensive fitness club</p><p>・Outdoor playground</p><p>・Swimming school</p><p>・J League (soccer)</p><p>・Yoga/Pilates</p><p>・Indoor playground</p><p>・Dance/ballet school</p><p>・B League (Basketball)</p><p>・Personal gym</p><p>・Gymnasium</p><p>・Baseball team ・Soccer team</p><p>・Golf school</p><p>・Swimming pool</p><p>・Tennis school</p><p>・24 hour gym</p><p>etc</p><p>・School</p><p>・Culture school</p><p>・Leisure facilities</p><p>・Karate/gymnastics school</p><p>・Soccer school</p>

## Slide 11

<figure><a href="/reposts/0291/original.pdf#page=11"><img src="/reposts/0291/slide-11.webp" alt="Slide 11" width="1440" height="810" loading="lazy" /></a></figure>

<p>Implemented in 10,000 stores and facilities</p><p>Yoga/Pilates Personal Gym 24 Hour Gym Comprehensive Sports Club</p><p>sauna/esthetics</p><p>Athletic school professional sports (soccer/basketball) Public sports/school facility golf</p><p>coworking</p>

## Slide 12

<figure><a href="/reposts/0291/original.pdf#page=12"><img src="/reposts/0291/slide-12.webp" alt="Slide 12" width="1440" height="810" loading="lazy" /></a></figure>

<p>About hacomono Co., Ltd.</p><p>● hacomono has multiple components with different availability.</p><p>○ Components with special high availability requirements</p><p>■ Entrance/exit system that communicates with IoT devices</p><p>■ Reservation system</p><p>■ Payment</p><p>○ Promote division of services to achieve both development speed and availability</p><p>■ Data linkage between each service</p><p>● Multi-product development</p><p>○ Deploy multiple products and link data with each other</p>

## Slide 13

<figure><a href="/reposts/0291/original.pdf#page=13"><img src="/reposts/0291/slide-13.webp" alt="Slide 13" width="1440" height="810" loading="lazy" /></a></figure>

<p>About hacomono Co., Ltd.</p><p>● hacomono has multiple components with different availability.</p><p>○ Components with special high availability requirements</p><p>■ Entrance/exit system that communicates with IoT devices</p><p>■ Reservation system</p><p>■ Payment</p><p>○ Promote division of services to achieve both development speed and availability</p><p>■ Data linkage between each service</p><p>● Multi-product development</p><p>○ Deploy multiple products and link data with each other</p>

## Slide 14

<figure><a href="/reposts/0291/original.pdf#page=14"><img src="/reposts/0291/slide-14.webp" alt="Slide 14" width="1440" height="810" loading="lazy" /></a></figure>

<p>Talk outline</p><p>● About this announcement</p><p>● Self-introduction</p><p>● About hacomono Co., Ltd.</p><p>● Why do we need an event bus?</p><p>● What is the event bus that developers can use with confidence?</p><p>● “Schema-driven event bus”</p><p>● About the event bus phase-in process</p><p>● Summary</p>

## Slide 15

<figure><a href="/reposts/0291/original.pdf#page=15"><img src="/reposts/0291/slide-15.webp" alt="Slide 15" width="1440" height="810" loading="lazy" /></a></figure>

<p>Why do we need an event bus?</p><p>Tightly coupled architecture and its problems</p><p>● Limits of the world where services directly call each other&#x27;s APIs</p><p>○ As the number of services increases, the number of routes increases explosively.</p><p>○ Increased cost for developers to understand other service specifications</p><p>■ → Decrease in development speed</p><p>● The scope of impact when API is modified is unclear.</p><p>○ It is not clear which services are using this API</p><p>○ “How much will this change affect me?”</p><p>■ → Fear of modification/deployment</p><p>● Planned downtime for maintenance is no longer possible...</p>

## Slide 16

<figure><a href="/reposts/0291/original.pdf#page=16"><img src="/reposts/0291/slide-16.webp" alt="Slide 16" width="1440" height="810" loading="lazy" /></a></figure>

<p>Why do we need an event bus?</p><p>● hacomono has multiple components with different availability.</p><p>○ Components with special high availability requirements</p><p>■ Entrance/exit system that communicates with IoT devices</p><p>■ Reservation system</p><p>■ Payment</p><p>○ Promote microservices to achieve both development speed and availability</p><p>● Multi-product development</p><p>○ Develop multiple product lines and link information for each product</p><p>*The endpoint is an example and may differ from the actual configuration.</p>

<p>Arrows show direct API dependencies and the endpoints they connect. The diagram is simplified from the actual architecture.</p>

## Slide 17

<figure><a href="/reposts/0291/original.pdf#page=17"><img src="/reposts/0291/slide-17.webp" alt="Slide 17" width="1440" height="810" loading="lazy" /></a></figure>

<p>Why do we need an event bus?</p><p>● hacomono has multiple components with different availability.</p><p>○ Components with special high availability requirements</p><p>■ Entrance/exit system that communicates with IoT devices</p><p>■ Reservation system</p><p>■ Payment</p><p>○ Promote microservices to achieve both development speed and availability</p><p>● Multi-product development</p><p>○ Develop multiple product lines and link information for each product</p><p>*The endpoint is an example and may differ from the actual configuration.</p>

<p>Three services can form 3 × 2 = 6 directed connections. For N services, the connection count grows as O(N²), making change impact and maintenance harder to predict.</p>

## Slide 18

<figure><a href="/reposts/0291/original.pdf#page=18"><img src="/reposts/0291/slide-18.webp" alt="Slide 18" width="1440" height="810" loading="lazy" /></a></figure>

<p>Why do we need an event bus?</p><p>● hacomono has multiple components with different availability.</p><p>○ Components with special high availability requirements</p><p>■ Entrance/exit system that communicates with IoT devices</p><p>■ Reservation system</p><p>■ Payment</p><p>○ Promote microservices to achieve both development speed and availability</p><p>● Multi-product development</p><p>○ Develop multiple product lines and link information for each product</p><p>very strict</p>

<p>The caption reads, “This is really tough.”</p>

## Slide 19

<figure><a href="/reposts/0291/original.pdf#page=19"><img src="/reposts/0291/slide-19.webp" alt="Slide 19" width="1440" height="810" loading="lazy" /></a></figure>

<p>Why do we need an event bus?</p><p>What we should aim for is a loosely coupled world</p><p>● ❌ NG</p><p>○ Understand which API to call when a “certain event” occurs</p><p>○ Check to see if there is any impact on the API caller every time the specifications change</p><p>○ Understand the source of the API call</p><p>● ✅ OK</p><p>○ For services, you only need to know “certain events” that are relevant to you.</p><p>■ Publish/Subscribe pattern</p><p>○ If you send an “event of a certain event”, do not get involved in what happens afterwards.</p><p>■ fire-and-forget pattern</p>

## Slide 20

<figure><a href="/reposts/0291/original.pdf#page=20"><img src="/reposts/0291/slide-20.webp" alt="Slide 20" width="1440" height="810" loading="lazy" /></a></figure>

<p>Why do we need an event bus?</p><p>What we should aim for is a loosely coupled world</p>

<p>Publishers send UserCreated, OrderPlaced and PaymentProcessed events to the bus. Notification, shipping and analytics services subscribe to relevant events.</p>

## Slide 21

<figure><a href="/reposts/0291/original.pdf#page=21"><img src="/reposts/0291/slide-21.webp" alt="Slide 21" width="1440" height="810" loading="lazy" /></a></figure>

<p>Why do we need an event bus?</p><p>Introduction of event bus</p><p>● The service sends events to the event bus endpoints.</p><p>● A service that wants to receive a certain event should subscribe to the event.</p>

## Slide 22

<figure><a href="/reposts/0291/original.pdf#page=22"><img src="/reposts/0291/slide-22.webp" alt="Slide 22" width="1440" height="810" loading="lazy" /></a></figure>

<p>Talk outline</p><p>● About this announcement</p><p>● Self-introduction</p><p>● About hacomono Co., Ltd.</p><p>● Why do we need an event bus?</p><p>● What is the event bus that developers can use with confidence?</p><p>● “Schema-driven event bus”</p><p>● About the event bus phase-in process</p><p>● Summary</p>

## Slide 23

<figure><a href="/reposts/0291/original.pdf#page=23"><img src="/reposts/0291/slide-23.webp" alt="Slide 23" width="1440" height="810" loading="lazy" /></a></figure>

<p>What is an event bus that developers can use with confidence?</p><p>The story so far</p><p>● ✅ Solved</p><p>○ Service manages API dependencies</p><p>■ Record &quot;occurrences&quot; as events</p><p>■ Services interested in “events that occurred” subscribe</p><p>○ Service manages API endpoints</p><p>■ All you need to know is the endpoint of the event bus</p><p>○ Planned maintenance is possible</p><p>■ Even if the called destination is under maintenance, it will be resent sequentially.</p>

## Slide 24

<figure><a href="/reposts/0291/original.pdf#page=24"><img src="/reposts/0291/slide-24.webp" alt="Slide 24" width="1440" height="810" loading="lazy" /></a></figure>

<p>What is an event bus that developers can use with confidence?</p><p>▶ There is still work to be done</p><p>● Mechanism that prevents incompatible schema changes from occurring</p><p>● Reduce validation logic that is different for each application</p><p>● Limit the events sent from the event bus to legitimate events.</p><p>● Even if the developer mistakes the development environment and the production environment, the event will be triggered.</p><p>● Prevent failures caused by event loops and retransmissions caused by developer mistakes.</p>

## Slide 25

<figure><a href="/reposts/0291/original.pdf#page=25"><img src="/reposts/0291/slide-25.webp" alt="Slide 25" width="1440" height="810" loading="lazy" /></a></figure>

<p>What is an event bus that developers can use with confidence?</p><p>Mechanism to avoid incompatible schema changes</p><p>● ❌ NG</p><p>○ Delete field</p><p>○ Change field type</p><p>○ Delete event</p><p>○ 🤔 “Is this change safe?”</p><p>● ✅ OK</p><p>○ CI makes breaking changes impossible</p><p>○ 😁 &quot;It&#x27;s safe because it passes CI&quot;</p>

## Slide 26

<figure><a href="/reposts/0291/original.pdf#page=26"><img src="/reposts/0291/slide-26.webp" alt="Slide 26" width="1440" height="810" loading="lazy" /></a></figure>

<p>What is an event bus that developers can use with confidence?</p><p>Reduce validation logic that is different for each application</p><p>● Control events more flexibly and in detail</p><p>● ❌ NG</p><p>○ For some services, UserID is UUID</p><p>○ In some services, UserID is a hash value</p><p>● ✅ OK</p><p>○ UserID is in UUID format</p><p>○ Maximum of 256 characters for facility description</p><p>○ Phone number is in international phone number format (+81)</p><p>○ URL is in RFC 3986 format</p>

## Slide 27

<figure><a href="/reposts/0291/original.pdf#page=27"><img src="/reposts/0291/slide-27.webp" alt="Slide 27" width="1440" height="810" loading="lazy" /></a></figure>

<p>What is an event bus that developers can use with confidence?</p><p>Limiting events sent from the event bus to legitimate events</p><p>● ❌ NG</p><p>○ Accept events by attackers</p><p>○ Can be sent from development environment to production environment</p><p>○ Can be sent from production environment to development environment</p><p>● ✅ OK</p><p>○ Deliver only events with successful signature verification</p><p>○ Block events from different environments</p><p>○ 😃 “Events from the event bus are reliable”</p>

## Slide 28

<figure><a href="/reposts/0291/original.pdf#page=28"><img src="/reposts/0291/slide-28.webp" alt="Slide 28" width="1440" height="810" loading="lazy" /></a></figure>

<p>What is an event bus that developers can use with confidence?</p><p>Prevent failures caused by event loops and retransmissions caused by developer mistakes</p><p>● ❌ NG</p><p>○ Service down due to looped events</p><p>○ Service down due to mass issuance of the same event</p><p>○ Cascading failure due to mass event occurrence</p><p>● ✅ OK</p><p>○ Reject identical events from the same source</p><p>○ Transmission interval control using RateLimit (planned)</p><p>○ A mechanism to suppress failures even if there is an implementation error</p>

## Slide 29

<figure><a href="/reposts/0291/original.pdf#page=29"><img src="/reposts/0291/slide-29.webp" alt="Slide 29" width="1440" height="810" loading="lazy" /></a></figure>

<p>Talk outline</p><p>● About this announcement</p><p>● Self-introduction</p><p>● About hacomono Co., Ltd.</p><p>● Why do we need an event bus?</p><p>● What is the event bus that developers can use with confidence?</p><p>● “Schema-driven event bus”</p><p>● About the event bus phase-in process</p><p>● Summary</p>

## Slide 30

<figure><a href="/reposts/0291/original.pdf#page=30"><img src="/reposts/0291/slide-30.webp" alt="Slide 30" width="1440" height="810" loading="lazy" /></a></figure>

<p>&quot;Schema-driven event bus&quot;</p><p>GitHub Actions CI/CD Pipeline</p>

<p>The repository’s GitHub Actions pipeline checks schema compatibility and protovalidate rules. At runtime the bus verifies the JWT signature and schema, blocks invalid events, and forwards valid ones from service A to service B.</p>

## Slide 31

<figure><a href="/reposts/0291/original.pdf#page=31"><img src="/reposts/0291/slide-31.webp" alt="Slide 31" width="1440" height="810" loading="lazy" /></a></figure>

<p>&quot;Schema-driven event bus&quot;</p><p>Mechanism to avoid incompatible schema changes</p><p>● Schema management using Protocol Buffer</p><p>○ Serialization format is JSON</p><p>● Destruction detection by CI using Buf CLI</p><p>https://buf.build/product/cli</p>

## Slide 32

<figure><a href="/reposts/0291/original.pdf#page=32"><img src="/reposts/0291/slide-32.webp" alt="Slide 32" width="1440" height="810" loading="lazy" /></a></figure>

<p>&quot;Schema-driven event bus&quot;</p><p>Reduce validation logic that is different for each application</p><p>● Common validation logic using protovalidate</p><p>https://protovalidate.com/</p>

## Slide 33

<figure><a href="/reposts/0291/original.pdf#page=33"><img src="/reposts/0291/slide-33.webp" alt="Slide 33" width="1440" height="810" loading="lazy" /></a></figure>

<p>&quot;Schema-driven event bus&quot;</p><p>Limiting events sent from the event bus to legitimate events</p><p>● JWT sign events using different asymmetric keys for each service and environment</p><p>○ Service A development environment</p><p>■ Signature of private key for development -&gt; Verification with public key for development</p><p>○ Service A Production environment</p><p>■ Signature of production private key -&gt; Verification with production public key</p>

## Slide 34

<figure><a href="/reposts/0291/original.pdf#page=34"><img src="/reposts/0291/slide-34.webp" alt="Slide 34" width="1440" height="810" loading="lazy" /></a></figure>

<p>&quot;Schema-driven event bus&quot;</p><p>Prevent failures caused by event loops and retransmissions caused by developer mistakes</p><p>● Save the combination of sender and EventID in DynamoDB</p><p>○ Reject if duplicate event is issued</p><p>○ The purpose is to suppress cascading failures.</p><p>■ Exactly once is not guaranteed.</p>

## Slide 35

<figure><a href="/reposts/0291/original.pdf#page=35"><img src="/reposts/0291/slide-35.webp" alt="Slide 35" width="1440" height="810" loading="lazy" /></a></figure>

<p>&quot;Schema-driven event bus&quot;</p><p>Overall architecture diagram</p>

<p>On the synchronous side, services call Lambda through API Gateway for signature validation, deduplication and validation before enqueueing in SQS. An SQS-triggered Lambda delivers asynchronously to queues in other accounts or to webhooks. The diagram also shows Parameter Store and DynamoDB.</p>

## Slide 36

<figure><a href="/reposts/0291/original.pdf#page=36"><img src="/reposts/0291/slide-36.webp" alt="Slide 36" width="1440" height="810" loading="lazy" /></a></figure>

<p>&quot;Schema-driven event bus&quot;</p><p>Overall architecture diagram</p><p>SDK</p><p>SDK</p>

<p>The architecture is the same as on the preceding slide, with the SDK integration points marked on the producer and consumer sides.</p>

## Slide 37

<figure><a href="/reposts/0291/original.pdf#page=37"><img src="/reposts/0291/slide-37.webp" alt="Slide 37" width="1440" height="810" loading="lazy" /></a></figure>

<p>Talk outline</p><p>● About this announcement</p><p>● Self-introduction</p><p>● About hacomono Co., Ltd.</p><p>● Why do we need an event bus?</p><p>● What is the event bus that developers can use with confidence?</p><p>● “Schema-driven event bus”</p><p>● About the event bus phase-in process</p><p>● Summary</p>

## Slide 38

<figure><a href="/reposts/0291/original.pdf#page=38"><img src="/reposts/0291/slide-38.webp" alt="Slide 38" width="1440" height="810" loading="lazy" /></a></figure>

<p>Phased rollout</p>

<p>The FitFits project graphic describes a fitness marketplace where customers can choose what they want to do each day.</p>

## Slide 39

<figure><a href="/reposts/0291/original.pdf#page=39"><img src="/reposts/0291/slide-39.webp" alt="Slide 39" width="1440" height="810" loading="lazy" /></a></figure>

<p>Phased rollout</p>

<p>The announcement introduces FitFits, a monthly consumer fitness platform. Members receive coins under their subscription plan and choose activities such as yoga, Pilates, gym sessions or sauna visits at partner facilities. The aim is to make fitness an everyday choice.</p>

## Slide 40

<figure><a href="/reposts/0291/original.pdf#page=40"><img src="/reposts/0291/slide-40.webp" alt="Slide 40" width="1440" height="810" loading="lazy" /></a></figure>

<p>Phased rollout</p>

<p>hacomono → event bus → FitFits. The four payload categories are facilities, available reservation slots, facility staff and programs.</p>

## Slide 41

<figure><a href="/reposts/0291/original.pdf#page=41"><img src="/reposts/0291/slide-41.webp" alt="Slide 41" width="1440" height="810" loading="lazy" /></a></figure>

<p>Phased rollout</p>

<p>The reverse integration starts at FitFits, passes through an AWS Step Functions workflow and reaches hacomono.</p>

## Slide 42

<figure><a href="/reposts/0291/original.pdf#page=42"><img src="/reposts/0291/slide-42.webp" alt="Slide 42" width="1440" height="810" loading="lazy" /></a></figure>

<p>Phased rollout</p><p>https://speakerdeck.com/hacomono/job-platform-powered-by-aws-step-functions</p>

<p>The job manager runs internal jobs and Saga workflows. AWS Step Functions orchestrates the flow and Lambda calls service APIs to perform the work.</p>

## Slide 43

<figure><a href="/reposts/0291/original.pdf#page=43"><img src="/reposts/0291/slide-43.webp" alt="Slide 43" width="1440" height="810" loading="lazy" /></a></figure>

<p>Summary</p><p>● It is difficult to understand dependencies and scope of influence when calling APIs between services.</p><p>○ → Solved by introducing event bus</p><p>● Create a system where developers can develop with peace of mind</p><p>○ Schema management mechanism that prevents destructive changes</p><p>○ Standardization of validation logic</p><p>○ Mechanism to block fraudulent events</p><p>○ Mechanism to suppress excessive events</p><p>● Phased implementation</p><p>○ Start introducing new products with processes that can be desynchronized</p>

## Slide 44

<figure><a href="/reposts/0291/original.pdf#page=44"><img src="/reposts/0291/slide-44.webp" alt="Slide 44" width="1440" height="810" loading="lazy" /></a></figure>

<p>hacomono is recruiting engineers</p><p>We are looking for engineers who can solve deep problems to accelerate business growth.</p><p>● Deep understanding of technology mechanism and background</p><p>● Understanding technology trade-offs and challenging their limits</p><p>● Optimal problem-solving ability tailored to business needs</p><p>A challenging environment</p><p>● Promoting platform engineering</p><p>● Promote microservices and multi-productization</p><p>● You can take on the challenge of designing and implementing highly available and highly reliable systems.</p>

## Slide 45

<figure><a href="/reposts/0291/original.pdf#page=45"><img src="/reposts/0291/slide-45.webp" alt="Slide 45" width="1440" height="810" loading="lazy" /></a></figure>

<p>Source</p><p>● Protocol Buffers Documentation:</p><p>○ https://protobuf.dev/ ● Buf CLI:</p><p>○ https://buf.build/product/cli ● Protovalidate:</p><p>○ https://protovalidate.com/ ● Fire-and-Forget - Enterprise Integration Patterns:</p><p>○ https://www.enterpriseintegrationpatterns.com/patterns/conversation/ FireAndForget.html ● Overview of JSON Web Token - jwt.io</p><p>○ https://www.jwt.io/ja/introduction#when-to-use-json-web-tokens ● Pattern: Saga</p><p>○ https://microservices.io/patterns/data/saga.html</p>

## Slide 46

<figure><a href="/reposts/0291/original.pdf#page=46"><img src="/reposts/0291/slide-46.webp" alt="Slide 46" width="1440" height="810" loading="lazy" /></a></figure>

<p>Thank you for your attention.</p>
