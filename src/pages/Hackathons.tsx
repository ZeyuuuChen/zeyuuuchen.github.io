import { useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { ArrowUpRight } from "lucide-react";
import { PageTransition } from "../components/PageTransition";
import { PageHead } from "../components/ui";
import { useLanguage } from "../contexts/LanguageContext";

type CatId = "impact" | "agents" | "humanai" | "creative" | "science";

interface Project {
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

const CAT_ORDER: CatId[] = ["impact", "agents", "humanai", "creative", "science"];

const CAT_COLOR: Record<CatId, string> = {
  impact: "#e08a00",
  agents: "#7c3aed",
  humanai: "#2f5bff",
  creative: "#e5389b",
  science: "#00a86b",
};

export function Hackathons() {
  const { t } = useLanguage();
  const still = !!useReducedMotion();
  const [cat, setCat] = useState<"all" | CatId>("all");

  const catLabel: Record<CatId, string> = {
    impact: t("Education & impact", "教育与公益"),
    agents: t("AI agents & enterprise", "AI Agent 与企业应用"),
    humanai: t("Human-AI interaction", "人机交互与信任"),
    creative: t("Games & creative tech", "游戏与创意科技"),
    science: t("Science & performance", "科学与性能优化"),
  };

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

  const everything = [...wins, ...placed, ...more];
  const filtered = everything.filter((p) => cat === "all" || p.category === cat);
  const counts: Record<string, number> = { all: everything.length };
  for (const p of everything) counts[p.category] = (counts[p.category] ?? 0) + 1;
  const events = new Set(everything.map((p) => p.event)).size;
  const tabs: { id: "all" | CatId; label: string }[] = [
    { id: "all", label: t("All", "全部") },
    ...CAT_ORDER.map((id) => ({ id, label: catLabel[id] })),
  ];

  return (
    <PageTransition>
      <section className="screen page-pad flex flex-col gap-4 py-8">
        <PageHead
          index="04"
          label={t("Hackathons", "黑客松")}
          title={t("Hackathons", "黑客松")}
          lead={t("Forty-eight hours, a team, one idea. Builds from Munich and beyond, 2026.", "四十八小时，一支团队，一个想法。2026 年来自慕尼黑及各地的作品。")}
          right={
            <dl className="flex gap-8">
              {[
                { v: everything.length, k: t("Projects", "项目") },
                { v: wins.length, k: t("Wins", "获奖") },
                { v: events, k: t("Events", "赛事") },
              ].map((s) => (
                <div key={s.k}>
                  <dd className="t-h1 t-accent">{String(s.v).padStart(2, "0")}</dd>
                  <dt className="t-label">{s.k}</dt>
                </div>
              ))}
            </dl>
          }
        />

        {/* Filter */}
        <div className="no-scrollbar -mx-1 flex gap-1 overflow-x-auto border-y border-[var(--color-line)] py-2">
          {tabs.map((tab) => {
            const active = cat === tab.id;
            const color = tab.id === "all" ? "var(--accent)" : CAT_COLOR[tab.id];
            return (
              <button
                key={tab.id}
                onClick={() => setCat(tab.id)}
                className="t-label relative shrink-0 cursor-pointer whitespace-nowrap rounded-full px-4 py-1.5 transition-colors"
                style={active ? { color: "#fff" } : { color: "var(--color-ink-light)" }}
              >
                {active && <motion.span layoutId="hack-tab" className="absolute inset-0 rounded-full" style={{ background: color }} transition={{ type: "spring", stiffness: 400, damping: 34 }} />}
                {!active && <span className="absolute left-2 top-1/2 h-1.5 w-1.5 -translate-y-1/2 rounded-full" style={{ background: color }} />}
                <span className={`relative ${active ? "" : "pl-2"}`}>
                  {tab.label} <span className="opacity-70">{counts[tab.id] ?? 0}</span>
                </span>
              </button>
            );
          })}
        </div>

        <AnimatePresence mode="wait">
          <motion.ul
            key={cat}
            initial={still ? false : { opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            className="grid min-h-0 flex-1 content-start gap-3 sm:grid-cols-2 lg:grid-cols-3 lg:[grid-template-rows:repeat(4,minmax(0,1fr))]"
          >
            {filtered.map((p, i) => (
              <ProjectCard key={p.name} p={p} index={i} catLabel={catLabel[p.category]} />
            ))}
          </motion.ul>
        </AnimatePresence>
      </section>
    </PageTransition>
  );
}

function ProjectCard({ p, index, catLabel }: { p: Project; index: number; catLabel: string }) {
  const color = CAT_COLOR[p.category];
  return (
    <motion.li
      initial={{ opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: index * 0.03, duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
      className="group flex min-h-[128px] overflow-hidden border border-[var(--color-line)] transition-colors duration-300 hover:border-[var(--c)]"
      style={{ ["--c" as string]: color }}
    >
      <div className="relative w-[38%] shrink-0 overflow-hidden" style={{ background: color }}>
        {p.thumb ? (
          <img src={p.thumb} alt={p.name} loading="lazy" className="zoom-img h-full w-full object-cover" />
        ) : (
          <div className="flex h-full w-full items-end p-3">
            <span className="font-display text-4xl font-extrabold leading-none tracking-tighter text-white/90">
              {p.name.split(" ").map((w) => w[0]).join("").slice(0, 2)}
            </span>
          </div>
        )}
        <span className="absolute left-0 top-0 bg-[var(--color-bg)] px-2 py-0.5 t-label font-bold" style={{ color }}>{p.date}</span>
      </div>

      <div className="flex min-w-0 flex-1 flex-col justify-between gap-1 p-3">
        <div className="min-w-0">
          <p className="t-label truncate" style={{ color }}>{catLabel}</p>
          <h2 className="t-h3 mt-0.5 truncate text-[1.05rem]">{p.name}</h2>
          {p.award && (
            <span className="t-label mt-1 inline-block px-2 py-0.5 font-bold text-white" style={{ background: color }}>{p.award}</span>
          )}
          <p className="t-label mt-1.5 line-clamp-1 text-[10px]">{p.event}</p>
          <p className="mt-1 line-clamp-2 text-[12px] leading-snug text-[var(--color-ink-light)]">{p.desc}</p>
        </div>
        <div className="flex flex-wrap items-center gap-x-3">
          {p.links.map((l) => (
            <a key={l.name} href={l.url} target={l.url.includes("zeyuuuchen.github.io") ? undefined : "_blank"} rel="noopener noreferrer" className="t-label link-line inline-flex items-center gap-0.5 whitespace-nowrap font-bold" style={{ color }}>
              {l.name} <ArrowUpRight className="h-3 w-3" />
            </a>
          ))}
        </div>
      </div>
    </motion.li>
  );
}
