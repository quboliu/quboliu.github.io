---
title: "Hands-on Reinforcement Learning"
oneLiner: "Change the target of a value update in the same cliff-walking environment and watch the risks of exploration reshape the learned route."
prerequisites: "Conditional probability, expectations, elementary matrix operations, and Python loops. The later chapters assume familiarity with backpropagation."
readingApproach: "Run the cliff experiments in Chapters 4–6 at a fixed exploration rate. Record both training returns and the final policy before moving to deep reinforcement learning."
sourceDigest: "88269b47c1de7abca9a102a4e2b78f2896573c558b896427d385015722cf64d6"
---

## Book Abstract

A short path to the goal runs along the edge of a cliff. An agent that occasionally takes a random step risks a costly fall. Two algorithms can observe the very same transition and learn different routes because they make different assumptions about what the agent will do next. The example connects long term return, the price of exploration and policy evaluation.

The book begins with bandits that give immediate feedback. State transitions bring future rewards into the calculation. Readers first update individual entries in a table, then train networks to estimate action values or produce distributions over actions directly. Tracing the samples used in each update explains why some algorithms can replay old experience while others require fresh trajectories from the current policy.

Later chapters vary what the learner has available. Expert demonstrations, a fixed log of past decisions and a model that can simulate possible futures each call for different techniques. In the final experiments the other participants learn too. A transition stored in memory may describe an opponent whose behavior has changed substantially since the original encounter with the learning agent.

## Mental Models

- **Trace credit backward**: Compare how complete returns and estimates at the next state credit earlier actions.
- **Identify both policies**: Write down which policy collected an action and which policy the target assumes.
- **Inventory experience**: Check whether further interaction, simulated transitions or goal relabeling are possible.

## Core Theses

- **Exploration changes route risk**: Updating with the actual next action incorporates falls caused by exploration.
- **Bootstrapping shortens the wait**: Using a successor estimate permits immediate updates and propagates its errors.
- **Simulation errors compound**: Short rollouts from observed states limit repeated exposure to model error.
- **Offline coverage limits extrapolation**: Conservative updates reduce the attraction of overvalued actions rarely seen in logs.

## Chapter Guide

1. **Chapter 1 — A First Look at Reinforcement Learning**: Interaction and feedback define the agent’s objective.
2. **Chapter 2 — Multi-Armed Bandits**: Cumulative regret compares random exploration, confidence bounds and posterior sampling.
3. **Chapter 3 — Markov Decision Processes**: Transitions and Bellman equations connect rewards to future value.
4. **Chapter 4 — Dynamic Programming**: Policy evaluation and improvement provide a comparison with value iteration.
5. **Chapter 5 — Temporal Difference Learning**: Cliff walking exposes the different targets of Sarsa and Q-learning.
6. **Chapter 6 — Dyna-Q**: Observed transitions train a model that supplies additional planning updates.
7. **Chapter 7 — DQN**: Replay and a target network support neural action value estimation.
8. **Chapter 8 — DQN Improvements**: Double DQN separates selection from evaluation and dueling networks split value from advantage.
9. **Chapter 9 — Policy Gradients**: Sampled returns weight gradients of action log probabilities.
10. **Chapter 10 — Actor-Critic**: A learned critic supplies feedback at each step.
11. **Chapter 11 — TRPO**: A divergence constraint limits policy changes per update.
12. **Chapter 12 — PPO**: Clipping probability ratios gives a surrogate objective for repeated optimization.
13. **Chapter 13 — DDPG**: The critic passes action gradients to a deterministic policy.
14. **Chapter 14 — SAC**: An entropy bonus rewards keeping multiple actions viable.
15. **Chapter 15 — Imitation Learning**: Behavior cloning and adversarial imitation extract different signals from demonstrations.
16. **Chapter 16 — Model Predictive Control**: A planner evaluates sequences and replans after executing the first action.
17. **Chapter 17 — Model-Based Policy Optimization**: Short simulated trajectories augment real samples and expose the cost of longer rollouts.
18. **Chapter 18 — Offline Reinforcement Learning**: Batch constraints and conservative estimates address unsupported actions.
19. **Chapter 19 — Goal-Conditioned Reinforcement Learning**: Hindsight replay reuses failed attempts by treating achieved states as goals.
20. **Chapter 20 — Introduction to Multi-Agent Reinforcement Learning**: Independent PPO trains separate policies in a shared environment.
21. **Chapter 21 — Advanced Multi-Agent Reinforcement Learning**: Centralized critics in MADDPG use other agents’ actions during training.
