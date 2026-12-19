---
title: "Hands-on Reinforcement Learning"
oneLiner: "Change the target of a value update in the same cliff-walking environment and watch the risks of exploration reshape the learned route."
prerequisites: "Conditional probability, expectations, elementary matrix operations, and Python loops. The later chapters assume familiarity with backpropagation."
readingApproach: "Run the cliff experiments in Chapters 4–6 at a fixed exploration rate. Record both training returns and the final policy before moving to deep reinforcement learning."
sourceDigest: "949da968c570551eacca49cd0ace20b901cd9bdea1dcfada7e4159f2d20e5f46"
---

## Extended Abstract

Walking along the cliff edge takes the fewest steps. Give each step a small chance of going astray, though, and a walker hugging the edge may fall repeatedly. Why does one agent learn a detour while another keeps recommending the edge despite costly falls during training? The puzzle separates the policy that collects experience from the policy whose return the agent estimates.

The authors begin with a multi-armed bandit. Readers must allocate trials among options with unknown rewards. With state transitions, each action also determines which choices will be available later. Known dynamics allow an agent to enumerate outcomes. Unknown dynamics call for samples. Neural networks take over from tables once the states become too numerous to list.

Several chapters reuse the same grid, holding the environment constant. Pause at the line that updates an action value. Sarsa uses the next action sampled from actual behavior. Q-learning uses the value of a greedy choice among all available actions. That small difference can change the arrows on the final policy diagram.

## Key Pillars

- **Exploration costs** accumulate as regret. Trying an uncertain option can sacrifice immediate reward while correcting an early misjudgment.
- **Policy evaluation** fixes a rule for choosing actions and propagates future returns through transitions. Those estimates guide the next policy improvement.
- **Temporal difference learning** combines an immediate reward with a next-step estimate. Using the action actually sampled brings exploration risk into that estimate.
- **Model-based planning** in Dyna-Q records experienced transitions. Each real interaction can support several simulated updates drawn from those records.

## Distinctive Value & Scope

The cliff experiment separates safety during training from path length after exploration stops. Both questions remain useful in the later treatment of deep value networks and policy gradients. The convenience of inspecting every state disappears, however, and a single training curve offers little evidence about how reliably an algorithm behaves across runs.
