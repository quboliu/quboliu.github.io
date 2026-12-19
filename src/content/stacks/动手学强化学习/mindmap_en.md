# **Hands-on Reinforcement Learning**

## From Immediate Rewards to Long-Term Return

### The Cost of Exploration
- Bandits measure the cost of suboptimal actions through **cumulative regret**
- `UCB` rewards uncertainty while Thompson sampling draws from the posterior

### How Future Value Enters an Estimate
- In an `MDP`, actions influence immediate rewards and the distribution of next states
- The **Bellman equation** combines immediate reward with discounted future value
- With known transitions, policy iteration alternates evaluation and improvement

## Two Routes along the Cliff

### One Transition, Two Targets
- `Sarsa` uses the next action actually taken, pricing in falls during exploration
- `Q-learning` uses the best next action value and may favor the cliff shortcut
- Fix the exploration rate and compare training returns with final greedy routes

### Bootstrapping and Simulation
- **Bootstrapping** updates before termination but passes back errors in successor estimates
- `Dyna-Q` learns a model from transitions and updates values with simulated experience

## Value Networks and Policy Updates

### Approximating Action Values
- `DQN` samples replay memory and uses a target network to slow target drift
- `Double DQN` separates action selection from evaluation to reduce overestimation
- `Dueling DQN` estimates state value and action advantages separately

### Controlling Policy Changes
- Policy gradients weight action log-probability gradients by sampled returns
- An `Actor-Critic` learner gets stepwise value feedback from its critic
- `TRPO` constrains policy divergence while `PPO` clips probability ratios in its surrogate

### Continuous Actions and Randomness
- `DDPG` updates a deterministic policy using the critic’s action gradients
- `SAC` rewards entropy to keep multiple actions viable

## Sources of Experience

### Demonstrations, Logs, and Failed Attempts
- Behavior cloning predicts the expert’s action in each observed state
- Conservative **offline learning** curbs overestimation of actions rarely seen in logs
- `HER` reuses failed attempts by relabeling achieved states as goals

### Model Rollouts and Replanning
- `MPC` compares candidate sequences and replans after executing the first action
- `MBPO` limits compounding model error with short rollouts from observed states

### When Other Agents Learn
- Old trajectories may describe outdated interactions once opponents change policies
- `MADDPG` critics observe other agents’ actions during centralized training
