---
title: "Mathematics for Computer Science"
oneLiner: "Stable matching introduces program proofs before discrete structures, counting, and probability come together in the analysis of computation."
prerequisites: "High school algebra and familiarity with simple set notation and program flow."
readingApproach: "Read Chapters 5 and 6 and prove termination and stability separately. Then explore conditional probability and random walks."
sourceDigest: "8413daf6a7ba601489a2dab690d0b5bb67dfc480c56e4e485d9141790f2f3951"
---

## Extended Abstract

At the end of a round of proposals, some people have tentative partners and others must cross a name off a list. Will this process stop? Will everyone have a partner when it does? Could two people both prefer each other to their assigned partners? Chapter 6 separates these questions to show how many distinct claims a proof of correctness may have to establish.

The authors start with propositions, well ordering, and induction. Applied to state transitions, induction shows that a property holds in every reachable state. Directed graphs and partial orders express dependencies, while networks and simple graphs describe connections. Counting prepares readers to construct probability spaces. Random variables and measures of deviation then let them ask how far a single run might stray from average behavior.

Return to the matching procedure. Every round that fails to end the process removes at least one name, so finite lists bound the number of rounds. Ruling out a mutually preferred pair takes another observation. Once someone rejects a suitor, the person retained in each subsequent round is at least as desirable as the one retained before. That fact connects a past rejection to the final matching.

## Key Pillars

- **Well ordering** turns a claim about all natural numbers into a question about a least counterexample. The key step constructs a smaller one.
- **State invariants** must hold initially and survive every permitted transition. Termination requires a separate argument.
- **Counting by bijection** pairs unfamiliar objects with familiar ones, allowing a known count to answer the original question.
- **Linearity of expectation** lets us split a total into indicator variables and average each separately, even when the events depend on one another.

## Distinctive Value & Scope

The book grounds proof techniques in computational questions for readers who need to explain why an algorithm works. The final part on recurrences pairs well with the earlier discussion of asymptotic estimates. State machines serve primarily as reasoning tools. Implementation and testing in a particular language call for additional programming exercises.
