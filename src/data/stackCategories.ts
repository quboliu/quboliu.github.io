export type StackCategoryDefinition = {
  slug: string;
  name: string;
  description: string;
  order: number;
};

/**
 * Canonical Stacks categories mirroring /home/xuntingmu/literature/collection/books/categories.json.
 *
 * Each book card stores only the stable slug. Localized labels and ordering live here.
 */
export const STACK_CATEGORIES = [
  {
    slug: "ai-and-llm",
    name: "人工智能与大模型",
    description: "机器学习、深度学习、强化学习、大模型与 AI 系统工程。",
    order: 1,
  },
  {
    slug: "distributed-systems",
    name: "分布式系统与理论",
    description: "共识、一致性、复制、分布式协调与通用分布式系统设计。",
    order: 2,
  },
  {
    slug: "databases",
    name: "数据库与数据处理",
    description: "数据库设计、实现、运维、查询、事务及数据处理平台。",
    order: 3,
  },
  {
    slug: "operating-systems",
    name: "操作系统与系统编程",
    description: "操作系统、内核、驱动、系统调用和系统性能。",
    order: 4,
  },
  {
    slug: "computer-systems",
    name: "计算机系统与体系结构",
    description: "体系结构、处理器、汇编、系统基础和并行计算。",
    order: 5,
  },
  {
    slug: "networking",
    name: "网络与网络编程",
    description: "网络协议、网络硬件、HTTP/TCP 和网络编程。",
    order: 6,
  },
  {
    slug: "cloud-native",
    name: "云原生与容器",
    description: "容器、Kubernetes、云计算、服务网格及云原生平台。",
    order: 7,
  },
  {
    slug: "go",
    name: "Go 编程",
    description:
      "Go 语言、运行时、工具及以 Go 为主线的开发实践；专题性较强的书归其主领域。",
    order: 8,
  },
  {
    slug: "programming",
    name: "其他编程语言与编程方法",
    description: "C/C++、Java、Rust、通用程序设计、编程范式和语言实现。",
    order: 9,
  },
  {
    slug: "software-engineering",
    name: "软件工程与架构",
    description: "软件架构、设计方法、调试、测试与工程实践。",
    order: 10,
  },
  {
    slug: "algorithms-and-math",
    name: "算法与数学",
    description: "算法、数据结构、刷题、形式推理和数学基础。",
    order: 11,
  },
  {
    slug: "humanities",
    name: "人文与社会科学",
    description: "经济、货币、历史、领导力与个人管理。",
    order: 12,
  },
] as const satisfies readonly StackCategoryDefinition[];

export type StackCategorySlug = (typeof STACK_CATEGORIES)[number]["slug"];

export const STACK_CATEGORY_SLUGS = STACK_CATEGORIES.map(
  ({ slug }) => slug
) as [StackCategorySlug, ...StackCategorySlug[]];

const englishLabels: Record<
  StackCategorySlug,
  Pick<StackCategoryDefinition, "name" | "description">
> = {
  "ai-and-llm": {
    name: "AI & LLMs",
    description:
      "Machine learning, deep learning, reinforcement learning, foundation models, and AI systems engineering.",
  },
  "distributed-systems": {
    name: "Distributed Systems & Theory",
    description:
      "Consensus, consistency, replication, coordination, and distributed system design.",
  },
  databases: {
    name: "Databases & Data Processing",
    description:
      "Database internals, query processing, transactions, storage engines, and data platforms.",
  },
  "operating-systems": {
    name: "Operating Systems & Systems Programming",
    description:
      "Operating systems, kernels, drivers, system calls, and systems performance.",
  },
  "computer-systems": {
    name: "Computer Systems & Architecture",
    description:
      "Computer architecture, processors, assembly, systems foundations, and parallel computing.",
  },
  networking: {
    name: "Networking & Network Programming",
    description:
      "Network protocols, hardware, HTTP/TCP stacks, and socket programming.",
  },
  "cloud-native": {
    name: "Cloud Native & Containers",
    description:
      "Containers, Kubernetes, cloud infrastructure, service meshes, and cloud-native platforms.",
  },
  go: {
    name: "Go Programming",
    description:
      "Go language mechanics, runtime internals, tooling, and idiomatic engineering practice.",
  },
  programming: {
    name: "Programming Languages & Paradigms",
    description:
      "C/C++, Java, Rust, language implementation, and programming methodology.",
  },
  "software-engineering": {
    name: "Software Engineering & Architecture",
    description:
      "Software architecture, design methodology, debugging, testing, and engineering craft.",
  },
  "algorithms-and-math": {
    name: "Algorithms & Mathematics",
    description:
      "Algorithms, data structures, formal reasoning, and mathematical foundations.",
  },
  humanities: {
    name: "Humanities & Social Sciences",
    description:
      "Economics, money, history, leadership, and personal management.",
  },
};

function localizeCategory(
  category: (typeof STACK_CATEGORIES)[number],
  english: boolean
): StackCategoryDefinition {
  return english ? { ...category, ...englishLabels[category.slug] } : category;
}

export function getStackCategories(english: boolean) {
  return STACK_CATEGORIES.map(category => localizeCategory(category, english));
}

export function getStackCategoryBySlug(slug: string, english = false) {
  const category = STACK_CATEGORIES.find(entry => entry.slug === slug);
  return category && localizeCategory(category, english);
}
