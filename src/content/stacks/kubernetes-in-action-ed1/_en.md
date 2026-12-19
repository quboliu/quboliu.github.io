---
title: "Kubernetes in Action"
oneLiner: "Observe container restarts, Pod replacement, and traffic shifts in Kubia to identify which Kubernetes component handles each change."
prerequisites: "Basic Linux processes, ports, HTTP requests, and command-line use. Chapter 2 introduces Docker."
readingApproach: "Run the liveness experiment in Chapter 4, then delete a Pod managed by a controller. Compare names, addresses, and restart counts before and after each event."
sourceDigest: "feeaa1ab12a75d93192d086491a36e0e3255541c6537019f5b4ab942b81dfaeb"
---

## Extended Abstract

The version of Kubia in Chapter 4 answers its first five requests normally and then returns HTTP 500 on every request. The process is alive and the container is running. Who can tell that the service has failed? Marko Lukša adds a liveness probe that makes periodic requests. After enough consecutive failures, the kubelet on the node restarts the container. The original Pod stays in place.

Now delete the entire Pod. The replication controller sees fewer instances matching its labels than the desired count and creates a replacement. The new Pod may have a different name, address, or even node. Clients can still reach the same Service because it selects backends by label and normally sends traffic only to instances ready to receive requests.

A small application that reports its hostname in each response makes the experiment easy to follow. Repeated requests to one address reveal which replica answered each time. In the chapter on stateful applications, the program also stores the data it receives. This adds a question to the experiment. Can a replacement instance retrieve the records belonging to its predecessor?

## Key Pillars

- **Probes** separate recovery from traffic management. Liveness affects whether a container restarts. Readiness affects whether the Service continues to send it requests.
- **Label selectors** define what a controller counts. Changing one label can prompt it to create a replacement even while the original process keeps running.
- **Rolling updates** adjust the sizes of old and new replica sets. Limits on extra replicas and unavailable replicas constrain resource consumption and serving capacity during the transition.
- **Stable identity** gives each stateful replica an ordinal. A StatefulSet works with a headless Service to provide predictable names and lets replacements reuse the corresponding volumes.

## Distinctive Value & Scope

Observing the application before reading about control plane internals in Chapter 11 makes it easier to separate observation from action. Lukša tested the examples on Kubernetes 1.8. Check manifest API versions and commands against the target cluster when reproducing the experiments.
