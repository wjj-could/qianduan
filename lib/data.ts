export type Locale = "zh" | "en";

export type LocaleText = {
  zh: string;
  en: string;
};

export type NavItem = {
  id: "about" | "skills" | "projects" | "collab";
  label: LocaleText;
};

export type SkillMetric = {
  value: string;
  label: LocaleText;
};

export type SkillCard = {
  code: string;
  title: LocaleText;
  subtitle: LocaleText;
  metrics: SkillMetric[];
  coreSkills: LocaleText[];
};

export type ProjectItem = {
  id: string;
  slug: string;
  year: string;
  title: LocaleText;
  tags: string[];
  desc: LocaleText;
  content: {
    zh: string[];
    en: string[];
  };
};

export type ServiceItem = {
  icon: string;
  title: LocaleText;
  desc: LocaleText;
  action: LocaleText;
};

export type ContactMethod = {
  icon: string;
  title: LocaleText;
  value: string;
  hint: LocaleText;
  href?: string;
};

export const navItems: NavItem[] = [
  { id: "about", label: { zh: "关于", en: "About" } },
  { id: "skills", label: { zh: "技能", en: "Skills" } },
  { id: "projects", label: { zh: "项目", en: "Projects" } },
  { id: "collab", label: { zh: "合作", en: "Collab" } },
];

export const heroContent = {
  brand: "wjj-could",
  title: "HELLO, I'M Wnapao",
  revealTitle: "你好，我是王哪跑",
  subtitle: {
    zh: "后端开发 / 21岁 / 四川成都",
    en: "Backend Developer / 21 / Chengdu, Sichuan",
  },
  hint: {
    zh: "移动鼠标开启探索吧。向下滚动查看更多",
    en: "Move mouse to explore • Scroll down for more",
  },
  location: {
    zh: "四川 成都",
    en: "Chengdu, Sichuan",
  },
};

export const skillsSection = {
  title: { zh: "专业技能", en: "Professional Skills" },
  items: [
    {
      code: "JV",
      title: { zh: "Java后端基础", en: "Java Backend Fundamentals" },
      subtitle: {
        zh: "面向业务服务的核心开发能力",
        en: "Core development capability for business services",
      },
      metrics: [
        { value: "4+", label: { zh: "核心技能", en: "Core Skills" } },
        { value: "2", label: { zh: "精通", en: "Expert" } },
        { value: "92%", label: { zh: "最高掌握度", en: "Top Mastery" } },
      ],
      coreSkills: [
        { zh: "Java 8+ 语法与集合并发", en: "Java 8+ syntax, collections, and concurrency" },
        { zh: "Spring Boot / Spring MVC", en: "Spring Boot / Spring MVC" },
        { zh: "RESTful API 设计规范", en: "RESTful API design standards" },
        { zh: "面向对象与设计模式实践", en: "OOP and design pattern practices" },
      ],
    },
    {
      code: "DB",
      title: { zh: "数据库与缓存", en: "Database and Cache" },
      subtitle: {
        zh: "数据建模、查询优化与缓存策略",
        en: "Data modeling, query optimization, and caching strategy",
      },
      metrics: [
        { value: "4+", label: { zh: "核心技能", en: "Core Skills" } },
        { value: "2", label: { zh: "精通", en: "Expert" } },
        { value: "90%", label: { zh: "最高掌握度", en: "Top Mastery" } },
      ],
      coreSkills: [
        { zh: "MySQL 索引与执行计划优化", en: "MySQL indexing and execution plan optimization" },
        { zh: "事务隔离级别与锁机制", en: "Transaction isolation levels and locking" },
        { zh: "Redis 数据结构与缓存一致性", en: "Redis data structures and cache consistency" },
        { zh: "读写分离与分库分表方案", en: "Read-write splitting and sharding strategy" },
      ],
    },
    {
      code: "DS",
      title: { zh: "分布式与中间件", en: "Distributed Systems and Middleware" },
      subtitle: {
        zh: "高并发、消息队列与微服务治理",
        en: "High concurrency, messaging, and microservice governance",
      },
      metrics: [
        { value: "4+", label: { zh: "核心技能", en: "Core Skills" } },
        { value: "1", label: { zh: "精通", en: "Expert" } },
        { value: "88%", label: { zh: "最高掌握度", en: "Top Mastery" } },
      ],
      coreSkills: [
        { zh: "Spring Cloud / Nacos 服务治理", en: "Spring Cloud / Nacos service governance" },
        { zh: "Kafka / RabbitMQ 消息队列", en: "Kafka / RabbitMQ messaging" },
        { zh: "限流、熔断与降级策略", en: "Rate limiting, circuit breaker, and fallback" },
        { zh: "分布式事务与幂等设计", en: "Distributed transactions and idempotency" },
      ],
    },
    {
      code: "OP",
      title: { zh: "工程化与运维", en: "Engineering and Operations" },
      subtitle: {
        zh: "交付质量、监控告警与部署自动化",
        en: "Delivery quality, monitoring alerts, and deployment automation",
      },
      metrics: [
        { value: "4+", label: { zh: "核心技能", en: "Core Skills" } },
        { value: "1", label: { zh: "精通", en: "Expert" } },
        { value: "86%", label: { zh: "最高掌握度", en: "Top Mastery" } },
      ],
      coreSkills: [
        { zh: "Docker / Kubernetes 容器化部署", en: "Docker / Kubernetes containerized deployment" },
        { zh: "CI/CD 流水线（Jenkins/GitHub Actions）", en: "CI/CD pipelines (Jenkins/GitHub Actions)" },
        { zh: "Prometheus + Grafana 监控告警", en: "Prometheus + Grafana monitoring and alerts" },
        { zh: "日志治理与链路追踪", en: "Log governance and distributed tracing" },
      ],
    },
  ] satisfies SkillCard[],
};

export const projects: ProjectItem[] = [
  {
    id: "01",
    slug: "agent-platform",
    year: "2025",
    title: {
      zh: "智能客服Agent平台",
      en: "Intelligent Customer Service Agent Platform",
    },
    tags: ["LLM", "RAG", "Agent", "Spring Boot"],
    desc: {
      zh: "基于大语言模型的多轮对话系统，支持工具调用、知识库实时检索与上下文记忆，日均处理对话 10万+",
      en: "Multi-turn dialogue platform powered by LLMs with tool calling, real-time knowledge retrieval, and context memory, handling 100k+ daily conversations.",
    },
    content: {
      zh: [
        "这是一个企业级智能客服平台，目标是提升自动响应效率与问答准确率。",
        "我负责 Agent 架构设计、知识库检索链路、上下文记忆策略、工具调用与后端服务部署优化。",
        "系统支持复杂多轮对话与业务工具接入，并保持高并发场景下的稳定性。",
      ],
      en: [
        "This is an enterprise customer-service platform built to improve response speed and answer quality.",
        "I owned the Agent architecture, retrieval pipeline, context memory strategy, tool calling flow, and backend deployment optimization.",
        "The system supports complex multi-turn conversations and external tool integration under high concurrency.",
      ],
    },
  },
  {
    id: "02",
    slug: "workflow-engine",
    year: "2025",
    title: {
      zh: "自动化流程引擎",
      en: "Automated Workflow Engine",
    },
    tags: ["Workflow", "Java", "Microservices"],
    desc: {
      zh: "可视化AI工作流编排系统，支持拖拽式流程设计、自动任务调度与执行监控，提升业务效率 60%",
      en: "Visual AI workflow orchestration system with drag-and-drop design, automated task scheduling and execution monitoring, improving business efficiency by 60%.",
    },
    content: {
      zh: [
        "该项目将复杂业务流程拆分为可视化节点，降低了流程设计门槛。",
        "我负责流程节点抽象、执行引擎、调度模块和微服务拆分治理。",
        "最终实现了端到端流程可观测，显著提升团队交付效率。",
      ],
      en: [
        "This project turns complex business flows into visual nodes to simplify orchestration.",
        "I implemented node abstractions, execution engine, scheduling modules, and service decomposition.",
        "The final system improved end-to-end observability and significantly boosted delivery efficiency.",
      ],
    },
  },
  {
    id: "03",
    slug: "rag-kb-system",
    year: "2025",
    title: {
      zh: "RAG知识库系统",
      en: "RAG Knowledge Base System",
    },
    tags: ["Vector DB", "Embedding", "FastAPI"],
    desc: {
      zh: "企业级智能知识库，支持多格式文档解析、语义检索与问答生成，检索准确率 95%+",
      en: "Enterprise intelligent knowledge base supporting multi-format document parsing, semantic retrieval and Q&A generation, 95%+ retrieval accuracy.",
    },
    content: {
      zh: [
        "系统面向企业内部文档问答，覆盖从文档解析到答案生成的完整链路。",
        "我负责向量索引策略、召回优化、Embedding 方案与 FastAPI 服务实现。",
        "上线后在多个知识域保持稳定高准确率与低延迟体验。",
      ],
      en: [
        "This system powers enterprise document Q&A from parsing to answer generation.",
        "I worked on indexing strategy, retrieval optimization, embedding plans, and FastAPI service implementation.",
        "After launch, it achieved stable high accuracy and low latency across multiple domains.",
      ],
    },
  },
  {
    id: "04",
    slug: "microservices-migration",
    year: "2024",
    title: {
      zh: "微服务架构改造",
      en: "Microservices Architecture Migration",
    },
    tags: ["Spring Cloud", "Docker", "K8s"],
    desc: {
      zh: "单体应用服务化改造、服务拆分、容器化部署与 Kubernetes 编排，系统可用性提升至 99.9%",
      en: "Monolith to microservices migration with service decomposition, containerization and Kubernetes orchestration, 99.9% system availability.",
    },
    content: {
      zh: [
        "项目目标是将单体系统逐步迁移为高可维护、可扩展的微服务架构。",
        "我负责服务边界划分、通信治理、容器化规范和集群部署策略。",
        "通过灰度迁移和监控告警体系，确保业务连续性并提升整体可用性。",
      ],
      en: [
        "The goal was to evolve a monolith into a maintainable, scalable microservices architecture.",
        "I defined service boundaries, communication governance, container standards, and cluster deployment strategy.",
        "With gradual rollout and monitoring alerts, we ensured business continuity while improving availability.",
      ],
    },
  },
];

export const projectsSection = {
  title: { zh: "项目经历", en: "Projects Experience" },
};

export const collabSection = {
  title: { zh: "与我合作", en: "Collaborate With Me" },
  subtitle: {
    zh: "专注于AI Agent技术研发，探索人工智能的边界，为企业智能化转型提供解决方案。",
    en: "Focused on AI Agent technology R&D, exploring AI boundaries, and delivering solutions for enterprise intelligence transformation.",
  },
  services: [
    {
      icon: "💡",
      title: { zh: "技术咨询", en: "Tech Consulting" },
      desc: {
        zh: "AI Agent架构设计、技术选型与实践路径规划",
        en: "AI Agent architecture design, technology selection, and implementation roadmapping",
      },
      action: { zh: "了解更多", en: "Learn More" },
    },
    {
      icon: "🚀",
      title: { zh: "项目开发", en: "Project Delivery" },
      desc: {
        zh: "端到端AI应用开发、系统集成与部署优化",
        en: "End-to-end AI product development, system integration, and deployment optimization",
      },
      action: { zh: "了解更多", en: "Learn More" },
    },
    {
      icon: "📣",
      title: { zh: "技术分享", en: "Tech Sharing" },
      desc: {
        zh: "企业内训、技术讲座与最佳实践分享",
        en: "Enterprise training, technical talks, and best-practice sharing",
      },
      action: { zh: "了解更多", en: "Learn More" },
    },
  ] satisfies ServiceItem[],
};

export const contactSection = {
  title: { zh: "联系我", en: "Contact Me" },
  intro: {
    zh: "期待与志同道合的伙伴一起，创造有意义的AI产品。",
    en: "Looking forward to creating meaningful AI products with like-minded partners.",
  },
  bullets: [
    {
      zh: "坐标: 四川成都",
      en: "Location: Chengdu, Sichuan",
    },
    {
      zh: "职业: 后端开发工程师",
      en: "Role: Backend Engineer",
    },
  ],
  tags: ["Python", "AI Agent", "LLM", "RAG", "System Design"],
  form: {
    title: { zh: "快速联系", en: "Quick Contact" },
    namePlaceholder: { zh: "您的姓名", en: "Your Name" },
    emailPlaceholder: { zh: "邮箱地址", en: "Email Address" },
    messagePlaceholder: { zh: "留言内容", en: "Message" },
    send: { zh: "发送消息", en: "Send Message" },
    sent: { zh: "已发送", en: "Sent" },
  },
  methodsTitle: { zh: "联系方式", en: "Contact Methods" },
  methods: [
    {
      icon: "✉️",
      title: { zh: "邮箱联系", en: "Email" },
      value: "2120719334@qq.com",
      hint: { zh: "点击发送邮件", en: "Click to send email" },
      href: "mailto:2120719334@qq.com",
    },
    {
      icon: "🌄",
      title: { zh: "GitHub", en: "GitHub" },
      value: "wjj-could",
      hint: { zh: "点击访问主页", en: "Visit profile" },
      href: "https://github.com/wjj-could",
    },
    {
      icon: "💬",
      title: { zh: "微信 / WeChat", en: "WeChat" },
      value: "w2120719334",
      hint: { zh: "点击复制微信号", en: "Copy WeChat ID" },
    },
  ] satisfies ContactMethod[],
};

export const uiText = {
  toTop: { zh: "返回首页", en: "Back Home" },
  nextProject: { zh: "下一项目", en: "Next Project" },
  projectLabel: { zh: "项目", en: "Project" },
  details: { zh: "查看详情", en: "View Details" },
};

export function pickLocale(locale: Locale, text: LocaleText): string {
  return text[locale];
}
