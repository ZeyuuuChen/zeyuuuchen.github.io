// All site content in one place. Text is bilingual via t(en, zh).
export type T = (en: string, zh: string) => string;

const researchImages = import.meta.glob("/public/figs/research/*.{png,jpg,jpeg,webp,gif}", { eager: true });
const localFigure = (name: string) => {
  const key = Object.keys(researchImages).find((k) => k.toLowerCase().includes(name.toLowerCase()));
  return key ? key.replace("/public", "") : undefined;
};

export type Topic = "3d" | "gen";
export interface Paper {
  name: string;
  topic: Topic;
  venue: string;
  year: string;
  status: string;
  title: string;
  summary: string;
  tags: string[];
  figure?: string;
  links: { name: string; url: string }[];
  /** Full author list, in paper order (from public bibliographic records). */
  authors?: string[];
  /** Authors marked as equal contribution. */
  equal?: string[];
  /** Full venue name, for the reference list and BibTeX. */
  venueFull?: string;
  kind?: "conference" | "journal" | "workshop";
}

export function getPapers(t: T): Paper[] {
  return [
  {
    name: "Self-future",
    authors: ["Yifu Luo", "Zeyu Chen", "Haoyu Wang", "Xinhao Hu", "Yuxuan Zhang", "Zhizhou Sha", "Shiwei Liu"],
    equal: ["Yifu Luo", "Zeyu Chen"],
    venueFull: "Advances in Neural Information Processing Systems (NeurIPS)",
    kind: "conference",
    topic: "gen",
    venue: "NeurIPS",
    year: "2026",
    status: t("Accepted", "已接收"),
    title: "Learning from the Self-future: On-policy Self-distillation for dLLMs",
    summary: t(
      "On-policy self-distillation for diffusion language models: the model learns from its own future predictions. Co-first author.",
      "面向扩散语言模型的在线策略自蒸馏：让模型从自身对未来的预测中学习。共同第一作者。"
    ),
    tags: ["dLLM", "Self-distillation"],
    figure: localFigure("Self-future"),
    links: [],
  },
  {
    name: "Mask-GRPO",
    authors: ["Yifu Luo", "Xinhao Hu", "Keyu Fan", "Haoyuan Sun", "Zeyu Chen", "Bo Xia", "Tiantian Zhang", "Yongzhe Chang", "Xueqian Wang"],
    venueFull: "Advances in Neural Information Processing Systems (NeurIPS)",
    kind: "conference",
    topic: "gen",
    venue: "NeurIPS",
    year: "2025",
    status: t("Published", "已发表"),
    title: "Reinforcement Learning Meets Masked Generative Models: Mask-GRPO for Text-to-Image Generation",
    summary: t(
      "Applies GRPO-style reinforcement learning to masked generative models for text-to-image generation.",
      "将 GRPO 式强化学习应用于掩码生成模型，用于文本到图像生成。"
    ),
    tags: ["RL", "Text-to-image"],
    figure: localFigure("Mask-GRPO"),
    links: [],
  },
  {
    name: "MonoGSDF",
    authors: ["Kunyi Li", "Michael Niemeyer", "Zeyu Chen", "Nassir Navab", "Federico Tombari"],
    venueFull: "British Machine Vision Conference (BMVC)",
    kind: "conference",
    topic: "3d",
    venue: "BMVC",
    year: "2025",
    status: t("Published", "已发表"),
    title: "MonoGSDF: Exploring Monocular Geometric Cues for Gaussian Splatting-Guided Implicit Surface Reconstruction",
    summary: t(
      "An SDF-guided Gaussian-splatting pipeline for monocular surface reconstruction, with a differentiable SDF-to-opacity mapping and a densification strategy that improve surface fidelity at lower cost.",
      "SDF 引导的高斯泼溅单目表面重建流程：可微 SDF 到不透明度映射与致密化策略，以更低成本提升表面质量。"
    ),
    tags: ["Gaussian splatting", "Neural SDF"],
    figure: localFigure("MonoGSDF") ?? "https://figures.semanticscholar.org/ffdb0c253ff8f3e590aa96a8edc2d37b8d4257fb/1-Figure1-1.png",
    links: [
      { name: t("Website", "网站"), url: "https://bmvc2025.bmva.org/proceedings/690/" },
      { name: t("Video", "视频"), url: "https://bmva-archive.org.uk/bmvc/2025/assets/papers/Paper_690/video.mp4" },
      { name: t("PDF", "论文"), url: "https://bmva-archive.org.uk/bmvc/2025/assets/papers/Paper_690/paper.pdf" },
    ],
  },
  {
    name: "AquaSim",
    venueFull: "IEEE International Conference on Robotics and Automation (ICRA), Workshop",
    kind: "workshop",
    topic: "3d",
    venue: "ICRA Workshop",
    year: "2025",
    status: t("Published", "已发表"),
    title: "AquaSim: A Unity3D-Based Framework for Multimodal Underwater Simulation in 3D Vision Research",
    summary: t(
      "A four-module Unity3D framework with customizable scenarios, realistic optical and physical effects, and accurate underwater robot behavior for vision research.",
      "四模块 Unity3D 框架：可定制场景、真实的光学与物理效应、精确的水下机器人行为，服务视觉研究。"
    ),
    tags: ["Unity3D", "Simulation"],
    figure: localFigure("AquaSim"),
    links: [{ name: t("Website", "网站"), url: "https://sites.google.com/view/aq2uasim/call-for-papers?authuser=0" }],
  },
  {
    name: "UW-SDF",
    authors: ["Zeyu Chen", "Jingyi Tang", "Gu Wang", "Shengquan Li", "Xinghui Li", "Xiangyang Ji", "Xiu Li"],
    venueFull: "IEEE/RSJ International Conference on Intelligent Robots and Systems (IROS)",
    kind: "conference",
    topic: "3d",
    venue: "IROS",
    year: "2024",
    status: t("Published", "已发表"),
    title: "UW-SDF: Exploiting Hybrid Geometric Priors for Neural SDF Reconstruction from Underwater Multi-view Monocular Images",
    summary: t(
      "A neural SDF framework constrained by hybrid 2D/3D geometric priors with few-shot multi-view segmentation, plus UW3D, the first dataset for this task.",
      "受 2D/3D 混合几何先验约束的神经 SDF 框架，结合少样本多视角分割，并提出该任务的首个数据集 UW3D。"
    ),
    tags: ["Neural SDF", "Underwater 3D"],
    figure: localFigure("UW-SDF") ?? "https://figures.semanticscholar.org/6fa3cc535ba4e78c6217ce7044ff4f37b0f1285e/1-Figure1-1.png",
    links: [{ name: t("Website", "网站"), url: "https://ieeexplore.ieee.org/document/10802499" }],
  },
  {
    name: "FAFA",
    authors: ["Jingyi Tang", "Gu Wang", "Zeyu Chen", "Shengquan Li", "Xiu Li", "Xiangyang Ji"],
    venueFull: "European Conference on Computer Vision (ECCV)",
    kind: "conference",
    topic: "3d",
    venue: "ECCV",
    year: "2024",
    status: t("Published", "已发表"),
    title: "FAFA: Frequency-Aware Flow-Aided Self-Supervision for Underwater Object Pose Estimation",
    summary: t(
      "Frequency-aware, flow-aided self-supervision for underwater object pose estimation. Co-first author with Jingyi Tang and Gu Wang.",
      "面向水下物体位姿估计的频率感知、光流辅助自监督方法。"
    ),
    tags: ["Pose estimation", "Self-supervised"],
    figure: localFigure("FAFA"),
    links: [],
  },
  {
    name: "ROV6D",
    authors: ["Jingyi Tang", "Zeyu Chen", "Bowen Fu", "Wenjie Lu", "Shengquan Li", "Xiu Li", "Xiangyang Ji"],
    venueFull: "IEEE Robotics and Automation Letters (RA-L)",
    kind: "journal",
    topic: "3d",
    venue: "IEEE RA-L",
    year: "2023",
    status: t("Published", "已发表"),
    title: "ROV6D: 6D Pose Estimation Benchmark Dataset for Underwater Remotely Operated Vehicles",
    summary: t(
      "A benchmark with a synthetic training set from underwater neural rendering and real-world test sets covering partial occlusion and low visibility.",
      "水下 ROV 6D 位姿基准：由水下神经渲染生成合成训练集，真实测试集覆盖部分遮挡与低能见度。"
    ),
    tags: ["6D pose", "Dataset"],
    figure: localFigure("ROV6D") ?? "https://figures.semanticscholar.org/6c8775bc0f71de2ea279285e4523785bf2482757/2-Figure1-1.png",
    links: [
      { name: t("Website", "网站"), url: "https://ieeexplore.ieee.org/document/10313927" },
      { name: "GitHub", url: "https://github.com/THUSIGSICLAB/ROV6D" },
    ],
  },
  ]
}

export type CatId = "impact" | "agents" | "humanai" | "creative" | "science";
export interface Project {
  name: string;
  category: CatId;
  thumb?: string;
  event: string;
  date: string;
  award: string;
  desc: string;
  tags: string[];
  links: { name: string; url: string }[];
}

export const CAT_ORDER: CatId[] = ["impact", "agents", "humanai", "creative", "science"];

export function catLabels(t: T): Record<CatId, string> {
  return {
    impact: t("Education & impact", "教育与公益"),
    agents: t("AI agents & enterprise", "AI Agent 与企业应用"),
    humanai: t("Human-AI interaction", "人机交互与信任"),
    creative: t("Games & creative tech", "游戏与创意科技"),
    science: t("Science & performance", "科学与性能优化"),
  };
}

export function getProjects(t: T) {
  const wins: Project[] = [
    {
      name: "HalloWelt",
      category: "impact",
      thumb: "/thumbs/hallowelt.jpg",
      event: "Claude Builders Club Hackathon @ TUM",
      date: "Jun 2026",
      award: t("1st place · solo", "第一名 · 个人参赛"),
      desc: t(
        "Learn German by exploring maps: click objects to learn words with their articles, talk to NPCs, pick up everyday sentences in context.",
        "在地图中探索学德语：点击物体学习单词和词性冠词，与 NPC 对话，在情境中掌握日常句子。"
      ),
      tags: ["Education", "Game", "JavaScript"],
      links: [
        { name: t("Play", "试玩"), url: "https://zeyuuuchen.github.io/#/games" },
        { name: "GitHub", url: "https://github.com/ZeyuuuChen/HalloWelt" },
      ],
    },
    {
      name: "CogniSell",
      category: "agents",
      thumb: "/thumbs/cognisell.jpg",
      event: "{Tech: Europe} Munich AI Hackathon",
      date: "Jun 2026",
      award: t("Atira track winner", "Atira 赛道冠军"),
      desc: t(
        "An AI relationship OS for long-cycle industrial B2B sales on an auditable knowledge graph. I built the Business Card Agent (Tavily enrichment) and the Email Agent.",
        "面向长周期工业 B2B 销售的 AI 关系系统，基于可审计的知识图谱。我负责名片 Agent（Tavily 补全信息）和邮件 Agent。"
      ),
      tags: ["LLM agents", "Knowledge graph", "48 h"],
      links: [
        { name: t("Demo", "演示"), url: "https://duck-ai-yy.github.io/CogniSell/" },
        { name: "GitHub", url: "https://github.com/ZeyuuuChen/CogniSell" },
      ],
    },
    {
      name: "Cloud Readiness Challenge",
      category: "agents",
      thumb: "/thumbs/cloud.jpg",
      event: "UnternehmerTUM Innovation Sprint · SAP Cloud Challenge",
      date: "Jun 2026",
      award: t("Winner · team of 5", "冠军 · 五人团队"),
      desc: t(
        "A playful multi-department game that makes the move from SAP ECC to S/4HANA Cloud approachable. Pitched at SAP Garching and TUM Entrepreneurship Day.",
        "让 SAP ECC 迁移到 S/4HANA Cloud 变得轻松的跨部门游戏。在 SAP 加兴园区和 TUM 创业日路演。"
      ),
      tags: ["Next.js", "Realtime", "Pitch"],
      links: [
        { name: t("Demo", "演示"), url: "https://sapbuilding.vercel.app" },
        { name: "GitHub", url: "https://github.com/ZeyuuuChen/sapbuilding" },
      ],
    },
    {
      name: "Zero Note",
      category: "creative",
      thumb: "/thumbs/zeronote.jpg",
      event: "Hackatune 2026 · Music Tech",
      date: "Jun 2026",
      award: t("Side challenge winner", "赛道挑战奖"),
      desc: t(
        "Turns any song into drivable music: stems and a driving-state layer map packaged for Drivable Music, so speed and acceleration play the track.",
        "把任意歌曲变成可驾驶音乐：生成分轨与驾驶状态层映射，让车速与加速度来演奏音乐。"
      ),
      tags: ["Audio", "Music tech", "Team of 3"],
      links: [
        { name: t("Demo", "演示"), url: "https://zero-note-drivable-music.vercel.app" },
        { name: "GitHub", url: "https://github.com/ZeyuuuChen/Zero-Note-Drivable-Music" },
      ],
    },
    {
      name: "SECOND ROOM",
      category: "humanai",
      thumb: "/thumbs/secondroom.jpg",
      event: "Claude Impact Lab Hackathon · Munich",
      date: "Aug 2026",
      award: t("Winner", "冠军"),
      desc: t(
        "The meeting doesn't end when the meeting ends: a review space of AI claims, original evidence, human judgment and consensus.",
        "会议结束后的复盘空间：AI 提炼的结论、原始证据、人的判断与共识。"
      ),
      tags: ["Next.js", "Human-AI", "Meetings"],
      links: [
        { name: t("Demo", "演示"), url: "https://second-room.vercel.app" },
        { name: "GitHub", url: "https://github.com/ZeyuuuChen/SecondROOM" },
      ],
    },
  ];
  const placed: Project[] = [
    {
      name: "Faster Physics",
      category: "science",
      event: "START Hack Munich 2026 · Feyer Challenge",
      date: "Nov 2026",
      award: t("4th place · speed ranking", "第四名 · 速度榜"),
      desc: t(
        "Differometor optical-physics simulator 92x faster (66.8 s to 0.73 s on one CPU core) with unchanged physics and all 193 gradients matching.",
        "Differometor 光学物理仿真器加速 92 倍（单 CPU 核 66.8 秒降至 0.73 秒），物理结果与全部 193 个梯度保持一致。"
      ),
      tags: ["JAX", "Sparse LU", "Adjoint"],
      links: [],
    },
  ];
  const more: Project[] = [
    {
      name: "The Third Grandparent",
      category: "impact",
      thumb: "/thumbs/thirdgrandparent.jpg",
      event: "HackaTUM 2026 · IMC Charity Challenge",
      date: "Nov 2026",
      award: "",
      desc: t(
        "Retired grandparents teach children worldwide in live lessons with captions translated between English, German, Chinese and Kiswahili, plus a child-safeguarding layer.",
        "退休祖辈为世界各地的孩子直播授课，字幕可在英、德、中、斯瓦希里语间实时翻译，并配有儿童安全保护机制。"
      ),
      tags: ["WebRTC", "Speech", "Safety"],
      links: [{ name: t("Demo", "演示"), url: "https://the-third-grandparent.vercel.app" }],
    },
    {
      name: "Afriki AI 4 Good",
      category: "impact",
      thumb: "/thumbs/afriki.jpg",
      event: "AI for Good Hackathon · Africa Edition",
      date: "Jun 2026",
      award: "",
      desc: t(
        "An AI inbox for small NGOs that monitors news and funding calls, filters them for relevance, and summarizes them in the organization's own language.",
        "面向小型 NGO 的 AI 收件箱：监测新闻与资助信息，按相关性筛选，并以机构自己的语言生成摘要。"
      ),
      tags: ["Next.js", "Python agents", "NGO"],
      links: [{ name: t("Demo", "演示"), url: "https://afriki-ai-4-good.vercel.app" }],
    },
    {
      name: "TRUST / TRAP",
      category: "humanai",
      thumb: "/thumbs/trusttrap.jpg",
      event: "Claude Impact Lab Hackathon · Munich",
      date: "Aug 2026",
      award: "",
      desc: t(
        "A swipe game about how much to trust AI at work: trust, investigate or reject, then face the sign-off boss.",
        "关于在工作中该多信任 AI 的滑动游戏：信任、调查或拒绝，最后面对签字关卡。"
      ),
      tags: ["Next.js", "Game", "Trust"],
      links: [
        { name: t("Demo", "演示"), url: "https://trust-trap.vercel.app" },
        { name: "GitHub", url: "https://github.com/ZeyuuuChen/trust-trap" },
      ],
    },
    {
      name: "Tributary",
      category: "agents",
      event: "HKTE Euro Hackathon · Munich",
      date: "Jun 2026",
      award: "",
      desc: t(
        "Cross-border tax copilot: a deterministic engine plus grounded AI narrative produces cited filing briefs. The AI never emits figures.",
        "跨境税务助手：确定性税务引擎加有据可查的 AI 叙述，生成带引用的申报简报；AI 从不自行给出数字。"
      ),
      tags: ["FastAPI", "Neo4j", "Cited briefs"],
      links: [{ name: "GitHub", url: "https://github.com/ZeyuuuChen/Tributary" }],
    },
    {
      name: "Agent HUB",
      category: "agents",
      thumb: "/thumbs/agenthub.jpg",
      event: "Hack Nation 5th Global AI Hackathon",
      date: "Apr 2026",
      award: "",
      desc: t(
        "A marketplace where specialized AI agents sell skills and get paid instantly in Bitcoin over the Lightning Network.",
        "AI Agent 技能市场：专业 Agent 出售技能，通过比特币闪电网络即时收款。"
      ),
      tags: ["FastAPI", "Lightning", "Agents"],
      links: [{ name: "GitHub", url: "https://github.com/ZeyuuuChen/AgentHUB" }],
    },
    {
      name: "Spectrum · 光谱",
      category: "creative",
      thumb: "/thumbs/spectrum.jpg",
      event: "Game Jam Munich",
      date: "Nov 2026",
      award: "",
      desc: t(
        "A puzzle game about light: turn the room until strokes form a shape, look through lenses, finish with a beam through a prism.",
        "关于光的解谜游戏：旋转房间让笔画拼成图形，透过透镜观察，最后让光束穿过棱镜。"
      ),
      tags: ["three.js", "Puzzle", "Game jam"],
      links: [
        { name: t("Play", "试玩"), url: "https://spectrumgame-kappa.vercel.app" },
        { name: "GitHub", url: "https://github.com/ZeyuuuChen/spectrum-source" },
      ],
    },
  ];
  return { wins, placed, more, all: [...wins, ...placed, ...more] };
}

export const EVENTS = [
  "Claude Builders Club @ TUM",
  "{Tech: Europe} Munich AI Hackathon",
  "UnternehmerTUM Innovation Sprint × SAP",
  "Hackatune 2026",
  "Claude Impact Lab Munich",
  "European Hackathon League",
  "START Hack Munich",
  "HackaTUM 2026",
  "Game Jam Munich",
  "Hack Nation 5th Global AI Hackathon",
  "Hack Nation 6th Global AI Hackathon",
  "AI for Good Hackathon Africa",
  "EuroTech Hong Kong Hackathon Munich",
];

export interface Stage {
  id: string;
  start: number; // fractional year
  end: number;
  period: string;
  school: string;
  city: string;
  degree: string;
  details: string;
  logo: string;
  current?: boolean;
}

export function getEducation(t: T): Stage[] {
  return [
    {
      id: "zju",
      start: 2018.67,
      end: 2022.5,
      period: "2018 — 2022",
      school: t("Zhejiang University", "浙江大学"),
      city: t("Hangzhou", "杭州"),
      degree: t("B.Eng., Ocean Engineering and Technology", "工学学士，海洋工程与技术"),
      details: t("Institute of Marine Engineering and Technology · Prof. Haocai Huang", "海洋工程与技术研究所 · 黄豪彩教授"),
      logo: "/logos/zju.png",
    },
    {
      id: "thu",
      start: 2022.67,
      end: 2025.5,
      period: "2022 — 2025",
      school: t("Tsinghua University", "清华大学"),
      city: t("Beijing", "北京"),
      degree: t("M.E., Electronic and Information Engineering", "工学硕士，电子信息工程"),
      details: t("IID & Intelligent Computing Laboratory · Prof. Xiu Li", "IID & 智能计算实验室 · 李秀教授"),
      logo: "/logos/thu.png",
    },
    {
      id: "tum-x",
      start: 2024.25,
      end: 2024.58,
      period: "SS 2024",
      school: t("Technical University of Munich", "慕尼黑工业大学"),
      city: t("Munich", "慕尼黑"),
      degree: t("Exchange Student, Informatics", "交换生，信息学"),
      details: t("CAMP · Prof. Nassir Navab", "CAMP 教席 · Nassir Navab 教授"),
      logo: "/logos/tum.png",
    },
    {
      id: "tum",
      start: 2026.25,
      end: 2026.95,
      period: "2026 — ",
      school: t("Technical University of Munich", "慕尼黑工业大学"),
      city: t("Munich", "慕尼黑"),
      degree: t("PhD, Informatics", "计算学博士 (PhD)"),
      details: t("Human-Centered Technologies for Learning · Prof. Enkelejda Kasneci", "人类中心学习技术教席 · Enkelejda Kasneci 教授"),
      logo: "/logos/tum.png",
      current: true,
    },
  ];
}

const imageModules = import.meta.glob("/public/figs/portfolio/*.{png,jpg,JPG,jpeg,webp,gif}", { eager: true });
const localPhotos = Object.keys(imageModules).map((k) => k.replace("/public", ""));
const unsplashImages = [
  "https://images.unsplash.com/photo-1757520245420-e97d90bf668a?q=80&w=687&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
  "https://images.unsplash.com/photo-1757520161565-824bd49e0819?q=80&w=1740&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
  "https://images.unsplash.com/photo-1757520420440-510e246a90ca?q=80&w=1326&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
  "https://images.unsplash.com/photo-1773136355391-930bb6c7478d?q=80&w=687&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
  "https://images.unsplash.com/photo-1773136349808-f3b6cad32fa8?q=80&w=1742&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
  "https://images.unsplash.com/photo-1773136355378-d47465b57199?q=80&w=687&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
  "https://images.unsplash.com/photo-1773136355390-3dfcd8029969?q=80&w=687&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
  "https://images.unsplash.com/photo-1773136355378-228c4e4f3d16?q=80&w=687&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
  "https://images.unsplash.com/photo-1773136355386-9d3a4fe29f8a?q=80&w=1746&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
  "https://images.unsplash.com/photo-1773136355382-e27d8cc9ae22?q=80&w=687&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
  "https://images.unsplash.com/photo-1757520471103-f9d2b8c3d753?q=80&w=1740&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
  "https://images.unsplash.com/photo-1773136355576-c5c4a5ef7a41?q=80&w=1376&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
];
export const PHOTOS = [...localPhotos, ...unsplashImages];

/** My paintings (acrylic and gouache on paper), in the order they hang. */
export const PAINTINGS = [
  "01_hillside_path_zeyu_web_soft",
  "02_red_wall_corner_zeyu_web_soft",
  "03_meadow_hiker_zeyu_web_soft_v3",
  "04_tall_pine_lake_zeyu_web_soft",
  "05_green_terrace_duo_zeyu_web_soft",
  "06_ostello_bello_guitar_zeyu_web_soft",
].map((n) => `/figs/paintings/${n}.jpg`);

export const FILMS = [
  { id: "k92QMANTZnE", title: "Nostalgia 2025", zh: "年终旅行总结", year: "2025" },
  { id: "dq3Xsb2gOJw", title: "Tokyo & Kamakura Wandering", zh: "东京与镰仓漫游", year: "" },
];

export const CONTACT = {
  email: "mailto:chenzeyu114@gmail.com",
  github: "https://github.com/ZeyuuuChen",
  linkedin: "https://www.linkedin.com/in/zeyuchen1/",
  group: "https://www.edu.sot.tum.de/en/hctl/",
  scholar: "https://scholar.google.com/citations?user=6TxMnK4AAAAJ&hl",
  youtube: "https://www.youtube.com/@ZeyuuuuChen",
  instagram: "https://www.instagram.com/zeyu.photos/",
  unsplash: "https://unsplash.com/@zeyuchen",
};
