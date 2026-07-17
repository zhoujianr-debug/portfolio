export interface Attachment {
  id: string;
  name: string;
  type: string;
  size: number;
  url: string;
  createdAt: string;
}

export interface ResearchDoc {
  id: string;
  title: string;
  type: string;
  content: string;
  createdAt: string;
  attachments: Attachment[];
}

export interface Prototype {
  id: string;
  title: string;
  imageUrl: string;
  version: string;
  description: string;
  createdAt: string;
}

export interface IterationData {
  id: string;
  metricName: string;
  value: number;
  date: string;
  unit: string;
}

export interface ReviewItem {
  id: string;
  title: string;
  content: string;
  lessonsLearned: string[];
  improvements: string[];
}

export interface Project {
  id: string;
  name: string;
  description: string;
  startDate: string;
  endDate: string;
  status: string;
  teamSize: number;
  role: string;
  techStack: string[];
  coverImage: string;
  researchDocs: ResearchDoc[];
  prototypes: Prototype[];
  iterationData: IterationData[];
  reviewItems: ReviewItem[];
}

export interface CompetitiveReport {
  id: string;
  title: string;
  industry: string;
  createdAt: string;
  summary: string;
  competitors: Competitor[];
  attachments: Attachment[];
}

export interface Competitor {
  id: string;
  name: string;
  strength: string;
  weakness: string;
  marketShare: string;
}

export interface Thought {
  id: string;
  title: string;
  content: string;
  tags: string[];
  createdAt: string;
  attachments: Attachment[];
}

export const projects: Project[] = [
  {
    id: "1",
    name: "出海工具完整项目",
    description: "一个面向跨境电商卖家的一站式出海解决方案，涵盖选品分析、广告投放、物流管理等核心功能。",
    startDate: "2023-06-01",
    endDate: "2024-12-31",
    status: "已上线",
    teamSize: 8,
    role: "产品经理",
    techStack: ["React", "Node.js", "PostgreSQL", "AWS"],
    coverImage: "https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=comprehensive%20SaaS%20dashboard%20for%20ecommerce%20analytics%20dark%20theme%20professional&image_size=landscape_16_9",
    researchDocs: [
      {
        id: "1",
        title: "市场调研报告",
        type: "市场分析",
        content: "通过对全球跨境电商市场的深入调研，我们发现东南亚和拉美市场增长迅速，年增长率超过30%。目标用户主要是中小卖家，他们面临选品难、广告贵、物流慢等痛点。",
        createdAt: "2023-06-15",
        attachments: [],
      },
      {
        id: "2",
        title: "用户访谈记录",
        type: "用户研究",
        content: "我们访谈了20位跨境电商卖家，发现他们最核心的需求是：1）快速找到爆款产品；2）降低广告投放成本；3）优化物流配送时效。超过80%的卖家表示愿意为有效的解决方案付费。",
        createdAt: "2023-07-01",
        attachments: [],
      },
      {
        id: "3",
        title: "需求分析文档",
        type: "产品规划",
        content: "基于市场调研和用户访谈，我们确定了产品的核心功能模块：选品分析、广告优化、物流追踪、数据报表。MVP版本将优先实现选品分析和广告优化功能。",
        createdAt: "2023-07-15",
        attachments: [],
      },
      {
        id: "4",
        title: "竞品分析报告",
        type: "竞争研究",
        content: "主要竞品包括Jungle Scout、Helium 10、Sellics等。我们的差异化优势在于更精准的选品算法和更低的价格策略。",
        createdAt: "2023-08-01",
        attachments: [],
      },
    ],
    prototypes: [
      {
        id: "1",
        title: "产品首页",
        imageUrl: "https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=modern%20dashboard%20interface%20for%20ecommerce%20analytics%20dark%20theme&image_size=landscape_16_9",
        version: "v1.0",
        description: "展示核心数据指标和快捷入口",
        createdAt: "2023-08-15",
      },
      {
        id: "2",
        title: "选品分析页面",
        imageUrl: "https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=product%20selection%20analysis%20dashboard%20with%20charts%20and%20filters%20dark%20theme&image_size=landscape_16_9",
        version: "v1.0",
        description: "提供产品搜索、筛选和数据分析功能",
        createdAt: "2023-08-20",
      },
      {
        id: "3",
        title: "广告投放管理",
        imageUrl: "https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=advertisement%20campaign%20management%20interface%20with%20performance%20metrics%20dark%20theme&image_size=landscape_16_9",
        version: "v2.0",
        description: "支持广告创建、编辑和效果追踪",
        createdAt: "2023-09-10",
      },
      {
        id: "4",
        title: "数据报表中心",
        imageUrl: "https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=data%20reporting%20center%20with%20charts%20graphs%20and%20analytics%20dark%20theme&image_size=landscape_16_9",
        version: "v2.0",
        description: "可视化展示销售数据和趋势",
        createdAt: "2023-09-25",
      },
    ],
    iterationData: [
      { id: "1", metricName: "注册用户数", value: 1200, date: "2024-01", unit: "人" },
      { id: "2", metricName: "注册用户数", value: 2800, date: "2024-02", unit: "人" },
      { id: "3", metricName: "注册用户数", value: 4500, date: "2024-03", unit: "人" },
      { id: "4", metricName: "注册用户数", value: 6800, date: "2024-04", unit: "人" },
      { id: "5", metricName: "注册用户数", value: 9200, date: "2024-05", unit: "人" },
      { id: "6", metricName: "注册用户数", value: 12000, date: "2024-06", unit: "人" },
      { id: "7", metricName: "月活跃用户", value: 300, date: "2024-01", unit: "人" },
      { id: "8", metricName: "月活跃用户", value: 750, date: "2024-02", unit: "人" },
      { id: "9", metricName: "月活跃用户", value: 1200, date: "2024-03", unit: "人" },
      { id: "10", metricName: "月活跃用户", value: 1800, date: "2024-04", unit: "人" },
      { id: "11", metricName: "月活跃用户", value: 2500, date: "2024-05", unit: "人" },
      { id: "12", metricName: "月活跃用户", value: 3200, date: "2024-06", unit: "人" },
      { id: "13", metricName: "付费转化率", value: 8.5, date: "2024-01", unit: "%" },
      { id: "14", metricName: "付费转化率", value: 10.2, date: "2024-02", unit: "%" },
      { id: "15", metricName: "付费转化率", value: 11.8, date: "2024-03", unit: "%" },
      { id: "16", metricName: "付费转化率", value: 13.5, date: "2024-04", unit: "%" },
      { id: "17", metricName: "付费转化率", value: 15.2, date: "2024-05", unit: "%" },
      { id: "18", metricName: "付费转化率", value: 16.8, date: "2024-06", unit: "%" },
    ],
    reviewItems: [
      {
        id: "1",
        title: "项目启动阶段",
        content: "2023年6月项目正式启动，团队完成了市场调研和用户研究，明确了产品定位和核心功能。",
        lessonsLearned: [
          "市场调研需要更深入，初期对用户需求的理解不够精准",
          "团队协作流程需要优化，沟通效率有待提升",
        ],
        improvements: [
          "建立用户反馈机制，持续收集用户需求",
          "引入Scrum方法论，提高团队协作效率",
        ],
      },
      {
        id: "2",
        title: "MVP开发阶段",
        content: "2023年8月至12月，完成MVP版本开发和测试，实现了选品分析和广告优化两大核心功能。",
        lessonsLearned: [
          "技术选型要考虑扩展性，初期架构设计不够灵活",
          "测试覆盖度不足，上线后发现了多个bug",
        ],
        improvements: [
          "重构技术架构，采用微服务设计",
          "建立完善的测试体系，提高代码质量",
        ],
      },
      {
        id: "3",
        title: "正式上线阶段",
        content: "2024年1月产品正式上线，通过SEO和社交媒体推广获得第一批用户。",
        lessonsLearned: [
          "用户增长策略需要提前规划，上线初期增长缓慢",
          "客户服务体系不完善，用户反馈响应不及时",
        ],
        improvements: [
          "制定全面的用户增长计划，包括内容营销和合作伙伴推广",
          "建立客户服务团队，完善用户反馈处理流程",
        ],
      },
      {
        id: "4",
        title: "迭代优化阶段",
        content: "2024年3月至今，持续迭代优化产品，根据用户反馈新增了物流追踪和数据报表功能。",
        lessonsLearned: [
          "数据驱动产品决策，通过数据分析发现用户真正的需求",
          "功能迭代要聚焦核心价值，避免功能堆砌",
        ],
        improvements: [
          "建立数据看板，实时监控产品指标",
          "采用RICE模型评估功能优先级",
        ],
      },
    ],
  },
  {
    id: "2",
    name: "Quick Notes 便签产品优化",
    description: "面向轻量级便签应用 Quick Notes 的全方位产品优化项目，涵盖标签系统重构、搜索升级、暗色模式设计等核心模块。",
    startDate: "2026-05-01",
    endDate: "2026-07-17",
    status: "迭代中",
    teamSize: 4,
    role: "产品专员",
    techStack: ["Flutter", "Firebase", "Figma"],
    coverImage: "https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=modern%20minimalist%20notes%20app%20interface%20with%20colorful%20note%20cards%20dark%20theme%20mobile%20UI&image_size=landscape_16_9",
    researchDocs: [
      {
        id: "r1",
        title: "标签色块分类功能 PRD",
        type: "产品需求",
        content: `【需求背景】\n现有便签 App 的笔记卡片虽有背景色差异，但颜色与分类含义之间未建立固定绑定关系。用户在浏览列表时，缺少直观的视觉锚点来快速判断每条笔记的归属类别。\n\n竞品 Notein 的做法是：每个分类标签固定绑定一种颜色，笔记卡片左侧以一竖条色块呈现所属分类。用户无需阅读文字，扫一眼颜色就能在大批笔记中快速定位目标。\n\n【功能定义】\n预置 5 个默认标签，每个绑定唯一且固定的颜色：\n- 全部（灰色 #9ca3af）\n- 个人（橙色 #f59e0b）\n- 工作（绿色 #10b981）\n- 学习（紫色 #8b5cf6）\n- 其他（蓝色 #3b82f6）\n\n【交互逻辑】\n1. 顶部标签栏：水平排列，支持横向滑动，点击即时过滤\n2. 卡片左侧色条：宽度 4px，颜色由所属标签决定，纯装饰不可点击\n3. 编辑页标签选择：彩色圆角标签形式，切换后即时更新色条\n\n【验收标准】\n- 所有卡片均显示对应色条，无遗漏错位\n- 同一标签在各处颜色完全一致\n- 标签切换过滤延迟 ≤ 200ms\n- 新建笔记不选标签时自动归入「其他」`,
        createdAt: "2026-07-17",
        attachments: [],
      },
      {
        id: "r2",
        title: "Quick Notes 产品优化建议汇报",
        type: "优化方案",
        content: `【场景一：标签系统利用率低】\n现状：标签仅在侧边栏和搜索筛选页展示，笔记卡片和编辑页均无入口。\n问题：标签成为「死角数据」——既不能在列表中作为视觉锚点，也不便于快速筛选。\n建议：编辑页标题下方增加标签栏；列表卡片底部展示标签色块（最多 2 个，超出用「+N」）；搜索页标签云支持多选组合筛选。\n\n【场景二：搜索功能】\n现状：搜索无时间范围、无组合筛选。\n问题：笔记超过 100 条后，关键词搜索召回率显著下降。\n建议：搜索页增加筛选栏（类型/时间范围/标签）；支持保存常用搜索为「智能文件夹」。\n\n【场景三：应用商店描述缺乏差异化】\n现状：描述强调「快速简单」，但这是所有便签的共性。\n建议：首段改为场景化描述（便签+待办+提醒三合一）；增加社交证明；截图补充差异化场景。`,
        createdAt: "2026-07-10",
        attachments: [],
      },
      {
        id: "r3",
        title: "Notes 暗色模式深度优化方案",
        type: "设计方案",
        content: `【当前问题诊断】\n1. 不跟随系统：手机已开启暗色模式，但打开应用仍是白色界面\n2. 编辑界面无法暗色：夜间使用时第一印象是「没有暗色模式」\n3. 仅替换背景色：彩色卡片配色未适配，图标仍为描边风格，呈现「反色故障」观感\n\n【竞品对标】\n调研 9 款竞品，仅 Easy Notes 与 Quick Notes 采用「不跟随系统+仅换背景」策略。其余 8 款全部默认跟随系统，暗色设计质量至少「良好」。\n\n【核心建议】\n1. 文字四级灰度：Primary #E0E0E0 / Secondary #A0A0A0 / Tertiary #717171 / Disabled #494949\n2. 主色调重新映射：亮色 #2563EB → 暗色 #93C5FD（降饱和+提亮度）\n3. 彩色卡片降饱和：浅蓝 #DBEAFE → 深蓝 #1E3A5F，避免「贴纸感」\n4. 图片暗色适配：空状态插画准备暗色版本，图片容器加微弱边框，叠加 8-12% 黑色遮罩\n\n【完整 Token 体系】\n背景：#121212 / 卡片：#1E1E1E / 主文字：#E0E0E0 / 主色：#93C5FD`,
        createdAt: "2026-07-17",
        attachments: [],
      },
    ],
    prototypes: [
      {
        id: "p1",
        title: "标签色块首页",
        imageUrl: "https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=mobile%20notes%20app%20home%20screen%20with%20colorful%20note%20cards%20and%20colored%20left%20strip%20indicators%20dark%20theme%20minimal%20UI&image_size=landscape_16_9",
        version: "v1.0",
        description: "顶部标签栏+卡片左侧色条分类展示",
        createdAt: "2026-07-01",
      },
      {
        id: "p2",
        title: "暗色模式编辑页",
        imageUrl: "https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=dark%20mode%20note%20editor%20mobile%20app%20interface%20with%20color%20tag%20selection%20minimal%20design&image_size=landscape_16_9",
        version: "v2.0",
        description: "支持系统级暗色跟随的编辑界面",
        createdAt: "2026-07-15",
      },
    ],
    iterationData: [
      { id: "d1", metricName: "日活跃用户数", value: 5200, date: "2026-05", unit: "人" },
      { id: "d2", metricName: "日活跃用户数", value: 6800, date: "2026-06", unit: "人" },
      { id: "d3", metricName: "日活跃用户数", value: 8500, date: "2026-07", unit: "人" },
      { id: "d4", metricName: "标签使用率", value: 23, date: "2026-05", unit: "%" },
      { id: "d5", metricName: "标签使用率", value: 41, date: "2026-06", unit: "%" },
      { id: "d6", metricName: "标签使用率", value: 58, date: "2026-07", unit: "%" },
      { id: "d7", metricName: "暗色模式开启率", value: 0, date: "2026-05", unit: "%" },
      { id: "d8", metricName: "暗色模式开启率", value: 35, date: "2026-06", unit: "%" },
      { id: "d9", metricName: "暗色模式开启率", value: 62, date: "2026-07", unit: "%" },
    ],
    reviewItems: [
      {
        id: "rv1",
        title: "标签系统重构",
        content: "通过颜色-标签绑定机制，将用户浏览时的认知负担从文字识别降级为视觉感知。上线后标签使用率从 23% 提升至 58%。",
        lessonsLearned: [
          "视觉设计需考虑色盲用户的辅助识别手段",
          "颜色全局一致性需要后端配置统一下发",
        ],
        improvements: [
          "为标签增加图标作为颜色的辅助识别",
          "建立设计 Token 体系，确保多端颜色一致",
        ],
      },
      {
        id: "rv2",
        title: "暗色模式设计",
        content: "从「换张黑底」升级为系统化的深色设计，涵盖四级灰度文字、主色调映射、彩色卡片降饱和、图片适配等完整方案。",
        lessonsLearned: [
          "暗色模式不是简单的反色，需要独立的颜色体系",
          "需同时考虑跟随系统和手动切换两种场景",
        ],
        improvements: [
          "建立完整的 Dark Mode Design Token 体系",
          "增加暗色模式过渡动画，避免切换闪烁",
        ],
      },
    ],
  },
];

export const competitiveReports: CompetitiveReport[] = [
  {
    id: "1",
    title: "跨境电商选品工具竞品分析",
    industry: "跨境电商",
    createdAt: "2023-08-01",
    summary: "分析了Jungle Scout、Helium 10、Sellics等主流选品工具的功能、价格和用户评价。",
    competitors: [
      {
        id: "1",
        name: "Jungle Scout",
        strength: "市场份额最大，品牌认知度高，功能全面",
        weakness: "价格较高，部分功能过于复杂",
        marketShare: "40%",
      },
      {
        id: "2",
        name: "Helium 10",
        strength: "数据分析精准，关键词工具强大",
        weakness: "界面不够友好，学习成本高",
        marketShare: "25%",
      },
      {
        id: "3",
        name: "Sellics",
        strength: "亚马逊官方认证，数据可靠",
        weakness: "功能相对单一，扩展性有限",
        marketShare: "15%",
      },
    ],
    attachments: [],
  },
  {
    id: "2",
    title: "广告投放平台竞品分析",
    industry: "数字营销",
    createdAt: "2023-09-15",
    summary: "对比了Google Ads、Facebook Ads、TikTok Ads等主流广告平台的投放效果和成本。",
    competitors: [
      {
        id: "1",
        name: "Google Ads",
        strength: "搜索流量精准，ROI较高",
        weakness: "竞争激烈，CPC持续上涨",
        marketShare: "35%",
      },
      {
        id: "2",
        name: "Facebook Ads",
        strength: "用户基数大，定向精准",
        weakness: "算法频繁调整，效果不稳定",
        marketShare: "30%",
      },
      {
        id: "3",
        name: "TikTok Ads",
        strength: "增长迅速，年轻用户多",
        weakness: "广告形式单一，转化路径长",
        marketShare: "20%",
      },
    ],
    attachments: [],
  },
  {
    id: "3",
    title: "物流管理系统竞品分析",
    industry: "物流科技",
    createdAt: "2023-10-30",
    summary: "研究了ShipBob、ShipMonk、Flexport等物流管理系统的服务能力和价格体系。",
    competitors: [
      {
        id: "1",
        name: "ShipBob",
        strength: "全渠道配送，技术能力强",
        weakness: "价格较高，中小卖家难以承受",
        marketShare: "28%",
      },
      {
        id: "2",
        name: "ShipMonk",
        strength: "服务质量高，客户支持好",
        weakness: "覆盖范围有限，主要集中在美国",
        marketShare: "22%",
      },
      {
        id: "3",
        name: "Flexport",
        strength: "全球化布局，报关能力强",
        weakness: "主要服务大型企业，不适合中小卖家",
        marketShare: "18%",
      },
    ],
    attachments: [],
  },
];

export const thoughts: Thought[] = [
  {
    id: "1",
    title: "产品经理的核心竞争力",
    content: "产品经理的核心竞争力不在于会画原型，而在于深度思考和解决问题的能力。真正优秀的产品经理能够洞察用户需求的本质，找到问题的根源，并提出有效的解决方案。",
    tags: ["产品思维", "职业发展"],
    createdAt: "2024-06-01",
    attachments: [],
  },
  {
    id: "2",
    title: "数据驱动产品决策",
    content: "在产品迭代过程中，数据是我们最可靠的伙伴。通过数据分析，我们可以客观地评估功能效果，发现用户行为模式，从而做出更明智的产品决策。但也要注意数据不能替代用户洞察。",
    tags: ["数据分析", "产品决策"],
    createdAt: "2024-05-15",
    attachments: [],
  },
  {
    id: "3",
    title: "敏捷开发实践心得",
    content: "敏捷开发不仅仅是一种方法论，更是一种团队协作的文化。通过每日站会、迭代回顾等活动，团队能够快速响应变化，持续改进工作流程。关键在于保持开放的沟通和持续学习的心态。",
    tags: ["敏捷开发", "团队协作"],
    createdAt: "2024-04-20",
    attachments: [],
  },
  {
    id: "4",
    title: "出海产品的本地化思考",
    content: "做出海产品，本地化是关键。这不仅仅是语言翻译，更包括文化适配、支付方式、合规要求等多个方面。只有真正理解目标市场的用户，才能做出成功的出海产品。",
    tags: ["出海", "本地化"],
    createdAt: "2024-03-10",
    attachments: [],
  },
  {
    id: "5",
    title: "从0到1打造产品的感悟",
    content: "从0到1打造一个产品是一段充满挑战和收获的旅程。在这个过程中，我学会了如何从用户需求出发，如何平衡功能和资源，如何应对不确定性。每一次失败都是一次学习的机会。",
    tags: ["产品成长", "创业"],
    createdAt: "2024-02-05",
    attachments: [],
  },
];

export interface Profile {
  name: string;
  title: string;
  avatar: string;
  bio: string;
  shortBio: string;
  email: string;
}

export const profile: Profile = {
  name: "产品经理",
  title: "产品经理 · 出海业务专家",
  avatar: "https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=professional%20asian%20male%20product%20manager%20portrait%20headshot%20minimal%20clean%20background&image_size=square",
  bio: "从市场调研到产品上线，从数据分析到迭代优化。专注出海业务，致力于为跨境电商卖家提供一站式解决方案。",
  shortBio: "打造有价值的产品体验",
  email: "hello@example.com",
};

export const skillTags = ["产品经理", "出海业务", "数据分析", "用户研究", "项目管理", "跨境电商"];

// 向后兼容导出
export const projectInfo = projects[0];
export const researchDocs = projects[0].researchDocs;
export const prototypes = projects[0].prototypes;
export const iterationData = projects[0].iterationData;
export const reviewItems = projects[0].reviewItems;
