import { motion } from "motion/react";
import { PageTransition } from "../components/PageTransition";
import { useLanguage } from "../contexts/LanguageContext";

export function Hackathons() {
  const { t } = useLanguage();

  const projects = [
    {
      name: "HalloWelt",
      event: "Claude Builders Club Hackathon @ TUM",
      date: "Jun 2026",
      award: t("1st Place (Solo)", "第一名（个人参赛）"),
      desc: t(
        "An interactive, exploration-based game that makes learning German immersive: explore maps, click objects to learn words with their articles, and talk to NPCs.",
        "探索式德语学习游戏：在地图中探索、点击物体学习单词与词性冠词，并与 NPC 对话学习日常句子。"
      ),
      tags: ["Education", "Game", "JavaScript"],
      links: [
        { name: t("Play", "试玩"), url: "https://zeyuuuchen.github.io/#/games" },
        { name: "GitHub", url: "https://github.com/ZeyuuuChen/HalloWelt" },
      ],
    },
    {
      name: "CogniSell",
      event: "{Tech: Europe} Munich AI Hackathon",
      date: "Jun 2026",
      award: t("Atira Track Winner", "Atira 赛道冠军"),
      desc: t(
        "AI relationship OS for long-cycle industrial B2B sales on an auditable Relationship Knowledge Graph. My part: the Business Card Agent (Tavily enrichment) and the Email Agent (tailored follow-ups).",
        "面向长周期工业 B2B 销售的 AI 关系系统，基于可审计的关系知识图谱。我负责名片 Agent（Tavily 实时补全信息）和邮件 Agent（生成定制化跟进邮件）。"
      ),
      tags: ["LLM Agents", "Knowledge Graph", "Team"],
      links: [
        { name: t("Demo", "演示"), url: "https://duck-ai-yy.github.io/CogniSell/" },
        { name: "GitHub", url: "https://github.com/ZeyuuuChen/CogniSell" },
      ],
    },
    {
      name: "Cloud Readiness Challenge",
      event: "UnternehmerTUM Innovation Sprint — SAP Cloud Challenge",
      date: "Jun 2026",
      award: t("Winner", "冠军"),
      desc: t(
        "A playful multi-department game that makes the move from SAP ECC to S/4HANA Cloud approachable. Team of five; pitched at SAP's Garching campus and TUM Entrepreneurship Day.",
        "让 SAP ECC 迁移到 S/4HANA Cloud 变得轻松的跨部门团队游戏。五人团队，在 SAP 加兴园区和 TUM 创业日路演。"
      ),
      tags: ["Next.js", "Realtime", "Team of 5"],
      links: [
        { name: t("Demo", "演示"), url: "https://sapbuilding.vercel.app" },
        { name: "GitHub", url: "https://github.com/ZeyuuuChen/sapbuilding" },
      ],
    },
    {
      name: "Zero Note",
      event: "Hackatune 2026 — Music Tech",
      date: "Jun 2026",
      award: t("Side Challenge Winner", "赛道挑战奖"),
      desc: t(
        "Turns any song into drivable music: metadata, separated stems and a driving-state layer map packaged for Drivable Music, so speed and acceleration play the music.",
        "把任意歌曲变成可驾驶音乐：生成元数据、分轨与驾驶状态层映射，打包给 Drivable Music，让车速与加速度来演奏音乐。"
      ),
      tags: ["Music Tech", "Audio", "Team of 3"],
      links: [
        { name: t("Demo", "演示"), url: "https://zero-note-drivable-music.vercel.app" },
        { name: "GitHub", url: "https://github.com/ZeyuuuChen/Zero-Note-Drivable-Music" },
      ],
    },
    {
      name: "Faster Physics",
      event: "START Hack Munich 2026 — Feyer Challenge",
      date: "Nov 2026",
      award: t("4th Place (Speed Ranking)", "第四名（速度榜）"),
      desc: t(
        "Team of three sped up the Differometor optical-physics simulator 92x (66.8 s to 0.73 s on one CPU core) with unchanged physics, float64 and all 193 gradients matching: shared sparse LU, hand-written adjoint, one jax.custom_vjp.",
        "三人团队将 Differometor 光学物理仿真器加速 92 倍（单 CPU 核 66.8 秒降至 0.73 秒），物理结果、float64 精度与全部 193 个梯度保持一致：共享稀疏 LU、手写伴随梯度、单个 jax.custom_vjp。"
      ),
      tags: ["JAX", "Simulation", "Optimization", "Team of 3"],
      links: [],
    },
    {
      name: "The Third Grandparent",
      event: "HackaTUM 2026 — IMC Charity Challenge",
      date: "Nov 2026",
      award: "",
      desc: t(
        "Retired grandparents teach children worldwide in live lessons with real-time captions translated between English, German, Chinese and Kiswahili, plus a child-safeguarding layer. My part: the live classroom and AI quizzes and summaries.",
        "退休祖辈为世界各地的孩子在线直播授课，实时字幕可在英语、德语、中文和斯瓦希里语间翻译，并配有儿童安全保护机制。我负责直播课堂以及 AI 测验与总结。"
      ),
      tags: ["WebRTC", "Speech", "Child Safety", "Team of 3"],
      links: [{ name: t("Demo", "演示"), url: "https://the-third-grandparent.vercel.app" }],
    },
    {
      name: "TRUST / TRAP",
      event: "Claude Impact Lab Hackathon, Munich",
      date: "Aug 2026",
      award: "",
      desc: t(
        "A Tinder-style trust-calibration game: how much should you trust AI at work? Track: Trust, but check.",
        "类 Tinder 滑动的信任校准游戏：工作中该在多大程度上信任 AI？赛道：Trust, but check。"
      ),
      tags: ["Next.js", "Human-AI Trust", "Game"],
      links: [
        { name: t("Demo", "演示"), url: "https://trust-trap.vercel.app" },
        { name: "GitHub", url: "https://github.com/ZeyuuuChen/trust-trap" },
      ],
    },
    {
      name: "SECOND ROOM",
      event: "Claude Impact Lab Hackathon, Munich",
      date: "Aug 2026",
      award: t("Winner", "冠军"),
      desc: t(
        "The meeting doesn't end when the meeting ends: a post-meeting review space of AI claims, original evidence, human judgment and consensus.",
        "会议结束后的复盘空间：AI 提炼的结论、原始证据、人的判断与共识。"
      ),
      tags: ["Next.js", "Meetings", "Human-AI"],
      links: [
        { name: t("Demo", "演示"), url: "https://second-room.vercel.app" },
        { name: "GitHub", url: "https://github.com/ZeyuuuChen/SecondROOM" },
      ],
    },
    {
      name: "Afriki AI 4 Good",
      event: "AI for Good Hackathon — Africa Edition",
      date: "Jun 2026",
      award: "",
      desc: t(
        "Team project: an AI inbox for small NGOs that monitors news and funding calls (Burundi focus), filters them for relevance, and delivers summaries in the organization's own language and format. Next.js app plus Python agents.",
        "团队项目：面向小型 NGO 的 AI 收件箱，持续监测新闻与资助信息（聚焦布隆迪），按相关性筛选，并以机构自己的语言和格式生成摘要。Next.js 应用 + Python agents。"
      ),
      tags: ["Next.js", "LLM Agents", "NGO", "Team"],
      links: [{ name: t("Demo", "演示"), url: "https://afriki-ai-4-good.vercel.app" }],
    },
    {
      name: "Tributary",
      event: "HKTE Euro Hackathon, Munich",
      date: "Jun 2026",
      award: "",
      desc: t(
        "Cross-border tax copilot for multinationals: a deterministic tax engine plus grounded AI narrative produces cited filing briefs; the AI never emits figures.",
        "面向跨国公司的跨境税务助手：确定性税务引擎 + 有据可查的 AI 叙述，生成带引用的申报简报；AI 从不自行给出数字。"
      ),
      tags: ["FastAPI", "Neo4j", "Team"],
      links: [{ name: "GitHub", url: "https://github.com/ZeyuuuChen/Tributary" }],
    },
    {
      name: "Agent HUB",
      event: "Hack Nation 5th Global AI Hackathon",
      date: "Apr 2026",
      award: "",
      desc: t(
        "A decentralized marketplace where specialized AI agents sell skills and get paid instantly in Bitcoin over the Lightning Network.",
        "去中心化 AI Agent 市场：各类专业 Agent 提供技能，并通过比特币闪电网络即时收款。"
      ),
      tags: ["FastAPI", "Lightning", "Agents"],
      links: [{ name: "GitHub", url: "https://github.com/ZeyuuuChen/AgentHUB" }],
    },
    {
      name: "Spectrum · 光谱",
      event: "Game Jam Munich",
      date: "Nov 2026",
      award: "",
      desc: t(
        "A puzzle game about light: turn the room until scattered strokes form a shape, look through coloured lenses, and finish with a beam through a prism.",
        "关于光的解谜游戏：旋转房间让散落的笔画拼成图形，透过彩色透镜观察，最后让光束穿过棱镜。"
      ),
      tags: ["three.js", "Puzzle", "Game Jam"],
      links: [
        { name: t("Play", "试玩"), url: "https://spectrumgame-kappa.vercel.app" },
        { name: "GitHub", url: "https://github.com/ZeyuuuChen/spectrum-source" },
      ],
    },
  ];

  return (
    <PageTransition>
      <div className="w-full h-full overflow-y-auto">
        <div className="max-w-6xl mx-auto p-6 md:p-12 lg:p-20">
          <header className="mb-12 text-center md:text-left">
            <h1 className="font-serif text-3xl md:text-5xl text-[var(--color-ink)] uppercase tracking-tight mb-4">
              {t("Hackathons", "黑客松")}
              <span className="text-blue-600 dark:text-blue-400 font-sans">.</span>
            </h1>
            <p className="font-body text-sm md:text-base max-w-2xl opacity-80 leading-relaxed mx-auto md:mx-0">
              {t(
                "Things built in 24–48 hours, mostly in Munich. Source links where the repository is public.",
                "在 24–48 小时内做出的作品，主要在慕尼黑。仓库公开的项目附源码链接。"
              )}
            </p>
          </header>

          <div className="flex flex-wrap gap-6">
            {projects.map((p, idx) => (
              <motion.div
                key={p.name}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: (idx % 3) * 0.1, duration: 0.6 }}
                className="flex flex-col rounded-3xl bg-[var(--color-ink)]/5 p-6 flex-grow basis-[300px] md:basis-[calc(50%-12px)] lg:basis-[calc(33%-16px)]"
              >
                <div className="flex justify-between items-start gap-4 mb-2">
                  <h3 className="font-serif text-lg md:text-xl text-[var(--color-ink)] uppercase tracking-wide">{p.name}</h3>
                  <span className="font-mono text-xs opacity-60 whitespace-nowrap">{p.date}</span>
                </div>
                <p className="font-mono text-[11px] uppercase tracking-widest opacity-60 mb-3">{p.event}</p>
                {p.award && (
                  <span className="self-start font-mono text-[10px] uppercase tracking-widest rounded-full px-3 py-1 mb-4 bg-blue-600 text-white dark:bg-blue-400 dark:text-black">
                    {p.award}
                  </span>
                )}
                <p className="font-body text-sm opacity-80 mb-6 flex-1 leading-relaxed">{p.desc}</p>
                <div className="flex flex-wrap gap-2 mb-5">
                  {p.tags.map((tag) => (
                    <span key={tag} className="font-mono text-[10px] uppercase tracking-widest border border-[var(--color-ink)]/20 rounded-full px-3 py-1 opacity-70">
                      {tag}
                    </span>
                  ))}
                </div>
                <div className="flex gap-4 mt-auto min-h-[1rem]">
                  {p.links.map((l) => (
                    <a
                      key={l.name}
                      href={l.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="font-mono text-xs font-medium opacity-80 hover:opacity-100 underline underline-offset-4"
                    >
                      {l.name}
                    </a>
                  ))}
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </PageTransition>
  );
}
