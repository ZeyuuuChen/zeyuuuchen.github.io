import { useEffect, useRef, useState } from "react";
import type { CSSProperties, MouseEvent } from "react";
import { animate, motion, useInView, useReducedMotion, useScroll, useSpring } from "motion/react";
import { ArrowUpRight } from "lucide-react";
import { PageTransition } from "../components/PageTransition";
import { HackArt } from "../components/HackArt";
import type { ArtKind } from "../components/HackArt";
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
  color: string;
  art: ArtKind;
}

const CAT_ORDER: CatId[] = ["impact", "agents", "humanai", "creative", "science"];

const CAT_COLOR: Record<CatId, string> = {
  impact: "#ff9f1c",
  agents: "#8b6cff",
  humanai: "#5b86ff",
  creative: "#ffd400",
  science: "#00e5a0",
};

const TICKER = [
  "Claude Builders Club @ TUM",
  "{Tech: Europe} Munich AI Hackathon",
  "UnternehmerTUM Innovation Sprint x SAP",
  "Hackatune 2026 Music Tech",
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

export function Hackathons() {
  const { t } = useLanguage();
  const still = !!useReducedMotion();
  const scroller = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ container: scroller });
  const progress = useSpring(scrollYProgress, { stiffness: 120, damping: 24 });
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
      color: "#ff5a36",
      art: "grid",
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
      color: "#8b6cff",
      art: "graph",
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
      color: "#18c5ff",
      art: "rings",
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
      color: "#ffd400",
      art: "bars",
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
      color: "#5b86ff",
      art: "cards",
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
      color: "#00e5a0",
      art: "waves",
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
      color: "#ff7ad9",
      art: "graph",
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
      color: "#ff9f1c",
      art: "grid",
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
      color: "#ff3d6e",
      art: "cards",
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
      color: "#3ddc97",
      art: "waves",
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
      color: "#f7931a",
      art: "bars",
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
      color: "#b388ff",
      art: "prism",
    },
  ];

  const everything = [...wins, ...placed, ...more];
  const filtered = everything.filter((p) => cat === "all" || p.category === cat);
  const counts: Record<string, number> = { all: everything.length };
  for (const p of everything) counts[p.category] = (counts[p.category] ?? 0) + 1;

  return (
    <PageTransition>
      <div
        ref={scroller}
        className="relative w-full h-full overflow-y-auto bg-[#050505] text-white font-body selection:bg-white selection:text-black"
      >
        <motion.div
          style={{ scaleX: progress }}
          className="sticky top-0 left-0 z-40 h-[3px] w-full origin-left bg-gradient-to-r from-[#ff5a36] via-[#ffd400] to-[#18c5ff]"
        />

        <Hero still={still} />
        <Ticker still={still} />

        <FilterBar cat={cat} onChange={setCat} labels={catLabel} counts={counts} allLabel={t("All", "全部")} />

        <motion.div key={cat} initial={still ? false : { opacity: 0 }} animate={{ opacity: 1 }} transition={{ duration: 0.4 }}>
          {cat === "all" ? (
            <>
              <Section label={t("Wins", "获奖")} count={wins.length} />
              {wins.map((p, i) => (
                <Poster key={p.name} p={p} index={i + 1} still={still} catLabel={catLabel[p.category]} />
              ))}

              <Section label={t("Top 4", "前四")} count={placed.length} />
              {placed.map((p, i) => (
                <Poster key={p.name} p={p} index={wins.length + i + 1} still={still} catLabel={catLabel[p.category]} />
              ))}

              <Section label={t("More builds", "更多作品")} count={more.length} />
              {more.map((p, i) => (
                <Poster key={p.name} p={p} index={wins.length + placed.length + i + 1} still={still} catLabel={catLabel[p.category]} />
              ))}
            </>
          ) : (
            <>
              <Section label={catLabel[cat]} count={filtered.length} />
              {filtered.map((p, i) => (
                <Poster key={p.name} p={p} index={i + 1} still={still} catLabel={catLabel[p.category]} />
              ))}
            </>
          )}
        </motion.div>

        <footer className="px-6 md:px-14 py-24 text-center font-mono text-xs uppercase tracking-[0.3em] text-white/40">
          {t("Next hackathon: soon", "下一场黑客松：很快")}
        </footer>
      </div>
    </PageTransition>
  );
}

function Hero({ still }: { still: boolean }) {
  const { t } = useLanguage();
  const lines = [t("48 HOURS.", "48 小时。"), t("SHIP IT.", "交付它。")];

  return (
    <header className="relative px-6 md:px-14 pt-16 md:pt-24 pb-14 overflow-hidden">
      <p className="font-mono text-xs uppercase tracking-[0.3em] text-white/50 mb-6">
        {t("Hackathons / 2026 / Munich and beyond", "黑客松 / 2026 / 慕尼黑及更远")}
      </p>
      <h1 className="font-display font-extrabold uppercase tracking-tighter leading-[0.88] text-[clamp(3.2rem,11vw,9rem)]">
        {lines.map((line, i) => (
          <span key={line} className="block overflow-hidden">
            <motion.span
              className={`block ${i === 1 ? "text-transparent [-webkit-text-stroke:2px_#fff]" : ""}`}
              initial={still ? false : { y: "105%" }}
              animate={{ y: 0 }}
              transition={{ duration: 0.9, delay: 0.15 + i * 0.12, ease: [0.22, 1, 0.36, 1] }}
            >
              {line}
            </motion.span>
          </span>
        ))}
      </h1>
      <div className="mt-12 flex flex-wrap gap-x-14 gap-y-8">
        <Stat to={14} label={t("hackathons", "场黑客松")} color="#ffd400" />
        <Stat to={5} label={t("wins", "次获奖")} color="#ff5a36" />
        <Stat to={2} label={t("more top-4 finishes", "次前四名")} color="#18c5ff" />
      </div>
    </header>
  );
}

function Stat({ to, label, color }: { to: number; label: string; color: string }) {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true });
  const [value, setValue] = useState(0);
  const reduce = !!useReducedMotion();

  useEffect(() => {
    if (!inView) return;
    if (reduce) {
      setValue(to);
      return;
    }
    const controls = animate(0, to, { duration: 1.6, ease: "easeOut", onUpdate: (v) => setValue(Math.round(v)) });
    return () => controls.stop();
  }, [inView, reduce, to]);

  return (
    <div ref={ref}>
      <div className="font-display font-extrabold text-6xl md:text-7xl tabular-nums leading-none" style={{ color }}>
        {value}
      </div>
      <div className="font-mono text-[11px] uppercase tracking-[0.25em] text-white/50 mt-2">{label}</div>
    </div>
  );
}

function Ticker({ still }: { still: boolean }) {
  const items = [...TICKER, ...TICKER];
  return (
    <div className="border-y border-white/15 py-4 overflow-hidden whitespace-nowrap select-none" aria-hidden="true">
      <div className={`inline-flex gap-10 ${still ? "" : "hack-marquee"}`}>
        {items.map((item, i) => (
          <span key={`${item}-${i}`} className="font-mono text-xs uppercase tracking-[0.25em] text-white/60 flex items-center gap-10">
            {item}
            <span className="text-[#ffd400]">/</span>
          </span>
        ))}
      </div>
    </div>
  );
}

function FilterBar({ cat, onChange, labels, counts, allLabel }: { cat: "all" | CatId; onChange: (c: "all" | CatId) => void; labels: Record<CatId, string>; counts: Record<string, number>; allLabel: string }) {
  const items: { id: "all" | CatId; label: string; color: string }[] = [
    { id: "all", label: allLabel, color: "#ffffff" },
    ...CAT_ORDER.map((id) => ({ id, label: labels[id], color: CAT_COLOR[id] })),
  ];

  return (
    <div className="sticky top-[3px] z-30 border-b border-white/10 bg-[#050505]/85 backdrop-blur px-6 md:px-14 py-3">
      <div className="flex gap-2 overflow-x-auto no-scrollbar" role="tablist">
        {items.map((it) => {
          const active = it.id === cat;
          return (
            <button
              key={it.id}
              role="tab"
              aria-selected={active}
              onClick={() => onChange(it.id)}
              className="relative shrink-0 rounded-full px-4 py-2 font-mono text-[11px] uppercase tracking-[0.18em] transition-colors"
              style={{ color: active ? "#000" : "rgba(255,255,255,0.7)" }}
            >
              {active && (
                <motion.span
                  layoutId="hack-filter-pill"
                  className="absolute inset-0 rounded-full -z-0"
                  style={{ background: it.color }}
                  transition={{ type: "spring", stiffness: 380, damping: 32 }}
                />
              )}
              <span className="relative z-10 flex items-center gap-2">
                {!active && it.id !== "all" && <span className="w-1.5 h-1.5 rounded-full" style={{ background: it.color }} />}
                {it.label}
                <span className={active ? "opacity-60" : "opacity-40"}>{counts[it.id] ?? 0}</span>
              </span>
            </button>
          );
        })}
      </div>
    </div>
  );
}

function Section({ label, count }: { label: string; count: number }) {
  return (
    <motion.div
      initial={{ opacity: 0, x: -30 }}
      whileInView={{ opacity: 1, x: 0 }}
      viewport={{ once: true, margin: "-10% 0px" }}
      transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
      className="px-6 md:px-14 pt-20 pb-6 flex items-baseline gap-4"
    >
      <h2 className="font-display font-extrabold uppercase tracking-tight text-3xl md:text-4xl">{label}</h2>
      <span className="font-mono text-xs text-white/40">{String(count).padStart(2, "0")}</span>
      <span className="flex-1 h-px bg-white/15" />
    </motion.div>
  );
}

function Poster({ p, index, still, catLabel }: { p: Project; index: number; still: boolean; catLabel: string }) {
  const onMove = (e: MouseEvent<HTMLElement>) => {
    const r = e.currentTarget.getBoundingClientRect();
    e.currentTarget.style.setProperty("--mx", `${e.clientX - r.left}px`);
    e.currentTarget.style.setProperty("--my", `${e.clientY - r.top}px`);
  };

  const vars = { "--accent": p.color } as CSSProperties;

  return (
    <article
      onMouseMove={onMove}
      style={vars}
      className="group relative border-t border-white/15 px-6 md:px-14 py-10 md:py-14 overflow-hidden transition-colors duration-500"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500"
        style={{ background: "radial-gradient(520px circle at var(--mx,50%) var(--my,50%), color-mix(in srgb, var(--accent) 22%, transparent), transparent 60%)" }}
      />
      <div className="relative grid gap-8 md:grid-cols-[minmax(0,1fr)_340px] items-center">
        <div className="md:order-1">
          <div className="flex items-center gap-4 mb-4 font-mono text-[11px] uppercase tracking-[0.25em] text-white/50">
            <span style={{ color: p.color }}>{String(index).padStart(2, "0")}</span>
            <span>{p.date}</span>
            <span className="hidden sm:inline">/ {p.event}</span>
          </div>
          <div className="mb-3 inline-flex items-center gap-2 font-mono text-[10px] uppercase tracking-[0.2em] text-white/60">
            <span className="w-1.5 h-1.5 rounded-full" style={{ background: CAT_COLOR[p.category] }} />
            {catLabel}
          </div>
          <h3 className="overflow-hidden pb-1">
            <motion.span
              className="block font-display font-extrabold uppercase tracking-tighter leading-[0.92] text-[clamp(2.2rem,6vw,5rem)] transition-transform duration-500 group-hover:translate-x-3"
              initial={still ? false : { y: "105%" }}
              whileInView={{ y: 0 }}
              viewport={{ once: true, margin: "-8% 0px" }}
              transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
            >
              {p.name}
            </motion.span>
          </h3>
          <p className="sm:hidden mt-2 font-mono text-[11px] uppercase tracking-[0.2em] text-white/40">{p.event}</p>
          {p.award && (
            <motion.span
              initial={still ? false : { opacity: 0, scale: 0.8 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ delay: 0.3, type: "spring", stiffness: 260, damping: 18 }}
              className="inline-block mt-5 font-mono text-[11px] font-bold uppercase tracking-[0.18em] rounded-full px-4 py-1.5 text-black"
              style={{ background: p.color }}
            >
              {p.award}
            </motion.span>
          )}
          <motion.p
            initial={still ? false : { opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.15, duration: 0.7 }}
            className="mt-5 max-w-2xl text-sm md:text-base leading-relaxed text-white/70"
          >
            {p.desc}
          </motion.p>
          <div className="mt-6 flex flex-wrap items-center gap-x-6 gap-y-3">
            {p.tags.map((tag) => (
              <span key={tag} className="font-mono text-[10px] uppercase tracking-[0.2em] text-white/40">
                #{tag}
              </span>
            ))}
          </div>
          {p.links.length > 0 && (
            <div className="mt-6 flex flex-wrap gap-3">
              {p.links.map((l) => (
                <a
                  key={l.name}
                  href={l.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 font-mono text-xs uppercase tracking-[0.18em] border border-white/25 rounded-full px-4 py-2 transition-all duration-300 hover:text-black hover:border-transparent hover:bg-[var(--accent)]"
                >
                  {l.name}
                  <ArrowUpRight className="w-3.5 h-3.5 transition-transform duration-300 group-hover:rotate-12" />
                </a>
              ))}
            </div>
          )}
        </div>
        <motion.div
          initial={still ? false : { opacity: 0, y: 30, scale: 0.94 }}
          whileInView={{ opacity: 1, y: 0, scale: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
          className="md:order-2 w-full"
        >
          {p.thumb ? <Thumb src={p.thumb} alt={p.name} color={p.color} /> : (
            <div className="mx-auto w-[220px] h-[220px] opacity-80 group-hover:opacity-100 transition-opacity duration-500">
              <HackArt kind={p.art} color={p.color} still={still} />
            </div>
          )}
        </motion.div>
      </div>
    </article>
  );
}

function Thumb({ src, alt, color }: { src: string; alt: string; color: string }) {
  return (
    <div
      className="overflow-hidden rounded-xl border bg-[#111] transition-all duration-500 group-hover:-rotate-1 group-hover:scale-[1.03]"
      style={{ borderColor: `${color}66`, boxShadow: `0 20px 60px -20px ${color}88` }}
    >
      <div className="flex items-center gap-1.5 px-3 h-6 bg-white/[0.06]">
        <span className="w-2 h-2 rounded-full bg-white/25" />
        <span className="w-2 h-2 rounded-full bg-white/25" />
        <span className="w-2 h-2 rounded-full bg-white/25" />
      </div>
      <div className="aspect-[16/10] overflow-hidden">
        <img src={src} alt={alt} loading="lazy" className="w-full h-full object-cover object-top transition-transform duration-700 group-hover:scale-[1.06]" />
      </div>
    </div>
  );
}
