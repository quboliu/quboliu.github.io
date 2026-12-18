const englishTags: Record<string, string> = {
  分享: "Talk",
  思维模型: "Mental Models",
  播客: "Podcast",
  游戏开发: "Game Development",
  第一性原理: "First Principles",
  英语: "English",
  转载: "Repost",
  分布式系统: "Distributed Systems",
  分布式算法: "Distributed Algorithms",
  智能体: "AI Agents",
  代码生成: "Code Generation",
  软件工程: "Software Engineering",
  形式化验证: "Formal Verification",
  论文: "Paper",
  并发编程: "Concurrent Programming",
  同步: "Synchronization",
  消息传递: "Message Passing",
  管程: "Monitors",
  程序验证: "Program Verification",
  无干扰性: "Interference Freedom",
  安全性: "Safety",
  信号量: "Semaphores",
  互斥: "Mutual Exclusion",
  死锁: "Deadlock",
  条件变量: "Condition Variables",
  操作系统: "Operating Systems",
};

export function getTagLabel(name: string, english: boolean) {
  return english ? (englishTags[name] ?? name) : name;
}
